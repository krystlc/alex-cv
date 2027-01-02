/*
 * The one drawing rule for all water lines. The still version samples it here
 * to make SVG paths; the canvas runs the same formula in a vertex shader. Both
 * read their numbers from FLOW and BRUSH, so the two pictures cannot drift apart.
 *
 * Places are shares of a box: `u` runs across it, `v` down it.
 */

export interface Flow {
  /** Waves across the box, and where the first one starts, in radians. */
  cycles: number;
  phase: number;
  /** Farthest a line leaves its own level, as a share of the box's height. */
  amp: number;
  /** How much later the lower lines bend. This is what bunches lines up and spreads them out. */
  bunch: number;
  /** Seconds for a wave to move on by its own length. */
  period: number;
}

/** A flow that is drawn with a brush. */
export interface Brushed extends Flow {
  /** Largest small bend of the hand, in pixels. */
  rough: number;
  /** Height of its box at 1440 x 900, in pixels. The still version cannot know the real one. */
  tall: number;
}

export const TAU = 2 * Math.PI;

/** Constants of the formula, shared with the shader. */
export const FLOW = {
  /** The wavelength is stretched and squeezed along the line... */
  warp: 0.055, warpCycles: 0.8, warpSpeed: 0.31,
  /** ...and the height swells and settles. */
  calm: 0.7, swell: 0.3, swellCycles: 0.6, swellSpeed: 0.23,
  /** Two waves make the shape. Their weights add up to 1, so it stays within `amp`. */
  main: 0.66, detail: 0.34, detailCycles: 1.83, detailBunch: 1.6, detailSpeed: 0.37, detailPhase: 1.7,
} as const;

/**
 * How far a line has left its level, from -1 to 1. `turn` is the time in radians:
 * it changes the frequency and the height of the waves as well as moving them.
 */
export function bend({ cycles, phase, bunch }: Flow, u: number, v: number, turn = 0) {
  const x = u + FLOW.warp * Math.sin(TAU * FLOW.warpCycles * u + FLOW.warpSpeed * turn + phase);
  const angle = TAU * cycles * x + phase;
  const height = FLOW.calm + FLOW.swell * Math.sin(TAU * FLOW.swellCycles * u - FLOW.swellSpeed * turn + phase);
  return height * (
    FLOW.main * Math.sin(angle + bunch * v - turn)
    + FLOW.detail * Math.sin(FLOW.detailCycles * angle - FLOW.detailBunch * bunch * v + FLOW.detailSpeed * turn + FLOW.detailPhase)
  );
}

/** Size, waves across the box, shift for each level (or line), and speed. */
export type Ripple = readonly [size: number, cycles: number, shift: number, speed: number];

/** How a hand with a brush leaves the smooth line. Each is a sum of ripples that never meet again. */
export const BRUSH = {
  hand: [[0.5, 8.3, 61, 0.21], [0.32, 19.7, -97, -0.13], [0.18, 37.1, 143, 0]],
  press: [[0.2, 3.1, 83, -0.11], [0.14, 8.9, -47, 0]],
  load: [[0.13, 2.3, 2.1, 0.09], [0.07, 6.1, -4.4, 0]],
} as const satisfies Record<string, readonly Ripple[]>;

/** Once on its way, each line has a place where one stroke ends and the next begins: how much
    of its width is gone there, and half the length of that place. `spread` and `mix` put the
    places of lines that are near each other far apart, so that they make no pattern. */
export const LIFT = { depth: 0.94, reach: 0.022, spread: 265, mix: 12.9 } as const;

/** From where to where a stroke goes, as shares of the box. Its two ends run out over this much of it. */
export type Span = readonly [from: number, to: number];
export const TAPER = 0.07;
/** From outside the box to outside: no end is in view. */
export const WHOLE: Span = [-1, 2];

const ripple = (ripples: readonly Ripple[], u: number, shifted: number, turn: number) => ripples.reduce(
  (sum, [size, cycles, shift, speed]) => sum + size * Math.sin(TAU * cycles * u + shift * shifted + speed * turn), 0,
);

/** Small bends, from -1 to 1. Every line has its own, from its level. */
export const hand = (u: number, v: number, turn = 0) => ripple(BRUSH.hand, u, v, turn);

/** Pressure of the brush, as a factor of the width of the line. */
export const press = (u: number, v: number, turn = 0) => 1 + ripple(BRUSH.press, u, v, turn);

/** How much of the brush is on the paper: nearly nothing where a stroke ends. */
export const lift = (u: number, v: number) => {
  const spread = LIFT.spread * Math.sin(LIFT.mix * v);
  return 1 - LIFT.depth * Math.exp(-(((u - spread + Math.floor(spread)) / LIFT.reach) ** 2));
};

