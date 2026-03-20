"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type IconName = "hexagon" | "circle" | "triangle" | "spiral" | "diamond" | "infinity";

interface ValueItem {
  sanskrit: string;
  english: string;
  description: string;
  icon: IconName;
}

const values: ValueItem[] = [
  {
    sanskrit: "Ahimsa",
    english: "Non-Harm",
    description: "We cook with restraint and respect, honoring every ingredient and every life it touches.",
    icon: "hexagon",
  },
  {
    sanskrit: "Prakriti",
    english: "Nature",
    description: "Season, soil, and rainfall guide our menus, keeping flavor rooted in the local landscape.",
    icon: "circle",
  },
  {
    sanskrit: "Kala",
    english: "Time",
    description: "Fermentation, resting, and slow fire are treated as craft, never as delay.",
    icon: "triangle",
  },
  {
    sanskrit: "Satya",
    english: "Truth",
    description: "From sourcing to serving, we practice transparency in what we cook and why.",
    icon: "spiral",
  },
  {
    sanskrit: "Rasa",
    english: "Essence",
    description: "Every dish seeks balance: spice, texture, aroma, memory, and emotional warmth.",
    icon: "diamond",
  },
  {
    sanskrit: "Dharma",
    english: "Purpose",
    description: "Hospitality is our duty, expressed through quiet precision and generous presence.",
    icon: "infinity",
  },
];

function SacredIcon({ name }: { name: IconName }) {
  switch (name) {
    case "hexagon":
      return (
        <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polygon points="16,3 27,9 27,23 16,29 5,23 5,9" />
        </svg>
      );
    case "circle":
      return (
        <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="16" cy="16" r="11" />
          <circle cx="16" cy="16" r="5" />
        </svg>
      );
    case "triangle":
      return (
        <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polygon points="16,5 27,25 5,25" />
          <line x1="16" y1="11" x2="16" y2="25" />
        </svg>
      );
    case "spiral":
      return (
        <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M16 6a10 10 0 1 1-8 4" />
          <path d="M16 11a5 5 0 1 1-4 2" />
          <circle cx="16" cy="16" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "diamond":
      return (
        <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polygon points="16,3 29,16 16,29 3,16" />
          <line x1="16" y1="3" x2="16" y2="29" />
          <line x1="3" y1="16" x2="29" y2="16" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M7 16c0-3 2-5 4.5-5S16 13 16 16s2 5 4.5 5S25 19 25 16s-2-5-4.5-5S16 13 16 16" />
        </svg>
      );
  }
}

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (!sectionRef.current) {
        return;
      }

      if (prefersReducedMotion) {
        return;
      }

      const cards = sectionRef.current.querySelectorAll("[data-value-card]");

      gsap.fromTo(
        cards,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section id="philosophy" ref={sectionRef} className="bg-[var(--color-charcoal)] py-[var(--space-section-lg)]">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-brass)]">PHILOSOPHY</p>
        <h2 className="mt-4 max-w-[11ch] font-[var(--font-display)] text-[clamp(2rem,4.2vw,3.35rem)] font-light leading-[1.08] tracking-[var(--tracking-tight)] text-[var(--color-warm-cream)]">
          Six Principles
          <br />
          of Living Well
        </h2>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <article
              key={value.sanskrit}
              data-value-card
              className="group rounded-2xl border border-[var(--color-forest-light)]/22 bg-[var(--color-forest-deep)] p-6 transition-all duration-300 hover:scale-[1.02] hover:border-[var(--color-brass)] hover:shadow-[0_14px_42px_rgba(212,168,67,0.18)]"
            >
              <div className="mb-4 inline-flex rounded-full border border-[var(--color-brass)]/30 p-2 text-[var(--color-brass)] transition-all duration-300 group-hover:border-[var(--color-brass)] group-hover:shadow-[0_0_24px_rgba(212,168,67,0.35)]">
                <SacredIcon name={value.icon} />
              </div>

              <h3 className="font-[var(--font-display)] text-3xl font-light text-[var(--color-brass)]">
                {value.sanskrit}
              </h3>
              <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[var(--color-ash-grey)]">
                {value.english}
              </p>
              <p className="mt-4 text-sm leading-7 text-[color:rgba(245,239,230,0.82)]">{value.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
