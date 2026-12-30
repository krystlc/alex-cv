/*
 * What moves in the backdrop, and the painted pictures of the hero. The HTML
 * version and the R3F scene both read this file and scenes.ts; where each layer
 * sits on the page is set once, in backdrop.css.
 */

export type Motion =
  /** From side to side. */
  | 'drift'
  /** Up and down with a slight tilt, like a moored boat. */
  | 'bob'
  /** Turning about the root. */
  | 'sway';

export interface Moving {
  motion?: Motion;
  /** Seconds for one full swing. */
  period: number;
  /** Farthest travel, as a share of the picture's width (drift) or height (bob). */
  reach: number;
  /** Farthest turn, in degrees. */
  turn: number;
  /** The point it turns about, as shares of its width and height. */
  root: readonly [number, number];
}

export interface SpriteLayer extends Moving {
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
  /** Loaded only when the reader comes near it. */
  lazy?: boolean;
}

export const CENTRE = [0.5, 0.5] as const;

export const sprites: SpriteLayer[] = [
  {
    name: 'cloud-3', width: 960, height: 377, small: 480, sizes: '(min-width: 1024px) 17vw, 28vw',
    z: 1, motion: 'drift', period: 90, reach: 0.04, turn: 0, root: CENTRE,
  },
  {
    name: 'cloud-2', width: 960, height: 420, small: 480, sizes: '(min-width: 1024px) 19vw, 34vw',
    z: 2, motion: 'drift', period: 70, reach: 0.06, turn: 0, root: CENTRE,
  },
  {
    name: 'cloud-1', width: 960, height: 504, small: 480, sizes: '(min-width: 1024px) 24vw, 40vw',
    z: 3, motion: 'drift', period: 54, reach: 0.08, turn: 0, root: CENTRE,
  },
  {
    name: 'cliff-cottage', width: 900, height: 678, small: 450, sizes: '(min-width: 1024px) 27vw, 37vw',
    z: 11, period: 0, reach: 0, turn: 0, root: CENTRE,
  },
  {
    name: 'tugboat', width: 790, height: 500, small: 400, sizes: '(min-width: 1024px) 19vw, 33vw',
    z: 13, motion: 'bob', period: 2 * Math.PI, reach: 0.025, turn: 1.2, root: [0.5, 0.85],
  },
  {
    name: 'kelp-left', width: 550, height: 1074, small: 280, sizes: '(min-width: 768px) 15vw, 90px',
    z: 91, lazy: true, motion: 'sway', period: 12, reach: 0, turn: 1.8, root: [0, 1],
  },
  {
    name: 'kelp-right', width: 550, height: 1063, small: 280, sizes: '(min-width: 768px) 15vw, 90px',
    z: 92, lazy: true, motion: 'sway', period: 14, reach: 0, turn: 1.8, root: [1, 1],
  },
];
