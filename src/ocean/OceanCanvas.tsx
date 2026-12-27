import { useEffect, useRef } from 'react';
import { clamp } from './ink';
import { startOcean, type Calm } from './engine';
import type { SceneId } from './scenes';

interface OceanCanvasProps {
  /** One scene per `[data-scene]` element on the page, in document order. */
  order: SceneId[];
}

export function OceanCanvas({ order }: OceanCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    let tops: number[] = [];
    let calms: Calm[] = [];
    const measure = () => {
      tops = [...document.querySelectorAll('[data-scene]')].map(
        (el) => el.getBoundingClientRect().top + window.scrollY,
      );
      calms = [...document.querySelectorAll('[data-calm]')].map((el) => {
        const { left, right, top, bottom } = el.getBoundingClientRect();
        return { left, right, top: top + window.scrollY, bottom: bottom + window.scrollY };
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener('resize', measure);

    // A scene turns while its section travels from just below the screen to its
    // upper part, which is the stretch where no text covers the water.
    const getPosition = () => {
      const vh = window.innerHeight;
      let position = 0;
      for (let i = 1; i < tops.length; i += 1) {
        position += clamp((window.scrollY + vh * 1.2 - tops[i]) / (vh * 0.95));
      }
      return position;
    };

    const getCalm = () => {
      const y = window.scrollY;
      const calm = calms.find(({ top, bottom }) => bottom > y && top < y + window.innerHeight);
      return calm && { ...calm, top: calm.top - y, bottom: calm.bottom - y };
    };

    const stop = startOcean(canvas, order, getPosition, getCalm);
    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [order]);

  return <canvas ref={ref} className="ocean" aria-hidden="true" />;
}
