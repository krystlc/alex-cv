import { drawCreature, type CreaturePose } from './creatures';
import { TAU, clamp, hash, lerp, mixRgb, smooth } from './ink';
import { props, type PropKind } from './props';
import { paintSky } from './sky';
import { scenes, type BoatDef, type CreatureDef, type PropDef, type SceneDef, type SceneId } from './scenes';
import { BAND_COUNT, Water, rgb, type Pointer } from './water';

interface Swimmer extends CreaturePose {
  band: number;
}

/** Off-screen room, wide enough to hide the largest creature on a phone. */
const MARGIN = 0.35;
/** Wraps a drifting x so swimmers leave one side and return on the other. */
const wrap = (x: number) => {
  const span = 1 + MARGIN * 2;
  return ((((x + MARGIN) % span) + span) % span) - MARGIN;
};

interface Slot {
  band: number;
  x: number;
  facing?: 1 | -1;
}

interface Match<T> {
  a: T;
  b: T;
  /** Blend from a to b. */
  k: number;
  x: number;
  facing: 1 | -1;
}

/**
 * Matches a slot across two scenes. Same band and heading: one creature that
 * morphs. Otherwise the first leaves by the side it faces while the second
 * comes in from behind, both at full size.
 */
function match<T extends Slot>(
  a: T | undefined, b: T | undefined, t: number, drift: number, canMorph = true,
) {
  const result: Match<T>[] = [];
  if (canMorph && a && b && a.band === b.band && (a.facing ?? 1) === (b.facing ?? 1)) {
    const k = smooth(t);
    result.push({ a, b, k, x: wrap(lerp(a.x, b.x, k) + drift), facing: a.facing ?? 1 });
    return result;
  }
  const side = (facing: 1 | -1) => (facing > 0 ? 1 + MARGIN : -MARGIN);
  if (a && t < 0.65) {
    const facing = a.facing ?? 1;
    result.push({ a, b: a, k: 0, facing, x: lerp(wrap(a.x + drift), side(facing), smooth(t / 0.65)) });
  }
  if (b && t > 0.35) {
    const facing = b.facing ?? 1;
    const behind = side(facing > 0 ? -1 : 1);
    result.push({ a: b, b, k: 1, facing, x: lerp(behind, wrap(b.x + drift), smooth((t - 0.35) / 0.65)) });
  }
  return result;
}

/** A stretch of water with text on it, in screen pixels. */
export interface Calm {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export function startOcean(
  canvas: HTMLCanvasElement,
  order: SceneId[],
  /** Scene index with fraction: 1.5 is halfway from scene 1 to scene 2. */
  getPosition: () => number,
  getCalm: () => Calm | undefined,
) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return () => {};

  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const water = new Water();
  const pointer: Pointer = { x: 0, y: 0, energy: 0 };
  const drift: number[] = [];
  let push = 0;
  let unit = 1;
  let lineWidth = 1;
  let time = 0;
  let last = performance.now();
  let position = getPosition();
  let frame = 0;

  const resize = () => {
    const { innerWidth: w } = window;
    const h = canvas.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, w * h > 2.2e6 ? 1.5 : 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    water.w = w;
    water.h = h;
    unit = Math.min(h, w * 0.6 + 190);
    lineWidth = clamp(unit / 400, 1.1, 2.7);
  };

  const travel = (slot: number, speed: number, dt: number) =>
    (drift[slot] = (drift[slot] ?? 0) + speed * dt);

  function creatures(
    listA: CreatureDef[], listB: CreatureDef[], t: number, dt: number,
    base: number, speed: number, ink: string,
  ) {
    const result: Swimmer[] = [];
    for (let i = 0; i < Math.max(listA.length, listB.length); i += 1) {
      const heading = lerp((listA[i] ?? listB[i]).facing ?? 1, (listB[i] ?? listA[i]).facing ?? 1, t);
      const offset = travel(base + i, heading * speed, dt);
      for (const { a, b, k, x, facing } of match(listA[i], listB[i], t, offset)) {
        const spot = water.ride(a.band, lerp(a.depth, b.depth, k), x);
        const size = lerp(a.size, b.size, k) * unit;
        result.push({
          band: a.band,
          from: a.kind,
          to: b.kind,
          morph: k,
          x: spot.x,
          y: spot.y + Math.sin(time * 0.6 + i * 2) * unit * 0.006,
          angle: spot.angle * 0.8 + lerp(a.angle ?? 0, b.angle ?? 0, k) * facing,
          size,
          facing,
          color: mixRgb(rgb(a.color), rgb(b.color), k),
          alpha: lerp(a.alpha ?? 1, b.alpha ?? 1, k),
          ink,
          lineWidth: lineWidth * 0.95,
          stroke: time * (1.6 + 0.35 / (size / unit + 0.1)) + i * 1.7,
        });
      }
    }
    return result;
  }

