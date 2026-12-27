import type { CreatureKind } from './creatures';
import type { PropKind } from './props';

/**
 * Art direction. Heights and wave amplitudes are fractions of the screen
 * height, x positions fractions of its width, sizes fractions of the scene unit.
 */
export interface BandDef {
  /** Resting height of the edge; 0 is the top of the screen. */
  y: number;
  slope?: number;
  /** [amplitude, frequency, phase] */
  wave: [number, number, number];
  swell: [number, number, number];
  /** Distance between ink lines. */
  gap?: number;
  /** Wash from left to right. */
  colors: [string, string];
  speed?: number;
}

export interface SwirlDef {
  x: number;
  y: number;
  r: number;
  /** Radians the water is wound up at the centre. */
  turn: number;
}

export interface CreatureDef {
  kind: CreatureKind;
  band: number;
  x: number;
  /** Distance under the band's edge. */
  depth: number;
  size: number;
  color: string;
  facing?: 1 | -1;
  angle?: number;
  alpha?: number;
}

export interface PropDef {
  kind: PropKind;
  /** Stands behind the edge of the next band, and sinks behind it on exit. -1 is the horizon. */
  band: number;
  x: number;
  size: number;
  lift?: number;
  color?: string;
  flip?: boolean;
}

export interface BoatDef {
  band: number;
  x: number;
  depth: number;
  size: number;
  facing?: 1 | -1;
  kind?: 'boat' | 'trawler';
  /** Stays about where it is instead of sailing on. */
  moored?: boolean;
}

export interface JellyDef {
  band: number;
  x: number;
  /** Height on the screen. */
  y: number;
  size: number;
  color?: string;
}

export interface SkyDef {
  /** Wash from the top down to the horizon. */
  colors: [string, string];
  clouds: { x: number; y: number; size: number; speed: number; color: string }[];
  gulls: { x: number; y: number; size: number }[];
}

export interface SceneDef {
  ink: string;
  bands: [BandDef, BandDef, BandDef, BandDef, BandDef, BandDef];
  swirls?: SwirlDef[];
  /** Seen above band 0 when that band rests below the top of the screen. */
  sky?: SkyDef;
  jellies?: JellyDef[];
  /** Under the ink lines. Same slot in two scenes = one creature that morphs. */
  shadows: CreatureDef[];
  /** Over the ink lines. */
  fish: CreatureDef[];
  boats: BoatDef[];
  props: PropDef[];
}

const shadow = (
  kind: CreatureKind, band: number, x: number, depth: number, size: number, color: string,
  rest: Partial<CreatureDef> = {},
): CreatureDef => ({ kind, band, x, depth, size, color, alpha: 0.82, ...rest });

const minnow = (
  band: number, x: number, depth: number, size: number, color: string, facing: 1 | -1 = 1,
): CreatureDef => ({ kind: 'minnow', band, x, depth, size, color, facing });

const boat = (band: number, x: number, depth: number, size: number, facing: 1 | -1 = 1): BoatDef =>
  ({ band, x, depth, size, facing });

