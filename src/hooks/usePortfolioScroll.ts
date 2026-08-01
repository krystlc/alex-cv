import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

type ScrollOptions = {
  ids: readonly string[];
};

function getHashId() {
  if (typeof window === 'undefined') {
    return '';
  }

  return decodeURIComponent(window.location.hash.slice(1));
}

function getInitialIndex(ids: readonly string[]) {
  const hashId = getHashId();
  const hashIndex = ids.indexOf(hashId);

  return hashIndex >= 0 ? hashIndex : 0;
}

function isEditableTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  return (
    target.isContentEditable ||
    target.tagName === 'INPUT' ||
    target.tagName === 'TEXTAREA' ||
    target.tagName === 'SELECT'
  );
}

export function usePortfolioScroll({ ids }: ScrollOptions) {
  const stableIds = useMemo(() => [...ids], [ids]);
  const initialIndex = useMemo(() => getInitialIndex(stableIds), [stableIds]);
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);
  const activeIndexRef = useRef(initialIndex);
  const [activeIndex, setActiveIndex] = useState(initialIndex);

  const getSectionRef = useCallback((index: number) => {
    return (node: HTMLElement | null) => {
      sectionRefs.current[index] = node;
    };
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const section = sectionRefs.current[index];

      if (!section) {
        return;
      }

      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      section.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    [],
  );

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      frame = 0;

      const marker = window.scrollY + window.innerHeight * 0.35;
      let nextIndex = 0;

      sectionRefs.current.forEach((section, index) => {
        if (!section) {
          return;
        }

        const sectionTop = section.getBoundingClientRect().top + window.scrollY;

        if (marker >= sectionTop) {
          nextIndex = index;
        }
      });

      const nextId = stableIds[nextIndex];

      if (!nextId) {
        return;
      }

      if (window.location.hash !== `#${nextId}`) {
        window.history.replaceState(null, '', `#${nextId}`);
      }

      if (activeIndexRef.current !== nextIndex) {
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    };

    const scheduleUpdate = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(updateActiveSection);
      }
    };

    const handleHashChange = () => {
      const hashIndex = stableIds.indexOf(getHashId());

      if (hashIndex < 0) {
        return;
      }

      activeIndexRef.current = hashIndex;
      setActiveIndex(hashIndex);
      scrollToIndex(hashIndex);
    };

    const resizeObserver = new ResizeObserver(scheduleUpdate);

    sectionRefs.current.forEach((section) => {
      if (section) {
        resizeObserver.observe(section);
      }
    });

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', handleHashChange);

    const initialFrame = window.requestAnimationFrame(() => {
      const initialHashIndex = stableIds.indexOf(getHashId());

      if (initialHashIndex >= 0) {
        scrollToIndex(initialHashIndex);
      }

      updateActiveSection();
    });

    return () => {
      window.cancelAnimationFrame(initialFrame);

      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }

      resizeObserver.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [scrollToIndex, stableIds]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      if (isEditableTarget(event.target)) {
        return;
      }

      let nextIndex: number | null = null;

      switch (event.key) {
        case 'ArrowDown':
        case 'PageDown':
          nextIndex = Math.min(activeIndexRef.current + 1, stableIds.length - 1);
          break;
        case 'ArrowUp':
        case 'PageUp':
          nextIndex = Math.max(activeIndexRef.current - 1, 0);
          break;
        case 'Home':
          nextIndex = 0;
          break;
        case 'End':
          nextIndex = stableIds.length - 1;
          break;
        default:
          break;
      }

      if (nextIndex === null || nextIndex === activeIndexRef.current) {
        return;
      }

      event.preventDefault();
      scrollToIndex(nextIndex);
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [scrollToIndex, stableIds.length]);

  return {
    activeIndex,
    activeSlideId: stableIds[activeIndex] ?? null,
    getSectionRef,
    scrollToIndex,
  };
}
