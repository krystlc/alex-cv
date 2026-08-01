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
