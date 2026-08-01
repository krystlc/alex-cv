import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { Palette } from '../content/slides';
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
  uniform float uProgress;
  uniform float uOpacity;
  uniform float uDensity;
  uniform float uAmplitude;
  uniform float uSpeed;
  uniform float uSeed;
  uniform vec3 uWater;
  uniform vec3 uFoam;
  uniform vec3 uInk;
  uniform vec3 uAccent;

  varying vec2 vUv;

  float hash(vec2 position) {
    return fract(sin(dot(position, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec2 uv = vUv;
    float time = uTime * uSpeed + uProgress * 1.2 + uSeed;

    float broadMotion = sin(uv.x * 7.0 + time) * uAmplitude;
    float fineMotion = sin(uv.x * 18.0 - time * 0.7 + sin(uv.x * 3.0)) * uAmplitude * 0.35;
    float wavePosition = uv.y + broadMotion + fineMotion;
    float contour = sin(wavePosition * uDensity * 3.14159265);
    float line = 1.0 - smoothstep(0.08, 0.2, abs(contour));

    float current = sin(uv.x * 2.4 + time * 0.4) * 0.5 + 0.5;
    vec3 color = mix(uWater, uFoam, current * 0.14 + uv.y * 0.08);
    color = mix(color, uInk, line * 0.24);

    float accentShape = smoothstep(
      0.72,
      0.98,
      sin((uv.x + uv.y * 0.35 + uSeed) * 6.2831853) * 0.5 + 0.5
    );
    color = mix(color, uAccent, accentShape * 0.035);

    float grain = hash(floor(uv * vec2(420.0, 260.0)) + uSeed);
    color += (grain - 0.5) * 0.018;

    gl_FragColor = vec4(color, uOpacity);
  }
`;

type WaveFieldProps = {
  index: number;
  palette: Palette;
  scrollState: { current: PortfolioScrollState };
};

export function WaveField({ index, palette, scrollState }: WaveFieldProps) {
  const { viewport } = useThree();
  const meshRef = useRef<THREE.Mesh>(null);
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
      uProgress: { value: 0 },
      uOpacity: { value: index === 0 ? 1 : 0 },
      uDensity: { value: palette.waveDensity },
      uAmplitude: { value: palette.waveAmplitude },
      uSpeed: { value: palette.waveSpeed },
      uSeed: { value: index * 1.731 },
      uWater: { value: new THREE.Color(palette.water) },
      uFoam: { value: new THREE.Color(palette.foam) },
      uInk: { value: new THREE.Color(palette.ink) },
      uAccent: { value: new THREE.Color(palette.accent) },
    }),
    [index, palette],
  );

  useFrame((state, delta) => {
    const material = materialRef.current;

    if (!material) {
      return;
    }

    const currentState = scrollState.current;
    const targetOpacity = currentState.sectionVisibility[index] ?? 0;
    const targetProgress = currentState.sectionProgress[index] ?? 0;
    const isFading = material.uniforms.uOpacity.value > 0.002;

    if (meshRef.current) {
      meshRef.current.visible = targetOpacity > 0.002 || isFading;
    }

    material.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
    material.uniforms.uProgress.value = targetProgress;
    material.uniforms.uOpacity.value = THREE.MathUtils.damp(
      material.uniforms.uOpacity.value,
      targetOpacity,
      4,
      delta,
    );
  });

  return (
    <mesh
      ref={meshRef}
      visible={index === 0}
      position={[0, 0, -index * 0.01]}
      renderOrder={index}
      scale={[viewport.width / 2, viewport.height / 2, 1]}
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
