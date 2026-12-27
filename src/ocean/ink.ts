/** Small drawing vocabulary shared by everything that looks hand-inked. */
export type Pt = readonly [number, number];
export type Rgb = readonly [number, number, number];

export const TAU = Math.PI * 2;

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => {
  const c = clamp(t);
  return c * c * (3 - 2 * c);
};

export function hex(value: string): Rgb {
  const n = parseInt(value.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export const mixRgb = (a: Rgb, b: Rgb, t: number): Rgb => [
  lerp(a[0], b[0], t),
  lerp(a[1], b[1], t),
  lerp(a[2], b[2], t),
];
/** Like mixRgb, but keeps opposite hues from meeting in a dull grey. */
export function mixVivid(a: Rgb, b: Rgb, t: number): Rgb {
  const chroma = (c: Rgb) => Math.max(...c) - Math.min(...c);
  const mixed = mixRgb(a, b, t);
  const mean = (mixed[0] + mixed[1] + mixed[2]) / 3;
  const gain = clamp(lerp(chroma(a), chroma(b), t) / Math.max(1, chroma(mixed)), 1, 2.4);
  const push = (v: number) => clamp(mean + (v - mean) * gain, 0, 255);
  return [push(mixed[0]), push(mixed[1]), push(mixed[2])];
}
export const css = (c: Rgb, alpha = 1) =>
  `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${alpha})`;

/** Deterministic 0..1 value, for things that must look random but never flicker. */
export function hash(n: number) {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
}

/** Traces a Catmull-Rom curve through the points. */
export function curve(ctx: CanvasRenderingContext2D, pts: readonly Pt[], closed = false) {
  const n = pts.length;
  const at = (i: number) =>
    closed ? pts[(i + n) % n] : pts[Math.min(n - 1, Math.max(0, i))];
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 0; i < (closed ? n : n - 1); i += 1) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    ctx.bezierCurveTo(
      p1[0] + (p2[0] - p0[0]) / 6,
      p1[1] + (p2[1] - p0[1]) / 6,
      p2[0] - (p3[0] - p1[0]) / 6,
      p2[1] - (p3[1] - p1[1]) / 6,
      p2[0],
      p2[1],
    );
  }
  if (closed) ctx.closePath();
}

export function polygon(ctx: CanvasRenderingContext2D, pts: readonly Pt[]) {
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
}

/** Fills and inks one shape. Pass `null` for no fill. */
export function shape(
  ctx: CanvasRenderingContext2D,
  pts: readonly Pt[],
  fill: string | null,
  { straight = false, closed = true, stroke = true } = {},
) {
  ctx.beginPath();
  if (straight) polygon(ctx, pts);
  else curve(ctx, pts, closed);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) ctx.stroke();
}
