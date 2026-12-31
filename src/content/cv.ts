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
  experience: '8+ years in frontend engineering',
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
  title: 'Architecture and design systems',
  paragraphs: [
    'I’m Alex Valle, a senior frontend engineer. I turn complex product requirements into fast, accessible interfaces. My work includes point-of-sale, defense and booking systems.',
    'Over the past eight years I’ve led design systems, React and Vue architectures, and full-stack TypeScript platforms, balancing motion design with WCAG accessibility.',
    'I also direct AI coding agents from an approved spec: work split across subagents, each task routed to a suitable model, automated checks, and human approval before merge.',
  ],
  facts: [
    { value: '8+ years', label: 'Frontend engineering' },
    { value: 'AI Agents', label: 'Subagents & MCP' },
    { value: 'Full-Stack', label: 'React, Vue & Node.js' },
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
  title: 'Experience',
  jobs: [
    {
      role: 'Senior Software Engineer',
      company: 'SuperSonic POS',
      href: 'https://www.linkedin.com/company/supersonic-pos',
      stack: ['React', 'GraphQL', 'React Native'],
      summary: 'Deliver real-time point-of-sale features end to end. Led the authentication overhaul for PCI compliance.',
    },
    {
      role: 'Software Engineer',
      company: 'TheIncLab',
      href: 'https://www.linkedin.com/company/the-inc-lab',
      stack: ['React', 'TypeScript'],
      summary: 'Delivered mission-critical software for the Department of Defense. Served as technical lead for junior developers.',
    },
    {
      role: 'Frontend Engineer',
      company: 'The WELL',
      href: 'https://www.linkedin.com/company/well1',
      stack: ['Nuxt', 'PostgreSQL', 'Redis'],
      summary: 'Built a high-traffic booking system with real-time availability. Directed the frontend roadmap.',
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
  title: 'Selected systems',
  items: [
    {
      system: 'Real-time point of sale',
      company: 'SuperSonic POS',
      stack: ['React', 'GraphQL', 'React Native'],
      role: 'Senior Software Engineer',
      outcome: 'Real-time features end to end; led the authentication overhaul for PCI compliance.',
    },
    {
      system: 'Department of Defense software',
      company: 'TheIncLab',
      stack: ['React', 'TypeScript'],
      role: 'Software Engineer',
      outcome: 'Delivered mission-critical software; served as technical lead for junior developers.',
    },
    {
      system: 'Booking system',
      company: 'The WELL',
      stack: ['Nuxt', 'PostgreSQL', 'Redis'],
      role: 'Frontend Engineer',
      outcome: 'Built high-traffic booking with real-time availability; directed the frontend roadmap.',
    },
    {
      system: 'This site',
      stack: ['React', 'Tailwind CSS', 'R3F'],
      outcome: 'Prerendered static site. One typed content source generates the page, JSON-LD, llms.txt and resume.md; WebGL loads after first paint.',
    },
    workflow,
  ],
};

export const skillGroups = ['AI', 'Frontend', 'Systems', 'Full-Stack'] as const;
export type SkillGroup = (typeof skillGroups)[number];

/** The page lists each skill once, under its first group. */
export const skills: { title: string; items: { name: string; groups: SkillGroup[] }[] } = {
  title: 'Technical skills',
  items: [
    { name: 'Agent Orchestration', groups: ['AI'] },
    { name: 'Subagents', groups: ['AI'] },
    { name: 'Codex & herdr', groups: ['AI'] },
    { name: 'MCP', groups: ['AI', 'Systems'] },
    { name: 'Model Routing', groups: ['AI'] },
    { name: 'Token Efficiency', groups: ['AI'] },
    { name: 'React', groups: ['Frontend', 'Full-Stack'] },
    { name: 'TypeScript', groups: ['Frontend', 'Systems', 'Full-Stack'] },
    { name: 'Vue & Nuxt', groups: ['Frontend', 'Full-Stack'] },
    { name: 'Svelte', groups: ['Frontend'] },
    { name: 'Design Systems', groups: ['Frontend', 'Systems'] },
    { name: 'Tailwind CSS', groups: ['Frontend', 'Systems'] },
    { name: 'WCAG Accessibility', groups: ['Frontend', 'Systems'] },
    { name: 'Web Animation', groups: ['Frontend'] },
    { name: 'Node.js', groups: ['Full-Stack'] },
    { name: 'GraphQL', groups: ['Systems', 'Full-Stack'] },
    { name: 'PostgreSQL', groups: ['Full-Stack'] },
    { name: 'NestJS', groups: ['Systems', 'Full-Stack'] },
    { name: 'React Native', groups: ['Frontend'] },
    { name: 'CesiumJS', groups: ['Frontend'] },
    { name: 'TanStack & Zod', groups: ['Frontend', 'Full-Stack'] },
    { name: 'Netlify & Vercel', groups: ['Systems', 'Full-Stack'] },
  ],
};

/** A real person, quoted word for word. */
export const testimonial = {
  title: 'Recommendation',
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
  title: 'Get in touch',
  intro: 'Open to senior frontend and design-system roles for Q1 2027, or a technical conversation.',
  email: 'alex.valle@gmail.com',
  github: 'https://github.com/krystlc',
  spec: 'https://github.com/krystlc/alex-cv/blob/main/SPEC.md',
  commits: 'https://github.com/krystlc/alex-cv/commits/main',
  linkedin: 'https://www.linkedin.com/in/alexv',
};
