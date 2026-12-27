import type { ImageMetadata } from 'astro';
import credits from '../data/credits.json';
import natureCredits from '../data/nature-credits.json';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/photos/*.jpg', { eager: true });
// Beautiful places: src/assets/nature/<key>.jpg, credited in src/data/nature-credits.json.
// Everywhere else on the site they are addressed as "nature/<key>", so the two sets never collide.
const natureFiles = import.meta.glob<{ default: ImageMetadata }>('/src/assets/nature/*.jpg', { eager: true });
export const NATURE_PREFIX = 'nature/';
/** Site-wide photo key of a nature photo, for photo(), PhotoHero, Gallery, PlaceCard and shareImage. */
export const natureKey = (key: string) => `${NATURE_PREFIX}${key}`;

export interface Credit {
  file: string;
  commonsTitle: string;
  sourceUrl: string;
  author: string;
  license: string;
  licenseUrl: string;
  alt: string;
  caption: string;
}

export function photo(key: string) {
  const nature = key.startsWith(NATURE_PREFIX);
  const k = nature ? key.slice(NATURE_PREFIX.length) : key;
  const img = (nature ? natureFiles[`/src/assets/nature/${k}.jpg`] : files[`/src/assets/photos/${k}.jpg`])?.default;
  const credit = ((nature ? natureCredits : credits) as Record<string, Credit>)[k];
  if (!img || !credit) return undefined;
  return { img, credit, key };
}

export const allCredits = [
  ...Object.entries(credits as Record<string, any>).map(([k, v]) => [k, v] as const),
  ...Object.entries(natureCredits as Record<string, any>).map(([k, v]) => [natureKey(k), v] as const),
]
  .filter(([k, v]) => !k.split('/').pop()!.startsWith('_') && (v as any).author)
  .map(([key, c]) => ({ key, ...(c as Credit) }));
export const mapCredit = (credits as any)._map;

/** Photos for each plate: first is the lead image. Plates not listed use `<id>` and `<id>-2` if present. */
export const platePhotos: Record<string, string[]> = {
  moonstone: ['moonstone', 'moonstone-polonnaruwa'],
  guardstone: ['guardstone'],
  makara: ['makara'],
  stupa: ['stupa', 'stupa-brick'],
  vatadage: ['vatadage'],
  wewa: ['wewa'],
  'mirror-wall': ['mirror-wall', 'frescoes', 'lion-paws'],
  'kandyan-roof': ['kandyan-roof', 'embekke'],
  gopuram: ['gopuram'],
  'voc-gate': ['voc-gate', 'galle-ramparts'],
  'line-rooms': ['line-rooms', 'tea-estate'],
  'buddha-image': ['buddha-statue', 'buddha-mudra'],
  bodhighara: ['bodhighara'],
  mosque: ['mosque', 'mosque-2'],
};

export function plateKeys(id: string): string[] {
  return platePhotos[id] ?? [id, `${id}-2`, `${id}-3`].filter((k) => photo(k));
}
