"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

gsap.registerPlugin(useGSAP);

const Scene = dynamic(() => import("@/components/three/Scene"), {
  ssr: false,
  loading: () => <div className="h-full w-full rounded-3xl bg-[radial-gradient(circle_at_60%_40%,rgba(212,168,67,0.28),rgba(15,26,46,0.18),transparent_70%)]" />,
});

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  const words = useMemo(
    () => ["Where", "Ancient", "Grace", "Meets", "Living", "Nature"],
    [],
  );

  useGSAP(
    () => {
      if (!headingRef.current || !subRef.current || !ctaRef.current) {
        return;
      }

      if (prefersReducedMotion) {
        gsap.set([headingRef.current.querySelectorAll("[data-word]"), subRef.current, ctaRef.current], {
          opacity: 1,
          y: 0,
        });
        return;
      }

      const wordNodes = headingRef.current.querySelectorAll("[data-word]");

      gsap.set([wordNodes, subRef.current, ctaRef.current], { opacity: 0, y: 28 });

      gsap.to(wordNodes, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
      });

      gsap.to(subRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.6,
        ease: "power3.out",
      });

      gsap.to(ctaRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 1,
        ease: "power3.out",
      });
    },
    { scope: rootRef, dependencies: [prefersReducedMotion] },
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setScrollY(0);
      return;
    }

    const onScroll = (): void => {
      setScrollY(window.scrollY);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative flex min-h-dvh items-center overflow-hidden bg-[var(--color-charcoal)]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 22% 26%, rgba(212,168,67,0.14), transparent 40%), radial-gradient(circle at 78% 70%, rgba(30,58,95,0.18), transparent 45%), linear-gradient(to bottom, #1c1c1a, #171715)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(245,239,230,0.6) 0.7px, transparent 0.7px)",
          backgroundSize: "3px 3px",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] gap-10 px-5 pb-24 pt-28 md:grid-cols-2 md:px-8 md:pt-32">
        <div
          className="space-y-8"
          style={{
            transform: prefersReducedMotion ? "translateY(0px)" : `translateY(${Math.max(scrollY * -0.15, -120)}px)`,
          }}
        >
          <div ref={headingRef} className="max-w-[11ch] font-[var(--font-display)] text-[clamp(3rem,8vw,7rem)] font-light leading-[1.05] tracking-[-0.03em] text-[var(--color-warm-cream)]">
            {words.map((word, index) => (
              <span key={`${word}-${index}`} data-word className="mr-[0.28ch] inline-block">
                {word}
                {(index + 1) % 3 === 0 ? <br /> : null}
              </span>
            ))}
          </div>

          <p
            ref={subRef}
            className="max-w-[48ch] text-[clamp(1rem,1.5vw,1.2rem)] leading-[1.7] text-[var(--color-ash-grey)]"
          >
            A century of Indian dining. Rooted in forest, stone, and ceremony.
          </p>

          <div ref={ctaRef} className="flex flex-wrap items-center gap-4">
            <Link
              href="#experience"
              className="rounded-full bg-[var(--color-brass)] px-7 py-3 text-sm uppercase tracking-[0.14em] text-[var(--color-charcoal)] transition-colors duration-300 hover:bg-[var(--color-brass-light)]"
            >
              Experience the Menu
            </Link>
            <Link
              href="#story"
              className="rounded-full border border-[var(--color-warm-cream)] px-7 py-3 text-sm uppercase tracking-[0.14em] text-[var(--color-warm-cream)] transition-colors duration-300 hover:bg-[var(--color-warm-cream)] hover:text-[var(--color-charcoal)]"
            >
              Our Story
            </Link>
          </div>
        </div>

        <div className="relative hidden h-[65vh] min-h-[420px] rounded-3xl border border-[var(--color-mist-grey)]/20 bg-[linear-gradient(180deg,rgba(26,46,31,0.12),rgba(15,26,46,0.3))] md:block">
          <Scene />
        </div>

        <div className="relative h-[240px] rounded-3xl border border-[var(--color-mist-grey)]/15 bg-[radial-gradient(circle_at_50%_50%,rgba(212,168,67,0.28),rgba(15,26,46,0.4),transparent_72%)] md:hidden" />
      </div>

      <div className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2">
        <div className="relative h-10 w-[1px] bg-[var(--color-mist-grey)]/50">
          <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[var(--color-brass)] motion-safe:animate-[scroll-dot_1.6s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  );
}
