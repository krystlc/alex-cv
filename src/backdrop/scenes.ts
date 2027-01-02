import type { CSSProperties } from 'react';
import { CENTRE, paintings, type Moving, type PaintingName } from './layers';
import { WHOLE, bunchFor, type Brushed, type Flow, type Stroke } from './streams';

/*
 * The water, as data: one scene for each section, and the waves on the surface.
 * The still version and the canvas both draw from here.
 */

/** Colour from one line of a band down to the bottom of its box. */
export interface Fill {
  /** Level of its upper edge, from 0 (top of the box) to 1. */
  at: number;
  color: string;
  /** Colour it turns into at the bottom of the box. */
  low?: string;
  /** Below 1 it is a shade over the colour behind it. */
  opacity?: number;
}

/** Brush lines, from the top down. The flow is what brings them together and apart. */
export interface Ink {
  lines: (Stroke & { strength: number })[];
  color: string;
  /** Pixels. */
  width: number;
}

export interface Band extends Brushed {
  name: string;
  fills: Fill[];
  ink?: Ink;
}

export interface Rays {
  color: string;
  /** Where the light comes from, as shares of the box: above it, near the middle. */
  source: readonly [number, number];
  /** Degrees from straight down, half its spread in degrees, and its strength. */
  beams: { angle: number; spread: number; light: number }[];
  /** How much of the light is left on the way down: [share of the box, light]. */
  fade: (readonly [number, number])[];
}

export type Kind = 'glow' | 'star' | 'bubbles';

/** How a body bends as it swims: more the farther a part is from the head or root. */
export interface Wiggle {
  /** The axis the body lies along, and which end of it stays still: 0 is left or top. */
  along: 'x' | 'y';
  still: 0 | 1;
  /** Farthest the free end moves, as a share of the size across. */
  amp: number;
  cycles: number;
  /** Seconds. */
  period: number;
}

/** Drawn in code. */
interface Drawn {
  kind: Kind;
  /** Body, belly and fins, and the outline. */
  colors: readonly [string, string, string, string];
}

/** Painted by hand, in a file. */
interface Painted {
  painting: PaintingName;
  /** Brightness, from 0 to 1: the deeper the water, the lower. */
  light?: number;
  /** Below 1 the water shows through it: it is far away. */
  opacity?: number;
}

export type Look = Drawn | Painted;

/** The way of a creature that crosses the page. */
export interface Route {
  /** Share of the way that is done at rest. */
  start: number;
  /** Seconds for the full way. */
  crossing: number;
  /** 1 is to the right. */
  heading: 1 | -1;
}

export type Creature = Look & Moving & {
  name: string;
  /** Turned over from left to right. One that crosses gets this from its heading. */
  mirror?: boolean;
  wiggle?: Wiggle;
  route?: Route;
};

/** A creature that follows a line of the curtain from one side to the other.
    Phones see only the middle third of the lines, so one of them starts there. */
export type Rider = Creature & {
  /** The line it follows. */
  level: number;
  route: Route;
};

export interface Scene {
  id: string;
  /** At the top, behind the text, and at the bottom of the section. */
  water: readonly [string, string, string];
  /** Quieter text, underlines and thin rules. */
  muted: string;
  accent: string;
  /** Rises over the end of the section before, and hides the change of colour. */
  curtain?: Band;
  riders?: Rider[];
  /** The wide streams of the section itself. They are behind the text, so most have no lines. */
  body?: Band;
  /** Lines in the open water above the text, in the section that has no curtain. */
  head?: Band;
  rays?: Rays;
  /** The background: behind the lines and shades of the section. */
  far?: Creature[];
  creatures?: Creature[];
  /** Swims over the title now and then. */
  passer?: Look & { mirror?: boolean; /** Degrees. */ tilt?: number };
}

/** Whole lines at even levels, with their strength from the first to the last at even steps. */
const evenly = (from: number, to: number, count: number, fade: number[]): Ink['lines'] => (
  Array.from({ length: count }, (_, i) => {
    const share = i / (count - 1);
    const step = share * (fade.length - 1);
    const low = Math.min(Math.floor(step), fade.length - 2);
    return { v: from + (to - from) * share, span: WHOLE, strength: fade[low] + (fade[low + 1] - fade[low]) * (step - low) };
  })
);

