import type { CSSProperties } from 'react';
import { CENTRE, type Moving } from './layers';
import type { Flow } from './streams';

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

/** Ink lines at even levels; the flow is what brings them together and apart. */
export interface Ink {
  from: number;
  to: number;
  count: number;
  color: string;
  /** Pixels. */
  width: number;
  /** Above 1, the lines start close together and end far apart. */
  pack?: number;
  /** Strength from the first line to the last, at even steps. */
  fade: number[];
  /** Strength at the left and right edges of the page, where there is no text. */
  margins?: number;
}

export interface Band extends Flow {
  name: string;
  fills: Fill[];
  ink: Ink;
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

/** Patches of sky on the underside of the surface. */
export interface Glints {
  color: string;
  count: number;
  /** They lie along the lines of this flow. */
  flow: Flow;
}

export type Kind = 'fish' | 'dart' | 'squid' | 'squid-lying' | 'flower' | 'bubbles';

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

export interface Creature extends Moving {
  name: string;
  kind: Kind;
  /** Body, belly and fins, and the outline. */
  colors: readonly [string, string, string, string];
  wiggle?: Wiggle;
}

/** A creature that follows a line of the curtain from one side to the other. */
export interface Rider extends Creature {
  /** The line it follows, where it starts, and seconds for one crossing (below 0: to the left). */
  level: number;
  start: number;
  crossing: number;
}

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
  /** The lines and shades of the section itself. */
  body?: Band;
  rays?: Rays;
  glints?: Glints;
  creatures?: Creature[];
  /** Swims over the title now and then. */
  passer?: Pick<Creature, 'kind' | 'colors'>;
}

const wave = (
  name: string, top: number, crest: number, color: string, low: string, cycles: number, phase: number, period: number,
): Band & { top: number } => {
  // The highest crest touches the top of the box, and the lowest is twice as deep.
  const amp = crest / (1 - top);
  return {
    name, top, cycles, phase, amp, bunch: 1.4, period,
    fills: [{ at: amp, color, low }],
    ink: { from: amp, to: amp + 0.46 / (1 - top), count: 9, color: '#155360', width: 1.3, fade: [0.75, 0.5, 0.4, 0.3, 0.2] },
  };
};

/** Back to front. The cottage stands between the first two, the tugboat after the next. */
export const waves = [
  { z: 10, ...wave('wave-1', 0, 0.022, '#c9e6e1', '#9fd2cf', 2.2, 0.4, 26) },
  { z: 12, ...wave('wave-2', 0.18, 0.025, '#a2d6d3', '#74bfc0', 1.8, 2.1, 22) },
  { z: 14, ...wave('wave-3', 0.38, 0.02, '#75c2c2', '#4aa7ac', 1.5, 4.4, 19) },
  { z: 15, ...wave('wave-4', 0.6, 0.032, '#4cabb0', '#2f929a', 1.3, 1.2, 16) },
];

/** Drawn in HTML in every mode: a canvas lags behind fast scrolling and would show a seam. */
export const frontWave = wave('wave-front', 0.82, 0.034, '#2b939b', '#23858f', 1.1, 3.3, 14);

const swim = { motion: 'drift', turn: 0, root: CENTRE } as const;
const tail = { along: 'x', still: 1, amp: 0.13, cycles: 0.55, period: 1.6 } as const;
const sway = { motion: undefined, period: 0, reach: 0, turn: 0, root: [0.5, 1] } as const;
const stem = { along: 'y', still: 1, amp: 0.13, cycles: 0.2 } as const;

const TEAL_INK = '#083945';
const PLUM_INK = '#35112f';
const LILAC = ['#a693cb', '#dccbe6', '#6c5891', PLUM_INK] as const;
const CORAL = ['#e08f7e', '#f3cbb4', '#bd6259', '#46202a'] as const;
const SAND = ['#dfb873', '#f3e2b8', '#c1874a', '#4a3018'] as const;
const MINT = ['#7fc0ae', '#cfeadb', '#43938a', '#0c3d46'] as const;
const LIME = ['#c3c767', '#e9e7ad', '#87993f', '#33361a'] as const;

