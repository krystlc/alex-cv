import { Html } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { CurrentElement, type CurrentElementProps } from './CurrentElement';

const currents: Array<CurrentElementProps & { name: string }> = [
  {
    name: 'base current',
    color: '#183d50',
    top: 1,
    depth: 0.84,
    amplitude: 0.035,
    edgeAmplitude: 0,
    frequency: 1.55,
    phase: 0.9,
    speed: 0.46,
    waveExponent: 1.05,
    lineCount: 27,
    lineWidth: 0.032,
    lineStrength: 0.578,
    lineAmplitude: 0.052,
    lineWobble: 0.52,
    outlineWidth: 0,
    rotation: 0,
    z: -3,
  },
  {
    name: 'far current',
    color: '#83b99f',
    top: 0.88,
    depth: 0.62,
    amplitude: 0.032,
    frequency: 1.45,
    phase: 0.25,
    speed: 0.42,
    waveExponent: 1.2,
    lineCount: 27,
    lineWidth: 0.032,
    lineStrength: 0.578,
    lineAmplitude: 0.052,
    lineWobble: 0.52,
    rotation: -0.012,
    z: 0,
  },
  {
    name: 'middle current',
    color: '#4c9b94',
    top: 0.62,
    depth: 0.65,
    amplitude: 0.045,
    frequency: 1.8,
    phase: 1.8,
    speed: 0.52,
    waveExponent: 1.65,
    lineCount: 27,
    lineWidth: 0.032,
    lineStrength: 0.578,
    lineAmplitude: 0.052,
    lineWobble: 0.52,
    rotation: 0.008,
    z: 0.01,
  },
  {
    name: 'near current',
    color: '#2f7180',
    top: 0.46,
    depth: 0.7,
    amplitude: 0.055,
    frequency: 1.3,
    phase: 3.1,
    speed: 0.365,
    waveExponent: 0.78,
    lineCount: 27,
    lineWidth: 0.032,
    lineStrength: 0.578,
    lineAmplitude: 0.052,
    lineWobble: 0.52,
    rotation: -0.02,
    z: 0.02,
  },
  {
    name: 'front current',
    color: '#24556b',
    top: 0.25,
    depth: 0.76,
    amplitude: 0.04,
    frequency: 2.05,
    phase: 4.4,
    speed: 0.78,
    waveExponent: 1.35,
    lineCount: 27,
    lineWidth: 0.032,
    lineStrength: 0.578,
    lineAmplitude: 0.052,
    lineWobble: 0.52,
    rotation: 0.14,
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