/** Above the water: clouds and gulls, a fishing boat, jellyfish just below. */
const beginning: SceneDef = {
  ink: '#1c3a4c',
  sky: {
    colors: ['#a4cde0', '#dcefe2'],
    clouds: [
      { x: 0.6, y: 0.47, size: 0.42, speed: 0.004, color: '#f7e3cd' },
      { x: 0.16, y: 0.46, size: 0.36, speed: 0.005, color: '#fbead2' },
      { x: 0.93, y: 0.35, size: 0.46, speed: 0.008, color: '#fdf3dd' },
      { x: 0.08, y: 0.395, size: 0.3, speed: 0.01, color: '#fdf3dd' },
      { x: 0.7, y: 0.16, size: 0.3, speed: 0.014, color: '#fff9ea' },
    ],
    gulls: [{ x: 0.56, y: 0.37, size: 0.05 }, { x: 0.64, y: 0.4, size: 0.038 }, { x: 0.86, y: 0.13, size: 0.045 }],
  },
  bands: [
    { y: 0.5, wave: [0.003, 1.6, 0.5], swell: [0.002, 3.1, 0], gap: 0.017, colors: ['#6fb0c4', '#7dbdc6'], speed: 0.5 },
    { y: 0.55, wave: [0.01, 1.3, 1.2], swell: [0.005, 2.6, 2], gap: 0.022, colors: ['#4f97b5', '#5aa2b8'], speed: 0.5 },
    { y: 0.61, wave: [0.022, 1.05, 3.4], swell: [0.009, 2.2, 1], gap: 0.027, colors: ['#3d82a8', '#4a8fae'], speed: 0.45 },
    { y: 0.675, wave: [0.034, 0.9, 5.2], swell: [0.012, 1.9, 4], colors: ['#5f88b4', '#3f749f'], speed: 0.4 },
    { y: 0.74, wave: [0.036, 0.8, 1.1], swell: [0.014, 1.8, 3], gap: 0.042, colors: ['#3f9a98', '#3a8a9c'] },
    { y: 0.94, wave: [0.022, 0.9, 3.6], swell: [0.008, 2.1, 0], colors: ['#24527a', '#2a5f84'] },
  ],
  shadows: [],
  fish: [],
  boats: [
    { ...boat(1, 0.62, 0.012, 0.21, -1), kind: 'trawler', moored: true },
    boat(0, 0.2, 0.012, 0.055),
  ],
  jellies: [
    { band: 4, x: 0.15, y: 0.845, size: 0.2, color: '#d9d6f2' },
    { band: 4, x: 0.33, y: 0.81, size: 0.12 },
    { band: 4, x: 0.52, y: 0.865, size: 0.13, color: '#d9d6f2' },
    { band: 4, x: 0.7, y: 0.83, size: 0.11 },
    { band: 4, x: 0.85, y: 0.855, size: 0.22, color: '#cfe9ee' },
  ],
  props: [
    { kind: 'island', band: -1, x: 0.86, size: 0.42, lift: -0.012 },
    { kind: 'kelp', band: 4, x: 0.02, size: 0.2 },
    { kind: 'kelp', band: 4, x: 0.98, size: 0.17 },
  ],
};

/** Pale water for the text, then coral swells with a lighthouse, and whales. */
const lighthouse: SceneDef = {
  ink: '#1d3a47',
  bands: [
    { y: -0.1, slope: 0.05, wave: [0.03, 0.6, 2.4], swell: [0.012, 1.6, 1], colors: ['#b4dcd8', '#8fc8cf'] },
    { y: 0.24, slope: 0.06, wave: [0.05, 0.62, 4.4], swell: [0.015, 1.5, 2], colors: ['#cfe6d3', '#a3d0c3'] },
    { y: 0.5, slope: 0.04, wave: [0.05, 0.66, 4.9], swell: [0.018, 1.4, 5], colors: ['#9ccbd0', '#6ba6bd'] },
    { y: 0.65, wave: [0.045, 0.75, 5.7], swell: [0.018, 1.6, 2], colors: ['#f6bda6', '#ee9c88'], gap: 0.026 },
    { y: 0.745, wave: [0.04, 0.8, 1], swell: [0.016, 1.8, 3], colors: ['#ea8570', '#dd6a5c'], gap: 0.026 },
    { y: 0.835, wave: [0.035, 0.8, 2.6], swell: [0.012, 2.1, 0], colors: ['#3f7896', '#2d5f80'] },
  ],
  shadows: [
    shadow('whale', 5, 0.24, 0.085, 0.46, '#17405a', { facing: -1, alpha: 0.92 }),
    shadow('whale', 4, 0.72, 0.03, 0.4, '#24495e', { facing: -1, alpha: 0.92 }),
    shadow('fish', 5, 0.62, 0.1, 0.17, '#1d4c69', { facing: -1 }),
    shadow('fish', 5, 0.86, 0.09, 0.21, '#1d4c69', { facing: -1 }),
    shadow('fish', 2, 0.9, 0.06, 0.2, '#3f7f97', { facing: -1 }),
  ],
  fish: [],
  boats: [boat(3, 0.5, 0.03, 0.1)],
  props: [{ kind: 'lighthouse', band: 3, x: 0.86, size: 0.3, lift: 0.005 }],
};

