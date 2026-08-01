import { Html } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import {
  CurrentElement,
  type CurrentElementProps,
  type CurrentInteraction,
} from './CurrentElement';

const currents: Array<CurrentElementProps & { name: string }> = [
  {
    name: 'base current',
    color: '#70ac8b',
    top: 1,
    depth: 0.84,
    amplitude: 0.035,
    edgeAmplitude: 0,
    frequency: 1.55,
    phase: 0.9,
    speed: 0.16,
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
    color: '#a6d0ad',
    top: 0.8,
    depth: 0.62,
    amplitude: 0.032,
    frequency: 1.45,
    phase: 0.25,
    speed: 0.22,
    waveExponent: 1.2,
    lineCount: 37,
    lineWidth: 0.032,
    lineStrength: 0.578,
    lineWobble: 0.52,
    rotation: -0.012,
    z: 0,
  },
  {
    name: 'middle current',
    color: '#7eb57b',
    top: 0.62,
    depth: 0.65,
    amplitude: 0.045,
    frequency: 1.8,
    phase: 1.8,
    speed: 0.32,
    waveExponent: 1.65,
    lineCount: 27,
    lineWidth: 0.032,
    lineStrength: 0.578,
    lineWobble: 0.52,
    rotation: 0.28,
    z: 0.01,
  },
  {
    name: 'near current',
    color: '#61ab9a',
    top: 0.46,
    depth: 0.7,
    amplitude: 0.055,
    frequency: 1.3,
    phase: 4.1,
    speed: 0.465,
    waveExponent: 1.78,
    lineCount: 27,
    lineWidth: 0.032,
    lineStrength: 0.578,
    lineWobble: 0.52,
    rotation: -0.02,
    z: 0.02,
  },
  {
    name: 'front current',
    color: '#628a92',
    top: 0.25,
    depth: 0.76,
    amplitude: 0.04,
    frequency: 2.05,
    phase: 4.4,
    speed: 0.58,
    waveExponent: 1.35,
    lineCount: 27,
    lineWidth: 0.032,
    lineStrength: 0.578,
    lineWobble: 0.52,
    rotation: 0.14,
    z: 0.03,
  },
];

const POINTER_FOLLOW_RESPONSE = 6;
const RIPPLE_ATTACK_RESPONSE = 3.4;
const RIPPLE_RELEASE_RESPONSE = 0.8;

export function Stage() {
  const { viewport } = useThree();
  const interaction = useRef<CurrentInteraction>({
    pointerX: 0.5,
    pointerY: 0,
    energy: 0,
    phase: 0,
    radius: 0.18,
    verticalRadius: viewport.height * 0.22,
  });
  const previousPointer = useRef(new THREE.Vector2());
  const previousVelocity = useRef(new THREE.Vector2());

  useFrame(({ pointer }, delta) => {
    const safeDelta = Math.max(delta, 1 / 120);
    const pointerDelta = new THREE.Vector2(
      pointer.x - previousPointer.current.x,
      pointer.y - previousPointer.current.y,
    );
    const velocity = pointerDelta.multiplyScalar(1 / safeDelta);
    const speed = velocity.length();
    const previousSpeed = previousVelocity.current.length();
    let directionalChange = 0;

    if (speed > 0.01 && previousSpeed > 0.01) {
      const direction = velocity.clone().normalize();
      const previousDirection = previousVelocity.current.clone().normalize();
      const alignment = THREE.MathUtils.clamp(
        direction.dot(previousDirection),
        -1,
        1,
      );
      directionalChange = (1 - alignment) * 0.5;
    }

    const speedImpulse = THREE.MathUtils.clamp(speed * 0.24, 0, 1);
    const targetEnergy = THREE.MathUtils.clamp(
      speedImpulse + directionalChange * 0.7,
      0,
      1,
    );
    const energy = interaction.current.energy;
    interaction.current.energy = THREE.MathUtils.damp(
      energy,
      targetEnergy,
      targetEnergy > energy
        ? RIPPLE_ATTACK_RESPONSE
        : RIPPLE_RELEASE_RESPONSE,
      safeDelta,
    );

    const targetPointerX = pointer.x * 0.5 + 0.5;
    const targetPointerY = pointer.y * viewport.height * 0.5;
    interaction.current.pointerX = THREE.MathUtils.damp(
      interaction.current.pointerX,
      targetPointerX,
      POINTER_FOLLOW_RESPONSE,
      safeDelta,
    );
    interaction.current.pointerY = THREE.MathUtils.damp(
      interaction.current.pointerY,
      targetPointerY,
      POINTER_FOLLOW_RESPONSE,
      safeDelta,
    );
    interaction.current.phase =
      (interaction.current.phase +
        safeDelta * (1.2 + interaction.current.energy * 7)) %
      1000;
    interaction.current.verticalRadius = viewport.height * 0.22;

    previousPointer.current.set(pointer.x, pointer.y);
    previousVelocity.current.copy(velocity);
  });

  return (
    <group>
      {currents.map(({ name, ...current }) => (
        <CurrentElement
          key={name}
          interaction={interaction}
          {...current}
        />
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
