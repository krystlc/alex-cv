export type SlideType =
  | 'intro'
  | 'experience'
  | 'skills'
  | 'projects'
  | 'principles'
  | 'education'
  | 'contact';

export type Palette = {
  water: string;
  foam: string;
  ink: string;
  accent: string;
};

type WavePatternBase = {
  frequency: number;
  amplitude: number;
  strength: number;
};

export type WavePattern =
  | (WavePatternBase & {
      kind: 'flow';
      direction: number;
    })
  | (WavePatternBase & {
      kind: 'swirl';
      origin: [number, number];
      curl: number;
    })
  | (WavePatternBase & {
      kind: 'converge';
      origin: [number, number];
      curvature: number;
    })
  | (WavePatternBase & {
      kind: 'cross';
      firstDirection: number;
      secondDirection: number;
    });

export type WaveLayerRole = 'background' | 'midground' | 'foreground';

export type WaveLayerPalette = {
  fill: string;
  line: string;
  accent?: string;
};

export type WaveMask =
  | { kind: 'full' }
  | {
      kind: 'ellipse';
      origin: [number, number];
      radius: [number, number];
      feather: number;
    }
  | {
      kind: 'band';
      origin: [number, number];
      direction: number;
      width: number;
      feather: number;
    }
  | {
      kind: 'side';
      side: 'left' | 'right' | 'top' | 'bottom';
      softness: number;
    };

export type WaveLayerMotion = {
  phase?: number;
  displacement?: number;
  parallax?: number;
};

export type WaveLayerRelation = {
  sourceId: string;
  directionOffset?: number;
  speedMultiplier?: number;
  phaseOffset?: number;
  frequencyMultiplier?: number;
  amplitudeMultiplier?: number;
};

export type WaveLayerConfig = {
  id: string;
  role: WaveLayerRole;
  depth: number;
  palette: WaveLayerPalette;
  opacity: number;
  lineDensity: number;
  lineThickness: number;
  lineOpacity: number;
  jitter: number;
  speed: number;
  motion?: WaveLayerMotion;
  relation?: WaveLayerRelation;
  patterns: WavePattern[];
  mask?: WaveMask;
  occludes?: boolean;
  edgeOpacity?: number;
};

export type WaveConfig = WaveLayerConfig[];

export type LayerKind =
  | 'fish'
  | 'whale'
  | 'boat'
  | 'island'
  | 'plant'
  | 'building';

export type SlideLayer = {
  id: string;
  kind: LayerKind;
  position: [number, number];
  scale: number;
  opacity?: number;
  drift?: number;
  speed?: number;
  phase?: number;
  rotation?: number;
  skew?: number;
  depth?: number;
  occlusion?: number;
  currentSource?: string;
  flip?: boolean;
};

export type SlideContent = {
  eyebrow: string;
  title: string;
  body: string;
  bullets?: string[];
};

export type SlideDefinition = {
  id: string;
  navLabel: string;
  type: SlideType;
  palette: Palette;
  waves: WaveConfig;
  layers: SlideLayer[];
  content: SlideContent;
};

export const palettes = {
  harbor: {
    water: '#6f9990',
    foam: '#c5d2ae',
    ink: '#26393a',
    accent: '#d98270',
  },
  deepTide: {
    water: '#516f7b',
    foam: '#b7c4b0',
    ink: '#263b47',
    accent: '#d69b77',
  },
  kelpForest: {
    water: '#719b83',
    foam: '#d8d99b',
    ink: '#293e38',
    accent: '#d88a55',
  },
  coralCurrent: {
    water: '#b77f86',
    foam: '#e4b6a7',
    ink: '#493e52',
    accent: '#d7c45f',
  },
  moonlitWater: {
    water: '#69768b',
    foam: '#c3d1bd',
    ink: '#303848',
    accent: '#e1ad68',
  },
  lavenderTide: {
    water: '#817890',
    foam: '#d1c6bb',
    ink: '#403848',
    accent: '#e58c76',
  },
  openWater: {
    water: '#5e8b83',
    foam: '#d7d9ad',
    ink: '#243b3d',
    accent: '#e0a15f',
  },
} satisfies Record<string, Palette>;

