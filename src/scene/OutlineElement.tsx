import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { LayerKind, Palette, SlideLayer } from '../content/slides';
import type { PortfolioScrollState } from '../hooks/usePortfolioScroll';

type OutlineElementProps = {
  index: number;
  layer: SlideLayer;
  palette: Palette;
  scrollState: { current: PortfolioScrollState };
};

type ShapeGeometry = {
  fill: THREE.ShapeGeometry;
  outline: THREE.BufferGeometry;
};

function createShape(kind: LayerKind) {
  const shape = new THREE.Shape();

  switch (kind) {
    case 'fish':
    case 'whale':
      shape.moveTo(-0.55, 0);
      shape.lineTo(-0.8, 0.2);
      shape.lineTo(-0.7, 0);
      shape.lineTo(-0.8, -0.2);
      shape.lineTo(-0.55, 0);
      shape.quadraticCurveTo(-0.18, 0.3, 0.3, 0.13);
      shape.quadraticCurveTo(0.62, 0, 0.3, -0.13);
      shape.quadraticCurveTo(-0.18, -0.3, -0.55, 0);
      break;
    case 'boat':
      shape.moveTo(-0.72, 0.05);
      shape.quadraticCurveTo(0, -0.36, 0.72, 0.05);
      shape.lineTo(0.5, -0.2);
      shape.lineTo(-0.5, -0.2);
      shape.closePath();
      break;
    case 'island':
      shape.moveTo(-0.72, -0.2);
      shape.quadraticCurveTo(-0.38, -0.05, -0.22, 0.28);
      shape.quadraticCurveTo(0, 0.5, 0.24, 0.2);
      shape.quadraticCurveTo(0.46, 0.02, 0.72, -0.2);
      shape.quadraticCurveTo(0.05, -0.42, -0.72, -0.2);
      break;
    case 'plant':
      shape.moveTo(-0.08, -0.7);
      shape.quadraticCurveTo(-0.3, -0.18, -0.07, 0.12);
      shape.quadraticCurveTo(-0.5, 0.03, -0.64, 0.3);
      shape.quadraticCurveTo(-0.26, 0.4, 0, 0.2);
      shape.quadraticCurveTo(0.05, 0.65, 0.25, 0.72);
      shape.quadraticCurveTo(0.36, 0.32, 0.11, 0.1);
      shape.quadraticCurveTo(0.54, 0.2, 0.65, -0.1);
      shape.quadraticCurveTo(0.3, -0.25, 0.08, -0.04);
      shape.quadraticCurveTo(0.18, -0.4, -0.08, -0.7);
      break;
    case 'building':
      shape.moveTo(-0.52, -0.45);
      shape.lineTo(-0.52, 0.25);
      shape.lineTo(-0.2, 0.25);
      shape.lineTo(-0.2, 0.62);
      shape.lineTo(0.28, 0.62);
      shape.lineTo(0.28, 0.36);
      shape.lineTo(0.58, 0.36);
      shape.lineTo(0.58, -0.45);
      shape.closePath();
      break;
  }

  return shape;
}

function createGeometry(kind: LayerKind, skew: number): ShapeGeometry {
  const shape = createShape(kind);
  const fill = new THREE.ShapeGeometry(shape);
  const points = shape.getPoints(32).map((point) => {
    return new THREE.Vector3(point.x + point.y * skew, point.y, 0);
  });
  const outline = new THREE.BufferGeometry().setFromPoints(points);
  const shear = new THREE.Matrix4().set(
    1,
    skew,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    0,
    1,
  );

  fill.applyMatrix4(shear);

  return { fill, outline };
}

export function OutlineElement({
  index,
  layer,
  palette,
  scrollState,
}: OutlineElementProps) {
  const groupRef = useRef<THREE.Group>(null);
  const fillMaterialRef = useRef<THREE.MeshBasicMaterial>(null);
  const outlineMaterialRef = useRef<THREE.LineBasicMaterial>(null);
  const reducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );
  const geometry = useMemo(
    () => createGeometry(layer.kind, layer.skew ?? 0),
    [layer.kind, layer.skew],
  );

  useEffect(() => {
    return () => {
      geometry.fill.dispose();
      geometry.outline.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    const fillMaterial = fillMaterialRef.current;
    const outlineMaterial = outlineMaterialRef.current;

    if (!group || !fillMaterial || !outlineMaterial) {
      return;
    }

    const currentState = scrollState.current;
    const visibility = currentState.sectionVisibility[index] ?? 0;
    const time = reducedMotion ? 0 : state.clock.elapsedTime;
    const phase = layer.phase ?? index * 1.7;
    const drift = layer.drift ?? 0.08;
    const speed = layer.speed ?? 0.25;
    const targetOpacity = visibility * (layer.opacity ?? 0.65);
    const sway = Math.sin(time * speed + phase);

    group.position.x = layer.position[0] + sway * drift;
    group.position.y = layer.position[1] + Math.cos(time * speed * 0.7 + phase) * drift * 0.3;
    group.position.z = layer.depth ?? 0.16;
    group.rotation.z = (layer.rotation ?? 0) + sway * 0.035;
    group.scale.set(
      (layer.flip ? -1 : 1) * layer.scale,
      layer.scale,
      layer.scale,
    );

    fillMaterial.opacity = THREE.MathUtils.damp(
      fillMaterial.opacity,
      targetOpacity,
      5,
      delta,
    );
    outlineMaterial.opacity = THREE.MathUtils.damp(
      outlineMaterial.opacity,
      Math.min(targetOpacity + 0.22, 1),
      5,
      delta,
    );
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry.fill} renderOrder={10 + index}>
        <meshBasicMaterial
          ref={fillMaterialRef}
          color={palette.accent}
          transparent
          opacity={0}
          depthTest={false}
          depthWrite={false}
        />
      </mesh>
      <lineLoop geometry={geometry.outline} renderOrder={11 + index}>
        <lineBasicMaterial
          ref={outlineMaterialRef}
          color={palette.ink}
          transparent
          opacity={0}
          depthTest={false}
          depthWrite={false}
        />
      </lineLoop>
    </group>
  );
}
