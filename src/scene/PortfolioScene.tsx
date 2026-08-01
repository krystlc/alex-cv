import type { SlideDefinition } from '../content/slides';
import type { PortfolioScrollState } from '../hooks/usePortfolioScroll';
import { WaveField } from './WaveField';

type PortfolioSceneProps = {
  slides: readonly SlideDefinition[];
  scrollState: { current: PortfolioScrollState };
};

export function PortfolioScene({ slides, scrollState }: PortfolioSceneProps) {
  return (
    <group>
      {slides.map((slide, index) => (
        <WaveField
          key={slide.id}
          index={index}
          palette={slide.palette}
          scrollState={scrollState}
        />
      ))}
    </group>
  );
}
