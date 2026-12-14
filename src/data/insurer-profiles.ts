// Insurer profile data for private-health-insurance-germany.com
// Facts checked against primary sources (insurer websites) on 7 Dec 2026. No premiums, ratings or rankings.
// Written in our own words. Update the "checked" date when facts are re-verified.

import extra from './insurer-profiles-extra.json';

export interface InsurerProfile {
  slug: string;
  name: string;
  legalName: string;
  logo: string;
  founded: string;
  hq: string;
  type: string;
  group?: string;
  title: string;
  description: string;
  short: string;
  keyFacts: string[];
  tariffs: { name: string; note: string }[];
  sections: { id: string; h: string; html: string }[];
  suits: string;
  faq: { q: string; a: string }[];
  sources: { name: string; url: string }[];
  checked?: string;
}

const how = (n: string): string =>
  `<p>You can apply to ${n} directly, but most international applicants do better through a licensed broker. Our consultation is <strong>free</strong>, and the premium is the same as when you apply yourself, because the insurer pays the broker's commission.</p><p>The main benefit is the pre-check. Every private application includes <a href="/glossary/gesundheitspruefung">health questions</a>, and a rejection can stay on your record and make later applications harder. A broker checks first whether ${n} would accept you, on which terms, and which tariff fits, before anything is submitted.</p><ul><li>Check that you can choose private cover: see <a href="/private-health-insurance-eligibility">eligibility</a> and the <a href="/private-health-insurance-salary-threshold">salary threshold</a>.</li><li>Get a first estimate with the <a href="/private-health-insurance-calculator">calculator</a>.</li><li><a href="/free-consultation">Book a free consultation</a> in English.</li></ul>`;

const cmp = (n: string, line: string): string =>
  `<p>${n} is one option among many. ${line} The tariff, not the brand, decides what you receive, so compare the exact tariff before you decide.</p><ul><li><strong>Cost-sharing:</strong> a <a href="/glossary/selbstbeteiligung">deductible</a> lowers the premium, but you pay the first part of each year's bills yourself.</li><li><strong>Refunds:</strong> a <a href="/glossary/beitragsrueckerstattung">premium refund</a> rewards a year without claims, and the rules differ by tariff.</li><li><strong>Future flexibility:</strong> the <a href="/glossary/tarifwechselrecht">right to change tariff</a> and the <a href="/glossary/altersrueckstellung">ageing reserve</a> matter over decades.</li></ul><p>See the full <a href="/health-insurance-companies-germany">list of insurers</a>, our guide to the <a href="/best-health-insurance-germany">best health insurance in Germany</a> and the <a href="/private-health-insurance-cost">cost overview</a>. A <strong>free comparison</strong> from our brokers shows which insurers would accept you.</p>`;

