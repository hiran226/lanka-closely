import { getCollection } from 'astro:content';

// List of pages the "Save for offline" button stores on the device.
export async function GET() {
  const entries = (await getCollection('entries')).sort((a, b) => a.data.number - b.data.number);
  const places = await getCollection('places');
  const pages = ['/', '/where-to-look/', '/how-to-look/', '/about/', ...entries.map((e) => `/details/${e.id}/`), ...places.map((p) => `/places/${p.id}/`)];
  return new Response(JSON.stringify({ pages }), { headers: { 'content-type': 'application/json' } });
}
