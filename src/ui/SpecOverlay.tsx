import { useEffect, useState, type CSSProperties } from 'react';
import { scenes } from '../backdrop/scenes';
import { compactJson, specs } from '../content/specs';
import { useDepth } from '../state/depth';

interface Layout {
  width: number;
  height: number;
  /** Where each section is on the page, in the order of `specs`. */
  boxes: { top: number; left: number; width: number; height: number }[];
}

function measure(): Layout {
  return {
    width: window.innerWidth,
    height: window.innerHeight,
    boxes: specs.map(({ id }) => {
      const { top, left, width, height } = document.getElementById(id)!.getBoundingClientRect();
      return { top: top + window.scrollY, left: left + window.scrollX, width, height };
    }),
  };
}

function useLayout() {
  const [layout, setLayout] = useState(measure);

  useEffect(() => {
    const update = () => setLayout(measure());
    // The body grows whenever a section does.
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  return layout;
}

/** Frames drawn per second, over the last half second. */
function Fps() {
  const [fps, setFps] = useState<number>();

  useEffect(() => {
    let frames = 0;
    let since = performance.now();
    let frame = requestAnimationFrame(function count(now) {
      frames += 1;
      const elapsed = now - since;
      if (elapsed >= 500) {
        // A hidden tab draws nothing, so a long gap says nothing about speed.
        if (elapsed < 2000) setFps(Math.round((frames * 1000) / elapsed));
        frames = 0;
        since = now;
      }
      frame = requestAnimationFrame(count);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return fps ?? '–';
}

/** The section at a third of the way down the screen, or the last one at the end of the page. */
function activeIndex({ height, boxes }: Layout, scrollY: number, metres: number) {
  if (metres <= -99.5) return boxes.length - 1;
  const reached = boxes.filter(({ top }) => top - scrollY <= height / 3);
  return Math.max(0, reached.length - 1);
}

export function SpecOverlay({ onClose }: { onClose: () => void }) {
  const layout = useLayout();
  const { scrollY, metres } = useDepth();
  const active = activeIndex(layout, scrollY, metres);
  const { component, spec } = specs[active];

  useEffect(() => {
    const press = ({ key }: KeyboardEvent) => {
      // An open menu takes Escape first.
      const menuOpen = 'popover' in HTMLElement.prototype && document.querySelector(':popover-open');
      if (key === 'Escape' && !menuOpen) onClose();
    };
    window.addEventListener('keydown', press);
    return () => window.removeEventListener('keydown', press);
  }, [onClose]);

  return (
    <>
      <div className="spec__bounds" aria-hidden="true">
        {layout.boxes.map((box, i) => (
          <div
            key={specs[i].id}
            className={i === active ? 'spec__box spec__box--active' : 'spec__box'}
            style={{ ...box, '--color-accent': scenes.find(({ id }) => id === specs[i].id)?.accent } as CSSProperties}
          >
            <span className="tech tech--depth">
              {`<${specs[i].component}> ${Math.round(box.width)} × ${Math.round(box.height)}`}
            </span>
          </div>
        ))}
      </div>
      <aside className="spec" aria-label="Spec mode">
        <div className="spec__panel">
          <dl className="spec__readings tech">
            <div><dt>Depth</dt><dd>{Math.round(metres)}m</dd></div>
            <div><dt>FPS</dt><dd><Fps /></dd></div>
            <div><dt>Viewport</dt><dd>{layout.width} × {layout.height}</dd></div>
            <div><dt>Section</dt><dd>{component}</dd></div>
          </dl>
          <pre><code>{compactJson(spec)}</code></pre>
        </div>
      </aside>
    </>
  );
}
