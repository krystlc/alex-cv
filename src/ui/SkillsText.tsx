import { useState } from 'react';
import { skillGroups, type SkillGroup, type Skills } from '../content/cv';
import { Icon } from './Icon';

const filters = ['All', ...skillGroups] as const;

export function SkillsText({ items }: Skills) {
  const [filter, setFilter] = useState<'All' | SkillGroup>('All');
  const shown = items.filter(({ groups }) => filter === 'All' || groups.includes(filter));

  return (
    <>
      <div className="skills__filters" role="group" aria-label="Filter skills">
        {filters.map((name) => (
          <button key={name} type="button" aria-pressed={name === filter} onClick={() => setFilter(name)}>
            {name}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{shown.length} skills shown</p>
      {/* Room for the full list is kept, so filtering never moves the page. */}
      <ul className="skills" style={{ minHeight: `calc(${Math.ceil(items.length / 2)} * var(--row))` }}>
        {shown.map(({ name, icon }) => (
          <li key={name}>
            <Icon name={icon} />
            {name}
          </li>
        ))}
      </ul>
    </>
  );
}
