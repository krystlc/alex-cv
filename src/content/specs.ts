import { about, contact, experience, intro, skillGroups, skills, systems, testimonial } from './cv';

/** What SPEC MODE says about each section, in page order. */
export interface SectionSpec {
  /** The id of the section's element. */
  id: string;
  component: string;
  spec: Record<string, unknown>;
}

export const specs: SectionSpec[] = [
  {
    id: 'top',
    component: 'Hero',
    spec: { name: intro.name, status: intro.availability, thesis: intro.thesis, stack: intro.stack },
  },
  {
    id: 'about',
    component: 'About',
    spec: {
      title: about.title,
      paragraphs: about.paragraphs.length,
      facts: Object.fromEntries(about.facts.map(({ label, value }) => [label, value])),
    },
  },
  {
    id: 'experience',
    component: 'Experience',
    spec: {
      title: experience.title,
      jobs: experience.jobs.map(({ role, company }) => ({ role, company })),
    },
  },
  {
    id: 'systems',
    component: 'Systems',
    spec: { title: systems.title, items: systems.items.map(({ system }) => system) },
  },
  {
    id: 'skills',
    component: 'Skills',
    spec: {
      title: skills.title,
      total: skills.items.length,
      groups: Object.fromEntries(
        skillGroups.map((group) => [group, skills.items.filter(({ groups }) => groups[0] === group).length]),
      ),
    },
  },
  {
    id: 'testimonial',
    component: 'KindWords',
    spec: {
      title: testimonial.title,
      name: testimonial.name,
      role: testimonial.role,
      excerpts: testimonial.excerpts.length,
    },
  },
  {
    id: 'contact',
    component: 'Footer',
    spec: { title: contact.title, email: contact.email, github: contact.github, linkedin: contact.linkedin },
  },
];

/** JSON with one line for each field, however deep its value goes. */
export function compactJson(spec: Record<string, unknown>) {
  const lines = Object.entries(spec).map(
    ([key, value]) => `  ${JSON.stringify(key)}: ${JSON.stringify(value, null, 1).replace(/\n\s*/g, ' ')}`,
  );
  return `{\n${lines.join(',\n')}\n}`;
}
