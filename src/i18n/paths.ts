// getStaticPaths helpers shared by the English and Sinhala route files.
import { getEntries, getLPlaces } from './content';
import type { Lang } from './ui';

export async function detailPaths(lang: Lang) {
  const entries = await getEntries(lang);
  return entries.map((entry, i) => ({
    params: { slug: entry.id },
    props: { entry, prev: entries[i - 1], next: entries[i + 1], total: entries.length },
  }));
}

export async function placePaths(lang: Lang) {
  const places = await getLPlaces(lang);
  return places.map((place) => ({ params: { slug: place.id }, props: { place } }));
}
