import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { WaveLayerConfig } from '../content/slides';
import type { PortfolioScrollState } from '../hooks/usePortfolioScroll';
import waveFunctions from '../shaders/waveFunctions.glsl?raw';
import { createWaveUniforms } from './waveUniforms';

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
  uniform float uSpeed;
  uniform float uLineDensity;
  uniform float uLineThickness;
  uniform float uLineOpacity;
  uniform float uJitter;
  uniform float uEdgeOpacity;
  uniform float uSeed;
  uniform float uPatternCount;
  uniform float uPatternType[4];
  uniform vec2 uPatternOrigin[4];
  uniform vec2 uPatternDirection[4];
  uniform vec4 uPatternParams[4];
  uniform float uMaskType;
  uniform vec2 uMaskOrigin;
  uniform vec2 uMaskSize;
  uniform vec2 uMaskDirection;
  uniform float uMaskWidth;
  uniform float uMaskFeather;
  uniform float uMaskSide;
  uniform float uOpacity;
  uniform vec2 uViewport;
  uniform vec3 uWater;
  uniform vec3 uFoam;
  uniform vec3 uInk;
  uniform vec3 uAccent;

  varying vec2 vUv;

  float hash(vec2 position) {
    return fract(sin(dot(position, vec2(127.1, 311.7))) * 43758.5453);
  }

  ${waveFunctions}

  void main() {
    vec2 point = vUv * 2.0 - 1.0;
    point.x *= uViewport.x / max(uViewport.y, 0.001);
    float time = uTime * uSpeed + uProgress * 1.2 + uSeed;
    float field = calculateWaveField(point, time);
    float jitter = waveJitter(point + uSeed, time);
    float contour = sin((field + jitter * uJitter) * uLineDensity * PI);
    float line = 1.0 - smoothstep(
      uLineThickness * 0.45,
      uLineThickness,
      abs(contour)
    );

    float current = sin(point.x * 2.4 + time * 0.4) * 0.5 + 0.5;
    vec3 color = mix(uWater, uFoam, current * 0.14 + vUv.y * 0.08);
    color = mix(color, uInk, line * uLineOpacity);

    float accentShape = smoothstep(
      0.72,
      0.98,
      sin((point.x + point.y * 0.35 + uSeed) * 6.2831853) * 0.5 + 0.5
    );
    color = mix(color, uAccent, accentShape * 0.035);

    float grain = hash(floor(vUv * vec2(420.0, 260.0)) + uSeed);
    color += (grain - 0.5) * 0.018;

    float coverage = calculateWaveCoverage(point);
    float edge = calculateWaveEdge(point);
    color = mix(color, uInk, edge * uEdgeOpacity);

    gl_FragColor = vec4(color, uOpacity * max(coverage, edge * 0.68));
  }
`;

type WaveFieldProps = {
  slideIndex: number;
  layerIndex: number;
  renderOrder: number;
  wave: WaveLayerConfig;
  scrollState: { current: PortfolioScrollState };
};

export function WaveField({
  slideIndex,
  layerIndex,
  renderOrder,
  wave,
  scrollState,
}: WaveFieldProps) {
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
      ...createWaveUniforms(wave, slideIndex * 1.731 + layerIndex * 0.413),
      uOpacity: { value: slideIndex === 0 ? wave.opacity : 0 },
      uWater: { value: new THREE.Color(wave.palette.fill) },
      uFoam: { value: new THREE.Color(wave.palette.fill) },
      uInk: { value: new THREE.Color(wave.palette.line) },
      uAccent: { value: new THREE.Color(wave.palette.accent ?? wave.palette.fill) },
    }),
    [layerIndex, slideIndex, wave],
  );

  useFrame((state, delta) => {
    const material = materialRef.current;

    if (!material) {
      return;
    }

    const currentState = scrollState.current;
    const targetOpacity =
      (currentState.sectionVisibility[slideIndex] ?? 0) * wave.opacity;
    const targetProgress = currentState.sectionProgress[slideIndex] ?? 0;
    const isFading = material.uniforms.uOpacity.value > 0.002;

    if (meshRef.current) {
      meshRef.current.visible = targetOpacity > 0.002 || isFading;
    }

    material.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
    material.uniforms.uProgress.value = targetProgress;
    material.uniforms.uViewport.value.set(viewport.width, viewport.height);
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
      visible={slideIndex === 0}
      position={[0, 0, 0]}
      renderOrder={renderOrder}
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
