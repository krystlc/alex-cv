import { Html } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { CurrentElement, type CurrentElementProps } from './CurrentElement';

const currents: Array<CurrentElementProps & { name: string }> = [
  {
    name: 'far current',
    color: '#83b99f',
    top: 0.48,
    depth: 0.62,
    amplitude: 0.032,
    frequency: 1.45,
    phase: 0.25,
    speed: 0.42,
    waveExponent: 1.2,
    rotation: -0.012,
    z: 0,
  },
  {
    name: 'middle current',
    color: '#4c9b94',
    top: 0.42,
    depth: 0.65,
    amplitude: 0.045,
    frequency: 1.8,
    phase: 1.8,
    speed: 0.52,
    waveExponent: 1.65,
    rotation: 0.008,
    z: 0.01,
  },
  {
    name: 'near current',
    color: '#2f7180',
    top: 0.36,
    depth: 0.7,
    amplitude: 0.055,
    frequency: 1.3,
    phase: 3.1,
    speed: 0.65,
    waveExponent: 0.78,
    rotation: -0.006,
    z: 0.02,
  },
  {
    name: 'front current',
    color: '#24556b',
    top: 0.3,
    depth: 0.76,
    amplitude: 0.04,
    frequency: 2.05,
    phase: 4.4,
    speed: 0.78,
    waveExponent: 1.35,
    rotation: 0.014,
    z: 0.03,
  },
];

export function Stage() {
  const { viewport } = useThree();

  return (
    <group>
      {currents.map(({ name, ...current }) => (
        <CurrentElement key={name} {...current} />
      ))}
      <Html
        center
        position={[0, viewport.height * 0.12, 0.2]}
        style={{ pointerEvents: 'none' }}
        wrapperClass="stage-title-wrapper"
      >
        <div className="stage-title">Begin</div>
      </Html>
    </group>
  );
}
