// Pages the "Save for offline" button stores, per language.
import { getEntries, getLPlaces } from './content';
import { localize, type Lang } from './ui';

export async function offlinePages(lang: Lang): Promise<string[]> {
  const entries = await getEntries(lang);
  const places = await getLPlaces(lang);
  const base = ['/', '/where-to-look/', '/how-to-look/', '/about/', ...entries.map((e) => `/details/${e.id}/`), ...places.map((p) => `/places/${p.id}/`)];
  return base.map((p) => localize(lang, p));
}

export const offlineResponse = async (lang: Lang) =>
  new Response(JSON.stringify({ pages: await offlinePages(lang) }), { headers: { 'content-type': 'application/json' } });
