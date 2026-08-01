import { useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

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
  rotation?: number;
  z?: number;
  segments?: number;
}

interface WaveGeometryOptions {
  width: number;
  bottom: number;
  segments: number;
}

function createWaveGeometry({ width, bottom, segments }: WaveGeometryOptions) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array((segments + 1) * 2 * 3);
  const indices: number[] = [];

  for (let index = 0; index <= segments; index += 1) {
    const x = (index / segments - 0.5) * width;
    const vertex = index * 2;

    positions[vertex * 3] = x;
    positions[vertex * 3 + 1] = bottom;
    positions[vertex * 3 + 2] = 0;
    positions[(vertex + 1) * 3] = x;
    positions[(vertex + 1) * 3 + 1] = bottom;
    positions[(vertex + 1) * 3 + 2] = 0;

    if (index < segments) {
      const next = vertex + 2;
      indices.push(vertex, next, vertex + 1, next, next + 1, vertex + 1);
    }
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  return geometry;
}

function signedPower(value: number, exponent: number) {
  return Math.sign(value) * Math.pow(Math.abs(value), exponent);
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
  rotation = 0,
  z = 0,
  segments = 96,
}: CurrentElementProps) {
  const { viewport } = useThree();
  const height = viewport.height;
  const width = viewport.width + 2;
  const topY = -height / 2 + top * height;
  const bottomY = Math.min(-height / 2 - height * 0.08, topY - depth * height);

  const geometry = useMemo(
    () => createWaveGeometry({ width, bottom: bottomY, segments }),
    [bottomY, segments, width],
  );

  useFrame(({ clock }) => {
    const position = geometry.getAttribute('position') as THREE.BufferAttribute;
    const time = clock.getElapsedTime() * speed + phase;
    const waveAmplitude = amplitude * height;

    for (let index = 0; index <= segments; index += 1) {
      const normalizedX = index / segments;
      const wave = Math.sin(normalizedX * Math.PI * 2 * frequency + time);
      const shapedWave = signedPower(wave, Math.max(0.1, waveExponent));
      const vertex = index * 2 + 1;
      position.setY(vertex, topY + shapedWave * waveAmplitude);
    }

    position.needsUpdate = true;
  });

  return (
    <mesh geometry={geometry} position={[0, 0, z]} rotation={[0, 0, rotation]}>
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}
