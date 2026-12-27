import { useEffect } from 'react';
import { intro, sections } from './content/cv';
import { OceanCanvas } from './ocean/OceanCanvas';
import { Lettering } from './ui/Lettering';
import { OpenChapter } from './ui/OpenChapter';
import { NavBar } from './ui/NavBar';

const order = [intro.scene, ...sections.map(({ scene }) => scene)];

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

      <NavBar />

      <main>
        <header id="top" className="hero" data-scene={intro.scene}>
          <div className="hero__screen">
            <div>
              <p className="hero__availability">{intro.availability}</p>
              <h1><Lettering text={intro.name} /></h1>
              <p className="hero__role">{intro.role}</p>
              <p className="hero__stack">{intro.stack}</p>
              <div className="hero__actions">
                <a className="button" href="#experience">Explore Experience</a>
                <a className="hero__contact" href="#contact">
                  Get in Touch <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
            <div className="hero__foot">
              <p>{intro.experience}</p>
              <a href="#about" aria-label="Continue to About">
                <svg viewBox="0 0 24 28" width="24" height="28" aria-hidden="true">
                  <path d="M12 3 C12.6 10 11.5 17 12 25 M4 17 C7 19 10 22 12 25 C14 22 17 19 20 17.5" />
                </svg>
              </a>
            </div>
          </div>
        </header>

        {sections.map(({ id, scene, title, content }) => (
          <section
            key={id}
            id={id}
            data-scene={scene}
            className="chapter"
            aria-labelledby={`${id}-title`}
          >
            <OpenChapter titleId={`${id}-title`} title={title} content={content} />
          </section>
        ))}
      </main>
    </>
  );
}
