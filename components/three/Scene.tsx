"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useMemo, useState } from "react";
import AmbientParticles from "@/components/three/AmbientParticles";
import SacredOrb from "@/components/three/SacredOrb";
import TempleRings from "@/components/three/TempleRings";
import { use3DDevice, type QualityTier } from "@/components/three/use3DDevice";

function qualityToDpr(quality: QualityTier): [number, number] {
  if (quality === "high") {
    return [1, 2];
  }

  if (quality === "medium") {
    return [1, 1.5];
  }

  return [1, 1];
}

export default function Scene() {
  const { quality } = use3DDevice();
  const [factor, setFactor] = useState(1);

  const dpr = useMemo(() => {
    const [minDpr, maxDpr] = qualityToDpr(quality);
    const scaledMax = Math.max(minDpr, maxDpr * factor);
    return [minDpr, scaledMax] as [number, number];
  }, [factor, quality]);

  if (quality === "low") {
    return null;
  }

  return (
    <Canvas
      camera={{ fov: 60, position: [0, 0, 5] }}
      dpr={dpr}
      gl={{ antialias: quality === "high", powerPreference: "high-performance" }}
    >
      <PerformanceMonitor
        onDecline={() => setFactor(0.85)}
        onIncline={() => setFactor(1)}
        flipflops={3}
      />

      <ambientLight intensity={0.55} color="#f5efe6" />
      <directionalLight intensity={0.7} position={[2.5, 3.5, 2]} color="#d4a843" />
      <SacredOrb />
      <TempleRings />
      {quality === "high" ? <AmbientParticles /> : null}
    </Canvas>
  );
}
