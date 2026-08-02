import type { CurrentElementProps } from '../scene/CurrentElement';

export type SceneCurrent = Omit<CurrentElementProps, 'interaction'> & {
  name: string;
};

export type SceneActorKind = 'fish' | 'boat' | 'island' | 'house' | 'plant' | 'wave';
export type SceneActorEntrance = 'left' | 'right' | 'rise' | 'fall';

export interface SceneActorDefinition {
  id: string;
  kind: SceneActorKind;
  cardId: string;
  label: string;
  entrance?: SceneActorEntrance;
  x: number;
  y?: number;
  currentId?: string;
  depth?: number;
  color?: string;
  scale?: number;
  phase?: number;
}

export interface SceneCardDefinition {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  detail?: string;
}

export interface SceneDefinition {
  id: string;
  title: string;
  background: string;
  currents: SceneCurrent[];
  actors: SceneActorDefinition[];
  card: SceneCardDefinition;
}

type CurrentConfig = Omit<SceneCurrent, 'name'>;

function current(name: string, config: CurrentConfig): SceneCurrent {
  return { name, ...config };
}

export const scenes: SceneDefinition[] = [
  {
    id: 'begin',
    title: 'Begin',
    background: '#177d7d',
    currents: [
      current('base current', {
        color: '#70ac8b', top: 1, depth: 0.84, amplitude: 0.035,
        edgeAmplitude: 0, frequency: 1.55, phase: 0.9, speed: 0.16,
        waveExponent: 1.05, lineCount: 27, lineWidth: 0.032,
        lineStrength: 0.578, lineAmplitude: 0.052, lineWobble: 0.52,
        outlineWidth: 0, rotation: 0, z: -3,
      }),
      current('far current', {
        color: '#a6d0ad', top: 0.8, depth: 0.62, amplitude: 0.032,
        frequency: 1.45, phase: 0.25, speed: 0.22, waveExponent: 1.2,
        lineCount: 37, lineWidth: 0.032, lineStrength: 0.578,
        lineWobble: 0.52, rotation: -0.012, z: 0,
      }),
      current('middle current', {
        color: '#7eb57b', top: 0.62, depth: 0.65, amplitude: 0.045,
        frequency: 1.8, phase: 1.8, speed: 0.32, waveExponent: 1.65,
        lineCount: 27, lineWidth: 0.032, lineStrength: 0.578,
        lineWobble: 0.52, rotation: 0.28, z: 0.01,
      }),
      current('near current', {
        color: '#61ab9a', top: 0.46, depth: 0.7, amplitude: 0.055,
        frequency: 1.3, phase: 4.1, speed: 0.465, waveExponent: 1.78,
        lineCount: 27, lineWidth: 0.032, lineStrength: 0.578,
        lineWobble: 0.52, rotation: -0.02, z: 0.02,
      }),
      current('front current', {
        color: '#628a92', top: 0.25, depth: 0.76, amplitude: 0.04,
        frequency: 2.05, phase: 4.4, speed: 0.58, waveExponent: 1.35,
        lineCount: 27, lineWidth: 0.032, lineStrength: 0.578,
        lineWobble: 0.52, rotation: 0.14, z: 0.03,
      }),
    ],
    actors: [],
    card: {
      id: 'begin-card',
      eyebrow: 'A software engineer in motion',
      title: 'Begin',
      body: 'A placeholder introduction card. Scroll through the currents to explore the rest of the story.',
    },
  },
  {
    id: 'about',
    title: 'About',
    background: '#547f76',
    currents: [
      current('shore', {
        color: '#1d5261', top: 0.28, depth: 0.8, amplitude: 0.035,
        frequency: 1.8, phase: 0.8, speed: 0.25, waveExponent: 1.1,
        lineCount: 24, lineWobble: 0.48, z: 0.03,
      }),
      current('green swell', {
        color: '#78a47c', top: 0.46, depth: 0.72, amplitude: 0.048,
        frequency: 1.25, phase: 2.2, speed: 0.3, waveExponent: 1.25,
        lineCount: 19, lineWobble: 0.58, rotation: -0.03, z: 0.02,
      }),
      current('quiet water', {
        color: '#8db9a5', top: 0.67, depth: 0.65, amplitude: 0.03,
        frequency: 1.55, phase: 4.3, speed: 0.2, waveExponent: 1.05,
        lineCount: 16, lineWobble: 0.42, z: 0.01,
      }),
    ],
    actors: [
      { id: 'about-island', kind: 'island', cardId: 'about-card', label: 'About me', entrance: 'rise', x: 0.29, y: 0.56, scale: 1.1 },
      { id: 'about-house', kind: 'house', cardId: 'about-card', label: 'About me', entrance: 'rise', x: 0.31, y: 0.64, scale: 0.7 },
    ],
    card: {
      id: 'about-card', eyebrow: 'About me', title: 'A calm place to start',
      body: 'Placeholder copy for the person, practice, and perspective behind the work.',
      detail: 'This card can later hold a short biography, location, and current focus.',
    },
  },
  {
    id: 'experience',
    title: 'Experience',
    background: '#405b72',
    currents: [
      current('deep foundation', {
        color: '#152d43', top: 0.22, depth: 0.86, amplitude: 0.035,
        frequency: 1.9, phase: 3.5, speed: 0.34, waveExponent: 1.25,
        lineCount: 25, lineWobble: 0.5, z: 0.04,
      }),
      current('blue current', {
        color: '#2f596d', top: 0.39, depth: 0.75, amplitude: 0.06,
        frequency: 1.15, phase: 1.1, speed: 0.32, waveExponent: 1.5,
        lineCount: 21, lineWobble: 0.65, rotation: 0.025, z: 0.03,
      }),
      current('violet current', {
        color: '#5b627d', top: 0.58, depth: 0.67, amplitude: 0.045,
        frequency: 1.6, phase: 5.1, speed: 0.42, waveExponent: 0.9,
        lineCount: 18, lineWobble: 0.7, rotation: -0.04, z: 0.02,
      }),
      current('surface current', {
        color: '#86a7a2', top: 0.75, depth: 0.6, amplitude: 0.028,
        frequency: 1.35, phase: 2.4, speed: 0.24, waveExponent: 1.1,
        lineCount: 15, lineWobble: 0.4, z: 0.01,
      }),
    ],
    actors: [
      { id: 'experience-boat', kind: 'boat', cardId: 'experience-card', label: 'Experience', entrance: 'right', x: 0.72, currentId: 'surface current', depth: 0.08, phase: 1.2, scale: 0.8 },
      { id: 'experience-fish', kind: 'fish', cardId: 'experience-card', label: 'Experience', entrance: 'left', x: 0.47, currentId: 'blue current', depth: 0.18, phase: 2.1, scale: 0.8 },
    ],
    card: {
      id: 'experience-card', eyebrow: 'Experience', title: 'Things learned at sea',
      body: 'Placeholder copy for roles, collaborations, and the problems that shaped the engineer.',
      detail: 'Each boat or creature can eventually open a more focused experience entry.',
    },
  },
  {
    id: 'projects',
    title: 'Projects',
    background: '#765b75',
    currents: [
      current('night water', {
        color: '#182941', top: 0.2, depth: 0.88, amplitude: 0.04,
        frequency: 1.55, phase: 0.2, speed: 0.28, waveExponent: 1.1,
        lineCount: 24, lineWobble: 0.52, z: 0.04,
      }),
      current('rose current', {
        color: '#c47f96', top: 0.4, depth: 0.78, amplitude: 0.05,
        frequency: 1.2, phase: 2.3, speed: 0.36, waveExponent: 1.35,
        lineCount: 20, lineWobble: 0.64, rotation: -0.02, z: 0.03,
      }),
      current('plum current', {
        color: '#76506d', top: 0.61, depth: 0.68, amplitude: 0.04,
        frequency: 1.9, phase: 4.5, speed: 0.45, waveExponent: 1.15,
        lineCount: 17, lineWobble: 0.6, rotation: 0.03, z: 0.02,
      }),
      current('soft surface', {
        color: '#d69a9d', top: 0.8, depth: 0.58, amplitude: 0.025,
        frequency: 1.5, phase: 0.8, speed: 0.24, waveExponent: 1,
        lineCount: 14, lineWobble: 0.4, z: 0.01,
      }),
    ],
    actors: [
      { id: 'projects-fish', kind: 'fish', cardId: 'projects-card', label: 'Projects', entrance: 'left', x: 0.24, currentId: 'rose current', depth: 0.12, phase: 0.5, scale: 0.7 },
      { id: 'projects-boat', kind: 'boat', cardId: 'projects-card', label: 'Projects', entrance: 'right', x: 0.78, currentId: 'soft surface', depth: 0.06, phase: 4.2, scale: 0.65 },
    ],
    card: {
      id: 'projects-card', eyebrow: 'Projects', title: 'Small worlds, shipped',
      body: 'Placeholder copy for selected software projects and experiments.',
      detail: 'The final version can let each silhouette open an individual project card.',
    },
  },
  {
    id: 'skills',
    title: 'Skills',
    background: '#557f7a',
    currents: [
      current('skill deep', {
        color: '#244454', top: 0.24, depth: 0.86, amplitude: 0.035,
        frequency: 2, phase: 1.6, speed: 0.3, waveExponent: 1.3,
        lineCount: 25, lineWobble: 0.48, z: 0.04,
      }),
      current('skill green', {
        color: '#3e756f', top: 0.44, depth: 0.74, amplitude: 0.05,
        frequency: 1.35, phase: 3.7, speed: 0.42, waveExponent: 1.05,
        lineCount: 21, lineWobble: 0.62, rotation: -0.025, z: 0.03,
      }),
      current('skill mint', {
        color: '#8ab7a1', top: 0.64, depth: 0.64, amplitude: 0.038,
        frequency: 1.65, phase: 0.6, speed: 0.3, waveExponent: 1.4,
        lineCount: 17, lineWobble: 0.55, z: 0.02,
      }),
      current('skill light', {
        color: '#b4cfaa', top: 0.82, depth: 0.56, amplitude: 0.025,
        frequency: 1.25, phase: 5.2, speed: 0.2, waveExponent: 1,
        lineCount: 13, lineWobble: 0.35, z: 0.01,
      }),
    ],
    actors: [
      { id: 'skills-plant', kind: 'plant', cardId: 'skills-card', label: 'Skills', entrance: 'rise', x: 0.6, currentId: 'skill green', depth: 0.12, scale: 0.8 },
      { id: 'skills-island', kind: 'island', cardId: 'skills-card', label: 'Skills', entrance: 'rise', x: 0.2, y: 0.57, scale: 0.75 },
    ],
    card: {
      id: 'skills-card', eyebrow: 'Skills', title: 'Tools for shaping currents',
      body: 'Placeholder copy for technical strengths, ways of working, and favorite tools.',
      detail: 'The visual language can later map each plant, island, or fish to a skill cluster.',
    },
  },
  {
    id: 'contact',
    title: 'Contact',
    background: '#496f6c',
    currents: [
      current('contact deep', {
        color: '#17344a', top: 0.22, depth: 0.88, amplitude: 0.04,
        frequency: 1.5, phase: 2.4, speed: 0.28, waveExponent: 1.2,
        lineCount: 25, lineWobble: 0.5, z: 0.04,
      }),
      current('contact swell', {
        color: '#4a7780', top: 0.43, depth: 0.76, amplitude: 0.06,
        frequency: 1.1, phase: 0.4, speed: 0.4, waveExponent: 1.4,
        lineCount: 20, lineWobble: 0.7, rotation: 0.02, z: 0.03,
      }),
      current('contact green', {
        color: '#81a88d', top: 0.65, depth: 0.65, amplitude: 0.045,
        frequency: 1.7, phase: 3.4, speed: 0.35, waveExponent: 1.1,
        lineCount: 16, lineWobble: 0.56, rotation: -0.03, z: 0.02,
      }),
    ],
    actors: [
      { id: 'contact-wave', kind: 'wave', cardId: 'contact-card', label: 'Contact', entrance: 'rise', x: 0.63, currentId: 'contact swell', depth: 0.04, scale: 1.05 },
      { id: 'contact-boat', kind: 'boat', cardId: 'contact-card', label: 'Contact', entrance: 'left', x: 0.25, currentId: 'contact green', depth: 0.08, phase: 2.7, scale: 0.7 },
    ],
    card: {
      id: 'contact-card', eyebrow: 'Contact', title: 'Let’s make something move',
      body: 'Placeholder copy for email, social links, and a final invitation to get in touch.',
      detail: 'This card can become the final call to action when the content is ready.',
    },
  },
];

export const cards = scenes.map(({ card }) => card);