  function stamp(
    kind: PropKind, x: number, y: number, angle: number, size: number, flip: number,
    ink: string, seed: number, color?: string,
  ) {
    ctx!.save();
    ctx!.translate(x, y);
    ctx!.rotate(angle);
    ctx!.scale(size * flip, size);
    ctx!.strokeStyle = ink;
    ctx!.lineWidth = (lineWidth * 0.95) / size;
    ctx!.lineJoin = 'round';
    ctx!.lineCap = 'round';
    props[kind](ctx!, { time, seed, color, lineWidth });
    ctx!.restore();
  }

  function paintProps(list: PropDef[], band: number, presence: number, ink: string) {
    if (presence <= 0) return;
    list.forEach((p, i) => {
      if (p.band !== band) return;
      // Neighbours rise one after another rather than as a block.
      const own = smooth(presence * 1.4 - hash(i + 3) * 0.4);
      if (own <= 0) return;
      const spot = water.ride(p.band + 1, 0, p.x);
      const size = p.size * unit;
      const bob = Math.sin(time * 0.7 + i * 1.9) * 0.012 * size;
      const y = spot.y - (p.lift ?? 0) * water.h + bob + (1 - own) * (size * 1.25 + (p.lift ?? 0) * water.h);
      const tilt = p.kind === 'dandelion' || p.kind === 'anemone' ? 0.2 : 0.45;
      stamp(p.kind, spot.x, y, spot.angle * tilt, size, p.flip ? -1 : 1, ink, i + 1, p.color);
    });
  }

  function paintJellies(scene: SceneDef, band: number, presence: number, ink: string) {
    const { jellies } = scene;
    if (!jellies || presence <= 0) return;
    const sink = (1 - smooth(presence)) * water.h * 0.5;
    ctx!.strokeStyle = 'rgba(235,255,250,0.75)';
    ctx!.lineWidth = lineWidth * 0.8;
    jellies.forEach((j, i) => {
      if (j.band !== band) return;
      const size = j.size * unit;
      // Each beat of the bell lifts it a little before it settles again.
      const x = (j.x + Math.sin(time * 0.16 + i * 2.1) * 0.025) * water.w;
      const y = j.y * water.h + sink + Math.sin(time * 0.33 + i * 1.8) * unit * 0.02 - Math.sin(time * 1.5 + (i + 1) * 1.7) * size * 0.035;
      stamp('jellyfish', x, y, 0, size, 1, ink, i + 1, j.color);
      for (let b = 0; b < 3; b += 1) {
        const rise = (time * 0.07 + hash(i * 5 + b)) % 1;
        const bx = x + (hash(i * 9 + b) - 0.5) * size * 1.8 + Math.sin(time * 1.3 + b * 2 + i) * unit * 0.006;
        const by = lerp(water.h, water.flowY(band, 0.025, bx / water.w), rise) + sink;
        ctx!.beginPath();
        ctx!.arc(bx, by, unit * (0.004 + 0.006 * hash(i + b * 3)) * Math.min(1, (1 - rise) * 8), 0, TAU);
        ctx!.stroke();
      }
    });
  }

  function paintBoats(from: SceneDef, to: SceneDef, band: number, t: number, ink: string) {
    for (let i = 0; i < Math.max(from.boats.length, to.boats.length); i += 1) {
      const [first, second] = [from.boats[i], to.boats[i]];
      const moored = (first ?? second).moored;
      const offset = moored ? Math.sin(time * 0.12) * 0.03 : drift[200 + i] ?? 0;
      const alike = first === second || (!first?.moored && !second?.moored);
      for (const { a, b, k, x, facing } of match<BoatDef>(first, second, t, offset, alike)) {
        if (a.band !== band) continue;
        const spot = water.ride(band, lerp(a.depth, b.depth, k), x);
        const rock = Math.sin(time * 1.1 + i * 2.2) * 0.06;
        stamp(a.kind ?? 'boat', spot.x, spot.y, spot.angle + rock, lerp(a.size, b.size, k) * unit, facing, ink, i);
      }
    }
  }