/** Height of all the waves at 1440 x 900, in pixels. */
const WAVES = 270;

/** One stroke on a wave: pixels below the crest line at that height, strength, and its two ends. */
type Mark = [down: number, strength: number, from?: number, to?: number];

interface Sea {
  /** Highest place of its crest, as a share of the sea: below 0 it can go over the horizon. */
  top: number;
  /** Half the height of the swell, as a share of the sea. */
  crest: number;
  /** How near the lines come to each other: see `crowding`. */
  crowd: number;
  colors: [string, string];
  ink: string;
  marks: Mark[];
}

const wave = (
  name: string, { top, crest, crowd, colors: [color, low], ink, marks, ...flow }: Sea & Pick<Flow, 'cycles' | 'phase' | 'period'>,
): Band & { top: number; ink: Ink } => {
  // The highest crest touches the top of the box, and the lowest is twice as deep.
  const amp = crest / (1 - top);
  const tall = (1 - top) * WAVES;
  return {
    name, top, ...flow, amp, bunch: bunchFor(crowd, amp), rough: 1.2, tall,
    fills: [{ at: amp, color, low }],
    ink: {
      lines: marks.map(([down, strength, from = WHOLE[0], to = WHOLE[1]]) => ({ v: amp + down / tall, strength, span: [from, to] })),
      color: ink, width: 2.9,
    },
  };
};

/** Back to front. The cottage stands between the first two, the tugboat after the next. The
    stylesheet sinks them into waves 2 and 3, from the lowest point of these: `top + 2 * crest`. */
export const waves = [
  { z: 10, ...wave('wave-1', {
    top: -0.07, crest: 0.065, crowd: 0.58, cycles: 1.7, phase: 1.0, period: 26,
    colors: ['#c9e6e1', '#9fd2cf'], ink: '#2f7480',
    marks: [[0, 0.64], [19, 0.36, -1, 0.43], [31, 0.56, 0.39, 2]],
  }) },
  { z: 12, ...wave('wave-2', {
    top: 0.154, crest: 0.038, crowd: 0.62, cycles: 1.6, phase: 2.3, period: 22,
    colors: ['#a2d6d3', '#74bfc0'], ink: '#26697a',
    marks: [[0, 0.56], [23, 0.74, -1, 0.62]],
  }) },
  { z: 14, ...wave('wave-3', {
    top: 0.35, crest: 0.03, crowd: 0.6, cycles: 1.5, phase: 3.7, period: 19,
    colors: ['#75c2c2', '#4aa7ac'], ink: '#175868',
    marks: [[0, 0.78], [18, 0.36, 0.44, 0.8], [35, 0.6, -1, 0.52], [39, 0.44, 0.72, 2]],
  }) },
  { z: 15, ...wave('wave-4', {
    top: 0.53, crest: 0.07, crowd: 0.57, cycles: 1.25, phase: 1.0, period: 16,
    colors: ['#4cabb0', '#2f929a'], ink: '#104c5c',
    marks: [[0, 0.52], [22, 0.76, 0.3, 2], [38, 0.4, -1, 0.46]],
  }) },
];

/** Drawn in HTML in every mode: a canvas lags behind fast scrolling and would show a seam.
    Its lines stay in its box, so that the waterline does not cut them. */
export const frontWave = wave('wave-front', {
  top: 0.77, crest: 0.055, crowd: 0.6, cycles: 1.3, phase: 3.9, period: 14,
  colors: ['#2b939b', '#23858f'], ink: '#0d4655',
  marks: [[0, 0.68], [19, 0.38, 0.36, 0.8]],
});

