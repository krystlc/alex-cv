import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import type {
  WaveLayerConfig,
  WaveMask,
  WavePattern,
} from '../content/slides';
import type { PortfolioScrollState } from '../hooks/usePortfolioScroll';
import {
  createPaperUniforms,
  paperFragmentShader,
  paperVertexShader,
} from './PaperMaterial';
import { displacePoint } from './waveMotion';

type WaveRegionProps = {
  slideIndex: number;
  layerIndex: number;
  renderOrder: number;
  wave: WaveLayerConfig;
  scrollState: { current: PortfolioScrollState };
};

type RegionGeometry = {
  fill: THREE.ShapeGeometry;
  outline: THREE.BufferGeometry;
  contours: Point[][];
};

type Point = [number, number];

function hashSeed(value: string) {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) | 0;
  }

  return Math.abs(hash) * 0.0001;
}

function vectorFromAngle(angle: number): Point {
  return [Math.cos(angle), Math.sin(angle)];
}

function addPoints(first: Point, second: Point): Point {
  return [first[0] + second[0], first[1] + second[1]];
}

function scalePoint(point: Point, scale: number): Point {
  return [point[0] * scale, point[1] * scale];
}

function getMaskContains(mask: WaveMask, point: Point) {
  if (mask.kind === 'full') {
    return true;
  }

  if (mask.kind === 'ellipse') {
    const x = (point[0] - mask.origin[0]) / mask.radius[0];
    const y = (point[1] - mask.origin[1]) / mask.radius[1];

    return x * x + y * y <= 1;
  }

  if (mask.kind === 'band') {
    const direction = vectorFromAngle(mask.direction);
    const perpendicular: Point = [-direction[1], direction[0]];
    const relative: Point = [
      point[0] - mask.origin[0],
      point[1] - mask.origin[1],
    ];
    const along = Math.abs(relative[0] * direction[0] + relative[1] * direction[1]);
    const across = Math.abs(
      relative[0] * perpendicular[0] + relative[1] * perpendicular[1],
    );

    return along <= 2.4 && across <= mask.width;
  }

  switch (mask.side) {
    case 'left':
      return point[0] <= 1 - mask.softness;
    case 'right':
      return point[0] >= -1 + mask.softness;
    case 'top':
      return point[1] >= -1 + mask.softness;
    case 'bottom':
      return point[1] <= 1 - mask.softness;
  }
}

function createRegionPoints(mask: WaveMask, seed: number): Point[] {
  if (mask.kind === 'ellipse') {
    const points: Point[] = [];
    const segments = 72;

    for (let index = 0; index < segments; index += 1) {
      const angle = (index / segments) * Math.PI * 2;
      const irregularity =
        1 +
        Math.sin(angle * 3 + seed) * 0.035 +
        Math.sin(angle * 7 - seed * 0.7) * 0.018;

      points.push([
        mask.origin[0] + Math.cos(angle) * mask.radius[0] * irregularity,
        mask.origin[1] + Math.sin(angle) * mask.radius[1] * irregularity,
      ]);
    }

    return points;
  }

  if (mask.kind === 'band') {
    const direction = vectorFromAngle(mask.direction);
    const perpendicular: Point = [-direction[1], direction[0]];
    const points: Point[] = [];
    const segments = 56;
    const length = 2.6;

    for (let index = 0; index <= segments; index += 1) {
      const progress = index / segments;
      const along = progress * length * 2 - length;
      const wobble =
        Math.sin(progress * Math.PI * 3 + seed) * 0.035 +
        Math.sin(progress * Math.PI * 8 - seed) * 0.018;
      const center = addPoints(mask.origin, scalePoint(direction, along));

      points.push(
        addPoints(center, scalePoint(perpendicular, mask.width + wobble)),
      );
    }

    for (let index = segments; index >= 0; index -= 1) {
      const progress = index / segments;
      const along = progress * length * 2 - length;
      const wobble =
        Math.sin(progress * Math.PI * 3 + seed + 1.4) * 0.035 +
        Math.sin(progress * Math.PI * 8 - seed) * 0.018;
      const center = addPoints(mask.origin, scalePoint(direction, along));

      points.push(
        addPoints(center, scalePoint(perpendicular, -mask.width + wobble)),
      );
    }

    return points;
  }

  if (mask.kind === 'side') {
    switch (mask.side) {
      case 'left':
        return [
          [-1, -1],
          [0.05, -1],
          [0.05, 1],
          [-1, 1],
        ];
      case 'right':
        return [
          [-0.05, -1],
          [1, -1],
          [1, 1],
          [-0.05, 1],
        ];
      case 'top':
        return [
          [-1, 0.05],
          [1, 0.05],
          [1, 1],
          [-1, 1],
        ];
      case 'bottom':
        return [
          [-1, -1],
          [1, -1],
          [1, -0.05],
          [-1, -0.05],
        ];
    }
  }

  return [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ];
}