export const scenes: Scene[] = [
  {
    id: 'about',
    water: ['#23858f', '#11636f', '#0c4d5b'],
    muted: '#d6eeea',
    accent: '#ffb59a',
    body: {
      name: 'about-body', cycles: 1.25, phase: 0.8, amp: 0.05, bunch: 9, period: 48,
      fills: [
        { at: 0.36, color: '#0a4452', opacity: 0.2 },
        { at: 0.6, color: '#0a4452', opacity: 0.28 },
        { at: 0.82, color: '#0a3f4d', opacity: 0.4 },
      ],
      ink: { from: 0.01, to: 1, count: 40, pack: 1.6, color: TEAL_INK, width: 1.7, fade: [0.9, 0.8, 0.55, 0.14, 0.1, 0.1, 0.15, 0.6, 0.8], margins: 0.45 },
    },
    rays: {
      color: '#dcfff2',
      source: [0.56, -0.5],
      beams: [
        { angle: -38, spread: 5, light: 0.5 }, { angle: -25, spread: 4, light: 0.8 }, { angle: -13, spread: 5.5, light: 1 },
        { angle: -2, spread: 3.5, light: 0.75 }, { angle: 7, spread: 4.5, light: 1 }, { angle: 18, spread: 3.5, light: 0.7 },
        { angle: 29, spread: 5.5, light: 0.85 }, { angle: 42, spread: 4.5, light: 0.5 },
      ],
      fade: [[0, 0.45], [0.17, 0.1], [0.55, 0.07], [1, 0]],
    },
    glints: { color: '#dcfff3', count: 110, flow: { cycles: 1.7, phase: 0.6, amp: 0.05, bunch: 6, period: 17 } },
    passer: { kind: 'fish', colors: CORAL },
    creatures: [
      { name: 'about-fish-1', kind: 'fish', colors: CORAL, ...swim, period: 23, reach: 0.22, wiggle: { ...tail, still: 1 } },
      { name: 'about-fish-2', kind: 'fish', colors: SAND, ...swim, period: 19, reach: 0.3, wiggle: { ...tail, still: 1, period: 1.3 } },
      { name: 'about-fish-3', kind: 'fish', colors: MINT, ...swim, period: 27, reach: 0.25, wiggle: { ...tail, still: 1, period: 1.9 } },
      { name: 'about-fish-4', kind: 'dart', colors: MINT, ...swim, period: 21, reach: 0.3, wiggle: { ...tail, period: 1.2 } },
      { name: 'about-bubbles', kind: 'bubbles', colors: ['#e4fff5', '#ffffff', '#bfeee6', '#d6f5ee'], motion: 'bob', period: 9, reach: 0.08, turn: 2, root: CENTRE },
    ],
  },
  {
    id: 'experience',
    water: ['#97406a', '#83385f', '#4c2452'],
    muted: '#f8dfe4',
    accent: '#ffb08e',
    curtain: {
      name: 'experience-curtain', cycles: 1.15, phase: 5.2, amp: 0.16, bunch: 4.4, period: 34,
      fills: [
        { at: 0.18, color: '#f3ab88', low: '#d9707c' },
        { at: 0.34, color: '#dd7488', low: '#b14e76' },
        { at: 0.56, color: '#b24f78', low: '#97406a' },
      ],
      ink: { from: 0.18, to: 0.84, count: 24, color: PLUM_INK, width: 2, fade: [0.95, 0.9, 0.9, 0.85, 0.7, 0.25] },
    },
    riders: [
      { name: 'reef-dart-1', kind: 'dart', colors: LIME, ...swim, period: 15, reach: 0.2, level: 0.27, start: 0.16, crossing: 95, wiggle: { ...tail, still: 1, period: 1.1 } },
      { name: 'reef-dart-2', kind: 'dart', colors: SAND, ...swim, period: 17, reach: 0.2, level: 0.45, start: 0.66, crossing: 120, wiggle: { ...tail, still: 1, period: 1.4 } },
    ],
    body: {
      name: 'experience-body', cycles: 1.05, phase: 2.6, amp: 0.05, bunch: 9.5, period: 56,
      fills: [
        { at: 0.34, color: '#45204c', opacity: 0.2 },
        { at: 0.56, color: '#3f1d49', opacity: 0.26 },
        { at: 0.76, color: '#371a43', opacity: 0.34 },
      ],
      ink: { from: 0.2, to: 1, count: 25, color: '#2b0f2c', width: 1.6, fade: [0.12, 0.13, 0.12, 0.11, 0.12, 0.25, 0.6, 0.7], margins: 0.5 },
    },
    passer: { kind: 'squid-lying', colors: CORAL },
    creatures: [
      { name: 'reef-squid-1', kind: 'squid-lying', colors: LILAC, motion: 'bob', period: 13, reach: 0.09, turn: 3, root: CENTRE, wiggle: { along: 'x', still: 1, amp: 0.12, cycles: 0.7, period: 4.2 } },
      { name: 'reef-squid-2', kind: 'squid', colors: CORAL, motion: 'bob', period: 11, reach: 0.05, turn: 3, root: CENTRE, wiggle: { along: 'y', still: 0, amp: 0.12, cycles: 0.7, period: 3.8 } },
      { name: 'reef-bubbles', kind: 'bubbles', colors: ['#ffdfe6', '#ffffff', '#f2b8c6', '#f6cfd8'], motion: 'bob', period: 8, reach: 0.08, turn: 2, root: CENTRE },
      { name: 'reef-flower-1', kind: 'flower', colors: ['#a9a8ea', '#dedcff', '#f6c37a', PLUM_INK], ...sway, wiggle: { ...stem, period: 9 } },
      { name: 'reef-flower-2', kind: 'flower', colors: ['#c3a0e6', '#f0dcff', '#f6c37a', PLUM_INK], ...sway, wiggle: { ...stem, period: 11 } },
      { name: 'reef-flower-3', kind: 'flower', colors: ['#8fa6e0', '#d3dfff', '#f6c37a', PLUM_INK], ...sway, wiggle: { ...stem, period: 10 } },
      { name: 'reef-flower-4', kind: 'flower', colors: ['#c3a0e6', '#f0dcff', '#f6c37a', PLUM_INK], ...sway, wiggle: { ...stem, period: 12 } },
      { name: 'reef-flower-5', kind: 'flower', colors: ['#a9a8ea', '#dedcff', '#f6c37a', PLUM_INK], ...sway, wiggle: { ...stem, period: 9.5 } },
    ],
  },
  {
    // Only its curtain is drawn so far: the section keeps the plain dark water.
    id: 'systems',
    water: ['#0b2d39', '#0b2d39', '#0b2d39'],
    muted: '#9bbac2',
    accent: '#c85235',
    curtain: {
      name: 'systems-curtain', cycles: 1.3, phase: 1.1, amp: 0.16, bunch: 4.4, period: 40,
      fills: [
        { at: 0.18, color: '#7d74a8', low: '#3d6f86' },
        { at: 0.34, color: '#3f7f90', low: '#1d5867' },
        { at: 0.56, color: '#1d5c6b', low: '#0b2d39' },
      ],
      ink: { from: 0.18, to: 0.84, count: 24, color: '#071f2a', width: 2, fade: [0.95, 0.85, 0.8, 0.7, 0.45, 0.2] },
    },
    riders: [
      { name: 'systems-dart-1', kind: 'dart', colors: LIME, ...swim, period: 16, reach: 0.2, level: 0.28, start: 0.24, crossing: 105, wiggle: { ...tail, still: 1, period: 1.2 } },
      { name: 'systems-dart-2', kind: 'dart', colors: LIME, ...swim, period: 14, reach: 0.2, level: 0.46, start: 0.71, crossing: 88, wiggle: { ...tail, still: 1, period: 1.1 } },
      { name: 'systems-dart-3', kind: 'dart', colors: CORAL, ...swim, period: 18, reach: 0.2, level: 0.33, start: 0.52, crossing: 120, wiggle: { ...tail, still: 1, period: 1.4 } },
    ],
  },
];

