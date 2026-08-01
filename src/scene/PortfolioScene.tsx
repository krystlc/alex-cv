import { useMemo } from 'react';
import type { SlideDefinition, WaveLayerConfig } from '../content/slides';
import type { PortfolioScrollState } from '../hooks/usePortfolioScroll';
import { OutlineElement } from './OutlineElement';
import { PaperOverlay } from './PaperOverlay';
import { WaveField } from './WaveField';
import { WaveRegion } from './WaveRegion';
import { resolveWaveLayers } from './waveMotion';

type PortfolioSceneProps = {
  slides: readonly SlideDefinition[];
  scrollState: { current: PortfolioScrollState };
};

function WaveLayer({
  slideIndex,
  layerIndex,
  renderOrder,
  wave,
  scrollState,
}: {
  slideIndex: number;
  layerIndex: number;
  renderOrder: number;
  wave: WaveLayerConfig;
  scrollState: { current: PortfolioScrollState };
}) {
  if (wave.mask && wave.mask.kind !== 'full') {
    return (
      <WaveRegion
        slideIndex={slideIndex}
        layerIndex={layerIndex}
        renderOrder={renderOrder}
        wave={wave}
        scrollState={scrollState}
      />
    );
  }

  return (
    <WaveField
      slideIndex={slideIndex}
      layerIndex={layerIndex}
      renderOrder={renderOrder}
      wave={wave}
      scrollState={scrollState}
    />
  );
}

export function PortfolioScene({ slides, scrollState }: PortfolioSceneProps) {
  const resolvedWaves = useMemo(
    () => slides.map((slide) => resolveWaveLayers(slide.waves)),
    [slides],
  );

  return (
    <group>
      {slides.map((slide, slideIndex) => {
        const waves = resolvedWaves[slideIndex];
        const backgroundWaves = waves.filter(
          (wave) => wave.role !== 'foreground',
        );
        const foregroundWaves = waves.filter(
          (wave) => wave.role === 'foreground',
        );
        const occlusionWave =
          foregroundWaves.find((wave) => wave.occludes) ??
          foregroundWaves[0] ??
          waves[0];
        const defaultCurrentWave =
          waves.find((wave) => wave.role === 'background') ??
          waves[0];

        return (
          <group key={slide.id}>
            {backgroundWaves.map((wave) => {
              const layerIndex = waves.indexOf(wave);

              return (
                <WaveLayer
                  key={wave.id}
                  slideIndex={slideIndex}
                  layerIndex={layerIndex}
                  renderOrder={slideIndex * 100 + layerIndex}
                  wave={wave}
                  scrollState={scrollState}
                />
              );
            })}

            {slide.layers.map((layer) => (
              <OutlineElement
                key={layer.id}
                index={slideIndex}
                layer={layer}
                palette={slide.palette}
                wave={occlusionWave}
                currentWave={
                  waves.find((wave) => wave.id === layer.currentSource) ??
                  defaultCurrentWave
                }
                scrollState={scrollState}
              />
            ))}

            {foregroundWaves.map((wave) => {
              const layerIndex = waves.indexOf(wave);

              return (
                <WaveLayer
                  key={wave.id}
                  slideIndex={slideIndex}
                  layerIndex={layerIndex}
                  renderOrder={slideIndex * 100 + 80 + layerIndex}
                  wave={wave}
                  scrollState={scrollState}
                />
              );
            })}
          </group>
        );
      })}
      <PaperOverlay scrollState={scrollState} />
    </group>
  );
}
