"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

export default function TempleRings() {
  const ringsRef = useRef<Group>(null);

  useFrame(() => {
    if (!ringsRef.current) {
      return;
    }

    const [ringA, ringB, ringC] = ringsRef.current.children;

    if (ringA) {
      ringA.rotation.x += 0.0012;
      ringA.rotation.y += 0.0005;
    }

    if (ringB) {
      ringB.rotation.y -= 0.001;
      ringB.rotation.z += 0.0007;
    }

    if (ringC) {
      ringC.rotation.x -= 0.0008;
      ringC.rotation.z += 0.0004;
    }
  });

  return (
    <group ref={ringsRef}>
      <mesh>
        <torusGeometry args={[1.8, 0.008, 24, 192]} />
        <meshBasicMaterial color="#b8902a" opacity={0.3} transparent />
      </mesh>
      <mesh rotation={[Math.PI / 3, Math.PI / 5, 0]}>
        <torusGeometry args={[2.4, 0.008, 24, 192]} />
        <meshBasicMaterial color="#b8902a" opacity={0.2} transparent />
      </mesh>
      <mesh rotation={[Math.PI / 2.2, 0, Math.PI / 4]}>
        <torusGeometry args={[3.0, 0.008, 24, 192]} />
        <meshBasicMaterial color="#b8902a" opacity={0.1} transparent />
      </mesh>
    </group>
  );
}
