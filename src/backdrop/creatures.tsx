import type { ReactNode, SVGProps } from 'react';
import type { Kind } from './scenes';

/*
 * The creatures, drawn as SVG: an ink outline over soft colour. All of them are
 * drawn here in code, so they stay sharp at any size. Presentation attributes
 * only: the canvas copies each drawing on its own, without the stylesheet.
 */

type Colors = readonly [body: string, light: string, dark: string, ink: string];
type Drawing = (props: { id: string; colors: Colors }) => ReactNode;
type Point = readonly [number, number];

const n = (value: number) => Math.round(value * 10) / 10;

/** A limb: thick at its root, thin at its tip, along a curve through the points. */
function limb(points: readonly Point[], from: number, to: number) {
  const at = (t: number): Point => {
    // Catmull-Rom through the points.
    const span = Math.min(Math.floor(t * (points.length - 1)), points.length - 2);
    const f = t * (points.length - 1) - span;
    const [a, b, c, d] = [-1, 0, 1, 2].map((k) => points[Math.min(Math.max(span + k, 0), points.length - 1)]);
    const mix = (k: 0 | 1) => 0.5 * (2 * b[k] + (c[k] - a[k]) * f
      + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3);
    return [mix(0), mix(1)];
  };
  const STEPS = 9;
  const sides: [Point[], Point[]] = [[], []];
  for (let i = 0; i <= STEPS; i++) {
    const t = i / STEPS;
    const [x, y] = at(t);
    const [x1, y1] = at(Math.min(t + 0.02, 1));
    const [x0, y0] = at(Math.max(t - 0.02, 0));
    const long = Math.hypot(x1 - x0, y1 - y0) || 1;
    const half = (from + (to - from) * t ** 0.8) / 2;
    const dx = (-(y1 - y0) / long) * half;
    const dy = ((x1 - x0) / long) * half;
    sides[0].push([x + dx, y + dy]);
    sides[1].unshift([x - dx, y - dy]);
  }
  /** Smooth through the points: each is a control point, and the curve meets the middles. */
  const smooth = (side: Point[]) => side.slice(1, -1).map(([x, y], i) => {
    const [nx, ny] = side[i + 2];
    const last = i === side.length - 3;
    return `Q${n(x)} ${n(y)} ${n(last ? nx : (x + nx) / 2)} ${n(last ? ny : (y + ny) / 2)}`;
  }).join('');
  const [[start], [turn]] = sides;
  return `M${n(start[0])} ${n(start[1])}${smooth(sides[0])}L${n(turn[0])} ${n(turn[1])}${smooth(sides[1])}Z`;
}

function Shade({ id, colors: [body, light], along = 'y' }: { id: string; colors: Colors; along?: 'x' | 'y' }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2={along === 'x' ? 1 : 0} y2={along === 'y' ? 1 : 0}>
        <stop offset="0.25" stopColor={body} />
        <stop offset="1" stopColor={light} />
      </linearGradient>
    </defs>
  );
}

function Eye({ x, y, r, ink }: { x: number; y: number; r: number; ink: string }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill="#fffaf0" strokeWidth={r * 0.28} />
      <circle cx={x + r * 0.18} cy={y + r * 0.08} r={r * 0.56} fill={ink} stroke="none" />
      <circle cx={x + r * 0.38} cy={y - r * 0.18} r={r * 0.2} fill="#fffaf0" stroke="none" />
    </>
  );
}

