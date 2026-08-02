import { Html } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { scenes, type SceneDefinition } from '../content/scenes';
import { SceneActors } from './SceneActors';
import {
  CurrentElement,
  type CurrentInteraction,
} from './CurrentElement';

interface StageProps {
  scenePosition: number;
  onOpenCard: (cardId: string) => void;
}

interface SceneLayerProps {
  scene: SceneDefinition;
  offsetY: number;
  z: number;
  interaction: React.RefObject<CurrentInteraction | null>;
  onOpenCard: (cardId: string) => void;
  transitionMode: 'steady' | 'enter' | 'exit';
  transitionProgress: number;
}

const POINTER_FOLLOW_RESPONSE = 6;
const RIPPLE_ATTACK_RESPONSE = 3.4;
const RIPPLE_RELEASE_RESPONSE = 0.8;

function SceneLayer({
  scene,
  offsetY,
  z,
  interaction,
  onOpenCard,
  transitionMode,
  transitionProgress,
}: SceneLayerProps) {
  const { viewport } = useThree();

  return (
    <group position={[0, offsetY, z]}>
      {scene.currents.map(({ name, ...current }) => (
        <CurrentElement
          key={`${scene.id}-${name}`}
          interaction={interaction}
          {...current}
        />
      ))}
      <SceneActors
        actors={scene.actors}
        currents={scene.currents}
        onOpenCard={onOpenCard}
        transitionMode={transitionMode}
        transitionProgress={transitionProgress}
      />
      <Html
        center
        position={[0, viewport.height * 0.12, 0.2]}
        wrapperClass="stage-title-wrapper"
      >
        <button
          className="stage-title-button"
          type="button"
          onClick={() => onOpenCard(scene.card.id)}
        >
          {scene.title}
        </button>
      </Html>
    </group>
  );
}

export function Stage({ scenePosition, onOpenCard }: StageProps) {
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

  const clampedPosition = THREE.MathUtils.clamp(
    scenePosition,
    0,
    Math.max(scenes.length - 1, 0),
  );
  const fromIndex = Math.min(Math.floor(clampedPosition), scenes.length - 1);
  const toIndex = Math.min(fromIndex + 1, scenes.length - 1);
  const transition = clampedPosition - fromIndex;
  const fromScene = scenes[fromIndex];
  const toScene = scenes[toIndex];
  const backgroundScene = transition > 0.5 ? toScene : fromScene;

  return (
    <>
      <color attach="background" args={[backgroundScene.background]} />
      <SceneLayer
        scene={fromScene}
        offsetY={transition * viewport.height}
        z={0}
        interaction={interaction}
        onOpenCard={onOpenCard}
        transitionMode={toIndex !== fromIndex ? 'exit' : 'steady'}
        transitionProgress={transition}
      />
      {toIndex !== fromIndex && (
        <SceneLayer
          scene={toScene}
          offsetY={-(1 - transition) * viewport.height}
          z={0.2}
          interaction={interaction}
          onOpenCard={onOpenCard}
          transitionMode="enter"
          transitionProgress={transition}
        />
      )}
    </>
  );
}
