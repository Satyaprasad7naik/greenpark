"use client";

import { useEffect, useRef, useState } from "react";

interface MetricItem {
  value: number;
  suffix: string;
  label: string;
}

const metrics: MetricItem[] = [
  { value: 100, suffix: "", label: "Years of Tradition" },
  { value: 12, suffix: "", label: "Seasonal Menus / Year" },
  { value: 98, suffix: "%", label: "Locally Sourced" },
  { value: 4.9, suffix: "★", label: "Guest Rating" },
];

function useCountUp(target: number, start: boolean, duration = 2000): string {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) {
      return;
    }

    const startTime = performance.now();

    const tick = (now: number): void => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(target * eased);

      if (t < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  }, [duration, start, target]);

  if (target % 1 !== 0) {
    return value.toFixed(1);
  }

  return Math.round(value).toString();
}

function MetricCard({ item, start }: { item: MetricItem; start: boolean }) {
  const displayValue = useCountUp(item.value, start);

  return (
    <article className="rounded-2xl border border-[var(--color-brass)]/20 bg-[rgba(28,28,26,0.35)] p-6 backdrop-blur-sm">
      <p className="font-[var(--font-display)] text-[clamp(2.2rem,5vw,3.6rem)] leading-none text-[var(--color-brass)]">
        {displayValue}
        {item.suffix}
      </p>
      <p className="mt-3 text-xs uppercase tracking-[0.16em] text-[var(--color-ash-grey)]">{item.label}</p>
    </article>
  );
}

export default function Metrics() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || hasStarted) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(sectionRef.current);

    return () => {
      observer.disconnect();
    };
  }, [hasStarted]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[var(--color-midnight-blue)] py-[var(--space-section-lg)]">
      <svg
        aria-hidden
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -right-20 top-1/2 h-[520px] w-[520px] -translate-y-1/2 text-white/5"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <circle cx="200" cy="200" r="170" />
          <circle cx="200" cy="200" r="130" />
          <circle cx="200" cy="200" r="90" />
          <path d="M200 30L200 370M30 200L370 200M79 79L321 321M321 79L79 321" />
        </g>
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-brass)]">METRICS</p>
        <h2 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,4vw,3.2rem)] font-light text-[var(--color-warm-cream)]">
          A Century in Numbers
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} item={metric} start={hasStarted} />
          ))}
        </div>
      </div>
    </section>
  );
}
