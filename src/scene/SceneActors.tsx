import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { SceneActorDefinition, SceneActorKind, SceneCurrent } from '../content/scenes';

type SceneTransitionMode = 'steady' | 'enter' | 'exit';

interface SceneActorsProps {
  actors: SceneActorDefinition[];
  currents: SceneCurrent[];
  onOpenCard: (cardId: string) => void;
  transitionMode?: SceneTransitionMode;
  transitionProgress?: number;
}

interface SceneActorProps {
  actor: SceneActorDefinition;
  currents: SceneCurrent[];
  onOpenCard: (cardId: string) => void;
  transitionMode: SceneTransitionMode;
  transitionProgress: number;
}

const actorColors: Record<SceneActorKind, string> = {
  fish: '#9b5a55',
  boat: '#79483f',
  island: '#c7a363',
  house: '#d08f65',
  plant: '#456c59',
  wave: '#e6d69b',
};

function getActorPosition(
  actor: SceneActorDefinition,
  currents: SceneCurrent[],
  viewport: { width: number; height: number },
) {
  const current = actor.currentId
    ? currents.find(({ name }) => name === actor.currentId)
    : undefined;
  const y = actor.y !== undefined
    ? (actor.y - 0.5) * viewport.height
    : current
      ? -viewport.height / 2 + current.top * viewport.height - (actor.depth ?? 0.08) * viewport.height
      : 0;

  return {
    x: (actor.x - 0.5) * viewport.width,
    y,
  };
}

function ActorShape({ kind, color }: { kind: SceneActorKind; color: string }) {
  const material = <meshBasicMaterial color={color} toneMapped={false} />;

  switch (kind) {
    case 'fish':
      return (
        <group>
          <mesh scale={[1.7, 0.72, 0.45]}>
            <sphereGeometry args={[0.1, 16, 8]} />
            {material}
          </mesh>
          <mesh position={[-0.16, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <coneGeometry args={[0.075, 0.13, 3]} />
            {material}
          </mesh>
        </group>
      );
    case 'boat':
      return (
        <group>
          <mesh scale={[1.5, 0.45, 0.45]}>
            <sphereGeometry args={[0.12, 12, 6]} />
            {material}
          </mesh>
          <mesh position={[0, 0.16, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.3, 6]} />
            {material}
          </mesh>
          <mesh position={[0.055, 0.2, 0]} rotation={[0, 0, -0.2]}>
            <coneGeometry args={[0.1, 0.18, 3]} />
            {material}
          </mesh>
        </group>
      );
    case 'island':
      return (
        <group>
          <mesh position={[0, -0.03, 0]}>
            <cylinderGeometry args={[0.18, 0.27, 0.08, 7]} />
            <meshBasicMaterial color={color} toneMapped={false} />
          </mesh>
          <mesh position={[0, 0.04, 0]} scale={[1.2, 0.22, 0.75]}>
            <sphereGeometry args={[0.17, 12, 6]} />
            <meshBasicMaterial color="#6a9b68" toneMapped={false} />
          </mesh>
        </group>
      );
    case 'house':
      return (
        <group>
          <mesh position={[0, 0.07, 0]}>
            <boxGeometry args={[0.13, 0.11, 0.1]} />
            <meshBasicMaterial color={color} toneMapped={false} />
          </mesh>
          <mesh position={[0, 0.16, 0]} rotation={[0, 0, Math.PI / 4]}>
            <coneGeometry args={[0.1, 0.13, 4]} />
            <meshBasicMaterial color="#a6584f" toneMapped={false} />
          </mesh>
        </group>
      );
    case 'plant':
      return (
        <group>
          <mesh position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.012, 0.018, 0.25, 6]} />
            {material}
          </mesh>
          <mesh position={[-0.06, 0.17, 0]} rotation={[0, 0, -0.55]}>
            <sphereGeometry args={[0.07, 8, 5]} />
            {material}
          </mesh>
          <mesh position={[0.06, 0.2, 0]} rotation={[0, 0, 0.55]}>
            <sphereGeometry args={[0.07, 8, 5]} />
            {material}
          </mesh>
        </group>
      );
    case 'wave':
      return (
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.16, 0.035, 6, 24, Math.PI * 1.35]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
      );
  }
}

function getActorDirection(actor: SceneActorDefinition) {
  if (actor.entrance === 'left') return { x: -1, y: 0 };
  if (actor.entrance === 'right') return { x: 1, y: 0 };
  if (actor.entrance === 'fall') return { x: 0, y: 1 };
  if (actor.entrance === 'rise') return { x: 0, y: -1 };
  if (actor.kind === 'fish' || actor.kind === 'boat') {
    return { x: actor.x < 0.5 ? -1 : 1, y: 0 };
  }
  return { x: 0, y: -1 };
}

function easePresence(progress: number) {
  const clamped = THREE.MathUtils.clamp(progress, 0, 1);
  return clamped * clamped * (3 - 2 * clamped);
}

function SceneActor({
  actor,
  currents,
  onOpenCard,
  transitionMode,
  transitionProgress,
}: SceneActorProps) {
  const { viewport } = useThree();
  const group = useRef<THREE.Group>(null);
  const position = useMemo(
    () => getActorPosition(actor, currents, viewport),
    [actor, currents, viewport],
  );
  const color = actor.color ?? actorColors[actor.kind];
  const direction = getActorDirection(actor);

  useFrame(({ clock }) => {
    if (!group.current) return;
    const time = clock.getElapsedTime() * 0.8 + (actor.phase ?? 0);
    const rawPresence = transitionMode === 'enter'
      ? transitionProgress
      : transitionMode === 'exit'
        ? 1 - transitionProgress
        : 1;
    const presence = easePresence(rawPresence);
    const travelX = viewport.width * 0.14 * (1 - presence) * direction.x;
    const travelY = viewport.height * 0.12 * (1 - presence) * direction.y;

    group.current.position.x = position.x + travelX;
    group.current.position.y = position.y + travelY + Math.sin(time) * 0.035 * presence;
    group.current.position.z = 0.18;
    group.current.scale.setScalar((actor.scale ?? 1) * (0.84 + presence * 0.16));
    group.current.rotation.z =
      Math.sin(time * 0.7) * 0.025 + direction.x * (1 - presence) * 0.08;
  });

  return (
    <group
      ref={group}
      position={[position.x, position.y, 0.18]}
      scale={actor.scale ?? 1}
      onClick={(event) => {
        event.stopPropagation();
        onOpenCard(actor.cardId);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
      }}
    >
      <ActorShape kind={actor.kind} color={color} />
    </group>
  );
}

export function SceneActors({
  actors,
  currents,
  onOpenCard,
  transitionMode = 'steady',
  transitionProgress = 1,
}: SceneActorsProps) {
  return (
    <group>
      {actors.map((actor) => (
        <SceneActor
          key={actor.id}
          actor={actor}
          currents={currents}
          onOpenCard={onOpenCard}
          transitionMode={transitionMode}
          transitionProgress={transitionProgress}
        />
      ))}
    </group>
  );
}
