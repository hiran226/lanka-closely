// Language-aware access to the content collections. Sinhala pages read src/content/si/...;
// any detail or place that has no Sinhala file yet falls back to the English one.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './ui';

type EntryData = CollectionEntry<'entries'>['data'];
type PlaceData = CollectionEntry<'places'>['data'];

export interface LEntry {
  id: string;
  data: EntryData;
  /** the collection entry to render the body from */
  source: CollectionEntry<'entries'> | CollectionEntry<'entriesSi'>;
  /** false when a Sinhala page is showing the English text */
  translated: boolean;
  en: CollectionEntry<'entries'>;
}
export interface LPlace {
  id: string;
  data: PlaceData;
  source: CollectionEntry<'places'> | CollectionEntry<'placesSi'>;
  translated: boolean;
  en: CollectionEntry<'places'>;
}

const entryCache = new Map<Lang, LEntry[]>();
const placeCache = new Map<Lang, LPlace[]>();

/** Details in the given language, sorted by number. */
export async function getEntries(lang: Lang): Promise<LEntry[]> {
  const hit = entryCache.get(lang);
  if (hit) return hit;
  const en = (await getCollection('entries')).sort((a, b) => a.data.number - b.data.number);
  const si = lang === 'si' ? new Map((await getCollection('entriesSi')).map((e) => [e.id, e])) : new Map();
  const out = en.map((e): LEntry => {
    const tr = si.get(e.id) as CollectionEntry<'entriesSi'> | undefined;
    if (!tr) return { id: e.id, data: e.data, source: e, translated: lang === 'en', en: e };
    const d = tr.data;
    // structural fields always come from the English file, so links, filters and photos never drift
    const places = d.places.length === e.data.places.length
      ? d.places.map((p, i) => ({ ...p, placeSlug: e.data.places[i].placeSlug, best: e.data.places[i].best }))
      : e.data.places;
    const data: EntryData = {
      ...d,
      number: e.data.number,
      native: e.data.native,
      nativeLang: e.data.nativeLang,
      romanised: e.data.romanised,
      layer: e.data.layer,
      places,
      sources: e.data.sources,
    };
    return { id: e.id, data, source: tr, translated: true, en: e };
  });
  entryCache.set(lang, out);
  return out;
}

/** Places in the given language (collection order). */
export async function getLPlaces(lang: Lang): Promise<LPlace[]> {
  const hit = placeCache.get(lang);
  if (hit) return hit;
  const en = await getCollection('places');
  const si = lang === 'si' ? new Map((await getCollection('placesSi')).map((p) => [p.id, p])) : new Map();
  const out = en.map((p): LPlace => {
    const tr = si.get(p.id) as CollectionEntry<'placesSi'> | undefined;
    if (!tr) return { id: p.id, data: p.data, source: p, translated: lang === 'en', en: p };
    const data: PlaceData = {
      ...tr.data,
      nativeName: p.data.nativeName,
      region: p.data.region,
      lat: p.data.lat,
      lon: p.data.lon,
      layers: p.data.layers,
      unesco: p.data.unesco,
      photo: p.data.photo,
      sources: p.data.sources,
    };
    return { id: p.id, data, source: tr, translated: true, en: p };
  });
  placeCache.set(lang, out);
  return out;
}
