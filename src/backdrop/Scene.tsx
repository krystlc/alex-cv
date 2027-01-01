import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { createRoot, extend, useFrame, useThree } from '@react-three/fiber';
import {
  BufferGeometry, CanvasTexture, Color, DoubleSide, Float32BufferAttribute, Mesh, PlaneGeometry, ShaderMaterial, type IUniform,
} from 'three';
import { getDepth, subscribeDepth } from '../state/depth';
import { sprites, type Moving, type SpriteLayer } from './layers';
import {
  animalsOf, crossAt, faceOf, inkLevels, placeGlints, scenes, waves, type Band, type Creature, type Glints, type Rays, type Rider, type Wiggle,
} from './scenes';
import { lineAt, streamGlsl, turnAt, type Flow } from './streams';

/*
 * The backdrop on a canvas. This is the only file that imports three.js or
 * React Three Fiber, and Backdrop.tsx loads it after the first paint.
 *
 * One unit is one CSS pixel. Every plane takes its place from the matching HTML
 * element, so the layout lives in the stylesheet alone.
 */

extend({ Mesh, PlaneGeometry, ShaderMaterial });

export interface SceneProps {
  /** SPEC MODE: draw everything as lines. */
  spec: boolean;
  /** Told `true` once the canvas can stand in for the HTML sprites. */
  onLive: (live: boolean) => void;
  /** The canvas cannot be used, or is too slow. */
  onFail: () => void;
}

/** The lines of SPEC MODE, as the stylesheet gives them. */
interface Lines {
  sea: string;
  sky: string;
  faint: number;
  glint: number;
}

/** `null` in the normal look. */
const SpecContext = createContext<Lines | null>(null);

