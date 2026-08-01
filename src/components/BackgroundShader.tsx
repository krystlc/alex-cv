import { useScroll } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from 'three'

export function BackgroundShader({ material }: { material: THREE.ShaderMaterialParameters }) {
  const meshRef = useRef<THREE.Mesh<any, any>>(null);
  const scroll = useScroll();

  useFrame((state) => {
    const { clock, size } = state;
    if (meshRef.current) {
      const u = meshRef.current.material.uniforms;
      u.iTime.value = clock.getElapsedTime();
      u.iResolution.value.set(size.width, size.height);

      // Use lerp for buttery smooth camera movement
      u.uScroll.value = THREE.MathUtils.lerp(
        u.uScroll.value,
        scroll.offset,
        0.05
      );
    }
  });

  return (
    <mesh ref={meshRef} scale={[20, 20, 1]}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial args={[material]} />
    </mesh>
  );
}
