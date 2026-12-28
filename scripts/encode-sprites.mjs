/*
 * Rebuilds public/assets/*.webp from the originals in art/sprites/.
 *   pnpm sprites     (needs `cwebp`, from Google's libwebp tools)
 *
 * Every original is cropped to its artwork plus a margin of 8px. The kelp has no
 * margin on the sides where the painting itself is cut off.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** name: [x, y, width, height] of the crop, then the large and small output widths. */
const sprites = {
  'cloud-1': [[80, 114, 1085, 569], 960, 480],
  'cloud-2': [[68, 158, 1119, 489], 960, 480],
  'cloud-3': [[84, 197, 1065, 418], 960, 480],
  'cliff-cottage': [[72, 163, 903, 680], 900, 450],
  tugboat: [[84, 259, 793, 501], 790, 400],
  'jellyfish-1': [[129, 93, 606, 976], 550, 280],
  'jellyfish-2': [[112, 86, 610, 981], 550, 280],
  'kelp-left': [[0, 62, 558, 1090], 550, 280],
  'kelp-right': [[300, 62, 564, 1090], 550, 280],
};

const at = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
mkdirSync(at('public/assets'), { recursive: true });

const total = { '': 0, '-sm': 0 };
for (const [name, [crop, large, small]] of Object.entries(sprites)) {
  for (const [suffix, width] of [['', large], ['-sm', small]]) {
    const out = at(`public/assets/${name}${suffix}.webp`);
    execFileSync('cwebp', [
      '-quiet', '-q', '78', '-alpha_q', '85', '-m', '6', '-sharp_yuv', '-metadata', 'none',
      '-crop', ...crop.map(String), '-resize', String(width), '0',
      at(`art/sprites/${name}.webp`), '-o', out,
    ]);
    total[suffix] += statSync(out).size;
  }
}
console.log(`Large set ${total['']} bytes, small set ${total['-sm']} bytes`);
