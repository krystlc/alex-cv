import { sceneStyle } from '../backdrop/scenes';
import { Water } from '../backdrop/Sprites';
import { skillGroups, skills } from '../content/cv';

export function Skills() {
  return (
    <section id="skills" className="chapter" aria-labelledby="skills-title" style={sceneStyle('skills')}>
      <Water scene="skills" />
      <h2 id="skills-title">{skills.title}</h2>
      <dl className="skills">
        {skillGroups.map((group) => (
          <div key={group}>
            <dt className="tech">{group}</dt>
            {skills.items.filter(({ groups }) => groups[0] === group).map(({ name }) => <dd key={name}>{name}</dd>)}
          </div>
        ))}
      </dl>
    </section>
  );
}
