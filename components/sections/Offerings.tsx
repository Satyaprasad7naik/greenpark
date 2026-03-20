"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils/cn";

type OfferingCategory = "vegetarian" | "seasonal" | "signature";
type FilterOption = "all" | OfferingCategory;

interface OfferingItem {
  name: string;
  description: string;
  priceRange: string;
  category: OfferingCategory;
  image: string;
}

const filterOptions: Array<{ label: string; value: FilterOption }> = [
  { label: "All", value: "all" },
  { label: "Vegetarian", value: "vegetarian" },
  { label: "Seasonal", value: "seasonal" },
  { label: "Signature", value: "signature" },
];

const offerings: OfferingItem[] = [
  {
    name: "Monsoon Tasting Ritual",
    description: "Nine-course journey with smoked pepper rasam, river greens, and charcoal-grilled jackfruit.",
    priceRange: "INR 5,800 - 7,200",
    category: "signature",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Seasonal A La Carte",
    description: "Daily market-led plates that shift with dawn harvests and late-evening spice infusions.",
    priceRange: "INR 850 - 2,400",
    category: "seasonal",
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Heritage Thali",
    description: "Stone-ground chutneys, millet breads, and slow-braised curries from family ledgers.",
    priceRange: "INR 1,950 - 2,900",
    category: "vegetarian",
    image: "https://images.unsplash.com/photo-1517244683847-7456b63c5969?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Sunrise Courtyard Breakfast",
    description: "Warm idiyappam, tender coconut stew, herbal tonics, and brass-filtered coffee.",
    priceRange: "INR 780 - 1,650",
    category: "seasonal",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Private Dining Pavilion",
    description: "Chef-curated ceremonial menu for intimate gatherings under carved sandstone arches.",
    priceRange: "INR 9,500+",
    category: "signature",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Garden Flame Grill",
    description: "Vegetable-forward fire grill with tamarind glazes, ghee smoke, and toasted seed oils.",
    priceRange: "INR 1,200 - 3,100",
    category: "vegetarian",
    image: "https://images.unsplash.com/photo-1515669097368-22e68427d265?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Offerings() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  const activeFilterIndex = filterOptions.findIndex((option) => option.value === activeFilter);

  const filteredOfferings = useMemo(() => {
    if (activeFilter === "all") {
      return offerings;
    }

    return offerings.filter((offering) => offering.category === activeFilter);
  }, [activeFilter]);

  return (
    <section className="bg-[var(--color-fog-white)] py-[var(--space-section-lg)]">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-brass)]">OFFERINGS</p>
        <h2 className="mt-4 max-w-[11ch] font-[var(--font-display)] text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.1] text-[var(--color-forest-deep)]">
          Menus Rooted in Season
        </h2>

        <div className="relative mt-10 inline-flex rounded-full border border-[var(--color-mist-grey)] bg-[var(--color-warm-cream)] p-1">
          <span
            aria-hidden
            className="absolute bottom-1 h-[2px] rounded-full bg-[var(--color-brass)] transition-all duration-300"
            style={{
              width: `${100 / filterOptions.length}%`,
              left: `calc(${(activeFilterIndex * 100) / filterOptions.length}% + 0.25rem)`,
              right: "0.25rem",
            }}
          />
          {filterOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setActiveFilter(option.value)}
              className={cn(
                "relative rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors md:px-5",
                activeFilter === option.value
                  ? "text-[var(--color-charcoal)]"
                  : "text-[var(--color-ash-grey)] hover:text-[var(--color-forest-deep)]",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredOfferings.map((offering) => (
            <article
              key={offering.name}
              className="group overflow-hidden rounded-2xl border border-[var(--color-forest-mid)]/30 bg-[var(--color-charcoal)]"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={offering.image}
                  alt={offering.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
                <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[var(--color-brass)] transition-transform duration-500 group-hover:scale-x-100" />
              </div>

              <div className="space-y-3 p-6">
                <h3 className="font-[var(--font-display)] text-3xl font-light text-[var(--color-warm-cream)]">
                  {offering.name}
                </h3>
                <p className="text-sm leading-7 text-[color:rgba(245,239,230,0.82)]">{offering.description}</p>
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-brass)]">{offering.priceRange}</p>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[var(--color-mist-grey)] transition-colors hover:text-[var(--color-brass-light)]"
                >
                  Explore <ArrowRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
