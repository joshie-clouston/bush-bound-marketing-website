// Writes src/data/photo-sizes.json: the width and height of every review photo, so pages can
// reserve the right space while photos load (no jumping). Run after adding or replacing photos:
//   npm run photos:sizes
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIR = 'public/images/reviews';
const OUT = 'src/data/photo-sizes.json';

/** Width and height from a WebP file's header (VP8, VP8L or VP8X). */
function webpSize(file) {
  const b = readFileSync(file).subarray(0, 40);
  const type = b.toString('ascii', 12, 16);
  if (type === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (type === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (type === 'VP8L') {
    const v = b.readUInt32LE(21);
    return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1];
  }
  return null;
}

const sizes = {};
for (const name of readdirSync(DIR).sort()) {
  if (!name.endsWith('.webp')) continue;
  const size = webpSize(join(DIR, name));
  if (size) sizes[`/images/reviews/${name}`] = size;
}
const lines = Object.entries(sizes).map(([k, v]) => `  ${JSON.stringify(k)}: [${v[0]}, ${v[1]}]`);
writeFileSync(OUT, `{\n${lines.join(',\n')}\n}\n`);
console.log(`Wrote ${Object.keys(sizes).length} photo sizes to ${OUT}`);
