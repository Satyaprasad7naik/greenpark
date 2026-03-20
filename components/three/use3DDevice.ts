"use client";

import { getGPUTier } from "@pmndrs/detect-gpu";
import { useEffect, useState } from "react";

export type QualityTier = "high" | "medium" | "low";

interface Device3DState {
  quality: QualityTier;
}

const fallbackState: Device3DState = {
  quality: "medium",
};

export function use3DDevice(): Device3DState {
  const [state, setState] = useState<Device3DState>(fallbackState);

  useEffect(() => {
    let mounted = true;

    async function detect(): Promise<void> {
      try {
        const tier = await getGPUTier();

        if (!mounted) {
          return;
        }

        const quality: QualityTier =
          tier.tier >= 3 ? "high" : tier.tier === 2 ? "medium" : "low";

        setState({ quality });
      } catch {
        if (mounted) {
          setState(fallbackState);
        }
      }
    }

    detect();

    return () => {
      mounted = false;
    };
  }, []);

  return state;
}
