import { TAU, hash, lerp, shape, type Pt } from './ink';

export type PropKind =
  | 'island'
  | 'lighthouse'
  | 'town'
  | 'block'
  | 'curl'
  | 'dandelion'
  | 'anemone'
  | 'starfish'
  | 'boat'
  | 'trawler'
  | 'jellyfish'
  | 'kelp';

export interface PropStyle {
  /** Seconds, offset per prop so neighbours never move in step. */
  time: number;
  seed: number;
  color?: string;
  lineWidth: number;
}

type Draw = (ctx: CanvasRenderingContext2D, style: PropStyle) => void;

const line = (ctx: CanvasRenderingContext2D, pts: Pt[]) =>
  shape(ctx, pts, null, { closed: false });
const block = (ctx: CanvasRenderingContext2D, pts: Pt[], fill: string) =>
  shape(ctx, pts, fill, { straight: true });

function house(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  const p = (px: number, py: number): Pt => [x + px * s, y + py * s];
  block(ctx, [p(-0.5, 0), p(-0.5, -0.5), p(-0.22, -0.92), p(0.05, -0.5), p(0.05, 0.03)], '#f6e3a6');
  block(ctx, [p(0.05, 0.03), p(0.05, -0.5), p(0.62, -0.47), p(0.62, 0)], '#f3cf86');
  block(ctx, [p(-0.22, -0.95), p(0.05, -0.47), p(0.72, -0.43), p(0.5, -0.93)], '#d9593b');
  block(ctx, [p(-0.32, 0), p(-0.32, -0.3), p(-0.14, -0.3), p(-0.14, 0.01)], '#9c4a35');
  block(ctx, [p(0.24, -0.17), p(0.24, -0.33), p(0.43, -0.32), p(0.43, -0.16)], '#5d8f96');
}

const island: Draw = (ctx) => {
  shape(ctx, [[-0.5, -0.02], [-0.43, 0.13], [-0.3, 0.15], [-0.2, 0.27], [-0.05, 0.22], [0.08, 0.31], [0.22, 0.2], [0.38, 0.19], [0.46, 0.05], [0.5, -0.03]], '#c99a5e');
  line(ctx, [[-0.3, 0.07], [-0.2, 0.17], [-0.12, 0.12]]);
  line(ctx, [[0.1, 0.09], [0.14, 0.2], [0.28, 0.12]]);
  shape(ctx, [[-0.53, 0], [-0.46, -0.13], [-0.27, -0.27], [-0.02, -0.33], [0.24, -0.28], [0.43, -0.14], [0.54, 0], [0.38, 0.05], [0.2, 0.02], [0, 0.07], [-0.22, 0.02], [-0.4, 0.05]], '#8cc04a');
  line(ctx, [[-0.4, -0.05], [-0.18, -0.17], [0.04, -0.2]]);
  line(ctx, [[-0.12, -0.03], [0.12, -0.12], [0.36, -0.09]]);
  shape(ctx, [[-0.34, -0.2], [-0.37, -0.3], [-0.29, -0.38], [-0.2, -0.33], [-0.2, -0.24]], '#4f9a4c');
  house(ctx, 0.02, -0.27, 0.3);
};

const lighthouse: Draw = (ctx, { time }) => {
  shape(ctx, [[-0.42, 0.4], [-0.36, 0.1], [-0.22, -0.02], [-0.14, -0.16], [0.02, -0.21], [0.17, -0.14], [0.22, 0], [0.38, 0.12], [0.46, 0.4]], '#e9c955');
  line(ctx, [[-0.2, 0.05], [-0.1, 0.13], [-0.13, 0.28]]);
  line(ctx, [[0.12, -0.05], [0.14, 0.09], [0.25, 0.19]]);
  const half = (y: number) => lerp(0.115, 0.07, (y + 0.15) / -0.65);
  const rows = 6;
  for (let i = 0; i < rows; i += 1) {
    const y0 = lerp(-0.15, -0.8, i / rows);
    const y1 = lerp(-0.15, -0.8, (i + 1) / rows);
    block(ctx, [[-half(y0), y0], [half(y0), y0 + 0.012], [half(y1), y1 + 0.012], [-half(y1), y1]], i % 2 ? '#3a2a35' : '#cf4b38');
  }
  block(ctx, [[-0.11, -0.8], [0.11, -0.79], [0.11, -0.835], [-0.11, -0.84]], '#f3e2ae');
  const glow = 0.5 + 0.5 * Math.sin(time * 1.6);
  block(ctx, [[-0.055, -0.84], [0.055, -0.84], [0.055, -0.95], [-0.055, -0.95]], glow > 0.4 ? '#fff0a0' : '#e8c95a');
  block(ctx, [[-0.09, -0.945], [0, -1.05], [0.09, -0.945]], '#cf4b38');
};

