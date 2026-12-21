"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, Check, ShieldCheck, Clock } from "lucide-react";
import { GarmentPiece } from "@/types/maison";
import { useMaison } from "@/context/MaisonContext";
import { Footer } from "@/components/Footer";

interface PieceDetailClientProps {
  piece: GarmentPiece;
  relatedPieces: GarmentPiece[];
}

export function PieceDetailClient({ piece, relatedPieces }: PieceDetailClientProps) {
  const { addToBag, toggleWishlist, isWishlisted, formatPrice } = useMaison();
  const [selectedSize, setSelectedSize] = useState<string>(piece.sizes[0]);
  const [monogram, setMonogram] = useState("");
  const [giftWrap, setGiftWrap] = useState(true);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const saved = isWishlisted(piece.id);

  const handleAdd = () => {
    addToBag(piece, selectedSize, {
      monogram: monogram.trim() || undefined,
      giftWrap,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2200);
  };

  return (
    <div className="pt-24 min-h-screen flex flex-col text-bone">
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16 flex-1">
        <nav className="text-[10.5px] uppercase tracking-[0.14em] text-muted mb-8 flex items-center gap-2">
          <Link href="/" className="hover:text-amber transition-colors">
            Maison
          </Link>
          <span>/</span>
          <Link
            href={`/collections?category=${piece.category}`}
            className="hover:text-amber transition-colors"
          >
            {piece.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-bone">{piece.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="aspect-[3/4] rounded-3xl bg-cream border border-white/75 shadow-[0_24px_60px_rgba(61,36,16,0.1)] overflow-hidden relative">
              <img
                src={piece.image}
                alt={`${piece.name} — ${piece.subtitle}`}
                className="w-full h-full object-cover object-top"
              />
              {piece.badge && (
                <span className="absolute top-5 left-5 bg-ground/90 text-amber border border-hairline text-[10px] uppercase tracking-[0.14em] px-3.5 py-1.5">
                  {piece.badge}
                </span>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.14em] text-teal">
                  {piece.collection}
                </p>
                <h1 className="font-display font-bold tracking-[-0.03em] text-3xl sm:text-4xl text-bone mt-2 leading-tight">
                  {piece.name}
                </h1>
                <p className="text-sm text-ink-secondary mt-1">{piece.subtitle}</p>
                <p className="font-display text-2xl text-amber mt-4">
                  {formatPrice(piece.priceEur)}
                </p>
              </div>

              <p className="text-sm text-ink-secondary leading-relaxed pt-4 hairline-t">
                {piece.description}
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10.5px] uppercase tracking-[0.14em] text-muted">
                    Select Size
                  </span>
                  <Link
                    href="/atelier"
                    className="text-[10.5px] uppercase tracking-[0.14em] text-amber hover:text-bone transition-colors"
                  >
                    Request Atelier Measurements
                  </Link>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {piece.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`py-2.5 text-[10.5px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                          active
                            ? "border-amber text-amber bg-ground-secondary"
                            : "border-hairline text-bone hover:border-bone/50"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
                {selectedSize === "Bespoke" && (
                  <p className="text-xs text-amber bg-ground-secondary border border-hairline p-3">
                    Bespoke commissions include a private consultation with our Head
                    Cutter after order placement.
                  </p>
                )}
              </div>

              <div className="space-y-4 pt-4 hairline-t">
                <div>
                  <label
                    htmlFor="monogram-input"
                    className="block text-[10.5px] uppercase tracking-[0.14em] text-muted mb-2"
                  >
                    Complimentary Interior Monogram (Optional, max 4 initials)
                  </label>
                  <input
                    id="monogram-input"
                    type="text"
                    maxLength={4}
                    value={monogram}
                    onChange={(e) => setMonogram(e.target.value.toUpperCase())}
                    placeholder="e.g. A.D."
                    className="w-full bg-ground-secondary border border-hairline px-3.5 py-2.5 text-xs tracking-[0.2em] uppercase text-bone placeholder:text-muted focus:outline-none focus:border-amber"
                  />
                </div>

                <label className="flex items-center gap-3 cursor-pointer text-xs text-ink-secondary">
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="accent-amber w-4 h-4"
                  />
                  <span>Include Maison Coupe archival cedar &amp; linen box</span>
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 border border-bone text-bone text-[10.5px] uppercase tracking-[0.15em] py-4 hover:border-amber hover:text-amber transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4 text-amber" />
                      Added to Bag
                    </>
                  ) : (
                    "Add to Shopping Bag"
                  )}
                </button>

                <button
                  type="button"
                  aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                  onClick={() => toggleWishlist(piece.id)}
                  className="px-5 border border-hairline hover:border-amber text-bone transition-colors flex items-center justify-center cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 stroke-[1.5] ${saved ? "fill-amber text-amber" : ""}`}
                  />
                </button>
              </div>

              <div className="pt-6 hairline-t space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.14em] text-muted">
                      Atelier Origin
                    </p>
                    <p className="text-bone mt-1">{piece.atelierOrigin}</p>
                  </div>
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.14em] text-muted">
                      Handcraft Duration
                    </p>
                    <p className="text-bone mt-1 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber" />
                      {piece.craftHours} Atelier Hours
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.14em] text-muted">
                    Noble Composition
                  </p>
                  <p className="text-bone mt-1">{piece.fabric}</p>
                  <p className="text-ink-secondary mt-0.5">Lining: {piece.lining}</p>
                </div>

                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.14em] text-muted">
                    Architectural Details
                  </p>
                  <ul className="mt-1.5 space-y-1 text-ink-secondary">
                    {piece.silhouettes.map((detail) => (
                      <li key={detail} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-ground-secondary border border-hairline p-4 flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-amber shrink-0 mt-0.5" />
                  <p className="text-[11px] text-ink-secondary leading-relaxed">
                    <strong className="text-bone">Atelier Care:</strong> {piece.careNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {relatedPieces.length > 0 && (
          <section className="mt-24 pt-16 hairline-t">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.14em] text-teal">
                  Companion Pieces
                </p>
                <h2 className="font-display font-bold tracking-[-0.02em] text-3xl text-bone mt-1">
                  From the Same Wardrobe
                </h2>
              </div>
              <Link
                href="/collections"
                className="text-[10.5px] uppercase tracking-[0.14em] text-ink-secondary hover:text-amber transition-colors"
              >
                View All &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedPieces.map((rel) => (
                <Link key={rel.id} href={`/pieces/${rel.slug}`} className="group block">
                  <div className="aspect-[3/4] rounded-2xl bg-cream border border-white/75 overflow-hidden mb-3">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="text-[10.5px] uppercase tracking-[0.14em] text-teal">
                    {rel.categoryLabel}
                  </p>
                  <h3 className="font-display text-base tracking-[-0.01em] text-bone group-hover:text-amber transition-colors mt-0.5">
                    {rel.name}
                  </h3>
                  <p className="text-xs text-ink-secondary mt-0.5">
                    {formatPrice(rel.priceEur)}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
      <Footer />
    </div>
  );
}
