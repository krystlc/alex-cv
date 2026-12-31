import { Suspense, lazy, useEffect, useState, type ComponentType } from 'react';
import { preferCss, useMode } from './mode';
import type { SceneProps } from './Scene';

// The only way into three.js. Without it, the HTML sprites simply stay.
const Scene = lazy<ComponentType<SceneProps>>(() => import('./Scene').catch(() => {
  preferCss();
  return { default: () => null };
}));

/** Calls back once the browser has painted the page. */
function afterFirstPaint(done: () => void) {
  if (performance.getEntriesByName('first-contentful-paint').length > 0) {
    const timer = setTimeout(done);
    return () => clearTimeout(timer);
  }
  if (window.PerformanceObserver?.supportedEntryTypes?.includes('paint')) {
    const observer = new PerformanceObserver((list) => {
      if (list.getEntriesByName('first-contentful-paint').length === 0) return;
      observer.disconnect();
      done();
    });
    observer.observe({ type: 'paint', buffered: true });
    return () => observer.disconnect();
  }
  // The second frame starts after the first one is on screen.
  let frame = requestAnimationFrame(() => {
    frame = requestAnimationFrame(done);
  });
  return () => cancelAnimationFrame(frame);
}

/** Sets the sprites in motion, or swaps them for the canvas. `spec` shows it all as lines. */
export function Backdrop({ spec }: { spec: boolean }) {
  const mode = useMode();
  const [painted, setPainted] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => afterFirstPaint(() => setPainted(true)), []);

  // Styles in backdrop.css follow the mode, and hide the sprites once `live`.
  useEffect(() => {
    const { dataset } = document.documentElement;
    dataset.backdrop = mode === 'r3f' && live ? 'live' : mode;
    return () => {
      delete dataset.backdrop;
    };
  }, [mode, live]);

  useEffect(() => {
    document.documentElement.toggleAttribute('data-spec', spec);
  }, [spec]);

  if (mode !== 'r3f' || !painted) return null;
  return (
    <Suspense fallback={null}>
      <Scene spec={spec} onLive={setLive} onFail={preferCss} />
    </Suspense>
  );
}
