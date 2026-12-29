import type { CSSProperties } from 'react';
import { crestDrop, frontWave, sprites, waves, type SpriteLayer, type WaveLayer } from './layers';

/*
 * The backdrop as plain HTML. It is in the prerendered page, so it needs no
 * JavaScript; the R3F scene measures these elements and draws in their place.
 */

function Sprite({ name, width, height, small, sizes, hero, motion, period, reach, turn, root }: SpriteLayer) {
  return (
    <img
      className={motion ? `sprite sprite--${motion}` : 'sprite'}
      data-layer={name}
      src={`./assets/${name}-sm.webp`}
      srcSet={`./assets/${name}-sm.webp ${small}w, ./assets/${name}.webp ${width}w`}
      sizes={sizes}
      width={width}
      height={height}
      alt=""
      decoding="async"
      fetchPriority="low"
      loading={hero ? undefined : 'lazy'}
      style={{
        '--period': `${period.toFixed(2)}s`,
        '--reach': `${reach * 100}%`,
        '--turn': `${turn}deg`,
        transformOrigin: `${root[0] * 100}% ${root[1] * 100}%`,
      } as CSSProperties}
    />
  );
}

const STEPS = 72;

function Wave({ layer, front }: { layer: WaveLayer; front?: boolean }) {
  const { name, color, top, period } = layer;
  // The drawing is 1000 units wide and as many high as the wave is deep.
  const crest = Array.from({ length: STEPS + 1 }, (_, i) => {
    const u = i / STEPS;
    return `${(u * 1000).toFixed(1)} ${((crestDrop(layer, u) / (1 - top)) * 1000).toFixed(1)}`;
  }).join(' L');
  return (
    <svg
      className={front ? 'wave wave--front' : 'wave'}
      data-layer={front ? undefined : name}
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      style={{ top: `${top * 100}%`, height: `${(1 - top) * 100}%`, '--period': `${period}s` } as CSSProperties}
    >
      <path fill={color} d={`M${crest} V1000 H0Z`} />
      <path className="wave__line" d={`M${crest}`} />
      <path className="wave__line wave__line--lower" d={`M${crest}`} />
    </svg>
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
          <Wave layer={waves[0]} />
          {named('cliff')}
          <Wave layer={waves[1]} />
          {named('tugboat')}
          <Wave layer={waves[2]} />
          <Wave layer={waves[3]} />
        </div>
      </div>
      <div className="waterline" aria-hidden="true">
        <Wave layer={frontWave} front />
      </div>
    </>
  );
}

/** Goes behind the sections between the hero and the footer. */
export function Sea() {
  return (
    <div className="sea" aria-hidden="true">
      <div className="rays" data-layer="rays" />
      {named('jellyfish')}
    </div>
  );
}

/** Goes inside the footer. */
export function Floor() {
  return <div className="floor" aria-hidden="true">{named('kelp')}</div>;
}