const wallColors = ['#f0cf5b', '#e9925a', '#f3dd8f', '#de7f62', '#efb75c', '#f6e3a6'];

function building(ctx: CanvasRenderingContext2D, x: number, w: number, h: number, color: string, seed: number) {
  const lean = (hash(seed) - 0.5) * 0.02;
  block(ctx, [[x, 0.5], [x + lean, -h], [x + w + lean, -h + 0.012], [x + w, 0.5]], color);
  block(ctx, [[x - 0.012 + lean, -h + 0.02], [x + lean, -h - 0.025], [x + w + lean, -h - 0.015], [x + w + 0.012 + lean, -h + 0.03]], '#c96a49');
  const cols = Math.max(2, Math.round(w / 0.065));
  const cell = w / cols;
  for (let r = 0; r < 7; r += 1) {
    const y = -h + 0.06 + r * 0.085;
    for (let c = 0; c < cols; c += 1) {
      const wx = x + cell * (c + 0.28) + lean * 0.6;
      block(ctx, [[wx, y], [wx + cell * 0.44, y + 0.003], [wx + cell * 0.44, y + 0.046], [wx, y + 0.044]], hash(seed + r * 7 + c) > 0.72 ? '#fff2b0' : '#7d4a45');
    }
  }
}

const town: Draw = (ctx, { seed }) => {
  let x = -0.72;
  for (let i = 0; x < 0.62; i += 1) {
    const w = 0.13 + hash(i + seed * 5) * 0.1;
    building(ctx, x, w, 0.14 + hash(i + seed * 9) * 0.25, wallColors[(i + seed) % wallColors.length], i * 13 + seed);
    x += w + 0.008;
  }
};

const tower: Draw = (ctx, { color = '#e58d50', seed }) => {
  building(ctx, -0.22, 0.44, 0.52, color, seed);
};

const curl: Draw = (ctx, { color = '#dfe8c2', time, seed }) => {
  ctx.rotate(Math.sin(time * 0.9 + seed) * 0.045);
  const back: Pt[] = [[-0.8, 0.6], [-0.62, -0.05], [-0.4, -0.5], [-0.04, -0.86], [0.34, -0.9]];
  shape(ctx, [...back, [0.6, -0.68], [0.62, -0.4], [0.44, -0.22], [0.22, -0.24], [0.12, -0.06], [0.18, 0.22], [0.42, 0.6]], color);

  // Lines run from the foot of the wave up into the roll.
  const face: Pt[] = [[0.32, 0.6], [0.11, 0.22], [0.03, -0.08], [0.02, -0.34], [0.1, -0.6]];
  for (const s of [0.24, 0.48, 0.74]) {
    line(ctx, back.map(([x, y], i): Pt => [lerp(x, face[i][0], s), lerp(y, face[i][1], s)]));
  }
  const spiral: Pt[] = [];
  for (let i = 0; i <= 30; i += 1) {
    const k = i / 30;
    const angle = -2.5 + k * TAU * 1.75;
    const r = lerp(0.3, 0.025, k);
    spiral.push([0.31 + Math.cos(angle) * r, -0.55 + Math.sin(angle) * r]);
  }
  line(ctx, spiral);
};

