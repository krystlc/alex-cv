export type SlideType =
  | 'intro'
  | 'experience'
  | 'skills'
  | 'projects'
  | 'principles'
  | 'education'
  | 'contact';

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
  content: SlideContent;
};

export const slides: SlideDefinition[] = [
  {
    id: 'intro',
    navLabel: 'Intro',
    type: 'intro',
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
    content: {
      eyebrow: 'Contact',
      title: 'Let’s make something move.',
      body: 'Replace this with your preferred contact details and a simple invitation to start a conversation.',
      bullets: ['hello@example.com', 'github.com/your-handle', 'linkedin.com/in/your-handle'],
    },
  },
];
