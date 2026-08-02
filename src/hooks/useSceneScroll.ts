import { useEffect, useState } from 'react';

export function useSceneScroll(sceneCount: number) {
  const [scenePosition, setScenePosition] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewportHeight = Math.max(window.innerHeight, 1);
      const maxPosition = Math.max(sceneCount - 1, 0);
      const nextPosition = Math.min(
        Math.max(window.scrollY / viewportHeight, 0),
        maxPosition,
      );
      setScenePosition(nextPosition);
    };

    const scheduleUpdate = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, [sceneCount]);

  return scenePosition;
}