function waveLayer(
  id: string,
  role: WaveLayerRole,
  basePalette: Palette,
  config: Omit<WaveLayerConfig, 'id' | 'role' | 'palette'>,
  layerPalette: Partial<WaveLayerPalette> = {},
): WaveLayerConfig {
  return {
    ...config,
    id,
    role,
    palette: {
      fill: layerPalette.fill ?? basePalette.water,
      line: layerPalette.line ?? basePalette.ink,
      accent: layerPalette.accent ?? basePalette.accent,
    },
  };
}

export const waveConfigs = {
  harbor: [
    waveLayer('harbor-deep', 'background', palettes.harbor, {
      depth: -0.2,
      opacity: 0.92,
      lineDensity: 13,
      lineThickness: 0.18,
      lineOpacity: 0.32,
      jitter: 0.035,
      speed: 0.75,
      patterns: [{ kind: 'flow', direction: 0, frequency: 5, amplitude: 0.08, strength: 1 }],
      mask: { kind: 'full' },
    }),
    waveLayer('harbor-surface', 'foreground', palettes.harbor, {
      depth: 0.24,
      opacity: 0.92,
      lineDensity: 9,
      lineThickness: 0.17,
      lineOpacity: 0.38,
      jitter: 0.025,
      speed: 0.52,
      patterns: [{ kind: 'flow', direction: 0.08, frequency: 3.1, amplitude: 0.1, strength: 1 }],
      relation: { sourceId: 'harbor-deep', directionOffset: -0.22, speedMultiplier: 0.78, phaseOffset: 0.8, frequencyMultiplier: 0.9, amplitudeMultiplier: 1.08 },
      mask: { kind: 'band', origin: [0, -0.45], direction: 0.03, width: 0.65, feather: 0.1 },
      occludes: true,
    }, { fill: '#b9c99e', line: '#3e5d55' }),
  ],
  deepTide: [
    waveLayer('deep-tide-current', 'background', palettes.deepTide, {
      depth: -0.2,
      opacity: 0.92,
      lineDensity: 9,
      lineThickness: 0.21,
      lineOpacity: 0.36,
      jitter: 0.04,
      speed: 0.55,
      patterns: [{ kind: 'flow', direction: Math.PI / 2, frequency: 2.8, amplitude: 0.09, strength: 0.86 }],
      mask: { kind: 'full' },
    }),
    waveLayer('deep-tide-vortex', 'midground', palettes.deepTide, {
      depth: 0.02,
      opacity: 0.84,
      lineDensity: 8,
      lineThickness: 0.18,
      lineOpacity: 0.34,
      jitter: 0.035,
      speed: 0.42,
      patterns: [{ kind: 'swirl', origin: [-0.48, 0.05], frequency: 2.2, amplitude: 0.08, strength: 1, curl: 0.78 }],
      mask: { kind: 'ellipse', origin: [-0.45, 0.05], radius: [0.9, 1.1], feather: 0.1 },
    }, { fill: '#5c647e', line: '#323b55' }),
    waveLayer('deep-tide-surface', 'foreground', palettes.deepTide, {
      depth: 0.24,
      opacity: 0.94,
      lineDensity: 8,
      lineThickness: 0.18,
      lineOpacity: 0.38,
      jitter: 0.025,
      speed: 0.48,
      patterns: [{ kind: 'flow', direction: -0.12, frequency: 3.2, amplitude: 0.09, strength: 1 }],
      relation: { sourceId: 'deep-tide-current', directionOffset: -0.3, speedMultiplier: 0.9, phaseOffset: 1.1, frequencyMultiplier: 0.92, amplitudeMultiplier: 1.12 },
      mask: { kind: 'band', origin: [0.25, 0.28], direction: -0.12, width: 0.55, feather: 0.09 },
      occludes: true,
    }, { fill: '#b6c49e', line: '#46564c' }),
  ],
  kelpForest: [
    waveLayer('kelp-deep', 'background', palettes.kelpForest, {
      depth: -0.2,
      opacity: 0.92,
      lineDensity: 13,
      lineThickness: 0.16,
      lineOpacity: 0.3,
      jitter: 0.045,
      speed: 0.78,
      patterns: [{ kind: 'flow', direction: Math.PI / 2, frequency: 4.5, amplitude: 0.06, strength: 0.64 }],
      mask: { kind: 'full' },
    }),
    waveLayer('kelp-vortex', 'midground', palettes.kelpForest, {
      depth: 0.02,
      opacity: 0.84,
      lineDensity: 8,
      lineThickness: 0.18,
      lineOpacity: 0.34,
      jitter: 0.035,
      speed: 0.55,
      patterns: [{ kind: 'swirl', origin: [-0.48, -0.1], frequency: 2.4, amplitude: 0.07, strength: 1, curl: 1.1 }],
      mask: { kind: 'ellipse', origin: [-0.48, -0.1], radius: [0.72, 0.95], feather: 0.11 },
    }, { fill: '#4f827c', line: '#2f5957' }),
    waveLayer('kelp-foam', 'foreground', palettes.kelpForest, {
      depth: 0.24,
      opacity: 0.94,
      lineDensity: 9,
      lineThickness: 0.17,
      lineOpacity: 0.34,
      jitter: 0.025,
      speed: 0.62,
      patterns: [{ kind: 'flow', direction: 0.1, frequency: 3.1, amplitude: 0.1, strength: 1 }],
      relation: { sourceId: 'kelp-deep', directionOffset: -0.38, speedMultiplier: 1.08, phaseOffset: 0.55, frequencyMultiplier: 0.9, amplitudeMultiplier: 1.1 },
      mask: { kind: 'band', origin: [0, -0.58], direction: 0.1, width: 0.42, feather: 0.09 },
      occludes: true,
    }, { fill: '#d7d99b', line: '#4d6254' }),
  ],
  coralCurrent: [
    waveLayer('coral-cross-current', 'background', palettes.coralCurrent, {
      depth: -0.2,
      opacity: 0.94,
      lineDensity: 11,
      lineThickness: 0.19,
      lineOpacity: 0.3,
      jitter: 0.05,
      speed: 0.64,
      patterns: [{ kind: 'cross', firstDirection: 0.25, secondDirection: 2.45, frequency: 4.5, amplitude: 0.08, strength: 1 }],
      mask: { kind: 'full' },
    }),
    waveLayer('coral-pink-surface', 'foreground', palettes.coralCurrent, {
      depth: 0.24,
      opacity: 0.9,
      lineDensity: 8,
      lineThickness: 0.18,
      lineOpacity: 0.35,
      jitter: 0.025,
      speed: 0.48,
      patterns: [{ kind: 'flow', direction: 0.04, frequency: 3.2, amplitude: 0.09, strength: 1 }],
      relation: { sourceId: 'coral-cross-current', directionOffset: 0.28, speedMultiplier: 0.82, phaseOffset: 1.35, frequencyMultiplier: 0.88, amplitudeMultiplier: 1.06 },
      mask: { kind: 'band', origin: [0, 0.55], direction: 0.02, width: 0.5, feather: 0.1 },
      occludes: true,
    }, { fill: '#e2a8a4', line: '#684959' }),
  ],
  moonlitWater: [
    waveLayer('moonlit-current', 'background', palettes.moonlitWater, {
      depth: -0.2,
      opacity: 0.92,
      lineDensity: 10,
      lineThickness: 0.2,
      lineOpacity: 0.32,
      jitter: 0.03,
      speed: 0.46,
      patterns: [{ kind: 'flow', direction: 0, frequency: 3.5, amplitude: 0.08, strength: 0.45 }, { kind: 'converge', origin: [0, 0.05], frequency: 2.6, amplitude: 0.08, strength: 0.65, curvature: 0.72 }],
      mask: { kind: 'full' },
    }),
    waveLayer('moonlit-crest', 'foreground', palettes.moonlitWater, {
      depth: 0.24,
      opacity: 0.95,
      lineDensity: 8,
      lineThickness: 0.2,
      lineOpacity: 0.4,
      jitter: 0.02,
      speed: 0.42,
      patterns: [{ kind: 'converge', origin: [0.5, 0.05], frequency: 2.4, amplitude: 0.09, strength: 1, curvature: 0.8 }],
      relation: { sourceId: 'moonlit-current', directionOffset: -0.18, speedMultiplier: 1.12, phaseOffset: 0.7, frequencyMultiplier: 0.92, amplitudeMultiplier: 1.08 },
      mask: { kind: 'band', origin: [0.35, 0], direction: -0.28, width: 0.58, feather: 0.09 },
      occludes: true,
    }, { fill: '#c9d0ad', line: '#4b5c58' }),
  ],
  lavenderTide: [
    waveLayer('lavender-vortex', 'background', palettes.lavenderTide, {
      depth: -0.2,
      opacity: 0.94,
      lineDensity: 9,
      lineThickness: 0.21,
      lineOpacity: 0.34,
      jitter: 0.045,
      speed: 0.76,
      patterns: [{ kind: 'swirl', origin: [-0.55, 0.05], frequency: 2.8, amplitude: 0.08, strength: 0.68, curl: 1.05 }, { kind: 'flow', direction: 2.6, frequency: 3, amplitude: 0.08, strength: 0.38 }],
      mask: { kind: 'full' },
    }),
    waveLayer('lavender-pink-band', 'foreground', palettes.lavenderTide, {
      depth: 0.24,
      opacity: 0.9,
      lineDensity: 8,
      lineThickness: 0.19,
      lineOpacity: 0.38,
      jitter: 0.025,
      speed: 0.5,
      patterns: [{ kind: 'flow', direction: 0.08, frequency: 3, amplitude: 0.09, strength: 1 }],
      relation: { sourceId: 'lavender-vortex', directionOffset: -0.24, speedMultiplier: 0.86, phaseOffset: 1.4, frequencyMultiplier: 0.9, amplitudeMultiplier: 1.12 },
      mask: { kind: 'band', origin: [0, 0.42], direction: 0.08, width: 0.55, feather: 0.1 },
      occludes: true,
    }, { fill: '#d8a7b0', line: '#654b61' }),
  ],
  openWater: [
    waveLayer('open-water-current', 'background', palettes.openWater, {
      depth: -0.2,
      opacity: 0.92,
      lineDensity: 12,
      lineThickness: 0.18,
      lineOpacity: 0.28,
      jitter: 0.035,
      speed: 0.58,
      patterns: [{ kind: 'flow', direction: -0.1, frequency: 4.5, amplitude: 0.06, strength: 0.7 }, { kind: 'converge', origin: [0.45, -0.1], frequency: 5, amplitude: 0.05, strength: 0.6, curvature: 1.1 }],
      mask: { kind: 'full' },
    }),
    waveLayer('open-water-crest', 'foreground', palettes.openWater, {
      depth: 0.24,
      opacity: 0.94,
      lineDensity: 8,
      lineThickness: 0.18,
      lineOpacity: 0.38,
      jitter: 0.025,
      speed: 0.45,
      patterns: [{ kind: 'converge', origin: [0.4, -0.1], frequency: 2.5, amplitude: 0.1, strength: 1, curvature: 0.9 }],
      relation: { sourceId: 'open-water-current', directionOffset: -0.2, speedMultiplier: 1.14, phaseOffset: 0.9, frequencyMultiplier: 0.9, amplitudeMultiplier: 1.1 },
      mask: { kind: 'band', origin: [0.25, -0.25], direction: -0.16, width: 0.62, feather: 0.1 },
      occludes: true,
    }, { fill: '#d4d6a4', line: '#4b5f53' }),
  ],
} satisfies Record<string, WaveConfig>;

