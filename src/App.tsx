import { useEffect } from 'react';
import { Backdrop } from './backdrop/Backdrop';
import { Sea } from './backdrop/Sprites';
import { About } from './ui/About';
import { Experience } from './ui/Experience';
import { Footer } from './ui/Footer';
import { Hero } from './ui/Hero';
import { KindWords } from './ui/KindWords';
import { NavBar } from './ui/NavBar';
import { Skills } from './ui/Skills';
import { Systems } from './ui/Systems';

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
        <Hero />
        <div className="depths">
          <Sea />
          <About />
          <Experience />
          <Systems />
          <Skills />
          <KindWords />
        </div>
      </main>
      <Footer />
    </>
  );
}
