import type { About, Contact, CvSection, Experience, Voices } from '../content/cv';
import { Icon } from './Icon';
import { Lettering } from './Lettering';
import { SkillsText } from './SkillsText';

interface OpenChapterProps {
  titleId: string;
  title: string;
  content: CvSection['content'];
}

function AboutText({ paragraphs, facts }: About) {
  return (
    <>
      {paragraphs.map((text) => <p key={text}>{text}</p>)}
      <ul className="open__facts">
        {facts.map(({ value, label }) => (
          <li key={value}>
            <strong>{value}</strong>
            {label}
          </li>
        ))}
      </ul>
    </>
  );
}

function ExperienceText({ jobs }: Experience) {
  return (
    <ol className="jobs">
      {jobs.map(({ role, company, href, dates, stack, summary }) => (
        <li key={company}>
          <div className="jobs__head">
            <h3>{role}</h3>
            {dates && <span>{dates}</span>}
          </div>
          <p className="jobs__where">
            <a href={href} target="_blank" rel="noopener noreferrer">{company}</a>
            <span>{stack.join(' • ')}</span>
          </p>
          <p>{summary}</p>
        </li>
      ))}
    </ol>
  );
}

function VoicesText({ people }: Voices) {
  return people.map(({ name, role, href, notes }) => (
    <figure className="notes" key={name}>
      <blockquote>
        {notes.map(({ icon, text }) => (
          <div className="notes__note" key={text}>
            <Icon name={icon} />
            <p>“{text}”</p>
          </div>
        ))}
      </blockquote>
      <figcaption>
        <strong>{name}</strong>
        {role}
        <a href={href} target="_blank" rel="noopener noreferrer">Read more on LinkedIn</a>
      </figcaption>
    </figure>
  ));
}

function ContactText({ intro, email, links, credit, place }: Contact) {
  return (
    <>
      <p className="contact__intro">{intro}</p>
      <a className="button contact__email" href={`mailto:${email}`}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M3 5.6 C9 5 15 5 21 5.5 C21.4 10 21.3 14.5 20.8 18.8 C15 19.3 9 19.2 3.2 18.7 C2.7 14.4 2.6 10 3 5.6Z M3.4 6.4 C6 9.4 9 12 12 13.6 C15 12 18 9.4 20.6 6.4" />
        </svg>
        {email}
      </a>
      <ul className="contact__links">
        {links.map(({ label, href }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          </li>
        ))}
      </ul>
      <footer className="contact__foot">
        <p>
          {credit}
          <span>{place}</span>
        </p>
        <a href="#top">Top <span aria-hidden="true">↑</span></a>
      </footer>
    </>
  );
}

/** Text set straight onto the water, which pales and calms behind it. */
export function OpenChapter({ titleId, title, content }: OpenChapterProps) {
  const deep = content.kind !== 'about' && content.kind !== 'experience';
  return (
    <div className={`open open--${content.kind}${deep ? ' open--deep' : ''}`}>
      <div className="open__text" data-calm>
        <p className="open__eyebrow">{content.eyebrow}</p>
        <h2 id={titleId}><Lettering text={title} /></h2>
        {content.kind === 'about' && <AboutText {...content} />}
        {content.kind === 'experience' && <ExperienceText {...content} />}
        {content.kind === 'skills' && <SkillsText {...content} />}
        {content.kind === 'voices' && <VoicesText {...content} />}
        {content.kind === 'contact' && <ContactText {...content} />}
      </div>
      {'next' in content && (
        <a className="button open__next" href={content.next.href}>
          {content.next.label} <span aria-hidden="true">↓</span>
        </a>
      )}
    </div>
  );
}
