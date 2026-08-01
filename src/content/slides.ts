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
    content: {
      eyebrow: 'Contact',
      title: 'Let’s make something move.',
      body: 'Replace this with your preferred contact details and a simple invitation to start a conversation.',
      bullets: ['hello@example.com', 'github.com/your-handle', 'linkedin.com/in/your-handle'],
    },
  },
];