/** A busy harbour: pale water, shipping lanes, pink shallows, rooftops in front. */
const harbour: SceneDef = {
  ink: '#1f3645',
  bands: [
    { y: -0.1, wave: [0.03, 0.7, 1], swell: [0.012, 1.6, 0], colors: ['#cfe7ea', '#b3d8df'] },
    { y: 0.33, wave: [0.04, 0.7, 2.2], swell: [0.015, 1.4, 2], colors: ['#c2dfdc', '#a4cfd2'] },
    { y: 0.56, wave: [0.034, 0.8, 3.6], swell: [0.014, 1.7, 1], colors: ['#9cc0ae', '#83b0a4'] },
    { y: 0.68, wave: [0.03, 0.9, 5.4], swell: [0.014, 1.9, 4], colors: ['#3b7285', '#2c5f78'], gap: 0.026 },
    { y: 0.785, wave: [0.03, 0.85, 1.4], swell: [0.014, 1.8, 3], colors: ['#e58a94', '#d97399'], gap: 0.024 },
    { y: 0.875, wave: [0.026, 0.9, 3], swell: [0.01, 2.1, 0], colors: ['#c25f98', '#a94c8d'], gap: 0.024 },
  ],
  shadows: [
    shadow('fish', 3, 0.1, 0.06, 0.24, '#1f3f5a'),
    shadow('fish', 2, 0.52, 0.06, 0.22, '#527f78'),
    shadow('fish', 3, 0.72, 0.065, 0.2, '#1f3f5a'),
    shadow('fish', 2, 0.24, 0.055, 0.2, '#527f78'),
    shadow('fish', 4, 0.8, 0.045, 0.18, '#5f7fb0'),
  ],
  fish: [
    minnow(4, 0.34, 0.03, 0.07, '#f2df4e'), minnow(4, 0.46, 0.055, 0.07, '#f2df4e'),
    minnow(4, 0.6, 0.035, 0.07, '#f2df4e'), minnow(4, 0.96, 0.05, 0.07, '#f2df4e'),
    minnow(5, 0.56, 0.035, 0.075, '#f2df4e'), minnow(5, 0.4, 0.045, 0.07, '#f2df4e'),
  ],
  boats: [boat(3, 0.24, 0.015, 0.11), boat(3, 0.62, 0.02, 0.1), boat(3, 0.88, 0.055, 0.1)],
  props: [
    { kind: 'island', band: 2, x: 0.9, size: 0.27, lift: 0.01 },
    { kind: 'block', band: 5, x: 0.72, size: 0.22, color: '#f0cf5b' },
    { kind: 'town', band: 5, x: 0.5, size: 0.26 },
    { kind: 'town', band: 5, x: 0.08, size: 0.42 },
    { kind: 'town', band: 5, x: 0.94, size: 0.38 },
  ],
};

/** Great breakers, with ships that have to hold steady between them. */
const breakers: SceneDef = {
  ink: '#1d3029',
  bands: [
    { y: -0.1, slope: 0.08, wave: [0.03, 0.8, 0], swell: [0.012, 1.8, 0], colors: ['#33705f', '#4b8a6d'] },
    { y: 0.17, slope: 0.12, wave: [0.05, 0.8, 1.4], swell: [0.018, 1.7, 2], colors: ['#3f8069', '#2f6c62'] },
    { y: 0.52, slope: 0.12, wave: [0.03, 0.8, 2.6], swell: [0.018, 1.7, 1], colors: ['#c3d3a6', '#a9c79b'] },
    { y: 0.7, slope: 0.12, wave: [0.05, 0.9, 5.4], swell: [0.02, 2, 4], colors: ['#4f9079', '#3b7f72'] },
    { y: 0.83, slope: 0.08, wave: [0.05, 0.9, 1.4], swell: [0.018, 1.9, 3], colors: ['#2f6b62', '#2c6461'] },
    { y: 0.96, wave: [0.04, 0.9, 3.6], swell: [0.012, 2.1, 0], colors: ['#22504f', '#1f4a4e'] },
  ],
  shadows: [
    shadow('whale', 0, 0.72, 0.18, 0.4, '#6a5470', { facing: -1 }),
    shadow('fish', 3, 0.7, 0.08, 0.26, '#2c5f58', { facing: -1 }),
    shadow('fish', 4, 0.9, 0.07, 0.28, '#21494a', { facing: -1 }),
    shadow('fish', 0, 0.9, 0.26, 0.24, '#2a5a50', { facing: -1 }),
  ],
  fish: [],
  boats: [boat(0, 0.6, 0.17, 0.1), boat(3, 0.62, 0.05, 0.12), boat(4, 0.86, 0.03, 0.12, -1), boat(0, 0.93, 0.15, 0.09, -1)],
  props: [0.02, 0.18, 0.34, 0.5, 0.66, 0.82, 0.98].map((x) => ({ kind: 'curl', band: 1, x, size: 0.3 })),
};