const Fish: Drawing = ({ id, colors }) => {
  const [, light, dark, ink] = colors;
  return (
    <>
      <Shade id={id} colors={colors} />
      <path fill={dark} d="M66 30C74 12 98 3 124 8C130 10 128 16 134 24ZM86 86C82 96 74 104 64 107C62 98 64 90 70 82ZM118 90C118 98 112 105 104 108C100 102 100 96 102 90Z" />
      <path fill={dark} d="M44 56C34 42 20 28 5 23C12 36 14 46 12 56C14 68 10 80 3 91C20 87 34 72 44 60Z" />
      <path fill={`url(#${id})`} d="M194 58C180 32 146 19 110 21C78 23 54 38 38 56C54 78 82 93 114 92C148 91 180 82 194 58Z" />
      <path fill="none" stroke={light} strokeWidth="6" strokeOpacity="0.75" d="M116 27C106 44 106 68 116 86M92 31C82 46 82 66 91 81M69 41C63 51 63 60 68 69" />
      <path fill="none" strokeWidth="2" d="M146 32C134 46 134 68 147 82M16 38L34 52M13 57H33M14 77L34 62M88 17L92 27M108 10L111 21" />
      <path fill={dark} d="M126 60C114 60 100 68 96 80C110 84 124 76 130 66Z" />
      <path fill="none" strokeWidth="2.4" d="M192 60C186 65 180 66 174 64" />
      <Eye x={164} y={49} r={8.5} ink={ink} />
    </>
  );
};

const Dart: Drawing = ({ id, colors }) => {
  const [, light, dark, ink] = colors;
  return (
    <>
      <Shade id={id} colors={colors} />
      <path fill={dark} d="M42 32C30 24 18 10 5 5C9 18 14 26 14 33C14 41 9 49 4 60C19 55 30 44 42 36ZM96 17C104 7 120 4 132 7C130 12 130 15 134 19ZM104 48C102 55 96 60 88 61C88 55 90 51 93 47Z" />
      <path fill={`url(#${id})`} d="M214 32C196 17 160 11 126 14C92 17 62 26 38 34C64 44 96 51 128 51C162 51 196 46 214 32Z" />
      <path fill="none" stroke={light} strokeWidth="4" strokeOpacity="0.8" d="M58 34C92 27 128 25 168 28" />
      <path fill="none" strokeWidth="2" d="M178 19C170 28 170 38 179 46M15 17L32 30M15 47L32 37" />
      <path fill={dark} d="M160 35C150 34 140 39 136 46C146 49 156 45 163 39Z" />
      <Eye x={192} y={28} r={6} ink={ink} />
    </>
  );
};

const ARMS: Point[][] = [
  [[50, 212], [30, 232], [20, 262], [34, 286], [24, 304]],
  [[60, 218], [50, 246], [44, 274], [56, 298], [50, 318]],
  [[74, 220], [70, 252], [78, 282], [70, 312]],
  [[88, 220], [92, 250], [86, 284], [96, 310]],
  [[100, 218], [112, 244], [116, 272], [106, 296], [114, 316]],
  [[110, 212], [130, 230], [142, 258], [130, 282], [142, 300]],
];

const Squid: Drawing = ({ id, colors }) => {
  const [body, , dark, ink] = colors;
  return (
    <>
      <Shade id={id} colors={colors} />
      {/* The two long arms, with a leaf at each end. */}
      <path fill={dark} d={limb([[66, 214], [38, 250], [14, 268], [16, 306], [8, 340]], 8, 5)} />
      <path fill={dark} d={limb([[94, 214], [124, 248], [146, 276], [138, 312], [150, 342]], 8, 5)} />
      <path fill={body} d="M9 332C-1 346 -1 362 7 374C17 364 19 346 12 333ZM149 334C139 348 140 364 149 376C159 364 159 348 153 335Z" />
      {ARMS.map((points, i) => <path key={i} fill={i % 2 ? body : dark} d={limb(points, 15, 4)} />)}
      <path fill={dark} d="M78 10C48 28 18 58 8 92C28 104 52 98 68 82ZM82 10C112 28 142 58 152 92C132 104 108 98 92 82Z" />
      <path fill="none" strokeWidth="1.8" d="M24 88C36 74 50 58 62 44M136 88C124 74 110 58 98 44" />
      <path fill={`url(#${id})`} d="M50 172C42 188 44 208 56 220C70 228 90 228 104 220C116 208 118 188 110 172Z" />
      <path fill={`url(#${id})`} d="M80 6C56 36 40 78 40 126C40 154 46 172 58 182C72 189 88 189 102 182C114 172 120 154 120 126C120 78 104 36 80 6Z" />
      <path fill={dark} fillOpacity="0.5" stroke="none" d="M80 26a5 7 0 1 0 .1 0ZM66 62a5 6 0 1 0 .1 0ZM92 74a6 7 0 1 0 .1 0ZM60 104a5 6 0 1 0 .1 0ZM84 112a4 5 0 1 0 .1 0ZM102 122a5 6 0 1 0 .1 0ZM70 142a5 5 0 1 0 .1 0Z" />
      <path fill="none" strokeWidth="1.8" d="M50 126C51 142 54 154 60 164" stroke="#fffaf0" strokeOpacity="0.7" />
      <Eye x={60} y={200} r={10} ink={ink} />
      <Eye x={99} y={200} r={10} ink={ink} />
    </>
  );
};