const dandelion: Draw = (ctx, { time, seed }) => {
  const sway = Math.sin(time * 0.8 + seed * 1.3) * 0.055;
  const head: Pt = [0.3 + sway, -0.72];
  const width = ctx.lineWidth;
  ctx.lineWidth = width * 1.7;
  line(ctx, [[-0.12, 0.35], [-0.03, -0.05], [0.1 + sway * 0.4, -0.4], head]);
  ctx.lineWidth = width;

  ctx.save();
  ctx.translate(head[0], head[1]);
  ctx.rotate(0.32 + sway * 2);
  const puff: Pt[] = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * TAU;
    const r = 0.27 + hash(seed + i) * 0.035;
    return [Math.cos(a) * r, -0.15 + Math.sin(a) * r * 0.86];
  });
  shape(ctx, puff, 'rgba(150,165,235,0.62)', { stroke: false });
  for (let i = 0; i < 9; i += 1) {
    const a = lerp(-1.45, 1.45, i / 8);
    const r = 0.36 - Math.abs(a) * 0.055;
    const tip: Pt = [Math.sin(a) * r, -Math.cos(a) * r];
    ctx.strokeStyle = '#fffaf2';
    ctx.lineWidth = width * 2.3;
    line(ctx, [[0, 0], [tip[0] * 0.45, tip[1] * 0.62], tip]);
    ctx.strokeStyle = '#3a1f45';
    ctx.lineWidth = width * 0.6;
    line(ctx, [[0, 0], [tip[0] * 0.45, tip[1] * 0.62], [tip[0] * 0.92, tip[1] * 0.92]]);
  }
  ctx.restore();
};

const anemone: Draw = (ctx, { time, seed, color = '#8a4f86' }) => {
  const width = ctx.lineWidth;
  const ink = ctx.strokeStyle;
  for (let i = 0; i < 17; i += 1) {
    const k = i / 16;
    const a = lerp(-1.25, 1.25, k);
    const wave = Math.sin(time * 1.1 + i * 0.55 + seed) * 0.06;
    const r = 0.62 - Math.abs(a) * 0.12 + hash(seed + i) * 0.08;
    const root: Pt = [a * 0.1, -0.33];
    const tip: Pt = [Math.sin(a + wave) * r, -0.33 - Math.cos(a + wave) * r * 0.86];
    const mid: Pt = [lerp(root[0], tip[0], 0.55) - wave * 0.8, lerp(root[1], tip[1], 0.62)];
    ctx.strokeStyle = ink;
    ctx.lineWidth = width * 4.6;
    line(ctx, [root, mid, tip]);
    ctx.strokeStyle = i % 2 ? '#e58bb0' : '#d5699f';
    ctx.lineWidth = width * 2.9;
    line(ctx, [root, mid, tip]);
  }
  ctx.strokeStyle = ink;
  ctx.lineWidth = width;
  shape(ctx, [[-0.38, 0.5], [-0.27, 0.12], [-0.19, -0.18], [-0.2, -0.33], [0, -0.38], [0.2, -0.33], [0.19, -0.18], [0.27, 0.12], [0.38, 0.5]], color);
  for (const s of [-0.66, -0.33, 0, 0.33, 0.66]) {
    line(ctx, [[s * 0.38, 0.5], [s * 0.27, 0.12], [s * 0.18, -0.24]]);
  }
  shape(ctx, [[-0.22, -0.32], [0, -0.39], [0.22, -0.32], [0.19, -0.25], [0, -0.3], [-0.19, -0.25]], '#ecc85c');
};

const starfish: Draw = (ctx, { time, seed }) => {
  ctx.rotate(Math.sin(time * 0.35 + seed) * 0.25);
  const pts: Pt[] = [];
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * TAU - Math.PI / 2 + Math.sin(time * 0.7 + i * 2) * 0.07;
    const tip = 0.09;
    pts.push([Math.cos(a - tip) * 0.5, Math.sin(a - tip) * 0.5], [Math.cos(a + tip) * 0.5, Math.sin(a + tip) * 0.5]);
    const v = a + TAU / 10;
    pts.push([Math.cos(v) * 0.17, Math.sin(v) * 0.17]);
  }
  shape(ctx, pts, '#ee8240');
  for (let i = 0; i < 5; i += 1) {
    const a = (i / 5) * TAU - Math.PI / 2 + Math.sin(time * 0.7 + i * 2) * 0.07;
    line(ctx, [[0, 0], [Math.cos(a) * 0.2, Math.sin(a) * 0.2], [Math.cos(a) * 0.4, Math.sin(a) * 0.4]]);
    ctx.fillStyle = '#ffd27a';
    for (const [r, off] of [[0.17, 0.32], [0.26, -0.2], [0.33, 0.13]]) {
      ctx.beginPath();
      ctx.arc(Math.cos(a + off) * r, Math.sin(a + off) * r, 0.017, 0, TAU);
      ctx.fill();
    }
  }
};