const hover = (period: number, reach: number, turn: number) => ({ motion: 'hover', period, reach, turn, root: CENTRE }) as const;
const cross = (heading: 1 | -1, start: number, crossing: number) => (
  { motion: 'cross', period: 0, reach: 0, turn: 0, root: CENTRE, route: { start, crossing, heading } }
) as const;
/** The painted fish looks to the left, and has a shorter tail. */
const paintedTail = { along: 'x', still: 0, amp: 0.08, cycles: 0.55, period: 1.6 } as const;
/** So do the barracuda and the whale, and the whole back half of these moves. */
const longTail = { ...paintedTail, amp: 0.1, cycles: 0.4 } as const;
const sway = { motion: undefined, period: 0, reach: 0, turn: 0, root: [0.5, 1] } as const;
const drape = { along: 'y', still: 0, amp: 0.1, cycles: 0.8 } as const;
const stem = { along: 'y', still: 1, amp: 0.05, cycles: 0.2 } as const;

/** The streams behind the text: wide, and with a quiet edge. */
const quiet = { amp: 0.03, rough: 2.5, tall: 1100 } as const;

/** Three stripes, each from one colour to another; the last ends in the water of its section. */
const curtain = (id: string, ink: string, colors: string[], flow: Pick<Flow, 'cycles' | 'phase' | 'period'>): Band => ({
  name: `${id}-curtain`, amp: 0.17, bunch: 2, rough: 2, tall: 353, ...flow,
  // Each edge has a brush line on it.
  fills: [0.18, 0.34, 0.58].map((at, i) => ({ at, color: colors[2 * i], low: colors[2 * i + 1] })),
  ink: { lines: evenly(0.18, 0.98, 11, [0.74, 0.72, 0.66, 0.58, 0.44, 0.22, 0.06]), color: ink, width: 4.3 },
});

