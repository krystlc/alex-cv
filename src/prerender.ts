import { StrictMode, createElement } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import {
  about, contact, experience, intro, site, skillGroups, skills, systems, testimonial, workflow, type SkillGroup,
} from './content/cv';

/*
 * Build-time only (see vite.config.ts). Turns the same content the page shows
 * into forms that need no JavaScript: HTML, structured data and Markdown.
 */

export const html = renderToString(createElement(StrictMode, null, createElement(App)));

const skillNames = skills.items.map(({ name }) => name);

export const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: site.url,
  mainEntity: {
    '@type': 'Person',
    name: intro.name,
    jobTitle: site.jobTitle,
    description: about.paragraphs.join(' '),
    url: site.url,
    email: `mailto:${contact.email}`,
    sameAs: [contact.github, contact.linkedin],
    knowsAbout: skillNames,
    hasOccupation: {
      '@type': 'Occupation',
      name: site.jobTitle,
      skills: skillNames.join(', '),
    },
  },
};

const title = `# ${intro.name} — ${site.jobTitle}`;

const aboutSection = ['## About', ...about.paragraphs];

const experienceSection = [
  '## Experience',
  ...experience.jobs.flatMap(({ role, company, href, dates, stack, summary }) => [
    `### ${role}, [${company}](${href})${dates ? ` (${dates})` : ''}`,
    `Stack: ${stack.join(', ')}`,
    summary,
  ]),
];

const systemsSection = [
  '## Systems',
  ...systems.items.flatMap(({ system, company, stack, role, outcome }) => [
    `### ${system}${company ? `, ${company}` : ''}`,
    [`- Stack: ${stack.join(', ')}`, ...(role ? [`- Role: ${role}`] : []), `- Outcome: ${outcome}`].join('\n'),
  ]),
];

/** As on the page, each skill is listed once, under its first group. */
const skillsIn = (group: SkillGroup) =>
  skills.items.filter(({ groups }) => groups[0] === group).map(({ name }) => name).join(', ');

const skillsSection = [
  '## Skills',
  skillGroups.map((group) => `- **${group}:** ${skillsIn(group)}`).join('\n'),
];

const contactLinks = [
  `- Email: [${contact.email}](mailto:${contact.email})`,
  `- GitHub: [${contact.github}](${contact.github})`,
  `- LinkedIn: [${contact.linkedin}](${contact.linkedin})`,
  `- Website: [${site.url}](${site.url})`,
].join('\n');

const document = (...blocks: string[]) => `${blocks.join('\n\n')}\n`;

/** The text files, by name. The build writes them and the dev server serves them. */
export const files = {
  'llms.txt': document(
    title,
    `> ${intro.thesis} ${intro.stack}. ${intro.experience}. ${intro.availability}.`,
    ...aboutSection,
    '## Availability',
    `${intro.availability}. ${contact.intro}`,
    ...experienceSection,
    ...systemsSection,
    '## AI-agent workflow',
    workflow.outcome,
    [
      `- Role: ${workflow.role}`,
      `- Tools used: ${workflow.stack.join(', ')}`,
      `- Practices: ${skillsIn('AI')}`,
      `- In the open: [the spec for this site](${contact.spec}) and [its commit history](${contact.commits})`,
    ].join('\n'),
    ...skillsSection,
    '## Recommendation',
    ...testimonial.excerpts.map((text) => `> “${text}”`),
    `— ${testimonial.name}, ${testimonial.role} ([source](${testimonial.href}))`,
    '## Contact',
    `${contactLinks}\n- Resume: [${site.url}resume.md](${site.url}resume.md)`,
  ),
  'resume.md': document(
    title,
    contactLinks,
    ...aboutSection,
    ...experienceSection,
    ...systemsSection,
    ...skillsSection,
  ),
};
