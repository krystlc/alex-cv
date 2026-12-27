import type { CvSection } from '../content/cv';

const external = { target: '_blank', rel: 'noopener noreferrer' };

export function SectionContent({ content }: { content: CvSection['content'] }) {
  switch (content.kind) {
    case 'about':
      return content.paragraphs.map((text) => <p key={text}>{text}</p>);

    case 'job':
      return (
        <>
          <p className="lead">
            {content.role} at{' '}
            <a href={content.href} {...external}>{content.company}</a>
          </p>
          <ul className="points">
            {content.points.map(({ label, text }) => (
              <li key={label}>
                <strong>{label}</strong>
                {text}
              </li>
            ))}
          </ul>
        </>
      );

    case 'skills':
      return (
        <>
          <p>{content.intro}</p>
          {content.groups.map(({ label, tools, text }) => (
            <section className="skill" key={label}>
              <h3>{label}</h3>
              <p className="skill__tools">{tools}</p>
              <p>{text}</p>
            </section>
          ))}
        </>
      );

    case 'quote':
      return (
        <figure>
          <blockquote>
            {content.paragraphs.map((text) => <p key={text}>{text}</p>)}
          </blockquote>
          <figcaption>
            <strong>{content.author}</strong>
            {content.authorRole}
          </figcaption>
          <p>
            <a href={content.href} {...external}>Read more on LinkedIn</a>
          </p>
        </figure>
      );

    case 'contact':
      return (
        <>
          <p className="lead">{content.intro}</p>
          <ul className="links">
            {content.links.map(({ label, text, href }) => (
              <li key={label}>
                <a href={href} {...(href.startsWith('http') ? external : {})}>
                  <strong>{label}</strong>
                  <span>{text}</span>
                </a>
              </li>
            ))}
          </ul>
        </>
      );
  }
}
