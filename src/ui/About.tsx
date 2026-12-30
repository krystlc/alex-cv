import { sceneStyle } from '../backdrop/scenes';
import { Passer, Water } from '../backdrop/Sprites';
import { about } from '../content/cv';

export function About() {
  return (
    <section id="about" className="chapter chapter--split" aria-labelledby="about-title" style={sceneStyle('about')}>
      <Water scene="about" />
      <Passer scene="about" />
      <h2 id="about-title">{about.title}</h2>
      <div className="about__text">
        {about.paragraphs.map((text) => <p key={text}>{text}</p>)}
        <dl className="about__facts">
          {about.facts.map(({ value, label }) => (
            <div key={label}>
              <dt className="tech">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
