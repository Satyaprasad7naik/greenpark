"use client";

import * as Sentry from "@sentry/browser";
import Lenis from "lenis";
import { useEffect, type PropsWithChildren } from "react";

let sentryInitialized = false;

export default function AppProviders({ children }: PropsWithChildren) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = prefersReducedMotion
      ? null
      : new Lenis({
      duration: 1.1,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.1,
      autoRaf: true,
    });

    if (!sentryInitialized && process.env.NEXT_PUBLIC_SENTRY_DSN) {
      Sentry.init({
        dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
        tracesSampleRate: 0.2,
        replaysSessionSampleRate: 0,
        replaysOnErrorSampleRate: 0,
      });
      sentryInitialized = true;
    }

    return () => {
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
