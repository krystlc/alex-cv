const currentWave = `
const float TAU = 6.28318530718;

float signedPower(float value, float exponent) {
  return sign(value) * pow(abs(value), max(exponent, 0.1));
}

float currentWave(
  float x,
  float time,
  float frequency,
  float phase,
  float speed,
  float exponent
) {
  float rawWave = sin(x * TAU * frequency + time * speed + phase);
  return signedPower(rawWave, exponent);
}

`;

export const currentVertexShader = `
precision highp float;

uniform float uTime;
uniform float uFrequency;
uniform float uPhase;
uniform float uSpeed;
uniform float uWaveExponent;
uniform float uAmplitude;

varying vec2 vUv;

${currentWave}

void main() {
  vUv = uv;

  vec3 transformed = position;
  float isTopEdge = step(0.999, uv.y);
  float edgeWave = currentWave(
    uv.x,
    uTime,
    uFrequency,
    uPhase,
    uSpeed,
    uWaveExponent
  );
  transformed.y += edgeWave * uAmplitude * isTopEdge;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
}
`;

export const currentFragmentShader = `
precision highp float;

uniform vec3 uBaseColor;
uniform vec3 uLineColor;
uniform float uTime;
uniform float uFrequency;
uniform float uPhase;
uniform float uSpeed;
uniform float uWaveExponent;
uniform float uLineCount;
uniform float uLineWidth;
uniform float uLineStrength;
uniform float uLineAmplitude;
uniform float uLineWobble;
uniform vec3 uOutlineColor;
uniform float uOutlineWidth;
uniform float uOutlineStrength;

varying vec2 vUv;

${currentWave}

void main() {
  float primaryWave = currentWave(
    vUv.x,
    uTime,
    uFrequency,
    uPhase,
    uSpeed,
    uWaveExponent
  );

  // These fields stay continuous across the whole surface. The primary wave
  // keeps the texture tied to the silhouette, while the slower harmonics add
  // the small, hand-drawn deviations visible in painted water.
  float longWave = currentWave(
    vUv.x * 0.58 + vUv.y * 0.12,
    uTime * 0.52,
    uFrequency * 0.54,
    uPhase + 1.7,
    uSpeed * 0.55,
    1.0
  );
  float detailWave = currentWave(
    vUv.x * 1.35 - vUv.y * 0.06,
    uTime * 0.92,
    uFrequency * 1.16,
    uPhase - 0.9,
    uSpeed * 0.94,
    1.0
  );
  float textureWave = primaryWave + uLineWobble * (
    longWave * 0.2 + detailWave * 0.08
  );

  // Bending the contour coordinate makes every band follow the same living
  // current while the smooth harmonics keep the drawing organic.
  float contour = vUv.y + textureWave * uLineAmplitude;
  float repeatedContour = contour * uLineCount;
  float distanceToLine = abs(fract(repeatedContour) - 0.5);
  float antiAlias = max(fwidth(repeatedContour), 0.001);
  float lineMask = 1.0 - smoothstep(
    uLineWidth,
    uLineWidth + antiAlias * 1.5,
    distanceToLine
  );

  // The outline lives just inside the upper silhouette. Since vUv follows
  // the displaced top vertices, it stays attached to both moving and flat
  // CurrentElements without needing a second outline mesh.
  float outlineDistance = 1.0 - vUv.y;
  float outlineAntiAlias = max(fwidth(vUv.y), 0.001);
  float outlineMask = 1.0 - smoothstep(
    uOutlineWidth,
    uOutlineWidth + outlineAntiAlias * 1.5,
    outlineDistance
  );

  vec3 surfaceColor = mix(uBaseColor, uLineColor, lineMask * uLineStrength);
  surfaceColor = mix(
    surfaceColor,
    uOutlineColor,
    outlineMask * uOutlineStrength
  );
  gl_FragColor = vec4(surfaceColor, 1.0);
}
`;
