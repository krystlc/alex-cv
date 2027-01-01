/*
 * What moves in the backdrop, and the painted pictures: those of the hero and the
 * creatures. The HTML version and the R3F scene both read this file and scenes.ts;
 * where each layer sits on the page is set once, in backdrop.css.
 */

export type Motion =
  /** From side to side. */
  | 'drift'
  /** Up and down with a slight tilt, like a moored boat. */
  | 'bob'
  /** The same, and a little to the sides: it floats in one place and always shows the same side. */
  | 'hover'
  /** Across the page and out of view, then in again from the side where it started. */
  | 'cross';

export interface Moving {
  motion?: Motion;
  /** Seconds for one full swing. */
  period: number;
  /** Farthest travel, as a share of the picture's width (drift) or height (bob, hover). */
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
}

/** A painted creature. Several can share one picture, and so one download. */
export interface Painting {
  /** Size of the large file, width of the small one, and `<img sizes>`: see SpriteLayer. */
  width: number;
  height: number;
  small: number;
  sizes: string;
  /** Which way its head points: 1 is right. */
  heading: 1 | -1;
}

/** Each lists the widest place it has, so every copy of it asks for the same file. */
export const paintings = {
  fish: { width: 352, height: 299, small: 200, sizes: '(min-width: 64rem) 11vw, 4rem', heading: -1 },
  'squid-violet': { width: 576, height: 469, small: 288, sizes: '(min-width: 64rem) 17vw, 6rem', heading: 1 },
  'squid-coral': { width: 240, height: 354, small: 160, sizes: '(min-width: 64rem) 7rem, 3.3rem', heading: -1 },
  'sea-flowers': { width: 544, height: 766, small: 400, sizes: '(min-width: 64rem) 17vw, 8.3rem', heading: 1 },
  whale: { width: 960, height: 479, small: 336, sizes: '(min-width: 64rem) 30vw, 7rem', heading: -1 },
  barracuda: { width: 800, height: 295, small: 288, sizes: '(min-width: 64rem) 25vw, 6rem', heading: -1 },
  octopus: { width: 512, height: 471, small: 256, sizes: '(min-width: 64rem) 15vw, 5.3rem', heading: 1 },
  'jellyfish-1': { width: 336, height: 542, small: 192, sizes: '(min-width: 64rem) 10vw, 4rem', heading: 1 },
  'jellyfish-2': { width: 336, height: 541, small: 192, sizes: '(min-width: 64rem) 10vw, 4rem', heading: 1 },
  'kelp-left': { width: 480, height: 919, small: 208, sizes: '(min-width: 64rem) 22vw, (min-width: 48rem) 15vw, 4.3rem', heading: 1 },
  'kelp-right': { width: 480, height: 909, small: 208, sizes: '(min-width: 64rem) 22vw, (min-width: 48rem) 15vw, 4.3rem', heading: 1 },
} satisfies Record<string, Painting>;

export type PaintingName = keyof typeof paintings;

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
];
