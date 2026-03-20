"use client";

import { animated, useSpring } from "@react-spring/three";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, Mesh } from "three";

export default function SacredOrb() {
  const groupRef = useRef<Group>(null);
  const wireframeRef = useRef<Mesh>(null);

  const springConfig = useMemo(
    () => ({
      from: { scale: 0.95 },
      to: async (next: (props: { scale: number }) => Promise<void>) => {
        // Ambient breathing loop for a subtle living-object effect.
        while (true) {
          await next({ scale: 1.05 });
          await next({ scale: 0.95 });
        }
      },
      config: { duration: 3000 },
    }),
    [],
  );

  const { scale } = useSpring(springConfig);

  useFrame(() => {
    if (!groupRef.current) {
      return;
    }

    groupRef.current.rotation.y += 0.003;
    groupRef.current.rotation.x += 0.001;

    if (wireframeRef.current) {
      wireframeRef.current.rotation.y -= 0.0012;
      wireframeRef.current.rotation.x += 0.0006;
    }
  });

  return (
    <animated.group ref={groupRef} scale={scale.to((value) => [value, value, value])}>
      <mesh>
        <icosahedronGeometry args={[1.2, 2]} />
        <meshStandardMaterial color="#b8902a" metalness={0.8} roughness={0.3} wireframe={false} />
      </mesh>

      <mesh ref={wireframeRef}>
        <icosahedronGeometry args={[1.3, 2]} />
        <meshBasicMaterial color="#d4a843" wireframe opacity={0.15} transparent />
      </mesh>

      <pointLight intensity={2} color="#f5efe6" distance={4} />
    </animated.group>
  );
}
