"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import ParallaxImage from "@/components/ui/ParallaxImage";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Story() {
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

      const sequence = sectionRef.current.querySelectorAll("[data-story-reveal]");

      gsap.fromTo(
        sequence,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  );

  return (
    <section id="story" ref={sectionRef} className="bg-[var(--color-fog-white)] py-[var(--space-section-lg)]">
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 md:grid-cols-[1.2fr_1fr] md:items-start md:px-8">
        <div className="relative">
          <ParallaxImage
            src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1800&q=80"
            alt="A lamp-lit stone courtyard with monsoon rain ambience"
            priority
          />
          <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-[var(--color-mist-grey)]/35" />
        </div>

        <div className="space-y-7">
          <p
            data-story-reveal
            className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--color-brass)]"
          >
            OUR STORY
          </p>

          <h2
            data-story-reveal
            className="max-w-[10ch] font-[var(--font-display)] text-[clamp(2rem,4.2vw,3.4rem)] font-light leading-[1.08] tracking-[var(--tracking-tight)] text-[var(--color-forest-deep)]"
          >
            A Living
            <br />
            Tradition
          </h2>

          <p data-story-reveal className="text-[var(--color-stone)]">
            In 1924, our founders served their first meal under a mango canopy beside a hand-carved well.
            They cooked slowly, listened deeply, and treated every table like a small ceremony.
            A century later, Green Park still carries that same rhythm of care.
          </p>

          <p data-story-reveal className="text-[var(--color-stone)]">
            Our kitchen follows the seasons, not the calendar. Monsoon greens arrive crisp with rain, winter roots
            are roasted over charcoal, and summer fruits are preserved in earthen jars. Every plate is guided by
            patience, locality, and respect for the land that feeds us.
          </p>

          <p data-story-reveal className="text-[var(--color-stone)]">
            Guests do not simply dine here. They arrive into a slower hour where water echoes through stone,
            bronze lamps breathe warmth, and each course unfolds with calm intent. That is the Green Park promise:
            heritage you can taste, and nature you can feel.
          </p>

          <blockquote
            data-story-reveal
            className="border-l-2 border-[var(--color-brass)] pl-5 font-[var(--font-display)] text-[clamp(1.35rem,2.4vw,2rem)] italic leading-[1.35] text-[var(--color-forest-mid)]"
          >
            &ldquo;The forest taught us patience. The soil taught us flavor.&rdquo;
          </blockquote>

          <div data-story-reveal className="flex items-center gap-4 pt-1">
            <Image
              src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=400&q=80"
              alt="Founder portrait"
              width={64}
              height={64}
              className="h-16 w-16 rounded-full object-cover ring-2 ring-[var(--color-brass)]/45"
            />
            <div>
              <p className="font-[var(--font-display)] text-2xl italic text-[var(--color-forest-deep)]">A. Narayanan</p>
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-ash-grey)]">Founder Legacy • Est. 1924</p>
            </div>
          </div>

          <div data-story-reveal className="grid grid-cols-3 gap-2 pt-4">
            <div className="rounded-xl border border-[var(--color-mist-grey)] bg-[var(--color-warm-cream)] px-3 py-3 text-center">
              <p className="font-[var(--font-display)] text-xl text-[var(--color-forest-deep)]">1924</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--color-ash-grey)]">Origins</p>
            </div>
            <div className="rounded-xl border border-[var(--color-mist-grey)] bg-[var(--color-warm-cream)] px-3 py-3 text-center">
              <p className="font-[var(--font-display)] text-xl text-[var(--color-forest-deep)]">1968</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--color-ash-grey)]">Courtyard Hall</p>
            </div>
            <div className="rounded-xl border border-[var(--color-mist-grey)] bg-[var(--color-warm-cream)] px-3 py-3 text-center">
              <p className="font-[var(--font-display)] text-xl text-[var(--color-forest-deep)]">2026</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--color-ash-grey)]">Living Heritage</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
