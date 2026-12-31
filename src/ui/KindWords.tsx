import { sceneStyle } from '../backdrop/scenes';
import { Water } from '../backdrop/Sprites';
import { testimonial } from '../content/cv';

export function KindWords() {
  const { title, name, role, href, excerpts } = testimonial;

  return (
    <section id="testimonial" className="chapter" aria-labelledby="testimonial-title" style={sceneStyle('testimonial')}>
      <Water scene="testimonial" />
      <h2 id="testimonial-title">{title}</h2>
      <figure className="words">
        <blockquote cite={href}>
          {excerpts.map((text) => <p key={text}>“{text}”</p>)}
        </blockquote>
        <figcaption>
          <strong>{name}</strong>
          <span>{role}</span>
          <a href={href} target="_blank" rel="noopener noreferrer">Read more on LinkedIn</a>
        </figcaption>
      </figure>
    </section>
  );
}
