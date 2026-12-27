import { useEffect, useRef } from 'react';
import { intro } from '../content/cv';

/** Share of the screen height scrolled by the time the line has gone under. */
const GONE_AFTER = 0.2;

/** Rests at the foot of the first screen and sinks out of sight on scroll. */
export function HeroFoot() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const sunk = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * GONE_AFTER)));
      el.style.opacity = String(1 - sunk);
      el.style.transform = still.matches ? '' : `translateY(${sunk * 100}%)`;
      // Also takes the arrow out of reach of the mouse and the Tab key.
      el.style.visibility = sunk === 1 ? 'hidden' : '';
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="hero__foot" ref={ref}>
      <p>{intro.experience}</p>
      <a href="#about" aria-label="Continue to About">
        <svg viewBox="0 0 24 28" width="24" height="28" aria-hidden="true">
          <path d="M12 3 C12.6 10 11.5 17 12 25 M4 17 C7 19 10 22 12 25 C14 22 17 19 20 17.5" />
        </svg>
      </a>
    </div>
  );
}
