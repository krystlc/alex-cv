import { useCallback, useEffect, useRef, useState } from 'react';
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
  const [submerged, setSubmerged] = useState(false);

  // Takes the colour of the water once the hero has gone up behind it.
  useEffect(() => {
    const hero = document.getElementById('top');
    if (!hero || !bar.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setSubmerged(!entry.isIntersecting),
      { rootMargin: `-${bar.current.offsetHeight}px 0px 0px` },
    );
    observer.observe(hero);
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
    <nav ref={bar} className={submerged ? 'bar bar--sea' : 'bar'} aria-label="Sections">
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
