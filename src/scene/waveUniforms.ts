import * as THREE from 'three';
import type {
  WaveLayerConfig,
  WavePattern,
} from '../content/slides';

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

function getMaskUniforms(wave: WaveLayerConfig) {
  const mask = wave.mask ?? { kind: 'full' as const };
  const maskType = mask.kind === 'full'
    ? 0
    : mask.kind === 'ellipse'
      ? 1
      : mask.kind === 'band'
        ? 2
        : 3;
  const maskOrigin = new THREE.Vector2();
  const maskSize = new THREE.Vector2(1, 1);
  const maskDirection = new THREE.Vector2(1, 0);
  let maskWidth = 1;
  let maskFeather = 0.2;
  let maskSide = 0;

  if (mask.kind === 'ellipse') {
    maskOrigin.set(mask.origin[0], mask.origin[1]);
    maskSize.set(mask.radius[0], mask.radius[1]);
    maskFeather = mask.feather;
  }

  if (mask.kind === 'band') {
    maskOrigin.set(mask.origin[0], mask.origin[1]);
    maskDirection.set(Math.cos(mask.direction), Math.sin(mask.direction));
    maskWidth = mask.width;
    maskFeather = mask.feather;
  }

  if (mask.kind === 'side') {
    maskFeather = mask.softness;
    maskSide = {
      left: 0,
      right: 1,
      top: 2,
      bottom: 3,
    }[mask.side];
  }

  return {
    uMaskType: { value: maskType },
    uMaskOrigin: { value: maskOrigin },
    uMaskSize: { value: maskSize },
    uMaskDirection: { value: maskDirection },
    uMaskWidth: { value: maskWidth },
    uMaskFeather: { value: maskFeather },
    uMaskSide: { value: maskSide },
  };
}

export function createWaveUniforms(wave: WaveLayerConfig, seed: number) {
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

  wave.patterns.slice(0, MAX_WAVE_PATTERNS).forEach((pattern, index) => {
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
    uSpeed: { value: wave.speed },
    uLineDensity: { value: wave.lineDensity },
    uLineThickness: { value: wave.lineThickness },
    uLineOpacity: { value: wave.lineOpacity },
    uJitter: { value: wave.jitter },
    uEdgeOpacity: {
      value:
        wave.edgeOpacity ??
        (wave.role === 'foreground'
          ? 0.78
          : wave.role === 'midground'
            ? 0.42
            : 0.16),
    },
    uSeed: { value: seed },
    uPatternCount: { value: Math.min(wave.patterns.length, MAX_WAVE_PATTERNS) },
    uPatternType: { value: patternType },
    uPatternOrigin: { value: patternOrigin },
    uPatternDirection: { value: patternDirection },
    uPatternParams: { value: patternParams },
    uViewport: { value: new THREE.Vector2(1, 1) },
    ...getMaskUniforms(wave),
  };
}
