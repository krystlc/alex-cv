import type { ReactNode, SVGProps } from 'react';
import type { Kind } from './scenes';

/*
 * What has no painting, drawn as SVG: an ink outline over soft colour. They stay sharp at any size. Presentation attributes only: the canvas
 * copies each drawing on its own, without the stylesheet.
 */

type Colors = readonly [body: string, light: string, dark: string, ink: string];
type Drawing = (props: { id: string; colors: Colors }) => ReactNode;
function Shade({ id, colors: [body, light] }: { id: string; colors: Colors }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.25" stopColor={body} />
        <stop offset="1" stopColor={light} />
      </linearGradient>
    </defs>
  );
}

const Bubbles: Drawing = ({ colors: [ring, shine] }) => (
  <g stroke={ring} strokeWidth="2.4" fill={ring} fillOpacity="0.14">
    <circle cx="34" cy="96" r="14" />
    <circle cx="58" cy="58" r="9" />
    <circle cx="36" cy="26" r="6" />
    <path fill="none" stroke={shine} d="M26 92C27 87 30 85 34 84M53 56C54 54 56 52 58 52" />
  </g>
);

/** The light that a jellyfish gives. The painting of it goes on top. */
const Glow: Drawing = ({ id, colors: [body, light] }) => (
  <>
    <defs>
      <radialGradient id={id}>
        <stop stopColor={light} stopOpacity="0.5" />
        <stop offset="0.5" stopColor={body} stopOpacity="0.16" />
        <stop offset="1" stopColor={body} stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="100" cy="100" r="100" fill={`url(#${id})`} stroke="none" />
  </>
);

const n = (value: number) => Math.round(value * 10) / 10;

const Star: Drawing = ({ id, colors }) => {
  const [, light] = colors;
  const at = (i: number, r: number) => {
    const angle = (i * Math.PI) / 5 + 0.2;
    return `${n(60 + Math.sin(angle) * r)} ${n(60 - Math.cos(angle) * r)}`;
  };
  // Rounded arms: the curve swings out to each tip and back in between.
  const arms = [0, 2, 4, 6, 8].map((i) => `Q${at(i - 0.35, 50)} ${at(i, 54)}Q${at(i + 0.35, 50)} ${at(i + 1, 23)}`).join('');
  return (
    <>
      <Shade id={id} colors={colors} />
      <path fill={`url(#${id})`} d={`M${at(-1, 23)}${arms}Z`} />
      <path fill="none" stroke={light} strokeWidth="5" strokeDasharray="0 9" d={[0, 2, 4, 6, 8].map((i) => `M${at(i, 8)}L${at(i, 44)}`).join('')} />
    </>
  );
};

/** Width and height of each drawing. */
const kinds: Record<Kind, { draw: Drawing; width: number; height: number }> = {
  glow: { draw: Glow, width: 200, height: 200 },
  star: { draw: Star, width: 120, height: 120 },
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
