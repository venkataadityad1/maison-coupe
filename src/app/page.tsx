"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PortalHero } from "@/components/PortalHero";
import { ThrowableDeck } from "@/components/ThrowableDeck";
import { CATEGORIES, GARMENT_PIECES } from "@/data/catalog";
import { GarmentPiece } from "@/types/maison";

const TRUNK_SHOW_DATES = [
  {
    salon: "Paris — Place Vendôme",
    dates: "14 – 24 Jan 2027",
    discipline: "Haute Couture Spring Fittings",
    status: "Open for Booking",
  },
  {
    salon: "Milan — Via Montenapoleone",
    dates: "02 – 12 Feb 2027",
    discipline: "Full-Canvas Bespoke Tailoring",
    status: "Open for Booking",
  },
  {
    salon: "London — Mayfair Salon",
    dates: "19 – 27 Feb 2027",
    discipline: "Eveningwear & Tuxedos",
    status: "By Invitation",
  },
  {
    salon: "Geneva — Rue du Rhône",
    dates: "08 – 14 Mar 2027",
    discipline: "Private Archive & Cashmere",
    status: "Waitlist",
  },
];

const FEATURED_DECK_PIECES = GARMENT_PIECES.filter((p) => p.featured);

export default function HomePage() {
  const [activePiece, setActivePiece] = useState<GarmentPiece>(FEATURED_DECK_PIECES[0]);
  const statementRef = useRef<HTMLElement>(null);
  const [orbMotion, setOrbMotion] = useState({ y: 0, rot: 0 });

  // One-shot IntersectionObserver reveals (scoped to .js-reveal-ready when reduced-motion is off)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    document.documentElement.classList.add("js-reveal-ready");

    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Gentle scroll-bound drift & rotation for Statement Fold circular image
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = statementRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const clamped = Math.max(0, Math.min(1, progress));
        setOrbMotion({
          y: (clamped - 0.5) * 90,
          rot: clamped * 28,
        });
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const rosterCategories = CATEGORIES.filter((c) => c.slug !== "all").map((cat) => {
    const count = GARMENT_PIECES.filter((p) => p.category === cat.slug).length;
    return {
      ...cat,
      count: String(count).padStart(2, "0"),
      origin:
        cat.slug === "haute-couture" || cat.slug === "accessories"
          ? "Paris · Place Vendôme"
          : "Milano · Sartoria",
    };
  });

  return (
    <div className="bg-ground text-bone">
      {/* SECTION 1: Portal Hero */}
      <PortalHero />

      {/* SECTION 2: Statement Fold */}
      <section
        ref={statementRef}
        className="relative min-h-screen flex items-center overflow-hidden hairline-t hairline-b bg-ground"
      >
        {/* Floating circular image off right edge */}
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(24%, ${orbMotion.y.toFixed(1)}px, 0) rotate(${orbMotion.rot.toFixed(1)}deg)`,
          }}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[52vw] max-w-[540px] aspect-square rounded-full overflow-hidden opacity-35 pointer-events-none will-change-transform border border-hairline"
        >
          <img
            src="/images/couture-gown.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-24 flex flex-col justify-between gap-12">
          <div className="flex items-start justify-between gap-8">
            <div data-reveal="" className="space-y-8">
              <p className="text-[10.5px] uppercase tracking-[0.14em] text-teal">
                01 · The House Discipline
              </p>

              <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-[clamp(24px,3.6vw,52px)] max-w-[22ch] text-bone">
                We drape for permanence, never for{" "}
                <span className="text-amber">passing spectacle</span> — sculpted
                by hand in Paris &amp; Milan.
              </h2>
            </div>

            {/* Outlined Index Numeral */}
            <span
              aria-hidden="true"
              style={{
                WebkitTextStroke: "1px rgba(17, 18, 20, 0.22)",
                color: "transparent",
              }}
              className="hidden md:block font-display font-extrabold text-[110px] lg:text-[150px] leading-none select-none"
            >
              01
            </span>
          </div>

          <div
            data-reveal=""
            className="flex flex-wrap items-center gap-8 text-[11px] uppercase tracking-[0.14em] text-ink-secondary pt-6 hairline-t max-w-2xl"
          >
            <span>165 Hours per Gown</span>
            <span className="text-amber">·</span>
            <span>Full Horsehair Canvas</span>
            <span className="text-teal">·</span>
            <span>Zero Streetwear · Zero Synthetics</span>
          </div>
        </div>
      </section>

      {/* SECTION 3: Releases / Wardrobe + Throwable Card Deck */}
      <section className="bg-ground-secondary hairline-b py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          <div data-reveal="" className="lg:col-span-5 space-y-6">
            <p className="text-[10.5px] uppercase tracking-[0.14em] text-amber">
              02 · Automne–Hiver 2026
            </p>
            <h2 className="font-display font-bold tracking-[-0.03em] text-3xl sm:text-5xl text-bone leading-[1.06]">
              L&apos;Ombre et la Soie
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-md">
              Homme &amp; Femme silhouettes in Super 180s Biella wool, double-faced
              Mongolian cashmere, and Lyon silk taffeta. Leaf through the
              physical sleeves to inspect each creation.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/collections"
                className="border border-bone text-bone text-[10.5px] uppercase tracking-[0.14em] px-6 py-3.5 hover:border-amber hover:text-amber transition-colors"
              >
                Explore Catalogue
              </Link>
              <Link
                href={`/pieces/${activePiece.slug}`}
                className="border border-hairline text-ink-secondary text-[10.5px] uppercase tracking-[0.14em] px-6 py-3.5 hover:border-teal hover:text-bone transition-colors"
              >
                Inspect {activePiece.id.toUpperCase()} &rarr;
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ThrowableDeck
              pieces={FEATURED_DECK_PIECES}
              onActiveChange={(piece) => setActivePiece(piece)}
            />
          </div>
        </div>
      </section>

      {/* SECTION 4: Hairline Roster (Atelier Disciplines) */}
      <section className="bg-ground py-24 lg:py-28 hairline-b">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div data-reveal="" className="flex items-end justify-between pb-8 hairline-b">
            <div>
              <p className="text-[10.5px] uppercase tracking-[0.14em] text-teal">
                03 · Atelier Disciplines
              </p>
              <h2 className="font-display font-bold tracking-[-0.03em] text-3xl sm:text-4xl text-bone mt-2">
                The Wardrobe Roster
              </h2>
            </div>
            <Link
              href="/collections"
              className="text-[10.5px] uppercase tracking-[0.14em] text-ink-secondary hover:text-amber transition-colors"
            >
              View All ({GARMENT_PIECES.length}) &rarr;
            </Link>
          </div>

          <div className="divide-y divide-[rgba(17,18,20,0.13)]">
            {rosterCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/collections?category=${cat.slug}`}
                data-reveal=""
                className="group py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:pl-2 transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
                  <span className="text-[10.5px] uppercase tracking-[0.14em] text-amber w-48 shrink-0">
                    {cat.origin}
                  </span>
                  <span className="font-display font-semibold tracking-[-0.02em] text-2xl sm:text-3xl text-bone group-hover:text-amber transition-colors">
                    {cat.label}
                  </span>
                </div>
                <span className="font-display text-xl text-ink-secondary group-hover:text-bone transition-colors self-end sm:self-auto">
                  {cat.count}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Salon & Trunk Show Dates Table */}
      <section className="bg-ground-secondary py-24 lg:py-28 hairline-b">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div data-reveal="" className="pb-10">
            <p className="text-[10.5px] uppercase tracking-[0.14em] text-amber">
              04 · Private Calendar
            </p>
            <h2 className="font-display font-bold tracking-[-0.03em] text-3xl sm:text-4xl text-bone mt-2">
              Salon &amp; Trunk Show Dates
            </h2>
          </div>

          {/* Table Header (desktop) */}
          <div className="hidden md:grid grid-cols-12 pb-4 hairline-b text-[10.5px] uppercase tracking-[0.14em] text-muted">
            <div className="col-span-4">Salon</div>
            <div className="col-span-3">Dates</div>
            <div className="col-span-3">Discipline</div>
            <div className="col-span-2 text-right">Access</div>
          </div>

          <div className="divide-y divide-[rgba(17,18,20,0.13)]">
            {TRUNK_SHOW_DATES.map((row) => (
              <div
                key={row.salon}
                data-reveal=""
                className="py-6 grid grid-cols-2 md:grid-cols-12 gap-y-2 gap-x-4 items-center"
              >
                <div className="col-span-2 md:col-span-4 font-display font-semibold tracking-[-0.02em] text-lg sm:text-xl text-bone">
                  {row.salon}
                </div>
                <div className="col-span-1 md:col-span-3 text-xs text-ink-secondary">
                  {row.dates}
                </div>
                <div className="col-span-1 md:col-span-3 text-xs text-ink-secondary">
                  {row.discipline}
                </div>
                <div className="col-span-2 md:col-span-2 md:text-right">
                  <Link
                    href="/atelier"
                    className="text-[10.5px] uppercase tracking-[0.14em] text-teal hover:text-amber transition-colors"
                  >
                    {row.status} &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Close with Page-Edge Cropped Wordmark */}
      <footer className="bg-ground pt-24 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-16">
            <div className="space-y-3">
              <h2 className="font-display font-bold tracking-[-0.03em] text-3xl sm:text-4xl text-bone">
                Private Commissions
              </h2>
              <p className="text-xs text-ink-secondary">
                18 Place Vendôme · Via Montenapoleone 14 · 24 Mount Street
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/atelier"
                className="border border-bone text-bone text-[10.5px] uppercase tracking-[0.14em] px-6 py-3.5 hover:border-amber hover:text-amber transition-colors"
              >
                Book Private Salon
              </Link>
              <Link
                href="/collections"
                className="border border-hairline text-ink-secondary text-[10.5px] uppercase tracking-[0.14em] px-6 py-3.5 hover:border-teal hover:text-bone transition-colors"
              >
                Full Catalogue
              </Link>
            </div>
          </div>

          <div className="py-6 hairline-t flex flex-col sm:flex-row items-center justify-between gap-4 text-[10.5px] uppercase tracking-[0.14em] text-muted">
            <span>&copy; 2026 Maison Delacroix Paris · Est. 1924</span>
            <span>Strictly Haute Couture &amp; Sartorial Tailoring</span>
          </div>
        </div>

        {/* Full-width wordmark translated down slightly so bottom page edge crops it */}
        <div
          aria-hidden="true"
          className="w-full overflow-hidden select-none pointer-events-none pt-6"
        >
          <p className="font-display font-extrabold uppercase tracking-[-0.03em] text-[5.4vw] leading-[0.82] text-bone/90 text-center whitespace-nowrap translate-y-[20%]">
            MAISON DELACROIX<span className="text-amber">.</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
