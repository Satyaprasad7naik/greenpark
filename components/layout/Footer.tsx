"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const result = (await response.json()) as { success: boolean };

      if (!response.ok || !result.success) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <footer className="relative overflow-hidden border-t border-[var(--color-mist-grey)]/20 bg-[var(--color-charcoal)] py-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-brass)]/45 to-transparent" />

      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 md:grid-cols-4 md:px-8">
        <div>
          <p className="font-[var(--font-display)] text-4xl font-light text-[var(--color-warm-cream)]">Green Park</p>
          <p className="mt-3 text-sm leading-7 text-[color:rgba(245,239,230,0.82)]">
            A living tradition since 1924, where Indian hospitality and nature meet in quiet elegance.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-brass)]">Explore</p>
          <ul className="mt-4 space-y-2 text-sm text-[var(--color-warm-cream)]/90">
            <li><Link href="#story">Story</Link></li>
            <li><Link href="#philosophy">Philosophy</Link></li>
            <li><Link href="#experience">Experience</Link></li>
            <li><Link href="#reserve">Reserve</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-brass)]">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-[var(--color-warm-cream)]/90">
            <li>18 Temple Courtyard Road, Bengaluru</li>
            <li>+91 80 2244 1924</li>
            <li>hello@greenpark.com</li>
            <li>Daily 7:00 AM - 11:00 PM</li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-brass)]">Journal</p>
          <form onSubmit={handleSubscribe} className="mt-4 space-y-3">
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              placeholder="Email for seasonal updates"
              className="w-full rounded-xl border border-[var(--color-mist-grey)]/30 bg-[rgba(245,239,230,0.06)] px-4 py-3 text-sm text-[var(--color-warm-cream)] outline-none placeholder:text-[var(--color-ash-grey)]/75"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-full bg-[var(--color-brass)] px-5 py-2 text-xs uppercase tracking-[0.14em] text-[var(--color-charcoal)]"
            >
              {status === "loading" ? "Joining..." : "Join Newsletter"}
            </button>
            {status === "success" ? <p className="text-xs text-[var(--color-success)]">Subscribed successfully.</p> : null}
            {status === "error" ? <p className="text-xs text-[#e4a1a1]">Could not subscribe right now.</p> : null}
          </form>
        </div>
      </div>

      <div className="mx-auto mt-12 flex w-full max-w-[1200px] flex-wrap items-center justify-between gap-4 border-t border-[var(--color-mist-grey)]/20 px-5 pt-5 text-xs uppercase tracking-[0.12em] text-[var(--color-ash-grey)] md:px-8">
        <p>© 2024 Green Park. A living tradition since 1924.</p>
        <div className="flex items-center gap-4">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/sitemap.xml">Sitemap</Link>
        </div>
      </div>
    </footer>
  );
}
