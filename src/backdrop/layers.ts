/*
 * What the backdrop is made of. The HTML version and the R3F scene both read
 * this file; where each layer sits on the page is set once, in backdrop.css.
 */

export type Motion =
  /** From side to side. */
  | 'drift'
  /** Up and down with a slight tilt, like a moored boat. */
  | 'bob'
  /** Up and down while swelling a little. */
  | 'pulse'
  /** Turning about the root. */
  | 'sway';

export interface SpriteLayer {
  name: string;
  /** Size of the large file. */
  width: number;
  height: number;
  /** Width of the small file. */
  small: number;
  /** For `<img sizes>`. Phones ask for less than they show, so 3x screens take the small file. */
  sizes: string;
  /** Distance from the viewer: a higher layer covers a lower one. */
  z: number;
  /** Shown before any scrolling. */
  hero: boolean;
  motion?: Motion;
  /** Seconds for one full swing. */
  period: number;
  /** Farthest travel, as a share of the sprite's width (drift) or height (bob, pulse). */
  reach: number;
  /** Farthest turn, in degrees. */
  turn: number;
  /** The point it turns about, as shares of its width and height. */
  root: readonly [number, number];
}

const CENTRE = [0.5, 0.5] as const;

export const sprites: SpriteLayer[] = [
  {
    name: 'cloud-3', width: 960, height: 377, small: 480, sizes: '(min-width: 1024px) 17vw, 28vw',
    z: 1, hero: true, motion: 'drift', period: 90, reach: 0.04, turn: 0, root: CENTRE,
  },
  {
    name: 'cloud-2', width: 960, height: 420, small: 480, sizes: '(min-width: 1024px) 19vw, 34vw',
    z: 2, hero: true, motion: 'drift', period: 70, reach: 0.06, turn: 0, root: CENTRE,
  },
  {
    name: 'cloud-1', width: 960, height: 504, small: 480, sizes: '(min-width: 1024px) 24vw, 40vw',
    z: 3, hero: true, motion: 'drift', period: 54, reach: 0.08, turn: 0, root: CENTRE,
  },
  {
    name: 'cliff-cottage', width: 900, height: 678, small: 450, sizes: '(min-width: 1024px) 27vw, 37vw',
    z: 11, hero: true, period: 0, reach: 0, turn: 0, root: CENTRE,
  },
  {
    name: 'tugboat', width: 790, height: 500, small: 400, sizes: '(min-width: 1024px) 19vw, 33vw',
    z: 13, hero: true, motion: 'bob', period: 2 * Math.PI, reach: 0.025, turn: 1.2, root: [0.5, 0.85],
  },
  {
    name: 'jellyfish-1', width: 550, height: 886, small: 280, sizes: '(min-width: 768px) 15vw, 90px',
    z: 21, hero: false, motion: 'pulse', period: 11, reach: 0.05, turn: 0, root: CENTRE,
  },
  {
    name: 'jellyfish-2', width: 550, height: 885, small: 280, sizes: '(min-width: 768px) 12vw, 90px',
    z: 22, hero: false, motion: 'pulse', period: 14, reach: 0.05, turn: 0, root: CENTRE,
  },
  {
    name: 'kelp-left', width: 550, height: 1074, small: 280, sizes: '(min-width: 768px) 15vw, 90px',
    z: 31, hero: false, motion: 'sway', period: 12, reach: 0, turn: 1.8, root: [0, 1],
  },
  {
    name: 'kelp-right', width: 550, height: 1063, small: 280, sizes: '(min-width: 768px) 15vw, 90px',
    z: 32, hero: false, motion: 'sway', period: 14, reach: 0, turn: 1.8, root: [1, 1],
  },
];

export const RAYS_Z = 20;

export interface WaveLayer {
  name: string;
  z: number;
  color: string;
  /** Highest point of the crest, and half its swing, as shares of the wave area's height. */
  top: number;
  amp: number;
  /** Crests across its width, and where the first one starts. */
  cycles: number;
  phase: number;
  /** Seconds for one full sway. */
  period: number;
}

/** Back to front. The cottage stands between the first two, the tugboat after the next. */
export const waves: WaveLayer[] = [
  { name: 'wave-1', z: 10, color: '#a8cad2', top: 0, amp: 0.022, cycles: 2.2, phase: 0.4, period: 13 },
  { name: 'wave-2', z: 12, color: '#7fafbc', top: 0.18, amp: 0.025, cycles: 1.8, phase: 2.1, period: 11 },
  { name: 'wave-3', z: 14, color: '#4e8798', top: 0.38, amp: 0.02, cycles: 1.5, phase: 4.4, period: 9.5 },
  { name: 'wave-4', z: 15, color: '#285968', top: 0.6, amp: 0.032, cycles: 1.3, phase: 1.2, period: 8 },
];

/** Drawn in HTML in every mode: a canvas lags behind fast scrolling and would show a seam. */
export const frontWave: WaveLayer = {
  name: 'wave-front', z: 40, color: '#0b2d39', top: 0.82, amp: 0.034, cycles: 1.1, phase: 3.3, period: 10,
};

/** The two sines that make a crest; their weights add up to 1, so it stays within `amp`. */
export const CREST = { main: 0.72, detail: 0.28, detailCycles: 2.3, detailPhase: 1.7 } as const;

/** Drop from the top of the wave to its crest at `u` (0 to 1 across), as a share of the wave area. */
export function crestDrop({ amp, cycles, phase }: WaveLayer, u: number) {
  const angle = 2 * Math.PI * cycles * u;
  return amp * (1
    + CREST.main * Math.sin(angle + phase)
    + CREST.detail * Math.sin(angle * CREST.detailCycles + phase * CREST.detailPhase));
}
