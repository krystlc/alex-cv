import { useContext, type CSSProperties, type ComponentProps } from 'react';
import { CreatureDrawing } from './creatures';
import { paintings, sprites, type Moving, type Painting, type SpriteLayer } from './layers';
import { SpecMode } from './mode';
import {
  faceOf, frontWave, rayAt, sceneOf, waves, type Band, type Creature, type Look, type Rays as Light, type Rider, type Route,
} from './scenes';
import { LOADS, UNITS, brushPath, lineAt, linePath, load, unitsDown } from './streams';

/*
 * The backdrop as plain HTML. It is in the prerendered page, so it needs no
 * JavaScript; the R3F scene measures these elements and draws in their place.
 */

const motionStyle = ({ period, reach, turn, root }: Moving) => ({
  '--period': `${period.toFixed(2)}s`,
  '--reach': `${reach * 100}%`,
  '--turn': `${turn}deg`,
  transformOrigin: `${root[0] * 100}% ${root[1] * 100}%`,
}) as CSSProperties;

const spriteClass = (motion?: string) => (motion ? `sprite sprite--${motion}` : 'sprite');

type FileProps = Pick<Painting, 'width' | 'height' | 'small' | 'sizes'> & { file: string } & ComponentProps<'img'>;

/** A picture that has a large and a small file. */
function Picture({ file, small, ...rest }: FileProps) {
  return (
    <img
      src={`./assets/${file}-sm.webp`}
      srcSet={`./assets/${file}-sm.webp ${small}w, ./assets/${file}.webp ${rest.width}w`}
      alt=""
      decoding="async"
      fetchPriority="low"
      {...rest}
    />
  );
}

function Sprite(layer: SpriteLayer) {
  const { name, width, height, small, sizes, motion } = layer;
  return (
    <Picture
      file={name}
      {...{ width, height, small, sizes }}
      className={spriteClass(motion)}
      data-layer={name}
      style={motionStyle(layer)}
    />
  );
}

/** The paint along a line, from left to right, at even steps. */
const PAINT_STOPS = 16;

