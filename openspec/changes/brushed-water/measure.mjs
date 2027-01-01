/*
 * Measures a PNG screenshot for the checks in design.md. Node only, no packages.
 * Take screenshots at a pixel density of 1, with the text, the navigation bar and
 * the animals hidden (see "Screenshots" in design.md).
 *
 *   node measure.mjs seam     <png> <y of the waterline>
 *   node measure.mjs contrast <png> <x> <y> <width> <height> <#text color>...
 *   node measure.mjs stroke   <png> <x> <y> <length>      a line, from a point on it
 *   node measure.mjs ends     <png> <x> <y> <length>      a line that lifts once, from a point on it
 *   node measure.mjs grain    <png> <x> <y>               a plain area of 32 x 32
 *   node measure.mjs same     <png> <png> [<x> <y> <width> <height>]
 */
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

function read(file) {
  const bytes = readFileSync(file);
  const parts = [];
  let width, height, depth, type, interlace;
  for (let at = 8; at < bytes.length;) {
    const length = bytes.readUInt32BE(at);
    const name = bytes.toString('latin1', at + 4, at + 8);
    const body = bytes.subarray(at + 8, at + 8 + length);
    if (name === 'IHDR') {
      [width, height] = [body.readUInt32BE(0), body.readUInt32BE(4)];
      [depth, type, interlace] = [body[8], body[9], body[12]];
    }
    if (name === 'IDAT') parts.push(body);
    at += length + 12;
  }
  if (depth !== 8 || interlace || ![2, 6].includes(type)) throw new Error(`${file}: use an 8-bit RGB or RGBA PNG`);
  const size = type === 6 ? 4 : 3;
  const row = width * size;
  const raw = inflateSync(Buffer.concat(parts));
  const data = Buffer.alloc(row * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (row + 1)];
    for (let i = 0; i < row; i++) {
      const a = i >= size ? data[y * row + i - size] : 0;
      const b = y ? data[(y - 1) * row + i] : 0;
      const c = y && i >= size ? data[(y - 1) * row + i - size] : 0;
      const [pa, pb, pc] = [Math.abs(b - c), Math.abs(a - c), Math.abs(a + b - 2 * c)];
      const paeth = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      data[y * row + i] = raw[y * (row + 1) + 1 + i] + [0, a, b, (a + b) >> 1, paeth][filter];
    }
  }
  const pixel = (x, y) => [0, 1, 2].map((i) => data[y * row + x * size + i]);
  const light = (x, y) => {
    const at = y * row + x * size;
    return 0.2126 * data[at] + 0.7152 * data[at + 1] + 0.0722 * data[at + 2];
  };
  return { width, height, pixel, light };
}

const linear = (value) => (value / 255 <= 0.04045 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4);
const luminance = ([r, g, b]) => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
const at = (list, share) => [...list].sort((a, b) => a - b)[Math.floor(share * (list.length - 1))];
const mean = (list) => list.reduce((sum, value) => sum + value, 0) / list.length;
const round = (value) => Math.round(value * 100) / 100;
const range = (from, to) => Array.from({ length: to - from }, (_, i) => from + i);

