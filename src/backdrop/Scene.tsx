import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { createRoot, extend, useFrame, useThree } from '@react-three/fiber';
import { CanvasTexture, Color, MathUtils, Mesh, PlaneGeometry, ShaderMaterial, type IUniform } from 'three';
import { getDepth, subscribeDepth } from '../state/depth';
import { CREST, RAYS_Z, sprites, waves, type SpriteLayer, type WaveLayer } from './layers';

/*
 * The backdrop on a canvas. This is the only file that imports three.js or
 * React Three Fiber, and Backdrop.tsx loads it after the first paint.
 *
 * One unit is one CSS pixel. Every plane takes its place from the matching HTML
 * element, so the layout lives in the stylesheet alone.
 */

extend({ Mesh, PlaneGeometry, ShaderMaterial });

export interface SceneProps {
  /** Told `true` once the canvas can stand in for the HTML sprites. */
  onLive: (live: boolean) => void;
  /** The canvas cannot be used, or is too slow. */
  onFail: () => void;
}

/** Seconds of animation so far. It stands still while the tab is hidden. */
type Time = RefObject<number>;

/** An element's place on the page, in pixels from the page's top left, and its opacity. */
interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
}

const PULSE_OPACITY = [0.08, 0.12] as const;
const MAX_DPR = 1.5;
const MIN_FPS = 45;
/** Seconds: how long to let the page settle, then how long to average over. */
const WARM_UP = 1;
const SAMPLE = 3;
/** Seconds: a gap this long is a pause, not a slow frame. */
const STALL = 1;

const swing = (time: number, period: number) => Math.sin((2 * Math.PI * time) / period);

function findLayer(name: string) {
  return document.querySelector<HTMLElement>(`[data-layer="${name}"]`);
}

/* Shaders work in the page's own sRGB values and premultiplied alpha, as CSS does. */

const flatVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const spriteFragment = /* glsl */ `
  uniform sampler2D map;
  uniform float opacity;
  varying vec2 vUv;
  void main() {
    gl_FragColor = texture2D(map, vUv) * opacity;
  }
`;

const waveVertex = /* glsl */ `
  uniform float amp, cycles, phase, shift, height;
  varying float vBelow;
  void main() {
    float angle = ${(2 * Math.PI).toFixed(6)} * cycles * uv.x + shift;
    float drop = amp * (1.0
      + ${CREST.main} * sin(angle + phase)
      + ${CREST.detail} * sin(angle * ${CREST.detailCycles} + phase * ${CREST.detailPhase}));
    vec3 place = position;
    place.y -= uv.y * drop;
    vBelow = (1.0 - uv.y) * (1.0 - drop) * height;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(place, 1.0);
  }
`;

const waveFragment = /* glsl */ `
  uniform vec3 color;
  uniform float height;
  varying float vBelow;
  float line(float at) {
    return 1.0 - smoothstep(0.5, 1.3, abs(vBelow - at));
  }
  void main() {
    vec3 foam = vec3(0.98, 0.965, 0.933);
    float ink = max(line(0.8) * 0.5, line(height * 0.05) * 0.22);
    gl_FragColor = vec4(mix(color, foam, ink), 1.0);
  }
`;

const raysFragment = /* glsl */ `
  uniform float opacity, aspect;
  varying vec2 vUv;
  float beam(float x, float at, float width) {
    return smoothstep(width, 0.0, abs(x - at));
  }
  void main() {
    float x = vUv.x + (vUv.y - 1.0) * -0.35 / aspect;
    float light = max(beam(x, 0.42, 0.07), max(beam(x, 0.62, 0.045) * 0.8, beam(x, 0.78, 0.09) * 0.9));
    float fade = vUv.y * vUv.y * smoothstep(1.0, 0.9, vUv.y);
    gl_FragColor = vec4(0.957, 0.937, 0.902, 1.0) * light * fade * opacity;
  }
`;

const blending = { transparent: true, premultipliedAlpha: true, depthTest: false, depthWrite: false } as const;

/** Puts the plane where its element is on screen; `false` when that is out of sight. */
function place(mesh: Mesh, box: Box, view: { width: number; height: number }) {
  const top = box.y - getDepth().scrollY;
  mesh.scale.set(box.width, box.height, 1);
  mesh.position.x = box.x + box.width / 2 - view.width / 2;
  mesh.position.y = view.height / 2 - top - box.height / 2;
  mesh.rotation.z = 0;
  // Half a height of leeway, for whatever its motion adds.
  mesh.visible = top < view.height + box.height / 2 && top + box.height * 1.5 > 0;
  return mesh.visible;
}

