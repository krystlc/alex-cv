import { Canvas } from '@react-three/fiber';
import { Stage } from './scene/Stage';
import { WebGLFallback } from './ui/WebGLFallback';

export default function App() {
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
          <color attach="background" args={["#177d7d"]} />
          <Stage />
        </Canvas>
      </div>
    </div>
  );
}
