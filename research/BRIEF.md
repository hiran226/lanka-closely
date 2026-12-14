# Brief for content researchers: Sri Lanka in Detail

Project: `D:\lanka-closely` (Astro static site, live at https://srilankaindetail.com).
The site is a field guide to the *details* of Sri Lanka's heritage places: what to notice, what it meant, where to see it.
Read 2 existing files first to absorb tone: `src/content/entries/guardstone.md` and `src/content/entries/wewa.md`.

## Hard rules

1. **Research only through Perplexity**, in the user's Chrome via the `mcp__claude-in-chrome__*` tools
   (load them with ToolSearch: `select:mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__get_page_text,mcp__claude-in-chrome__tabs_close_mcp,mcp__claude-in-chrome__computer`).
   Do NOT use WebSearch/WebFetch for facts. Method that works:
   - `navigate` with `newTab: true` to `https://www.perplexity.ai/search?q=<url-encoded question>`
   - `computer` action `wait` ~15 s (twice if needed), then `get_page_text` (max_chars ~8000).
   - Close your tab with `tabs_close_mcp` when done with it. Never type into an existing Perplexity box (it freezes); always open a fresh `search?q=` URL.
   - Ask focused questions that cover several places at once (e.g. "For each of X, Y, Z in Sri Lanka give: date/period, who built it, 3 distinctive physical details a visitor can see, dress/etiquette rules, and cite sources"). Ask for sources.
   - If Perplexity fails to load or asks for login/captcha, stop and report it. Do not switch to your own web research.
2. **Accuracy over coverage.** Only write facts Perplexity supported with a source. When sources disagree on a date, give the range or say "traditionally dated to". Use "tradition says" for legends. No invented measurements, no prices, no opening hours, no ticket rules (they change).
3. **Style:** British English. Warm, plain, precise. Short paragraphs. **No em dashes or en dashes used as punctuation, and no " - " between clauses**; use commas, colons, full stops or brackets instead. (Hyphens inside words like "rock-cut" are fine.) Avoid hype words (stunning, breathtaking, hidden gem, must-see).
4. **Native names:** Sinhala script for Sinhala places, Tamil script for Tamil places (Northern/Eastern Hindu sites). Confirm spelling via Perplexity.
5. Save your raw research notes (question, key answer points, source URLs) to `research/<your-tag>.md`.
6. Do **not** run `npm run build`, git, or edit files other than your own (listed in your task). Other agents work in parallel.

## Place file format: `src/content/places/<slug>.md`

```markdown
---
name: "Dambulla"
nativeName: "දඹුල්ල"
region: "Central"            # one of: Northern, North Central, North Western, Eastern, Central, Uva, Sabaragamuwa, Southern, Western
lat: 7.8567                  # 4 decimals, the monument itself (confirm)
lon: 80.6492
kind: "Cave temple"          # 1 to 4 words
period: "1st century BCE to the 18th century"
unesco: true                 # only if inscribed as/within a UNESCO World Heritage Site
blurb: "One sentence, max 30 words, saying why the place matters and what detail rewards a close look."
photo: "place-dambulla"      # photo key (see below); omit if no good licensed photo
highlights:                  # 3 to 6 items, each "Thing: why to look at it", specific and visible on site
  - "The reclining Buddha in Cave 1: about 14 metres long, carved from the living rock."
tips:                        # 2 to 4 durable practical tips: dress, shoes, timing (heat/crowds/light), respect
  - "Cover shoulders and knees, and leave shoes at the foot of the final stair."
sources:
  - label: "UNESCO: Golden Temple of Dambulla"
    url: "https://whc.unesco.org/en/list/561"
---

## The story

Two or three short paragraphs: who, when, why, what changed. Around 150 to 250 words.

## Look closely

One or two paragraphs on the details most visitors walk past, tying them where relevant to the
site's plates (e.g. "the moonstone at the foot of the stair", linking like [moonstone](/plates/moonstone/)).
```

Existing plate slugs you may link to: moonstone, guardstone, makara, stupa, vatadage, wewa, mirror-wall,
kandyan-roof, gopuram, voc-gate, line-rooms, buddha-image, bodhighara, mosque; and new ones being written now:
kataram (drip-ledge caves & Brahmi inscriptions), gedige (vaulted image houses), tampita (temples on pillars),
murals (Kandyan temple paintings), devale (shrines to gods), church (churches: colonial and later), pokuna (ponds/bathing pools),
bisokotuwa (sluice / valve pit).

## Photos (Wikimedia Commons only)

- Search: `curl -s -A "SriLankaInDetail/1.0 (educational site)" "https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=20&gsrsearch=<terms>&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=1800"`
- Accept only licences: CC BY (any version), CC BY-SA (any version), CC0, Public domain. Reject anything else, and reject
  images smaller than 1200 px wide, heavily watermarked, or that don't clearly show the named place (check title, description, categories).
- Prefer well-composed daytime photos that show the *detail*, not crowds or selfies.
- Download the 1800 px `thumburl` to your scratch, then convert with sharp (already installed in the project):
  `node -e "require('sharp')(process.argv[1]).rotate().resize({width:1800,withoutEnlargement:true}).jpeg({quality:82,mozjpeg:true}).toFile(process.argv[2])" in.jpg src/assets/photos/<key>.jpg`
  (run from `D:\lanka-closely`). The output has no EXIF.
- Key naming: places `place-<slug>`, plates `<plate-slug>` / `<plate-slug>-2`.
- Record every photo in your credits fragment `research/credits/<your-tag>.json`, an object keyed by photo key:
  `{"place-dambulla": {"file": "photos/place-dambulla.jpg", "commonsTitle": "File:....jpg", "sourceUrl": "https://commons.wikimedia.org/wiki/File:...", "author": "plain-text author name (strip HTML)", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "width": 1800, "height": <actual>, "alt": "Literal description of what is visible", "caption": "Short caption, place name"}}`

## Final report

Reply in under 120 words: files written, any place/plate you dropped and why, any fact you could not confirm. No file contents.

## Plate file format (plate agents only): `src/content/entries/<slug>.md`

Copy the exact frontmatter shape of `src/content/entries/guardstone.md` (schema in `src/content.config.ts`):
number, title, native, nativeLang (si|ta), romanised, kicker (one short line, no "learn to read"), layer
(Buddhist|Hindu|Muslim|Royal|Water|Colonial|Plantation), period, summary (1 to 2 sentences), lookFor (4 to 6 visible cues),
misreadings (2, each myth + truth, only common real misconceptions confirmed by research), places (3 to 6, placeSlug from the
FINAL PLACE LIST below, `where` = the exact monument, `note` = what to notice there, exactly one `best: true`),
respect (2 to 3), sources (3 to 6 with urls where possible). Body: `## What it meant`, `## How it changed`, `## Notice this`
(same length as guardstone/wewa). Find 1 to 2 Commons photos per plate (keys `<slug>`, `<slug>-2`).

## FINAL PLACE LIST (slugs)

Northern: jaffna, nainativu, kantarodai, thiruketheeswaram, madhu
Eastern: trincomalee, tiriyaya, dighavapi, batticaloa, lahugala, seruvila
North Central: anuradhapura, mihintale, avukana, kala-wewa, ritigala, tantirimale, medirigiriya, polonnaruwa, nillakgama
North Western: yapahuwa, panduwasnuwara, ridi-vihara, arankele, padeniya, munneswaram, talawila
Central: sigiriya, dambulla, nalanda-gedige, aluvihare, kandy, embekke, gadaladeniya, lankatilaka, degaldoruwa, hill-country, loolecondera, ampitiya
Uva: buduruvagala, maligawila, dowa, mahiyangana, kataragama
Sabaragamuwa: ratnapura, sri-pada
Southern: galle, matara, devinuwara, mulkirigala, tissamaharama
Western: colombo, beruwala, kelaniya, kotte, negombo, kochchikade, st-lucias