/** Copies the `<img>` the page already loaded, whichever size the browser picked. */
function useTexture({ name, width, height, small }: SpriteLayer) {
  const [texture, setTexture] = useState<CanvasTexture | null>(null);

  useEffect(() => {
    const img = findLayer(name) as HTMLImageElement | null;
    if (!img) return;
    let made: CanvasTexture | undefined;
    const copy = () => {
      if (img.naturalWidth === 0) return;
      // naturalWidth is no use here: with `srcset` it is scaled by the pixel density.
      const w = img.currentSrc.includes('-sm.') ? small : width;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = Math.round((w * height) / width);
      canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height);
      made?.dispose();
      made = new CanvasTexture(canvas);
      made.premultiplyAlpha = true;
      setTexture(made);
    };
    if (img.complete) copy();
    // Lazy images load later, and a larger window may swap in the larger file.
    img.addEventListener('load', copy);
    return () => {
      img.removeEventListener('load', copy);
      made?.dispose();
    };
  }, [name, width, height, small]);

  return texture;
}

function Sprite({ layer, box, time }: { layer: SpriteLayer; box: Box; time: Time }) {
  const mesh = useRef<Mesh>(null);
  const texture = useTexture(layer);
  const uniforms = useMemo(() => ({ map: { value: texture }, opacity: { value: 1 } }), [texture]);

  useFrame(({ size }) => {
    if (!mesh.current || !place(mesh.current, box, size)) return;
    const { position, rotation, scale, material } = mesh.current;
    const { motion, period, reach, turn, root } = layer;
    const t = time.current;
    const swung = motion ? swing(t, period) : 0;
    let shown = box.opacity;
    if (motion === 'drift') position.x += swung * reach * box.width;
    if (motion === 'bob') position.y += swung * reach * box.height;
    if (motion === 'pulse') {
      position.y += swung * reach * box.height;
      const swell = swing(t, period / 2);
      scale.x *= 1 + 0.03 * swell;
      scale.y *= 1 - 0.02 * swell;
      shown = MathUtils.clamp(shown * (1 + 0.2 * swell), ...PULSE_OPACITY);
    }
    if (turn > 0) {
      const angle = (turn * Math.PI / 180) * swing(t, motion === 'bob' ? period * 1.7 : period);
      // From the root to the middle, before and after the turn.
      const dx = (0.5 - root[0]) * box.width;
      const dy = (root[1] - 0.5) * box.height;
      position.x += dx * Math.cos(angle) - dy * Math.sin(angle) - dx;
      position.y += dx * Math.sin(angle) + dy * Math.cos(angle) - dy;
      rotation.z = angle;
    }
    (material as ShaderMaterial).uniforms.opacity.value = shown;
  });

  if (!texture) return null;
  return (
    <mesh ref={mesh} position-z={layer.z} renderOrder={layer.z}>
      <planeGeometry />
      <shaderMaterial
        key={texture.uuid}
        vertexShader={flatVertex}
        fragmentShader={spriteFragment}
        uniforms={uniforms}
        {...blending}
      />
    </mesh>
  );
}

function Wave({ layer, box, time }: { layer: WaveLayer; box: Box; time: Time }) {
  const mesh = useRef<Mesh>(null);
  const uniforms = useMemo(() => {
    const { r, g, b } = new Color().setStyle(layer.color, '');
    return {
      color: { value: [r, g, b] },
      amp: { value: layer.amp / (1 - layer.top) },
      cycles: { value: layer.cycles },
      phase: { value: layer.phase },
      shift: { value: 0 },
      height: { value: 1 },
    };
  }, [layer]);

  useFrame(({ size }) => {
    if (!mesh.current || !place(mesh.current, box, size)) return;
    const { uniforms: live } = mesh.current.material as ShaderMaterial;
    live.shift.value = 0.6 * swing(time.current, layer.period);
    live.height.value = box.height;
  });

  return (
    <mesh ref={mesh} position-z={layer.z} renderOrder={layer.z}>
      <planeGeometry args={[1, 1, 96, 1]} />
      <shaderMaterial vertexShader={waveVertex} fragmentShader={waveFragment} uniforms={uniforms} {...blending} />
    </mesh>
  );
}

