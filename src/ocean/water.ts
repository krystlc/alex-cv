import { TAU, clamp, css, hex, lerp, mixVivid, smooth, type Rgb } from './ink';
import type { BandDef, SceneDef, SwirlDef } from './scenes';

export const BAND_COUNT = 6;
const STEP = 8;
const OVERSCAN = 0.06;

interface Band {
  y: number;
  slope: number;
  a1: number;
  f1: number;
  p1: number;
  a2: number;
  f2: number;
  p2: number;
  gap: number;
  left: Rgb;
  right: Rgb;
}

export interface Pointer {
  x: number;
  y: number;
  energy: number;
}

const colorCache = new Map<string, Rgb>();
export function rgb(value: string) {
  let c = colorCache.get(value);
  if (!c) colorCache.set(value, (c = hex(value)));
  return c;
}

const NO_SWIRL: SwirlDef = { x: 0.5, y: 0.5, r: 0.2, turn: 0 };

/**
 * The sea: six overlapping paper cut-outs, each a wave edge plus the ink lines
 * that follow it. Everything is a number, so two scenes can be blended.
 */
export class Water {
  w = 1;
  h = 1;
  private bands: Band[] = [];
  private swirls: SwirlDef[] = [];
  // Phases are accumulated instead of computed as time * speed; otherwise
  // blending two speeds would make the waves race during a transition.
  private drift = new Float64Array(BAND_COUNT);
  private ripple = 0;
  private pointer: Pointer = { x: 0, y: 0, energy: 0 };
  private out: [number, number] = [0, 0];

  update(from: SceneDef, to: SceneDef, t: number, dt: number, pointer: Pointer) {
    this.pointer = pointer;
    this.ripple += dt * 3;
    // The sea heaves while one scene turns into the next.
    const surge = 1 + 0.35 * Math.sin(Math.PI * t);

    this.bands = from.bands.map((a: BandDef, i) => {
      const b = to.bands[i];
      // Near water turns first and the change travels up the screen.
      const delay = 0.3 * (1 - i / (BAND_COUNT - 1));
      const k = smooth((t - delay) / 0.7);
      this.drift[i] += dt * lerp(a.speed ?? 0.3, b.speed ?? 0.3, k) * surge;
      const d = this.drift[i];
      return {
        y: lerp(a.y, b.y, k),
        slope: lerp(a.slope ?? 0, b.slope ?? 0, k),
        a1: lerp(a.wave[0], b.wave[0], k) * surge,
        f1: lerp(a.wave[1], b.wave[1], k),
        p1: lerp(a.wave[2], b.wave[2], k) + d,
        a2: lerp(a.swell[0], b.swell[0], k) * surge,
        f2: lerp(a.swell[1], b.swell[1], k),
        p2: lerp(a.swell[2], b.swell[2], k) - d * 0.7,
        gap: lerp(a.gap ?? 0.032, b.gap ?? 0.032, k),
        left: mixVivid(rgb(a.colors[0]), rgb(b.colors[0]), k),
        right: mixVivid(rgb(a.colors[1]), rgb(b.colors[1]), k),
      };
    });

    const count = Math.max(from.swirls?.length ?? 0, to.swirls?.length ?? 0);
    this.swirls = Array.from({ length: count }, (_, i) => {
      const a = from.swirls?.[i] ?? { ...(to.swirls?.[i] ?? NO_SWIRL), turn: 0 };
      const b = to.swirls?.[i] ?? { ...a, turn: 0 };
      const k = smooth(t);
      return {
        x: lerp(a.x, b.x, k),
        y: lerp(a.y, b.y, k),
        r: lerp(a.r, b.r, k),
        turn: lerp(a.turn, b.turn, k),
      };
    });
  }

  /** Wave displacement of a band's edge, without its resting height. */
  private deviation(i: number, x: number) {
    const b = this.bands[i];
    if (!b) return 0;
    const u = (x - 0.5) * clamp(this.w / this.h / 1.6, 0.42, 1.4);
    return (
      b.slope * u +
      b.a1 * Math.sin(TAU * b.f1 * u + b.p1) +
      b.a2 * Math.sin(TAU * b.f2 * u + b.p2)
    );
  }

  /** Height (px) of the flow line lying `depth` screen-heights under an edge. */
  flowY(i: number, depth: number, x: number) {
    if (i >= BAND_COUNT) return this.h * 1.02;
    const own = this.deviation(i, x);
    let dev = own;
    if (i + 1 < BAND_COUNT) {
      const reach = Math.max(0.25, this.bands[i + 1].y - this.bands[i].y);
      dev += 0.6 * clamp(depth / reach) * (this.deviation(i + 1, x) - own);
    }
    return (this.bands[i].y + dev + depth) * this.h;
  }

  /** Resting height of the farthest water, as a fraction of the screen. */
  get horizon() {
    return this.bands[0].y;
  }

  /** Once the horizon has left the screen, its crests are kept out as well. */
  private edgeDepth(i: number) {
    return i === 0 ? -0.12 * smooth((0.1 - this.bands[0].y) / 0.2) : 0;
  }

