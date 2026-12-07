"""Duplicate-content check: every built PHIG page vs every thegoodbroker.de page.

Usage:
  python scripts/similarity-check.py <cache_dir> [--refetch]
Needs a fresh `npm run build` (reads dist/**/*.html).
Writes <cache_dir>/similarity-report.csv and prints the worst pages.

Method: main text -> lowercase words -> 8-word shingles. For each PHIG page:
  shared = number of its shingles that appear on any TGB page,
  pct    = shared / its shingles,
  best   = the TGB page with the most shared shingles,
  sample = up to 3 shared word sequences.
Also flags near-paraphrase: sentence pairs with >=0.6 word-set Jaccard and >=10 words.
"""
import csv, html, json, os, re, sys, time, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = Path(sys.argv[1]); CACHE.mkdir(parents=True, exist_ok=True)
REFETCH = '--refetch' in sys.argv
N = 8
UA = {'User-Agent': 'Mozilla/5.0 (compatible; content-similarity-check/1.0)'}

def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode('utf-8', 'replace')

def main_text(doc):
    doc = re.sub(r'(?is)<(script|style|noscript|svg|nav|header|footer|form)\b.*?</\1>', ' ', doc)
    m = re.search(r'(?is)<main\b.*?</main>', doc)
    if m: doc = m.group(0)
    doc = re.sub(r'(?s)<[^>]+>', ' ', doc)
    return re.sub(r'\s+', ' ', html.unescape(doc)).strip()

def words(t):
    return re.findall(r"[a-zäöüß0-9€%.,']+", t.lower().replace('’', "'"))

def toks(t):
    return [w.strip(".,") for w in words(t) if w.strip(".,")]

def shingles(ws):
    return {' '.join(ws[i:i + N]) for i in range(len(ws) - N + 1)}

def sentences(t):
    return [s.strip() for s in re.split(r'(?<=[.!?])\s+', t) if len(s.split()) >= 10]

# 1) TGB pages
tgb_file = CACHE / 'tgb.json'
if tgb_file.exists() and not REFETCH:
    tgb = json.loads(tgb_file.read_text(encoding='utf-8'))
else:
    sm = get('https://www.thegoodbroker.de/sitemap.xml')
    urls = re.findall(r'<loc>([^<]+)</loc>', sm)
    tgb = {}
    for i, u in enumerate(urls):
        try:
            tgb[u] = main_text(get(u))
        except Exception as e:
            print('fetch fail', u, e)
        time.sleep(0.7)
        if i % 20 == 0: print(f'fetched {i}/{len(urls)}')
    tgb_file.write_text(json.dumps(tgb, ensure_ascii=False), encoding='utf-8')
print('TGB pages:', len(tgb))

index = {}
tgb_sents = []
for u, t in tgb.items():
    for s in shingles(toks(t)):
        index.setdefault(s, set()).add(u)
    for s in sentences(t):
        tgb_sents.append((u, s, set(toks(s))))

# 2) PHIG pages from dist
dist = ROOT / 'dist'
rows = []
for f in sorted(dist.rglob('*.html')):
    rel = '/' + str(f.relative_to(dist)).replace('\\', '/').replace('index.html', '').replace('.html', '')
    rel = rel.rstrip('/') or '/'
    if rel.startswith('/404'): continue
    t = main_text(f.read_text(encoding='utf-8', errors='replace'))
    sh = shingles(toks(t))
    if not sh: continue
    hits = {}
    shared = []
    for s in sh:
        if s in index:
            shared.append(s)
            for u in index[s]: hits[u] = hits.get(u, 0) + 1
    best = max(hits.items(), key=lambda x: x[1]) if hits else ('', 0)
    # near-paraphrase sentences (only vs best TGB page, to keep it fast)
    para = []
    if best[0]:
        cand = [(s, w) for (u, s, w) in tgb_sents if u == best[0]]
        for s in sentences(t):
            ws = set(toks(s))
            for ts, tw in cand:
                j = len(ws & tw) / max(1, len(ws | tw))
                if j >= 0.6:
                    para.append(f'{s[:140]} || {ts[:140]} ({j:.2f})'); break
    rows.append({
        'page': rel, 'shingles': len(sh), 'shared': len(shared),
        'pct': round(100 * len(shared) / len(sh), 2),
        'best_tgb': best[0].replace('https://www.thegoodbroker.de', ''), 'best_shared': best[1],
        'paraphrases': len(para),
        'sample': ' | '.join(sorted(shared, key=len, reverse=True)[:3]),
        'para_sample': ' ## '.join(para[:3]),
    })

rows.sort(key=lambda r: (r['pct'], r['paraphrases']), reverse=True)
out = CACHE / 'similarity-report.csv'
with out.open('w', newline='', encoding='utf-8-sig') as fh:
    w = csv.DictWriter(fh, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
print('PHIG pages:', len(rows), '->', out)
flag = [r for r in rows if r['pct'] >= 2 or r['paraphrases'] >= 2]
print(f'FLAGGED (>=2% shared 8-grams or >=2 near-paraphrased sentences): {len(flag)}')
for r in rows[:25]:
    print(f"{r['pct']:6.2f}%  para={r['paraphrases']:2d}  {r['page']}  <- {r['best_tgb']}")
