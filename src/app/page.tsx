"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Heart, MapPin, Phone, Sparkles } from "lucide-react";
import { CATEGORIES, GARMENT_PIECES, SALONS } from "@/data/catalog";
import { useMaison } from "@/context/MaisonContext";
import { PieceCard } from "@/components/PieceCard";
import { Footer } from "@/components/Footer";

const FEATURED_LOOKS = GARMENT_PIECES.filter((p) => p.featured);

const CRAFT_TILES = [
  {
    slug: "haute-couture",
    subtitle: "Architectural Drape",
    title: "LYON SILK TAFFETA",
    image: "/images/couture-gown.jpg",
  },
  {
    slug: "tailoring",
    subtitle: "Full-Canvas Structure",
    title: "SUPER 180S WOOL",
    image: "/images/mens-suit.jpg",
  },
  {
    slug: "knitwear",
    subtitle: "4-Ply Scottish Spin",
    title: "PURE CASHMERE",
    image: "/images/cashmere-knit.jpg",
  },
  {
    slug: "eveningwear",
    subtitle: "Hand-Finished Lapels",
    title: "DUCHESSE SATIN",
    image: "/images/bespoke-tuxedo.jpg",
  },
];

export default function HomePage() {
  const { formatPrice, toggleWishlist, isWishlisted, addToBag } = useMaison();
  const [activeLookIdx, setActiveLookIdx] = useState(0);

  const activeLook = FEATURED_LOOKS[activeLookIdx] ?? GARMENT_PIECES[0];
  const saved = isWishlisted(activeLook.id);
  const galleryPieces = GARMENT_PIECES.slice(0, 8);

  return (
    <div className="text-cocoon">
      {/* 1. HERO SECTION */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center px-6 sm:px-10 pt-28 pb-20 text-center"
      >
        <div className="max-w-5xl mx-auto space-y-7">
          {/* Flanked Eyebrow */}
          <div className="flex items-center justify-center gap-4">
            <span className="w-10 h-px bg-latte" />
            <p className="editorial-label text-fawn">
              Maison Coupe — Automne / Hiver 2026
            </p>
            <span className="w-10 h-px bg-latte" />
          </div>

          {/* Monumental Display Wordmark */}
          <h1 className="display-headline text-[clamp(3.2rem,8.5vw,7.5rem)] text-cocoon">
            Maison <span className="italic font-normal text-camel">Coupe</span>
          </h1>

          <p className="font-label text-sm sm:text-xl uppercase tracking-[0.26em] text-dune font-normal">
            Timeless Silhouettes · Paris &amp; Milano
          </p>

          <p className="pull-quote text-base sm:text-xl text-fawn max-w-xl mx-auto">
            &ldquo;We drape for permanence, never for passing spectacle — sculpted by
            hand in Place Vendôme and Via Montenapoleone.&rdquo;
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/collections"
              className="glass-capsule px-10 py-4 font-label text-[11px] font-semibold uppercase tracking-[0.28em] text-cocoon hover:text-camel inline-flex items-center gap-3"
            >
              Explore Collection
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
            </Link>
            <Link
              href="/atelier"
              className="rounded-full border border-camel/35 px-8 py-4 font-label text-[11px] font-semibold uppercase tracking-[0.28em] text-dune hover:border-camel hover:text-cocoon transition-colors"
            >
              Book Private Salon
            </Link>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="micro-label text-fawn">Scroll</span>
          <span className="w-px h-8 bg-latte/70" />
        </div>
      </section>

      {/* 2. INTERACTIVE LOOK INSPECTOR */}
      <section
        id="looks"
        className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 max-w-[1440px] mx-auto"
      >
        <div className="text-center space-y-4 mb-12">
          <p className="editorial-label text-fawn">Look Detail</p>
          <h2 className="display-headline text-[clamp(2.2rem,5vw,4.75rem)] text-cocoon">
            Inspect the <span className="italic text-camel">Form</span>
          </h2>
        </div>

        {/* Look Selector Pill Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12">
          {FEATURED_LOOKS.map((piece, idx) => {
            const active = idx === activeLookIdx;
            return (
              <button
                key={piece.id}
                type="button"
                onClick={() => setActiveLookIdx(idx)}
                className={`glass-capsule px-4 py-2 font-label text-[10px] font-semibold uppercase tracking-[0.24em] cursor-pointer ${
                  active
                    ? "border-sand bg-ivory/80 text-camel scale-105"
                    : "text-fawn opacity-75 hover:opacity-100 hover:text-cocoon"
                }`}
              >
                {String(idx + 1).padStart(2, "0")} · {piece.audience}
              </button>
            );
          })}
        </div>

        {/* 2-Column Spotlight + Glass Spec Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Spotlight Stage */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden bg-cream/90 border border-white/80 shadow-[0_32px_80px_rgba(61,36,16,0.12)] aspect-[4/5] max-h-[640px] w-full mx-auto">
              <img
                src={activeLook.image}
                alt={activeLook.name}
                className="w-full h-full object-cover object-top transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cocoon/40 via-transparent to-transparent" />

              <div className="absolute top-5 left-5 glass-capsule px-4 py-1.5 font-label text-[10px] font-semibold uppercase tracking-[0.24em] text-cocoon">
                Look {String(activeLookIdx + 1).padStart(2, "0")} /{" "}
                {String(FEATURED_LOOKS.length).padStart(2, "0")}
              </div>

              <Link
                href={`/pieces/${activeLook.slug}`}
                className="absolute bottom-5 right-5 glass-capsule px-5 py-2.5 font-label text-[10px] font-semibold uppercase tracking-[0.24em] text-cocoon hover:text-camel"
              >
                Inspect Creation &rarr;
              </Link>
            </div>
          </div>

          {/* Right: Glass Panel Spec Sheet */}
          <div className="lg:col-span-6">
            <div className="glass-panel p-7 sm:p-10 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="micro-label text-mocha">
                    {activeLook.id.toUpperCase()} · {activeLook.categoryLabel}
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-light text-cocoon mt-2 leading-tight">
                    {activeLook.name}
                  </h3>
                  <p className="pull-quote text-base text-fawn mt-1">
                    {activeLook.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label={
                    saved
                      ? `Remove ${activeLook.name} from wishlist`
                      : `Save ${activeLook.name} to wishlist`
                  }
                  onClick={() => toggleWishlist(activeLook.id)}
                  className="glass-capsule p-3 text-cocoon hover:text-camel shrink-0 cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 stroke-[1.5] ${
                      saved ? "fill-camel text-camel" : ""
                    }`}
                  />
                </button>
              </div>

              <p className="text-sm text-dune leading-relaxed">
                {activeLook.description}
              </p>

              {/* Spec Rows */}
              <div className="space-y-3 pt-4 border-t border-sand/50 text-xs">
                <div className="flex justify-between gap-4 pb-2.5 border-b border-sand/35">
                  <span className="editorial-label text-mocha">Atelier</span>
                  <span className="text-cocoon text-right">
                    {activeLook.atelierOrigin}
                  </span>
                </div>
                <div className="flex justify-between gap-4 pb-2.5 border-b border-sand/35">
                  <span className="editorial-label text-mocha">Fabric</span>
                  <span className="text-cocoon text-right max-w-[62%]">
                    {activeLook.fabric}
                  </span>
                </div>
                <div className="flex justify-between gap-4 pb-2.5 border-b border-sand/35">
                  <span className="editorial-label text-mocha">
                    Craftsmanship
                  </span>
                  <span className="text-cocoon text-right">
                    {activeLook.craftHours} Hours Hand-Finished
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="editorial-label text-mocha">Commission</span>
                  <span className="font-display text-2xl text-camel">
                    {formatPrice(activeLook.priceEur)}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() =>
                    addToBag(activeLook, activeLook.sizes[0], { giftWrap: true })
                  }
                  className="flex-1 rounded-full bg-cocoon text-ivory font-label text-[11px] font-semibold uppercase tracking-[0.26em] py-4 hover:bg-camel transition-colors cursor-pointer"
                >
                  Add to Bag — {formatPrice(activeLook.priceEur)}
                </button>
                <Link
                  href={`/pieces/${activeLook.slug}`}
                  className="glass-capsule px-7 py-4 text-center font-label text-[11px] font-semibold uppercase tracking-[0.26em] text-cocoon hover:text-camel"
                >
                  Full Dossier
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CRAFTSMANSHIP & MATERIALS */}
      <section
        id="craft"
        className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 max-w-[1440px] mx-auto"
      >
        <div className="text-center space-y-4 mb-16">
          <p className="editorial-label text-fawn">Artisanal Heritage</p>
          <h2 className="display-headline text-[clamp(2.5rem,7vw,6.5rem)] text-cocoon">
            Crafted in <span className="italic text-camel">Detail</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CRAFT_TILES.map((tile) => {
            const cat = CATEGORIES.find((c) => c.slug === tile.slug);
            return (
              <Link
                key={tile.slug}
                href={`/collections?category=${tile.slug}`}
                className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-cream border border-white/75 shadow-[0_20px_50px_rgba(61,36,16,0.08)] p-4 flex flex-col justify-end transition-transform duration-500 hover:scale-[1.02]"
              >
                <img
                  src={tile.image}
                  alt={tile.title}
                  loading="eager"
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoon/45 via-transparent to-transparent" />
                <div className="relative z-10 glass-strong p-5 space-y-1.5 rounded-2xl">
                  <p className="micro-label text-mocha">{tile.subtitle}</p>
                  <h3 className="font-display text-xl font-medium text-cocoon group-hover:text-camel transition-colors">
                    {tile.title}
                  </h3>
                  <p className="text-xs text-dune/85 line-clamp-2">
                    {cat?.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. EDITORIAL GALLERY */}
      <section
        aria-label="Collection Gallery"
        className="py-20 px-6 sm:px-10 lg:px-16 max-w-[1440px] mx-auto"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="editorial-label text-fawn">Automne–Hiver 2026</p>
            <h2 className="display-headline text-[clamp(2rem,4.5vw,4rem)] text-cocoon mt-2">
              The House <span className="italic text-camel">Wardrobe</span>
            </h2>
          </div>
          <Link
            href="/collections"
            className="glass-capsule px-7 py-3 font-label text-[10.5px] font-semibold uppercase tracking-[0.26em] text-cocoon hover:text-camel self-start sm:self-auto"
          >
            View All 12 Creations &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryPieces.map((piece) => (
            <PieceCard key={piece.id} piece={piece} />
          ))}
        </div>
      </section>

      {/* 5. BRAND STORY */}
      <section
        id="about"
        className="py-28 px-6 sm:px-10 lg:px-16 max-w-[1440px] mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-10">
            <div className="flex items-center gap-4">
              <span className="w-8 h-px bg-latte" />
              <p className="editorial-label text-fawn">
                Maison Coupe — Est. 1924
              </p>
            </div>

            <h2 className="display-headline text-[clamp(2.8rem,7vw,6.2rem)] text-cocoon">
              Crafted
              <br />
              for Those{" "}
              <span className="italic font-normal text-fawn">Who</span>{" "}
              <span className="text-camel">Lead.</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-dune leading-relaxed">
              <p>
                Between 18 Place Vendôme in Paris and Via Montenapoleone in Milan,
                our premieres mains drape every gown directly on the Stockman form
                and pad every jacket chest by hand.
              </p>
              <p>
                Zero synthetic interlinings. Only Lyon silk taffeta, Biella Super
                180s worsted wool, and 4-ply Scottish cashmere — commissioned for
                generations.
              </p>
            </div>

            {/* 3-Column Stat Bar */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-sand/60">
              <div>
                <p className="stat-number text-3xl sm:text-5xl text-camel">06</p>
                <p className="micro-label text-fawn mt-2">Disciplines</p>
              </div>
              <div>
                <p className="stat-number text-3xl sm:text-5xl text-camel">
                  120+
                </p>
                <p className="micro-label text-fawn mt-2">Artisans</p>
              </div>
              <div>
                <p className="stat-number text-3xl sm:text-5xl text-camel">140h</p>
                <p className="micro-label text-fawn mt-2">Per Gown</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-panel p-4 sm:p-5 space-y-4">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-cream">
                <img
                  src="/images/atelier-craft.jpg"
                  alt="Maison Coupe Paris & Milan Atelier Craftsmanship"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-2 pb-1">
                <div>
                  <p className="micro-label text-mocha">Signature Atelier</p>
                  <p className="font-display text-xl text-cocoon">
                    Place Vendôme, Paris
                  </p>
                </div>
                <Link
                  href="/maison"
                  className="glass-capsule px-4 py-2 font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-cocoon hover:text-camel"
                >
                  Heritage &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA & SALON CONTACT CARDS */}
      <section
        id="contact"
        className="py-24 sm:py-32 px-6 sm:px-10 lg:px-16 max-w-[1440px] mx-auto text-center"
      >
        <p className="editorial-label text-fawn mb-6">Maison Coupe Salons</p>

        <h2 className="display-headline text-[clamp(3rem,8vw,8.5rem)] text-cocoon mb-14">
          Step Into
          <br />
          <span className="text-camel">The World.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto text-left">
          {SALONS.map((salon) => (
            <Link
              key={salon.id}
              href={`/atelier?salon=${salon.id}`}
              className="glass-panel p-7 space-y-3 hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="flex items-center justify-between text-camel">
                <MapPin className="w-4 h-4 stroke-[1.5]" />
                <Sparkles className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="micro-label text-mocha">{salon.city}</p>
              <p className="font-display text-xl text-cocoon group-hover:text-camel transition-colors">
                {salon.specialty}
              </p>
              <p className="text-xs text-dune">{salon.address}</p>
              <p className="text-xs text-fawn flex items-center gap-1.5 pt-1">
                <Phone className="w-3 h-3" />
                {salon.phone}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
