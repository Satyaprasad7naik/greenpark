"use client";

import { domAnimation, LazyMotion, m } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

interface TestimonialItem {
  quote: string;
  guest: string;
  occasion: string;
  rating: string;
}

const testimonials: TestimonialItem[] = [
  {
    quote:
      "Every course felt like a memory unfolding. The stone terrace, the rain, the fragrance of roasted cumin, everything was deeply intentional.",
    guest: "Meera & Rohan Kapoor",
    occasion: "Anniversary Dinner",
    rating: "★★★★★",
  },
  {
    quote:
      "I have traveled for food across continents, but Green Park has a calm and confidence that is entirely its own. Elegant, rooted, unforgettable.",
    guest: "Arjun Malhotra",
    occasion: "Chef's Table Experience",
    rating: "★★★★★",
  },
  {
    quote:
      "The staff understood silence as well as celebration. They hosted our family evening with warmth and grace we will carry for years.",
    guest: "Dr. Kavya Srinivas",
    occasion: "Family Celebration",
    rating: "★★★★★",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, x: 36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.75,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

export default function Testimonials() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section className="bg-[var(--color-fog-white)] py-[var(--space-section-lg)]">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-brass)]">TESTIMONIALS</p>
        <h2 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,4vw,3.2rem)] font-light text-[var(--color-forest-deep)]">
          Voices of Our Guests
        </h2>

        <LazyMotion features={domAnimation}>
          <m.div
            className="mt-10 space-y-6"
            variants={containerVariants}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView={prefersReducedMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.35 }}
          >
            {testimonials.map((testimonial, index) => (
              <m.article
                key={testimonial.guest}
                variants={cardVariants}                className={cn(
                  "relative rounded-3xl border border-[var(--color-mist-grey)] bg-[var(--color-warm-cream)] p-7 md:p-9",
                  index % 2 === 0 ? "md:mr-16" : "md:ml-16",
                )}
              >
                <p className="font-[var(--font-display)] text-[clamp(1.5rem,2.8vw,2.15rem)] italic leading-[1.35] text-[var(--color-forest-mid)]">
                  {testimonial.quote}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.14em] text-[var(--color-ash-grey)]">
                  <span>{testimonial.guest}</span>
                  <span className="text-[var(--color-mist-grey)]">•</span>
                  <span>{testimonial.occasion}</span>
                  <span className="text-[var(--color-mist-grey)]">•</span>
                  <span className="text-[var(--color-brass)]">{testimonial.rating}</span>
                </div>
              </m.article>
            ))}
          </m.div>
        </LazyMotion>

        <div className="mt-8 flex items-center justify-center gap-2">
          {testimonials.map((testimonial, index) => (
            <span
              key={testimonial.guest}
              className={cn(
                "h-2 rounded-full transition-all",
                index === 0 ? "w-8 bg-[var(--color-brass)]" : "w-2 bg-[var(--color-mist-grey)]",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
