import { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { slides } from './content/slides';
import { usePortfolioScroll } from './hooks/usePortfolioScroll';
import { PortfolioScene } from './scene/PortfolioScene';
import { SlideNavigation } from './ui/SlideNavigation';
import { SlideSection } from './ui/SlideSection';
import { WebGLFallback } from './ui/WebGLFallback';

export default function App() {
  const slideIds = useMemo(() => slides.map((slide) => slide.id), []);
  const maxDpr =
    typeof window === 'undefined'
      ? 1
      : Math.min(window.devicePixelRatio || 1, 1.75);
  const {
    activeIndex,
    getSectionRef,
    scrollState,
    scrollToIndex,
  } = usePortfolioScroll({ ids: slideIds });

  return (
    <div className="portfolio-shell">
      <a className="skip-link" href={`#${slides[0].id}`}>
        Skip to CV content
      </a>

      <div className="portfolio-canvas" aria-label="Animated ocean illustrations">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          dpr={[1, maxDpr]}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          fallback={<WebGLFallback />}
        >
          <PortfolioScene slides={slides} scrollState={scrollState} />
        </Canvas>
      </div>

      <SlideNavigation
        slides={slides}
        activeIndex={activeIndex}
        onSelect={scrollToIndex}
      />

      <main id="main-content" className="portfolio-content">
        {slides.map((slide, index) => (
          <SlideSection
            key={slide.id}
            slide={slide}
            index={index}
            active={index === activeIndex}
            sectionRef={getSectionRef(index)}
          />
        ))}
      </main>
    </div>
  );
}
