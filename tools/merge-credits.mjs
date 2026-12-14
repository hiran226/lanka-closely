// Merge research/credits/*.json fragments into src/data/credits.json (existing keys are kept unless overwritten).
import fs from 'node:fs';
const target = 'src/data/credits.json';
const credits = JSON.parse(fs.readFileSync(target, 'utf8'));
for (const f of fs.readdirSync('research/credits').filter((f) => f.endsWith('.json'))) {
  const frag = JSON.parse(fs.readFileSync(`research/credits/${f}`, 'utf8'));
  for (const [k, v] of Object.entries(frag)) {
    if (!fs.existsSync(`src/assets/${v.file}`)) { console.warn(`missing file for ${k} (${f})`); continue; }
    credits[k] = v;
  }
}
fs.writeFileSync(target, JSON.stringify(credits, null, 2) + '\n');
console.log(Object.keys(credits).length, 'credits');
