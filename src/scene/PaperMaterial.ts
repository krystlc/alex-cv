import * as THREE from 'three';

export const paperVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const paperFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uOpacity;
  uniform float uSeed;
  uniform float uGrain;
  uniform vec3 uPaper;
  uniform vec3 uAccent;

  varying vec2 vUv;

  float hash(vec2 position) {
    return fract(sin(dot(position, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 position) {
    vec2 cell = floor(position);
    vec2 local = fract(position);
    local = local * local * (3.0 - 2.0 * local);

    float bottomLeft = hash(cell);
    float bottomRight = hash(cell + vec2(1.0, 0.0));
    float topLeft = hash(cell + vec2(0.0, 1.0));
    float topRight = hash(cell + vec2(1.0, 1.0));

    return mix(
      mix(bottomLeft, bottomRight, local.x),
      mix(topLeft, topRight, local.x),
      local.y
    );
  }

  void main() {
    float time = uTime * 0.02;
    float fibers = noise(vUv * vec2(16.0, 11.0) + time + uSeed);
    float grain = noise(vUv * vec2(360.0, 240.0) - time * 2.0 + uSeed);
    float flecks = smoothstep(
      0.86,
      0.99,
      noise(vUv * vec2(120.0, 90.0) + uSeed * 2.0)
    );
    float variation = (fibers - 0.5) * 0.055 + (grain - 0.5) * uGrain;
    vec3 color = uPaper + variation;
    color = mix(color, uAccent, flecks * 0.035);
    float alpha = uOpacity * (0.86 + fibers * 0.1 + flecks * 0.08);

    gl_FragColor = vec4(color, alpha);
  }
`;

export function createPaperUniforms(
  color: string,
  accent: string,
  seed: number,
) {
  return {
    uTime: { value: 0 },
    uOpacity: { value: 0 },
    uSeed: { value: seed },
    uGrain: { value: 0.035 },
    uPaper: { value: new THREE.Color(color) },
    uAccent: { value: new THREE.Color(accent) },
  };
}
