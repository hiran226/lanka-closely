import type { CollectionEntry } from 'astro:content';
import { getLPlaces } from '../i18n/content';
import type { Lang } from '../i18n/ui';

export type PlaceEntry = CollectionEntry<'places'>;
export interface Place { slug: string; name: string; nameEn: string; nativeName: string; region: string; lat: number; lon: number; blurb: string; kind: string; layers: string[]; period: string; unesco: boolean; photo?: string }

const cache = new Map<Lang, Place[]>();
/** All places in the given language, north to south. */
export async function getPlaces(lang: Lang = 'en'): Promise<Place[]> {
  let list = cache.get(lang);
  if (!list) {
    const all = await getLPlaces(lang);
    list = all.map((p) => ({ slug: p.id, ...p.data, nameEn: p.en.data.name })).sort((a, b) => b.lat - a.lat);
    cache.set(lang, list);
  }
  return list;
}
export async function placeMap(lang: Lang = 'en') {
  return new Map((await getPlaces(lang)).map((p) => [p.slug, p]));
}

// Equirectangular bounds of the Commons "Location map Sri Lanka" SVG
export const BOUNDS = { top: 10.2, bottom: 5.6, left: 79.0, right: 82.3 };
export const toPct = (lat: number, lon: number) => ({
  x: ((lon - BOUNDS.left) / (BOUNDS.right - BOUNDS.left)) * 100,
  y: ((BOUNDS.top - lat) / (BOUNDS.top - BOUNDS.bottom)) * 100,
});
export const isTamilScript = (s: string) => /[஀-௿]/.test(s);

/** Great-circle distance in km. */
export function distanceKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }) {
  const r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

/** Photo key for a place: its own photo, else the lead photo of the first plate that names it. */
export function placeThumbKey(pl: { slug: string; photo?: string }, entries: { id: string; data: { places: { placeSlug: string }[] } }[], has: (k: string) => boolean, plateKeys: (id: string) => string[]) {
  if (pl.photo && has(pl.photo)) return pl.photo;
  if (has(`place-${pl.slug}`)) return `place-${pl.slug}`;
  const e = entries.find((x) => x.data.places.some((p) => p.placeSlug === pl.slug));
  return e ? plateKeys(e.id)[0] : undefined;
}
