import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type {
  LayerKind,
  Palette,
  SlideLayer,
  WaveLayerConfig,
} from '../content/slides';
import type { PortfolioScrollState } from '../hooks/usePortfolioScroll';
import waveFunctions from '../shaders/waveFunctions.glsl?raw';
import { createWaveUniforms } from './waveUniforms';
import { displacePoint } from './waveMotion';

type OutlineElementProps = {
  index: number;
  layer: SlideLayer;
  palette: Palette;
  wave: WaveLayerConfig;
  currentWave: WaveLayerConfig;
  scrollState: { current: PortfolioScrollState };
};

type ShapeGeometry = {
  fill: THREE.ShapeGeometry;
  outline: THREE.BufferGeometry;
  details: THREE.BufferGeometry[];
};

type Point = [number, number];

const inkVertexShader = /* glsl */ `
  varying vec3 vWorldPosition;

  uniform float uTime;
  uniform float uProgress;
  uniform float uSpeed;
  uniform float uSeed;
  uniform float uJitter;
  uniform float uDistortion;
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
  uniform vec2 uViewport;

  ${waveFunctions}

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vec2 point = worldPosition.xy / max(uViewport.y, 0.001);
    point.x *= uViewport.x / max(uViewport.y, 0.001);
    float time = uTime * uSpeed + uProgress * 1.2 + uSeed;
    float waveOffset = calculateWaveField(point, time) * uJitter * uDistortion;

    worldPosition.y += waveOffset * uViewport.y;
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const inkFragmentShader = /* glsl */ `
  precision highp float;

  varying vec3 vWorldPosition;

  uniform float uTime;
  uniform float uProgress;
  uniform float uSpeed;
  uniform float uSeed;
  uniform float uJitter;
  uniform float uLineDensity;
  uniform float uLineThickness;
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
  uniform float uOcclusionStrength;
  uniform vec2 uViewport;
  uniform vec3 uColor;

  ${waveFunctions}

  void main() {
    vec2 point = vWorldPosition.xy / max(uViewport.y, 0.001);
    point.x *= uViewport.x / max(uViewport.y, 0.001);
    float time = uTime * uSpeed + uProgress * 1.2 + uSeed;
    float jitter = waveJitter(point + uSeed, time);
    float field = calculateWaveField(point, time) + jitter * uJitter;
    float contour = sin(field * uLineDensity * PI);
    float lineMask = 1.0 - smoothstep(
      uLineThickness * 0.45,
      uLineThickness,
      abs(contour)
    );
    float coverage = calculateWaveCoverage(point);
    float visibility = 1.0 - lineMask * uOcclusionStrength * coverage;
    float paperVariation = sin(vWorldPosition.x * 37.0 + vWorldPosition.y * 19.0) * 0.012;
    vec3 color = uColor + paperVariation;

    gl_FragColor = vec4(color, uOpacity * visibility);
  }
