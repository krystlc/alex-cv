import { useCallback, useEffect, useState } from 'react';
import { Backdrop } from './backdrop/Backdrop';
import { SpecMode } from './backdrop/mode';
import { About } from './ui/About';
import { Experience } from './ui/Experience';
import { Footer } from './ui/Footer';
import { Hero } from './ui/Hero';
import { KindWords } from './ui/KindWords';
import { NavBar } from './ui/NavBar';
import type { Overlay } from './ui/SpecToggle';
import { Skills } from './ui/Skills';
import { Systems } from './ui/Systems';

export default function App() {
  const [SpecOverlay, setSpecOverlay] = useState<Overlay | null>(null);
  // Wrapped, because React would call a bare component as an updater.
  const showOverlay = useCallback((overlay: Overlay | null) => setSpecOverlay(() => overlay), []);

  // The browser looks for the #section before React has rendered it.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <SpecMode value={SpecOverlay !== null}>
      <Backdrop spec={SpecOverlay !== null} />
      <NavBar specOpen={SpecOverlay !== null} onSpecChange={showOverlay} />
      <main>
        <Hero />
        <div className="depths">
          <About />
          <Experience />
          <Systems />
          <Skills />
          <KindWords />
        </div>
      </main>
      <Footer />
      {SpecOverlay && <SpecOverlay onClose={() => showOverlay(null)} />}
    </SpecMode>
  );
}
