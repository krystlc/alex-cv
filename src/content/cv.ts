import type { SceneId } from '../ocean/scenes';

interface NextLink {
  label: string;
  href: string;
}
export interface Experience {
  kind: 'experience';
  eyebrow: string;
  jobs: {
    role: string;
    company: string;
    href: string;
    /** Shown beside the role, e.g. '2023 – Present'. */
    dates?: string;
    stack: string[];
    summary: string;
  }[];
  next: NextLink;
}
export interface About {
  kind: 'about';
  eyebrow: string;
  paragraphs: string[];
  facts: { value: string; label: string }[];
  next: NextLink;
}
export const skillGroups = ['AI', 'Frontend', 'Systems', 'Full-Stack'] as const;
export type SkillGroup = (typeof skillGroups)[number];
export type IconName =
  | 'fish' | 'star' | 'sprout' | 'coral' | 'flower' | 'wave' | 'moon' | 'sail'
  | 'frog' | 'shell' | 'whale' | 'anchor' | 'crab' | 'globe' | 'jelly' | 'cloud' | 'plane'
  | 'octopus' | 'school' | 'compass' | 'pearl' | 'hook' | 'bottle';

export interface Skills {
  kind: 'skills';
  eyebrow: string;
  items: { name: string; icon: IconName; groups: SkillGroup[] }[];
  next: NextLink;
}
export interface Voices {
  kind: 'voices';
  eyebrow: string;
  /** Real people, quoted word for word; one or more excerpts each. */
  people: {
    name: string;
    role: string;
    href: string;
    notes: { icon: IconName; text: string }[];
  }[];
  next: NextLink;
}
export interface Contact {
  kind: 'contact';
  eyebrow: string;
  intro: string;
  email: string;
  links: { label: string; href: string }[];
  credit: string;
  place: string;
}

export interface CvSection {
  id: string;
  /** Label in the navigation; sections without one are reached by scrolling. */
  nav?: string;
  scene: SceneId;
  title: string;
  content: About | Experience | Skills | Voices | Contact;
}

/** Plain facts for search engines and recruiting bots. */
export const site = {
  url: 'https://krystlc.github.io/alex-cv/',
  jobTitle: 'Senior Frontend Engineer',
};

export const intro = {
  name: 'Alex Valle',
  initials: 'AV',
  availability: 'Available for Q1 Projects',
  experience: '8+ yrs crafting web worlds',
  role: 'Señor Frontend Engineer',
  stack: 'React, Vue, full-stack and AI agents',
  scene: 'beginning' as SceneId,
};

