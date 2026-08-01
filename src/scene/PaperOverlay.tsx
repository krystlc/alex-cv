import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { PortfolioScrollState } from '../hooks/usePortfolioScroll';

const vertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform float uScroll;
  uniform float uOpacity;
  uniform vec3 uPaper;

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
    vec2 uv = vUv;
    float subtleTime = uTime * 0.018 + uScroll * 0.7;
    float fibers = noise(uv * vec2(18.0, 13.0) + subtleTime);
    float grain = noise(uv * vec2(520.0, 340.0) - subtleTime * 2.0);
    float flecks = smoothstep(0.82, 0.98, noise(uv * vec2(150.0, 110.0) + 4.0));
    float edgeDistance = min(
      min(uv.x, 1.0 - uv.x),
      min(uv.y, 1.0 - uv.y)
    );
    float edgeVariation = 1.0 - smoothstep(0.02, 0.22, edgeDistance);
    float variation = (fibers - 0.5) * 0.045 + (grain - 0.5) * 0.025;
    vec3 color = uPaper + variation + flecks * 0.025;
    float alpha = uOpacity * (0.72 + fibers * 0.18 + flecks * 0.12);
    alpha *= 1.0 - edgeVariation * 0.16;

    gl_FragColor = vec4(color, alpha);
  }
`;

type PaperOverlayProps = {
  scrollState: { current: PortfolioScrollState };
};

export function PaperOverlay({ scrollState }: PaperOverlayProps) {
  const { viewport } = useThree();
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const reducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uOpacity: { value: 0.08 },
      uPaper: { value: new THREE.Color('#f3e5c1') },
    }),
    [],
  );

  useFrame((state) => {
    const material = materialRef.current;

    if (!material) {
      return;
    }

    material.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
    material.uniforms.uScroll.value = scrollState.current.globalProgress;
  });

  return (
    <mesh
      position={[0, 0, 0.28]}
      renderOrder={1000}
      scale={[viewport.width * 0.56, viewport.height * 0.56, 1]}
    >
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}