const commands = {
  /** The step of brightness (0 to 255) across the waterline, and the brightest pixel in the 112px below it. */
  seam(file, line) {
    const { width, light } = read(file);
    const y = Number(line);
    const steps = range(0, width).map((x) => (
      Math.abs(light(x, y) + light(x, y + 1) - light(x, y - 1) - light(x, y - 2)) / 2
    ));
    let brightest = 0;
    for (const row of range(y, y + 112)) for (const x of range(0, width)) brightest = Math.max(brightest, light(x, row));
    return { step: round(mean(steps)), worstColumns: round(at(steps, 0.99)), brightest: round(brightest) };
  },

  /** The lowest WCAG contrast of each text color over any pixel of an area. */
  contrast(file, x, y, width, height, ...colors) {
    const { pixel } = read(file);
    const [left, top, wide, high] = [x, y, width, height].map(Number);
    const grounds = range(top, top + high).flatMap((row) => range(left, left + wide).map((column) => luminance(pixel(column, row))));
    let [low, top_] = [Infinity, 0];
    for (const ground of grounds) [low, top_] = [Math.min(low, ground), Math.max(top_, ground)];
    return Object.fromEntries(colors.map((color) => {
      const text = luminance([1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)));
      const ratio = (ground) => (Math.max(text, ground) + 0.05) / (Math.min(text, ground) + 0.05);
      return [color, round(Math.min(ratio(low), ratio(top_)))];
    }));
  },

  /** The width of a line along its way, and how far it leaves a smooth curve, in pixels. */
  stroke(file, x, y, length) {
    const { height, light } = read(file);
    let middle = Number(y);
    const found = range(Number(x), Number(x) + Number(length)).map((column) => {
      const near = range(-2, 3).map((step) => middle + step).filter((row) => row > 8 && row < height - 8);
      middle = near.reduce((best, row) => (light(column, row) < light(column, best) ? row : best));
      const above = mean([-7, -6, -5].map((step) => light(column, middle + step)));
      const below = mean([5, 6, 7].map((step) => light(column, middle + step)));
      const darker = range(-4, 5).map((step) => Math.max(0, (step < 0 ? above : below) - light(column, middle + step)));
      const area = darker.reduce((sum, value) => sum + value, 0);
      const centre = middle + darker.reduce((sum, value, i) => sum + value * (i - 4), 0) / (area || 1);
      return { centre, width: area / Math.max((above + below) / 2 - light(column, middle), 1) };
    });
    const away = range(30, found.length - 30).map((i) => {
      const part = found.slice(i - 30, i + 31).map(({ centre }) => centre);
      return found[i].centre - mean(part);
    });
    const widths = found.map(({ width }) => width);
    return {
      width: [0.05, 0.5, 0.95].map((share) => round(at(widths, share))),
      wobble: round(Math.sqrt(mean(away.map((value) => value * value)))),
    };
  },

  /** The paint at the thinnest place of a line, as a share of its usual paint: near 0 where a stroke ends. */
  ends(file, x, y, length) {
    const { light } = read(file);
    let [middle, slope] = [Number(y), 0];
    const paint = range(Number(x), Number(x) + Number(length)).map((column) => {
      middle += slope;
      const row = Math.round(middle);
      const above = mean([-9, -8, -7].map((step) => light(column, row + step)));
      const below = mean([7, 8, 9].map((step) => light(column, row + step)));
      const darker = range(-5, 6).map((step) => (above * (6 - step) + below * (6 + step)) / 12 - light(column, row + step));
      const area = darker.reduce((sum, value) => sum + value, 0);
      // Where there is not much of the line, go on in the same direction.
      const rest = darker.map((value) => Math.max(0, value - 6));
      const sure = rest.reduce((sum, value) => sum + value, 0);
      if (sure > 30) {
        const off = row - middle + rest.reduce((sum, value, i) => sum + value * (i - 5), 0) / sure;
        slope += 0.01 * off;
        middle += 0.3 * off;
      }
      return area;
    });
    const smooth = range(4, paint.length - 4).map((i) => mean(paint.slice(i - 4, i + 5)));
    const thinnest = smooth.indexOf(Math.min(...smooth));
    return { thinnest: round(smooth[thinnest] / at(smooth, 0.5)), x: Number(x) + 4 + thinnest };
  },

  /** The standard deviation of the brightness in a plain area. */
  grain(file, x, y) {
    const { light } = read(file);
    const values = range(0, 32).flatMap((j) => {
      const row = range(0, 32).map((i) => light(Number(x) + i, Number(y) + j));
      // Without the color gradient, which goes down the page.
      return row.map((value) => value - mean(row));
    });
    return { grain: round(Math.sqrt(mean(values.map((value) => value * value)))) };
  },

  /** The mean and the largest difference between two pictures. */
  same(one, two, x = 0, y = 0, width, height) {
    const [a, b] = [read(one), read(two)];
    const [left, top] = [Number(x), Number(y)];
    const differences = range(top, top + Number(height ?? a.height - top)).flatMap((row) => (
      range(left, left + Number(width ?? a.width - left)).map((column) => Math.abs(a.light(column, row) - b.light(column, row)))
    ));
    return { mean: round(mean(differences)), most: round(at(differences, 1)), p99: round(at(differences, 0.99)) };
  },
};

const [command, ...rest] = process.argv.slice(2);
if (!commands[command]) throw new Error(`Use one of: ${Object.keys(commands).join(', ')}`);
console.log(JSON.stringify(commands[command](...rest)));
