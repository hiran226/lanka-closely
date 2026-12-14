import { getCollection, type CollectionEntry } from 'astro:content';

export type PlaceEntry = CollectionEntry<'places'>;
export interface Place { slug: string; name: string; nativeName: string; region: string; lat: number; lon: number; blurb: string; kind: string; period: string; unesco: boolean; photo?: string }

let cache: Place[] | undefined;
/** All places, north to south. */
export async function getPlaces(): Promise<Place[]> {
  if (!cache) {
    const all = await getCollection('places');
    cache = all.map((p) => ({ slug: p.id, ...p.data })).sort((a, b) => b.lat - a.lat);
  }
  return cache;
}
export async function placeMap() {
  return new Map((await getPlaces()).map((p) => [p.slug, p]));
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
