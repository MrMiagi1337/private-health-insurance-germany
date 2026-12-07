// llms.txt: a plain-text map of the site for AI search systems, built from the same data as the pages.
import { guides } from '../data/guides';
import { glossary } from '../data/glossary';
import { insurerProfiles } from '../data/insurer-profiles';

const B = 'https://private-health-insurance-germany.com';
const core: [string, string, string][] = [
  ['/', 'Private health insurance in Germany', 'Overview in English: who qualifies, what it costs, free advice from licensed brokers.'],
  ['/health-insurance-germany', 'Health insurance in Germany', 'How public and private health insurance work and who needs which.'],
  ['/private-health-insurance-eligibility', 'Eligibility', 'Who can choose private health insurance in 2027: salary threshold €84,150, self-employed, students.'],
  ['/private-health-insurance-salary-threshold', 'Salary threshold 2027', 'The €84,150 threshold for employees, what counts as income and when you can switch.'],
  ['/private-health-insurance-cost', 'Cost', 'What private health insurance costs by age, the employer share and what moves the price.'],
  ['/private-health-insurance-calculator', 'Calculator', 'Compare public and private health insurance costs by age and income.'],
  ['/private-vs-public-health-insurance-germany', 'Private vs public', 'Side-by-side on cost, benefits, family and switching back.'],
  ['/switching-from-public-to-private-health-insurance', 'Switching to private', 'Steps, timing, notice periods and the 12-month rule.'],
  ['/health-insurance-expats-germany', 'Expats', 'Public, private or international cover and what your visa requires.'],
  ['/health-insurance-freelancers-germany', 'Freelancers', 'Private at any income, or public with the 2027 minimum base.'],
  ['/private-health-insurance-employees-germany', 'Employees', 'Who can switch, how the employer pays half, what changes at 55.'],
  ['/health-insurance-students-germany', 'Students', 'Public student cover, private options and the exemption.'],
  ['/family-health-insurance-germany', 'Families', 'Co-insurance, pregnancy, newborns and parental leave.'],
  ['/best-health-insurance-germany', 'Best health insurance', 'How to compare insurers and get a personal shortlist.'],
  ['/cheapest-health-insurance-germany', 'Paying less', 'What drives the price in public and private health insurance.'],
  ['/health-insurance-companies-germany', 'Health insurance companies', 'Private insurers in Germany with type, tariffs and who each suits.'],
  ['/insurance-broker-germany', 'Insurance broker', 'Our IHK-licensed, English-speaking brokers. Free for you.'],
  ['/free-consultation', 'Free consultation', 'Four short steps, then a licensed broker calls you back in English.'],
];
const strip = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export function GET() {
  const lines = [
    '# Private Health Insurance Germany',
    '',
    '> Independent, English-language guide to private health insurance in Germany for international residents, with free advice from IHK-licensed brokers (§ 34d GewO). Figures are checked for 2027: salary threshold €84,150, contribution ceiling €76,500 a year.',
    '',
    '## Main pages',
    ...core.map(([p, t, d]) => `- [${t}](${B}${p === '/' ? '' : p}): ${d}`),
    '',
    '## Guides',
    `- [All guides](${B}/guides)`,
    ...guides.map((g) => `- [${g.h1}](${B}/guides/${g.slug}): ${strip(g.description)}`),
    '',
    '## Insurer profiles',
    ...insurerProfiles.map((p) => `- [${p.name}](${B}/health-insurance-companies-germany/${p.slug}): ${strip(p.description)}`),
    '',
    '## Glossary (German terms in English)',
    `- [All terms](${B}/glossary)`,
    ...[...glossary].sort((a, b) => a.term.localeCompare(b.term, 'de')).map((e) => `- [${e.term} (${e.en})](${B}/glossary/${e.slug}): ${strip(e.description)}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
