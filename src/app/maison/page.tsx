import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "La Maison — Fondée en 1924",
  description:
    "Discover the heritage of Maison Coupe: architectural drapery in Paris, floating horsehair canvas tailoring in Milan, and traceable European mills.",
  alternates: { canonical: "/maison" },
};

export default function MaisonPage() {
  return (
    <div className="pt-24 min-h-screen flex flex-col text-bone">
      <section className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="max-w-3xl space-y-5">
          <p className="text-[10.5px] uppercase tracking-[0.14em] text-amber">
            La Maison · Fondée en 1924
          </p>
          <h1 className="font-display font-bold tracking-[-0.03em] text-4xl sm:text-6xl text-bone leading-[1.06]">
            A Century of Architectural Drapery &amp; Sartorial Discipline
          </h1>
          <p className="text-base text-ink-secondary leading-relaxed">
            Established at 18 Place Vendôme by Henri Coupe, the Maison has
            remained steadfast in a singular conviction: true luxury resides in
            proportion, noble fiber, and the invisible handwork beneath the
            surface.
          </p>
        </div>

        <div className="mt-14 aspect-[16/9] max-h-[620px] w-full overflow-hidden rounded-3xl bg-cream border border-white/75 shadow-[0_24px_60px_rgba(61,36,16,0.1)]">
          <img
            src="/images/atelier-craft.jpg"
            alt="Maison Coupe Paris Atelier Worktable"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="bg-ground-secondary hairline-t hairline-b py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <span className="text-[10.5px] uppercase tracking-[0.14em] text-amber">
              I · Haute Couture
            </span>
            <h2 className="font-display text-2xl tracking-[-0.02em] text-bone">
              Draped on the Form
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Every couture gown is sculpted directly onto an individual client&apos;s
              wooden Stockman mannequin in Paris, requiring three to five private
              muslin and silk fittings before the final hem is hand-rolled.
            </p>
          </div>

          <div className="space-y-4">
            <span className="text-[10.5px] uppercase tracking-[0.14em] text-teal">
              II · Sartoria Milano
            </span>
            <h2 className="font-display text-2xl tracking-[-0.02em] text-bone">
              Floating Horsehair Canvas
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              We reject fusible interlinings. Our tailored coats and evening
              smokings are built over unbleached horsehair and camel-hair
              canvases, pad-stitched by hand so the lapel rolls naturally for
              decades.
            </p>
          </div>

          <div className="space-y-4">
            <span className="text-[10.5px] uppercase tracking-[0.14em] text-amber">
              III · Noble Fibers
            </span>
            <h2 className="font-display text-2xl tracking-[-0.02em] text-bone">
              Traceable European Mills
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Our silks are woven in Como and Lyon, our Super 180s virgin wools
              in Biella, and our 2-ply cashmere spun in Hawick, Scotland—never
              blended with synthetic fibers.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-20 text-center space-y-6 flex-1">
        <h2 className="font-display font-bold tracking-[-0.02em] text-3xl sm:text-4xl text-bone">
          Experience the Automne–Hiver 2026 Collection
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/collections"
            className="border border-bone text-bone text-[10.5px] uppercase tracking-[0.14em] px-8 py-4 hover:border-amber hover:text-amber transition-colors"
          >
            View All Creations &rarr;
          </Link>
          <Link
            href="/atelier"
            className="border border-hairline text-ink-secondary text-[10.5px] uppercase tracking-[0.14em] px-8 py-4 hover:border-teal hover:text-bone transition-colors"
          >
            Book a Private Salon
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
