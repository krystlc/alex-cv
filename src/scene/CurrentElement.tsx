import { useMemo, useRef, type RefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  currentFragmentShader,
  currentVertexShader,
} from '../shaders/currentMaterial';

export interface CurrentInteraction {
  pointerX: number;
  pointerY: number;
  energy: number;
  phase: number;
  radius: number;
  verticalRadius: number;
}

const IDLE_INTERACTION: CurrentInteraction = {
  pointerX: 0.5,
  pointerY: 0,
  energy: 0,
  phase: 0,
  radius: 0.2,
  verticalRadius: 1,
};

export interface CurrentElementProps {
  color: string;
  /** Position of the element's upper edge as a fraction of the viewport height from the bottom. */
  top: number;
  /** Depth of the cutout as a fraction of the viewport height. */
  depth?: number;
  amplitude?: number;
  frequency?: number;
  phase?: number;
  speed?: number;
  waveExponent?: number;
  /** Overrides the silhouette motion while leaving the texture motion intact. */
  edgeAmplitude?: number;
  /** Number of animated contour bands inside the cutout. */
  lineCount?: number;
  /** Half-width of a contour band, measured within its repeating cell. */
  lineWidth?: number;
  /** Strength of the ink color mixed into each contour band. */
  lineStrength?: number;
  /** Optional override for the automatically derived low-contrast ink color. */
  lineColor?: string;
  /** Optional outline override; defaults to the element's contour color. */
  outlineColor?: string;
  /** Width of the upper silhouette outline as a fraction of element height. */
  outlineWidth?: number;
  /** Strength of the opaque upper silhouette outline. */
  outlineStrength?: number;
  /** Texture wave amplitude as a fraction of the viewport height. */
  lineAmplitude?: number;
  /** Strength of the secondary, hand-drawn contour distortion. */
  lineWobble?: number;
  /** Shared pointer interaction ref supplied by the stage. */
  interaction?: RefObject<CurrentInteraction | null>;
  rotation?: number;
  z?: number;
  segments?: number;
}

interface WaveGeometryOptions {
  width: number;
  top: number;
  bottom: number;
  segments: number;
}

