import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { cards, scenes } from './content/scenes';
import { useSceneScroll } from './hooks/useSceneScroll';
import { Stage } from './scene/Stage';
import { SceneCard } from './ui/SceneCard';
import { WebGLFallback } from './ui/WebGLFallback';

export default function App() {
  const scenePosition = useSceneScroll(scenes.length);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const activeCard = cards.find(({ id }) => id === activeCardId);

  useEffect(() => {
    if (!activeCardId) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCardId(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeCardId]);

  return (
    <div className="portfolio-shell">
      <div className="portfolio-canvas" aria-label="Animated ocean illustrations">
        <Canvas
          orthographic
          camera={{ position: [0, 0, 10], zoom: 100 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: false }}
          fallback={<WebGLFallback />}
        >
          <Stage
            scenePosition={scenePosition}
            onOpenCard={setActiveCardId}
          />
        </Canvas>
      </div>

      <main className="scene-scroll-rail" aria-label="CV scenes">
        {scenes.map((scene, index) => (
          <section
            className="scene-scroll-marker"
            key={scene.id}
            aria-label={`Scene ${index + 1}: ${scene.title}`}
          />
        ))}
      </main>

      {activeCard && (
        <SceneCard
          card={activeCard}
          onClose={() => setActiveCardId(null)}
        />
      )}
    </div>
  );
}
