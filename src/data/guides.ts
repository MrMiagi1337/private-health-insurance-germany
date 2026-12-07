// Guides are one JSON file each in ./guides (written and fact-checked per file). Loaded eagerly at build time.
export interface Guide {
  slug: string; title: string; description: string; h1: string; tag: string; short: string;
  keyFacts: string[]; sections: { id: string; h: string; html: string }[]; faq: { q: string; a: string }[];
  related: string[]; sources: { name: string; url: string }[]; reviewer?: number;
}
const mods = import.meta.glob<{ default: Guide }>('./guides/*.json', { eager: true });
export const guides: Guide[] = Object.values(mods).map((m) => m.default).sort((a, b) => a.h1.localeCompare(b.h1));