/** On its side, with the fins to the right. */
const SquidLying: Drawing = (props) => <g transform="matrix(0 1 -1 0 384 0)">{Squid(props)}</g>;

const PETALS = 11;

const Flower: Drawing = ({ id, colors }) => {
  const [body, light, dark, ink] = colors;
  const petals = Array.from({ length: PETALS }, (_, i) => {
    const share = i / (PETALS - 1);
    const angle = (-100 + 200 * share) * (Math.PI / 180);
    const long = 78 - 12 * Math.abs(share - 0.5) + (i % 2 ? 0 : 9);
    // From the cup outward, curling down at the tips.
    const reach = (r: number, droop: number): Point => [90 + Math.sin(angle) * r, 112 - Math.cos(angle) * r + droop];
    return { order: Math.abs(share - 0.5), path: limb([reach(6, 0), reach(long * 0.55, -5), reach(long, 6)], 9, 13), tip: reach(long + 3, 7) };
  }).sort((a, b) => b.order - a.order);
  return (
    <>
      <Shade id={id} colors={[light, body, dark, ink]} />
      <path fill={ink} stroke="none" d={limb([[90, 118], [98, 170], [82, 230], [88, 300]], 5, 9)} />
      <path fill={body} fillOpacity="0.28" stroke="none" d="M6 122C4 56 44 22 90 22C136 22 176 56 174 122C146 134 112 128 90 122C68 128 34 134 6 122Z" />
      {petals.map(({ path }, i) => <path key={i} fill={`url(#${id})`} strokeWidth="2.2" d={path} />)}
      {petals.map(({ tip: [x, y] }, i) => <circle key={i} cx={n(x)} cy={n(y)} r="4.2" fill={dark} strokeWidth="1.8" />)}
      <path fill={dark} d="M72 106C74 124 82 134 90 136C98 134 106 124 108 106C98 100 82 100 72 106Z" />
    </>
  );
};

const Bubbles: Drawing = ({ colors: [ring, shine] }) => (
  <g stroke={ring} strokeWidth="2.4" fill={ring} fillOpacity="0.14">
    <circle cx="34" cy="96" r="14" />
    <circle cx="58" cy="58" r="9" />
    <circle cx="36" cy="26" r="6" />
    <path fill="none" stroke={shine} d="M26 92C27 87 30 85 34 84M53 56C54 54 56 52 58 52" />
  </g>
);

/** Width and height of each drawing. */
const kinds: Record<Kind, { draw: Drawing; width: number; height: number }> = {
  fish: { draw: Fish, width: 200, height: 112 },
  dart: { draw: Dart, width: 220, height: 66 },
  squid: { draw: Squid, width: 160, height: 384 },
  'squid-lying': { draw: SquidLying, width: 384, height: 160 },
  flower: { draw: Flower, width: 180, height: 300 },
  bubbles: { draw: Bubbles, width: 76, height: 116 },
};

interface CreatureProps extends SVGProps<SVGSVGElement> {
  kind: Kind;
  /** For the shading; no two on the page may share it. */
  id: string;
  colors: Colors;
}

export function CreatureDrawing({ kind, id, colors, ...rest }: CreatureProps) {
  const { draw: Draw, width, height } = kinds[kind];
  return (
    <svg viewBox={`0 0 ${width} ${height}`} {...rest}>
      <g stroke={colors[3]} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <Draw id={`${id}-shade`} colors={colors} />
      </g>
    </svg>
  );
}
