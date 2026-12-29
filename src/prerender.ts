import { StrictMode, createElement } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { about, contact, experience, intro, site, skillGroups, skills, testimonial } from './content/cv';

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

export const markdown = [
  `# ${intro.name} — ${site.jobTitle}`,
  `> ${intro.stack}. ${intro.experience}. ${intro.availability}.`,
  '## About',
  ...about.paragraphs,
  '## Experience',
  ...experience.jobs.flatMap(({ role, company, href, dates, stack, summary }) => [
    `### ${role}, [${company}](${href})${dates ? ` (${dates})` : ''}`,
    `Stack: ${stack.join(', ')}`,
    summary,
  ]),
  '## Skills',
  skillGroups
    .map((group) => `- **${group}:** ${skills.items.filter(({ groups }) => groups.includes(group)).map(({ name }) => name).join(', ')}`)
    .join('\n'),
  '## Recommendations',
  ...testimonial.excerpts.map((text) => `> “${text}”`),
  `— ${testimonial.name}, ${testimonial.role} ([source](${testimonial.href}))`,
  '## Contact',
  contact.intro,
  [
    `- Email: [${contact.email}](mailto:${contact.email})`,
    `- GitHub: [${contact.github}](${contact.github})`,
    `- LinkedIn: [${contact.linkedin}](${contact.linkedin})`,
    `- Website: [${site.url}](${site.url})`,
  ].join('\n'),
]
  .join('\n\n')
  .concat('\n');