function readLines(): Lines {
  const styles = getComputedStyle(document.documentElement);
  const read = (name: string) => styles.getPropertyValue(name).trim();
  return {
    sea: read('--spec-sea'),
    sky: read('--spec-sky'),
    faint: Number(read('--spec-faint')),
    glint: Number(read('--spec-glint')),
  };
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

const MAX_DPR = 2;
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

/** Bends the picture across the axis its body lies along. */
const spriteVertex = /* glsl */ `
  uniform vec4 wiggle; // amp, cycles, turn, 1 when the body lies along x
  uniform float still;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    float along = mix(1.0 - uv.y, uv.x, wiggle.w);
    float free = abs(along - still);
    float push = wiggle.x * free * free * sin(${(2 * Math.PI).toFixed(6)} * wiggle.y * free - wiggle.z);
    vec3 place = position + vec3(push * (1.0 - wiggle.w), push * wiggle.w, 0.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(place, 1.0);
  }
`;

const spriteFragment = /* glsl */ `
  uniform sampler2D map;
  uniform float opacity, light;
  varying vec2 vUv;
  void main() {
    vec4 color = texture2D(map, vUv);
    gl_FragColor = vec4(color.rgb * light, color.a) * opacity;
  }
`;

/* Bands: `position` holds a place along the line, not on the page. */

const fillVertex = /* glsl */ `
  ${streamGlsl}
  uniform vec2 size;
  uniform float rough;
  attribute vec4 top, low;
  attribute float level;
  varying vec4 vTop, vLow;
  varying float vBelow, vShare;
  void main() {
    float crest = level + amp * bend(position.x, level) + rough * hand(position.x, level) / size.y;
    float y = mix(crest, 1.0, position.y);
    vTop = top;
    vLow = low;
    vBelow = (y - crest) * size.y;
    vShare = (y - level + amp) / (1.0 - level + amp);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x - 0.5, 0.5 - y, 0.0, 1.0);
  }
`;

const fillFragment = /* glsl */ `
  varying vec4 vTop, vLow;
  varying float vBelow, vShare;
  void main() {
    vec4 color = mix(vTop, vLow, clamp(vShare, 0.0, 1.0));
    float shown = color.a * smoothstep(0.0, 1.2, vBelow);
    gl_FragColor = vec4(color.rgb * shown, shown);
  }
`;

const inkVertex = /* glsl */ `
  ${streamGlsl}
  uniform vec2 size;
  uniform float width, rough, edge;
  attribute float level, shade, paint;
  varying float vAcross, vHalf, vShown;
  vec2 at(float u) {
    return vec2(u, level + amp * bend(u, level)) * size + vec2(0.0, rough * hand(u, level));
  }
  void main() {
    float u = position.x;
    vec2 here = at(u);
    vec2 along = normalize(at(u + 0.001) - at(u - 0.001));
    vHalf = 0.5 * width * (edge > 0.5 ? press(u, level) * lift(u, level) : 1.0);
    vAcross = position.y * (vHalf + 1.0);
    vShown = shade * load(u, paint);
    vec2 place = (here + vec2(-along.y, along.x) * vAcross) / size;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(place.x - 0.5, 0.5 - place.y, 0.0, 1.0);
  }
`;

const inkFragment = /* glsl */ `
  uniform vec3 color;
  uniform float edge;
  varying float vAcross, vHalf, vShown;
  void main() {
    float shown = vShown * clamp((vHalf + edge - abs(vAcross)) / (2.0 * edge), 0.0, 1.0);
    gl_FragColor = vec4(color * shown, shown);
  }
`;

const glintVertex = /* glsl */ `
  ${streamGlsl}
  attribute vec4 patchBox; // x, y, length, thickness
  attribute float light;
  varying float vShown, vSide;
  void main() {
    vSide = position.y;
    float shimmer = sin(turn * (0.8 + 0.9 * fract(light * 37.0)) + patchBox.x * 60.0);
    float u = patchBox.x + (position.x - 0.5) * patchBox.z * (1.0 + 0.25 * shimmer);
    float half_ = 0.5 * patchBox.w * sin(3.141593 * position.x) * (1.0 + 0.3 * shimmer);
    float y = patchBox.y + amp * bend(u, patchBox.y) + position.y * half_;
    vShown = light * (0.75 + 0.25 * shimmer);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(u - 0.5, 0.5 - y, 0.0, 1.0);
  }
`;

const glintFragment = /* glsl */ `
  uniform vec3 color;
  varying float vShown, vSide;
  void main() {
    gl_FragColor = vec4(color, 1.0) * vShown * smoothstep(1.0, 0.3, abs(vSide));
  }
`;

/* SPEC MODE: lines with no fill. They go with the vertex shaders above. */

const lineGlsl = /* glsl */ `
  uniform vec3 line;
  uniform float strength, ratio;
  // How much a value changes over one CSS pixel.
  float perPixel(float value) { return max(length(vec2(dFdx(value), dFdy(value))) * ratio, 1e-6); }
  // A line of 1 CSS pixel, at a distance of "away" CSS pixels from the edge.
  vec4 stroke(float away) { return vec4(line, 1.0) * strength * clamp((1.0 - away) * ratio + 0.5, 0.0, 1.0); }
`;

/** The border of a plane: of a picture, or of the rays. */
const boxLineFragment = /* glsl */ `
  ${lineGlsl}
  varying vec2 vUv;
  void main() {
    vec2 side = min(vUv, 1.0 - vUv);
    gl_FragColor = stroke(min(side.x / perPixel(vUv.x), side.y / perPixel(vUv.y)));
  }
`;

/** The crest and the lower edge of a shade. */
const fillLineFragment = /* glsl */ `
  ${lineGlsl}
  varying float vBelow, vShare;
  void main() {
    gl_FragColor = stroke(min(vBelow, (1.0 - vShare) / perPixel(vShare)));
  }
`;

/** The two sides of a patch of light. */
const glintLineFragment = /* glsl */ `
  ${lineGlsl}
  varying float vSide;
  void main() {
    gl_FragColor = stroke((1.0 - abs(vSide)) / perPixel(vSide));
  }
`;

const decimal = (value: number) => value.toFixed(5);

/** The same fan of light as the cone gradient of the still version. */
const raysFragment = ({ beams, fade }: Rays) => /* glsl */ `
  uniform vec3 color;
  uniform vec2 size, source;
  uniform float time;
  varying vec2 vUv;
  void main() {
    vec2 place = vec2(vUv.x, 1.0 - vUv.y);
    vec2 from = (place - source) * size;
    float angle = degrees(atan(from.x, from.y));
    float light = 0.0;
    ${beams.map(({ angle, spread, light }, i) => `
    light += ${decimal(light)} * (0.8 + 0.2 * sin(time * ${decimal(0.21 + 0.05 * (i % 4))} + ${decimal(i * 2.4)}))
      * smoothstep(1.0, 0.0, abs(angle - ${decimal(angle)} - 1.4 * sin(time * ${decimal(0.09 + 0.02 * (i % 3))} + ${decimal(i * 1.9)})) / ${decimal(spread)});`).join('')}
    float left = ${decimal(fade[0][1])};
    ${fade.slice(1).map(([at, light], i) => `
    left = mix(left, ${decimal(light)}, clamp((place.y - ${decimal(fade[i][0])}) / ${decimal(at - fade[i][0])}, 0.0, 1.0));`).join('')}
    gl_FragColor = vec4(color, 1.0) * light * left;
  }
`;

const blending = { transparent: true, premultipliedAlpha: true, depthTest: false, depthWrite: false } as const;

const rgb = (color: string) => new Color().setStyle(color, '').toArray();

/** The scenes come after the surface. Within one, later parts cover earlier ones, as in the HTML. */
const FIRST_SCENE = 20;
const SCENE_STEP = 5;

/** The line color of a layer at `z`: those before the first scene are on the sky. */
const lineColor = ({ sea, sky }: Lines, z: number) => rgb(z < FIRST_SCENE ? sky : sea);

/** What a line shader needs, for a layer at `z`. */
function useLineUniforms(z: number, strength: (lines: Lines) => number) {
  const lines = useContext(SpecContext);
  const ratio = useThree((state) => state.viewport.dpr);
  const alpha = lines && strength(lines);
  return useMemo(() => (
    lines && { line: { value: lineColor(lines, z) }, strength: { value: alpha }, ratio: { value: ratio } }
  ), [lines, z, alpha, ratio]);
}

const boxStrength = () => 1;
const faintStrength = ({ faint }: Lines) => faint;
const glintStrength = ({ glint }: Lines) => glint;

/** A new material for each look, so that it takes the new uniforms. */
const lookOf = (line: object | null) => (line ? 'line' : 'paint');

/** Puts the plane where its element is on screen; `false` when that is out of sight. */
function place(mesh: Mesh, box: Box, view: { width: number; height: number }) {
  const top = box.y - getDepth().scrollY;
  if (box.width === 0) return (mesh.visible = false);
  mesh.scale.set(box.width, box.height, 1);
  mesh.position.x = box.x + box.width / 2 - view.width / 2;
  mesh.position.y = view.height / 2 - top - box.height / 2;
  mesh.rotation.z = 0;
  // Half a height of leeway, for whatever its motion adds.
  mesh.visible = top < view.height + box.height / 2 && top + box.height * 1.5 > 0;
  return mesh.visible;
}

const toCanvas = (width: number, height: number, source: CanvasImageSource) => {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width);
  canvas.height = Math.round(height);
  const context = canvas.getContext('2d');
  if (context) context.imageSmoothingQuality = 'high';
  context?.drawImage(source, 0, 0, canvas.width, canvas.height);
  const texture = new CanvasTexture(canvas);
  texture.premultiplyAlpha = true;
  return texture;
};

