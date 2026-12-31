/*
 * Rebuilds public/assets/*.webp from the originals in art/sprites/.
 *   pnpm sprites     (needs `cwebp`, from Google's libwebp tools)
 *
 * Every original is cropped to its artwork plus a margin of 8px. The originals of
 * the creatures are already cut out and cropped, with nothing around them. The kelp
 * has no margin at its foot and on the side where the painting itself is cut off.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** name: [x, y, width, height] of the crop, if any, then the large and small output widths. */
const sprites = {
  'cloud-1': [[80, 114, 1085, 569], 960, 480],
  'cloud-2': [[68, 158, 1119, 489], 960, 480],
  'cloud-3': [[84, 197, 1065, 418], 960, 480],
  'cliff-cottage': [[72, 163, 903, 680], 900, 450],
  tugboat: [[84, 259, 793, 501], 790, 400],
  fish: [null, 352, 200],
  'squid-violet': [null, 576, 288],
  'squid-coral': [null, 240, 160],
  'sea-flowers': [null, 544, 400],
  whale: [null, 960, 336],
  barracuda: [null, 800, 288],
  octopus: [null, 512, 256],
  'jellyfish-1': [null, 336, 192],
  'jellyfish-2': [null, 336, 192],
  'kelp-left': [null, 480, 208],
  'kelp-right': [null, 480, 208],
};

const at = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
mkdirSync(at('public/assets'), { recursive: true });

const total = { '': 0, '-sm': 0 };
for (const [name, [crop, large, small]] of Object.entries(sprites)) {
  for (const [suffix, width] of [['', large], ['-sm', small]]) {
    const out = at(`public/assets/${name}${suffix}.webp`);
    execFileSync('cwebp', [
      '-quiet', '-q', '78', '-alpha_q', '85', '-m', '6', '-sharp_yuv', '-metadata', 'none',
      ...(crop ? ['-crop', ...crop.map(String)] : []), '-resize', String(width), '0',
      at(`art/sprites/${name}.webp`), '-o', out,
    ]);
    total[suffix] += statSync(out).size;
  }
}
console.log(`Large set ${total['']} bytes, small set ${total['-sm']} bytes`);
