import * as THREE from 'three';
import type { WaveConfig, WavePattern } from '../content/slides';

export const MAX_WAVE_PATTERNS = 4;

function getPatternType(pattern: WavePattern) {
  switch (pattern.kind) {
    case 'flow':
      return 0;
    case 'swirl':
      return 1;
    case 'converge':
      return 2;
    case 'cross':
      return 3;
  }
}

export function createWaveUniforms(waves: WaveConfig, seed: number) {
  const patternType = new Float32Array(MAX_WAVE_PATTERNS);
  const patternOrigin = Array.from(
    { length: MAX_WAVE_PATTERNS },
    () => new THREE.Vector2(),
  );
  const patternDirection = Array.from(
    { length: MAX_WAVE_PATTERNS },
    () => new THREE.Vector2(1, 0),
  );
  const patternParams = Array.from(
    { length: MAX_WAVE_PATTERNS },
    () => new THREE.Vector4(),
  );

  waves.patterns.slice(0, MAX_WAVE_PATTERNS).forEach((pattern, index) => {
    patternType[index] = getPatternType(pattern);
    patternParams[index].set(
      pattern.frequency,
      pattern.amplitude,
      pattern.strength,
      0,
    );

    if (pattern.kind === 'flow') {
      patternDirection[index].set(
        Math.cos(pattern.direction),
        Math.sin(pattern.direction),
      );
    }

    if (pattern.kind === 'swirl') {
      patternOrigin[index].set(pattern.origin[0], pattern.origin[1]);
      patternParams[index].w = pattern.curl;
    }

    if (pattern.kind === 'converge') {
      patternOrigin[index].set(pattern.origin[0], pattern.origin[1]);
      patternParams[index].w = pattern.curvature;
    }

    if (pattern.kind === 'cross') {
      patternDirection[index].set(
        Math.cos(pattern.firstDirection),
        Math.sin(pattern.firstDirection),
      );
      patternParams[index].w = pattern.secondDirection;
    }
  });

  return {
    uTime: { value: 0 },
    uProgress: { value: 0 },
    uSpeed: { value: waves.speed },
    uLineDensity: { value: waves.lineDensity },
    uLineThickness: { value: waves.lineThickness },
    uLineOpacity: { value: waves.lineOpacity },
    uJitter: { value: waves.jitter },
    uSeed: { value: seed },
    uPatternCount: { value: Math.min(waves.patterns.length, MAX_WAVE_PATTERNS) },
    uPatternType: { value: patternType },
    uPatternOrigin: { value: patternOrigin },
    uPatternDirection: { value: patternDirection },
    uPatternParams: { value: patternParams },
    uViewport: { value: new THREE.Vector2(1, 1) },
  };
}
