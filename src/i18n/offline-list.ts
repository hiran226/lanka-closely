// Pages the "Save for offline" button stores, per language.
import { getEntries, getLPlaces } from './content';
import { getHubs, cityPath, spotPath } from '../lib/nature';
import { localize, type Lang } from './ui';

export async function offlinePages(lang: Lang): Promise<string[]> {
  const entries = await getEntries(lang);
  const places = await getLPlaces(lang);
  const hubs = await getHubs(lang);
  const base = [
    '/', '/details/', '/where-to-look/', '/beautiful-places/', '/how-to-look/', '/about/',
    ...entries.map((e) => `/details/${e.id}/`),
    ...places.map((p) => `/places/${p.id}/`),
    ...hubs.flatMap((h) => [cityPath(h.slug), ...h.spots.map((s) => spotPath(s))]),
  ];
  return base.map((p) => localize(lang, p));
}

export const offlineResponse = async (lang: Lang) =>
  new Response(JSON.stringify({ pages: await offlinePages(lang) }), { headers: { 'content-type': 'application/json' } });
