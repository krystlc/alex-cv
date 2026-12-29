/** The only source of CV facts: the page and every generated file read them here. */

export const site = {
  url: 'https://krystlc.github.io/alex-cv/',
  jobTitle: 'Senior Frontend Engineer',
};

export const intro = {
  name: 'Alex Valle',
  initials: 'AV',
  availability: 'Available for Q1 2027',
  thesis: 'Deterministic harnesses for non-deterministic systems.',
  experience: '8+ yrs crafting web worlds',
  stack: 'React, Vue, R3F, and spec-driven AI agents',
};

/** In page order. Skills and kind words are reached by scrolling, or by old links. */
export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Systems', href: '#systems' },
  { label: 'Contact', href: '#contact' },
];

export const about = {
  title: 'Crafting joyful, resilient web worlds',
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
};

export interface Job {
  role: string;
  company: string;
  href: string;
  /** Shown beside the role, e.g. '2023 – Present'. */
  dates?: string;
  stack: string[];
  summary: string;
}

export const experience: { title: string; jobs: Job[] } = {
  title: 'Voyages & roles',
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
};

/** `Inspect Spec` shows these fields as JSON, in this order. */
export interface System {
  system: string;
  company?: string;
  stack: string[];
  role?: string;
  outcome: string;
}

/** The way of working, not the tools in it: those are other people's work. */
export const workflow: System = {
  system: 'Spec-Driven Agent Workflow',
  stack: ['Claude Code', 'Firstmate', 'no-mistakes', 'SPEC.md'],
  role: 'Designer & operator',
  outcome: 'Directs AI agents through an approved spec, isolated workspaces and automated checks; no change merges without human approval.',
};

export const systems: { title: string; items: System[] } = {
  title: 'Ship Manifests',
  items: [
    {
      system: 'Real-time point of sale',
      company: 'SuperSonic POS',
      stack: ['React', 'GraphQL', 'React Native'],
      role: 'Senior Software Engineer',
      outcome: 'Real-time features end to end; led the authentication revamp for PCI compliance.',
    },
    {
      system: 'Department of Defense software',
      company: 'TheIncLab',
      stack: ['React', 'TypeScript'],
      role: 'Software Engineer',
      outcome: 'Delivered mission-critical software; technical lead for junior developers.',
    },
    {
      system: 'Booking system',
      company: 'The WELL',
      stack: ['Nuxt', 'PostgreSQL', 'Redis'],
      role: 'Frontend Engineer',
      outcome: 'High-traffic booking with real-time availability; directed the frontend roadmap.',
    },
    {
      system: 'This site',
      stack: ['React', 'Tailwind CSS', 'R3F'],
      outcome: 'Prerendered static site; one content source generates the page, JSON-LD and llms.txt.',
    },
    workflow,
  ],
};

export const skillGroups = ['AI', 'Frontend', 'Systems', 'Full-Stack'] as const;
export type SkillGroup = (typeof skillGroups)[number];

/** The page lists each skill once, under its first group. */
export const skills: { title: string; items: { name: string; groups: SkillGroup[] }[] } = {
  title: 'Tools of the tide',
  items: [
    { name: 'Orchestration', groups: ['AI'] },
    { name: 'Subagents', groups: ['AI'] },
    { name: 'Codex & herdr', groups: ['AI'] },
    { name: 'MCP Practices', groups: ['AI', 'Systems'] },
    { name: 'Model Routing', groups: ['AI'] },
    { name: 'Token Efficiency', groups: ['AI'] },
    { name: 'React', groups: ['Frontend', 'Full-Stack'] },
    { name: 'TypeScript', groups: ['Frontend', 'Systems', 'Full-Stack'] },
    { name: 'Vue & Nuxt', groups: ['Frontend', 'Full-Stack'] },
    { name: 'Svelte', groups: ['Frontend'] },
    { name: 'Design Systems', groups: ['Frontend', 'Systems'] },
    { name: 'Tailwind CSS', groups: ['Frontend', 'Systems'] },
    { name: 'WCAG A11y', groups: ['Frontend', 'Systems'] },
    { name: 'Web Motion', groups: ['Frontend'] },
    { name: 'Node.js', groups: ['Full-Stack'] },
    { name: 'GraphQL', groups: ['Systems', 'Full-Stack'] },
    { name: 'PostgreSQL', groups: ['Full-Stack'] },
    { name: 'Nest.js', groups: ['Systems', 'Full-Stack'] },
    { name: 'React Native', groups: ['Frontend'] },
    { name: 'CesiumJS', groups: ['Frontend'] },
    { name: 'TanStack & Zod', groups: ['Frontend', 'Full-Stack'] },
    { name: 'Netlify & Vercel', groups: ['Systems', 'Full-Stack'] },
  ],
};

/** A real person, quoted word for word. */
export const testimonial = {
  title: 'Notes on the breeze',
  name: 'Jeremy Ramos',
  role: 'Engineering & Product Executive',
  href: 'https://www.linkedin.com/in/alexv/#recommendations',
  excerpts: [
    'I can confidently say he’s an exceptional software engineer with a rare combination of technical expertise, business acumen, and a people-focused approach to problem-solving.',
    'Alex is not just a coder; he’s a strategic thinker who brings a business-first mindset to every project.',
    'Alex understands how to align technical solutions with broader business goals, ensuring that every stakeholder benefits.',
  ],
};

export const contact = {
  title: 'Let’s build something durable.',
  intro: 'Open to Q1 senior frontend & design-system roles, or a friendly chat over coastal tea.',
  email: 'alex.valle@gmail.com',
  github: 'https://github.com/krystlc',
  spec: 'https://github.com/krystlc/alex-cv/blob/main/SPEC.md',
  commits: 'https://github.com/krystlc/alex-cv/commits/main',
  linkedin: 'https://www.linkedin.com/in/alexv',
};
