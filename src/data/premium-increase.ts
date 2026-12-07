// Premium increase pages (hub "index" + one per insurer), one JSON file each in ./premium-increase.
import type { Guide } from './guides';
export interface PremiumIncrease extends Guide {
  insurer: string | null;
  increase: { summary: string; figure: string | null; sourceUrl: string | null; checked: string };
}
const mods = import.meta.glob<{ default: PremiumIncrease }>('./premium-increase/*.json', { eager: true });
const all = Object.values(mods).map((m) => m.default);
export const piHub: PremiumIncrease | undefined = all.find((p) => p.slug === 'index');
export const piInsurers: PremiumIncrease[] = all.filter((p) => p.slug !== 'index').sort((a, b) => (a.insurer || '').localeCompare(b.insurer || ''));
