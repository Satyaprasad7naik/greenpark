"use client";

import { useEffect, useState } from "react";

interface ScrollProgressState {
  y: number;
  progress: number;
  scrolled: boolean;
}

export function useScrollProgress(threshold = 80): ScrollProgressState {
  const [state, setState] = useState<ScrollProgressState>({
    y: 0,
    progress: 0,
    scrolled: false,
  });

  useEffect(() => {
    function onScroll(): void {
      const y = window.scrollY;
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );

      setState({
        y,
        progress: Math.min(y / max, 1),
        scrolled: y > threshold,
      });
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [threshold]);

  return state;
}
