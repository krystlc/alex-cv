import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export type PortfolioScrollState = {
  scrollTop: number;
  maxScroll: number;
  globalProgress: number;
  activeIndex: number;
  sectionProgress: number[];
  sectionVisibility: number[];
};

type ScrollOptions = {
  ids: readonly string[];
};

function clamp(value: number, min = 0, max = 1) {
  return Math.min(Math.max(value, min), max);
}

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
  const scrollState = useRef<PortfolioScrollState>({
    scrollTop: 0,
    maxScroll: 0,
    globalProgress: 0,
    activeIndex: initialIndex,
    sectionProgress: stableIds.map(() => 0),
    sectionVisibility: stableIds.map((_, index) => (index === initialIndex ? 1 : 0)),
  });
  const [activeIndex, setActiveIndex] = useState(initialIndex);

  const getSectionRef = useCallback((index: number) => {
    return (node: HTMLElement | null) => {
      sectionRefs.current[index] = node;
    };
  }, []);

  const scrollToIndex = useCallback(
    (index: number, behavior?: ScrollBehavior) => {
      const section = sectionRefs.current[index];

      if (!section) {
        return;
      }

      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      section.scrollIntoView({
        behavior: behavior ?? (reducedMotion ? 'auto' : 'smooth'),
        block: 'start',
      });
    },
    [],
  );

  useEffect(() => {
    let frame = 0;

    const updateScrollState = () => {
      frame = 0;

      const scrollTop = window.scrollY;
      const viewportHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(documentHeight - viewportHeight, 0);
      const marker = scrollTop + viewportHeight * 0.35;
      const sectionProgress: number[] = [];
      const sectionVisibility: number[] = [];
      let nextIndex = 0;

      sectionRefs.current.forEach((section, index) => {
        if (!section) {
          sectionProgress[index] = 0;
          sectionVisibility[index] = 0;
          return;
        }

        const sectionTop = section.getBoundingClientRect().top + scrollTop;
        const sectionHeight = Math.max(section.offsetHeight, 1);
        const sectionBottom = sectionTop + sectionHeight;
        const visibleTop = Math.max(scrollTop, sectionTop);
        const visibleBottom = Math.min(scrollTop + viewportHeight, sectionBottom);
        const visibleHeight = Math.max(visibleBottom - visibleTop, 0);
        const visibilityHeight = Math.min(sectionHeight, viewportHeight);

        sectionProgress[index] = clamp(
          (scrollTop - sectionTop) / sectionHeight,
        );
        sectionVisibility[index] = clamp(visibleHeight / visibilityHeight);

        if (marker >= sectionTop) {
          nextIndex = index;
        }
      });

      const nextId = stableIds[nextIndex];

      scrollState.current = {
        scrollTop,
        maxScroll,
        globalProgress: maxScroll === 0 ? 0 : scrollTop / maxScroll,
        activeIndex: nextIndex,
        sectionProgress,
        sectionVisibility,
      };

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
        frame = window.requestAnimationFrame(updateScrollState);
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

    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(scheduleUpdate);

    sectionRefs.current.forEach((section) => {
      if (section) {
        resizeObserver?.observe(section);
      }
    });

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', handleHashChange);

    const initialFrame = window.requestAnimationFrame(() => {
      const initialHashIndex = stableIds.indexOf(getHashId());

      if (initialHashIndex >= 0) {
        scrollToIndex(initialHashIndex, 'auto');
      }

      updateScrollState();
    });

    return () => {
      window.cancelAnimationFrame(initialFrame);

      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
      }

      resizeObserver?.disconnect();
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
    scrollState,
    scrollToIndex,
  };
}
