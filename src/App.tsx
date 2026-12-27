import { useEffect } from 'react';
import { intro, sections } from './content/cv';
import { OceanCanvas } from './ocean/OceanCanvas';
import { Lettering } from './ui/Lettering';
import { Paper } from './ui/Paper';
import { SectionContent } from './ui/SectionContent';

const order = [intro.scene, ...sections.map(({ scene }) => scene)];
const navItems = sections.filter(({ nav }) => nav);

/** These scenes are composed on the left, so their text goes on the right. */
const textOnRight = new Set(['town', 'night']);

export default function App() {
  // The browser looks for the #section before React has rendered it.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
      <OceanCanvas order={order} />
      <div className="grain" aria-hidden="true" />

      <nav className="nav" aria-label="Sections">
        <a className="nav__home" href="#top" aria-label={`${intro.initials}, back to top`}>
          {intro.initials}
        </a>
        {navItems.map(({ id, nav }) => (
          <a key={id} href={`#${id}`}>{nav}</a>
        ))}
      </nav>

      <main>
        <header id="top" className="hero" data-scene={intro.scene}>
          <h1><Lettering text={intro.name} /></h1>
          <p>{intro.role}</p>
          <p className="hero__stack">{intro.stack}</p>
        </header>

        {sections.map(({ id, scene, title, content }) => (
          <section
            key={id}
            id={id}
            data-scene={scene}
            className={textOnRight.has(scene) ? 'chapter chapter--right' : 'chapter'}
            aria-labelledby={`${id}-title`}
          >
            <div className="chapter__column">
              <h2 id={`${id}-title`}><Lettering text={title} /></h2>
              <Paper><SectionContent content={content} /></Paper>
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