  /** Ink for the water lines, which fade where text lies over them. */
  function flowInk(color: string) {
    const full = `rgba(${color},0.78)`;
    const calm = getCalm();
    if (!calm) return full;
    const { w, h } = water;
    const seen = Math.min(h, calm.bottom) - Math.max(0, calm.top);
    if (seen <= 0) return full;
    const faint = (k: number) => `rgba(${color},${lerp(0.78, 0.2, k)})`;
    const fade = h * 0.14;

    // Text beside open water: the lines come back sideways.
    if (calm.right < w * 0.75) {
      const k = smooth(seen / Math.min(h, calm.bottom - calm.top));
      const ink = ctx!.createLinearGradient(calm.right - fade * 0.3, 0, calm.right + fade * 1.5, 0);
      ink.addColorStop(0, faint(k));
      ink.addColorStop(1, full);
      return ink;
    }
    const start = calm.top - fade;
    const length = calm.bottom + fade - start;
    const ink = ctx!.createLinearGradient(0, start, 0, start + length);
    ink.addColorStop(0, full);
    ink.addColorStop(fade / length, faint(1));
    ink.addColorStop(1 - fade / length, faint(1));
    ink.addColorStop(1, full);
    return ink;
  }

  function render(now: number) {
    frame = requestAnimationFrame(render);
    const elapsed = Math.min(0.05, (now - last) / 1000);
    last = now;
    const dt = still.matches ? 0 : elapsed;
    time += dt;

    const target = getPosition();
    position = still.matches ? target : position + (target - position) * (1 - Math.exp(-elapsed * 5));
    if (Math.abs(target - position) < 0.0005) position = target;
    push *= Math.exp(-elapsed * 1.6);
    pointer.energy += (push - pointer.energy) * (1 - Math.exp(-elapsed * 5));

    const index = clamp(Math.floor(position), 0, order.length - 1);
    const from = scenes[order[index]];
    const to = scenes[order[Math.min(index + 1, order.length - 1)]];
    const t = clamp(position - index);

    water.update(from, to, t, dt, pointer);
    const inkRgb = mixRgb(rgb(from.ink), rgb(to.ink), t);
    const solid = `rgb(${inkRgb.map(Math.round).join(',')})`;
    const flow = flowInk(inkRgb.map(Math.round).join(','));

    const below = creatures(from.shadows, to.shadows, t, dt, 0, 0.011, solid);
    const above = creatures(from.fish, to.fish, t, dt, 100, 0.017, solid);
    for (let i = 0; i < 4; i += 1) {
      const a = from.boats[i] ?? to.boats[i];
      const b = to.boats[i] ?? a;
      if (a) travel(200 + i, lerp(a.facing ?? 1, b.facing ?? 1, t) * 0.005, dt);
    }

    const paintAllProps = (band: number) => {
      paintProps(from.props, band, from === to ? 1 : 1 - t / 0.55, solid);
      if (from !== to) paintProps(to.props, band, (t - 0.45) / 0.55, solid);
    };

    const open = from.sky ? from : to; // the scene with a view of the sky, if any
    if (open.sky) {
      const shift = (water.horizon - open.bands[0].y) * water.h;
      paintSky(ctx!, open.sky, { w: water.w, h: water.h, unit, lineWidth, time, shift, ink: solid });
    }
    paintAllProps(-1);

    for (let band = 0; band < BAND_COUNT; band += 1) {
      water.paintFill(ctx!, band);
      for (const c of below) if (c.band === band) drawCreature(ctx!, c);
      paintJellies(from, band, from === to ? 1 : 1 - t / 0.6, solid);
      if (from !== to) paintJellies(to, band, (t - 0.4) / 0.6, solid);
      water.paintLines(ctx!, band, flow, lineWidth);
      paintAllProps(band);
      for (const c of above) if (c.band === band) drawCreature(ctx!, c);
      paintBoats(from, to, band, t, solid);
    }
  }

  const onPointer = (event: PointerEvent) => {
    const moved = Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y);
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    if (!still.matches) push = Math.min(1, push + moved * 0.004);
  };

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', onPointer, { passive: true });
  frame = requestAnimationFrame(render);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', onPointer);
  };
}
