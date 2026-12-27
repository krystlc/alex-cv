import { useEffect, useState } from 'react';
import { intro, sections } from '../content/cv';

const items = sections.filter(({ nav }) => nav);

export function NavBar() {
  const [open, setOpen] = useState(false);
  const [underWater, setUnderWater] = useState(false);

  useEffect(() => {
    const update = () => setUnderWater(window.scrollY > window.innerHeight * 0.12);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onPress = (event: PointerEvent) => {
      if (!(event.target as Element).closest('.bar')) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPress);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPress);
    };
  }, [open]);

  return (
    <nav className={underWater ? 'bar bar--paper' : 'bar'} aria-label="Sections">
      <a className="bar__home" href="#top" aria-label={`${intro.initials}, back to top`} onClick={() => setOpen(false)}>
        {intro.initials}
      </a>
      <button
        className="bar__toggle"
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="section-links"
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
          <path d={open ? 'M5 5 L19 19 M19 5 L5 19' : 'M3 6 H21 M3 12 H21 M3 18 H21'} />
        </svg>
      </button>
      <div id="section-links" className={open ? 'bar__links bar__links--open' : 'bar__links'}>
        {items.map(({ id, nav }) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{nav}</a>
        ))}
      </div>
    </nav>
  );
}