/** Light from the surface: strongest just below it, gone by -40m. */
function Rays({ box, time }: { box: Box; time: Time }) {
  const mesh = useRef<Mesh>(null);
  const uniforms = useMemo<Record<string, IUniform<number>>>(() => ({ opacity: { value: 0 }, aspect: { value: 1 } }), []);

  useFrame(({ size }) => {
    if (!mesh.current || !place(mesh.current, box, size)) return;
    const { uniforms: live } = mesh.current.material as ShaderMaterial;
    const reach = Math.max(0, 1 + getDepth().metres / 60);
    live.opacity.value = (0.075 + 0.025 * swing(time.current, 17)) * reach;
    live.aspect.value = box.width / box.height;
  });

  return (
    <mesh ref={mesh} position-z={RAYS_Z} renderOrder={RAYS_Z}>
      <planeGeometry />
      <shaderMaterial vertexShader={flatVertex} fragmentShader={raysFragment} uniforms={uniforms} {...blending} />
    </mesh>
  );
}

function measure() {
  const found: Record<string, Box> = {};
  for (const el of document.querySelectorAll<HTMLElement>('[data-layer]')) {
    const { left, top, width, height } = el.getBoundingClientRect();
    found[el.dataset.layer!] = { x: left, y: top + window.scrollY, width, height, opacity: Number(getComputedStyle(el).opacity) };
  }
  return found;
}

function Layers({ onLive, onFail }: SceneProps) {
  const time = useRef(0);
  const setSize = useThree((state) => state.setSize);
  const setFrameloop = useThree((state) => state.setFrameloop);
  const [boxes, setBoxes] = useState(measure);

  // Keeps the depth reading, and with it the scroll position, up to date.
  useEffect(() => subscribeDepth(() => {}), []);

  useEffect(() => {
    const update = () => {
      setSize(document.documentElement.clientWidth, window.innerHeight);
      setBoxes(measure());
    };
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [setSize]);

  const sample = useRef({ time: -WARM_UP, frames: 0 });

  useEffect(() => {
    const update = () => {
      setFrameloop(document.hidden ? 'never' : 'always');
      sample.current = { time: -WARM_UP, frames: 0 };
    };
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, [setFrameloop]);

  const live = useRef(false);

  // A negative priority runs before the layers do, and leaves the drawing to R3F.
  useFrame((_, delta) => {
    // A long gap is a pause (a hidden tab, sleep, a dialog): carry on from where things stood.
    if (live.current) time.current += Math.min(delta, 0.1);

    if (delta > STALL) {
      sample.current = { time: -WARM_UP, frames: 0 };
      return;
    }
    const s = sample.current;
    s.time += delta;
    if (s.time > 0) s.frames += 1;
    if (s.time < SAMPLE) return;
    if (s.frames / s.time < MIN_FPS) onFail();
    sample.current = { time: 0, frames: 0 };
  }, -1);

  // Swaps the sprites for the canvas once everything in the hero has been drawn.
  useFrame(({ scene }) => {
    if (live.current) return;
    const drawn = new Set(scene.children.map(({ renderOrder }) => renderOrder));
    const waiting = sprites.some(({ name, hero, z }) => {
      const img = hero && findLayer(name) as HTMLImageElement | null;
      return img && !(img.complete && img.naturalWidth === 0) && !drawn.has(z);
    });
    if (waiting) return;
    live.current = true;
    requestAnimationFrame(() => onLive(true));
  });

  return (
    <>
      {waves.map((layer) => boxes[layer.name] && (
        <Wave key={layer.name} layer={layer} box={boxes[layer.name]} time={time} />
      ))}
      {boxes.rays && <Rays box={boxes.rays} time={time} />}
      {sprites.map((layer) => boxes[layer.name] && (
        <Sprite key={layer.name} layer={layer} box={boxes[layer.name]} time={time} />
      ))}
    </>
  );
}

export default function Scene({ onLive, onFail }: SceneProps) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!host.current) return;
    // A fresh canvas each time: R3F ends the WebGL context when it unmounts.
    const canvas = document.createElement('canvas');
    host.current.append(canvas);
    canvas.addEventListener('webglcontextlost', onFail);
    const root = createRoot(canvas);
    let gone = false;

    root
      .configure({
        orthographic: true,
        flat: true,
        dpr: Math.min(window.devicePixelRatio || 1, MAX_DPR),
        camera: { position: [0, 0, 100], near: 1, far: 200, zoom: 1 },
        size: { width: document.documentElement.clientWidth, height: window.innerHeight, top: 0, left: 0 },
      })
      .then(() => {
        if (!gone) root.render(<Layers onLive={onLive} onFail={onFail} />);
      })
      .catch(onFail);

    return () => {
      gone = true;
      canvas.removeEventListener('webglcontextlost', onFail);
      onLive(false);
      root.unmount();
      canvas.remove();
    };
  }, [onLive, onFail]);

  return <div ref={host} className="scene" aria-hidden="true" />;
}
