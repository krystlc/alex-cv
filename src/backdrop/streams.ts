/*
 * The one drawing rule for all water lines. The still version samples it here
 * to make SVG paths; the canvas runs the same formula in a vertex shader. Both
 * read their numbers from FLOW, so the two pictures cannot drift apart.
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

const TAU = 2 * Math.PI;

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

/** The same formula for the shader: `bend(u, v)`, with the uniforms it needs. */
export const bendGlsl = /* glsl */ `
  uniform float cycles, phase, amp, bunch, turn;
  const float TAU = ${TAU.toFixed(6)};
  float bend(float u, float v) {
    float x = u + ${FLOW.warp} * sin(TAU * ${FLOW.warpCycles} * u + ${FLOW.warpSpeed} * turn + phase);
    float angle = TAU * cycles * x + phase;
    float height = ${FLOW.calm} + ${FLOW.swell} * sin(TAU * ${FLOW.swellCycles} * u - ${FLOW.swellSpeed} * turn + phase);
    return height * (
      ${FLOW.main} * sin(angle + bunch * v - turn)
      + ${FLOW.detail} * sin(${FLOW.detailCycles} * angle - ${FLOW.detailBunch} * bunch * v + ${FLOW.detailSpeed} * turn + ${FLOW.detailPhase})
    );
  }
`;

/** Lines keep their order, and never cross, while this is below 1. */
export const crowding = ({ amp, bunch }: Flow) => amp * bunch * (FLOW.main + FLOW.detail * FLOW.detailBunch);

/** Radians the waves have moved on by. Sinking stirs the water a little as well. */
export const turnAt = ({ period }: Flow, seconds: number, metres = 0) => (TAU * seconds) / period - metres * 0.05;

/** Height of the line of level `v` at `u`, as a share of the box. */
export const lineAt = (flow: Flow, u: number, v: number, turn = 0) => v + flow.amp * bend(flow, u, v, turn);

/** The drawing is this many units wide and high, whatever the size of its box. */
export const UNITS = 1000;

/** A smooth SVG path along one line, from the left edge to the right. */
export function linePath(flow: Flow, v: number, steps = 14) {
  const y = (i: number) => lineAt(flow, i / steps, v) * UNITS;
  // Relative coordinates, rounded against the last point drawn so errors never add up.
  let lastX = 0;
  let lastY = Math.round(y(0));
  let path = `M0 ${lastY}`;
  const slope = (i: number) => (y(i + 0.01) - y(i - 0.01)) / 0.02;
  for (let i = 1; i <= steps; i++) {
    const nextX = Math.round((i / steps) * UNITS);
    const nextY = Math.round(y(i));
    const third = UNITS / steps / 3;
    const points = [
      Math.round(third), Math.round(slope(i - 1) / 3),
      nextX - Math.round(third) - lastX, Math.round(y(i) - slope(i) / 3) - lastY,
      nextX - lastX, nextY - lastY,
    ];
    path += `c${points.join(' ').replaceAll(' -', '-')}`;
    lastX = nextX;
    lastY = nextY;
  }
  return path;
}