export const scenes: Scene[] = [
  {
    id: 'about',
    water: ['#23858f', '#11636f', '#0c4d5b'],
    muted: '#d6eeea',
    accent: '#ffb59a',
    body: {
      name: 'about-body', cycles: 1.25, phase: 0.8, bunch: 3, period: 48, ...quiet,
      fills: [
        { at: 0.3, color: '#0a4452', opacity: 0.2 },
        { at: 0.52, color: '#15606c', opacity: 0.22 },
        { at: 0.74, color: '#0a3f4d', opacity: 0.35 },
      ],
    },
    head: {
      name: 'about-head', cycles: 1.25, phase: 0.8, amp: 0.13, bunch: 1.6, period: 30, rough: 1.6, tall: 184,
      fills: [],
      ink: { lines: evenly(0.21, 0.92, 6, [0.55, 0.5, 0.4, 0.28, 0.14, 0.05]), color: '#0a414e', width: 3.4 },
    },
    rays: {
      color: '#c9f3ea',
      source: [0.56, -1.1],
      beams: [
        { angle: -33, spread: 13, light: 0.5 }, { angle: -17, spread: 11, light: 0.8 }, { angle: -3, spread: 12, light: 1 },
        { angle: 12, spread: 10, light: 0.75 }, { angle: 27, spread: 14, light: 0.6 },
      ],
      // From nothing at the waterline, and weak again where the text starts.
      fade: [[0, 0], [0.1, 0.13], [0.2, 0.06], [0.5, 0.05], [1, 0]],
    },
    passer: { painting: 'fish', mirror: true },
    far: [
      { name: 'about-far-fish-1', painting: 'fish', opacity: 0.38, ...cross(-1, 0.5, 140), wiggle: { ...paintedTail, period: 2.4 } },
      { name: 'about-far-fish-2', painting: 'fish', opacity: 0.28, ...cross(1, 0.1, 170), wiggle: { ...paintedTail, period: 2.9 } },
    ],
    // One face, so few of them: near, far, and between the two.
    creatures: [
      { name: 'about-fish-1', painting: 'fish', mirror: true, ...hover(11, 0.05, 2.5), wiggle: { ...paintedTail, period: 1.7 } },
      { name: 'about-fish-2', painting: 'fish', light: 0.8, ...hover(8, 0.07, 3), wiggle: { ...paintedTail, period: 1.3 } },
      { name: 'about-fish-3', painting: 'fish', light: 0.9, ...hover(9.5, 0.06, 3), wiggle: { ...paintedTail, period: 1.5 } },
      { name: 'about-bubbles', kind: 'bubbles', colors: ['#e4fff5', '#ffffff', '#bfeee6', '#d6f5ee'], motion: 'bob', period: 9, reach: 0.08, turn: 2, root: CENTRE },
    ],
  },
  {
    id: 'experience',
    water: ['#97406a', '#83385f', '#4c2452'],
    muted: '#f8dfe4',
    accent: '#ffb08e',
    curtain: curtain('experience', '#4a1438', ['#f3ab88', '#d9707c', '#dd7488', '#b14e76', '#b24f78', '#97406a'], { cycles: 1.15, phase: 5.2, period: 34 }),
    riders: [
      { name: 'reef-fish-1', painting: 'fish', ...cross(1, 0.13, 95), level: 0.27, wiggle: { ...paintedTail, period: 1.2 } },
      { name: 'reef-fish-2', painting: 'fish', light: 0.9, ...cross(1, 0.61, 130), level: 0.45, wiggle: { ...paintedTail, period: 1.5 } },
    ],
    body: {
      name: 'experience-body', cycles: 1.05, phase: 2.6, bunch: 3, period: 56, ...quiet,
      fills: [
        { at: 0.2, color: '#9a4d78', opacity: 0.3 },
        { at: 0.36, color: '#642a58', opacity: 0.45 },
        { at: 0.56, color: '#6d3d70', opacity: 0.4 },
        { at: 0.76, color: '#3f1d49', opacity: 0.45 },
      ],
    },
    passer: { painting: 'squid-coral', mirror: true, tilt: 70 },
    far: [
      { name: 'reef-far-flowers-1', painting: 'sea-flowers', opacity: 0.36, mirror: true, ...sway, wiggle: { ...stem, amp: 0.04, period: 19 } },
      { name: 'reef-far-flowers-2', painting: 'sea-flowers', opacity: 0.28, ...sway, wiggle: { ...stem, amp: 0.04, period: 23 } },
    ],
    creatures: [
      { name: 'reef-squid-1', painting: 'squid-violet', light: 0.95, motion: 'bob', period: 13, reach: 0.06, turn: 3, root: CENTRE, wiggle: { along: 'x', still: 1, amp: 0.05, cycles: 0.6, period: 4.2 } },
      { name: 'reef-bubbles', kind: 'bubbles', colors: ['#ffdfe6', '#ffffff', '#f2b8c6', '#f6cfd8'], motion: 'bob', period: 8, reach: 0.08, turn: 2, root: CENTRE },
      { name: 'reef-flowers-1', painting: 'sea-flowers', light: 0.92, ...sway, wiggle: { ...stem, period: 11 } },
      { name: 'reef-flowers-2', painting: 'sea-flowers', light: 0.86, mirror: true, ...sway, wiggle: { ...stem, period: 13 } },
      { name: 'reef-squid-2', painting: 'squid-coral', light: 0.92, motion: 'bob', period: 11, reach: 0.05, turn: 3, root: CENTRE, wiggle: { along: 'y', still: 0, amp: 0.06, cycles: 0.6, period: 3.8 } },
    ],
  },
  {
    id: 'systems',
    water: ['#0d4453', '#0a3947', '#072936'],
    muted: '#a9cdd3',
    accent: '#f0906f',
    curtain: curtain('systems', '#1a2547', ['#7d74a8', '#3d6f86', '#3f7f90', '#1d5867', '#1d5c6b', '#0d4453'], { cycles: 1.3, phase: 1.1, period: 40 }),
    riders: [
      { name: 'systems-far-barracuda', painting: 'barracuda', opacity: 0.4, ...cross(1, 0.33, 210), level: 0.3, wiggle: { ...longTail, period: 3.2 } },
      { name: 'systems-barracuda', painting: 'barracuda', light: 0.95, ...cross(1, 0.62, 130), level: 0.42, wiggle: { ...longTail, period: 2.2 } },
    ],
    // Long and slow.
    body: {
      name: 'systems-body', cycles: 0.55, phase: 4.1, bunch: 11, period: 95, ...quiet,
      fills: [
        { at: 0.3, color: '#05222e', opacity: 0.24 },
        { at: 0.55, color: '#05202b', opacity: 0.3 },
        { at: 0.8, color: '#041a24', opacity: 0.4 },
      ],
    },
    passer: { painting: 'barracuda', mirror: true },
    far: [
      { name: 'deep-far-barracuda', painting: 'barracuda', opacity: 0.32, ...cross(-1, 0.45, 150), wiggle: { ...longTail, period: 3.6 } },
    ],
    creatures: [
      { name: 'deep-octopus', painting: 'octopus', light: 0.94, motion: 'bob', period: 14, reach: 0.06, turn: 3, root: CENTRE, wiggle: { along: 'y', still: 0, amp: 0.07, cycles: 0.6, period: 5 } },
      { name: 'deep-bubbles', kind: 'bubbles', colors: ['#a9d6da', '#ffffff', '#a9d6da', '#a9d6da'], motion: 'bob', period: 9, reach: 0.08, turn: 2, root: CENTRE },
      { name: 'deep-barracuda', painting: 'barracuda', light: 0.85, mirror: true, ...hover(13, 0.08, 2), wiggle: { ...longTail, period: 2.5 } },
    ],
  },
  {
    id: 'skills',
    water: ['#2b1e4c', '#231741', '#190f33'],
    muted: '#c9bdec',
    accent: '#e58c86',
    curtain: curtain('skills', '#15123a', ['#3f6a86', '#3b4a80', '#443f7d', '#352c62', '#372b63', '#2b1e4c'], { cycles: 1.0, phase: 3.4, period: 52 }),
    riders: [
      { name: 'skills-barracuda', painting: 'barracuda', opacity: 0.5, ...cross(1, 0.4, 190), level: 0.4, wiggle: { ...longTail, period: 2.8 } },
    ],
    body: {
      name: 'skills-body', cycles: 0.8, phase: 0.3, bunch: 7, period: 80, ...quiet,
      fills: [{ at: 0.45, color: '#120a2a', opacity: 0.3 }, { at: 0.75, color: '#0f0825', opacity: 0.4 }],
    },
    far: [
      { name: 'dusk-far-kelp', painting: 'kelp-left', opacity: 0.3, ...sway, wiggle: { ...stem, period: 21 } },
      { name: 'dusk-far-barracuda', painting: 'barracuda', opacity: 0.35, ...cross(1, 0.73, 170), wiggle: { ...longTail, period: 3.4 } },
    ],
    creatures: [
      { name: 'dusk-barracuda', painting: 'barracuda', light: 0.78, ...hover(15, 0.06, 1.5), wiggle: { ...longTail, period: 2.6 } },
    ],
  },
  {
    id: 'testimonial',
    water: ['#11173a', '#0c112c', '#080b1f'],
    muted: '#aeb9e0',
    accent: '#e58c86',
    curtain: curtain('testimonial', '#0b0d2b', ['#4b4084', '#2f2c66', '#2d3069', '#1d2250', '#1d2350', '#11173a'], { cycles: 1.2, phase: 0.2, period: 60 }),
    body: {
      name: 'testimonial-body', cycles: 0.7, phase: 5, bunch: 8, period: 100, ...quiet,
      fills: [{ at: 0.5, color: '#04060f', opacity: 0.35 }],
    },
    far: [
      // The largest of all.
      { name: 'far-whale', painting: 'whale', light: 0.8, opacity: 0.5, ...hover(24, 0.04, 1), wiggle: { ...longTail, amp: 0.06, period: 9 } },
      { name: 'far-jelly', painting: 'jellyfish-2', opacity: 0.3, motion: 'bob', period: 21, reach: 0.05, turn: 3, root: CENTRE, wiggle: { ...drape, period: 9 } },
    ],
    // Each glow keeps the middle of its jellyfish: its box is a little shorter, so its reach is a little larger.
    creatures: [
      { name: 'glow-1', kind: 'glow', colors: ['#7fc9dc', '#d8fbff', '#4a7fb0', '#12204a'], motion: 'bob', period: 12, reach: 0.0645, turn: 0, root: CENTRE },
      { name: 'glow-jelly-1', painting: 'jellyfish-1', light: 0.95, motion: 'bob', period: 12, reach: 0.06, turn: 3, root: CENTRE, wiggle: { ...drape, period: 5.5 } },
      { name: 'glow-2', kind: 'glow', colors: ['#c49be0', '#fbe6ff', '#8560b0', '#22144a'], motion: 'bob', period: 15, reach: 0.075, turn: 0, root: CENTRE },
      { name: 'glow-jelly-2', painting: 'jellyfish-2', light: 0.85, motion: 'bob', period: 15, reach: 0.07, turn: 3, root: CENTRE, wiggle: { ...drape, period: 6.5 } },
    ],
  },
  {
    id: 'contact',
    water: ['#081521', '#061019', '#040a10'],
    muted: '#9bbac2',
    accent: '#d8694c',
    curtain: curtain('contact', '#040a14', ['#28305c', '#1a2a48', '#182c44', '#0f2031', '#0f2232', '#081521'], { cycles: 0.9, phase: 2.5, period: 70 }),
    body: {
      name: 'contact-body', cycles: 0.75, phase: 1.9, amp: 0.025, bunch: 10, period: 140, rough: 1.5, tall: 760,
      // The floor itself.
      fills: [{ at: 0.88, color: '#132a35', low: '#0b1a22' }],
      ink: { lines: evenly(0.88, 0.97, 4, [0.9, 0.7, 0.6]), color: '#010408', width: 3.4 },
    },
    far: [
      { name: 'floor-far-kelp-1', painting: 'kelp-right', opacity: 0.3, mirror: true, ...sway, wiggle: { ...stem, period: 23 } },
      { name: 'floor-far-kelp-2', painting: 'kelp-left', opacity: 0.24, mirror: true, ...sway, wiggle: { ...stem, period: 27 } },
    ],
    creatures: [
      { name: 'floor-kelp-1', painting: 'kelp-left', light: 0.8, ...sway, wiggle: { ...stem, amp: 0.07, period: 13 } },
      { name: 'floor-kelp-2', painting: 'kelp-right', light: 0.72, ...sway, wiggle: { ...stem, amp: 0.07, period: 11 } },
      { name: 'floor-star', kind: 'star', colors: ['#a5574d', '#cf8a6e', '#7a3b38', '#12080a'], ...sway },
    ],
  },
];