const coreProfiles: InsurerProfile[] = [
  {
    slug: 'allianz',
    name: 'Allianz',
    legalName: 'Allianz Private Krankenversicherungs-AG',
    logo: '/logos/insurers/allianz.png',
    founded: '',
    hq: 'Munich',
    type: 'Stock insurer',
    group: 'Allianz',
    title: 'Allianz Private Health Insurance: Review (2027)',
    description: 'Allianz private health insurance in Germany: the MeinGesundheitsschutz line, how its variants differ and who it suits. Free comparison in English.',
    short: 'Allianz is the private health insurance arm of the Allianz group, based in Munich. Its current full-cover line is MeinGesundheitsschutz, launched in May 2024, which comes in the levels Plus and Best.',
    keyFacts: [
      'Based in Munich, stock insurer inside the Allianz group',
      'Full-cover line MeinGesundheitsschutz (levels Plus and Best), launched in May 2024',
      'Refund of 10 percent, plus up to 20 percent more in a good year',
      'Allianz Gesundheits-App for invoices and a digital insurance card',
    ],
    tariffs: [
      { name: 'MeinGesundheitsschutz Plus', note: 'A full-cover level. In the example on the Allianz page it uses a 10 percent deductible on outpatient and hospital treatment, capped at 500 euros a year.' },
      { name: 'MeinGesundheitsschutz Best', note: 'The broader full-cover level, which Allianz describes as more comprehensive than Plus.' },
      { name: 'MeinGesundheitsschutz Zahn', note: 'A dental module at 75, 90 or 100 percent for dentures and orthodontics, available only together with Plus or Best.' },
    ],
    sections: [
      { id: 'about', h: 'About Allianz private health insurance', html: `<p>Allianz is a stock insurer headquartered in Munich and part of a large international financial group. Its health insurance business sells private cover to employees and self-employed people in Germany.</p><p>Private cover is a long-term contract. You pay into an <a href="/glossary/altersrueckstellung">ageing reserve</a> that keeps premiums more stable later in life, so the insurer's size and track record are worth a look. They are only one criterion, though. The tariff matters more.</p>` },
      { id: 'tariffs', h: 'Tariffs and what separates them', html: `<p>Allianz sells full cover under the name <strong>MeinGesundheitsschutz</strong>, a line introduced in May 2024 that replaced the older Aktimed tariffs. You first choose a level, Plus or the broader Best, and then the deductible and the dental cover.</p><ul><li><strong>Cost-sharing:</strong> the example tariff Plus uses a 10 percent <a href="/glossary/selbstbeteiligung">deductible</a> for outpatient and hospital treatment, capped at 500 euros per year. Preventive benefits sit outside it.</li><li><strong>Hospital room:</strong> depending on the tariff, you are placed in a single or a two-bed room.</li><li><strong>Dental:</strong> treatment and prophylaxis are covered up to 100 percent, and the Zahn module (75, 90 or 100 percent) adds dentures, implants and orthodontics.</li><li><strong>Refund:</strong> a <a href="/glossary/beitragsrueckerstattung">premium refund</a> of 10 percent applies, with up to 20 percent more possible in a year. The extra part is not guaranteed.</li></ul><p>The exact choice of variants and options changes over time, so ask for the current tariff sheet before you decide.</p>` },
      { id: 'for-internationals', h: 'Allianz for international residents', html: `<p>On the pages we checked on 7 Dec 2026, Allianz does not describe a tariff or a service aimed at English speakers. The cover itself is a normal German full-cover contract, and the contract language is German.</p><p>Two practical points stand out. The Gesundheits-App lets you submit invoices from your phone, and a digital insurance card is available through a wallet app. Travel abroad is covered across the EU without a time limit, and outside Europe for up to 12 months, depending on the tariff. If you plan long stays in your home country, check that detail first.</p>` },
      { id: 'how-to-apply', h: 'How to apply for Allianz cover', html: how('Allianz') },
      { id: 'compare', h: 'Comparing Allianz with other insurers', html: cmp('Allianz', 'It tends to appeal to applicants who value a well-known brand and a modern app.') },
    ],
    suits: 'Applicants who put comprehensive cover, digital service and a well-known brand ahead of the lowest premium.',
    faq: [
      { q: 'What is the Allianz full-cover private health insurance called?', a: 'The current line is called MeinGesundheitsschutz. It was launched in May 2024 and comes in two levels, Plus and Best, with separate dental modules called Zahn.' },
      { q: 'Does Allianz offer a deductible?', a: 'Yes. In the example on the Allianz page, the Plus tariff has a 10 percent deductible on outpatient and hospital treatment, capped at 500 euros per year. Preventive benefits are outside the deductible.' },
      { q: 'Does Allianz pay back part of the premium?', a: 'The MeinGesundheitsschutz tariffs include a refund of 10 percent, and up to 20 percent more is possible in a given year. The extra part is not guaranteed, and the rules depend on the tariff.' },
      { q: 'Can I apply for Allianz through a broker?', a: 'Yes. A licensed broker can submit the application for you. The consultation is free, and the premium is the same as when you apply directly. A pre-check helps you avoid a rejection on your record.' },
    ],
    sources: [
      { name: 'Allianz: private health insurance', url: 'https://www.allianz.de/gesundheit/private-krankenversicherung/' },
    ],
  },
  {
    slug: 'arag',
    name: 'ARAG',
    legalName: 'ARAG Krankenversicherung',
    logo: '/logos/insurers/arag.png',
    founded: '',
    hq: 'Germany',
    type: 'Private health insurer inside the ARAG group',
    group: 'ARAG',
    title: 'ARAG Private Health Insurance: Review (2027)',
    description: 'ARAG private health insurance in Germany: the Komfort, MedExtra and MedBest tariffs, what separates them and who they suit. Free comparison in English.',
    short: 'ARAG is a German insurance group best known for legal expenses cover, with a private health insurance business alongside it. Its full-cover range has three levels: Komfort, MedExtra and MedBest.',
    keyFacts: [
      'Three full-cover tariffs: Komfort, MedExtra and MedBest',
      'Group with about 90 years of experience in legal expenses cover',
      'Present in 18 countries with around 6,000 employees worldwide',
      'ARAG GesundheitsApp for invoices, prescriptions and cost plans',
    ],
    tariffs: [
      { name: 'Komfort', note: 'The entry level, with 80 percent for dentures and for alternative practitioners up to 500 euros a year.' },
      { name: 'MedExtra', note: 'The middle level, with 100 percent for alternative practitioners up to 1,000 euros and unlimited implants.' },
      { name: 'MedBest', note: 'The top level, with 90 percent for dentures and orthodontics and 100 percent for prescription drugs.' },
    ],
    sections: [
      { id: 'about', h: 'About ARAG private health insurance', html: `<p>ARAG is a German insurance group that built its name on legal expenses insurance. According to its own website it has about 90 years of expertise in that field, operates in 18 countries and employs around 6,000 people worldwide. Health insurance is a separate business line within the group.</p><p>For a private health policy, the name on the contract matters less than the tariff. ARAG keeps its full-cover range compact, which makes comparing the levels easy.</p>` },
      { id: 'tariffs', h: 'Tariffs and what separates them', html: `<p>ARAG offers three full-cover tariffs for employees and self-employed people. The comparison table on the ARAG page shows how the benefits step up.</p><ul><li><strong>Komfort:</strong> 80 percent for dentures with up to four implants per jaw, glasses up to 150 euros every three years, and 80 percent for alternative practitioners up to 500 euros a year.</li><li><strong>MedExtra:</strong> unlimited implants, alternative practitioners at 100 percent up to 1,000 euros, and glasses up to 300 euros every two years.</li><li><strong>MedBest:</strong> 90 percent for dentures and orthodontics, 100 percent for prescription drugs, and alternative practitioners up to 2,000 euros a year.</li></ul><p>MedExtra and MedBest also pause contributions while you receive parental allowance. A <a href="/glossary/beitragsrueckerstattung">premium refund</a> is possible when you claim nothing in a year, apart from preventive care. ARAG states that the benefits agreed at signing are guaranteed for as long as you are insured.</p>` },
      { id: 'for-internationals', h: 'ARAG for international residents', html: `<p>The ARAG health pages we checked on 7 Dec 2026 are in German and do not describe an English-language service or a tariff for international professionals. That does not rule ARAG out. It simply means the contract and most communication will be in German.</p><p>The ARAG GesundheitsApp lets you upload invoices, prescriptions and cost plans and follow their status, which reduces paperwork. If you work through a broker, the broker can handle the German-language side of the application and the first claims with you.</p>` },
      { id: 'how-to-apply', h: 'How to apply for ARAG cover', html: how('ARAG') },
      { id: 'compare', h: 'Comparing ARAG with other insurers', html: cmp('ARAG', 'Its three clearly stepped tariffs suit people who want a simple choice.') },
    ],
    suits: 'Applicants who want a simple three-step choice between Komfort, MedExtra and MedBest and are comfortable with German-language documents.',
    faq: [
      { q: 'What full-cover tariffs does ARAG offer?', a: 'The ARAG page lists three: Komfort, MedExtra and MedBest. The levels differ mainly in dental benefits, alternative practitioners, glasses, medication and orthodontics.' },
      { q: 'Does ARAG offer an English-language service?', a: 'The ARAG health pages we checked are in German and do not mention an English service or an expat tariff. A broker who speaks English can help you with the German-language steps.' },
      { q: 'Does ARAG have an app?', a: 'Yes. The ARAG GesundheitsApp lets you submit invoices, prescriptions and cost plans digitally and track how they are processed.' },
      { q: 'Does ARAG refund part of the premium?', a: 'ARAG states that you can receive money back if you use no benefits other than preventive care in a year. The rules depend on the tariff, so check the current conditions.' },
    ],
    sources: [
      { name: 'ARAG: private health insurance', url: 'https://www.arag.de/private-krankenversicherung/' },
    ],
  },
  {
    slug: 'axa',
    name: 'AXA',
    legalName: 'AXA Krankenversicherung AG',
    logo: '/logos/insurers/axa.png',
    founded: '',
    hq: 'Cologne',
    type: 'Stock insurer',
    group: 'AXA',
    title: 'AXA Private Health Insurance: Review (2027)',
    description: 'AXA private health insurance in Germany: the S, M and L tariff levels, what separates them and who they suit. Get a free comparison in English.',
    short: 'AXA Krankenversicherung is the German health insurer of the global AXA group, based in Paris, with its German business in Cologne. It is known for a simple three-level structure: S, M and L.',
    keyFacts: [
      'German health insurer AXA Krankenversicherung AG, based in Cologne',
      'Part of a global group headquartered in Paris',
      'Three tariff levels: S, M and L',
      'My AXA customer portal and an app for bills and reimbursements',
    ],
    tariffs: [
      { name: 'S (Grundschutz)', note: 'The entry level, with multi-bed hospital rooms and a fixed annual deductible.' },
      { name: 'M (Gut versichert)', note: 'The middle level, with a two-bed room and a percentage deductible with an annual cap.' },
      { name: 'L (Premiumschutz)', note: 'The top level, with a single room and no deductible.' },
    ],
    sections: [
      { id: 'about', h: 'About AXA private health insurance', html: `<p>AXA Krankenversicherung AG is a stock insurer in Cologne and belongs to a global financial group headquartered in Paris. The German health business sells full private cover to employees and self-employed people, next to travel health insurance as a separate product.</p><p>For international applicants, a globally known name can feel reassuring. As with every insurer, the details of the tariff decide what you receive.</p>` },
      { id: 'tariffs', h: 'Tariffs and what separates them', html: `<p>AXA organises its full cover into three levels, and the differences are easy to read.</p><ul><li><strong>S (Grundschutz):</strong> a fixed annual deductible and multi-bed hospital rooms. Dentures are reimbursed at a lower share than at the higher levels.</li><li><strong>M (Gut versichert):</strong> a percentage-based <a href="/glossary/selbstbeteiligung">deductible</a> with an annual cap and a two-bed room.</li><li><strong>L (Premiumschutz):</strong> no deductible, a single room and the highest share for dentures.</li></ul><p>Dental treatment and cleaning are covered at 100 percent at all three levels. Each level also carries a performance-based <a href="/glossary/beitragsrueckerstattung">premium refund</a> after a year without claims, and the amount rises with the level. Sick pay options start on day 42 for employees.</p>` },
      { id: 'for-internationals', h: 'AXA for international residents', html: `<p>On the AXA page we checked on 7 Dec 2026, there is no tariff or service aimed at English speakers, apart from a separate travel health product. The full-cover contract is a standard German one.</p><p>The digital side is solid. AXA describes an app for managing your health online, including appointments, diagnoses, X-rays, bills and reimbursements, plus the My AXA portal. If you want an English-speaking contact, working through a broker is the practical route.</p>` },
      { id: 'how-to-apply', h: 'How to apply for AXA cover', html: how('AXA') },
      { id: 'compare', h: 'Comparing AXA with other insurers', html: cmp('AXA', 'The three-level structure makes it easy to see what each step adds.') },
    ],
    suits: 'International professionals who want a globally known insurer and a simple three-level choice.',
    faq: [
      { q: 'What tariff levels does AXA have?', a: 'AXA sells full private cover in three levels: S (Grundschutz), M (Gut versichert) and L (Premiumschutz). They differ in deductible, hospital room, dentures and refunds.' },
      { q: 'Does the AXA L tariff have a deductible?', a: 'According to the AXA page, the L level has no deductible, while S has a fixed annual amount and M uses a percentage with an annual cap.' },
      { q: 'Does AXA offer a tariff for expats?', a: 'The AXA page we checked does not mention a dedicated expat tariff or English-language service. It lists a separate travel health product for short stays.' },
      { q: 'Does AXA have an app?', a: 'Yes. AXA describes an app for managing appointments, diagnoses, X-rays, bills and reimbursements, plus the My AXA customer portal.' },
    ],
    sources: [
      { name: 'AXA: private health insurance', url: 'https://www.axa.de/krankenversicherung/private-krankenversicherung' },
    ],
  },
  {
    slug: 'barmenia',
    name: 'Barmenia',
    legalName: 'Barmenia Krankenversicherung AG',
    logo: '/logos/insurers/barmenia.png',
    founded: '1904',
    hq: 'Wuppertal',
    type: 'Stock company',
    group: 'BarmeniaGothaer',
    title: 'Barmenia Private Health Insurance: Review (2027)',
    description: 'Barmenia private health insurance in Germany: the einsA tariff family, how the variants differ and who it suits. Free comparison in English.',
    short: 'Barmenia is a Wuppertal-based insurer that has offered health insurance since 1904 and has been part of the BarmeniaGothaer group since 2024. Its current full-cover family is called einsA.',
    keyFacts: [
      'Offering health insurance since 1904, based in Wuppertal',
      'Part of the BarmeniaGothaer group since 2024',
      'Full-cover family einsA: prima, prima+, expert and expert+',
      'Deductible levels of 330, 660 or 1,320 euros in the expert terms',
    ],
    tariffs: [
      { name: 'einsA prima / prima+', note: 'Variants built around a family-doctor model, where you see your family doctor first.' },
      { name: 'einsA expert / expert+', note: 'The premium variants, with more extensive outpatient, hospital and dental benefits.' },
    ],
    sections: [
      { id: 'about', h: 'About Barmenia private health insurance', html: `<p>Barmenia has offered health insurance since 1904 and is based in Wuppertal. Since 2024 it has been part of the BarmeniaGothaer group, a combination of two long-established German insurers. Barmenia is organised as a stock company inside that group.</p><p>A long history matters in private health insurance because the contract can last for decades. It still tells you little about your own tariff, which is why the next section looks at the current range.</p>` },
      { id: 'tariffs', h: 'Tariffs and what separates them', html: `<p>Barmenia's current full-cover family is <strong>einsA</strong>. It includes the variants prima, prima+, expert and expert+, and the site also lists primex.</p><ul><li><strong>prima and prima+:</strong> built on a family-doctor principle. You see your family doctor first, and specialist visits normally go through a referral from them. Check the tariff terms for what applies without one.</li><li><strong>expert and expert+:</strong> the more comprehensive variants, with broader outpatient, hospital and dental benefits.</li><li><strong>Deductible levels:</strong> the expert terms list three levels of 330, 660 and 1,320 euros per calendar year. Check the terms of the variant you choose.</li></ul><p>A tariff change inside the same insurer to equal or lower benefits generally does not need a new health check. That is part of the <a href="/glossary/tarifwechselrecht">right to change tariff</a>. Always confirm the current variants and levels with a broker, because Barmenia updates its lineup.</p>` },
      { id: 'for-internationals', h: 'Barmenia for international residents', html: `<p>The Barmenia pages we checked on 7 Dec 2026 do not describe a dedicated tariff or English-language service for international professionals. Gothaer, which is now in the same group, has its own profile in our <a href="/health-insurance-companies-germany">insurer list</a>.</p><p>For a long stay, einsA can still be a fit. Check that the family-doctor model of prima and prima+ suits how you want to use the system, since it affects how you reach specialists.</p>` },
      { id: 'how-to-apply', h: 'How to apply for Barmenia cover', html: how('Barmenia') },
      { id: 'compare', h: 'Comparing Barmenia with other insurers', html: cmp('Barmenia', 'Its clear split between family-doctor and premium variants helps you weigh cost against freedom of choice.') },
    ],
    suits: 'Professionals planning a long stay who want a long-established insurer and will compare variants with a broker.',
    faq: [
      { q: 'What is einsA at Barmenia?', a: 'einsA is Barmenia\'s current family of full-cover private health tariffs. It includes prima, prima+, expert and expert+, and the site also lists primex.' },
      { q: 'What is the family-doctor model at Barmenia?', a: 'In the prima variants, you first see your family doctor, and specialist visits normally go through a referral. This is how these variants are built.' },
      { q: 'How long has Barmenia offered health insurance?', a: 'Barmenia has offered health insurance since 1904. Since 2024 it has been part of the BarmeniaGothaer group.' },
      { q: 'Can I change tariff later at Barmenia?', a: 'Changes inside the same insurer are possible. Moving to a tariff with equal or lower benefits generally does not need a new health check, while moving up usually does.' },
    ],
    sources: [
      { name: 'Barmenia: full private health insurance', url: 'https://www.barmeniagothaer.de/private-krankenvollversicherung/' },
    ],
  },
  {
    slug: 'continentale',
    name: 'Continentale',
    legalName: 'Continentale Krankenversicherung a.G.',
    logo: '',
    founded: '1926',
    hq: 'Dortmund',
    type: 'Mutual insurer',
    group: 'Continentale insurance group',
    title: 'Continentale Private Health Insurance: Review (2027)',
    description: 'Continentale private health insurance in Germany: the PREMIUM, COMFORT and SELECT tariffs, how they differ and who they suit. Free comparison in English.',
    short: 'Continentale is a mutual insurer from Dortmund, established in 1926 and owned by its members. Its full-cover range has three tariffs: PREMIUM, COMFORT and SELECT.',
    keyFacts: [
      'Mutual insurer (a.G.), founded in 1926',
      'Based in Dortmund, part of the Continentale insurance group',
      'Three full-cover tariffs: PREMIUM, COMFORT and SELECT',
      'SELECT caps yearly cost-sharing at 300, 600 or 1,000 euros',
    ],
    tariffs: [
      { name: 'PREMIUM', note: 'Single room and chief physician treatment, 85 percent for dentures and a deductible capped per year.' },
      { name: 'COMFORT', note: 'Two-bed room, chief physician treatment, 80 percent for dentures and a refund of up to six monthly premiums.' },
      { name: 'SELECT', note: 'Two-bed room with a capped annual deductible and a flat refund for claim-free years.' },
    ],
    sections: [
      { id: 'about', h: 'About Continentale private health insurance', html: `<p>Continentale Krankenversicherung is a mutual insurer, which in German is a <em>Versicherungsverein auf Gegenseitigkeit</em>. That means it belongs to its policyholders and has no outside shareholders. The company dates back to 1926 and is based in Dortmund, within the Continentale insurance group.</p><p>Mutual ownership is not automatically better or worse than a stock company, but it explains why mutual insurers often stress long-term stability and member benefit.</p>` },
      { id: 'tariffs', h: 'Tariffs and what separates them', html: `<p>Continentale's full-cover range has three tariffs, each paired with a service package. The page shows clear differences.</p><ul><li><strong>PREMIUM:</strong> single room, chief physician treatment, doctors' fees covered even above the standard fee ceiling, 85 percent for dentures and a deductible capped per year. Cover outside Europe runs up to 12 months.</li><li><strong>COMFORT:</strong> two-bed room, chief physician treatment, 80 percent for dentures. A <a href="/glossary/beitragsrueckerstattung">refund</a> of up to six monthly premiums is possible, two of them guaranteed.</li><li><strong>SELECT:</strong> the same hospital level as COMFORT, with a <a href="/glossary/selbstbeteiligung">deductible</a> capped at 300, 600 or 1,000 euros a year depending on the option. It pays a guaranteed flat refund and a performance-based refund on top.</li></ul><p>The performance-based part of the SELECT refund is not guaranteed.</p>` },
      { id: 'for-internationals', h: 'Continentale for international residents', html: `<p>On the Continentale pages we checked on 7 Dec 2026, there is no tariff or service aimed at English speakers, and the site is in German. The cover is a standard German full-cover contract.</p><p>The Continentale app lets you submit invoices digitally, and the company provides an around-the-clock contact for emergencies. With a broker, the German-language steps of the application can be handled for you in English.</p>` },
      { id: 'how-to-apply', h: 'How to apply for Continentale cover', html: how('Continentale') },
      { id: 'compare', h: 'Comparing Continentale with other insurers', html: cmp('Continentale', 'It suits applicants who like mutual ownership and a clear choice of three levels.') },
    ],
    suits: 'Applicants who want a mutual insurer and a clear choice between three levels.',
    faq: [
      { q: 'Is Continentale a mutual insurer?', a: 'Yes. Continentale Krankenversicherung is a Versicherungsverein auf Gegenseitigkeit (a.G.), which means it belongs to its policyholders. It was founded in 1926 and is based in Dortmund.' },
      { q: 'What full-cover tariffs does Continentale offer?', a: 'Three: PREMIUM, COMFORT and SELECT. They differ in hospital room, dentures, deductible and refund rules.' },
      { q: 'Does Continentale have a deductible?', a: 'The SELECT tariff caps yearly cost-sharing at 300, 600 or 1,000 euros depending on the option. COMFORT and PREMIUM work with a fixed amount per service, and PREMIUM caps it per year.' },
      { q: 'Does Continentale have an app?', a: 'Yes. The Continentale app lets you submit invoices digitally.' },
    ],
    sources: [
      { name: 'Continentale: private health insurance for employees and self-employed', url: 'https://www.continentale.de/pkv' },
      { name: 'Continentale: homepage', url: 'https://www.continentale.de/' },
    ],
  },
  {
    slug: 'debeka',
    name: 'Debeka',
    legalName: 'Debeka Krankenversicherungsverein a.G.',
    logo: '/logos/insurers/debeka.png',
    founded: '1905',
    hq: 'Koblenz',
    type: 'Mutual insurer',
    title: 'Debeka Private Health Insurance: Review (2027)',
    description: 'Debeka private health insurance in Germany: a large mutual insurer from Koblenz, its tariffs for employees and the self-employed. Free comparison in English.',
    short: 'Debeka is a large private health insurer in Germany, a mutual insurer based in Koblenz and founded in 1905. It states that about 2.5 million people are fully insured with it.',
    keyFacts: [
      'Mutual insurer (a.G.), founded in 1905, based in Koblenz',
      'About 2.5 million people in full private cover, as stated by Debeka',
      'Tariffs for employees and the self-employed, such as N and NW, with new versions of some tariffs from 1 January 2027',
      'Apps: Meine Debeka, a claims app and an ePA and e-prescription app',
    ],
    tariffs: [
      { name: 'Employee and self-employed tariffs', note: 'A set of full-cover tariffs, such as N, NW, N-SB and NW-SB, for employees above the income threshold and for the self-employed.' },
    ],
    sections: [
      { id: 'about', h: 'About Debeka private health insurance', html: `<p>Debeka is a mutual insurer, a <em>Versicherungsverein auf Gegenseitigkeit</em>, based in Koblenz and founded in 1905. It does not work for shareholder profit. On its own site Debeka says that about 2.5 million people are insured with it in private health insurance, which makes it one of the biggest in the market.</p><p>Debeka insures employees above the income threshold and self-employed people.</p>` },
      { id: 'tariffs', h: 'Tariffs and what separates them', html: `<p>Debeka's structure differs from insurers with an entry, middle and top tariff. Its tariff overview lists several main tariffs for employees and the self-employed.</p><ul><li><strong>Employees and self-employed:</strong> tariffs such as N, NW, N-SB and NW-SB. Debeka lists new versions of some tariffs, including N-SB and NW-SB, for policies starting on 1 January 2027, so current names matter.</li><li><strong>Refunds:</strong> if you submit no invoices in a calendar year, a <a href="/glossary/beitragsrueckerstattung">premium refund</a> is paid.</li></ul><p>As in every private contract, part of what you pay builds an <a href="/glossary/altersrueckstellung">ageing reserve</a>. Ask which options are available for later in life.</p>` },
      { id: 'for-internationals', h: 'Debeka for international residents', html: `<p>The Debeka pages we checked on 7 Dec 2026 do not describe an English-language service or a tariff for international professionals. The site and contract are in German.</p><p>On the digital side, Debeka lists the Meine Debeka member portal, a claims app, an app for the electronic patient file and e-prescriptions, and an emergency abroad app. An English-speaking broker can guide you through the application and first claims.</p>` },
      { id: 'how-to-apply', h: 'How to apply for Debeka cover', html: how('Debeka') },
      { id: 'compare', h: 'Comparing Debeka with other insurers', html: cmp('Debeka', 'Its size and mutual ownership appeal to some applicants and matter less to others.') },
    ],
    suits: 'Employees and self-employed people who want a large mutual insurer.',
    faq: [
      { q: 'How large is Debeka in private health insurance?', a: 'Debeka states that around 2.5 million people are insured with it in private health insurance.' },
      { q: 'Is Debeka a mutual insurer?', a: 'Yes. Debeka is a Versicherungsverein auf Gegenseitigkeit based in Koblenz. It is owned by its members, not by outside shareholders.' },
      { q: 'Does Debeka insure employees and the self-employed?', a: 'Yes. It offers tariffs for employees above the income threshold and for the self-employed.' },
      { q: 'Does Debeka offer a refund?', a: 'Debeka states that if you submit no invoices in a calendar year, you receive a premium refund. The details depend on the tariff.' },
    ],
    sources: [
      { name: 'Debeka: full-cover private health insurance', url: 'https://www.debeka.de/privatkunden/gesundheitarbeitskraft/krankenvollversicherung.html' },
    ],
  },
  {
    slug: 'dkv',
    name: 'DKV',
    legalName: 'DKV Deutsche Krankenversicherung AG',
    logo: '/logos/insurers/dkv.png',
    founded: '1927',
    hq: 'Cologne',
    type: 'Stock insurer',
    group: 'ERGO Group (Munich Re)',
    title: 'DKV Private Health Insurance: Review (2027)',
    description: 'DKV private health insurance in Germany: part of ERGO and Munich Re, with tariffs from BestMed Basis to PremiumMed. Free comparison in English.',
    short: 'DKV is a Cologne-based health insurer that has offered private cover since 1927. It belongs to ERGO Group, which is part of Munich Re, and its full-cover range runs from BestMed Basis to PremiumMed.',
    keyFacts: [
      'Offering private health insurance since 1927, based in Cologne',
      'Part of ERGO Group, which belongs to Munich Re',
      'Full-cover range from BestMed Basis to PremiumMed',
      'Guaranteed and success-based refunds in most PremiumMed levels',
    ],
    tariffs: [
      { name: 'BestMed', note: 'A full-cover range with levels such as Basis, Komfort and Premium. A deductible applies, and its amount depends on the tariff and the age group.' },
      { name: 'PremiumMed', note: 'A range whose levels mostly carry both a guaranteed and a success-based refund, depending on the tariff.' },
    ],
    sections: [
      { id: 'about', h: 'About DKV private health insurance', html: `<p>DKV, formally DKV Deutsche Krankenversicherung AG, has offered private health insurance since 1927. It is a stock insurer based in Cologne and sits within ERGO Group, which in turn belongs to the reinsurer Munich Re. Health insurance is the core of its business.</p><p>Group backing can add stability, but financial strength differs from one company to another, so it is one criterion among others in a comparison.</p>` },
      { id: 'tariffs', h: 'Tariffs and what separates them', html: `<p>DKV sells several full-cover ranges, from <strong>BestMed</strong> (with the levels Basis, Komfort and Premium) to <strong>PremiumMed</strong>. Based on DKV documents, the levels differ in these ways.</p><ul><li><strong>Deductible:</strong> in BestMed, a <a href="/glossary/selbstbeteiligung">deductible</a> applies per insured person and calendar year, and its amount depends on the tariff and the age group, with lower amounts for children. Check the current options.</li><li><strong>Refunds:</strong> most PremiumMed levels carry both a guaranteed and a success-based <a href="/glossary/beitragsrueckerstattung">premium refund</a>. The DKV board decides each year whether the success-based part is paid, and an independent trustee must agree. A refund requires a year without claims, though certain preventive check-ups, as listed in the tariff terms, do not count against you.</li></ul><p>Because DKV documents come in many versions, ask for the current tariff sheet before comparing.</p>` },
      { id: 'for-internationals', h: 'DKV for international residents', html: `<p>On the DKV material we could check on 7 Dec 2026, no tariff or service aimed at English speakers is described. DKV's full-cover contract is a standard German one.</p><p>If English-language service matters to you, ask a broker which of your shortlisted insurers can support you in English and which communicate only in German. That detail is easy to overlook and affects the first years in Germany.</p>` },
      { id: 'how-to-apply', h: 'How to apply for DKV cover', html: how('DKV') },
      { id: 'compare', h: 'Comparing DKV with other insurers', html: cmp('DKV', 'Its range spans lean and premium levels, so it can fit different budgets.') },
    ],
    suits: 'Employed professionals and families who want a long-established insurer backed by a large group.',
    faq: [
      { q: 'Who owns DKV?', a: 'DKV is part of ERGO Group, which belongs to the reinsurer Munich Re. The insurer itself is DKV Deutsche Krankenversicherung AG in Cologne.' },
      { q: 'What full-cover tariffs does DKV have?', a: 'The range runs from BestMed Basis to PremiumMed, with further lines such as VollMed. Each line comes in levels with different deductibles and refund rules.' },
      { q: 'Does DKV pay a premium refund?', a: 'Most PremiumMed levels include a guaranteed and a success-based refund. The success-based part is decided each year, and a year without claims is required.' },
      { q: 'Does DKV offer a tariff for expats?', a: 'We did not find a dedicated English-language or expat tariff in the DKV material we checked. A broker can tell you whether it is the right insurer for your case.' },
    ],
    sources: [
      { name: 'DKV: premium refund (Beitragsrueckerstattung)', url: 'https://www.dkv.com/beitragsrueckerstattung-112940.html' },
    ],
  },
  {
    slug: 'gothaer',
    name: 'Gothaer',
    legalName: 'Gothaer Krankenversicherung AG',
    logo: '/logos/insurers/gothaer.png',
    founded: '1820',
    hq: 'Cologne',
    type: 'Stock company',
    group: 'BarmeniaGothaer',
    title: 'Gothaer Private Health Insurance: Review (2027)',
    description: 'Gothaer private health insurance in Germany: tariffs from MediStart to MediVita, plus MediHealth Prime for international professionals. Free comparison.',
    short: 'Gothaer is one of the oldest insurance groups in Germany, founded in 1820 and now part of BarmeniaGothaer. It is known for its MediHealth Prime tariff, aimed at international professionals on temporary residence permits.',
    keyFacts: [
      'One of Germany\'s oldest insurance groups, founded in 1820',
      'Part of the BarmeniaGothaer group, based in Cologne',
      'Full-cover tariffs from MediStart to MediVita',
      'MediHealth Prime: term of up to 60 months, for non-EU skilled workers',
    ],
    tariffs: [
      { name: 'MediStart / MediCompact Plus / MediCompact Premium / MediVita', note: 'The long-term full-cover lines issued by Gothaer Krankenversicherung AG, from lean to comprehensive.' },
      { name: 'MediHealth Prime', note: 'A time-limited tariff for international skilled workers with a temporary residence permit, with no deductible and a maximum term of 60 months.' },
    ],
    sections: [
      { id: 'about', h: 'About Gothaer private health insurance', html: `<p>Gothaer traces its history to 1820, which makes it one of the oldest insurance groups in Germany. Its health insurer, Gothaer Krankenversicherung AG, is a stock company in Cologne. Since 2024 it has operated together with Barmenia as the BarmeniaGothaer group.</p><p>For a long-term health contract, a long track record is reassuring, but the tariff you actually sign is what counts.</p>` },
      { id: 'tariffs', h: 'Tariffs and what separates them', html: `<p>Gothaer's long-term full-cover tariffs are issued by Gothaer Krankenversicherung AG and run from <strong>MediStart</strong> through <strong>MediCompact Plus</strong> and <strong>MediCompact Premium</strong> to <strong>MediVita</strong>. They step up in benefits such as hospital room, dental and choice of doctor.</p><p>Tariff changes are only possible inside the same insurer. The <a href="/glossary/tarifwechselrecht">right to change tariff</a> is therefore worth understanding before you sign. Ask a broker for the current benefit tables, since each tariff has its own deductible options and refund rules.</p>` },
      { id: 'for-internationals', h: 'Gothaer for international residents', html: `<p>Gothaer states a tariff for international professionals. <strong>MediHealth Prime</strong> is meant for non-EU skilled workers with a temporary residence permit, and family members with a temporary permit can be co-insured.</p><ul><li><strong>Term:</strong> up to 60 months. Cover ends when you leave Germany or reach the end of the term.</li><li><strong>Cost-sharing:</strong> no <a href="/glossary/selbstbeteiligung">deductible</a>. Outpatient care and medication are covered at 100 percent, dental treatment at 100 percent and dentures at 90 percent with a yearly dental check-up.</li><li><strong>Switching:</strong> at the end you can move to an open full-cover tariff without a new health check, if you live in Germany and have no premium arrears.</li><li><strong>English:</strong> a video on MediHealth Prime exists in English, and the BarmeniaGothaer health app can filter for English-speaking doctors.</li></ul><p>Self-employed people and freelancers cannot take this tariff. The contract terms are in German.</p>` },
      { id: 'how-to-apply', h: 'How to apply for Gothaer cover', html: how('Gothaer') },
      { id: 'compare', h: 'Comparing Gothaer with other insurers', html: cmp('Gothaer', 'MediHealth Prime is a time-limited option and differs from a long-term full-cover tariff, so compare the two paths carefully.') },
    ],
    suits: 'Applicants who value a long track record, and international professionals on a temporary residence permit looking at MediHealth Prime.',
    faq: [
      { q: 'What is MediHealth Prime?', a: 'MediHealth Prime is a time-limited full-cover tariff from Gothaer for non-EU skilled workers with a temporary residence permit. It has no deductible and a maximum term of 60 months.' },
      { q: 'What happens when MediHealth Prime ends?', a: 'You can switch to an open Gothaer full-cover tariff without a new health check, if you live in Germany and have no premium arrears. Cover also ends when you leave Germany.' },
      { q: 'Can freelancers take MediHealth Prime?', a: 'No. According to Gothaer partner information, self-employed people and freelancers cannot be insured in this tariff.' },
      { q: 'What long-term tariffs does Gothaer offer?', a: 'The BarmeniaGothaer site lists MediStart, MediCompact Plus, MediCompact Premium and MediVita, issued by Gothaer Krankenversicherung AG.' },
    ],
    sources: [
      { name: 'BarmeniaGothaer: MediHealth Prime', url: 'https://www.barmeniagothaer.de/medihealth-prime/' },
      { name: 'BarmeniaGothaer: full private health insurance', url: 'https://www.barmeniagothaer.de/private-krankenvollversicherung/' },
      { name: 'Gothaer: MediHealth Prime acceptance guidelines (partner information)', url: 'https://partner.gothaer.de/app/dvzui/ui-api/download?artNr=118383&versionsNr=22.03.2024' },
    ],
  },
  {
    slug: 'hallesche',
    name: 'Hallesche',
    legalName: 'Hallesche Krankenversicherung auf Gegenseitigkeit',
    logo: '/logos/insurers/hallesche.png',
    founded: '1934',
    hq: 'Stuttgart',
    type: 'Mutual insurer',
    group: 'ALH Gruppe',
    title: 'Hallesche Private Health Insurance: Review (2027)',
    description: 'Hallesche private health insurance in Germany: the NK.select tariff family in S, L and XL, deductible options and who it suits. Free comparison in English.',
    short: 'Hallesche is a mutual health insurer based in Stuttgart, founded in 1934 and part of the ALH Gruppe with Alte Leipziger. It is known for the NK.select tariff family in three levels.',
    keyFacts: [
      'Mutual insurer, founded in 1934, based in Stuttgart',
      'Part of the ALH Gruppe, together with Alte Leipziger',
      'NK.select tariff family in S, L and XL',
      'Yearly deductible of 600, 1,200 or 3,000 euros for adults, with a FLEX option to switch levels',
    ],
    tariffs: [
      { name: 'NK.select S', note: 'The entry level of the family.' },
      { name: 'NK.select L', note: 'The middle level, with broader benefits.' },
      { name: 'NK.select XL', note: 'The top level of the family.' },
    ],
    sections: [
      { id: 'about', h: 'About Hallesche private health insurance', html: `<p>Hallesche Krankenversicherung is a mutual health insurer, owned by its policyholders, with its seat in Stuttgart. It was founded in 1934 and belongs to the ALH Gruppe, which also includes the insurer Alte Leipziger. The ALH Gruppe offers insurance and financial products.</p><p>As a mutual, Hallesche has no outside shareholders, so surplus can flow back to members, for example through refunds, rather than to outside owners.</p>` },
      { id: 'tariffs', h: 'Tariffs and what separates them', html: `<p>Hallesche's current full-cover concept is <strong>NK.select</strong>, offered in three levels: S, L and XL. The most visible choice inside the family is the yearly <a href="/glossary/selbstbeteiligung">deductible</a>.</p><ul><li><strong>Deductible options:</strong> 600, 1,200 or 3,000 euros per year for adults, and half of that for children.</li><li><strong>FLEX option:</strong> lets you switch between the three levels at set points without a new health check, which is useful if your income or family situation changes.</li><li><strong>Levels:</strong> S, L and XL stack benefits upward, so check dental, hospital room and doctor choice in the benefit table of the specific level.</li></ul><p>Hallesche also advertises bonus variants of NK.select XL. As ever, a <a href="/glossary/beitragsrueckerstattung">refund</a> depends on the tariff and on staying claim-free.</p>` },
      { id: 'for-internationals', h: 'Hallesche for international residents', html: `<p>On the Hallesche pages we checked on 7 Dec 2026, there is no English-language service or international tariff mentioned. The contract and communication are in German.</p><p>The Hallesche4u app lets you submit invoices digitally, which helps when you are still learning the German system. A broker can support the application and the first claims in English.</p>` },
      { id: 'how-to-apply', h: 'How to apply for Hallesche cover', html: how('Hallesche') },
      { id: 'compare', h: 'Comparing Hallesche with other insurers', html: cmp('Hallesche', 'The option to switch between levels later is a point worth weighing against fixed structures.') },
    ],
    suits: 'Applicants who want a mutual insurer and room to change level later.',
    faq: [
      { q: 'What is NK.select at Hallesche?', a: 'NK.select is Hallesche\'s full-cover tariff family, offered in three levels: S, L and XL. Inside the family you choose a yearly deductible.' },
      { q: 'What deductible options does Hallesche offer?', a: 'The options are 600, 1,200 or 3,000 euros per year for adults, and a FLEX option lets you switch between the levels later without a new health check.' },
      { q: 'Is Hallesche a mutual insurer?', a: 'Yes. Hallesche is a health insurer on a mutual basis, part of the ALH Gruppe with Alte Leipziger.' },
      { q: 'Does Hallesche have an app?', a: 'Yes. The Hallesche4u app lets you submit invoices digitally.' },
    ],
    sources: [
      { name: 'Hallesche: homepage', url: 'https://www.hallesche.de/' },
      { name: 'Hallesche: private health insurance for employees and self-employed', url: 'https://www.hallesche.de/privatkunden/private-krankenversicherung/angestellte-und-selbststaendige' },
      { name: 'Hallesche: articles of association (founding 1934, seat Stuttgart)', url: 'https://www.hallesche.de/hallesche-satzung.pdf' },
    ],
  },
  {
    slug: 'hansemerkur',
    name: 'HanseMerkur',
    legalName: 'HanseMerkur Krankenversicherung AG',
    logo: '/logos/insurers/hansemerkur.png',
    founded: '1875',
    hq: 'Hamburg',
    type: 'Stock company',
    group: 'HanseMerkur group',
    title: 'HanseMerkur Private Health Insurance: Review (2027)',
    description: 'HanseMerkur private health insurance in Germany: Smart Fit, Advanced Fit and Best Fit compared, with refunds and who they suit. Free comparison in English.',
    short: 'HanseMerkur is a Hamburg insurer founded in 1875. Its full-cover tariffs for employees are Smart Fit, Advanced Fit and Best Fit, which differ mainly in deductible and premium refund.',
    keyFacts: [
      'Founded in 1875, based in Hamburg',
      'Full cover from Smart Fit to Best Fit',
      'Smart Fit: yearly deductible of 500 or 1,000 euros',
      'Advanced Fit: no deductible and a guaranteed refund of 1,000 euros',
      'Best Fit: refund of six monthly contributions of the base tariff',
    ],
    tariffs: [
      { name: 'Smart Fit', note: 'Deductible of 500 or 1,000 euros, with a primary-doctor principle for outpatient care.' },
      { name: 'Advanced Fit / Advanced Fit S', note: 'No deductible, a guaranteed refund of 1,000 euros, or a monthly deferral in the S variant.' },
      { name: 'Best Fit / Best Fit S', note: 'No deductible, free access to specialists and benefits above the standard fee ceilings.' },
    ],
    sections: [
      { id: 'about', h: 'About HanseMerkur private health insurance', html: `<p>HanseMerkur traces its origin to 1875, when a sickness aid society was founded in Stellingen, today part of Hamburg. Its health insurer, HanseMerkur Krankenversicherung AG, is a stock company within the HanseMerkur group, which also sells other kinds of insurance.</p><p>The company markets its full-cover tariffs under the name Fit, in several steps, which makes the choice easy to follow.</p>` },
      { id: 'tariffs', h: 'Tariffs and what separates them', html: `<p>For employees, HanseMerkur offers <strong>Smart Fit</strong>, <strong>Advanced Fit</strong>, <strong>Best Fit</strong> and the S variants of the last two. The differences are mostly about cost-sharing and refunds.</p><ul><li><strong>Smart Fit:</strong> a yearly <a href="/glossary/selbstbeteiligung">deductible</a> of 500 or 1,000 euros on outpatient and dental treatment, plus a success-based refund of up to 500 euros. Outpatient care follows a primary-doctor principle.</li><li><strong>Advanced Fit:</strong> no deductible, and a guaranteed <a href="/glossary/beitragsrueckerstattung">refund</a> of 1,000 euros for each claim-free year. Advanced Fit S replaces it with a monthly deferral of 83.33 euros.</li><li><strong>Best Fit:</strong> no deductible, no primary-doctor principle, a guaranteed refund of six monthly contributions of the base tariff in a claim-free year, and services above the standard fee ceilings. Best Fit S offers a deferral instead.</li></ul><p>Best Fit includes a blood test for early cancer detection as standard. HanseMerkur sets the amount of success-based refunds each year, so they are not a promise.</p>` },
      { id: 'for-internationals', h: 'HanseMerkur for international residents', html: `<p>The HanseMerkur employee page we checked on 7 Dec 2026 does not mention an English-language service or an expat tariff. The contract is in German.</p><p>HanseMerkur has a service app. For international applicants, the practical question is who handles German paperwork and claims in your first year, and an English-speaking broker can do that alongside the application.</p>` },
      { id: 'how-to-apply', h: 'How to apply for HanseMerkur cover', html: how('HanseMerkur') },
      { id: 'compare', h: 'Comparing HanseMerkur with other insurers', html: cmp('HanseMerkur', 'Its stepped lineup puts the deductible and refund choice front and centre.') },
    ],
    suits: 'Young employees and recent graduates, and anyone who values a guaranteed premium refund.',
    faq: [
      { q: 'What full-cover tariffs does HanseMerkur have for employees?', a: 'Smart Fit, Advanced Fit, Best Fit and the S variants of Advanced Fit and Best Fit, which replace the refund with a monthly deferral.' },
      { q: 'Which HanseMerkur tariff has no deductible?', a: 'Advanced Fit and Best Fit have no yearly deductible. Smart Fit has a deductible of 500 or 1,000 euros.' },
      { q: 'How does the HanseMerkur refund work?', a: 'Advanced Fit guarantees 1,000 euros back for a claim-free year, and Best Fit guarantees six monthly contributions of the base tariff. Smart Fit and Advanced Fit also allow a success-based refund of up to 500 euros.' },
      { q: 'Does HanseMerkur have a tariff for expats?', a: 'The page we checked does not describe one. A broker can compare it with insurers that do state an international option.' },
    ],
    sources: [
      { name: 'HanseMerkur: private health insurance for employees', url: 'https://www.hansemerkur.de/private-krankenversicherung/angestellte' },
    ],
  },
  {
    slug: 'lkh',
    name: 'Landeskrankenhilfe (LKH)',
    legalName: 'Landeskrankenhilfe V.V.a.G.',
    logo: '',
    founded: '1926',
    hq: 'Lüneburg',
    type: 'Mutual insurer, independent of any group',
    title: 'LKH Private Health Insurance: Review (2027)',
    description: 'Landeskrankenhilfe (LKH) private health insurance in Germany: independent mutual insurer with GesundheitsUpgrade Komfort and Premium. Free comparison.',
    short: 'Landeskrankenhilfe, called LKH, is an independent mutual insurer from Lüneburg that has operated since 1926. Its full-cover tariffs for employees are GesundheitsUpgrade Komfort and Premium.',
    keyFacts: [
      'Mutual insurer (V.V.a.G.), active since 1926',
      'Address in Lüneburg, independent of any group and of shareholders',
      'Two employee tariffs: GesundheitsUpgrade Komfort (GUK) and Premium (GUP)',
      'Deductible options of 0, 500, 900 or 1,800 euros in the calculator',
    ],
    tariffs: [
      { name: 'LKH-GesundheitsUpgrade Komfort (GUK)', note: 'Two-bed room, 100 percent for dental treatment and a health bonus of up to 300 euros.' },
      { name: 'LKH-GesundheitsUpgrade Premium (GUP)', note: 'Single room, bleaching up to 300 euros and a health bonus of up to 750 euros.' },
    ],
    sections: [
      { id: 'about', h: 'About LKH private health insurance', html: `<p>Landeskrankenhilfe, usually shortened to LKH, is a <em>Versicherungsverein auf Gegenseitigkeit</em>, so a mutual insurer without shareholders. It has operated since 1926, lists its address in Lüneburg and states that it is not tied to a corporate group.</p><p>Independence can mean short decision paths. It also means a smaller company than the big groups, which is a trade-off worth considering rather than a verdict either way.</p>` },
      { id: 'tariffs', h: 'Tariffs and what separates them', html: `<p>For employees, LKH offers two tariffs under the GesundheitsUpgrade name. The LKH page lays out the differences.</p><ul><li><strong>GUK (Komfort):</strong> two-bed room, 100 percent for dental treatment and cleaning twice a year, alternative practitioners up to 1,000 euros a year, glasses up to 450 euros over three years.</li><li><strong>GUP (Premium):</strong> single room, 100 percent for dental treatment, dentures and cleaning, alternative practitioners up to 2,000 euros a year, glasses up to 1,000 euros over three years.</li><li><strong>Refund:</strong> both tariffs carry the LKH-BENEFIT <a href="/glossary/beitragsrueckerstattung">refund</a> of several monthly contributions, depending on claim-free years. LKH's pages state three in the tariff overviews and up to four elsewhere, so ask for the exact figure.</li><li><strong>Deductible:</strong> a flexible <a href="/glossary/selbstbeteiligung">deductible</a> with a change option. The calculator offers 0, 500, 900 and 1,800 euros.</li></ul><p>GUK holders can move to GUP at certain times without a new health check.</p>` },
      { id: 'for-internationals', h: 'LKH for international residents', html: `<p>The LKH pages we checked on 7 Dec 2026 do not mention an English-language service or an expat tariff, and the site is in German.</p><p>Practical help is available through the Meine LKH app and web portal, where you can send invoices, request certificates and see your contract. The OnTop service adds a 24-hour health hotline, specialist appointment service and video consultations. Whether these are available in English is not stated, so ask before relying on it.</p>` },
      { id: 'how-to-apply', h: 'How to apply for LKH cover', html: how('LKH') },
      { id: 'compare', h: 'Comparing LKH with other insurers', html: cmp('LKH', 'Its independence and clear two-tariff structure suit people who prefer a smaller mutual.') },
    ],
    suits: 'Employees who prefer an independent mutual insurer and a simple choice between two tariffs.',
    faq: [
      { q: 'What does LKH stand for?', a: 'LKH stands for Landeskrankenhilfe, a mutual health insurer (V.V.a.G.) with its address in Lüneburg that has operated since 1926.' },
      { q: 'Is LKH part of a larger group?', a: 'No. LKH states that it is not group-bound and independent of shareholders, as a mutual insurer.' },
      { q: 'What employee tariffs does LKH have?', a: 'LKH-GesundheitsUpgrade Komfort (GUK) and Premium (GUP). They differ in hospital room, dental extras, alternative practitioners and bonuses.' },
      { q: 'Can I move from GUK to GUP later?', a: 'According to LKH, GUK holders can switch to GUP at certain times without a new health check.' },
    ],
    sources: [
      { name: 'LKH: homepage', url: 'https://www.lkh.de/' },
      { name: 'LKH: private health insurance for employees', url: 'https://www.lkh.de/private-krankenversicherung/angestellte' },
    ],
  },
  {
    slug: 'ottonova',
    name: 'ottonova',
    legalName: 'ottonova Krankenversicherung AG',
    logo: '',
    founded: '2015',
    hq: 'Munich',
    type: 'Digital private health insurer, authorised by BaFin',
    title: 'ottonova Private Health Insurance: Review (2027)',
    description: 'ottonova private health insurance in Germany: a digital insurer founded in 2015 with an expat tariff and English support. Free comparison in English.',
    short: 'ottonova is a digital private health insurer founded in 2015 and authorised by BaFin. It is known for its app and for an expat tariff with English-speaking support.',
    keyFacts: [
      'Founded in 2015 by Roman Rittweger, Sebastian Scheerer and Frank Birzle',
      'Authorised by BaFin, the German financial regulator',
      'Expat tariff for non-EU residents with a stay of under five years',
      'App with video consultations through TeleClinic',
    ],
    tariffs: [
      { name: 'Employee tariff (long term)', note: 'Long-term cover with ageing reserves, with a choice of deductible and benefits.' },
      { name: 'First Class Expats', note: 'A time-limited tariff for non-EU expats with a limited residence permit, with a private room and 100 percent for dental treatment.' },
    ],
    sections: [
      { id: 'about', h: 'About ottonova private health insurance', html: `<p>ottonova was founded in 2015 by Dr. Roman Rittweger, Sebastian Scheerer and Frank Birzle. It is a digital-first private health insurer and states that it is authorised by BaFin. Its offices include Munich.</p><p>The idea is simple: manage your insurance in an app instead of on paper. For people new to Germany, that can lower the barrier to using the system.</p>` },
      { id: 'tariffs', h: 'Tariffs and what separates them', html: `<p>ottonova groups its full-cover products by customer type: employees, self-employed people, students, families and expats. You choose which benefits to include and which to skip, for example a single-bed hospital room.</p><ul><li><strong>Student tariffs:</strong> available with or without a <a href="/glossary/selbstbeteiligung">deductible</a>.</li><li><strong>Long-term tariffs:</strong> include an <a href="/glossary/altersrueckstellung">ageing reserve</a> to keep premiums more stable in old age. A higher deductible can lower the monthly premium.</li><li><strong>Expat tariff:</strong> see the next section.</li></ul><p>Daily sickness allowance is an optional add-on. Ask for the benefit table of the level you are considering, since ottonova's pages do not break it down in detail.</p>` },
      { id: 'for-internationals', h: 'ottonova for international residents', html: `<p>This is where ottonova stands out. Its English site offers a tariff for expats, called <strong>First Class Expats</strong>, with English-speaking phone and chat support.</p><ul><li><strong>Who:</strong> non-EU expats with a limited residence permit. EU nationals are not eligible.</li><li><strong>How long:</strong> designed for stays of under five years. Longer stays should look at long-term tariffs.</li><li><strong>Benefits:</strong> a private room in hospital, 100 percent for dental treatment and 90 percent for dentures, with a choice of deductible. Cover outside the EU is limited in time, so check the tariff terms.</li></ul><p>The contract and the sign-up process are in German, though staff can answer questions. Invoices go through the app and are paid back within a few days, according to the company.</p>` },
      { id: 'how-to-apply', h: 'How to apply for ottonova cover', html: how('ottonova') },
      { id: 'compare', h: 'Comparing ottonova with other insurers', html: cmp('ottonova', 'A time-limited expat tariff has no ageing reserve, so think about what happens if you stay longer than planned.') },
    ],
    suits: 'Digital-minded international professionals who want an app-first insurer and English-speaking support.',
    faq: [
      { q: 'Does ottonova offer an expat tariff?', a: 'Yes. First Class Expats is for non-EU expats with a limited residence permit and a stay of under five years. EU nationals are not eligible.' },
      { q: 'Does ottonova support English?', a: 'ottonova offers English-speaking phone and chat support and an English site. The contract itself and the sign-up process are in German.' },
      { q: 'What can I do in the ottonova app?', a: 'You can book doctor appointments, upload invoices for reimbursement, find your contract documents, chat with support and have video consultations through TeleClinic.' },
      { q: 'Is ottonova regulated?', a: 'ottonova states that it is authorised by BaFin, the German financial regulator.' },
    ],
    sources: [
      { name: 'ottonova: homepage', url: 'https://www.ottonova.de/' },
      { name: 'ottonova: about us (founders, 2015 founding, BaFin licence)', url: 'https://www.ottonova.de/unternehmen/ueber-uns' },
      { name: 'ottonova: legal notice', url: 'https://www.ottonova.de/impressum' },
      { name: 'ottonova: health insurance for expats', url: 'https://www.ottonova.de/en/v/private-health-insurance/expats' },
      { name: 'ottonova: private health insurance', url: 'https://www.ottonova.de/en/v/private-health-insurance' },
    ],
  },
  {
    slug: 'signal-iduna',
    name: 'Signal Iduna',
    legalName: 'SIGNAL IDUNA Krankenversicherung a. G.',
    logo: '/logos/insurers/signal-iduna.png',
    founded: '',
    hq: 'Dortmund / Hamburg',
    type: 'Mutual insurer',
    title: 'Signal Iduna Private Health Insurance: Review (2027)',
    description: 'Signal Iduna private health insurance in Germany: the privat-SI line with START-SI, KOMFORT-SI and EXKLUSIV-SI explained. Free comparison in English.',
    short: 'Signal Iduna is a mutual insurer, owned by its members, with locations in Dortmund and Hamburg. Since October 2025 its full-cover line is called privat-SI, in three levels: START-SI, KOMFORT-SI and EXKLUSIV-SI.',
    keyFacts: [
      'Mutual insurer (a. G.), owned by its members',
      'Locations in Dortmund and Hamburg',
      'privat-SI line since 1 October 2025',
      'Three levels: START-SI, KOMFORT-SI and EXKLUSIV-SI',
    ],
    tariffs: [
      { name: 'START-SI', note: 'The entry level, with a family-doctor principle and a deductible of 500 euros.' },
      { name: 'KOMFORT-SI', note: 'The middle level: adds free choice of doctor over START-SI.' },
      { name: 'EXKLUSIV-SI', note: 'Everything in KOMFORT-SI plus further benefits, including 90 percent for implants.' },
    ],
    sections: [
      { id: 'about', h: 'About Signal Iduna private health insurance', html: `<p>The health insurer of the Signal Iduna group is SIGNAL IDUNA Krankenversicherung a. G. It is a mutual insurer, which means the policyholders own it and there are no outside shareholders. The group has its main locations in Dortmund and Hamburg.</p><p>Signal Iduna is active across health, life and property insurance.</p>` },
      { id: 'tariffs', h: 'Tariffs and what separates them', html: `<p>On 1 October 2025 Signal Iduna introduced a new full-cover line called <strong>privat-SI</strong>. It replaced the previous full-cover tariffs and has three levels.</p><ul><li><strong>START-SI:</strong> the entry level, with a family-doctor principle. It is offered with a <a href="/glossary/selbstbeteiligung">deductible</a> of 500 euros.</li><li><strong>KOMFORT-SI:</strong> the middle level, which adds free choice of doctor. Hospital and dental details differ by level, so check the benefit table.</li><li><strong>EXKLUSIV-SI:</strong> the premium level, with all of KOMFORT-SI plus more, such as 90 percent for implants.</li></ul><p>All three levels have a performance-based <a href="/glossary/beitragsrueckerstattung">premium refund</a>. Health and behaviour bonuses are also offered, with amounts that depend on the level. From START-SI you can move up at most to KOMFORT-SI, which is a detail worth knowing under the <a href="/glossary/tarifwechselrecht">right to change tariff</a>.</p>` },
      { id: 'for-internationals', h: 'Signal Iduna for international residents', html: `<p>In the material we checked on 7 Dec 2026, Signal Iduna does not describe a tariff or service for English speakers. The contract and communication are in German.</p><p>If you want a mutual insurer for a long stay, privat-SI is a plain, three-level line that is easy to compare. An English-speaking broker can handle the German-language steps and explain each level before you apply.</p>` },
      { id: 'how-to-apply', h: 'How to apply for Signal Iduna cover', html: how('Signal Iduna') },
      { id: 'compare', h: 'Comparing Signal Iduna with other insurers', html: cmp('Signal Iduna', 'Its simple three-level line and mutual ownership appeal to people who want clarity.') },
    ],
    suits: 'Employees and self-employed people who want a mutual insurer with a simple three-level line.',
    faq: [
      { q: 'What is privat-SI?', a: 'privat-SI is the full-cover line that Signal Iduna launched on 1 October 2025. It has three levels: START-SI, KOMFORT-SI and EXKLUSIV-SI.' },
      { q: 'What separates KOMFORT-SI from START-SI?', a: 'KOMFORT-SI adds free choice of doctor, while START-SI uses a family-doctor principle. A broker can show you the full benefit table for each level, free of charge.' },
      { q: 'Can I move up from START-SI later?', a: 'According to Signal Iduna information, a change from START-SI is possible at most into KOMFORT-SI.' },
      { q: 'Is Signal Iduna a mutual insurer?', a: 'Yes. SIGNAL IDUNA Krankenversicherung a. G. is a mutual insurer owned by its members.' },
    ],
    sources: [
      { name: 'SIGNAL IDUNA: full private health insurance', url: 'https://www.signal-iduna.de/private-krankenversicherung/krankenvollversicherung.php' },
      { name: 'SIGNAL IDUNA: press release on privat-SI', url: 'https://signal-iduna.de/presse/pressreleases/signal-iduna-mit-neuer-pkv-produktlinie-privat-si-3402154' },
    ],
  },
];

// 17 further insurers, researched on the insurers' own websites on 14 Dec 2026 (insurer-profiles-extra.json).
// "how-to-apply" and "compare" are the shared blocks from above.
const extraProfiles: InsurerProfile[] = extra.map(({ cmpLine, ...p }) => ({
  ...p,
  sections: [
    ...p.sections,
    { id: 'how-to-apply', h: `How to apply to ${p.name}`, html: how(p.name) },
    { id: 'compare', h: `Comparing ${p.name} with other insurers`, html: cmp(p.name, cmpLine) },
  ],
}));

export const insurerProfiles: InsurerProfile[] = [...coreProfiles, ...extraProfiles].sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