function getFlowDirections(pattern: WavePattern): number[] {
  if (pattern.kind === 'flow') {
    return [pattern.direction];
  }

  if (pattern.kind === 'cross') {
    return [pattern.firstDirection, pattern.secondDirection];
  }

  return [];
}

function createContourSegments(
  mask: WaveMask,
  wave: WaveLayerConfig,
  seed: number,
): Point[][] {
  const contours: Point[][] = [];
  const lineCount = Math.min(Math.max(Math.round(wave.lineDensity), 6), 22);
  const lineSpacing = 3.8 / lineCount;
  const sampleCount = 100;

  const addPolyline = (polyline: Point[]) => {
    let current: Point[] = [];

    for (let index = 0; index < polyline.length - 1; index += 1) {
      const first = polyline[index];
      const second = polyline[index + 1];

      if (getMaskContains(mask, first) && getMaskContains(mask, second)) {
        if (current.length === 0) {
          current.push(first);
        }

        current.push(second);
      } else if (current.length > 1) {
        contours.push(current);
        current = [];
      }
    }

    if (current.length > 1) {
      contours.push(current);
    }
  };

  wave.patterns.forEach((pattern) => {
    const directions = getFlowDirections(pattern);

    directions.forEach((angle) => {
      const direction = vectorFromAngle(angle);
      const perpendicular: Point = [-direction[1], direction[0]];

      for (let lineIndex = 0; lineIndex < lineCount; lineIndex += 1) {
        const offset = (lineIndex - lineCount / 2) * lineSpacing;
        const polyline: Point[] = [];

        for (let sample = 0; sample <= sampleCount; sample += 1) {
          const progress = sample / sampleCount;
          const along = progress * 5.2 - 2.6;
          const wobble =
            Math.sin(along * pattern.frequency + seed) * pattern.amplitude +
            Math.sin(along * 2.1 - seed) * wave.jitter * 0.7;
          const center = scalePoint(direction, along);

          polyline.push(
            addPoints(center, scalePoint(perpendicular, offset + wobble)),
          );
        }

        addPolyline(polyline);
      }
    });

    if (pattern.kind === 'swirl' || pattern.kind === 'converge') {
      const origin = pattern.origin;
      const radiusCount = Math.min(
        Math.max(Math.round(wave.lineDensity * 0.7), 5),
        16,
      );

      for (let radiusIndex = 0; radiusIndex < radiusCount; radiusIndex += 1) {
        const baseRadius = 0.12 + (radiusIndex / radiusCount) * 1.7;
        const polyline: Point[] = [];

        for (let sample = 0; sample <= 96; sample += 1) {
          const angle = (sample / 96) * Math.PI * 2;
          const curl =
            pattern.kind === 'swirl' ? pattern.curl : pattern.curvature;
          const angleOffset =
            pattern.kind === 'swirl' ? baseRadius * curl : curl * 0.18;
          const radius =
            baseRadius +
            Math.sin(angle * pattern.frequency + seed) * pattern.amplitude;

          polyline.push([
            origin[0] + Math.cos(angle + angleOffset) * radius,
            origin[1] + Math.sin(angle + angleOffset) * radius,
          ]);
        }

        addPolyline(polyline);
      }
    }
  });

  return contours;
}

