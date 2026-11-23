# Sri Lanka in Detail: logo pack

The logo is a magnifying-glass lens with the Sri Lanka silhouette inside, followed by the wordmark "Sri Lanka *in Detail*".
`logo-mark.svg` is the master mark. Every other file is generated from it, so do not edit its geometry.

## Which file to use

| Use | File |
| --- | --- |
| Website header, light pages | `logo-horizontal.svg` |
| Website or slides on a dark background | `logo-horizontal-dark.svg` or `png/logo-horizontal-dark-1200.png` |
| Documents, Word, email signatures, anything that needs a bitmap | `png/logo-horizontal-1200.png` (transparent) or `png/logo-horizontal-on-paper-1200.png` |
| Square or centred layouts (title pages, posters, merch) | `logo-stacked.svg` or `png/logo-stacked-800.png` |
| Social media profile picture (works when cropped to a circle) | `png/profile-picture-800.png` |
| Small spaces, favicons, watermarks | `logo-mark.svg` or `png/logo-mark-512.png` |
| Mark on photos or coloured backgrounds | `logo-mark-white.svg` |
| Site app icons (already in `public/`) | `icon-192.png`, `icon-512.png`, `icon-maskable.png`, `apple-touch-icon.png` |

Prefer the SVG files wherever they are accepted: they scale to any size and need no font installed, because the wordmark is converted to outlines.

## Colours

| Name | Hex | Use |
| --- | --- | --- |
| Laterite | `#9e4326` | Mark on light backgrounds |
| Laterite light | `#e0805c` | Mark on dark backgrounds |
| Ink | `#1d1814` | Wordmark on light backgrounds |
| Paper | `#f3ecdf` | Light background |
| Night | `#15120f` | Dark background |
| Light text | `#efe6d6` | Wordmark on dark backgrounds |

## Typeface

The wordmark is set in **Newsreader** (Production Type), "Sri Lanka" in Regular and "in Detail" in Italic, weight 400, optical size 36, with tracking of about -0.015em.
Newsreader is free under the SIL Open Font License 1.1 and is available from Google Fonts and the google/fonts GitHub repository. The licence allows use, embedding and redistribution, but not selling the font files on their own.

## Proportions and clear space

- In the horizontal logo the mark is 1.6 times the cap height, centred on the capitals, with a gap of 0.35 times the mark height between mark and text.
- In the stacked logo the mark is 2.4 times the cap height, centred above the wordmark.
- Clear space: keep empty space around the logo of at least half the mark height on every side. Nothing else (text, edges, other logos) should come inside it.
- Minimum size: the horizontal logo should be at least 120 px (30 mm) wide; below that, use the mark alone, which holds up down to 16 px.

## Do not

- Stretch, rotate or redraw the mark or the wordmark.
- Change the colours outside the pairs above, or put the laterite mark on a dark background.
- Retype the wordmark in another font.
