"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { useScrollProgress } from "@/lib/hooks/useScrollProgress";
import { cn } from "@/lib/utils/cn";

const navLinks = [
  { href: "#story", label: "Story" },
  { href: "#philosophy", label: "Philosophy" },
  { href: "#experience", label: "Experience" },
  { href: "#reserve", label: "Reserve" },
] as const;

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrolled } = useScrollProgress(80);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-transparent",
        scrolled
          ? "bg-[rgba(15,26,46,0.72)] backdrop-blur-md border-[rgba(212,207,200,0.18)]"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-[1200px] items-center justify-between px-5 md:px-8">
        <Link
          href="#top"
          className="font-[var(--font-display)] text-2xl font-light tracking-[0.24em] text-[var(--color-warm-cream)]"
        >
          GREEN PARK
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative text-sm uppercase tracking-[0.14em] text-[var(--color-warm-cream)]/85 transition-colors hover:text-[var(--color-brass-light)]"
            >
              {link.label}
              <span className="absolute -bottom-2 left-0 h-[2px] w-full origin-left scale-x-0 bg-[var(--color-brass)] transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}

          <Link
            href="#reserve"
            className="rounded-full border border-[var(--color-brass)] px-5 py-2 text-xs uppercase tracking-[0.16em] text-[var(--color-brass)] transition-colors duration-300 hover:bg-[var(--color-brass)] hover:text-[var(--color-charcoal)]"
          >
            Reserve a Table
          </Link>
        </nav>

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-mist-grey)]/40 text-[var(--color-warm-cream)] md:hidden"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div
        className={cn(
          "fixed inset-0 z-40 bg-[var(--overlay-60)] md:hidden",
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
          prefersReducedMotion ? "transition-none" : "transition-opacity duration-400",
        )}
        onClick={() => setIsOpen(false)}
      />

      <aside
        className={cn(
          "fixed right-0 top-0 z-50 h-dvh w-[82%] max-w-[340px] border-l border-[var(--color-mist-grey)]/20 bg-[var(--color-charcoal)] px-7 pt-24 md:hidden",
          isOpen ? "translate-x-0" : "translate-x-full",
          prefersReducedMotion ? "transition-none" : "transition-transform duration-500 ease-out",
        )}
      >
        <nav className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg uppercase tracking-[0.14em] text-[var(--color-warm-cream)]"
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="#reserve"
            onClick={() => setIsOpen(false)}
            className="mt-2 inline-flex w-fit rounded-full border border-[var(--color-brass)] px-5 py-2 text-xs uppercase tracking-[0.16em] text-[var(--color-brass)]"
          >
            Reserve a Table
          </Link>
        </nav>
      </aside>
    </header>
  );
}
