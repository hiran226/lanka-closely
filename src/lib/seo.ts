import { getImage } from 'astro:assets';
import { photo } from './photos';

export const SITE_URL = 'https://srilankaindetail.com';
export const SITE_NAME = 'Sri Lanka in Detail';
export const LOGO_URL = `${SITE_URL}/logo.png`;
export const ORG = { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/`, logo: LOGO_URL };

export const abs = (path: string) => new URL(path, SITE_URL).toString();

/**
 * Trim a meta description to at most `max` characters. Prefers ending at a sentence
 * boundary; otherwise cuts at a word boundary and appends an ellipsis.
 */
export function metaDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const head = clean.slice(0, max + 1);
  // last sentence end (. ! ?) followed by a space, within the limit
  const sentenceRe = /[.!?](?=\s)/g;
  let lastSentence = -1;
  for (let m; (m = sentenceRe.exec(head)); ) if (m.index < max) lastSentence = m.index;
  if (lastSentence >= 100) return clean.slice(0, lastSentence + 1);
  const room = clean.slice(0, max - 1); // keep one char for the ellipsis
  const cut = room.lastIndexOf(' ');
  const base = (cut > 0 ? room.slice(0, cut) : room).replace(/[\s,;:.\-–—(]+$/, '');
  return `${base}…`;
}

export interface ShareImage { url: string; width: number; height: number; alt?: string }

/** Absolute 1200 px wide JPEG of a photo key, for og:image and JSON-LD. */
export async function shareImage(key: string | undefined): Promise<ShareImage | undefined> {
  const p = key ? photo(key) : undefined;
  if (!p) return undefined;
  const img = await getImage({ src: p.img, width: Math.min(1200, p.img.width), format: 'jpg' });
  const width = Number(img.attributes.width ?? img.options.width);
  const height = Number(img.attributes.height ?? Math.round((width * p.img.height) / p.img.width));
  return { url: abs(img.src), width, height, alt: p.credit.alt || undefined };
}
