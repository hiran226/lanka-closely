import { getCollection } from 'astro:content';

// List of pages the "Save for offline" button stores on the device.
export async function GET() {
  const entries = (await getCollection('entries')).sort((a, b) => a.data.number - b.data.number);
  const pages = ['/', '/where-to-look/', '/how-to-look/', '/about/', ...entries.map((e) => `/plates/${e.id}/`)];
  return new Response(JSON.stringify({ pages }), { headers: { 'content-type': 'application/json' } });
}