`;

function createInkUniforms(
  color: string,
  wave: WaveLayerConfig,
  seed: number,
  occlusionStrength: number,
) {
  return {
    ...createWaveUniforms(wave, seed),
    uDistortion: { value: 0.12 },
    uOpacity: { value: 0 },
    uOcclusionStrength: { value: occlusionStrength },
    uColor: { value: new THREE.Color(color) },
  };
}

function getDefaultOcclusionStrength(kind: LayerKind) {
  switch (kind) {
    case 'fish':
      return 0.72;
    case 'whale':
      return 0.82;
    case 'plant':
      return 0.68;
    case 'boat':
      return 0.22;
    case 'island':
      return 0.2;
    case 'building':
      return 0.14;
  }
}

function createShape(kind: LayerKind) {
  const shape = new THREE.Shape();

  switch (kind) {
    case 'fish':
      shape.moveTo(-0.55, 0);
      shape.lineTo(-0.76, 0.17);
      shape.lineTo(-0.68, 0);
      shape.lineTo(-0.76, -0.17);
      shape.lineTo(-0.55, 0);
      shape.quadraticCurveTo(-0.18, 0.28, 0.28, 0.13);
      shape.quadraticCurveTo(0.6, 0, 0.28, -0.13);
      shape.quadraticCurveTo(-0.18, -0.28, -0.55, 0);
      break;
    case 'whale':
      shape.moveTo(-0.62, 0);
      shape.lineTo(-0.94, 0.22);
      shape.lineTo(-0.8, 0);
      shape.lineTo(-0.94, -0.22);
      shape.lineTo(-0.62, 0);
      shape.quadraticCurveTo(-0.28, 0.4, 0.22, 0.2);
      shape.quadraticCurveTo(0.7, 0.05, 0.62, -0.18);
      shape.quadraticCurveTo(0.2, -0.42, -0.36, -0.22);
      shape.quadraticCurveTo(-0.54, -0.12, -0.62, 0);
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
      shape.moveTo(-0.08, -0.72);
      shape.quadraticCurveTo(-0.26, -0.35, -0.08, -0.04);
      shape.quadraticCurveTo(-0.5, 0.15, -0.48, 0.44);
      shape.quadraticCurveTo(-0.18, 0.4, 0.04, 0.12);
      shape.quadraticCurveTo(0.05, 0.46, 0.28, 0.68);
      shape.quadraticCurveTo(0.4, 0.32, 0.12, 0.02);
      shape.quadraticCurveTo(0.28, -0.32, 0.08, -0.72);
      shape.closePath();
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

function transformPoint([x, y]: Point, skew: number) {
  return new THREE.Vector3(x + y * skew, y, 0);
}

function createLineGeometry(points: Point[], skew: number) {
  return new THREE.BufferGeometry().setFromPoints(
    points.map((point) => transformPoint(point, skew)),
  );
}

function createSegmentGeometry(points: Point[], skew: number) {
  const segments: THREE.Vector3[] = [];

  for (let index = 0; index < points.length - 1; index += 1) {
    segments.push(
      transformPoint(points[index], skew),
      transformPoint(points[index + 1], skew),
    );
  }

  return new THREE.BufferGeometry().setFromPoints(segments);
}

function createDetailPaths(kind: LayerKind): Point[][] {
  switch (kind) {
    case 'fish':
      return [
        [
          [0.02, 0.13],
          [-0.08, 0],
          [0.02, -0.13],
        ],
        [
          [-0.08, 0.19],
          [0.08, 0.08],
          [0.2, 0.12],
        ],
      ];
    case 'whale':
      return [
        [
          [-0.02, 0.2],
          [-0.14, 0.04],
          [-0.04, -0.06],
        ],
        [
          [0.18, 0.16],
          [0.1, 0.02],
          [0.2, -0.06],
        ],
      ];
    case 'boat':
      return [
        [
          [0, -0.2],
          [0, 0.62],
        ],
        [
          [0, 0.56],
          [0.34, 0.08],
          [0, 0.08],
        ],
        [
          [0.18, -0.2],
          [0.18, 0.04],
          [0.4, 0.04],
          [0.4, -0.2],
        ],
      ];
    case 'island':
      return [
        [
          [-0.15, 0.18],
          [-0.15, 0.42],
          [0.18, 0.42],
          [0.18, 0.18],
        ],
        [
          [-0.21, 0.42],
          [0.02, 0.62],
          [0.24, 0.42],
        ],
        [
          [-0.42, -0.18],
          [0, -0.28],
          [0.43, -0.18],
        ],
      ];
    case 'plant':
      return [
        [
          [0, -0.68],
          [-0.03, -0.34],
          [0.02, 0.03],
          [0.08, 0.56],
        ],
        [
          [-0.01, 0.02],
          [-0.3, 0.32],
          [-0.45, 0.4],
        ],
        [
          [0.03, 0.18],
          [0.22, 0.43],
          [0.29, 0.58],
        ],
      ];
    case 'building':
      return [
        [
          [-0.4, -0.3],
          [-0.4, -0.08],
          [-0.26, -0.08],
          [-0.26, -0.3],
        ],
        [
          [-0.4, 0.02],
          [-0.4, 0.18],
          [-0.26, 0.18],
          [-0.26, 0.02],
        ],
        [
          [-0.08, -0.3],
          [-0.08, -0.1],
          [0.08, -0.1],
          [0.08, -0.3],
        ],
        [
          [-0.08, 0.02],
          [-0.08, 0.2],
          [0.08, 0.2],
          [0.08, 0.02],
        ],
        [
          [0.36, -0.3],
          [0.36, -0.08],
          [0.5, -0.08],
          [0.5, -0.3],
        ],
      ];
  }
}

function createGeometry(kind: LayerKind, skew: number): ShapeGeometry {
  const shape = createShape(kind);
  const fill = new THREE.ShapeGeometry(shape);
  const outline = createLineGeometry(
    shape.getPoints(32).map((point) => [point.x, point.y]),
    skew,
  );
  const details = createDetailPaths(kind).map((path) => {
    return createSegmentGeometry(path, skew);
  });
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

  return { fill, outline, details };
}

export function OutlineElement({
  index,
  layer,
  palette,
  wave,
  currentWave,
  scrollState,
}: OutlineElementProps) {
  const { viewport } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const detailsRef = useRef<THREE.Group>(null);
  const fillMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const outlineMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const eyeMaterialRef = useRef<THREE.MeshBasicMaterial>(null);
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
  const occlusionStrength =
    layer.occlusion ?? getDefaultOcclusionStrength(layer.kind);
  const fillUniforms = useMemo(
    () =>
      createInkUniforms(
        palette.accent,
        wave,
        index * 1.731,
        occlusionStrength,
      ),
    [index, occlusionStrength, palette, wave],
  );
  const outlineUniforms = useMemo(
    () =>
      createInkUniforms(
        palette.ink,
        wave,
        index * 1.731,
        occlusionStrength,
      ),
    [index, occlusionStrength, palette, wave],
  );

  useEffect(() => {
    return () => {
      geometry.fill.dispose();
      geometry.outline.dispose();
      geometry.details.forEach((detail) => detail.dispose());
    };
  }, [geometry]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    const details = detailsRef.current;
    const fillMaterial = fillMaterialRef.current;
    const outlineMaterial = outlineMaterialRef.current;
    const eyeMaterial = eyeMaterialRef.current;

    if (!group || !details || !fillMaterial || !outlineMaterial) {
      return;
    }

    const currentState = scrollState.current;
    const visibility = currentState.sectionVisibility[index] ?? 0;
    const time = reducedMotion ? 0 : state.clock.elapsedTime;
    const phase = layer.phase ?? index * 1.7;
    const drift = layer.drift ?? 0.08;
    const speed = layer.speed ?? 0.25;
    const baseOpacity = layer.opacity ?? 0.65;
    const targetFillOpacity = visibility * baseOpacity;
    const targetLineOpacity = visibility * Math.min(baseOpacity + 0.22, 1);
    const targetDetailOpacity = visibility * Math.min(baseOpacity + 0.14, 0.9);
    const isFading =
      fillMaterial.uniforms.uOpacity.value > 0.002 ||
      outlineMaterial.uniforms.uOpacity.value > 0.002;
    const responsiveScale = THREE.MathUtils.clamp(
      viewport.width / 6.5,
      0.72,
      1,
    );
    const positionScale = THREE.MathUtils.clamp(
      viewport.width / 5.5,
      0.58,
      1,
    );
    const sway = Math.sin(time * speed + phase);
    const currentDisplacement = displacePoint(
      layer.position,
      currentWave,
      time,
      index * 2.41,
    );
    const currentParallax = currentWave.motion?.parallax ?? 0.65;

    group.visible = visibility > 0.002 || isFading;

    [fillMaterial, outlineMaterial].forEach((material) => {
      material.uniforms.uTime.value = time;
      material.uniforms.uProgress.value = currentState.sectionProgress[index] ?? 0;
      material.uniforms.uViewport.value.set(viewport.width, viewport.height);
    });

    group.position.x =
      layer.position[0] * positionScale +
      sway * drift * positionScale +
      currentDisplacement[0] * currentParallax * positionScale;
    group.position.y =
      layer.position[1] +
      Math.cos(time * speed * 0.7 + phase) * drift * 0.3 +
      currentDisplacement[1] * currentParallax;
    group.position.z = layer.depth ?? 0.16;
    group.rotation.z = (layer.rotation ?? 0) + sway * 0.035;
    group.scale.set(
      (layer.flip ? -1 : 1) * layer.scale * responsiveScale,
      layer.scale * responsiveScale,
      responsiveScale,
    );

    fillMaterial.uniforms.uOpacity.value = THREE.MathUtils.damp(
      fillMaterial.uniforms.uOpacity.value,
      targetFillOpacity,
      5,
      delta,
    );
    outlineMaterial.uniforms.uOpacity.value = THREE.MathUtils.damp(
      outlineMaterial.uniforms.uOpacity.value,
      targetLineOpacity,
      5,
      delta,
    );
    if (eyeMaterial) {
      eyeMaterial.opacity = THREE.MathUtils.damp(
        eyeMaterial.opacity,
        targetDetailOpacity,
        5,
        delta,
      );
    }

    details.children.forEach((child) => {
      if (!(child instanceof THREE.Line)) {
        return;
      }

      const material = child.material;

      if (material instanceof THREE.LineBasicMaterial) {
        material.opacity = THREE.MathUtils.damp(
          material.opacity,
          targetDetailOpacity,
          5,
          delta,
        );
      }
    });
  });

  const hasEye = layer.kind === 'fish' || layer.kind === 'whale';

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry.fill} renderOrder={10 + index}>
        <shaderMaterial
          ref={fillMaterialRef}
          uniforms={fillUniforms}
          vertexShader={inkVertexShader}
          fragmentShader={inkFragmentShader}
          transparent
          depthTest={false}
          depthWrite={false}
        />
      </mesh>
      <lineLoop geometry={geometry.outline} renderOrder={11 + index}>
        <shaderMaterial
          ref={outlineMaterialRef}
          uniforms={outlineUniforms}
          vertexShader={inkVertexShader}
          fragmentShader={inkFragmentShader}
          transparent
          depthTest={false}
          depthWrite={false}
        />
      </lineLoop>
      <group ref={detailsRef} renderOrder={12 + index}>
        {geometry.details.map((detail, detailIndex) => (
          <lineSegments
            key={`${layer.id}-detail-${detailIndex}`}
            geometry={detail}
          >
            <lineBasicMaterial
              color={palette.ink}
              transparent
              opacity={0}
              depthTest={false}
              depthWrite={false}
            />
          </lineSegments>
        ))}
      </group>
      {hasEye && (
        <mesh position={[0.36, 0.08, 0.02]} renderOrder={13 + index}>
          <circleGeometry args={[0.035, 12]} />
          <meshBasicMaterial
            ref={eyeMaterialRef}
            color={palette.ink}
            transparent
            opacity={0}
            depthTest={false}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}
