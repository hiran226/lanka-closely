// Beautiful places: natural, scenic spots grouped by hub city.
// Spots: src/content/nature/*.md (Sinhala: src/content/si/nature/*.md, falling back to English per file).
// Hubs: src/data/nature-hubs.json. Photos: src/assets/nature/<key>.jpg + src/data/nature-credits.json.
//
// Publishing rule: a spot is only published (listed, given a page, put in the sitemap) when its
// lead photo resolves and its hub exists. Anything else is left out with a build warning.
import { getCollection, type CollectionEntry } from 'astro:content';
import hubsJson from '../data/nature-hubs.json';
import { photo, natureKey } from './photos';
import { distanceKm } from './places';
import { REGIONS, type Lang } from '../i18n/ui';

type SpotData = CollectionEntry<'nature'>['data'];

export interface HubRaw { slug: string; name: string; nameSi: string; region: string; lat: number; lon: number; intro: string; introSi: string }
export interface Hub { slug: string; name: string; nameEn: string; region: string; lat: number; lon: number; intro: string; /** 'en' when a Sinhala page shows the English intro */ introLang?: string; spots: Spot[] }
export interface Spot {
  slug: string;
  data: SpotData;
  /** English name, also matched by search on Sinhala pages */
  nameEn: string;
  /** site-wide photo key of the lead photo (nature/<key>) */
  photoKey: string;
  /** extra photos: nature/<key>-2 … nature/<key>-6 when present */
  gallery: string[];
  source: CollectionEntry<'nature'> | CollectionEntry<'natureSi'>;
  translated: boolean;
}

/** Path of a city page / spot page (English; pass through localize() for Sinhala). */
export const cityPath = (city: string) => `/beautiful-places/${city}/`;
export const spotPath = (s: { slug: string; data: { city: string } }) => `/beautiful-places/${s.data.city}/${s.slug}/`;

const warned = new Set<string>();
const warn = (msg: string) => {
  if (warned.has(msg)) return;
  warned.add(msg);
  console.warn(`[beautiful-places] ${msg}`);
};

/** All hubs as written in the JSON file, checked. */
export function rawHubs(): HubRaw[] {
  const list = (hubsJson as unknown as HubRaw[]) ?? [];
  return list.filter((h) => {
    if (!h || !h.slug || typeof h.lat !== 'number' || typeof h.lon !== 'number') { warn(`hub skipped, missing slug or coordinates: ${JSON.stringify(h)}`); return false; }
    if (!(REGIONS as readonly string[]).includes(h.region)) warn(`hub "${h.slug}" has an unknown region "${h.region}"`);
    return true;
  });
}

const spotCache = new Map<Lang, Spot[]>();
/** Published spots in the given language, north to south. */
export async function getSpots(lang: Lang = 'en'): Promise<Spot[]> {
  const hit = spotCache.get(lang);
  if (hit) return hit;
  const hubSlugs = new Set(rawHubs().map((h) => h.slug));
  if (hubSlugs.size === 0) { spotCache.set(lang, []); return []; } // nothing can be published yet
  const en = await getCollection('nature');
  const si = lang === 'si' ? new Map((await getCollection('natureSi')).map((s) => [s.id, s])) : new Map();
  const out: Spot[] = [];
  for (const e of en) {
    const key = e.data.photo ?? e.id;
    if (!photo(natureKey(key))) { warn(`"${e.id}" not published: no photo at src/assets/nature/${key}.jpg with a credit in src/data/nature-credits.json`); continue; }
    if (!hubSlugs.has(e.data.city)) { warn(`"${e.id}" not published: city "${e.data.city}" is not in src/data/nature-hubs.json`); continue; }
    const tr = si.get(e.id) as CollectionEntry<'natureSi'> | undefined;
    // structural fields always come from the English file, so links, filters and photos never drift
    const data: SpotData = tr
      ? { ...tr.data, nativeName: e.data.nativeName, city: e.data.city, lat: e.data.lat, lon: e.data.lon, kind: e.data.kind, effort: e.data.effort, ticketed: e.data.ticketed, photo: e.data.photo, sources: e.data.sources }
      : e.data;
    const gallery = [2, 3, 4, 5, 6].map((n) => natureKey(`${key}-${n}`)).filter((k) => photo(k));
    out.push({ slug: e.id, data, nameEn: e.data.name, photoKey: natureKey(key), gallery, source: tr ?? e, translated: lang === 'en' || !!tr });
  }
  out.sort((a, b) => b.data.lat - a.data.lat);
  spotCache.set(lang, out);
  return out;
}

const hubCache = new Map<Lang, Hub[]>();
/** Hubs that have at least one published spot, north to south, with their spots. */
export async function getHubs(lang: Lang = 'en'): Promise<Hub[]> {
  const hit = hubCache.get(lang);
  if (hit) return hit;
  const spots = await getSpots(lang);
  const out = rawHubs()
    .map((h): Hub => ({
      slug: h.slug,
      name: lang === 'si' && h.nameSi ? h.nameSi : h.name,
      nameEn: h.name,
      region: h.region,
      lat: h.lat,
      lon: h.lon,
      intro: lang === 'si' && h.introSi ? h.introSi : h.intro,
      introLang: lang === 'si' && !h.introSi ? 'en' : undefined,
      spots: spots.filter((s) => s.data.city === h.slug),
    }))
    .filter((h) => h.spots.length > 0)
    .sort((a, b) => b.lat - a.lat);
  hubCache.set(lang, out);
  return out;
}

/** Other hubs, nearest first. */
export function nearbyHubs(hub: Hub, all: Hub[], n = 4) {
  return all
    .filter((h) => h.slug !== hub.slug)
    .map((h) => ({ ...h, km: distanceKm(hub, h) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, n);
}

/** Map pin colour for a kind: reuses the site's layer palette (water blues, plantation greens, ochre for high ground). */
export function kindTone(kind: string): string {
  if (['Waterfall', 'Lake', 'River', 'Beach', 'Island'].includes(kind)) return 'Water';
  if (['Forest', 'Garden', 'Tea country', 'Wildlife', 'Plain'].includes(kind)) return 'Plantation';
  return 'Buddhist';
}

/** Rounded straight-line distance for display. */
export const roundKm = (km: number) => (km < 10 ? Math.max(1, Math.round(km)) : Math.round(km / 5) * 5);

// getStaticPaths helpers shared by the English and Sinhala route files
export async function natureCityPaths(lang: Lang) {
  const hubs = await getHubs(lang);
  return hubs.map((hub) => ({ params: { city: hub.slug }, props: { hub } }));
}
export async function natureSpotPaths(lang: Lang) {
  const hubs = await getHubs(lang);
  return hubs.flatMap((hub) => hub.spots.map((spot) => ({ params: { city: hub.slug, spot: spot.slug }, props: { hub, spot } })));
}
