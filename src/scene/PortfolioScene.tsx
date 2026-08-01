import type { SlideDefinition } from '../content/slides';
import type { PortfolioScrollState } from '../hooks/usePortfolioScroll';
import { OutlineElement } from './OutlineElement';
import { PaperOverlay } from './PaperOverlay';
import { WaveField } from './WaveField';

type PortfolioSceneProps = {
  slides: readonly SlideDefinition[];
  scrollState: { current: PortfolioScrollState };
};

export function PortfolioScene({ slides, scrollState }: PortfolioSceneProps) {
  return (
    <group>
      {slides.map((slide, index) => (
        <group key={slide.id}>
          <WaveField
            index={index}
            palette={slide.palette}
            waves={slide.waves}
            scrollState={scrollState}
          />
          {slide.layers.map((layer) => (
            <OutlineElement
              key={layer.id}
              index={index}
              layer={layer}
              palette={slide.palette}
              waves={slide.waves}
              scrollState={scrollState}
            />
          ))}
        </group>
      ))}
      <PaperOverlay scrollState={scrollState} />
    </group>
  );
}