function createGeometry(
  mask: WaveMask,
  wave: WaveLayerConfig,
  seed: number,
): RegionGeometry {
  const points = createRegionPoints(mask, seed);
  const shape = new THREE.Shape();

  shape.moveTo(points[0][0], points[0][1]);
  points.slice(1).forEach(([x, y]) => shape.lineTo(x, y));
  shape.closePath();

  const fill = new THREE.ShapeGeometry(shape);
  const outline = new THREE.BufferGeometry().setFromPoints(
    points.map(([x, y]) => new THREE.Vector3(x, y, 0)),
  );
  const contours = createContourSegments(mask, wave, seed);
  fill.userData.basePositions = Float32Array.from(
    fill.attributes.position.array,
  );
  outline.userData.basePositions = Float32Array.from(
    outline.attributes.position.array,
  );
  return { fill, outline, contours };
}

function deformGeometry(
  geometry: THREE.BufferGeometry,
  wave: WaveLayerConfig,
  time: number,
  seed: number,
) {
  const position = geometry.getAttribute('position') as THREE.BufferAttribute;
  const basePositions = geometry.userData.basePositions as
    | Float32Array
    | undefined;

  if (!basePositions) {
    return;
  }

  for (let index = 0; index < basePositions.length; index += 3) {
    const baseX = basePositions[index];
    const baseY = basePositions[index + 1];
    const displacement = displacePoint([baseX, baseY], wave, time, seed);

    position.setXYZ(
      index / 3,
      baseX + displacement[0],
      baseY + displacement[1],
      basePositions[index + 2],
    );
  }

  position.needsUpdate = true;
}

