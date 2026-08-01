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
  waveDensity: number;
  waveAmplitude: number;
  waveSpeed: number;
};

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
  layers: SlideLayer[];
  content: SlideContent;
};

export const palettes = {
  harbor: {
    water: '#6f9990',
    foam: '#c5d2ae',
    ink: '#26393a',
    accent: '#d98270',
    waveDensity: 34,
    waveAmplitude: 0.038,
    waveSpeed: 0.72,
  },
  deepTide: {
    water: '#516f7b',
    foam: '#b7c4b0',
    ink: '#263b47',
    accent: '#d69b77',
    waveDensity: 42,
    waveAmplitude: 0.05,
    waveSpeed: 0.54,
  },
  kelpForest: {
    water: '#719b83',
    foam: '#d8d99b',
    ink: '#293e38',
    accent: '#d88a55',
    waveDensity: 30,
    waveAmplitude: 0.065,
    waveSpeed: 0.82,
  },
  coralCurrent: {
    water: '#b77f86',
    foam: '#e4b6a7',
    ink: '#493e52',
    accent: '#d7c45f',
    waveDensity: 26,
    waveAmplitude: 0.045,
    waveSpeed: 0.64,
  },
  moonlitWater: {
    water: '#69768b',
    foam: '#c3d1bd',
    ink: '#303848',
    accent: '#e1ad68',
    waveDensity: 46,
    waveAmplitude: 0.032,
    waveSpeed: 0.46,
  },
  lavenderTide: {
    water: '#817890',
    foam: '#d1c6bb',
    ink: '#403848',
    accent: '#e58c76',
    waveDensity: 36,
    waveAmplitude: 0.058,
    waveSpeed: 0.76,
  },
  openWater: {
    water: '#5e8b83',
    foam: '#d7d9ad',
    ink: '#243b3d',
    accent: '#e0a15f',
    waveDensity: 22,
    waveAmplitude: 0.048,
    waveSpeed: 0.58,
  },
} satisfies Record<string, Palette>;

export const slides: SlideDefinition[] = [
  {
    id: 'intro',
    navLabel: 'Intro',
    type: 'intro',
    palette: palettes.harbor,
    layers: [
      {
        id: 'intro-whale',
        kind: 'whale',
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
    layers: [
      {
        id: 'experience-building',
        kind: 'building',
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
    layers: [
      {
        id: 'skills-fish-a',
        kind: 'fish',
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
    layers: [
      {
        id: 'principles-whale',
        kind: 'whale',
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
    layers: [
      {
        id: 'contact-boat',
        kind: 'boat',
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