const boat: Draw = (ctx) => {
  shape(ctx, [[0.3, -0.42], [0.2, -0.52], [0.06, -0.5], [-0.05, -0.6], [-0.24, -0.58], [-0.3, -0.68], [-0.12, -0.7], [0.08, -0.62], [0.24, -0.6]], 'rgba(255,250,235,0.75)', { stroke: false });
  block(ctx, [[0.02, -0.2], [0.03, -0.42], [0.14, -0.42], [0.15, -0.2]], '#d4472f');
  block(ctx, [[0.028, -0.36], [0.03, -0.43], [0.14, -0.43], [0.143, -0.36]], '#2b2430');
  block(ctx, [[-0.27, -0.06], [-0.25, -0.2], [0.25, -0.2], [0.27, -0.06]], '#fbf3dc');
  block(ctx, [[-0.12, -0.2], [-0.11, -0.3], [-0.01, -0.3], [0, -0.2]], '#fbf3dc');
  for (const x of [-0.17, -0.05, 0.07, 0.18]) {
    ctx.beginPath();
    ctx.arc(x, -0.13, 0.018, 0, TAU);
    ctx.fillStyle = '#2b2430';
    ctx.fill();
  }
  block(ctx, [[-0.45, -0.08], [0.52, -0.1], [0.4, 0.09], [-0.37, 0.09]], '#2b2430');
  block(ctx, [[-0.4, 0.035], [0.435, 0.03], [0.4, 0.1], [-0.37, 0.1]], '#d4472f');
};

/** A small red fishing boat with someone at the stern. */
const trawler: Draw = (ctx, { time }) => {
  const width = ctx.lineWidth;
  line(ctx, [[0.02, -0.32], [0.015, -0.74]]);
  line(ctx, [[0.015, -0.7], [0.45, -0.17]]);
  line(ctx, [[0.015, -0.7], [-0.42, -0.14]]);
  const flag = Math.sin(time * 4) * 0.02;
  shape(ctx, [[0.015, -0.74], [-0.07, -0.73 + flag], [-0.15, -0.71 - flag], [-0.08, -0.67 + flag], [0.015, -0.66]], '#d4472f');

  // Skipper
  shape(ctx, [[-0.32, -0.1], [-0.33, -0.22], [-0.27, -0.27], [-0.21, -0.22], [-0.21, -0.1]], '#e9b949');
  ctx.beginPath();
  ctx.arc(-0.27, -0.31, 0.042, 0, TAU);
  ctx.fillStyle = '#f3cfa6';
  ctx.fill();
  ctx.stroke();
  shape(ctx, [[-0.325, -0.325], [-0.27, -0.385], [-0.215, -0.325]], '#2f5a78');

  block(ctx, [[-0.1, -0.12], [-0.09, -0.4], [0.18, -0.4], [0.2, -0.12]], '#fbf3dc');
  block(ctx, [[-0.14, -0.39], [-0.13, -0.44], [0.22, -0.45], [0.24, -0.39]], '#b9502f');
  block(ctx, [[-0.055, -0.34], [0.03, -0.34], [0.03, -0.22], [-0.055, -0.22]], '#5d8f96');
  block(ctx, [[0.07, -0.34], [0.145, -0.34], [0.15, -0.22], [0.07, -0.22]], '#5d8f96');
  shape(ctx, [[-0.5, -0.17], [-0.2, -0.1], [0.15, -0.11], [0.56, -0.25], [0.5, -0.05], [0.4, 0.12], [-0.4, 0.12], [-0.48, 0]], '#cf4430');
  shape(ctx, [[-0.51, -0.18], [-0.2, -0.11], [0.15, -0.12], [0.57, -0.26], [0.55, -0.18], [0.16, -0.045], [-0.2, -0.035], [-0.5, -0.1]], '#fbf3dc');

  // Foam rolling back along the hull
  ctx.lineWidth = width * 0.8;
  const foam: Pt[] = [];
  for (let i = 0; i <= 14; i += 1) {
    const x = lerp(-0.72, 0.56, i / 14);
    foam.push([x, 0.075 + Math.sin(i * 1.9 + time * 2.2) * 0.022]);
  }
  shape(ctx, [...foam, [0.5, 0.16], [0, 0.19], [-0.6, 0.15]], '#eef6ee');
};