/** Pink shallows: squid overhead, dandelions of the deep. */
const pink: SceneDef = {
  ink: '#4a1f45',
  bands: [
    { y: -0.1, slope: 0.03, wave: [0.03, 0.7, 1.4], swell: [0.01, 1.6, 0], colors: ['#d2609f', '#8b4a97'] },
    { y: 0.31, slope: 0.03, wave: [0.06, 0.95, 5.3], swell: [0.014, 1.6, 2], colors: ['#f3ab86', '#ee8583'], gap: 0.034 },
    { y: 0.5, slope: 0.05, wave: [0.055, 0.95, 5.5], swell: [0.012, 1.5, 1], colors: ['#fbd3e0', '#f48cc0'], gap: 0.6 },
    { y: 0.75, wave: [0.05, 0.9, 4.1], swell: [0.014, 1.7, 4], colors: ['#ee86b8', '#e46cb2'] },
    { y: 0.87, wave: [0.04, 0.85, 5], swell: [0.012, 1.8, 3], colors: ['#cf5da6', '#d565ae'] },
    { y: 0.96, wave: [0.04, 0.8, 5.2], swell: [0.01, 2, 0], colors: ['#8d3474', '#a3408a'] },
  ],
  shadows: [
    shadow('squid', 0, 0.42, 0.24, 0.38, '#51324f', { facing: -1 }),
    shadow('squid', 0, 0.06, 0.2, 0.32, '#51324f', { facing: -1 }),
    shadow('squid', 0, 0.9, 0.31, 0.36, '#4a2d4c', { facing: -1 }),
    shadow('squid', 0, 0.72, 0.17, 0.24, '#51324f', { facing: -1 }),
  ],
  fish: [
    minnow(1, 0.04, 0.07, 0.1, '#f2df4e'), minnow(1, 0.27, 0.06, 0.09, '#f2df4e', -1),
    minnow(1, 0.38, 0.12, 0.1, '#f2df4e', -1), minnow(1, 0.53, 0.07, 0.09, '#f2df4e', -1),
    minnow(1, 0.83, 0.08, 0.1, '#f2df4e'), minnow(3, 0.2, 0.06, 0.13, '#a9c840'),
    minnow(3, 0.57, 0.05, 0.11, '#a9c840', -1), minnow(4, 0.8, 0.04, 0.12, '#a9c840'),
  ],
  boats: [],
  props: [0.05, 0.14, 0.26, 0.38, 0.5, 0.64, 0.78, 0.92].map((x, i) => ({
    kind: 'dandelion', band: 2, x, size: 0.24 + (i % 3) * 0.025,
  })),
};

/** The sea bed: a row of anemones and a starfish. */
const seabed: SceneDef = {
  ink: '#1a2f45',
  bands: [
    { y: -0.1, wave: [0.03, 0.8, 1], swell: [0.01, 1.7, 0], colors: ['#2f6f98', '#2c6390'] },
    { y: 0.24, wave: [0.045, 0.8, 2.8], swell: [0.014, 1.6, 2], colors: ['#358a9e', '#2f7f9c'] },
    { y: 0.44, wave: [0.05, 0.85, 4.4], swell: [0.014, 1.7, 1], colors: ['#46a39c', '#3a9698'] },
    { y: 0.62, wave: [0.045, 0.9, 5.8], swell: [0.014, 1.8, 4], colors: ['#66b79c', '#52a998'] },
    { y: 0.86, wave: [0.03, 0.9, 1], swell: [0.012, 2, 3], colors: ['#4f7f9a', '#46708f'] },
    { y: 0.95, wave: [0.025, 0.9, 3], swell: [0.01, 2.1, 0], colors: ['#5b4a80', '#6a4c86'] },
  ],
  shadows: [
    shadow('ancient', 0, 0.78, 0.23, 0.42, '#235a77', { facing: -1 }),
    shadow('fish', 0, 0.62, 0.17, 0.2, '#214f78', { facing: -1 }),
    shadow('fish', 2, 0.62, 0.1, 0.24, '#2c7480', { facing: -1 }),
  ],
  fish: [
    minnow(0, 0.7, 0.22, 0.065, '#b7e0e4', -1), minnow(0, 0.76, 0.26, 0.07, '#b7e0e4', -1),
    minnow(1, 0.64, 0.06, 0.065, '#b7e0e4', -1), minnow(1, 0.93, 0.13, 0.07, '#b7e0e4', -1),
    minnow(2, 0.88, 0.08, 0.07, '#f2df4e', -1), minnow(2, 0.7, 0.13, 0.075, '#f2df4e', -1),
  ],
  boats: [],
  props: [
    { kind: 'starfish', band: 4, x: 0.34, size: 0.13, lift: 0.012 },
    { kind: 'starfish', band: 4, x: 0.86, size: 0.15, lift: 0.016 },
    { kind: 'anemone', band: 3, x: 0.06, size: 0.3 },
    { kind: 'anemone', band: 3, x: 0.25, size: 0.33, color: '#7c4a8c' },
    { kind: 'anemone', band: 3, x: 0.44, size: 0.3 },
    { kind: 'anemone', band: 3, x: 0.62, size: 0.34, color: '#7c4a8c' },
    { kind: 'anemone', band: 3, x: 0.78, size: 0.31 },
    { kind: 'anemone', band: 3, x: 0.95, size: 0.35, color: '#7c4a8c' },
  ],
};

