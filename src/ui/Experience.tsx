import { experience } from '../content/cv';

export function Experience() {
  return (
    <section id="experience" className="chapter" aria-labelledby="experience-title">
      <p className="chapter__depth tech tech--depth">-40m / BELOW THE LINE</p>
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