const smoothstep = (share: number) => {
  const t = Math.min(Math.max(share, 0), 1);
  return t * t * (3 - 2 * t);
};

/** The brush comes down where a stroke starts, and leaves the paper where it ends. */
export const taper = (u: number, [from, to]: Span) => smoothstep((u - from) / TAPER) * smoothstep((to - u) / TAPER);

/** Lines share their paint in groups of this many, so the page needs few gradients. */
export const LOADS = 3;

/** Paint in the brush, as a factor of the strength. `k` is the number of the line, modulo LOADS. */
export const load = (u: number, k: number, turn = 0) => 0.8 + ripple(BRUSH.load, u, k, turn);

const GATHERING = FLOW.main + FLOW.detail * FLOW.detailBunch;

/** Lines keep their order, and never cross, while this is below 1. At 0.5 they can come to half their distance. */
export const crowding = ({ amp, bunch }: Flow) => amp * bunch * GATHERING;

/** The `bunch` that gives a flow this crowding. */
export const bunchFor = (crowd: number, amp: number) => crowd / (amp * GATHERING);

/** Radians the waves have moved on by. Sinking stirs the water a little as well. */
export const turnAt = ({ period }: Flow, seconds: number, metres = 0) => (TAU * seconds) / period - metres * 0.05;

/** Height of the line of level `v` at `u`, as a share of the box. */
export const lineAt = (flow: Flow, u: number, v: number, turn = 0) => v + flow.amp * bend(flow, u, v, turn);

/** One line of a brush: its level, and from where to where it goes. */
export interface Stroke {
  v: number;
  span: Span;
}

/** The middle of a brush line: the line of the flow, and the small bends of the hand. */
export const brushAt = (band: Brushed, u: number, v: number, turn = 0, height = band.tall) => (
  lineAt(band, u, v, turn) + (band.rough * hand(u, v, turn)) / height
);

/** Half the width of a brush line of `width` pixels, as a share of the box. */
export const halfAt = (
  band: Brushed, width: number, u: number, { v, span }: Stroke, turn = 0, height = band.tall,
) => (0.5 * width * press(u, v, turn) * lift(u, v) * taper(u, span)) / height;

/** The drawing is this many units wide, whatever the size of its box. */
export const UNITS = 1000;

/** Its units down: half a pixel each. Finer ones only make the page larger. */
export const unitsDown = ({ tall }: Brushed) => Math.round(2 * tall);

const STEPS = 80;

/** Straight steps through the places `at` of an edge, from the first one on. */
function steps(edge: (u: number) => number, at: number[], down: number) {
  const points = at.map((u) => [Math.round(u * UNITS * 100) / 100, Math.round(edge(u) * down)]);
  // From one rounded point to the next, so errors never add up.
  const moves = points.slice(1).map(([x, y], i) => `${Math.round((x - points[i][0]) * 100) / 100} ${y - points[i][1]}`);
  return { first: points[0][1], path: `l${moves.join(' ').replaceAll(' -', '-')}` };
}

const even = Array.from({ length: STEPS + 1 }, (_, i) => i / STEPS);
/** Between the even ones: the two edges of a line never bend at the same place. */
const between = even.slice(1).map((u) => u - 0.5 / STEPS);

/** The places of `all` that a stroke goes over in its box, and its two ends. */
function along([from, to]: Span, all: number[]) {
  const [left, right] = [Math.max(from, 0), Math.min(to, 1)];
  return [left, ...all.filter((u) => u > left && u < right), right];
}

/** The middle of a line, from left to right: of an edge of a stream, or of a stroke. */
export function linePath(band: Brushed, v: number, span = WHOLE) {
  const at = along(span, even);
  const { first, path } = steps((u) => brushAt(band, u, v), at, unitsDown(band));
  return `M${at[0] * UNITS} ${first}${path}`;
}

/** A line as the shape that a brush of `width` pixels leaves: along its upper edge, and back along the lower one. */
export function brushPath(band: Brushed, stroke: Stroke, width: number) {
  const edge = (side: 1 | -1) => (u: number) => brushAt(band, u, stroke.v) + side * halfAt(band, width, u, stroke);
  const upper = steps(edge(-1), along(stroke.span, even), unitsDown(band));
  const lower = steps(edge(1), along(stroke.span, between).reverse(), unitsDown(band));
  return `M${Math.max(stroke.span[0], 0) * UNITS} ${upper.first}${upper.path}V${lower.first}${lower.path}z`;
}
