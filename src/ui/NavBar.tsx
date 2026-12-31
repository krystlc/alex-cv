import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { scenes } from '../backdrop/scenes';
import { intro, nav } from '../content/cv';
import { SpecToggle, type Overlay } from './SpecToggle';

/**
 * Always opaque, so nothing painted ever shows behind its text. The links are a
 * native popover on small screens: that brings Escape, a press outside and
 * focus handling with it, and works without JavaScript.
 */
export function NavBar({ specOpen, onSpecChange }: {
  specOpen: boolean;
  onSpecChange: (overlay: Overlay | null) => void;
}) {
  const links = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [scene, setScene] = useState<(typeof scenes)[number]>();

  // Takes the colour of the water of the section that is right below it.
  useEffect(() => {
    if (!bar.current) return;
    const seen = new Set<string>();
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (isIntersecting) seen.add(target.id);
        else seen.delete(target.id);
      }
      // Several can be in view, and the first one is the highest.
      setScene(seen.has('top') ? undefined : scenes.find(({ id }) => seen.has(id)));
    }, { rootMargin: `-${bar.current.offsetHeight + 1}px 0px 0px` });
    for (const id of ['top', ...scenes.map(({ id }) => id)]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  const close = useCallback(() => {
    if (links.current?.matches(':popover-open')) links.current.hidePopover();
  }, []);

  useEffect(() => {
    const roomy = window.matchMedia('(min-width: 48rem)');
    roomy.addEventListener('change', close);
    return () => roomy.removeEventListener('change', close);
  }, [close]);

  return (
    <nav
      ref={bar}
      className={scene ? 'bar bar--sea' : 'bar'}
      style={{ backgroundColor: scene?.water[1], '--color-accent': scene?.accent } as CSSProperties}
      aria-label="Sections"
    >
      <a className="bar__home" href="#top" aria-label={`${intro.initials}, back to top`}>{intro.initials}</a>
      <div ref={links} id="section-links" className="bar__links" popover="auto">
        {nav.map(({ label, href }) => (
          <a key={href} href={href} onClick={close}>{label}</a>
        ))}
      </div>
      <button className="bar__toggle" type="button" popoverTarget="section-links">Menu</button>
      <SpecToggle open={specOpen} onChange={onSpecChange} />
    </nav>
  );
}