export const sections: CvSection[] = [
  {
    id: 'about',
    nav: 'About',
    scene: 'lighthouse',
    title: 'Crafting joyful, resilient web worlds',
    content: {
      kind: 'about',
      eyebrow: 'About • Coastal Roots',
      paragraphs: [
        'I’m Alex Valle, a Senior Frontend Engineer who loves turning complex product ideas into interfaces that feel warm, fast, and unmistakably human.',
        'Over the past eight years I’ve led design systems, React and Vue architectures, and full-stack TypeScript platforms—balancing playful motion with rock-solid accessibility.',
        'Today I also orchestrate AI coding agents: splitting work across subagents, matching each task to the right model, and keeping token use lean.',
      ],
      facts: [
        { value: '8+ yrs', label: 'Frontend Craft' },
        { value: 'AI Agents', label: 'Subagents & MCP' },
        { value: 'Full-Stack', label: 'React & Vue' },
      ],
      next: { label: 'Explore Experience', href: '#experience' },
    },
  },
  {
    id: 'experience',
    nav: 'Experience',
    scene: 'harbour',
    title: 'Voyages & roles',
    content: {
      kind: 'experience',
      eyebrow: 'Experience • 8+ Years at Sea',
      jobs: [
        {
          role: 'Senior Software Engineer',
          company: 'SuperSonic POS',
          href: 'https://www.linkedin.com/company/supersonic-pos',
          stack: ['React', 'GraphQL', 'React Native'],
          summary: 'Deliver real-time point-of-sale features end to end, and spearheaded the authentication revamp for PCI compliance.',
        },
        {
          role: 'Software Engineer',
          company: 'TheIncLab',
          href: 'https://www.linkedin.com/company/the-inc-lab',
          stack: ['React', 'TypeScript'],
          summary: 'Delivered mission-critical software for the Department of Defense, and acted as technical lead for junior developers.',
        },
        {
          role: 'Frontend Engineer',
          company: 'The WELL',
          href: 'https://www.linkedin.com/company/well1',
          stack: ['Nuxt', 'PostgreSQL', 'Redis'],
          summary: 'Engineered a high-traffic booking system with real-time availability, and directed the frontend roadmap.',
        },
      ],
      next: { label: 'Explore Skills', href: '#skills' },
    },
  },
  {
    id: 'skills',
    nav: 'Skills',
    scene: 'seabed',
    title: 'Tools of the tide',
    content: {
      kind: 'skills',
      eyebrow: 'Skills • Craft & Currents',
      items: [
        { name: 'Orchestration', icon: 'octopus', groups: ['AI'] },
        { name: 'Subagents', icon: 'school', groups: ['AI'] },
        { name: 'Codex & herdr', icon: 'bottle', groups: ['AI'] },
        { name: 'MCP Practices', icon: 'hook', groups: ['AI', 'Systems'] },
        { name: 'Model Routing', icon: 'compass', groups: ['AI'] },
        { name: 'Token Efficiency', icon: 'pearl', groups: ['AI'] },
        { name: 'React', icon: 'fish', groups: ['Frontend', 'Full-Stack'] },
        { name: 'TypeScript', icon: 'star', groups: ['Frontend', 'Systems', 'Full-Stack'] },
        { name: 'Vue & Nuxt', icon: 'sprout', groups: ['Frontend', 'Full-Stack'] },
        { name: 'Svelte', icon: 'coral', groups: ['Frontend'] },
        { name: 'Design Systems', icon: 'flower', groups: ['Frontend', 'Systems'] },
        { name: 'Tailwind CSS', icon: 'wave', groups: ['Frontend', 'Systems'] },
        { name: 'WCAG A11y', icon: 'moon', groups: ['Frontend', 'Systems'] },
        { name: 'Web Motion', icon: 'sail', groups: ['Frontend'] },
        { name: 'Node.js', icon: 'frog', groups: ['Full-Stack'] },
        { name: 'GraphQL', icon: 'shell', groups: ['Systems', 'Full-Stack'] },
        { name: 'PostgreSQL', icon: 'whale', groups: ['Full-Stack'] },
        { name: 'Nest.js', icon: 'anchor', groups: ['Systems', 'Full-Stack'] },
        { name: 'React Native', icon: 'crab', groups: ['Frontend'] },
        { name: 'CesiumJS', icon: 'globe', groups: ['Frontend'] },
        { name: 'TanStack & Zod', icon: 'jelly', groups: ['Frontend', 'Full-Stack'] },
        { name: 'Netlify & Vercel', icon: 'cloud', groups: ['Systems', 'Full-Stack'] },
      ],
      next: { label: 'Explore Kind Words', href: '#testimonial' },
    },
  },
  {
    id: 'testimonial',
    nav: 'Kind words',
    scene: 'night',
    title: 'Notes on the breeze',
    content: {
      kind: 'voices',
      eyebrow: 'Kind Words • Teammates',
      people: [
        {
          name: 'Jeremy Ramos',
          role: 'Engineering & Product Executive',
          href: 'https://www.linkedin.com/in/alexv/#recommendations',
          notes: [
            { icon: 'plane', text: 'I can confidently say he’s an exceptional software engineer with a rare combination of technical expertise, business acumen, and a people-focused approach to problem-solving.' },
            { icon: 'star', text: 'Alex is not just a coder; he’s a strategic thinker who brings a business-first mindset to every project.' },
            { icon: 'cloud', text: 'Alex understands how to align technical solutions with broader business goals, ensuring that every stakeholder benefits.' },
          ],
        },
      ],
      next: { label: 'Get in Touch', href: '#contact' },
    },
  },
  {
    id: 'contact',
    nav: 'Contact',
    scene: 'home',
    title: 'Say hello',
    content: {
      kind: 'contact',
      eyebrow: 'Contact • Across the Bay',
      intro: 'Open to Q1 senior frontend & design-system roles, or a friendly chat over coastal tea.',
      email: 'alex.valle@gmail.com',
      links: [
        { label: 'GitHub', href: 'https://github.com/krystlc' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alexv' },
      ],
      credit: 'Crafted by Alex Valle',
      place: 'Coastal Folio',
    },
  },
];
