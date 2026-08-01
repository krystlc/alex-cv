const int MAX_WAVE_PATTERNS = 4;
const float PI = 3.14159265359;

float directionalWave(
  vec2 point,
  vec2 direction,
  float frequency,
  float amplitude,
  float time
) {
  vec2 perpendicular = vec2(-direction.y, direction.x);
  float along = dot(point, direction);
  float across = dot(point, perpendicular);

  return across + sin(along * frequency + time) * amplitude;
}

float swirlWave(
  vec2 point,
  vec2 origin,
  float frequency,
  float amplitude,
  float curl,
  float time
) {
  vec2 offset = point - origin;
  float radius = length(offset);
  float angle = atan(offset.y, offset.x);

  return radius * frequency + angle * curl + sin(angle * frequency + time) * amplitude;
}

float convergeWave(
  vec2 point,
  vec2 origin,
  float frequency,
  float amplitude,
  float curvature,
  float time
) {
  vec2 offset = point - origin;
  float radius = length(offset);
  float angle = atan(offset.y, offset.x);

  return radius * frequency + angle * curvature + sin(radius * frequency + time) * amplitude;
}

float crossWave(
  vec2 point,
  vec2 firstDirection,
  float secondAngle,
  float frequency,
  float amplitude,
  float time
) {
  vec2 secondDirection = vec2(cos(secondAngle), sin(secondAngle));
  float first = directionalWave(point, firstDirection, frequency, amplitude, time);
  float second = directionalWave(point, secondDirection, frequency * 0.82, amplitude, time * 0.78);

  return mix(first, second, 0.5);
}

float patternWave(
  vec2 point,
  float patternType,
  vec2 origin,
  vec2 direction,
  vec4 params,
  float time
) {
  if (patternType < 0.5) {
    return directionalWave(point, direction, params.x, params.y, time);
  }

  if (patternType < 1.5) {
    return swirlWave(point, origin, params.x, params.y, params.w, time);
  }

  if (patternType < 2.5) {
    return convergeWave(point, origin, params.x, params.y, params.w, time);
  }

  return crossWave(point, direction, params.w, params.x, params.y, time);
}

float waveJitter(vec2 point, float time) {
  float broad = sin(dot(point, vec2(2.1, 1.4)) + time * 0.08);
  float medium = sin(dot(point, vec2(-1.2, 3.7)) - time * 0.05);

  return broad * 0.65 + medium * 0.35;
}

float calculateWaveCoverage(vec2 point) {
  if (uMaskType < 0.5) {
    return 1.0;
  }

  if (uMaskType < 1.5) {
    vec2 ellipsePoint = (point - uMaskOrigin) / max(uMaskSize, vec2(0.001));
    float distanceToOrigin = length(ellipsePoint);
    return 1.0 - smoothstep(1.0 - uMaskFeather, 1.0, distanceToOrigin);
  }

  if (uMaskType < 2.5) {
    vec2 perpendicular = vec2(-uMaskDirection.y, uMaskDirection.x);
    float distanceToBand = abs(dot(point - uMaskOrigin, perpendicular));
    return 1.0 - smoothstep(
      uMaskWidth,
      uMaskWidth + uMaskFeather,
      distanceToBand
    );
  }

  if (uMaskSide < 0.5) {
    return 1.0 - smoothstep(-1.0, -1.0 + uMaskFeather, point.x);
  }

  if (uMaskSide < 1.5) {
    return smoothstep(1.0 - uMaskFeather, 1.0, point.x);
  }

  if (uMaskSide < 2.5) {
    return smoothstep(1.0 - uMaskFeather, 1.0, point.y);
  }

  return 1.0 - smoothstep(-1.0, -1.0 + uMaskFeather, point.y);
}

float calculateWaveEdge(vec2 point) {
  if (uMaskType < 0.5) {
    return 0.0;
  }

  float coverage = calculateWaveCoverage(point);
  float boundary = 1.0 - abs(coverage * 2.0 - 1.0);

  return smoothstep(0.08, 0.72, boundary);
}

float calculateWaveField(vec2 point, float time) {
  float field = 0.0;
  float totalStrength = 0.0;

  for (int index = 0; index < MAX_WAVE_PATTERNS; index += 1) {
    if (float(index) >= uPatternCount) {
      continue;
    }

    float strength = max(uPatternParams[index].z, 0.001);
    field += patternWave(
      point,
      uPatternType[index],
      uPatternOrigin[index],
      uPatternDirection[index],
      uPatternParams[index],
      time
    ) * strength;
    totalStrength += strength;
  }

  if (totalStrength == 0.0) {
    return point.y;
  }

  return field / totalStrength;
}
