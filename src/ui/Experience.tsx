import { sceneStyle } from '../backdrop/scenes';
import { Passer, Water } from '../backdrop/Sprites';
import { experience } from '../content/cv';

export function Experience() {
  return (
    <section id="experience" className="chapter" aria-labelledby="experience-title" style={sceneStyle('experience')}>
      <Water scene="experience" />
      <p className="chapter__depth tech tech--depth">-40m / BELOW THE LINE</p>
      <Passer scene="experience" />
      <h2 id="experience-title">{experience.title}</h2>
      <ol className="roles">
        {experience.jobs.map(({ role, company, href, dates }) => (
          <li key={company}>
            <h3>{role}</h3>
            <a href={href} target="_blank" rel="noopener noreferrer">{company}</a>
            {dates && <span className="tech">{dates}</span>}
          </li>
        ))}
      </ol>
    </section>
  );
}
