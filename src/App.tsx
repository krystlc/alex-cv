import { useEffect } from 'react';
import { Backdrop } from './backdrop/Backdrop';
import { Sea, Sky } from './backdrop/Sprites';
import { intro, sections } from './content/cv';
import { HeroFoot } from './ui/HeroFoot';
import { Lettering } from './ui/Lettering';
import { OpenChapter } from './ui/OpenChapter';
import { NavBar } from './ui/NavBar';

export default function App() {
  // The browser looks for the #section before React has rendered it.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
      <Backdrop />
      <NavBar />

      <main>
        <header id="top" className="hero">
          <Sky />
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
            <HeroFoot />
          </div>
        </header>

        <div className="depths">
          <Sea />
          {sections.map(({ id, title, content }) => (
            <section key={id} id={id} className="chapter" aria-labelledby={`${id}-title`}>
              <OpenChapter titleId={`${id}-title`} title={title} content={content} />
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