export const slides: SlideDefinition[] = [
  {
    id: 'intro',
    navLabel: 'Intro',
    type: 'intro',
    palette: palettes.harbor,
    waves: waveConfigs.harbor,
    layers: [
      {
        id: 'intro-whale',
        kind: 'whale',
        currentSource: 'harbor-deep',
        position: [-1.2, 0.45],
        scale: 0.95,
        opacity: 0.24,
        drift: 0.16,
        speed: 0.22,
        skew: -0.08,
      },
      {
        id: 'intro-fish',
        kind: 'fish',
        currentSource: 'harbor-deep',
        position: [1.1, -0.55],
        scale: 0.42,
        opacity: 0.7,
        drift: 0.12,
        speed: 0.42,
        phase: 1.6,
        flip: true,
      },
      {
        id: 'intro-boat',
        kind: 'boat',
        currentSource: 'harbor-surface',
        position: [-1.65, -0.78],
        scale: 0.5,
        opacity: 0.82,
        drift: 0.08,
        speed: 0.3,
        phase: 2.3,
        skew: 0.06,
      },
    ],
    content: {
      eyebrow: 'Software engineer',
      title: 'Hello, I build useful things for the web.',
      body: 'A playful placeholder for a short introduction. This space will eventually explain what you build and how you like to work.',
      bullets: ['Thoughtful interfaces', 'Reliable systems', 'Curious collaboration'],
    },
  },
  {
    id: 'experience',
    navLabel: 'Experience',
    type: 'experience',
    palette: palettes.deepTide,
    waves: waveConfigs.deepTide,
    layers: [
      {
        id: 'experience-building',
        kind: 'building',
        currentSource: 'deep-tide-vortex',
        position: [1.45, 0.15],
        scale: 0.76,
        opacity: 0.72,
        drift: 0.05,
        speed: 0.2,
        skew: -0.04,
      },
      {
        id: 'experience-boat',
        kind: 'boat',
        currentSource: 'deep-tide-surface',
        position: [-1.1, -0.65],
        scale: 0.55,
        opacity: 0.8,
        drift: 0.14,
        speed: 0.28,
        phase: 1.2,
      },
      {
        id: 'experience-fish',
        kind: 'fish',
        currentSource: 'deep-tide-vortex',
        position: [0.45, 0.78],
        scale: 0.3,
        opacity: 0.48,
        drift: 0.18,
        speed: 0.36,
        phase: 2.6,
        flip: true,
      },
    ],
    content: {
      eyebrow: 'Experience',
      title: 'A few chapters beneath the surface.',
      body: 'Placeholder experience content will live here, with roles, teams, dates, and the kind of problems you helped solve.',
      bullets: ['Role and company', 'Impact and responsibilities', 'Tools and collaboration'],
    },
  },
  {
    id: 'skills',
    navLabel: 'Skills',
    type: 'skills',
    palette: palettes.kelpForest,
    waves: waveConfigs.kelpForest,
    layers: [
      {
        id: 'skills-fish-a',
        kind: 'fish',
        currentSource: 'kelp-vortex',
        position: [-1.4, 0.62],
        scale: 0.32,
        opacity: 0.64,
        drift: 0.22,
        speed: 0.5,
        phase: 0.2,
      },
      {
        id: 'skills-fish-b',
        kind: 'fish',
        currentSource: 'kelp-deep',
        position: [1.35, 0.12],
        scale: 0.48,
        opacity: 0.52,
        drift: 0.16,
        speed: 0.38,
        phase: 2.1,
        flip: true,
      },
      {
        id: 'skills-plant',
        kind: 'plant',
        position: [-0.75, -0.92],
        scale: 0.76,
        opacity: 0.62,
        drift: 0.04,
        speed: 0.34,
        phase: 0.7,
        skew: 0.12,
      },
    ],
    content: {
      eyebrow: 'Skills',
      title: 'The tools I use to shape an idea.',
      body: 'This section will become a clear, human description of your technical range rather than a disconnected list of keywords.',
      bullets: ['Frontend and product UI', 'Backend and data', 'Delivery and infrastructure'],
    },
  },
  {
    id: 'projects',
    navLabel: 'Projects',
    type: 'projects',
    palette: palettes.coralCurrent,
    waves: waveConfigs.coralCurrent,
    layers: [
      {
        id: 'projects-island',
        kind: 'island',
        position: [-1.25, 0.28],
        scale: 0.72,
        opacity: 0.74,
        drift: 0.08,
        speed: 0.22,
        skew: -0.05,
      },
      {
        id: 'projects-building',
        kind: 'building',
        position: [1.35, -0.48],
        scale: 0.62,
        opacity: 0.76,
        drift: 0.04,
        speed: 0.26,
        phase: 1.8,
      },
      {
        id: 'projects-boat',
        kind: 'boat',
        currentSource: 'coral-pink-surface',
        position: [0.3, 0.88],
        scale: 0.38,
        opacity: 0.68,
        drift: 0.2,
        speed: 0.34,
        phase: 0.4,
        flip: true,
      },
    ],
    content: {
      eyebrow: 'Selected work',
      title: 'Small experiments, shipped products, and useful detours.',
      body: 'Placeholder projects will be represented here with a short description, your contribution, and a link when one is available.',
      bullets: ['Project name and context', 'What was built', 'What changed because of it'],
    },
  },
  {
    id: 'principles',
    navLabel: 'Approach',
    type: 'principles',
    palette: palettes.moonlitWater,
    waves: waveConfigs.moonlitWater,
    layers: [
      {
        id: 'principles-whale',
        kind: 'whale',
        currentSource: 'moonlit-current',
        position: [1.25, 0.46],
        scale: 1.05,
        opacity: 0.26,
        drift: 0.13,
        speed: 0.18,
        phase: 1.4,
        flip: true,
      },
      {
        id: 'principles-plant',
        kind: 'plant',
        position: [-1.45, -0.78],
        scale: 0.7,
        opacity: 0.64,
        drift: 0.06,
        speed: 0.3,
        phase: 2.4,
      },
    ],
    content: {
      eyebrow: 'Engineering approach',
      title: 'Good work is a current, not a waterfall.',
      body: 'This section will describe how you think: how you learn, communicate, make tradeoffs, and bring work safely into the world.',
      bullets: ['Make the problem smaller', 'Keep feedback close', 'Leave things clearer than you found them'],
    },
  },
  {
    id: 'education',
    navLabel: 'Now',
    type: 'education',
    palette: palettes.lavenderTide,
    waves: waveConfigs.lavenderTide,
    layers: [
      {
        id: 'education-plant',
        kind: 'plant',
        position: [0.95, -0.68],
        scale: 0.82,
        opacity: 0.64,
        drift: 0.05,
        speed: 0.36,
        phase: 0.5,
        skew: -0.1,
      },
      {
        id: 'education-fish',
        kind: 'fish',
        currentSource: 'lavender-vortex',
        position: [-1.4, 0.26],
        scale: 0.38,
        opacity: 0.58,
        drift: 0.2,
        speed: 0.43,
        phase: 2.7,
      },
      {
        id: 'education-island',
        kind: 'island',
        position: [1.45, 0.72],
        scale: 0.42,
        opacity: 0.54,
        drift: 0.08,
        speed: 0.2,
        phase: 1.1,
        flip: true,
      },
    ],
    content: {
      eyebrow: 'Education and now',
      title: 'Still learning what the tide is doing.',
      body: 'Placeholder space for education, current interests, open-source work, experiments, and the questions you are exploring next.',
      bullets: ['What I am learning', 'What I am making', 'What I want to explore next'],
    },
  },
  {
    id: 'contact',
    navLabel: 'Contact',
    type: 'contact',
    palette: palettes.openWater,
    waves: waveConfigs.openWater,
    layers: [
      {
        id: 'contact-boat',
        kind: 'boat',
        currentSource: 'open-water-crest',
        position: [-1.3, 0.62],
        scale: 0.64,
        opacity: 0.82,
        drift: 0.12,
        speed: 0.26,
        phase: 1.7,
      },
      {
        id: 'contact-island',
        kind: 'island',
        position: [1.2, -0.42],
        scale: 0.78,
        opacity: 0.7,
        drift: 0.06,
        speed: 0.22,
        phase: 0.8,
        skew: 0.04,
      },
      {
        id: 'contact-fish',
        kind: 'fish',
        position: [0.1, 0.9],
        scale: 0.28,
        opacity: 0.58,
        drift: 0.2,
        speed: 0.4,
        phase: 3.1,
        flip: true,
      },
    ],
    content: {
      eyebrow: 'Contact',
      title: 'Let’s make something move.',
      body: 'Replace this with your preferred contact details and a simple invitation to start a conversation.',
      bullets: ['hello@example.com', 'github.com/your-handle', 'linkedin.com/in/your-handle'],
    },
  },
];