export const sceneOf = (id: string) => scenes.find((scene) => scene.id === id)!;

export interface Glint {
  x: number;
  y: number;
  /** Shares of the box's width and height. */
  length: number;
  thickness: number;
  light: number;
}

/** The same patches every time: a fixed seed keeps the page and the canvas alike. */
export function placeGlints({ count }: Glints): Glint[] {
  let seed = 7;
  const next = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  return Array.from({ length: count }, (_, i) => {
    // Row by row, from wide patches that run into each other to small ones far apart.
    const depth = ((i + next()) / count) ** 1.25;
    const x = next() * 1.1 - 0.05;
    const centre = Math.exp(-(((x - 0.56) / 0.34) ** 2));
    return {
      x,
      y: 0.02 + depth * 0.84,
      length: (0.09 + 0.15 * next()) * (1 - 0.72 * depth),
      thickness: (0.09 + 0.1 * next()) * (1 - 0.72 * depth),
      light: (0.3 + 0.35 * next()) * (0.35 + 0.65 * centre) * (1 - 0.7 * depth),
    };
  });
}

/** How strong each line of ink is, and how strong at the sides of the page. */
export function inkLevels({ from, to, count, fade, pack = 1, margins = 0 }: Ink) {
  return Array.from({ length: count }, (_, i) => {
    const share = count > 1 ? i / (count - 1) : 0;
    const step = share * (fade.length - 1);
    const low = Math.min(Math.floor(step), fade.length - 2);
    const middle = fade[low] + (fade[low + 1] - fade[low]) * (step - low);
    return { v: from + (to - from) * share ** pack, middle, side: Math.max(middle, margins) };
  });
}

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