const jellyfish: Draw = (ctx, { time, seed, color = '#c9ece4' }) => {
  const beat = Math.sin(time * 1.5 + seed * 1.7);
  const wide = 0.32 + beat * 0.03;
  const tall = 0.4 - beat * 0.035;
  ctx.rotate(Math.sin(time * 0.4 + seed) * 0.14);

  const glow = ctx.createRadialGradient(0, -0.12, 0.05, 0, -0.12, 0.62);
  glow.addColorStop(0, 'rgba(225,255,245,0.42)');
  glow.addColorStop(1, 'rgba(225,255,245,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(-0.7, -0.8, 1.4, 1.4);

  const width = ctx.lineWidth;
  const trail = (x: number, length: number, i: number): Pt[] =>
    [0, 0.25, 0.5, 0.75, 1].map((k): Pt => [
      x * (1 - k * 0.25) + Math.sin(time * 1.5 + seed - k * 4 + i * 0.6) * 0.06 * k,
      k * length,
    ]);
  ctx.lineWidth = width * 0.7;
  for (let i = 0; i < 7; i += 1) line(ctx, trail(lerp(-0.86, 0.86, i / 6) * wide, 0.5 + hash(seed + i) * 0.28, i));
  // Frilly inner arms
  ctx.globalAlpha = 0.85;
  for (const [i, x] of [-0.1, 0.02, 0.12].entries()) {
    const mid = trail(x, 0.44 + i * 0.07, i + 2);
    const edge = (side: number) => mid.map(([px, py], k): Pt => [px + side * (0.045 - k * 0.009) + (k % 2) * 0.014, py]);
    shape(ctx, [...edge(-1), ...edge(1).reverse()], i === 1 ? '#e3d3f0' : '#f0e4f3');
  }
  ctx.lineWidth = width;
  const rim: Pt[] = [0.66, 0.33, 0, -0.33, -0.66].map((x, i): Pt => [x * wide, i % 2 ? 0.055 : 0.015]);
  shape(ctx, [[-wide, 0], [-wide * 0.93, -tall * 0.5], [-wide * 0.52, -tall * 0.91], [0, -tall], [wide * 0.52, -tall * 0.91], [wide * 0.93, -tall * 0.5], [wide, 0], ...rim], color);
  ctx.globalAlpha = 1;
  ctx.lineWidth = width * 0.7;
  for (const s of [-0.55, 0, 0.55]) line(ctx, [[s * wide * 0.45, -tall * 0.8], [s * wide * 0.95, -tall * 0.45], [s * wide * 1.15, -0.03]]);
};

const kelp: Draw = (ctx, { time, seed }) => {
  for (let i = 0; i < 4; i += 1) {
    const x = (i - 1.5) * 0.15;
    const height = 0.6 + hash(seed + i) * 0.45;
    const left: Pt[] = [];
    const right: Pt[] = [];
    for (let k = 0; k <= 7; k += 1) {
      const s = k / 7;
      const sway = Math.sin(s * 5 - time * 1.1 + i + seed) * 0.075 * s;
      const half = 0.042 * Math.sqrt(1 - s) + 0.004;
      left.push([x + sway - half, 0.35 - s * (height + 0.35)]);
      right.push([x + sway + half, 0.35 - s * (height + 0.35)]);
    }
    shape(ctx, [...left, ...right.reverse()], i % 2 ? '#5d8f4f' : '#3f7a5a');
  }
};

export const props: Record<PropKind, Draw> = {
  island,
  lighthouse,
  town,
  block: tower,
  curl,
  dandelion,
  anemone,
  starfish,
  boat,
  trawler,
  jellyfish,
  kelp,
};