/** 1 as it was drawn, -1 turned over, so that one that crosses looks where it goes. */
export function faceOf(creature: Creature) {
  if (!creature.route) return creature.mirror ? -1 : 1;
  return creature.route.heading * ('painting' in creature ? paintings[creature.painting].heading : 1);
}

/** Left edge of a creature that crosses, in the units of `page` and `width`. */
export function crossAt({ start, crossing, heading }: Route, page: number, width: number, seconds = 0) {
  const gone = start + seconds / crossing;
  const share = gone - Math.floor(gone);
  // Half a width out of view at each end.
  return (heading > 0 ? share : 1 - share) * (page + 2 * width) - 1.5 * width;
}

/** The light of all beams at an angle from straight down, in degrees. The beams overlap. */
export const rayAt = ({ beams }: Rays, angle: number) => beams.reduce((sum, beam) => {
  const near = Math.max(0, 1 - Math.abs(angle - beam.angle) / beam.spread);
  return sum + beam.light * near * near * (3 - 2 * near);
}, 0);

/** All that lives in a scene, but not the one that swims over its title. */
export const animalsOf = ({ riders = [], far = [], creatures = [] }: Scene): Creature[] => [...riders, ...far, ...creatures];

export const sceneOf = (id: string) => scenes.find((scene) => scene.id === id)!;

/** Colours of a section, for the stylesheet. */
export function sceneStyle(id: string) {
  const { water: [top, middle, low], muted, accent } = sceneOf(id);
  return {
    '--water-top': top,
    '--water-middle': middle,
    '--water-low': low,
    '--color-foam-muted': muted,
    '--color-accent': accent,
    '--line': `color-mix(in srgb, ${muted} 38%, transparent)`,
  } as CSSProperties;
}
