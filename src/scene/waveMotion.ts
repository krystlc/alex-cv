import type {
  WaveLayerConfig,
  WavePattern,
} from '../content/slides';

type Point = [number, number];

function directionVector(angle: number): Point {
  return [Math.cos(angle), Math.sin(angle)];
}

function addDisplacement(
  first: Point,
  second: Point,
  weight: number,
): Point {
  return [first[0] + second[0] * weight, first[1] + second[1] * weight];
}

function flowDisplacement(
  point: Point,
  directionAngle: number,
  frequency: number,
  amplitude: number,
  time: number,
  seed: number,
): Point {
  const direction = directionVector(directionAngle);
  const perpendicular: Point = [-direction[1], direction[0]];
  const along = point[0] * direction[0] + point[1] * direction[1];
  const displacement =
    Math.sin(along * frequency + time + seed) * amplitude;

  return [perpendicular[0] * displacement, perpendicular[1] * displacement];
}

function patternDisplacement(
  point: Point,
  pattern: WavePattern,
  time: number,
  seed: number,
): Point {
  if (pattern.kind === 'flow') {
    return flowDisplacement(
      point,
      pattern.direction,
      pattern.frequency,
      pattern.amplitude,
      time,
      seed,
    );
  }

  if (pattern.kind === 'cross') {
    const first = flowDisplacement(
      point,
      pattern.firstDirection,
      pattern.frequency,
      pattern.amplitude,
      time,
      seed,
    );
    const second = flowDisplacement(
      point,
      pattern.secondDirection,
      pattern.frequency * 0.82,
      pattern.amplitude,
      time * 0.78,
      seed + 1.7,
    );

    return [
      (first[0] + second[0]) * 0.5,
      (first[1] + second[1]) * 0.5,
    ];
  }

  const offset: Point = [
    point[0] - pattern.origin[0],
    point[1] - pattern.origin[1],
  ];
  const radius = Math.max(Math.hypot(offset[0], offset[1]), 0.001);
  const radial: Point = [offset[0] / radius, offset[1] / radius];
  const tangent: Point = [-radial[1], radial[0]];

  if (pattern.kind === 'swirl') {
    const displacement =
      Math.sin(radius * pattern.frequency + time + seed) *
      pattern.amplitude;

    return [tangent[0] * displacement, tangent[1] * displacement];
  }

  const displacement =
    Math.sin(radius * pattern.frequency + time + seed) * pattern.amplitude;

  return [
    radial[0] * displacement,
    radial[1] * displacement,
  ];
}

function transformPattern(
  pattern: WavePattern,
  relation: NonNullable<WaveLayerConfig['relation']>,
): WavePattern {
  const frequencyMultiplier = relation.frequencyMultiplier ?? 1;
  const amplitudeMultiplier = relation.amplitudeMultiplier ?? 1;
  const directionOffset = relation.directionOffset ?? 0;

  if (pattern.kind === 'flow') {
    return {
      ...pattern,
      direction: pattern.direction + directionOffset,
      frequency: pattern.frequency * frequencyMultiplier,
      amplitude: pattern.amplitude * amplitudeMultiplier,
    };
  }

  if (pattern.kind === 'cross') {
    return {
      ...pattern,
      firstDirection: pattern.firstDirection + directionOffset,
      secondDirection: pattern.secondDirection + directionOffset,
      frequency: pattern.frequency * frequencyMultiplier,
      amplitude: pattern.amplitude * amplitudeMultiplier,
    };
  }

  if (pattern.kind === 'swirl') {
    return {
      ...pattern,
      curl: pattern.curl + directionOffset,
      frequency: pattern.frequency * frequencyMultiplier,
      amplitude: pattern.amplitude * amplitudeMultiplier,
    };
  }

  return {
    ...pattern,
    curvature: pattern.curvature + directionOffset,
    frequency: pattern.frequency * frequencyMultiplier,
    amplitude: pattern.amplitude * amplitudeMultiplier,
  };
}

export function resolveWaveLayers(waves: WaveLayerConfig[]) {
  const byId = new Map(waves.map((wave) => [wave.id, wave]));
  const resolving = new Set<string>();

  const resolve = (wave: WaveLayerConfig): WaveLayerConfig => {
    const relation = wave.relation;
    const source = relation ? byId.get(relation.sourceId) : undefined;

    if (!relation || !source || resolving.has(wave.id)) {
      return wave;
    }

    resolving.add(wave.id);
    const resolvedSource = resolve(source);
    resolving.delete(wave.id);

    return {
      ...wave,
      speed: resolvedSource.speed * (relation.speedMultiplier ?? 1),
      patterns: resolvedSource.patterns.map((pattern) =>
        transformPattern(pattern, relation),
      ),
      motion: {
        ...resolvedSource.motion,
        ...wave.motion,
        phase:
          (resolvedSource.motion?.phase ?? 0) +
          (relation.phaseOffset ?? 0) +
          (wave.motion?.phase ?? 0),
      },
    };
  };

  return waves.map(resolve);
}

export function displacePoint(
  point: Point,
  wave: WaveLayerConfig,
  time: number,
  seed: number,
): Point {
  const motionScale = wave.motion?.displacement ?? 0.72;
  const phase = wave.motion?.phase ?? 0;
  let displacement: Point = [0, 0];
  let totalStrength = 0;

  wave.patterns.forEach((pattern, index) => {
    const strength = Math.max(pattern.strength, 0.001);
    const patternDisplacementValue = patternDisplacement(
      point,
      pattern,
      time * wave.speed + phase,
      seed + index * 1.73,
    );

    displacement = addDisplacement(
      displacement,
      patternDisplacementValue,
      strength,
    );
    totalStrength += strength;
  });

  if (totalStrength === 0) {
    return [0, 0];
  }

  return [
    (displacement[0] / totalStrength) * motionScale,
    (displacement[1] / totalStrength) * motionScale,
  ];
}
