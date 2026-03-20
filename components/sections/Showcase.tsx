"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface ExperienceItem {
  title: string;
  description: string;
  image: string;
}

const experiences: ExperienceItem[] = [
  {
    title: "The Forest Table",
    description: "An intimate tasting under sculpted canopy light with wild herb pairings.",
    image: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Stone Terrace Dinner",
    description: "Moonlit service on hand-cut stone with a brass-lit seven-course procession.",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Ayurvedic Morning",
    description: "Sunrise breathwork, restorative broth, and a seasonal wellness breakfast.",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1600&q=80",
  },
];

export default function Showcase() {
  return (
    <section id="experience" className="bg-[var(--color-charcoal)] py-[var(--space-section-lg)]">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-brass)]">SHOWCASE</p>
        <h2 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,4vw,3.2rem)] font-light text-[var(--color-warm-cream)]">
          Featured Experiences
        </h2>

        <div className="mt-10 grid gap-6 md:flex md:snap-x md:snap-mandatory md:overflow-x-auto md:pb-6">
          {experiences.map((experience) => (
            <article
              key={experience.title}
              className="group relative h-[460px] overflow-hidden rounded-3xl border border-[var(--color-mist-grey)]/20 md:h-[480px] md:w-[560px] md:shrink-0 md:snap-start"
            >
              <Image
                src={experience.image}
                alt={experience.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 88vw, 560px"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,0.72)] via-[rgba(0,0,0,0.32)] to-[rgba(0,0,0,0.2)] transition-colors duration-500 group-hover:from-[rgba(0,0,0,0.56)]" />

              <div className="absolute inset-x-0 bottom-0 p-7 text-[var(--color-warm-cream)] transition-transform duration-500 group-hover:-translate-y-1">
                <h3 className="font-[var(--font-display)] text-4xl font-light">{experience.title}</h3>
                <p className="mt-2 max-w-[40ch] text-sm leading-7 text-[color:rgba(245,239,230,0.86)]">
                  {experience.description}
                </p>
                <button
                  type="button"
                  className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[var(--color-brass-light)] opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                >
                  Explore <ArrowUpRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