/** Night currents, thick with squid. */
const night: SceneDef = {
  ink: '#171b3d',
  bands: [
    { y: -0.1, slope: 0.1, wave: [0.05, 0.8, 1], swell: [0.015, 1.7, 0], colors: ['#4553a8', '#3b4391'] },
    { y: 0.2, slope: 0.1, wave: [0.13, 0.95, 2.6], swell: [0.02, 1.5, 2], colors: ['#3f6fae', '#454a9c'] },
    { y: 0.4, slope: -0.05, wave: [0.14, 0.9, 4], swell: [0.02, 1.6, 1], colors: ['#35809a', '#3c62a0'] },
    { y: 0.6, slope: -0.05, wave: [0.11, 0.85, 5.3], swell: [0.02, 1.7, 4], colors: ['#3f4f9b', '#33709a'] },
    { y: 0.79, wave: [0.07, 0.85, 1], swell: [0.018, 1.8, 3], colors: ['#373b80', '#2f5688'] },
    { y: 0.93, wave: [0.05, 0.9, 3], swell: [0.012, 2.1, 0], colors: ['#28295f', '#273f6e'] },
  ],
  swirls: [{ x: 0.76, y: 0.42, r: 0.26, turn: 2 }],
  shadows: [
    shadow('squid', 0, 0.88, 0.2, 0.3, '#38265c', { facing: -1 }), shadow('squid', 1, 0.64, 0.12, 0.34, '#3a2860', { facing: -1 }),
    shadow('squid', 3, 0.9, 0.1, 0.32, '#38265c', { facing: -1 }), shadow('squid', 3, 0.58, 0.1, 0.3, '#33245a', { facing: -1 }),
    shadow('squid', 2, 0.72, 0.1, 0.28, '#2c3568', { facing: -1 }), shadow('squid', 4, 0.73, 0.06, 0.26, '#271d4c', { facing: -1 }),
    shadow('squid', 4, 0.2, 0.07, 0.28, '#271d4c', { facing: -1 }),
  ],
  fish: [],
  boats: [boat(0, 0.7, 0.16, 0.09, -1), boat(2, 0.55, 0.03, 0.1, -1)],
  props: [],
};

/** Home water: a green island, a whirlpool and something very old below. */
const home: SceneDef = {
  ink: '#143a35',
  bands: [
    { y: -0.1, wave: [0.03, 0.7, 2], swell: [0.012, 1.7, 0], colors: ['#2f9390', '#74c59b'] },
    { y: 0.26, slope: -0.04, wave: [0.05, 0.7, 3.2], swell: [0.018, 1.5, 2], colors: ['#3aa096', '#8fd0a0'] },
    { y: 0.48, wave: [0.055, 0.75, 4.6], swell: [0.018, 1.6, 1], colors: ['#2f8f92', '#5cb598'] },
    { y: 0.65, wave: [0.055, 0.8, 6], swell: [0.018, 1.8, 4], colors: ['#2a7f8c', '#46a494'] },
    { y: 0.81, wave: [0.045, 0.85, 1.4], swell: [0.016, 1.8, 3], colors: ['#236c80', '#35908c'] },
    { y: 0.94, wave: [0.035, 0.9, 3], swell: [0.012, 2.1, 0], colors: ['#1c566e', '#28757d'] },
  ],
  swirls: [{ x: 0.6, y: 0.8, r: 0.24, turn: 4.2 }],
  shadows: [
    shadow('ancient', 1, 0.92, 0.17, 0.5, '#2c7566', { facing: -1, angle: 1.15 }),
    shadow('whale', 0, 0.6, 0.2, 0.36, '#1f6a70', { facing: -1 }),
    shadow('fish', 3, 0.74, 0.1, 0.24, '#1f5f70', { facing: -1 }),
    shadow('fish', 4, 0.44, 0.08, 0.22, '#1a5068', { facing: -1 }),
  ],
  fish: [],
  boats: [boat(0, 0.86, 0.17, 0.085, -1), boat(4, 0.8, 0.03, 0.11, -1)],
  props: [{ kind: 'island', band: 1, x: 0.68, size: 0.4, lift: 0.02 }],
};

export const scenes = { beginning, lighthouse, harbour, breakers, pink, seabed, night, home };
export type SceneId = keyof typeof scenes;