export function WaveRegion({
  slideIndex,
  layerIndex,
  renderOrder,
  wave,
  scrollState,
}: WaveRegionProps) {
  const { viewport, size } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const shadowMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const fillMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const outlineMaterialRef = useRef<THREE.LineBasicMaterial>(null);
  const seed = useMemo(
    () => hashSeed(`${wave.id}-${layerIndex}`),
    [layerIndex, wave.id],
  );
  const geometry = useMemo(() => {
    const mask = wave.mask ?? { kind: 'full' as const };

    return createGeometry(mask, wave, seed);
  }, [seed, wave]);
  const reducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );
  const shadowUniforms = useMemo(
    () => createPaperUniforms(wave.palette.line, wave.palette.fill, seed + 0.7),
    [seed, wave.palette.fill, wave.palette.line],
  );
  const fillUniforms = useMemo(
    () =>
      createPaperUniforms(
        wave.palette.fill,
        wave.palette.accent ?? wave.palette.fill,
        seed,
      ),
    [seed, wave.palette.accent, wave.palette.fill],
  );
  const contourLines = useMemo(
    () =>
      geometry.contours.map((points) => {
        const lineGeometry = new LineGeometry();
        lineGeometry.setPositions(
          points.flatMap(([x, y]) => [x, y, 0]),
        );
        const lineMaterial = new LineMaterial({
          color: wave.palette.line,
          linewidth: Math.max(wave.lineThickness * 12, 2.2),
          transparent: true,
          opacity: 0,
          depthTest: false,
          depthWrite: false,
        });
        const line = new Line2(lineGeometry, lineMaterial);
        line.renderOrder = renderOrder + 3;
        line.computeLineDistances();

        return { line, lineGeometry, lineMaterial, points };
      }),
    [geometry.contours, renderOrder, wave.lineThickness, wave.palette.line],
  );

  useEffect(() => {
    return () => {
      geometry.fill.dispose();
      geometry.outline.dispose();
      contourLines.forEach(({ lineGeometry, lineMaterial }) => {
        lineGeometry.dispose();
        lineMaterial.dispose();
      });
    };
  }, [contourLines, geometry]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    const shadowMaterial = shadowMaterialRef.current;
    const fillMaterial = fillMaterialRef.current;
    const outlineMaterial = outlineMaterialRef.current;

    if (!group || !shadowMaterial || !fillMaterial || !outlineMaterial) {
      return;
    }

    const visibility = scrollState.current.sectionVisibility[slideIndex] ?? 0;
    const targetOpacity = visibility * wave.opacity;
    const time = reducedMotion ? 0 : state.clock.elapsedTime;
    const sway = Math.sin(time * wave.speed + seed) * 0.012;
    const isFading = fillMaterial.uniforms.uOpacity.value > 0.002;
    if (!reducedMotion) {
      deformGeometry(geometry.fill, wave, time, seed);
      deformGeometry(geometry.outline, wave, time, seed);
      contourLines.forEach(({ line, lineGeometry, points }) => {
        const positions: number[] = [];

        points.forEach(([x, y]) => {
          const displacement = displacePoint([x, y], wave, time, seed);
          positions.push(x + displacement[0], y + displacement[1], 0);
        });

        lineGeometry.setPositions(positions);
        line.computeLineDistances();
      });
    }

    shadowMaterial.uniforms.uTime.value = time;
    fillMaterial.uniforms.uTime.value = time;

    group.visible = targetOpacity > 0.002 || isFading;
    group.position.x = sway;
    group.position.y = Math.cos(time * wave.speed * 0.7 + seed) * 0.006;
    group.position.z = wave.depth;
    group.scale.set(viewport.width / 2, viewport.height / 2, 1);

    shadowMaterial.uniforms.uOpacity.value = THREE.MathUtils.damp(
      shadowMaterial.uniforms.uOpacity.value,
      targetOpacity * 0.22,
      5,
      delta,
    );
    fillMaterial.uniforms.uOpacity.value = THREE.MathUtils.damp(
      fillMaterial.uniforms.uOpacity.value,
      targetOpacity,
      5,
      delta,
    );
    outlineMaterial.opacity = THREE.MathUtils.damp(
      outlineMaterial.opacity,
      targetOpacity * 0.9,
      5,
      delta,
    );
    outlineMaterial.opacity = THREE.MathUtils.damp(
      outlineMaterial.opacity,
      visibility * 0.96,
      5,
      delta,
    );
    contourLines.forEach(({ lineMaterial }) => {
      lineMaterial.resolution.set(size.width, size.height);
      lineMaterial.opacity = THREE.MathUtils.damp(
        lineMaterial.opacity,
        visibility * Math.max(wave.lineOpacity, 0.78),
        5,
        delta,
      );
    });
  });

  return (
    <group
      ref={groupRef}
      visible={slideIndex === 0}
      renderOrder={renderOrder}
    >
      <mesh
        geometry={geometry.fill}
        position={[0.025, -0.025, -0.012]}
        renderOrder={renderOrder}
      >
        <shaderMaterial
          ref={shadowMaterialRef}
          uniforms={shadowUniforms}
          vertexShader={paperVertexShader}
          fragmentShader={paperFragmentShader}
          transparent
          depthTest
          depthWrite
        />
      </mesh>
      <mesh geometry={geometry.fill} renderOrder={renderOrder + 1}>
        <shaderMaterial
          ref={fillMaterialRef}
          uniforms={fillUniforms}
          vertexShader={paperVertexShader}
          fragmentShader={paperFragmentShader}
          transparent
          depthTest
          depthWrite
        />
      </mesh>
      <lineLoop geometry={geometry.outline} renderOrder={renderOrder + 2}>
        <lineBasicMaterial
          ref={outlineMaterialRef}
          color={wave.palette.line}
          transparent
          opacity={0}
          depthTest={false}
          depthWrite={false}
        />
      </lineLoop>
      {contourLines.map(({ line }, index) => (
        <primitive
          key={`${wave.id}-contour-${index}`}
          object={line}
        />
      ))}
    </group>
  );
}
