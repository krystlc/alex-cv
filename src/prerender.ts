import { StrictMode, createElement } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { intro, sections, site, type CvSection } from './content/cv';

/*
 * Build-time only (see vite.config.ts). Turns the same content the page shows
 * into forms that need no JavaScript: HTML, structured data and Markdown.
 */

type Content = CvSection['content'];
function find<K extends Content['kind']>(kind: K) {
  return sections.map(({ content }) => content).find((c) => c.kind === kind) as
    | Extract<Content, { kind: K }>
    | undefined;
}

const about = find('about');
const experience = find('experience');
const skills = find('skills');
const voices = find('voices');
const contact = find('contact');

export const html = renderToString(createElement(StrictMode, null, createElement(App)));

export const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: site.url,
  mainEntity: {
    '@type': 'Person',
    name: intro.name,
    jobTitle: site.jobTitle,
    description: about?.paragraphs.join(' '),
    url: site.url,
    email: contact && `mailto:${contact.email}`,
    sameAs: contact?.links.map(({ href }) => href),
    knowsAbout: skills?.items.map(({ name }) => name),
    hasOccupation: {
      '@type': 'Occupation',
      name: site.jobTitle,
      skills: skills?.items.map(({ name }) => name).join(', '),
    },
  },
};

export const markdown = [
  `# ${intro.name} — ${site.jobTitle}`,
  `> ${intro.stack}. ${intro.experience}. ${intro.availability}.`,
  about && ['## About', ...about.paragraphs].join('\n\n'),
  experience &&
    [
      '## Experience',
      ...experience.jobs.map(({ role, company, href, dates, stack, summary }) =>
        [`### ${role}, [${company}](${href})${dates ? ` (${dates})` : ''}`, `Stack: ${stack.join(', ')}`, summary].join('\n\n'),
      ),
    ].join('\n\n'),
  skills &&
    [
      '## Skills',
      [...new Set(skills.items.flatMap(({ groups }) => groups))]
        .map((group) => `- **${group}:** ${skills.items.filter(({ groups }) => groups.includes(group)).map(({ name }) => name).join(', ')}`)
        .join('\n'),
    ].join('\n\n'),
  voices &&
    [
      '## Recommendations',
      ...voices.people.map(({ name, role, href, notes }) =>
        [...notes.map(({ text }) => `> “${text}”`), `— ${name}, ${role} ([source](${href}))`].join('\n\n'),
      ),
    ].join('\n\n'),
  contact &&
    [
      '## Contact',
      contact.intro,
      [
        `- Email: [${contact.email}](mailto:${contact.email})`,
        ...contact.links.map(({ label, href }) => `- ${label}: [${href}](${href})`),
        `- Website: [${site.url}](${site.url})`,
      ].join('\n'),
    ].join('\n\n'),
]
  .filter(Boolean)
  .join('\n\n')
  .concat('\n');