/** Shades and brush lines. It fills its box, whatever the shape of that. */
function BandDrawing({ band, className, style, front }: {
  band: Band;
  className: string;
  style?: CSSProperties;
  front?: boolean;
}) {
  const { name, fills, ink } = band;
  const spec = useContext(SpecMode);
  const down = unitsDown(band);
  return (
    <svg
      className={className}
      data-layer={front ? undefined : name}
      viewBox={`0 0 ${UNITS} ${down}`}
      preserveAspectRatio="none"
      style={style}
    >
      <defs>
        {fills.map(({ color, low }, i) => low && (
          <linearGradient key={i} id={`${name}-${i}`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor={color} />
            <stop offset="1" stopColor={low} />
          </linearGradient>
        ))}
        {ink && Array.from({ length: LOADS }, (_, k) => (
          <linearGradient key={k} id={`${name}-load-${k}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={UNITS} y2="0">
            {Array.from({ length: PAINT_STOPS + 1 }, (_, j) => (
              <stop key={j} offset={j / PAINT_STOPS} stopColor={ink.color} stopOpacity={alpha(load(j / PAINT_STOPS, k))} />
            ))}
          </linearGradient>
        ))}
      </defs>
      {fills.map(({ at, color, low, opacity }, i) => (
        <path
          key={i}
          fill={low ? `url(#${name}-${i})` : color}
          fillOpacity={opacity}
          // One under another ends a little higher, or its color shows as a thin line at the bottom.
          d={`${linePath(band, at)}V${low && !spec && i < fills.length - 1 ? down - 8 : down}H0Z`}
        />
      ))}
      {ink && (
        <g className="ink">
          {ink.lines.map(({ strength, ...stroke }, i) => {
            const color = `url(#${name}-load-${i % LOADS})`;
            return spec
              ? <path key={i} fill="none" stroke={color} strokeOpacity={alpha(strength)} d={linePath(band, stroke.v, stroke.span)} />
              : <path key={i} fill={color} fillOpacity={alpha(strength)} d={brushPath(band, stroke, ink.width)} />;
          })}
        </g>
      )}
    </svg>
  );
}

function Wave({ wave, front }: { wave: (typeof waves)[number] | typeof frontWave; front?: boolean }) {
  const { top, period } = wave;
  return (
    <BandDrawing
      band={wave}
      front={front}
      className={front ? 'wave wave--front' : 'wave'}
      style={{ top: `${top * 100}%`, height: `${(1 - top) * 100}%`, '--period': `${period}s` } as CSSProperties}
    />
  );
}

const named = (prefix: string) => sprites
  .filter(({ name }) => name.startsWith(prefix))
  .map((layer) => <Sprite key={layer.name} {...layer} />);

/** Goes inside the hero, whose lower edge is the waterline. */
export function Sky() {
  return (
    <>
      <div className="sky" aria-hidden="true">
        {named('cloud')}
        <div className="waves">
          <Wave wave={waves[0]} />
          {named('cliff')}
          <Wave wave={waves[1]} />
          {named('tugboat')}
          <Wave wave={waves[2]} />
          <Wave wave={waves[3]} />
        </div>
      </div>
      <div className="waterline" aria-hidden="true">
        <Wave wave={frontWave} front />
      </div>
    </>
  );
}

interface BodyProps {
  look: Look;
  id: string;
  className: string;
  style: CSSProperties;
  'data-layer'?: string;
}

/** The creature itself, painted or drawn. */
function Body({ look, id, style, ...rest }: BodyProps) {
  if (!('painting' in look)) return <CreatureDrawing kind={look.kind} colors={look.colors} id={id} style={style} {...rest} />;
  const { painting, light = 1, opacity } = look;
  const { width, height, small, sizes } = paintings[painting];
  // All of them are below the first screen.
  return (
    <Picture
      file={painting}
      {...{ width, height, small, sizes }}
      loading="lazy"
      style={{ ...style, opacity, filter: light < 1 ? `brightness(${light})` : undefined }}
      {...rest}
    />
  );
}

const mirrored = (face: number) => (face < 0 ? { scale: '-1 1' } : undefined);

/** `--share` is its place at rest from the left, `--at` the part of its way that is done there. */
const routeStyle = ({ start, crossing, heading }: Route) => ({
  '--share': heading > 0 ? start : 1 - start,
  '--at': start,
  '--crossing': `${crossing}s`,
  '--heading': heading,
}) as CSSProperties;

function Animal({ creature, style }: { creature: Creature; style?: CSSProperties }) {
  const { name, motion, route } = creature;
  return (
    <Body
      look={creature}
      id={name}
      className={`${spriteClass(motion)} creature${route ? ' creature--cross' : ''}`}
      data-layer={name}
      style={{ ...motionStyle(creature), ...(route && routeStyle(route)), ...mirrored(faceOf(creature)), ...style }}
    />
  );
}

/** At rest, a rider is somewhere along its line. The stylesheet knows how wide the lines are. */
function riderPlace(band: Band, { level, route: { start } }: Rider) {
  return { '--at': alpha((start + 0.1) / 1.2), top: `${lineAt(band, start, level) * 100}%` } as CSSProperties;
}

const alpha = (light: number) => Math.round(light * 100) / 100;

/** Degrees from one stop of the cone to the next. */
const RAY_STEP = 2;

const channels = (color: string) => [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16)).join(' ');

/** The fan of light, as a cone around the point it comes from. */
function RayDrawing({ rays }: { rays: Light }) {
  // A cone turns clockwise from straight up, so straight down is 180 degrees.
  const { color, source, beams, fade } = rays;
  const first = Math.min(...beams.map(({ angle, spread }) => angle - spread));
  const last = Math.max(...beams.map(({ angle, spread }) => angle + spread));
  const stops = Array.from({ length: Math.ceil((last - first) / RAY_STEP) + 1 }, (_, i) => {
    const angle = last - i * RAY_STEP;
    return `rgb(${channels(color)}/${alpha(rayAt(rays, angle))}) ${180 - angle}deg`;
  });
  const mask = fade.map(([at, light]) => `rgb(0 0 0 / ${light}) ${at * 100}%`).join(', ');
  return (
    <div
      className="rays"
      data-layer="rays"
      style={{
        background: `conic-gradient(at ${source[0] * 100}% ${source[1] * 100}%, ${stops.join(', ')})`,
        maskImage: `linear-gradient(${mask})`,
      }}
    />
  );
}

/** Goes inside a section: its water, and what lives in it. */
export function Water({ scene }: { scene: string }) {
  const { curtain, riders = [], body, head, rays, far = [], creatures = [] } = sceneOf(scene);
  return (
    <div className="water" aria-hidden="true">
      {curtain && (
        <div className="curtain">
          <BandDrawing band={curtain} className="band" />
          {riders.map((rider) => <Animal key={rider.name} creature={rider} style={riderPlace(curtain, rider)} />)}
        </div>
      )}
      {rays && <RayDrawing rays={rays} />}
      {far.map((creature) => <Animal key={creature.name} creature={creature} />)}
      {body && <BandDrawing band={body} className="band" />}
      {head && <BandDrawing band={head} className="band head" />}
      {creatures.map((creature) => <Animal key={creature.name} creature={creature} />)}
    </div>
  );
}

/**
 * Swims over the title of its section now and then. This one is above the text,
 * so it is HTML in every mode, and it is not there at all when nothing moves.
 */
export function Passer({ scene }: { scene: string }) {
  const { passer } = sceneOf(scene);
  if (!passer) return null;
  const { mirror, tilt, ...look } = passer;
  return (
    <div className={`passer passer--${scene}`} aria-hidden="true">
      <Body
        look={look}
        id={`passer-${scene}`}
        className="passer__body"
        style={{ ...mirrored(mirror ? -1 : 1), ...(tilt && { rotate: `${tilt}deg` }) }}
      />
    </div>
  );
}