function createWaveGeometry({
  width,
  top,
  bottom,
  segments,
}: WaveGeometryOptions) {
  const geometry = new THREE.BufferGeometry();
  const vertexCount = (segments + 1) * 2;
  const positions = new Float32Array(vertexCount * 3);
  const uvs = new Float32Array(vertexCount * 2);
  const indices: number[] = [];

  for (let index = 0; index <= segments; index += 1) {
    const normalizedX = index / segments;
    const x = (normalizedX - 0.5) * width;
    const vertex = index * 2;
    const bottomOffset = vertex * 3;
    const topOffset = (vertex + 1) * 3;
    const bottomUvOffset = vertex * 2;
    const topUvOffset = (vertex + 1) * 2;

    positions[bottomOffset] = x;
    positions[bottomOffset + 1] = bottom;
    positions[bottomOffset + 2] = 0;
    positions[topOffset] = x;
    positions[topOffset + 1] = top;
    positions[topOffset + 2] = 0;

    uvs[bottomUvOffset] = normalizedX;
    uvs[bottomUvOffset + 1] = 0;
    uvs[topUvOffset] = normalizedX;
    uvs[topUvOffset + 1] = 1;

    if (index < segments) {
      const next = vertex + 2;
      indices.push(vertex, next, vertex + 1, next, next + 1, vertex + 1);
    }
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}

function deriveLineColor(baseColor: string) {
  const color = new THREE.Color(baseColor);
  const hsl = { h: 0, s: 0, l: 0 };
  color.getHSL(hsl);

  return new THREE.Color().setHSL(
    hsl.h,
    Math.min(0.7, hsl.s * 0.75 + 0.08),
    Math.max(0.16, Math.min(0.34, hsl.l * 0.52)),
  );
}

export function CurrentElement({
  color,
  top,
  depth = 0.62,
  amplitude = 0.035,
  frequency = 1.6,
  phase = 0,
  speed = 0.55,
  waveExponent = 1,
  edgeAmplitude = amplitude,
  lineCount = 15,
  lineWidth = 0.034,
  lineStrength = 0.78,
  lineColor,
  outlineColor,
  outlineWidth = 0.005,
  outlineStrength = 0.95,
  lineAmplitude,
  lineWobble = 0.9,
  interaction,
  rotation = 0,
  z = 0,
  segments = 96,
}: CurrentElementProps) {
  const { viewport } = useThree();
  const material = useRef<THREE.ShaderMaterial>(null);
  const height = viewport.height;
  const width = viewport.width + 2;
  const topY = -height / 2 + top * height;
  const bottomY = Math.min(-height / 2 - height * 0.08, topY - depth * height);
  const elementHeight = Math.max(topY - bottomY, 0.001);
  const textureWaveAmplitude = (lineAmplitude ?? amplitude) * height;
  const edgeWaveAmplitude = edgeAmplitude * height;
  const lineSpacing = elementHeight / Math.max(lineCount, 1);
  const outlineWorldWidth = outlineWidth * elementHeight;

  const geometry = useMemo(
    () => createWaveGeometry({ width, top: topY, bottom: bottomY, segments }),
    [bottomY, segments, topY, width],
  );

  const uniforms = useMemo(
    () => ({
      uBaseColor: { value: new THREE.Color(color) },
      uLineColor: { value: lineColor ? new THREE.Color(lineColor) : deriveLineColor(color) },
      uTime: { value: 0 },
      uTopY: { value: topY },
      uFrequency: { value: frequency },
      uPhase: { value: phase },
      uSpeed: { value: speed },
      uWaveExponent: { value: waveExponent },
      uAmplitude: { value: edgeWaveAmplitude },
      uTextureAmplitude: { value: textureWaveAmplitude },
      uLineWidth: { value: lineWidth },
      uLineStrength: { value: lineStrength },
      uLineSpacing: { value: lineSpacing },
      uLineWobble: { value: lineWobble },
      uPointerX: { value: IDLE_INTERACTION.pointerX },
      uPointerY: { value: IDLE_INTERACTION.pointerY },
      uInteractionEnergy: { value: IDLE_INTERACTION.energy },
      uInteractionPhase: { value: IDLE_INTERACTION.phase },
      uInteractionRadius: { value: IDLE_INTERACTION.radius },
      uInteractionVerticalRadius: { value: IDLE_INTERACTION.verticalRadius },
      uOutlineColor: {
        value: outlineColor
          ? new THREE.Color(outlineColor)
          : lineColor
            ? new THREE.Color(lineColor)
            : deriveLineColor(color),
      },
      uOutlineWidth: { value: outlineWorldWidth },
      uOutlineStrength: { value: outlineStrength },
    }),
    [
      color,
      edgeWaveAmplitude,
      lineSpacing,
      frequency,
      lineColor,
      lineStrength,
      lineWidth,
      lineWobble,
      outlineColor,
      outlineWorldWidth,
      outlineStrength,
      phase,
      speed,
      textureWaveAmplitude,
      topY,
      waveExponent,
    ],
  );

  useFrame(({ clock }) => {
    if (material.current) {
      const uniforms = material.current.uniforms;
      const interactionState = interaction?.current ?? IDLE_INTERACTION;
      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uPointerX.value = interactionState.pointerX;
      uniforms.uPointerY.value = interactionState.pointerY;
      uniforms.uInteractionEnergy.value = interactionState.energy;
      uniforms.uInteractionPhase.value = interactionState.phase;
      uniforms.uInteractionRadius.value = interactionState.radius;
      uniforms.uInteractionVerticalRadius.value = interactionState.verticalRadius;
    }
  });

  return (
    <mesh geometry={geometry} position={[0, 0, z]} rotation={[0, 0, rotation]}>
      <shaderMaterial
        ref={material}
        vertexShader={currentVertexShader}
        fragmentShader={currentFragmentShader}
        uniforms={uniforms}
        depthTest
        depthWrite
        toneMapped={false}
      />
    </mesh>
  );
}