  /** Point and heading for something riding a flow line. */
  ride(i: number, depth: number, x: number) {
    const y = this.flowY(i, depth, x);
    const y2 = this.flowY(i, depth, x + 0.02);
    const [px, py] = this.warp(x * this.w, y);
    return { x: px, y: py, angle: Math.atan2(y2 - y, 0.02 * this.w) };
  }

  /** Bends space around whirlpools and the pointer. Reuses its return value. */
  private warp(x: number, y: number) {
    const size = Math.min(this.w, this.h);
    for (const s of this.swirls) {
      const dx = x - s.x * this.w;
      const dy = y - s.y * this.h;
      const q = (dx * dx + dy * dy) / (s.r * size) ** 2;
      if (q > 9) continue;
      const a = s.turn * Math.exp(-q * 1.4);
      const c = Math.cos(a);
      const n = Math.sin(a);
      x = s.x * this.w + dx * c - dy * n;
      y = s.y * this.h + dx * n + dy * c;
    }
    const p = this.pointer;
    if (p.energy > 0.01) {
      const dx = x - p.x;
      const dy = y - p.y;
      const r = Math.sqrt(dx * dx + dy * dy) / (size * 0.17);
      if (r < 2.6) {
        y += Math.sin(r * 5 - this.ripple) * Math.exp(-r * r) * p.energy * size * 0.018;
      }
    }
    this.out[0] = x;
    this.out[1] = y;
    return this.out;
  }

  private trace(i: number, depth: number, wobble: number, seed: number) {
    const n = Math.ceil((this.w * (1 + OVERSCAN * 2)) / STEP) + 1;
    const pts = new Float32Array(n * 2);
    for (let c = 0; c < n; c += 1) {
      const x = -OVERSCAN + (c * STEP) / this.w;
      const u = x * this.w * 0.01;
      const hand =
        (Math.sin(u * 1.9 + seed * 2.4) + Math.sin(u * 0.83 + seed * 5.1)) * wobble;
      const [px, py] = this.warp(x * this.w, this.flowY(i, depth, x) + hand);
      pts[c * 2] = px;
      pts[c * 2 + 1] = py;
    }
    return pts;
  }

  /** Adds a brush line whose thickness swells and thins like a dip pen. */
  private brush(ctx: CanvasRenderingContext2D, p: Float32Array, width: number, seed: number) {
    const n = p.length / 2;
    const back: number[] = [];
    for (let c = 0; c < n; c += 1) {
      const a = Math.max(0, c - 1) * 2;
      const b = Math.min(n - 1, c + 1) * 2;
      const dx = p[b] - p[a];
      const dy = p[b + 1] - p[a + 1];
      const len = Math.hypot(dx, dy) || 1;
      const press = 0.72 + 0.34 * Math.sin(c * 0.11 + seed * 3.7) * Math.sin(c * 0.037 + seed);
      const nx = ((-dy / len) * width * press) / 2;
      const ny = ((dx / len) * width * press) / 2;
      const x = p[c * 2];
      const y = p[c * 2 + 1];
      if (c) ctx.lineTo(x + nx, y + ny);
      else ctx.moveTo(x + nx, y + ny);
      back.push(x - nx, y - ny);
    }
    for (let c = back.length - 2; c >= 0; c -= 2) ctx.lineTo(back[c], back[c + 1]);
    ctx.closePath();
  }

  paintFill(ctx: CanvasRenderingContext2D, i: number) {
    const b = this.bands[i];
    const { w, h } = this;
    const gradient = ctx.createLinearGradient(0, b.y * h, w, (b.y + 0.3) * h);
    gradient.addColorStop(0, css(b.left));
    gradient.addColorStop(1, css(b.right));

    const edge = this.trace(i, this.edgeDepth(i), 0, i);
    const line = new Path2D();
    for (let c = 0; c < edge.length; c += 2) line.lineTo(edge[c], edge[c + 1]);
    // Soft shadow on the layer behind, as if this one were laid on top.
    ctx.strokeStyle = 'rgba(20,10,40,0.022)';
    if (i > 0) for (const width of [0.085, 0.07, 0.055, 0.04, 0.026, 0.013]) {
      ctx.lineWidth = width * h;
      ctx.stroke(line);
    }
    line.lineTo(w * 1.1, h * 1.2);
    line.lineTo(-w * 0.1, h * 1.2);
    line.closePath();
    ctx.fillStyle = gradient;
    ctx.fill(line);
  }

  paintLines(ctx: CanvasRenderingContext2D, i: number, ink: string | CanvasGradient, width: number) {
    const b = this.bands[i];
    ctx.beginPath();
    this.brush(ctx, this.trace(i, this.edgeDepth(i), 0, i), width * 1.45, i);

    // Stop once a line is hidden everywhere by the band in front.
    const samples = [-0.05, 0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 1.05];
    for (let k = 1; k < 60; k += 1) {
      const depth = k * b.gap;
      const visible = samples.some((x) => {
        const y = this.flowY(i, depth, x);
        return y < this.h * 1.1 && y < this.flowY(i + 1, 0, x) + this.h * 0.06;
      });
      if (!visible) break;
      this.brush(ctx, this.trace(i, depth, b.gap * this.h * 0.075, i * 31 + k), width, i * 17 + k);
    }
    ctx.fillStyle = ink;
    ctx.fill();
  }
}