/** The width of the file that the browser picked. `naturalWidth` is scaled by the pixel density. */
const fileWidth = ({ width, small }: Pick<SpriteLayer, 'width' | 'small'>, img: HTMLImageElement) => (
  img.currentSrc.includes('-sm.') ? small : width
);

/** Copies the `<img>` that the page loads, at the size that `sizeOf` gives. */
function useImage(name: string, sizeOf: (img: HTMLImageElement) => readonly [number, number]) {
  const [texture, setTexture] = useState<CanvasTexture | null>(null);

  useEffect(() => {
    const img = findLayer(name) as HTMLImageElement | null;
    if (!img) return;
    let made: CanvasTexture | undefined;
    const copy = () => {
      const [width, height] = sizeOf(img);
      if (img.naturalWidth === 0 || width === 0) return;
      made?.dispose();
      made = toCanvas(width, height, img);
      setTexture(made);
    };
    if (img.complete) copy();
    // It may still be on its way, and a larger window may swap in the larger file.
    img.addEventListener('load', copy);
    return () => {
      img.removeEventListener('load', copy);
      made?.dispose();
    };
  }, [name, sizeOf]);

  return texture;
}

/** Draws the SVG of a creature at the exact size it has on the screen, so it stays sharp. */
function useDrawing(name: string, width: number, height: number) {
  const [texture, setTexture] = useState<CanvasTexture | null>(null);
  const dpr = useThree((state) => state.viewport.dpr);

  useEffect(() => {
    const svg = findLayer(name);
    if (!svg || width === 0) return;
    const copy = svg.cloneNode(true) as SVGElement;
    copy.removeAttribute('style');
    copy.setAttribute('width', `${width * dpr}`);
    copy.setAttribute('height', `${height * dpr}`);
    let made: CanvasTexture | undefined;
    let gone = false;
    const img = new Image();
    const show = (source: CanvasImageSource) => {
      if (gone) return;
      made = toCanvas(width * dpr, height * dpr, source);
      setTexture(made);
    };
    img.onload = () => show(img);
    img.onerror = () => show(document.createElement('canvas'));
    img.src = `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
    return () => {
      gone = true;
      made?.dispose();
    };
  }, [name, width, height, dpr]);

  return texture;
}

interface PictureProps {
  layer: Moving & { name: string; wiggle?: Wiggle };
  /** -1 turns the picture over from left to right. */
  face?: number;
  light?: number;
  z: number;
  texture: CanvasTexture | null;
  /** Where it is, at a time in seconds and an angle in radians. */
  whereabouts: (seconds: number) => { box: Box; angle: number };
  time: Time;
}

/** A painted sprite or a drawn creature, and the way it moves. */
function Picture({ layer, face = 1, light = 1, z, texture, whereabouts, time }: PictureProps) {
  const mesh = useRef<Mesh>(null);
  const line = useLineUniforms(z, boxStrength);
  const uniforms = useMemo(() => {
    const { amp = 0, cycles = 0, along = 'x', still = 0 } = layer.wiggle ?? {};
    return {
      map: { value: texture },
      opacity: { value: 1 },
      light: { value: light },
      // A bent box does not look like an element.
      wiggle: { value: [line ? 0 : amp, cycles, 0, along === 'x' ? 1 : 0] },
      still: { value: still },
      ...line,
    };
  }, [texture, layer, light, line]);

  useFrame(({ size }) => {
    if (!mesh.current) return;
    const t = time.current;
    const { box, angle: heading } = whereabouts(t);
    if (!place(mesh.current, box, size)) return;
    const { position, rotation, scale, material } = mesh.current;
    const { motion, period, reach, turn, root, wiggle } = layer;
    const swung = period > 0 ? swing(t, period) : 0;
    const floats = motion === 'bob' || motion === 'hover';
    scale.x *= face;
    if (motion === 'drift') position.x += swung * reach * box.width;
    if (motion === 'hover') position.x += swing(t, 1.7 * period) * 0.8 * reach * box.width;
    if (floats) position.y += swung * reach * box.height;
    rotation.z = heading;
    if (turn > 0) {
      const angle = (turn * Math.PI / 180) * swing(t, floats ? period * 1.7 : period);
      // From the root to the middle, before and after the turn.
      const dx = (0.5 - root[0]) * box.width;
      const dy = (root[1] - 0.5) * box.height;
      position.x += dx * Math.cos(angle) - dy * Math.sin(angle) - dx;
      position.y += dx * Math.sin(angle) + dy * Math.cos(angle) - dy;
      rotation.z += angle;
    }
    const { uniforms: live } = material as ShaderMaterial;
    live.opacity.value = box.opacity;
    if (wiggle) live.wiggle.value[2] = (2 * Math.PI * t) / wiggle.period;
  });

  if (!texture) return null;
  const parts = layer.wiggle ? 20 : 1;
  return (
    <mesh ref={mesh} name={layer.name} position-z={0} renderOrder={z}>
      <planeGeometry args={[1, 1, parts, parts]} />
      <shaderMaterial
        key={`${texture.uuid} ${lookOf(line)}`}
        vertexShader={spriteVertex}
        fragmentShader={line ? boxLineFragment : spriteFragment}
        uniforms={uniforms}
        {...blending}
      />
    </mesh>
  );
}

function Sprite({ layer, box, time }: { layer: SpriteLayer; box: Box; time: Time }) {
  const sizeOf = useCallback((img: HTMLImageElement) => {
    const width = fileWidth(layer, img);
    return [width, (width * layer.height) / layer.width] as const;
  }, [layer]);
  const texture = useImage(layer.name, sizeOf);
  return <Picture layer={layer} z={layer.z} texture={texture} whereabouts={() => ({ box, angle: 0 })} time={time} />;
}

type BodyProps = Omit<PictureProps, 'layer' | 'texture' | 'face' | 'light'> & { creature: Creature; box: Box };

/** A creature at the exact size it has on the screen, whether it is a file or drawn in code. */
function Body({ creature, ...rest }: BodyProps) {
  return 'painting' in creature
    ? <Painted creature={creature} light={creature.light} {...rest} />
    : <Drawn creature={creature} {...rest} />;
}

function Painted({ creature, light, box: { width, height }, ...rest }: BodyProps & { light?: number }) {
  const dpr = useThree((state) => state.viewport.dpr);
  const sizeOf = useCallback(() => [width * dpr, height * dpr] as const, [width, height, dpr]);
  const texture = useImage(creature.name, sizeOf);
  return <Picture layer={creature} face={faceOf(creature)} light={light} texture={texture} {...rest} />;
}

function Drawn({ creature, box, ...rest }: BodyProps) {
  const texture = useDrawing(creature.name, box.width, box.height);
  return <Picture layer={creature} face={faceOf(creature)} texture={texture} {...rest} />;
}

function Animal({ box, ...rest }: { creature: Creature; z: number; box: Box; time: Time }) {
  const { route } = rest.creature;
  const page = useThree((state) => state.size.width);
  const whereabouts = (seconds: number) => (
    { box: route ? { ...box, x: crossAt(route, page, box.width, seconds) } : box, angle: 0 }
  );
  return <Body box={box} whereabouts={whereabouts} {...rest} />;
}

/** Follows its line from beyond one side of the page to beyond the other. */
function Follower({ rider, band, river, z, box, time }: {
  rider: Rider; band: Band; river: Box; z: number; box: Box; time: Time;
}) {
  const { start, crossing } = rider.route;
  const whereabouts = (seconds: number) => {
    const gone = (start + 0.1) / 1.2 + seconds / crossing;
    const u = (gone - Math.floor(gone)) * 1.2 - 0.1;
    const turn = turnAt(band, seconds, getDepth().metres);
    const y = (at: number) => river.y + lineAt(band, at, rider.level, turn) * river.height;
    const slope = (y(u + 0.02) - y(u - 0.02)) / (0.04 * river.width);
    return {
      box: { ...box, x: river.x + u * river.width - box.width / 2, y: y(u) - box.height / 2 },
      angle: -Math.atan(slope),
    };
  };
  return <Body creature={rider} z={z} box={box} whereabouts={whereabouts} time={time} />;
}

/** Enough for the smallest bends of a line. */
const COLUMNS = 192;

interface Strip {
  /** The two edges of the strip. */
  sides: readonly [number, number];
  columns?: number;
  /** The same numbers for every point of the strip. */
  values: Record<string, number[]>;
}

/** Long strips of triangles, all in one mesh. The shaders put them in their places. */
function useStrips(make: () => Strip[]) {
  const [geometry] = useState(() => {
    const position: number[] = [];
    const index: number[] = [];
    const extra: Record<string, { size: number; data: number[] }> = {};
    for (const { sides, columns = COLUMNS, values } of make()) {
      const first = position.length / 3;
      for (let i = 0; i <= columns; i++) {
        for (const side of sides) {
          position.push(i / columns, side, 0);
          for (const [name, value] of Object.entries(values)) {
            (extra[name] ??= { size: value.length, data: [] }).data.push(...value);
          }
        }
        const at = first + i * 2;
        if (i < columns) index.push(at, at + 1, at + 2, at + 2, at + 1, at + 3);
      }
    }
    const made = new BufferGeometry();
    made.setAttribute('position', new Float32BufferAttribute(position, 3));
    for (const [name, { size, data }] of Object.entries(extra)) {
      made.setAttribute(name, new Float32BufferAttribute(data, size));
    }
    made.setIndex(index);
    return made;
  });
  useEffect(() => () => geometry.dispose(), [geometry]);
  return geometry;
}

function flowUniforms({ cycles, phase, amp, bunch }: Flow) {
  return {
    cycles: { value: cycles }, phase: { value: phase }, amp: { value: amp }, bunch: { value: bunch },
    turn: { value: 0 }, size: { value: [1, 1] },
  };
}

/** The shades of a band, and the brush lines over them. */
function Stream({ band, z, box, time }: { band: Band; z: number; box: Box; time: Time }) {
  const { fills, ink } = band;
  const shades = useRef<Mesh>(null);
  const lines = useRef<Mesh>(null);
  const shapes = useStrips(() => fills.map(({ at, color, low = color, opacity = 1 }) => ({
    sides: [0, 1],
    values: { level: [at], top: [...rgb(color), opacity], low: [...rgb(low), opacity] },
  })));
  const strokes = useStrips(() => (ink ? inkLevels(ink) : []).map(({ v, strength, paint }) => ({
    sides: [-1, 1],
    values: { level: [v], shade: [strength], paint: [paint] },
  })));
  const line = useLineUniforms(z, faintStrength);
  // One set of numbers for both meshes. The ink keeps its own strengths.
  const uniforms = useMemo(() => ({
    ...flowUniforms(band),
    rough: { value: band.rough },
    color: { value: line ? line.line.value : rgb(ink?.color ?? '#000000') },
    width: { value: line ? 1 : ink?.width ?? 0 },
    // How soft the two sides of a line are, in pixels. SPEC MODE has even lines.
    edge: { value: line ? 0.5 : 0.8 },
    ...line,
  }), [band, ink, line]);

  useFrame(({ size }) => {
    for (const mesh of [shades.current, lines.current]) {
      if (!mesh || !place(mesh, box, size)) continue;
      const { uniforms: live } = mesh.material as ShaderMaterial;
      live.turn.value = turnAt(band, time.current, getDepth().metres);
      live.size.value = [box.width, box.height];
    }
  });

  return (
    <>
      {fills.length > 0 && (
        <mesh ref={shades} geometry={shapes} renderOrder={z} frustumCulled={false}>
          <shaderMaterial
            key={lookOf(line)}
            vertexShader={fillVertex}
            fragmentShader={line ? fillLineFragment : fillFragment}
            uniforms={uniforms}
            side={DoubleSide}
            {...blending}
          />
        </mesh>
      )}
      {ink && (
        <mesh ref={lines} geometry={strokes} renderOrder={z + 0.1} frustumCulled={false}>
          <shaderMaterial
            key={lookOf(line)}
            vertexShader={inkVertex}
            fragmentShader={inkFragment}
            uniforms={uniforms}
            side={DoubleSide}
            {...blending}
          />
        </mesh>
      )}
    </>
  );
}

/** Light through the surface. */
function Sun({ rays, z, box, time }: { rays: Rays; z: number; box: Box; time: Time }) {
  const mesh = useRef<Mesh>(null);
  const fragment = useMemo(() => raysFragment(rays), [rays]);
  const line = useLineUniforms(z, faintStrength);
  const uniforms = useMemo<Record<string, IUniform>>(() => ({
    color: { value: rgb(rays.color) }, source: { value: rays.source }, size: { value: [1, 1] }, time: { value: 0 }, ...line,
  }), [rays, line]);

  useFrame(({ size }) => {
    if (!mesh.current || !place(mesh.current, box, size)) return;
    const { uniforms: live } = mesh.current.material as ShaderMaterial;
    live.time.value = time.current;
    live.size.value = [box.width, box.height];
  });

  return (
    <mesh ref={mesh} renderOrder={z}>
      <planeGeometry />
      <shaderMaterial
        key={lookOf(line)}
        vertexShader={flatVertex}
        fragmentShader={line ? boxLineFragment : fragment}
        uniforms={uniforms}
        {...blending}
      />
    </mesh>
  );
}

/** The bright patches just under the surface. */
function Sparkle({ glints, z, box, time }: { glints: Glints; z: number; box: Box; time: Time }) {
  const mesh = useRef<Mesh>(null);
  const geometry = useStrips(() => placeGlints(glints).map(({ x, y, length, thickness, light }) => ({
    sides: [-1, 1],
    columns: 20,
    values: { patchBox: [x, y, length, thickness], light: [light] },
  })));
  const line = useLineUniforms(z, glintStrength);
  const uniforms = useMemo(() => (
    { ...flowUniforms(glints.flow), color: { value: rgb(glints.color) }, ...line }
  ), [glints, line]);

  useFrame(({ size }) => {
    if (!mesh.current || !place(mesh.current, box, size)) return;
    (mesh.current.material as ShaderMaterial).uniforms.turn.value = turnAt(glints.flow, time.current);
  });

  return (
    <mesh ref={mesh} geometry={geometry} renderOrder={z} frustumCulled={false}>
      <shaderMaterial
        key={lookOf(line)}
        vertexShader={glintVertex}
        fragmentShader={line ? glintLineFragment : glintFragment}
        uniforms={uniforms}
        side={DoubleSide}
        {...blending}
      />
    </mesh>
  );
}

function Water({ index, boxes, time }: { index: number; boxes: Record<string, Box>; time: Time }) {
  const { curtain, riders = [], body, head, rays, glints, far = [], creatures = [] } = scenes[index];
  const z = FIRST_SCENE + index * SCENE_STEP;
  const animals = (list: Creature[], from: number) => list.map((creature, i) => boxes[creature.name] && (
    <Animal key={creature.name} creature={creature} z={from + i / 100} box={boxes[creature.name]} time={time} />
  ));
  return (
    <>
      {curtain && boxes[curtain.name] && <Stream band={curtain} z={z} box={boxes[curtain.name]} time={time} />}
      {curtain && riders.map((rider) => boxes[rider.name] && (
        <Follower key={rider.name} rider={rider} band={curtain} river={boxes[curtain.name]} z={z + 1} box={boxes[rider.name]} time={time} />
      ))}
      {rays && boxes.rays && <Sun rays={rays} z={z + 1.5} box={boxes.rays} time={time} />}
      {animals(far, z + 1.7)}
      {body && boxes[body.name] && <Stream band={body} z={z + 2} box={boxes[body.name]} time={time} />}
      {head && boxes[head.name] && <Stream band={head} z={z + 2.5} box={boxes[head.name]} time={time} />}
      {glints && boxes.glints && <Sparkle glints={glints} z={z + 3} box={boxes.glints} time={time} />}
      {animals(creatures, z + 4)}
    </>
  );
}

const allAnimals = scenes.flatMap(animalsOf);

function measure() {
  const found: Record<string, Box> = {};
  for (const el of document.querySelectorAll<HTMLElement>('[data-layer]')) {
    const { left, top, width, height } = el.getBoundingClientRect();
    // The inline value: SPEC MODE overrides the computed one.
    found[el.dataset.layer!] = { x: left, y: top + window.scrollY, width, height, opacity: Number(el.style.opacity || 1) };
  }
  return found;
}

function Layers({ onLive, onFail }: Omit<SceneProps, 'spec'>) {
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

  // New shaders compile on a switch, and one slow moment must not end the canvas for the visit.
  const lines = useContext(SpecContext);
  useEffect(() => {
    sample.current = { time: -WARM_UP, frames: 0 };
  }, [lines]);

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

  // Swaps the sprites for the canvas once every picture on the page has been drawn.
  useFrame(({ scene }) => {
    if (live.current) return;
    const drawn = new Set(scene.children.map(({ name }) => name));
    const waiting = sprites.some(({ name }) => {
      const img = findLayer(name) as HTMLImageElement | null;
      return img && !(img.complete && img.naturalWidth === 0) && !drawn.has(name);
    });
    // Paintings load when the reader comes near, so the canvas does not wait for the rest.
    const drawing = allAnimals.some((creature) => {
      if (drawn.has(creature.name) || !(boxes[creature.name]?.width > 0)) return false;
      if (!('painting' in creature)) return true;
      // A far copy of a loaded file has a width too, but it is not complete until the reader comes near.
      const img = findLayer(creature.name) as HTMLImageElement;
      return img.complete && img.naturalWidth > 0;
    });
    if (waiting || drawing) return;
    live.current = true;
    requestAnimationFrame(() => onLive(true));
  });

  return (
    <>
      {waves.map((layer) => boxes[layer.name] && (
        <Stream key={layer.name} band={layer} z={layer.z} box={boxes[layer.name]} time={time} />
      ))}
      {scenes.map(({ id }, index) => <Water key={id} index={index} boxes={boxes} time={time} />)}
      {sprites.map((layer) => boxes[layer.name] && (
        <Sprite key={layer.name} layer={layer} box={boxes[layer.name]} time={time} />
      ))}
    </>
  );
}

export default function Scene({ spec, onLive, onFail }: SceneProps) {
  const host = useRef<HTMLDivElement>(null);
  const [root, setRoot] = useState<ReturnType<typeof createRoot> | null>(null);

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
        // The shapes have soft edges of their own.
        gl: { antialias: false },
        dpr: Math.min(window.devicePixelRatio || 1, MAX_DPR),
        camera: { position: [0, 0, 100], near: 1, far: 200, zoom: 1 },
        size: { width: document.documentElement.clientWidth, height: window.innerHeight, top: 0, left: 0 },
      })
      .then(() => {
        if (!gone) setRoot(root);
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

  // A switch of SPEC MODE renders again into the same root, on the same canvas.
  useEffect(() => {
    root?.render(
      <SpecContext.Provider value={spec ? readLines() : null}>
        <Layers onLive={onLive} onFail={onFail} />
      </SpecContext.Provider>,
    );
  }, [root, spec, onLive, onFail]);

  return <div ref={host} className="scene" aria-hidden="true" />;
}
