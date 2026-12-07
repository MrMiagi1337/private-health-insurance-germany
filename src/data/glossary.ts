export interface GlossaryEntry {
  slug: string;
  term: string;
  en: string;
  title: string;
  description: string;
  short: string;
  keyFacts: string[];
  sections: { id: string; h: string; html: string }[];
  faq: { q: string; a: string }[];
  related: string[];
  sources: { name: string; url: string }[];
}

const glossaryBase: GlossaryEntry[] = [
  {
    "slug": "anwartschaftsversicherung",
    "term": "Anwartschaftsversicherung",
    "en": "Expectancy insurance",
    "title": "Anwartschaftsversicherung: Keep Private Cover on Hold",
    "description": "An Anwartschaftsversicherung keeps your private health insurance rights on hold, for example while you live abroad, so you can return without a new check.",
    "short": "An Anwartschaftsversicherung is a low-cost add-on that freezes your private health insurance position while you are not covered, for example when you leave Germany. When you come back, you can restart without a new health check.",
    "keyFacts": [
      "Governed by the tariff terms of your insurer, with a basis in § 204 (5) VVG.",
      "Two forms exist: one that freezes your health status, and a fuller one that also keeps building up your ageing provision.",
      "It costs a fraction of a full premium, but it pays no medical bills.",
      "Useful when you leave Germany for a limited time and plan to return."
    ],
    "sections": [
      {
        "id": "what-it-is",
        "h": "What an Anwartschaftsversicherung is",
        "html": "<p>The word means \"expectancy\". You pay a small fee so that your insurer keeps your place open. While the policy is on hold, you get no treatment cover at all. What you keep is your <strong>health status at the time you left</strong> and, depending on the type, part of your accumulated <a href=\"/glossary/altersrueckstellung\">ageing provision</a>.</p><p>Without it, a return to private cover means a new <a href=\"/glossary/gesundheitspruefung\">health check</a>. Any condition that appeared while you were away could lead to a surcharge, an exclusion or a refusal.</p><p>A useful way to see it: your insurer is selling you time. Each year you keep the policy on hold, your health status from the day you left stays valid. If you develop a condition abroad, it cannot be held against you on return, because the insurer already accepted you on that date. That is the real value, and it grows the more uncertain your health becomes.</p><p>The price is a small fee, and what you get is options rather than treatment. If you are covered elsewhere in the meantime, for example by a foreign insurer or by the public system, you carry on without a gap in your German record.</p>"
      },
      {
        "id": "two-types",
        "h": "The two common types",
        "html": "<ul><li><strong>Simple expectancy (small):</strong> freezes your health status only. It is cheaper, but your ageing provision is not kept growing while the policy is on hold, so your premium on return can end up higher than under the extended form.</li><li><strong>Extended expectancy (large):</strong> also keeps part of your ageing provision building up, so your premium on return stays closer to what it would have been. It costs more.</li></ul><p>Insurers set their own conditions, such as how long you must have been insured before you can apply and how long the hold may last. Always ask for these in writing.</p>"
      },
      {
        "id": "when-useful",
        "h": "When it makes sense",
        "html": "<p>Typical cases are a work assignment abroad, a sabbatical, a period of unpaid leave, or a spell in <a href=\"/glossary/versicherungspflicht\">compulsory public cover</a> that you expect to be temporary. In these cases it can be the cheapest way to protect a good health record.</p><p>It makes less sense if you leave Germany for good, or if you are young with no conditions: in that case, the saving from a new application may be larger than the fee you pay for years.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>If you are about to leave Germany or move to public cover for a short time, ask your insurer about an expectancy policy before you cancel. Once the contract has ended, the option is usually gone. Compare it with a clean restart on <a href=\"/private-vs-public-health-insurance-germany\">our private versus public guide</a>.</p><p>Not sure which path is cheaper for your case? A <a href=\"/free-consultation\">free consultation</a> with a licensed broker will work it out with you.</p>"
      }
    ],
    "faq": [
      {
        "q": "Does an Anwartschaftsversicherung pay for treatment?",
        "a": "No. It only protects your right to return to private cover on your earlier terms. You need other insurance for any medical care while it runs."
      },
      {
        "q": "Can I take out an expectancy policy after I cancel my contract?",
        "a": "Usually not. You normally have to arrange it before or at the same time as you end the main contract, so ask your insurer first."
      }
    ],
    "related": [
      "versicherungspflicht",
      "gesundheitspruefung",
      "altersrueckstellung",
      "tarifwechselrecht"
    ],
    "sources": [
      {
        "name": "§ 204 VVG, Tarifwechsel",
        "url": "https://www.gesetze-im-internet.de/vvg_2008/__204.html"
      }
    ]
  },
  {
    "slug": "versicherungspflicht",
    "term": "Versicherungspflicht",
    "en": "Compulsory health insurance",
    "title": "Versicherungspflicht: Mandatory Health Insurance Rule",
    "description": "Versicherungspflicht means everyone living in Germany must have health insurance. Learn who goes public, who can go private and what a late start costs.",
    "short": "Versicherungspflicht is the legal duty to hold health insurance if you live in Germany. Employees below the income threshold are compulsorily public, while others must choose public or private cover that meets the legal minimum.",
    "keyFacts": [
      "Private insurance duty: § 193 (3) VVG. Public insurance duty: § 5 SGB V.",
      "Income threshold (JAEG) for employees in 2027: €84,150, final since the Bundesrat on 20 Nov 2026.",
      "Cover must include outpatient and inpatient treatment.",
      "Late sign-up can trigger a one-off premium surcharge."
    ],
    "sections": [
      {
        "id": "the-rule",
        "h": "The rule in plain terms",
        "html": "<p>Anyone with a residence in Germany must be insured against the cost of illness. The cover must include <strong>outpatient and inpatient treatment</strong>. Which system you fall into depends on your work status and income, not on your nationality or visa.</p><p>The duty is written in two places: § 5 of the social code (SGB V) for public insurance and § 193 (3) of the insurance contract act (VVG) for private insurance.</p>"
      },
      {
        "id": "who-where",
        "h": "Who goes where",
        "html": "<ul><li><strong>Employees below the threshold:</strong> compulsorily public. For 2027 the threshold is €84,150 a year. See the <a href=\"/private-health-insurance-salary-threshold\">salary threshold guide</a>.</li><li><strong>Employees above it, freelancers and the self-employed:</strong> free to choose public or private. See <a href=\"/health-insurance-freelancers-germany\">freelancer options</a>.</li><li><strong>Students:</strong> usually public up to a point, with a private option for some.</li></ul><p>Some people have neither option at first, for instance new arrivals without a job. The law has a catch-all rule for people with no other cover, depending on whether they were last in public insurance or never insured.</p><p>A few practical points follow from the rule. Your residence in Germany is what triggers the duty, not the length of your visa. Cover must exist at the legal minimum, which means outpatient and inpatient treatment. Travel or visitor policies may not meet that minimum, so check the terms before you rely on them.</p><p>Some groups sit outside the private-insurance duty because they already have cover under another system. Everyone else needs a policy. If you are unsure which system applies, do not guess: the wrong choice can be hard to reverse, especially when you try to switch from public to private later.</p>"
      },
      {
        "id": "late-sign-up",
        "h": "What if you do not insure in time",
        "html": "<p>If you take out private cover late, the insurer can charge a one-off surcharge that is based on the number of months you were uninsured. It can be paid in instalments. If you stop paying later, the contract moves into the <a href=\"/glossary/notlagentarif\">emergency tariff</a>, which only covers acute treatment.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>Sort out cover as soon as you register at your address in Germany, and before your visa or job starts if you can. For the full picture, start with the <a href=\"/health-insurance-germany\">health insurance in Germany guide</a>.</p><p>A <a href=\"/free-consultation\">free consultation</a> will tell you in one call which system your situation points to.</p>"
      }
    ],
    "faq": [
      {
        "q": "Does the insurance duty apply to foreigners?",
        "a": "Yes. It applies to anyone with a residence in Germany, whatever their nationality. The type of cover depends on your work and income."
      },
      {
        "q": "Can I use travel insurance to meet the duty?",
        "a": "In general no, because it does not provide the full outpatient and inpatient cover the law requires for residents. Ask a broker about your specific visa case."
      }
    ],
    "related": [
      "basistarif",
      "notlagentarif",
      "versicherungspflichtgrenze",
      "pflegepflichtversicherung"
    ],
    "sources": [
      {
        "name": "§ 193 VVG, Versicherungspflicht",
        "url": "https://www.gesetze-im-internet.de/vvg_2008/__193.html"
      },
      {
        "name": "§ 5 SGB V",
        "url": "https://www.gesetze-im-internet.de/sgb_5/__5.html"
      }
    ]
  },
  {
    "slug": "basistarif",
    "term": "Basistarif",
    "en": "Basic tariff",
    "title": "Basistarif: The Basic Private Insurance Tariff",
    "description": "The Basistarif is a basic private health insurance tariff with public-level benefits and a capped premium. See who can join, what it costs and its limits.",
    "short": "The Basistarif is a standardised private tariff that every private insurer must offer. Benefits are comparable to public insurance, and the premium cannot exceed the public maximum. Insurers may refuse applicants only in narrow cases.",
    "keyFacts": [
      "Legal basis: § 152 VAG.",
      "Benefits are comparable to public health insurance in type, scope and amount.",
      "Premium cannot exceed the public maximum, which uses the general rate plus the average additional rate on the contribution ceiling.",
      "Deductible options in the law: €300, €600, €900 or €1,200."
    ],
    "sections": [
      {
        "id": "what-it-is",
        "h": "What the Basistarif is",
        "html": "<p>Every private insurer in Germany must offer the Basistarif. It was created as a safety net so that people with a private insurance right cannot be left without cover. Its benefits follow public health insurance, so it is <strong>not</strong> the same as a full private tariff with its better choice of doctors and hospital options.</p>"
      },
      {
        "id": "premium-and-access",
        "h": "Premium and who can join",
        "html": "<p>The premium is capped at the public maximum: the general rate of 14.6% plus the average additional rate of 2.9% (BMG, 30 Oct 2026), applied to the contribution ceiling of €76,500 a year (€6,375 a month) in 2027. Because the cap is set by the public maximum and not by your own risk, the Basistarif is usually considered only when other routes are closed.</p><p>Access is open to groups such as people who joined public insurance voluntarily (within a set window), residents with no other cover, and people who took out private insurance after 31 Dec 2008. Insurers can only turn applicants away in narrow cases, for example after a contract was rescinded for fraud or an intentional breach of the <a href=\"/glossary/gesundheitspruefung\">duty to disclose</a>.</p>"
      },
      {
        "id": "need",
        "h": "Halving in case of need",
        "html": "<p>If you would become dependent on social benefits by paying the premium, or you already are, the premium is halved for that period. The relevant authority checks and confirms this.</p><p>Why does the tariff exist at all? It is a safety net: the law says that people with a right of access can fall back on the Basistarif at an insurer, with access limited to the groups named in § 152 VAG. It is a safety net, not a product designed to compete on price or comfort.</p><p>Choose a deductible and your premium falls, within the four steps the law offers. If your situation changes, you can move to another tariff later, but the rules for moving out of the Basistarif depend on when your contract began and on your circumstances.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>If a standard private tariff is open to you, it is usually the better starting point. The Basistarif is more of a last resort if other doors have closed. Compare real prices in our <a href=\"/private-health-insurance-cost\">cost guide</a>, or use the <a href=\"/private-health-insurance-calculator\">calculator</a>.</p><p>If you have been refused elsewhere, a <a href=\"/free-consultation\">free consultation</a> will show whether this tariff or another route fits.</p>"
      }
    ],
    "faq": [
      {
        "q": "Is the Basistarif the same as public health insurance?",
        "a": "No. The benefits are comparable, but it is a private contract with a private insurer, and the premium is set by its own rules."
      },
      {
        "q": "Can an insurer refuse me the Basistarif?",
        "a": "Only in narrow cases, such as a past rescission for fraud or an intentional breach of the disclosure duty. It cannot refuse because of your health."
      }
    ],
    "related": [
      "notlagentarif",
      "versicherungspflicht",
      "tarifwechselrecht",
      "beitragsbemessungsgrenze",
      "gesundheitspruefung"
    ],
    "sources": [
      {
        "name": "§ 152 VAG, Basistarif",
        "url": "https://www.gesetze-im-internet.de/vag_2016/__152.html"
      }
    ]
  },
  {
    "slug": "gesundheitspruefung",
    "term": "Gesundheitsprüfung",
    "en": "Health assessment",
    "title": "Gesundheitsprüfung: Health Check for Private Cover",
    "description": "The Gesundheitsprüfung is the health questionnaire for private insurance. Learn how pre-existing conditions, risk surcharges and the duty to disclose work.",
    "short": "The Gesundheitsprüfung is the health questionnaire you answer when you apply for private insurance. Your answers decide whether you are accepted, with a risk surcharge, with an exclusion, or declined. Wrong answers can cost you your cover.",
    "keyFacts": [
      "Duty to disclose: § 19 VVG. You must answer the insurer's questions truthfully.",
      "Possible outcomes: standard offer, Risikozuschlag (surcharge), Leistungsausschluss (exclusion) or refusal.",
      "Breach of the duty can lead to withdrawal or termination by the insurer.",
      "Public health insurance does not ask these questions."
    ],
    "sections": [
      {
        "id": "how-it-works",
        "h": "How the health check works",
        "html": "<p>Before the insurer accepts you, it asks about your health history in writing. Questions usually cover past treatments, diagnoses, medicines, and sometimes your visits to specialists such as an orthopaedist or a cardiologist. The questions only go back a stated number of years, which differs by insurer and by question.</p><p>Answer each question on its own terms. If a question asks about a time window, such as the last few years, stick to that window, and do not mix in earlier events unless the question asks for them.</p><p>If a doctor's note or report exists, request a copy first. It is easy to misremember a diagnosis name, and an honest mistake is easier to avoid than to explain later. If you are unsure whether something counts, ask the broker or the insurer in writing before you submit.</p>"
      },
      {
        "id": "possible-outcomes",
        "h": "The possible outcomes",
        "html": "<ul><li><strong>Standard acceptance:</strong> no conditions of note, so you receive the normal premium.</li><li><strong>Risikozuschlag:</strong> a surcharge on the premium for a known risk.</li><li><strong>Leistungsausschluss:</strong> a pre-existing condition or body part is excluded from cover.</li><li><strong>Refusal:</strong> the insurer declines the application. A broker can approach other insurers, since each judges risks differently.</li></ul><p>A pre-existing condition is therefore a factor in <em>how</em> you are accepted, not an automatic ban. Its effect depends on the condition and the insurer.</p>"
      },
      {
        "id": "duty-to-disclose",
        "h": "The duty to disclose",
        "html": "<p>Under § 19 VVG you must report every circumstance the insurer asked about. If you leave something out intentionally or through gross negligence, the insurer can withdraw from the contract. Where you were grossly negligent, the insurer may not withdraw if it would still have insured you on different terms; in that case those different terms become part of your contract. If the breach was neither intentional nor grossly negligent, the insurer cannot withdraw, but it may adjust the terms. For full cover that meets the insurance duty, the insurer cannot terminate the contract (§ 206 (1) VVG). The insurer must first have told you of these consequences in text form.</p><p>For you this means: never guess, never \"forget\" an earlier treatment. Pull your records or ask your doctor.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>Apply while your record is clean, and before you accept any offer, check which conditions are excluded. Public insurance involves no health check, which matters when you consider a switch: see <a href=\"/switching-from-public-to-private-health-insurance\">switching from public to private</a>. For eligibility basics, read <a href=\"/private-health-insurance-eligibility\">who can get private cover</a>.</p><p>A broker can pre-check your case with several insurers without a formal application. Book a <a href=\"/free-consultation\">free consultation</a> first.</p>"
      }
    ],
    "faq": [
      {
        "q": "Do I have to tell the insurer about every past illness?",
        "a": "You must answer every question the insurer asks, truthfully and completely. You do not have to volunteer things it did not ask about."
      },
      {
        "q": "Can I be declined because of a pre-existing condition?",
        "a": "It is possible, but many applicants are accepted with a surcharge or an exclusion. Different insurers judge the same condition differently."
      },
      {
        "q": "What happens if I give wrong answers?",
        "a": "The insurer may withdraw from the contract or terminate it, which can leave you without cover and with difficult applications later."
      }
    ],
    "related": [
      "basistarif",
      "wartezeit",
      "nachversicherungsgarantie",
      "his",
      "anbieterwechsel"
    ],
    "sources": [
      {
        "name": "§ 19 VVG, Anzeigepflicht",
        "url": "https://www.gesetze-im-internet.de/vvg_2008/__19.html"
      }
    ]
  },
  {
    "slug": "notlagentarif",
    "term": "Notlagentarif",
    "en": "Emergency tariff",
    "title": "Notlagentarif: Emergency Tariff for Unpaid Premiums",
    "description": "The Notlagentarif is the emergency tariff for unpaid private premiums. It covers acute care only. See how it starts, how it ends and how to avoid it.",
    "short": "The Notlagentarif is a minimal tariff your private insurer moves you into if you stop paying premiums after two reminders. It covers only acute illness and pain, plus pregnancy and maternity, and no regular check-ups for adults. Children and teens also keep statutory early-detection exams and recommended vaccinations.",
    "keyFacts": [
      "Legal basis: § 193 (6) to (9) VVG and § 153 VAG.",
      "Starts after a premium arrears of two monthly premiums, a reminder, and a second reminder if the arrears are still above one monthly premium.",
      "A late charge of 1% of the arrears applies for each month started.",
      "No switch into or out of the tariff by choice. Paying all arrears restores your old tariff."
    ],
    "sections": [
      {
        "id": "how-it-starts",
        "h": "How it starts",
        "html": "<p>The process is regulated. When your arrears reach two monthly premiums, your insurer sends a reminder. A late charge of 1% of the arrears applies for each month started. If the arrears are still above one monthly premium after a second reminder, your contract is <strong>suspended</strong> and you are treated as insured in the Notlagentarif. The insurer must tell you in writing.</p><p>People who are needy under the social benefit code are excluded from this suspension.</p>"
      },
      {
        "id": "what-it-covers",
        "h": "What it covers",
        "html": "<p>Cover is limited to the treatment of acute illness and pain, and to pregnancy and maternity care. For insured children and teens, early-detection exams and recommended vaccinations are also covered. There are no risk surcharges or deductibles in this tariff, but also no routine care or planned treatment.</p><p>While you are in the emergency tariff, your old contract is not gone, only suspended. Your insurer keeps your tariff and your history. This is why paying off the arrears matters: it returns you to the benefits you had before, not to a new start. Your old arrears still have to be paid before the old tariff resumes, and ageing provision used to pay Notlagentarif premiums is not restored.</p><p>If you cannot pay because you lost income, speak to your insurer and to the relevant social office. The law has special rules for people who depend on social benefits.</p>"
      },
      {
        "id": "getting-out",
        "h": "How to get out",
        "html": "<p>You return to your earlier tariff once all arrears, late charges and collection costs are paid. The contract then resumes from the second month after payment. Any premium changes made during the suspension then apply.</p><p>A practical safeguard is to set up a standing order for your premium on the day you sign. Most arrears start with a changed bank account, a missed invoice or a gap between jobs, not with a decision to stop paying. If your pay date changes, tell your insurer and adjust the order at once.</p><p>If a reminder arrives, act within days. Paying the arrears quickly stops the late charge from growing and keeps the suspension from starting.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>If money gets tight, speak to your insurer <em>early</em>. Switching to a cheaper tariff under your <a href=\"/glossary/tarifwechselrecht\">tariff change right</a> or adjusting a <a href=\"/glossary/selbstbeteiligung\">deductible</a> is far better than drifting into this tariff. Our <a href=\"/private-health-insurance-cost\">cost guide</a> shows realistic premium levels.</p><p>If you are already behind, a <a href=\"/free-consultation\">free consultation</a> can help you plan a way back.</p>"
      }
    ],
    "faq": [
      {
        "q": "Does the Notlagentarif cover normal doctor visits?",
        "a": "Only for acute illness and pain, and for pregnancy and maternity. Routine check-ups and planned treatment are not included for adults, while children and teens also get early-detection exams and recommended vaccinations."
      },
      {
        "q": "Will my old tariff come back?",
        "a": "Yes, once you have paid all arrears, late charges and collection costs. The old tariff resumes from the second month after payment."
      }
    ],
    "related": [
      "basistarif",
      "versicherungspflicht",
      "tarifwechselrecht",
      "selbstbeteiligung"
    ],
    "sources": [
      {
        "name": "§ 193 VVG",
        "url": "https://www.gesetze-im-internet.de/vvg_2008/__193.html"
      },
      {
        "name": "§ 153 VAG",
        "url": "https://www.gesetze-im-internet.de/vag_2016/__153.html"
      }
    ]
  },
  {
    "slug": "steuerliche-absetzbarkeit",
    "term": "Steuerliche Absetzbarkeit",
    "en": "Tax deductibility",
    "title": "Steuerliche Absetzbarkeit: Tax Relief on Premiums",
    "description": "Part of your health and care insurance contributions can reduce your income tax. See what counts as a special expense, what does not and how to claim it.",
    "short": "Contributions to health and long-term care insurance can be deducted from your taxable income as special expenses, to the extent they cover basic cover. Parts for extras, such as sick pay, are treated differently. Your insurer sends you a tax certificate.",
    "keyFacts": [
      "Legal basis: § 10 (1) No. 3 EStG.",
      "The part of the premium that covers the legal minimum level of care counts. Extras like a single room do not.",
      "Public contributions that include a sick pay (Krankengeld) entitlement are reduced by 4% (§ 10 (1) No. 3 EStG).",
      "Compulsory long-term care contributions count as well."
    ],
    "sections": [
      {
        "id": "what-counts",
        "h": "What counts",
        "html": "<p>The tax rules separate your premium into parts. The part that pays for <strong>basic cover</strong>, meaning treatment at the level of public health insurance, can be deducted. So can the long-term care premium. Elements that go beyond this level, for example a chief-physician treatment or a single room, are not part of that deductible portion.</p><p>In public cover, contributions that include a claim to sick pay (Krankengeld) are reduced by 4% when calculating the deduction. In private cover, a separate daily sick pay premium is not part of basic cover, so it falls under the capped heading for other insurance instead.</p>"
      },
      {
        "id": "private-vs-public",
        "h": "Private and public contributions",
        "html": "<p>Both public and private contributions can qualify, but the private deductible part is the share the insurer calculates for basic-level cover. Each year your insurer issues a certificate that shows the deductible amounts, which you enter in your tax return. Employer contributions are not part of what you deduct.</p><p>A practical example helps. Two people pay the same total premium. One has a tariff with mostly basic-level cover, the other a tariff with many extras. The first can deduct more of the premium, because a larger part counts as basic cover. This means the net cost of a tariff depends on how it is built, not only on its price.</p><p>Your insurer calculates the deductible share and shows it on the yearly certificate. Keep it with your tax papers. If you have employer subsidies, the deductible part is your own contribution only, so employees see a different picture from freelancers who pay everything themselves.</p>"
      },
      {
        "id": "other-contributions",
        "h": "Other insurance",
        "html": "<p>Other insurance, such as accident or liability cover, falls under a separate capped heading. The yearly cap in § 10 EStG depends on whether your employer pays part of your health cover. Ask your tax adviser for the current figure that applies to you.</p><p>Public insurance contributions follow the same logic but with simpler paperwork, since the public insurer reports the amounts to the tax office electronically for many members. For private insurance, the insurer's certificate does the same job. In both cases, check that the figures on your tax return match the certificate, especially after a switch of insurer during the year.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>When you compare private and public cover, look at the amount you pay after the tax effect, not only the monthly premium. The result depends on your income and family situation. Our <a href=\"/private-health-insurance-cost\">cost overview</a> shows the premium side, and the <a href=\"/private-vs-public-health-insurance-germany\">private versus public guide</a> the wider comparison.</p><p>For tax advice you need a tax adviser. For the insurance side, a <a href=\"/free-consultation\">free consultation</a> is a good start.</p>"
      }
    ],
    "faq": [
      {
        "q": "Can I deduct my whole private premium?",
        "a": "Not entirely. Only the part for basic-level cover and the care insurance qualifies. Your insurer's yearly certificate shows the deductible amount."
      },
      {
        "q": "Do I get the tax benefit automatically?",
        "a": "No. You enter the amounts from your insurer's certificate in your annual tax return."
      }
    ],
    "related": [
      "beitragsbemessungsgrenze",
      "krankentagegeld",
      "pflegepflichtversicherung",
      "selbstbeteiligung"
    ],
    "sources": [
      {
        "name": "§ 10 EStG, Sonderausgaben",
        "url": "https://www.gesetze-im-internet.de/estg/__10.html"
      }
    ]
  },
  {
    "slug": "tarifwechselrecht",
    "term": "Tarifwechselrecht",
    "en": "Right to switch tariff",
    "title": "Tarifwechselrecht: Your Right to Switch Tariff",
    "description": "Under § 204 VVG you can move to another tariff with your private insurer and keep your earned rights and ageing provision. See the rules and the catch.",
    "short": "The Tarifwechselrecht lets you move to another tariff with similar cover at the same private insurer. Your earned rights and ageing provision carry over. If the new tariff has better benefits, the insurer may add a surcharge or exclusion for the extra part.",
    "keyFacts": [
      "Legal basis: § 204 VVG.",
      "Earned rights and the ageing provision are carried over.",
      "For extra benefits, the insurer may use an exclusion or a reasonable risk surcharge with a waiting period for the extra part.",
      "You can avoid the surcharge by accepting an exclusion of the extra benefits."
    ],
    "sections": [
      {
        "id": "the-right",
        "h": "What the right gives you",
        "html": "<p>If you are already insured, you may ask your insurer to accept your application for another tariff with <strong>equivalent cover</strong>. Your earned rights and your <a href=\"/glossary/altersrueckstellung\">ageing provision</a> move with you. For a switch within the same insurer, no new full health check is required for the part of the cover you already had.</p><p>It helps to think of the right as a door that stays open as long as your contract runs. Insurers launch new tariffs over the years. As an existing customer you can ask to move to them, and you keep what you have built up.</p><p>Do this in writing, and ask the insurer to list every tariff that would count as equivalent for you. Compare the benefits line by line, because a cheaper price can hide weaker cover. Some switches also change the deductible, which can raise your yearly out-of-pocket costs.</p>"
      },
      {
        "id": "the-catch",
        "h": "The catch with better cover",
        "html": "<p>The right applies fully to cover that is the same. If your new tariff pays more or wider benefits, the insurer may do one of two things for the extra part: exclude it, or charge a reasonable surcharge and a waiting period. You can avoid the surcharge and waiting period by taking the exclusion. A <a href=\"/glossary/gesundheitspruefung\">health check</a> can therefore matter for the extra portion.</p>"
      },
      {
        "id": "vs-switching",
        "h": "Tariff change versus insurer change",
        "html": "<p>A tariff change stays with your insurer and keeps your provision. A move to another insurer is different: see <a href=\"/glossary/anbieterwechsel\">changing insurer</a>. For tariff changes, ask your insurer in writing for a list of comparable tariffs.</p><p>A good moment to look is after a premium letter, after a life change such as a move to a new job, or when your income changes. Insurers have to handle your request, so the first step is yours.</p><p>Keep your request and the answer, and compare the new terms with the old ones before you sign. If you are unsure, a broker can read both documents with you.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>If your premium has risen or your needs have changed, check this right before you cancel anything. Also look at a higher <a href=\"/glossary/selbstbeteiligung\">deductible</a>. Our <a href=\"/health-insurance-companies-germany\">insurer overview</a> shows how providers differ.</p><p>A <a href=\"/free-consultation\">free consultation</a> can compare your current tariff with its alternatives.</p>"
      }
    ],
    "faq": [
      {
        "q": "Do I lose my ageing provision if I switch tariff?",
        "a": "No. Under § 204 VVG your earned rights and the ageing provision are carried over to the new tariff."
      },
      {
        "q": "Can the insurer refuse a tariff change?",
        "a": "For equivalent cover, the insurer must accept the switch. For wider benefits, it may add a surcharge or an exclusion for the extra part."
      }
    ],
    "related": [
      "anbieterwechsel",
      "altersrueckstellung",
      "beitragsanpassung",
      "sonderkuendigungsrecht",
      "selbstbeteiligung"
    ],
    "sources": [
      {
        "name": "§ 204 VVG, Tarifwechsel",
        "url": "https://www.gesetze-im-internet.de/vvg_2008/__204.html"
      }
    ]
  },
  {
    "slug": "anbieterwechsel",
    "term": "Anbieterwechsel",
    "en": "Changing private insurer",
    "title": "Anbieterwechsel: Switching Private Insurers",
    "description": "Switching from one private insurer to another can save money, but part of your ageing provision stays behind and a health check applies. Know the rules.",
    "short": "An Anbieterwechsel is a move from one private insurer to another. You need a new health check, and only part of your ageing provision moves with you. Your old contract ends only once the new cover is proven.",
    "keyFacts": [
      "Ordinary notice: end of a contract year, three months ahead (§ 205 (1) VVG).",
      "You must prove uninterrupted cover with the new insurer within two months of your cancellation (§ 205 (6) VVG).",
      "Ageing provision: only the share linked to the basic-tariff level can move, under date-based conditions (§ 204 VVG).",
      "The ageing provision of your compulsory long-term care insurance moves to the new insurer on request (§ 204 (3) VVG)."
    ],
    "sections": [
      {
        "id": "how-it-works",
        "h": "How the process works",
        "html": "<p>You apply to the new insurer first and go through its <a href=\"/glossary/gesundheitspruefung\">health check</a>. Only when you have the new policy do you cancel the old one. The law requires that your insurance cover is <strong>uninterrupted</strong>, and the cancellation only takes effect once you prove that to your old insurer.</p><p>Ordinary notice is usually three months before the end of a contract year, although a <a href=\"/glossary/sonderkuendigungsrecht\">special termination right</a> after a premium rise can shorten this.</p>"
      },
      {
        "id": "what-you-lose",
        "h": "What you can lose",
        "html": "<p>Your <a href=\"/glossary/altersrueckstellung\">ageing provision</a> does not move in full. Only the part tied to basic-tariff-level cover can be transferred, and only under the date conditions in § 204 VVG. A switch can therefore bring a lower premium today but weaker protection against price rises later. Your health may also have changed since you first applied.</p><p>The size of the loss depends on how long you have been insured and which contract rules apply to you. For contracts started on or after 1 January 2009, the share linked to basic-tariff-level cover moves with you. For older contracts, that transfer was only possible for switches made before 1 July 2009, so the provision generally stays behind. Ask your insurer for a statement of your provision and the amount it would transfer before you decide.</p><p>There is one more point: compare the tariff over a long period, not only the first year, and ask how it has developed in the past.</p>"
      },
      {
        "id": "alternatives",
        "h": "Check the cheaper alternative first",
        "html": "<p>Before you leave, test whether your own insurer has a cheaper tariff you can use under the <a href=\"/glossary/tarifwechselrecht\">tariff change right</a>. This keeps your provision intact and avoids a new health check for the cover you already have.</p><p>Timing matters as well. Because ordinary notice runs to the end of a contract year, an early start on the paperwork can save you from paying twice for a few months. Ask the new insurer for the earliest possible start date, so that the new policy begins exactly when the old one ends and no gap appears.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>Switch insurer only when the saving clearly exceeds the lost provision and your health record is still clean. Compare providers in our <a href=\"/health-insurance-companies-germany\">insurer overview</a> and run numbers in the <a href=\"/private-health-insurance-calculator\">calculator</a>.</p><p>A broker can model both routes. Book a <a href=\"/free-consultation\">free consultation</a> before you give notice.</p>"
      }
    ],
    "faq": [
      {
        "q": "Can I cancel before I have a new insurer?",
        "a": "You can give notice, but the cancellation only takes effect if you prove uninterrupted cover with a new insurer within the legal deadline. Without it, you stay insured."
      },
      {
        "q": "Do I lose all my ageing provision when I switch?",
        "a": "Not all of it, but only the part linked to the basic-tariff level can be taken along. The rest stays with your old insurer."
      }
    ],
    "related": [
      "tarifwechselrecht",
      "altersrueckstellung",
      "sonderkuendigungsrecht",
      "gesundheitspruefung",
      "beitragsanpassung"
    ],
    "sources": [
      {
        "name": "§ 204 VVG, Tarifwechsel",
        "url": "https://www.gesetze-im-internet.de/vvg_2008/__204.html"
      },
      {
        "name": "§ 205 VVG, Kündigung",
        "url": "https://www.gesetze-im-internet.de/vvg_2008/__205.html"
      }
    ]
  },
  {
    "slug": "altersrueckstellung",
    "term": "Altersrückstellung",
    "en": "Ageing provision",
    "title": "Altersrückstellung: Your Private Ageing Reserve",
    "description": "The Altersrückstellung is the ageing reserve built into private premiums. Learn about the 10% statutory surcharge and how it lowers premiums in old age.",
    "short": "The Altersrückstellung is a reserve your private insurer builds from your premiums while you are younger. It is used later to keep premiums from rising sharply with age. A statutory 10% surcharge feeds it between ages 21 and 60.",
    "keyFacts": [
      "Legal surcharge: 10% of the annual gross premium (§ 149 VAG).",
      "It applies from the calendar year after you turn 21 until the year you turn 60.",
      "The surcharge goes straight into the ageing provision.",
      "The reserve is later used to reduce premiums in old age."
    ],
    "sections": [
      {
        "id": "what-it-is",
        "h": "What the reserve does",
        "html": "<p>Health costs rise with age, but private premiums are meant to stay steadier. To do this, your insurer sets aside part of your premium while you are younger. This pot is the <strong>Altersrückstellung</strong>. It belongs to the insurer's pool of policyholders, and part of it follows you if you <a href=\"/glossary/anbieterwechsel\">change insurer</a>.</p><p>Think of it as saving for your own future premium rises. Younger policyholders pay a bit more than their current claims cost. The excess is stored and later released for older policyholders. This keeps premiums from growing sharply at the point in life when you are most likely to need care and may earn less.</p><p>The reserve is held for the whole group of insured persons in your tariff, so it is not a bank account you can withdraw.</p>"
      },
      {
        "id": "ten-percent",
        "h": "The statutory 10% surcharge",
        "html": "<p>By law, insurers add 10% to the annual premium for people in a defined age band: from the calendar year after the 21st birthday through the calendar year of the 60th birthday. This amount is credited directly to the reserve. It does not apply to fixed-term contracts, tariffs that normally end at retirement age or the <a href=\"/glossary/notlagentarif\">emergency tariff</a>. In practice you will see it as part of your premium, not as a separate line.</p>"
      },
      {
        "id": "relief-in-old-age",
        "h": "Relief in old age",
        "html": "<p>The accumulated provision is later used to lower premiums when you are older. This is why the surcharge is sometimes described as a built-in relief in old age. It softens the effect of rising claims costs but does not remove <a href=\"/glossary/beitragsanpassung\">premium adjustments</a> altogether.</p><p>One more point for people who plan to leave Germany: the reserve is not paid out, so leaving after many years can mean you have paid in for something you do not use. That is a reason to think about an <a href=\"/glossary/anwartschaftsversicherung\">expectancy policy</a> if you expect to return, and to look at how long you plan to stay before you pick a tariff.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>The earlier you start private cover, the more years you build this reserve. That is one reason the age at which you start matters. See how it shows up in real prices in our <a href=\"/private-health-insurance-cost\">cost guide</a>.</p><p>Not sure how long you will stay in Germany? A <a href=\"/free-consultation\">free consultation</a> will help you weigh it up.</p>"
      }
    ],
    "faq": [
      {
        "q": "Do I get the Altersrückstellung back if I leave Germany?",
        "a": "Generally no. It is not paid out in cash. It stays in the insurer's calculation to keep premiums stable, though part of it can follow you if you switch insurers in Germany."
      },
      {
        "q": "Is the 10% surcharge extra money on top of my premium?",
        "a": "It is built into the premium your insurer calculates. It is credited to your ageing provision each year."
      }
    ],
    "related": [
      "tarifwechselrecht",
      "anbieterwechsel",
      "beitragsanpassung",
      "anwartschaftsversicherung"
    ],
    "sources": [
      {
        "name": "§ 149 VAG, Prämienzuschlag",
        "url": "https://www.gesetze-im-internet.de/vag_2016/__149.html"
      }
    ]
  },
  {
    "slug": "selbstbeteiligung",
    "term": "Selbstbeteiligung",
    "en": "Deductible",
    "title": "Selbstbeteiligung: Deductible in Private Insurance",
    "description": "A Selbstbeteiligung is the amount you pay yourself each year before private insurance pays. See how it cuts your premium and the legal limit in the law.",
    "short": "A Selbstbeteiligung is the part of your medical costs you pay yourself each year, as a fixed amount or a percentage. A higher deductible lowers your monthly premium. The law limits how much you can agree.",
    "keyFacts": [
      "Legal limit: agreed deductibles may have an effect of at most €5,000 per person per calendar year (§ 193 (3) VVG).",
      "They can be a fixed amount, a percentage or both.",
      "Higher deductible means a lower premium, and the reverse.",
      "Some tariffs return part of your payments if you claim nothing."
    ],
    "sections": [
      {
        "id": "how-it-works",
        "h": "How it works",
        "html": "<p>You pay the first part of your treatment costs each year, and the insurer pays after that. You usually pay the doctor first, and then submit the bill. Hospitals often bill the insurer directly. In return, your premium is lower. Deductibles can be a flat sum per year, a percentage of each bill or a mix.</p>"
      },
      {
        "id": "the-limit",
        "h": "The legal limit",
        "html": "<p>To qualify as meeting the insurance duty, agreed deductibles for outpatient and inpatient treatment together may reach no more than <strong>€5,000 per person per calendar year</strong>. A tariff with a higher figure would not satisfy the <a href=\"/glossary/versicherungspflicht\">insurance duty</a>.</p><p>Two details matter. First, the deductible applies to the benefits covered by your tariff, so extras such as dental care may follow separate rules. Second, a deductible does not change what is covered, only who pays first. Some people add a deductible when they are young and cut it later, for example when they start a family. Always ask how that later change works, because a lower deductible can be treated as a better cover and trigger a new health check.</p><p>Remember also that your employer's subsidy follows your actual premium, so a higher deductible lowers the subsidy slightly as well.</p>"
      },
      {
        "id": "pick-wisely",
        "h": "Choosing the right level",
        "html": "<ul><li>Ask whether you could pay the deductible from savings in a bad year, for example after an operation or MRI.</li><li>Compare the yearly premium saving against the deductible. The break-even is how likely you are to claim above that level.</li><li>Think about a move later: some people lower the deductible when they start a family. See <a href=\"/family-health-insurance-germany\">family cover</a>.</li></ul><p>If you are at the employer cap, remember that your employer's share depends on the premium you actually pay, which is lower with a higher deductible.</p><p>A simple test is to ask: if I had a bad year with the full deductible, would I be fine? If the answer is yes, a higher level may suit you. If it would hurt, pick a lower one. Think of the deductible as a bet you can afford to lose, not as a way to squeeze out the lowest premium.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>A moderate deductible is often a sensible way to lower cost without taking on large risk, but it is not for everyone. Try figures in our <a href=\"/private-health-insurance-calculator\">calculator</a>, then ask for a <a href=\"/free-consultation\">free consultation</a> to review the trade-off.</p>"
      }
    ],
    "faq": [
      {
        "q": "Does the deductible apply per year or per treatment?",
        "a": "That depends on the tariff. Many use a yearly amount, others a percentage of each bill. Check the terms before you sign."
      },
      {
        "q": "Can I change my deductible later?",
        "a": "Often yes, under your tariff change right, but a lower deductible can come with a new health check for the added cover."
      }
    ],
    "related": [
      "beitragsrueckerstattung",
      "tarifwechselrecht",
      "kostenerstattungsprinzip",
      "notlagentarif"
    ],
    "sources": [
      {
        "name": "§ 193 VVG, Versicherungspflicht",
        "url": "https://www.gesetze-im-internet.de/vvg_2008/__193.html"
      }
    ]
  },
  {
    "slug": "nachversicherungsgarantie",
    "term": "Nachversicherungsgarantie",
    "en": "Guaranteed upgrade option",
    "title": "Nachversicherungsgarantie: Upgrade Without a Check",
    "description": "A Nachversicherungsgarantie lets you raise private cover after life events like marriage or a baby without a new health check. Check terms and deadlines.",
    "short": "A Nachversicherungsgarantie is a contract feature that lets you raise your private cover after set life events, such as marriage or a birth, without a new health check. It is offered by insurers in their terms, not set by general law.",
    "keyFacts": [
      "A contract option. The conditions differ by insurer and tariff.",
      "Typical triggers: marriage, birth or adoption of a child. Each tariff names its own events.",
      "You usually have a limited window to apply after the event.",
      "Without it, higher cover normally means a health check on the added part (§ 204 VVG)."
    ],
    "sections": [
      {
        "id": "what-it-is",
        "h": "What it is",
        "html": "<p>Say you take out a basic private tariff now and later want better hospital cover. Normally the insurer could exclude or surcharge the added part, because your health may have changed. A Nachversicherungsgarantie removes that hurdle for <strong>specific events</strong> that you can name in advance.</p><p>It is a promise in the insurer's tariff terms, so it is only as good as what is written there.</p><p>The guarantee matters most for young people and for those with small starting policies. A starter tariff is cheap now, but your life will change: a partner, a child, a better job. Each change brings new needs, and the one thing that can block an upgrade is a health condition that appeared in the meantime. A guarantee takes that risk away for the events it lists.</p><p>Not every insurer offers the same promise. Some name only a few events, some allow several uses, some cap the extra cover as a share of what you have. Insist on the exact text and keep a copy of the terms at the date you sign.</p>"
      },
      {
        "id": "points-to-check",
        "h": "What to check in the terms",
        "html": "<ul><li><strong>Triggers:</strong> which events count?</li><li><strong>Deadline:</strong> how soon after the event must you apply?</li><li><strong>Limits:</strong> how much extra cover can you add, and in which areas?</li><li><strong>Use:</strong> some tariffs allow it only a limited number of times.</li></ul>"
      },
      {
        "id": "related-tools",
        "h": "How it relates to similar tools",
        "html": "<p>An <a href=\"/glossary/optionstarif\">option tariff</a> has a similar aim but works through a separate, usually cheaper entry contract. Your <a href=\"/glossary/tarifwechselrecht\">tariff change right</a> by law covers equal benefits, with a <a href=\"/glossary/gesundheitspruefung\">health check</a> on anything extra.</p><p>Ask also whether the guarantee covers every area of the tariff or only some. For example, hospital upgrades may be included, while dental benefits may not. Ask for the list of covered upgrades in writing, and compare it between tariffs rather than relying on the headline promise.</p><p>Finally, remember that you must apply on time. The promise is valuable, but it expires if you miss the window.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>If you plan a family, ask for this guarantee in writing before you sign. It can save you a lot of trouble later. For young families, see <a href=\"/family-health-insurance-germany\">family health insurance</a>.</p><p>A <a href=\"/free-consultation\">free consultation</a> can compare which insurers give the best terms.</p>"
      }
    ],
    "faq": [
      {
        "q": "Is the Nachversicherungsgarantie required by law?",
        "a": "No. It is a feature that insurers include in their tariffs, so the conditions differ from one provider to another."
      },
      {
        "q": "Does it cover every upgrade I may want?",
        "a": "Not usually. Most terms limit it to named life events and to a set amount of extra cover."
      }
    ],
    "related": [
      "optionstarif",
      "tarifwechselrecht",
      "gesundheitspruefung",
      "kindernachversicherung"
    ],
    "sources": [
      {
        "name": "§ 204 VVG, Tarifwechsel",
        "url": "https://www.gesetze-im-internet.de/vvg_2008/__204.html"
      }
    ]
  },
  {
    "slug": "incoming-versicherung",
    "term": "Incoming-Versicherung",
    "en": "Incoming insurance",
    "title": "Incoming-Versicherung: Cover for Short Stays",
    "description": "Incoming-Versicherung is cover for people newly arriving in Germany for a limited stay. Learn what it offers, what it lacks and when it fits your visa.",
    "short": "An Incoming-Versicherung is a limited-term health policy for people who come to Germany for a set period. It is often cheaper than a full tariff, but it may not meet the legal duty for long-term residents. Always check the exact terms.",
    "keyFacts": [
      "Not a legal term. Insurers use it for tariffs aimed at people arriving from abroad.",
      "Often a fixed-term contract. Fixed-term contracts under § 195 (2) and (3) VVG are exempt from the 10% ageing surcharge (§ 149 VAG).",
      "Do not assume it meets the insurance duty. The law requires at least reimbursement of outpatient and inpatient treatment (§ 193 (3) VVG), so ask the insurer and the authority to confirm in writing.",
      "Check cover for pre-existing conditions, maternity and the end date."
    ],
    "sections": [
      {
        "id": "what-it-is",
        "h": "What it is",
        "html": "<p>The name is a market label, not a legal category. It usually describes a <strong>fixed-term private policy</strong> for people on a short stay, for example a research visit, a language course or a first few months before a job starts. Premiums are often lower than for a standard tariff because there is no long-term plan behind it.</p><p>Because the contract is short, the insurer often prices it for a stay with no long-term plan. You will usually not build any claim to later benefits, so think of it as a bridge, not as the start of a lifelong policy.</p>"
      },
      {
        "id": "limits",
        "h": "Where it can fall short",
        "html": "<ul><li>It may <strong>not</strong> meet the insurance duty for people who live in Germany long term. Check the tariff terms against <a href=\"/glossary/versicherungspflicht\">the legal duty</a>.</li><li>Pre-existing conditions are often excluded, and so can be pregnancy and routine care.</li><li>It often builds no <a href=\"/glossary/altersrueckstellung\">ageing provision</a>, so you start from zero if you later join a full tariff.</li><li>When the term ends, you may need a new <a href=\"/glossary/gesundheitspruefung\">health check</a>.</li></ul><p>If you are unsure which category applies to you, check three things before you buy: the visa type, the planned length of stay, and whether the authorities need proof of cover that matches the legal duty. Immigration offices and universities often state what they accept. Employers can also tell you how they treat employees on short stays.</p><p>For stays that grow longer than planned, think about what happens at the end of the term. A policy that cannot be extended may leave you with a gap, and then you apply for a full tariff at an age and health status that are less favourable than when you arrived.</p>"
      },
      {
        "id": "who-fits",
        "h": "Who it fits",
        "html": "<p>It tends to fit people with a clear end date for their stay and a visa that accepts this type of policy. If you plan to work and stay, a full private or public plan is usually the better foundation. See the <a href=\"/health-insurance-expats-germany\">expat guide</a> for typical routes.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>Before you buy, ask the immigration office or your employer what they accept for your visa. Then compare with a full tariff, as the price gap can be small. Our <a href=\"/health-insurance-germany\">health insurance guide</a> explains your options.</p><p>A <a href=\"/free-consultation\">free consultation</a> will check which cover your visa accepts.</p>"
      }
    ],
    "faq": [
      {
        "q": "Is an Incoming-Versicherung enough for a work visa?",
        "a": "It depends on the tariff and on what the authority accepts. Many people on long-term work visas need cover that meets the full legal duty, so ask before you buy."
      },
      {
        "q": "Can I switch from an incoming policy to a full tariff?",
        "a": "Yes, but you normally need a new health check, and your health at that time decides the terms."
      }
    ],
    "related": [
      "versicherungspflicht",
      "gesundheitspruefung",
      "anwartschaftsversicherung",
      "wartezeit"
    ],
    "sources": [
      {
        "name": "§ 193 VVG, Versicherungspflicht",
        "url": "https://www.gesetze-im-internet.de/vvg_2008/__193.html"
      },
      {
        "name": "§ 149 VAG, Prämienzuschlag",
        "url": "https://www.gesetze-im-internet.de/vag_2016/__149.html"
      }
    ]
  },
  {
    "slug": "optionstarif",
    "term": "Optionstarif",
    "en": "Option tariff",
    "title": "Optionstarif: A Low-Cost Entry With a Later Upgrade",
    "description": "An Optionstarif is a low-cost private entry tariff that lets you move to a fuller tariff later without a health check. See how it works and what to watch.",
    "short": "An Optionstarif is a low-priced private entry tariff with a right to move into a fuller tariff later, without a new health check. It suits students and young people who expect their income and needs to rise.",
    "keyFacts": [
      "An insurer product, not a statutory term. Rules differ by provider.",
      "You usually pay a lower premium now and may use the option within a set time.",
      "Upgrade options are often tied to events or to a time limit.",
      "The premium after a conversion depends on the tariff terms, including which entry age is used, so ask for it in writing."
    ],
    "sections": [
      {
        "id": "how-it-works",
        "h": "How it works",
        "html": "<p>You begin in a simple, cheaper tariff. The contract contains the right to move into a <strong>wider tariff</strong> later, without answering health questions again. Your health when you join is what counts, so later changes do not matter. Insurers often use this for students and trainees who expect to earn more later.</p><p>Option tariffs are designed around a common path: a student with little money now and a good job later. The entry tariff covers the basics at a low price. When the job starts, you use the option and move up to a tariff with more benefits, without answering health questions again. That is the key promise, and its value is highest if your health may change in the meantime.</p><p>The catch is that the later premium is based on the higher tariff. Ask how the insurer calculates it, including which age it uses, and compare it with the cost of simply starting in the fuller tariff.</p>"
      },
      {
        "id": "compare",
        "h": "Compared with similar tools",
        "html": "<p>The <a href=\"/glossary/nachversicherungsgarantie\">Nachversicherungsgarantie</a> raises cover inside one tariff after life events. An Optionstarif is a staged plan: low-cost entry first, bigger cover later. Both avoid a new <a href=\"/glossary/gesundheitspruefung\">health check</a> if you use them as written.</p>"
      },
      {
        "id": "watch",
        "h": "What to watch",
        "html": "<ul><li>Is the option limited by time or age?</li><li>Does the entry tariff meet the legal duty for your status? See <a href=\"/glossary/versicherungspflicht\">the insurance duty</a>.</li><li>What is the premium after the switch, and how does it compare with starting in a full tariff straight away?</li></ul><p>Ask what proof the insurer wants when you use the option. Also ask whether the option can be used more than once, and what happens if you let it expire. These small points can decide whether the plan works as you imagined.</p><p>Also compare the entry tariff on its own merits. Even a bridge tariff should pay for the treatments you are most likely to need, such as visits to an orthopaedist or a cardiologist, and should have fair limits on hospital stays.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>If you are a student or just starting out, an option tariff can bridge the gap. See the <a href=\"/health-insurance-students-germany\">student guide</a> for the wider picture.</p><p>Ask a broker to put the long-run cost side by side. A <a href=\"/free-consultation\">free consultation</a> takes one call.</p>"
      }
    ],
    "faq": [
      {
        "q": "Do I need a health check when I use the option?",
        "a": "That is the purpose of the option, but check the written conditions of your tariff, because terms differ by insurer."
      },
      {
        "q": "Is an Optionstarif cheaper overall?",
        "a": "Not always. It lowers your premium at the start, but the later tariff can cost more than if you had started there. Compare the total cost."
      }
    ],
    "related": [
      "nachversicherungsgarantie",
      "gesundheitspruefung",
      "tarifwechselrecht",
      "versicherungspflicht"
    ],
    "sources": [
      {
        "name": "§ 204 VVG, Tarifwechsel",
        "url": "https://www.gesetze-im-internet.de/vvg_2008/__204.html"
      }
    ]
  },
  {
    "slug": "beitragsrueckerstattung",
    "term": "Beitragsrückerstattung",
    "en": "Premium refund",
    "title": "Beitragsrückerstattung: Premium Refund Explained",
    "description": "A Beitragsrückerstattung returns part of your private premium if you make no or few claims. See how it works, the trade-off and the tax effect.",
    "short": "A Beitragsrückerstattung is a refund of part of your annual private premium if you submit no claims, or few, in a calendar year. It is set in your tariff terms and varies by insurer. Refunds can affect your tax deduction.",
    "keyFacts": [
      "A tariff feature. The amount and the rules differ by insurer.",
      "Usually tied to a calendar year without claims, or with claims below a set level.",
      "You may choose to pay some small bills yourself to keep the refund.",
      "Refunds can reduce the premium amount you may deduct for tax (§ 10 EStG)."
    ],
    "sections": [
      {
        "id": "how-it-works",
        "h": "How it works",
        "html": "<p>Some private tariffs return a portion of your annual premium if you claim little or nothing. Insurers write the details into the contract: the amount, the period and what counts as a claim. Some also have different steps, for example a larger refund after a full claim-free year.</p><p>Refunds come in several forms. Some insurers pay a fixed share of the premium after a claim-free year. Others use a step system where each further claim-free year raises the share. Others pay out of surplus, so the amount varies with the insurer's results. Check whether the promise is binding or only a possibility.</p><p>Also note how the insurer counts a claim. Some tariffs do not count certain items, such as preventive care, against the refund, so check which claims count. These small points decide whether the refund is really within reach for you.</p>"
      },
      {
        "id": "trade-off",
        "h": "The trade-off",
        "html": "<p>The refund only pays off if you do not submit claims. That can lead to a bad habit: paying a bill yourself to keep the refund, and so skipping care. For small amounts this can make sense. For an orthopaedist visit or an MRI that you need, health comes first. Compare the refund with your <a href=\"/glossary/selbstbeteiligung\">deductible</a>, as both reward low claims in different ways.</p><p>Ask the insurer to show the refund history of the tariff over the last years. A tariff that has paid refunds regularly is more credible than one that only promises them.</p>"
      },
      {
        "id": "tax",
        "h": "The tax side",
        "html": "<p>A refund can reduce the amount of premium you may deduct as a special expense in that year. See <a href=\"/glossary/steuerliche-absetzbarkeit\">tax deductibility</a>. Ask your tax adviser how this applies to your case.</p><p>A good rule is to treat the refund as a reward for good luck and not as a reason to avoid care. Keep your invoices even in claim-free years, in case you later decide to submit them or need them for tax. If you have a long-term condition, a refund tariff will rarely pay off, because claims are certain.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>Do not pick a tariff for the refund alone. Treat it as a bonus on top of sound cover. Our <a href=\"/private-health-insurance-cost\">cost guide</a> helps you judge the full price.</p><p>A <a href=\"/free-consultation\">free consultation</a> will compare tariffs with and without such a refund.</p>"
      }
    ],
    "faq": [
      {
        "q": "Does the refund apply if I only claim a small amount?",
        "a": "It depends on the tariff. Some pay a reduced refund, others none. Check the claim threshold in your terms."
      },
      {
        "q": "Is the refund guaranteed?",
        "a": "Only to the extent that your tariff terms promise it. Some insurers pay refunds from surplus, so read how yours is defined."
      }
    ],
    "related": [
      "selbstbeteiligung",
      "steuerliche-absetzbarkeit",
      "kostenerstattungsprinzip",
      "beitragsanpassung"
    ],
    "sources": [
      {
        "name": "§ 10 EStG, Sonderausgaben",
        "url": "https://www.gesetze-im-internet.de/estg/__10.html"
      }
    ]
  },
  {
    "slug": "psychotherapie",
    "term": "Psychotherapie",
    "en": "Psychotherapy cover",
    "title": "Psychotherapie: Therapy Cover in Private Insurance",
    "description": "How psychotherapy cover works in private health insurance: waiting periods, session limits, the health questionnaire and what to check before you apply.",
    "short": "Psychotherapy cover in private health insurance depends on your tariff, which sets the sessions, the conditions and any waiting period. Past therapy also matters at application, because the health questionnaire asks about it.",
    "keyFacts": [
      "Waiting periods for psychotherapy may be up to 8 months under § 197 VVG, if the tariff agrees one.",
      "Session numbers, approval steps and eligible therapists are set by the tariff.",
      "Past therapy and diagnoses are typically asked about in the health questionnaire (§ 19 VVG).",
      "Public insurance has its own rules and waiting lists, so the two systems differ in practice."
    ],
    "sections": [
      {
        "id": "what-tariffs-do",
        "h": "What private tariffs do",
        "html": "<p>There is no single private standard. Some tariffs cover psychotherapy fully with a generous number of sessions, others cap sessions per year or need your insurer's approval first. Many also limit cover to licensed psychotherapists or doctors with the right training. Always check the <strong>tariff terms</strong>, not only the sales brochure.</p><p>When you compare offers, ask four questions. How many sessions per year are covered? Is a pre-approval needed? Which therapists are accepted, for example those with a licence or a medical degree? Is there a limit on how long a course may last? The answers vary widely, and so does the price.</p><p>If you expect to need therapy, also ask about treatment in English. The practical question is whether you can find a therapist who offers it in English. A broker who works with internationals can tell you what the market looks like in your city.</p>"
      },
      {
        "id": "waiting-period",
        "h": "Waiting periods",
        "html": "<p>The law lets insurers agree waiting periods. For psychotherapy the maximum is eight months, longer than the general three months. Some tariffs waive them, so ask. See <a href=\"/glossary/wartezeit\">waiting periods</a>.</p><p>Whatever you choose, ask how the insurer treats treatment started before the policy begins. Care that is already under way is often handled differently from new care, and it is better to know the rule in advance.</p>"
      },
      {
        "id": "application",
        "h": "Therapy and your application",
        "html": "<p>The <a href=\"/glossary/gesundheitspruefung\">health questionnaire</a> usually asks about therapy and mental health diagnoses over a set number of years. Answer truthfully: a wrong answer can cost you your cover later. Past therapy can lead to a surcharge, an exclusion or a refusal at some insurers, while others are more open. A broker can ask several insurers without a formal application.</p><p>If you already have a therapist at home, ask whether a therapist in Germany would take you on, and whether your insurer will cover a session before the policy is in place. The two matters are connected: a start date for your cover and a start date for therapy should be planned together.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>If you may need therapy soon, or have had it recently, talk to a broker <em>before</em> you apply or cancel. Public insurance has no health questionnaire, so a move needs careful planning. See <a href=\"/switching-from-public-to-private-health-insurance\">switching to private</a> and <a href=\"/private-vs-public-health-insurance-germany\">the private versus public comparison</a>.</p><p>Book a <a href=\"/free-consultation\">free consultation</a> for a discreet first look.</p>"
      }
    ],
    "faq": [
      {
        "q": "Does private insurance pay for psychotherapy?",
        "a": "Many tariffs do, but the sessions, approvals and conditions differ. Check the terms of your tariff before you sign."
      },
      {
        "q": "Will I be refused because I had therapy before?",
        "a": "Not automatically. Outcomes range from standard acceptance to a surcharge, an exclusion or a refusal, and insurers differ."
      }
    ],
    "related": [
      "gesundheitspruefung",
      "wartezeit",
      "kostenerstattungsprinzip",
      "selbstbeteiligung"
    ],
    "sources": [
      {
        "name": "§ 197 VVG, Wartezeiten",
        "url": "https://www.gesetze-im-internet.de/vvg_2008/__197.html"
      },
      {
        "name": "§ 19 VVG, Anzeigepflicht",
        "url": "https://www.gesetze-im-internet.de/vvg_2008/__19.html"
      }
    ]
  },
  {
    "slug": "kindernachversicherung",
    "term": "Kindernachversicherung",
    "en": "Insuring a newborn",
    "title": "Kindernachversicherung: Insuring Your Newborn",
    "description": "Kindernachversicherung lets you add a newborn to your private insurer without a health check, if you apply within two months of birth. See the conditions.",
    "short": "Kindernachversicherung is the right to insure a newborn with your private insurer from birth, with no risk surcharge, if you apply within two months of the birth. At least one parent must already be insured with that insurer.",
    "keyFacts": [
      "Legal basis: § 198 VVG.",
      "Apply no later than two months after the day of birth. Cover then starts at birth.",
      "No risk surcharge may be charged for a newborn.",
      "No waiting period for the newborn. The insurer may require the parent to have been insured for up to three months."
    ],
    "sections": [
      {
        "id": "the-rule",
        "h": "The rule",
        "html": "<p>If at least one parent has private insurance, the insurer must take the newborn from the moment of birth. You must apply <strong>within two months after the birth</strong>; the cover then runs back to the day of birth. The insurer may ask that the parent has been insured for a minimum time, up to three months.</p>"
      },
      {
        "id": "limits",
        "h": "Limits to know",
        "html": "<ul><li>The child's cover may not be higher or wider than the parent's.</li><li>For a newborn, the insurer may not add a risk surcharge, whatever the child's health.</li><li>Adopted minors are treated differently: a surcharge can apply, but only up to a limit.</li><li>The rule does not cover foreign or travel insurance if the child already has other cover.</li></ul><p>Some practical points make the process smoother. Tell your insurer about the pregnancy early, so that you know which documents it will need and how fast it can issue a policy. After the birth, send the application and the birth certificate within the two-month window, and keep proof of the date you sent them.</p><p>Also think ahead about the type of cover. The newborn cannot have wider cover than the parent, so if you want better benefits for the child, you may need to improve your own tariff first. Private child premiums are separate for each child, which affects the family budget compared with public family cover.</p>"
      },
      {
        "id": "compare",
        "h": "Public cover for comparison",
        "html": "<p>In public insurance, children can often be covered through family insurance at no extra premium, while private insurance charges a separate child premium. See <a href=\"/family-health-insurance-germany\">family health insurance</a> for how the costs compare, and <a href=\"/glossary/nachversicherungsgarantie\">upgrade guarantees</a> if you want better cover for the family.</p><p>If the other parent is publicly insured and you are privately insured, or the reverse, ask which system makes more sense for the child. The decision can be changed in some cases, but not always, so think about it before the birth. A broker can compare the costs for your family.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>Put the two-month deadline in your calendar the day you learn of the pregnancy, and ask your insurer what documents it needs, such as a birth certificate. Also check the <a href=\"/glossary/wartezeit\">waiting rules</a> for maternity cover while you are expecting.</p><p>A <a href=\"/free-consultation\">free consultation</a> can plan the family steps with you.</p>"
      }
    ],
    "faq": [
      {
        "q": "What if I miss the two-month deadline?",
        "a": "Then the guaranteed right under § 198 VVG may no longer apply, and a normal application with a health check could be needed. Do not wait."
      },
      {
        "q": "Does my child need a health check?",
        "a": "Not if you apply in time. The insurer cannot charge a risk surcharge for a newborn."
      }
    ],
    "related": [
      "wartezeit",
      "nachversicherungsgarantie",
      "gesundheitspruefung",
      "versicherungspflicht"
    ],
    "sources": [
      {
        "name": "§ 198 VVG, Kindernachversicherung",
        "url": "https://www.gesetze-im-internet.de/vvg_2008/__198.html"
      }
    ]
  },
  {
    "slug": "wartezeit",
    "term": "Wartezeit",
    "en": "Waiting period",
    "title": "Wartezeit: Waiting Periods in Private Insurance",
    "description": "A Wartezeit is a period after you join when some benefits are not yet paid. See the legal limits for private insurance and how earlier cover is credited.",
    "short": "A Wartezeit is a period after the contract starts when the insurer does not yet pay certain benefits. The law caps it at three months in general and eight months for maternity, psychotherapy and dental care.",
    "keyFacts": [
      "Legal basis: § 197 VVG.",
      "General limit: three months.",
      "Eight months at most for childbirth, psychotherapy, dental treatment, dentures and orthodontics.",
      "Earlier public or private cover can be credited if you apply within two months of the previous cover ending."
    ],
    "sections": [
      {
        "id": "the-limits",
        "h": "The legal limits",
        "html": "<p>Waiting periods are not compulsory. Where an insurer sets one, § 197 VVG caps it. The general maximum is <strong>three months</strong>. A longer cap of <strong>eight months</strong> applies to childbirth, psychotherapy, dental treatment, dentures and orthodontics. For private long-term care cover, the cap is three years.</p><p>Some tariffs waive waiting periods altogether, so ask.</p><p>For compulsory private care insurance, time already spent in the public care scheme must be credited toward any waiting period (§ 23 (6) SGB XI). If you come from public insurance, ask your insurer to confirm in writing how much time it credits.</p>"
      },
      {
        "id": "crediting",
        "h": "Crediting earlier cover",
        "html": "<p>Time in public insurance or in another private health cost policy counts toward the wait, if the new policy follows directly and you apply within two months of the old one ending. This is why a clean hand-over matters when you move from public to private. See <a href=\"/switching-from-public-to-private-health-insurance\">switching to private</a>.</p><p>A good way to deal with waiting periods is to avoid them. If you move from public insurance, you can ask the new insurer to credit your time there, as long as you apply within two months of the old cover ending. If you come from a foreign insurer, ask whether the insurer will treat that time as earlier cover, as the rules for credit are mainly written for German cover.</p><p>If you cannot avoid a waiting period, plan around it. Postpone elective treatment such as dental work, or time a pregnancy with the end of the period. Emergencies are usually handled separately, but check the wording of your tariff first.</p>"
      },
      {
        "id": "emergencies",
        "h": "Emergencies and accidents",
        "html": "<p>Insurers can only set waiting periods in line with their terms. Check whether acute emergencies and accidents are exempt in your tariff. Many tariffs do exempt them.</p><p>Always ask for the waiting periods in writing, per benefit, before you sign. A brochure may say that there is none, while the terms mention one for dental care or therapy. The tariff terms are what count, not the sales text.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>If you plan a baby or dental work, ask for a tariff without a waiting period, or time your start so that earlier cover bridges the gap. See <a href=\"/glossary/kindernachversicherung\">insuring a newborn</a> and <a href=\"/glossary/psychotherapie\">psychotherapy cover</a>.</p><p>A <a href=\"/free-consultation\">free consultation</a> can find tariffs with no waiting periods.</p>"
      }
    ],
    "faq": [
      {
        "q": "Are waiting periods compulsory in private insurance?",
        "a": "No. Insurers may agree them, but only up to the legal limits, and many tariffs have none."
      },
      {
        "q": "Does my public insurance time count?",
        "a": "It can, if the private policy starts directly after and you apply within two months after the public cover ends."
      }
    ],
    "related": [
      "psychotherapie",
      "kindernachversicherung",
      "gesundheitspruefung",
      "incoming-versicherung"
    ],
    "sources": [
      {
        "name": "§ 197 VVG, Wartezeiten",
        "url": "https://www.gesetze-im-internet.de/vvg_2008/__197.html"
      }
    ]
  },
  {
    "slug": "kostenerstattungsprinzip",
    "term": "Kostenerstattungsprinzip",
    "en": "Pay first, claim back",
    "title": "Kostenerstattungsprinzip: Pay First, Claim Back",
    "description": "Under the Kostenerstattungsprinzip you pay the doctor first and your private insurer reimburses you. See how it differs from public insurance.",
    "short": "Under the Kostenerstattungsprinzip you receive the bill, pay it, and send it to your private insurer for reimbursement. Public insurance mostly works the other way, with benefits in kind where the doctor bills the insurer directly.",
    "keyFacts": [
      "Private insurance: you are the patient and the customer of the doctor, and the insurer reimburses you.",
      "Public insurance: benefits in kind are the default (§ 2 (2) SGB V).",
      "Hospitals often bill the private insurer directly, but doctors usually bill you.",
      "Reimbursement follows your tariff and any deductible."
    ],
    "sections": [
      {
        "id": "how-it-works",
        "h": "How it works in private cover",
        "html": "<p>You visit the doctor, receive an invoice, pay it and send it to your insurer, usually through an app or by post. The insurer then repays the covered part, minus any <a href=\"/glossary/selbstbeteiligung\">deductible</a>. Fees follow the doctors' fee scale: see <a href=\"/glossary/gebuehrenordnung-fuer-aerzte\">GOÄ</a>.</p>"
      },
      {
        "id": "vs-public",
        "h": "Compared with public insurance",
        "html": "<p>In public insurance, benefits are provided as services in kind. Your insurer contracts with providers, so you normally do not pay the doctor directly. That is why many people find the private system less familiar. Read more in <a href=\"/private-vs-public-health-insurance-germany\">private versus public</a>.</p><p>The system also gives you a clear overview. Every invoice lists the services and fees, and you see what the insurer paid and what it did not. This transparency helps you spot mistakes, and lets you compare doctors' bills for similar services.</p>"
      },
      {
        "id": "practical",
        "h": "Practical points",
        "html": "<ul><li>Keep your invoices and submit them promptly.</li><li>Hospitals often agree to bill the insurer directly for stays.</li><li>Unusually large bills can be checked with the insurer before treatment, so ask for a cost approval.</li><li>You carry the cash flow for a while, so keep a small buffer.</li></ul><p>A few habits make the system easy. Submit invoices as photos through your insurer's app, soon after you pay. Check that the invoice lists the service codes and the multiplier, as the insurer needs these. If a bill looks too high, ask the doctor about it or ask the insurer to review it before you pay.</p><p>For planned treatment that costs a lot, such as surgery or a long course of therapy, ask the insurer to confirm cover in writing before you start. It does not cost anything, and it avoids surprises. For emergencies, you can sort out the paperwork later.</p><p>If you travel often, keep in mind that treatment abroad is also billed to you first, and the rules for repayment follow your tariff. Check what your policy says about stays outside Germany before you rely on it.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>This system gives you an itemised view of costs and the choice of doctors, but it needs some admin. Digital submission has made it quick. For costs, see the <a href=\"/private-health-insurance-cost\">cost guide</a>.</p><p>A <a href=\"/free-consultation\">free consultation</a> can walk you through a typical first claim.</p>"
      }
    ],
    "faq": [
      {
        "q": "Do I always pay the doctor first?",
        "a": "Usually yes for doctor visits. Hospitals often bill the insurer directly. Ask at registration."
      },
      {
        "q": "How long does reimbursement take?",
        "a": "That depends on the insurer. Speed varies, so ask your insurer for its usual processing time."
      }
    ],
    "related": [
      "gebuehrenordnung-fuer-aerzte",
      "selbstbeteiligung",
      "beitragsrueckerstattung",
      "krankentagegeld"
    ],
    "sources": [
      {
        "name": "§ 2 SGB V, Leistungen",
        "url": "https://www.gesetze-im-internet.de/sgb_5/__2.html"
      }
    ]
  },
  {
    "slug": "his",
    "term": "HIS (Hinweis- und Informationssystem)",
    "en": "Insurers' information system",
    "title": "HIS: The Insurers' Hinweis- und Informationssystem",
    "description": "HIS is a shared insurance industry database that insurers use to check risks. Learn what it stores and how to request your free self-disclosure online.",
    "short": "HIS, the Hinweis- und Informationssystem, is a shared database of the German insurance industry. Insurers report unusual claims and some high-risk circumstances to it. You can request your own data free of charge once a year.",
    "keyFacts": [
      "Run by a company on behalf of the insurance association GDV, in Wiesbaden.",
      "Entries are generally deleted after four calendar years.",
      "You can request a free self-disclosure once a year, and ask for corrections.",
      "Entries can lead to higher premiums or a refused application, and so can errors."
    ],
    "sections": [
      {
        "id": "what-it-is",
        "h": "What HIS is",
        "html": "<p>HIS is a database that member insurers use to spot fraud and unusual risks. Reports cover property, vehicles and persons, and the persons category includes lines such as life, disability, legal expenses and travel cover. Rejected applications because of pre-existing conditions can also be recorded.</p><p>It is useful to see your own data before a major application.</p>"
      },
      {
        "id": "why-it-matters",
        "h": "Why it matters to you",
        "html": "<p>When you apply for insurance, the insurer may look you up. An entry could lead to a higher premium or a refusal, whether it is accurate or not. This can matter alongside the <a href=\"/glossary/gesundheitspruefung\">health check</a> for private health insurance.</p><p>Entries are made for reasons such as repeated claims, suspected fraud or a refused application due to a risk. If you spot an error in your data, you have the right to ask for a correction.</p><p>The database is not a blacklist. A single entry does not mean you will be refused, but a pattern can lead to a higher premium or to a closer look. For this reason, many careful applicants request their data before making a big application, in the same way they would check any record that others may use about them.</p>"
      },
      {
        "id": "your-rights",
        "h": "Your rights",
        "html": "<ul><li>You can request a <strong>free self-disclosure</strong> once a year, in writing or through the operator's online form.</li><li>If you spot errors, you can ask for a correction.</li><li>Entries are normally removed after four calendar years.</li></ul><p>If an entry is wrong, send your correction request in writing and keep proof. If you disagree with the outcome, you can also ask the data protection authority for help.</p><p>If you find nothing, you have lost nothing: a clean result is useful to know before you apply.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>If you have been refused cover before, or had many claims in a short period, request your HIS data before you apply. If something is wrong, you can fix it first. For the application itself, see <a href=\"/private-health-insurance-eligibility\">who can get private cover</a>.</p><p>A <a href=\"/free-consultation\">free consultation</a> can help you prepare.</p>"
      }
    ],
    "faq": [
      {
        "q": "Is HIS the same as a credit check?",
        "a": "No. It is an insurance-industry database about claims and risks, not your credit record."
      },
      {
        "q": "How do I see what is stored about me?",
        "a": "Ask for the free self-disclosure from the operator, once a year, using the online form or a written request with ID."
      }
    ],
    "related": [
      "gesundheitspruefung",
      "basistarif",
      "wartezeit",
      "anbieterwechsel"
    ],
    "sources": [
      {
        "name": "Verbraucherzentrale, HIS and free self-disclosure",
        "url": "https://www.verbraucherzentrale.de/wissen/geld-versicherungen/weitere-versicherungen/his-verbraucherinnen-sollten-recht-auf-kostenlose-selbstauskunft-nutzen-11503"
      }
    ]
  },
  {
    "slug": "pflegepflichtversicherung",
    "term": "Pflegepflichtversicherung",
    "en": "Compulsory long-term care insurance",
    "title": "Pflegepflichtversicherung: Compulsory Care Insurance",
    "description": "The Pflegepflichtversicherung is mandatory long-term care insurance. Privately insured people must take it out with benefits equal to the public scheme.",
    "short": "The Pflegepflichtversicherung is compulsory long-term care insurance. Anyone with private health insurance must also hold private care insurance, with benefits at least equal to the public care scheme under SGB XI.",
    "keyFacts": [
      "Legal basis for private cover: § 23 SGB XI.",
      "Benefits must match the public scheme in type and scope.",
      "You can take it out with a different private insurer, within six months of the duty starting.",
      "Public long-term care contribution rate for 2027: 3.6%."
    ],
    "sections": [
      {
        "id": "the-duty",
        "h": "The duty",
        "html": "<p>Care insurance is separate from health insurance, but linked: if you are privately insured for health, you must take out and keep <strong>private care insurance</strong> too. Its benefits must be at least equal to the public scheme, for example in how care need is judged and graded. Where applicable, the same applies to the family members covered on your contract.</p><p>Care insurance pays when you need regular help with daily life because of illness, disability or age. Benefits are tied to a care grade, which is assessed by a medical service using national criteria. Private insurers must use the same criteria as the public scheme, so a care grade in one system is not harder to reach in the other.</p><p>Private care insurance also credits your earlier time in the public care scheme toward waiting periods. If you move from public to private, ask your insurer to confirm how much time it will count, as this can matter if you later need care.</p>"
      },
      {
        "id": "choice-of-insurer",
        "h": "Choice of insurer",
        "html": "<p>The care policy normally sits with your health insurer, but you can pick another private insurer within six months of the duty starting. Any cancellation only takes effect once you show uninterrupted cover with the new one.</p>"
      },
      {
        "id": "costs",
        "h": "Costs and employer share",
        "html": "<p>In public insurance the care contribution is a fixed percentage of income, 3.6% for 2027. In private insurance it is a premium that depends on your tariff and age. For employees, the employer share is capped: for 2027 the cap is €114.75 a month for care, within a total cap of €672.56 a month (€557.81 for health plus €114.75 for care). See <a href=\"/glossary/beitragsbemessungsgrenze\">the contribution ceiling</a>.</p><p>The premium for care insurance in private cover depends on your age and entry date. A broker will show it as a separate line in the offer, so you can compare it between insurers. Because the benefits are fixed by law, price is the main difference, along with the insurer's service quality.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>When you compare offers, make sure the care premium is included, as brochures often show health cover only. Our <a href=\"/private-health-insurance-cost\">cost guide</a> shows the total. Also see <a href=\"/glossary/versicherungspflicht\">the insurance duty</a> for the wider rule.</p><p>A <a href=\"/free-consultation\">free consultation</a> will show you the full monthly figure.</p>"
      }
    ],
    "faq": [
      {
        "q": "Is care insurance part of my health policy?",
        "a": "It is a separate, compulsory policy that normally comes with your private health insurance. Prices are often quoted together."
      },
      {
        "q": "Can I choose a different care insurer?",
        "a": "Yes, within six months of the duty starting. The old cancellation takes effect only once the new cover is proven."
      }
    ],
    "related": [
      "versicherungspflicht",
      "beitragsbemessungsgrenze",
      "steuerliche-absetzbarkeit",
      "basistarif"
    ],
    "sources": [
      {
        "name": "§ 23 SGB XI",
        "url": "https://www.gesetze-im-internet.de/sgb_11/__23.html"
      }
    ]
  },
  {
    "slug": "gebuehrenordnung-fuer-aerzte",
    "term": "Gebührenordnung für Ärzte (GOÄ)",
    "en": "Medical fee schedule",
    "title": "GOÄ: The Doctors' Fee Schedule Explained",
    "description": "The GOÄ is the fee schedule doctors use to bill private patients. Learn how fee multipliers work, what the 2.3 rate means and when higher fees are allowed.",
    "short": "The Gebührenordnung für Ärzte (GOÄ) sets how doctors bill private patients. Each service has a base fee, which is multiplied by a factor, normally up to 2.3. Higher factors up to 3.5 need a written justification.",
    "keyFacts": [
      "Legal basis: § 5 GOÄ.",
      "Range: from the single rate up to 3.5 times the base rate.",
      "Standard threshold: 2.3 times. Going above needs special reasons.",
      "Lower caps apply to some groups: 2.5 times (threshold 1.8) and 1.3 times (threshold 1.15)."
    ],
    "sections": [
      {
        "id": "how-it-works",
        "h": "How billing works",
        "html": "<p>Each medical service has a point value, which the law converts into a base fee. The doctor then applies a <strong>multiplier</strong> that reflects difficulty, time and circumstances. For most services the normal threshold is 2.3 times the base fee. Above that, up to 3.5 times, the doctor must give reasons that relate to the case.</p>"
      },
      {
        "id": "special-groups",
        "h": "Lower caps for some services",
        "html": "<p>Some service groups have lower limits. For certain chapters the maximum is 2.5 times with a threshold of 1.8, and for others 1.3 times with a threshold of 1.15. If a service you booked as a chosen-doctor service is performed neither by that doctor nor by a deputy named to you before the contract, the maximum also falls (§ 5 para. 5 GOÄ: 3.5 becomes 2.3, and 2.5 becomes 1.8).</p><p>The scale gives each treatment a number, such as a consultation or a scan, with a fixed point value. Doctors cannot invent their own prices. They only choose the multiplier within the legal range. This is why you can often compare two bills for the same service and see that the base is the same, with only the multiplier different.</p><p>Insurance tariffs react to these rules in different ways, so read the terms on chief-physician treatment and on fee factors in hospital cover.</p>"
      },
      {
        "id": "your-tariff",
        "h": "What your insurer pays",
        "html": "<p>Your tariff decides how much of a bill it reimburses. Some tariffs pay up to the 3.5 factor, others only up to 2.3, and some reimburse fully for typical doctor bills. The difference shows in <a href=\"/glossary/kostenerstattungsprinzip\">pay-first, claim-back</a> cases such as an orthopaedist visit or an MRI. Always ask what factor is covered.</p><p>Another habit worth building: ask for a cost estimate before planned treatment. A good doctor can tell you the multiplier they expect to use. Send it to your insurer to confirm what it will pay. That way you know your share before you start, and you avoid a shock on the invoice.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>When comparing tariffs, check the maximum fee factor and what happens above it. A cheap tariff that stops at 2.3 can leave you with extra bills. See <a href=\"/private-health-insurance-cost\">what private cover costs</a> and the <a href=\"/health-insurance-companies-germany\">insurer overview</a>.</p><p>A <a href=\"/free-consultation\">free consultation</a> can explain the fee terms in your offer.</p>"
      }
    ],
    "faq": [
      {
        "q": "What does a 2.3 factor mean?",
        "a": "It means the doctor charges 2.3 times the base fee for the service. It is the usual threshold. Above it, the doctor needs case-related reasons and must explain them in writing on the bill (§ 12 (3) GOÄ)."
      },
      {
        "q": "Does my insurer pay factors above 2.3?",
        "a": "That depends on your tariff. Some pay up to 3.5, others stop earlier, so check before you rely on it."
      }
    ],
    "related": [
      "kostenerstattungsprinzip",
      "selbstbeteiligung",
      "basistarif",
      "beitragsrueckerstattung"
    ],
    "sources": [
      {
        "name": "§ 5 GOÄ, Bemessung der Gebühren",
        "url": "https://www.gesetze-im-internet.de/go__1982/__5.html"
      }
    ]
  },
  {
    "slug": "krankengeld",
    "term": "Krankengeld",
    "en": "Public sick pay",
    "title": "Krankengeld: Sick Pay in Public Insurance",
    "description": "Krankengeld is the sick pay of public health insurance when you are off work long term. See how it is calculated and how it differs from private cover.",
    "short": "Krankengeld is the sick pay paid by public health insurance when you cannot work because of illness and your employer has stopped paying. It is 70% of your gross earnings, capped at 90% of your net pay.",
    "keyFacts": [
      "Legal basis: § 47 SGB V.",
      "Amount: 70% of regular gross earnings, at most 90% of net pay.",
      "Earnings count only up to the daily contribution ceiling.",
      "Paid per calendar day, with a full month counting as 30 days.",
      "For the same illness: at most 78 weeks within three years (§ 48 SGB V)."
    ],
    "sections": [
      {
        "id": "how-it-works",
        "h": "How it works",
        "html": "<p>In public insurance, Krankengeld steps in when your employer's continued pay ends and you are still unable to work. Its level is set by law: <strong>70% of your regular gross earnings</strong>, but no more than 90% of your net earnings. Only earnings up to the daily <a href=\"/glossary/beitragsbemessungsgrenze\">contribution ceiling</a> count.</p><p>Two points often surprise newcomers. First, public Krankengeld does not start on the first day of illness. Employees keep their normal pay for the first period, and the insurer steps in afterwards, so the first weeks are covered by your employer. Second, the amount is lower than your normal pay. If your fixed costs are high, the gap can matter.</p><p>Employers must continue pay for up to six weeks of illness (§ 3 EFZG), so for employees Krankengeld normally starts on day 43. For the same illness it is paid for at most 78 weeks within three years, counted from the start of the incapacity, and the weeks of continued employer pay count toward that limit (§ 48 (1) and (3) SGB V). People who earn above the ceiling see the formula applied only to the part up to the ceiling.</p>"
      },
      {
        "id": "vs-private",
        "h": "How private insurance differs",
        "html": "<p>Private insurance has no automatic equivalent. Instead, you choose a <a href=\"/glossary/krankentagegeld\">Krankentagegeld</a>: a daily amount you pick yourself, with a waiting period you also choose. Public Krankengeld is a legal entitlement with a formula, while private cover is a contract that you set up, and you pay extra for it.</p><p>The two systems also differ in who decides the amount. In public cover, the law sets a formula that everyone in the same situation gets. In private cover, you decide, within the limits that the insurer accepts for your income.</p>"
      },
      {
        "id": "who-gets-it",
        "h": "Who it applies to",
        "html": "<p>Employees in public insurance normally have an entitlement. For the self-employed in public cover, the entitlement may depend on the election you made, so check your terms. See <a href=\"/health-insurance-freelancers-germany\">freelancer cover</a>.</p><p>If you are an employee who may later leave public insurance, think about how your sick pay protection will look afterwards. In private cover, the equivalent has to be bought and set up, and the amount is yours to choose. Do not leave this open on the day you switch.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>When you consider private cover, think about how you would pay your bills during a long illness. For employees, public Krankengeld is automatic, while in private cover you must set up the equivalent. See <a href=\"/private-vs-public-health-insurance-germany\">the private versus public comparison</a>.</p><p>A <a href=\"/free-consultation\">free consultation</a> can size the right daily amount.</p>"
      }
    ],
    "faq": [
      {
        "q": "How much is Krankengeld?",
        "a": "70% of your regular gross earnings, capped at 90% of your net earnings, and counted only up to the contribution ceiling."
      },
      {
        "q": "Does private insurance have Krankengeld?",
        "a": "Not under that name. It has Krankentagegeld, which you choose and pay for as an addition."
      }
    ],
    "related": [
      "krankentagegeld",
      "beitragsbemessungsgrenze",
      "versicherungspflicht",
      "steuerliche-absetzbarkeit"
    ],
    "sources": [
      {
        "name": "§ 47 SGB V, Krankengeld",
        "url": "https://www.gesetze-im-internet.de/sgb_5/__47.html"
      }
    ]
  },
  {
    "slug": "krankentagegeld",
    "term": "Krankentagegeld",
    "en": "Private daily sick pay",
    "title": "Krankentagegeld: Private Daily Sick Pay",
    "description": "Krankentagegeld is optional private daily sick pay that replaces income during long illness. See how to choose the amount and the waiting period.",
    "short": "Krankentagegeld is a daily payment from your private insurer when you cannot work because of illness. You choose the daily amount and the waiting period before it starts. Unlike public Krankengeld, it is a contract you set up.",
    "keyFacts": [
      "Chosen amount and chosen start day. Both set the price.",
      "Premium parts for daily sick pay are not part of the basic-cover tax deduction and fall under the capped heading for other insurance (§ 10 (1) No. 3a EStG).",
      "Public equivalent: Krankengeld at 70% of gross, capped at 90% of net (§ 47 SGB V).",
      "Particularly relevant for freelancers, who have no employer pay."
    ],
    "sections": [
      {
        "id": "how-it-works",
        "h": "How it works",
        "html": "<p>You choose a daily amount and a start day, for example after your employer's pay stops or after a set number of weeks. If you are certified unable to work, the insurer pays the agreed amount for each day, up to the tariff limits. A short waiting period costs more, a longer one less.</p><p>Because you may rely on it for months, check the evidence the insurer asks for, such as a doctor's certificate, and how quickly it pays after you send it. A tariff that pays promptly is worth more than one with a slightly lower price.</p>"
      },
      {
        "id": "choose-right",
        "h": "Choosing the right amount",
        "html": "<ul><li>Base it on your <strong>net income</strong> and fixed costs, so the daily amount covers rent and insurance.</li><li>Check whether the insurer accepts your amount, since it may ask for proof of income and limit the total.</li><li>Look at the conditions for how long it pays and what ends it.</li></ul><p>A common mistake is to pick a daily amount that matches your gross pay. You also have fixed costs and no pay from an employer, so think in terms of net income and what you must pay each month. Another is to pick the shortest waiting period without checking the price. If you have savings that cover the first weeks, a longer waiting period lowers your premium a lot.</p><p>Also ask what ends the payments, for example a return to work, a set time limit, or a medical finding that you can no longer work in your job.</p>"
      },
      {
        "id": "employees-and-freelancers",
        "h": "Employees and freelancers",
        "html": "<p>Employees get continued pay from their employer first, so cover usually starts later. Freelancers have no such pay, so they often choose an earlier start. See <a href=\"/health-insurance-freelancers-germany\">freelancer cover</a>. Compare with the public system in <a href=\"/glossary/krankengeld\">Krankengeld</a>.</p><p>Review the amount every few years. If your income rises, the cover should rise with it, or the gap grows without you noticing. Some tariffs allow an increase without a new health check, so ask what applies to yours.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>It is easy to overlook, as it is separate from medical cost cover. Add it to your offer and see the total in the <a href=\"/private-health-insurance-calculator\">calculator</a>. Tax effects are explained under <a href=\"/glossary/steuerliche-absetzbarkeit\">tax deductibility</a>.</p><p>A <a href=\"/free-consultation\">free consultation</a> will help you set a sensible amount.</p>"
      }
    ],
    "faq": [
      {
        "q": "Is Krankentagegeld compulsory?",
        "a": "No. It is an optional part of a private contract, but it matters if you depend on your income."
      },
      {
        "q": "Does a longer waiting period lower the premium?",
        "a": "Yes. The later the payments start, the lower the premium, so pick the day you can bridge from your savings or employer pay."
      }
    ],
    "related": [
      "krankengeld",
      "steuerliche-absetzbarkeit",
      "selbstbeteiligung",
      "versicherungspflicht"
    ],
    "sources": [
      {
        "name": "§ 47 SGB V, Krankengeld",
        "url": "https://www.gesetze-im-internet.de/sgb_5/__47.html"
      },
      {
        "name": "§ 10 EStG, Sonderausgaben",
        "url": "https://www.gesetze-im-internet.de/estg/__10.html"
      }
    ]
  },
  {
    "slug": "beitragsanpassung",
    "term": "Beitragsanpassung",
    "en": "Premium adjustment",
    "title": "Beitragsanpassung: Why Private Premiums Change",
    "description": "A Beitragsanpassung is a premium change in private insurance. Learn the legal triggers in § 155 VAG, who checks them and what you can do about a rise.",
    "short": "A Beitragsanpassung is a change to your private premium. It may happen only if claims or life expectancy deviate enough from the original calculation, and only with approval from an independent trustee. You have a right to react.",
    "keyFacts": [
      "Legal basis: § 155 VAG.",
      "Claims trigger: deviation of more than 10% for a tariff, or lower if the contract terms say so.",
      "Mortality trigger: deviation of more than 5%.",
      "Premium changes need the consent of an independent trustee."
    ],
    "sections": [
      {
        "id": "triggers",
        "h": "The two legal triggers",
        "html": "<p>At least once a year your insurer compares the benefits it has to pay with those it calculated for each tariff. If they differ by more than <strong>10%</strong> (or a lower threshold set in the terms), all premiums of the tariff must be reviewed. It also compares calculated and actual life expectancy. A deviation of more than <strong>5%</strong> triggers a review as well. If the deviation is not just temporary, premiums are adjusted.</p><p>Increases are not a sign that something has gone wrong with your insurer. Medical costs rise, people live longer, and the insurer must keep its calculation in line with reality. The law tries to make sure that this happens in an orderly way: a clear trigger, a check, and the trustee's consent.</p><p>What you can do is to prepare. When you compare tariffs, look at how premiums have moved over the last years, not only at today's price.</p>"
      },
      {
        "id": "trustee",
        "h": "The independent trustee",
        "html": "<p>No adjustment can take effect without an independent trustee, who checks that the calculation follows the rules. The trustee also has a say in how reserves are used to soften increases, with attention to what is reasonable for older policyholders.</p>"
      },
      {
        "id": "your-options",
        "h": "What you can do",
        "html": "<ul><li>Use your <a href=\"/glossary/sonderkuendigungsrecht\">special termination right</a>, within two months of the notice.</li><li>Look for a cheaper tariff at your insurer: <a href=\"/glossary/tarifwechselrecht\">tariff change</a>.</li><li>Raise your <a href=\"/glossary/selbstbeteiligung\">deductible</a> to lower the premium.</li></ul><p>Your <a href=\"/glossary/altersrueckstellung\">ageing provision</a> eases the effect of age but not of medical cost rises.</p><p>When a letter arrives, do not just file it. Read what changed, by how much, and from which date. Then use the two-month window to compare options. Even if you decide to stay, you will know that you made a conscious choice, which is better than discovering the increase on your bank statement.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>Increases are a fact of life in private cover. Budget for them and review your tariff every year or two. Look at <a href=\"/private-health-insurance-cost\">realistic cost development</a> before you decide, and read our insurer overview at <a href=\"/health-insurance-companies-germany\">health insurance companies in Germany</a>.</p><p>A <a href=\"/free-consultation\">free consultation</a> can review your tariff when a letter arrives.</p>"
      }
    ],
    "faq": [
      {
        "q": "Can my insurer raise my premium whenever it likes?",
        "a": "No. It needs a legal trigger and the consent of an independent trustee under § 155 VAG."
      },
      {
        "q": "What can I do after a price rise?",
        "a": "You can cancel within two months, switch to a cheaper tariff at the same insurer, or change your deductible."
      }
    ],
    "related": [
      "sonderkuendigungsrecht",
      "tarifwechselrecht",
      "altersrueckstellung",
      "anbieterwechsel",
      "selbstbeteiligung"
    ],
    "sources": [
      {
        "name": "§ 155 VAG, Prämienänderung",
        "url": "https://www.gesetze-im-internet.de/vag_2016/__155.html"
      }
    ]
  },
  {
    "slug": "sonderkuendigungsrecht",
    "term": "Sonderkündigungsrecht",
    "en": "Special termination right",
    "title": "Sonderkündigungsrecht: Your Special Right to Cancel",
    "description": "The Sonderkündigungsrecht lets you cancel private insurance early, for example after a premium rise or a move to public cover. Know the deadlines.",
    "short": "The Sonderkündigungsrecht is your right to end a private health policy outside the normal notice period. It applies after a premium rise or reduced benefits, and when you become compulsorily insured in the public system.",
    "keyFacts": [
      "Legal basis: § 205 VVG.",
      "After a premium increase or benefit cut: cancel within two months of the notice.",
      "After you become compulsorily public: cancel within three months, retroactive to that start.",
      "Cancelling a policy that meets the insurance duty only works if you prove new cover within two months of your cancellation."
    ],
    "sections": [
      {
        "id": "premium-rise",
        "h": "After a premium rise",
        "html": "<p>If your insurer raises the premium or cuts benefits under an adjustment clause, you may cancel the affected person's cover within <strong>two months</strong> of receiving the notice. The cancellation takes effect on the day the change would have started. The same applies to rises due to age. See <a href=\"/glossary/beitragsanpassung\">premium adjustments</a>.</p><p>The right can be used for individual people or tariffs. If a family has several people on one contract, you can limit the cancellation to the person whose premium rose, and keep the others. That can be helpful when only one tariff sees an increase.</p><p>When you receive the notice of a change, check the date it reached you. The two months run from receipt. Keep the letter and a record of when it arrived, in case of a dispute. If you want to cancel, do it in writing and send it in time.</p><p>Both rights are about timing. Missing the window does not end your options, but it does mean you fall back on normal notice, which can mean another year at the higher price.</p>"
      },
      {
        "id": "public-cover",
        "h": "When you become compulsorily public",
        "html": "<p>If you become subject to compulsory public cover, for example through a job below the threshold, you can end the private health cost, sick pay or care policy. You have three months, and the cancellation reaches back to the start of the compulsory cover. If the insurer asks in writing, you must prove the start of the compulsory cover within two months of that request, or the cancellation is void. The <a href=\"/glossary/versicherungspflichtgrenze\">income threshold</a> explains when this happens.</p>"
      },
      {
        "id": "proof",
        "h": "The proof requirement",
        "html": "<p>If your policy meets the <a href=\"/glossary/versicherungspflicht\">insurance duty</a>, you can cancel only if you take out new cover elsewhere. The cancellation works only if you prove uninterrupted cover with the new insurer within two months of your cancellation.</p><p>Never cancel before you have the new policy in writing. If your policy meets the insurance duty, a cancellation without proof of new cover is ineffective, and you could waste the deadline. Line up the new insurer first, then send the notice with time to spare.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>Mark the date on any insurer letter about price changes: the two-month window is strict. Before you leave, compare the option to stay and change tariff, as an <a href=\"/glossary/anbieterwechsel\">insurer switch</a> can cost you part of your provision.</p><p>For the wider options, see <a href=\"/switching-from-public-to-private-health-insurance\">switching between public and private cover</a>.</p><p>A <a href=\"/free-consultation\">free consultation</a> can check your options within the deadline.</p>"
      }
    ],
    "faq": [
      {
        "q": "How long do I have after a premium rise?",
        "a": "Two months from receiving the insurer's notice. After that, the special right is gone, and only the normal notice applies."
      },
      {
        "q": "Can I cancel without a new insurer?",
        "a": "If your policy meets the insurance duty, the cancellation only works if you prove new cover within two months of cancelling."
      }
    ],
    "related": [
      "beitragsanpassung",
      "anbieterwechsel",
      "tarifwechselrecht",
      "versicherungspflicht"
    ],
    "sources": [
      {
        "name": "§ 205 VVG, Kündigung",
        "url": "https://www.gesetze-im-internet.de/vvg_2008/__205.html"
      }
    ]
  },
  {
    "slug": "versicherungspflichtgrenze",
    "term": "Versicherungspflichtgrenze (JAEG)",
    "en": "Annual income threshold",
    "title": "Versicherungspflichtgrenze: The Income Threshold",
    "description": "The Versicherungspflichtgrenze (JAEG) is the income above which employees can go private. For 2027 it is 84,150 euros. See how it works and how it is set.",
    "short": "The Versicherungspflichtgrenze, also called JAEG, is the annual income above which employees are no longer compulsorily in public health insurance. For 2027 it is €84,150, final since the Bundesrat on 20 Nov 2026.",
    "keyFacts": [
      "2027 figure: €84,150 gross a year.",
      "Legal basis: § 6 SGB V. It is adjusted each 1 January with wage growth.",
      "If you exceed it, compulsory public insurance ends at the end of that calendar year.",
      "This does not apply if your pay stays below the next year's limit."
    ],
    "sections": [
      {
        "id": "what-it-is",
        "h": "What the threshold does",
        "html": "<p>Employees whose regular annual earnings are above the limit are exempt from compulsory public insurance. They can stay public voluntarily or choose private cover. Employees below it must be public. For 2027 the limit is <strong>€84,150</strong>, confirmed by the Bundesrat on 20 Nov 2026.</p><p>Because the limit changes each January, a raise can lift you over it even if your job stays the same. The law looks at your regular annual earnings, so a one-time bonus may not count. If you are close, ask your employer or a broker to check which parts of your pay are regular.</p><p>Once you are over the line, the choice is yours: stay public voluntarily, or go private. The choice has long-term effects, so look at your age, your family plans and your health before you decide.</p>"
      },
      {
        "id": "how-set",
        "h": "How it is set",
        "html": "<p>The law ties the limit to the change in average gross wages and adjusts it each 1 January, rounded up to the next multiple of 450. The government sets the exact amount by regulation. Do not confuse it with the <a href=\"/glossary/beitragsbemessungsgrenze\">contribution ceiling</a>, which is lower and decides how much of your income is used for public contributions.</p><p>Because of the rounding up to the next multiple of 450, the limit moves in steps, so small changes in wages may not change it at all in a given year.</p>"
      },
      {
        "id": "crossing",
        "h": "Crossing the line",
        "html": "<p>If your regular earnings exceed the limit, your compulsory insurance ends at the end of that calendar year, unless your pay stays below the limit that applies the following year. For the practical steps, read the <a href=\"/private-health-insurance-salary-threshold\">salary threshold guide</a>.</p><p>Remember that the limit applies to employees. Freelancers are not measured against it, and for students and others the rules differ. If you are an employee with a raise coming, mark the January date when the new limit applies, because the yearly adjustment can move the line in either direction relative to your pay.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>If you are near the threshold, check how bonuses and a raise count, and plan your switch date. See <a href=\"/private-health-insurance-eligibility\">who can get private cover</a> and <a href=\"/switching-from-public-to-private-health-insurance\">the switch guide</a>.</p><p>A <a href=\"/free-consultation\">free consultation</a> can check your exact situation.</p>"
      }
    ],
    "faq": [
      {
        "q": "What is the income threshold for 2027?",
        "a": "€84,150 gross a year for employees. It was confirmed by the Bundesrat on 20 Nov 2026."
      },
      {
        "q": "Does the threshold apply to freelancers?",
        "a": "No. It matters for employees. Freelancers and the self-employed can generally choose between public and private insurance."
      }
    ],
    "related": [
      "beitragsbemessungsgrenze",
      "versicherungspflicht",
      "sonderkuendigungsrecht",
      "basistarif"
    ],
    "sources": [
      {
        "name": "§ 6 SGB V, Versicherungsfreiheit",
        "url": "https://www.gesetze-im-internet.de/sgb_5/__6.html"
      }
    ]
  },
  {
    "slug": "beitragsbemessungsgrenze",
    "term": "Beitragsbemessungsgrenze",
    "en": "Contribution ceiling",
    "title": "Beitragsbemessungsgrenze: The Contribution Ceiling",
    "description": "The Beitragsbemessungsgrenze is the income cap for public health insurance contributions. For 2027 it is 76,500 euros a year. See what it means for you.",
    "short": "The Beitragsbemessungsgrenze is the income level up to which public health insurance contributions are calculated. For 2027 it is €76,500 a year, or €6,375 a month. Income above it is not charged.",
    "keyFacts": [
      "2027 figure: €76,500 a year, €6,375 a month.",
      "Public rates: 14.6% general rate plus an average additional rate of 2.9% (BMG, 30 Oct 2026).",
      "Employer cap for private cover: €557.81 health plus €114.75 care, €672.56 a month.",
      "It is lower than the income threshold of €84,150."
    ],
    "sections": [
      {
        "id": "what-it-is",
        "h": "What the ceiling does",
        "html": "<p>In public insurance, your contribution is a percentage of your income, but only up to the ceiling. In 2027 that is <strong>€76,500 a year (€6,375 a month)</strong>. Earn more, and the contribution does not rise further. The same ceiling also limits the public sick pay: see <a href=\"/glossary/krankengeld\">Krankengeld</a>.</p><p>The ceiling works as a cap on cost for high earners in the public system. Someone who earns €120,000 pays the same public contribution as someone who earns just above the ceiling, because the extra income is not counted. Below the ceiling, contributions grow with pay.</p><p>For private cover, it matters indirectly. The employer subsidy is tied to what the employer would pay in the public system, which is why it is capped at the amounts shown above. For employees, this means the subsidy stops growing at higher incomes.</p>"
      },
      {
        "id": "rates",
        "h": "The rates behind it",
        "html": "<p>The general rate is 14.6% plus an average additional rate of 2.9% (BMG, 30 Oct 2026). Employer and employee normally share it. The additional rate set by your insurer may differ from the average. The same ceiling also sets the highest premium of the <a href=\"/glossary/basistarif\">Basistarif</a>.</p><p>The rates can also differ by insurer. The additional rate is set by each public insurer, so the average used here is a guide, not the figure you will pay.</p>"
      },
      {
        "id": "private-employers",
        "h": "Employer share in private cover",
        "html": "<p>Employees with private insurance usually receive a subsidy from their employer. For 2027 it is capped at €557.81 for health and €114.75 for care, so at most €672.56 a month, and never more than half your actual premium.</p><p>Because the ceiling also changes each year, your public contribution can rise even if your salary does not, as long as you earn above the previous ceiling. Check your payslip each January. If you earn well above the ceiling, the difference between public and private cover narrows or widens depending on your age and family, so a comparison is worth doing.</p>"
      },
      {
        "id": "for-you",
        "h": "What it means for you",
        "html": "<p>The ceiling is not the same as the <a href=\"/glossary/versicherungspflichtgrenze\">income threshold</a>, which decides whether you may go private at all. For comparison costs, see the <a href=\"/private-vs-public-health-insurance-germany\">private versus public guide</a> and the <a href=\"/private-health-insurance-calculator\">calculator</a>.</p><p>A <a href=\"/free-consultation\">free consultation</a> will show what your net cost looks like.</p>"
      }
    ],
    "faq": [
      {
        "q": "What is the contribution ceiling for 2027?",
        "a": "€76,500 a year, which is €6,375 a month. Income above this is not used to calculate public contributions."
      },
      {
        "q": "Is the ceiling the same as the income threshold?",
        "a": "No. The income threshold for 2027 is €84,150 and decides whether employees may go private. The ceiling caps public contributions."
      }
    ],
    "related": [
      "versicherungspflichtgrenze",
      "krankengeld",
      "pflegepflichtversicherung",
      "basistarif",
      "steuerliche-absetzbarkeit"
    ],
    "sources": [
      {
        "name": "§ 152 VAG, Basistarif",
        "url": "https://www.gesetze-im-internet.de/vag_2016/__152.html"
      },
      {
        "name": "§ 47 SGB V, Krankengeld",
        "url": "https://www.gesetze-im-internet.de/sgb_5/__47.html"
      }
    ]
  }
];

// Newer entries live as one JSON file each in ./glossary-new (written and fact-checked per file).
const extra = import.meta.glob<{ default: GlossaryEntry }>('./glossary-new/*.json', { eager: true });
export const glossary: GlossaryEntry[] = [...glossaryBase, ...Object.values(extra).map((m) => m.default)];
