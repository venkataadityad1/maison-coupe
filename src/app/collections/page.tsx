"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { AUDIENCES, CATEGORIES, GARMENT_PIECES } from "@/data/catalog";
import { AudienceSlug, CategorySlug } from "@/types/maison";
import { PieceCard } from "@/components/PieceCard";
import { Footer } from "@/components/Footer";

type SortOption = "featured" | "price-asc" | "price-desc";

function CollectionsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const paramCategory = (searchParams.get("category") as CategorySlug) || "all";
  const paramAudience = (searchParams.get("audience") as AudienceSlug) || "all";

  const selectedCategory: CategorySlug = CATEGORIES.some(
    (c) => c.slug === paramCategory
  )
    ? paramCategory
    : "all";
  const selectedAudience: AudienceSlug = AUDIENCES.some(
    (a) => a.slug === paramAudience
  )
    ? paramAudience
    : "all";

  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const activeCategoryMeta =
    CATEGORIES.find((c) => c.slug === selectedCategory) ?? CATEGORIES[0];

  const updateUrl = (aud: AudienceSlug, cat: CategorySlug) => {
    const params = new URLSearchParams();
    if (aud !== "all") params.set("audience", aud);
    if (cat !== "all") params.set("category", cat);
    const qs = params.toString();
    router.replace(qs ? `/collections?${qs}` : "/collections", { scroll: false });
  };

  const handleAudienceChange = (slug: AudienceSlug) => {
    updateUrl(slug, selectedCategory);
  };

  const handleCategoryChange = (slug: CategorySlug) => {
    updateUrl(selectedAudience, slug);
  };

  const filteredPieces = (() => {
    let base = GARMENT_PIECES;
    if (selectedAudience !== "all") {
      base = base.filter((p) => p.audience === selectedAudience);
    }
    if (selectedCategory !== "all") {
      base = base.filter((p) => p.category === selectedCategory);
    }

    if (sortBy === "price-asc") {
      return [...base].sort((a, b) => a.priceEur - b.priceEur);
    }
    if (sortBy === "price-desc") {
      return [...base].sort((a, b) => b.priceEur - a.priceEur);
    }
    return base;
  })();

  return (
    <div className="pt-[58px] min-h-screen flex flex-col bg-ground text-bone">
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20 flex-1">
        <div className="pb-10 hairline-b space-y-3">
          <p className="text-[10.5px] uppercase tracking-[0.14em] text-amber">
            Automne–Hiver 2026 &amp; Collection Permanente
          </p>
          <h1 className="font-display font-bold tracking-[-0.03em] text-4xl sm:text-5xl text-bone">
            {selectedAudience === "all"
              ? activeCategoryMeta.label
              : `${selectedAudience} · ${activeCategoryMeta.label}`}
          </h1>
          <p className="text-sm text-ink-secondary max-w-xl">
            {activeCategoryMeta.description}
          </p>
        </div>

        {/* Audience (Homme / Femme) & Category Filter Bar */}
        <div className="py-6 hairline-b space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {AUDIENCES.map((aud) => {
                const active = selectedAudience === aud.slug;
                return (
                  <button
                    key={aud.slug}
                    type="button"
                    onClick={() => handleAudienceChange(aud.slug)}
                    className={`text-[10.5px] uppercase tracking-[0.14em] px-4 py-2 border transition-colors cursor-pointer ${
                      active
                        ? "border-teal text-teal bg-ground-secondary font-medium"
                        : "border-hairline text-ink-secondary hover:text-bone hover:border-bone/40"
                    }`}
                  >
                    {aud.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4">
              <span className="text-[10.5px] uppercase tracking-[0.14em] text-muted">
                {filteredPieces.length}{" "}
                {filteredPieces.length === 1 ? "Creation" : "Creations"}
              </span>

              <select
                aria-label="Sort creations"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-ground-secondary border border-hairline text-[10.5px] uppercase tracking-[0.14em] text-bone px-3.5 py-2 focus:outline-none focus:border-amber cursor-pointer"
              >
                <option value="featured">Curated Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`text-[10.5px] uppercase tracking-[0.14em] px-4 py-2 border transition-colors cursor-pointer ${
                    active
                      ? "border-amber text-amber bg-ground-secondary"
                      : "border-hairline text-ink-secondary hover:text-bone hover:border-bone/40"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredPieces.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <p className="font-display text-2xl text-bone">
              No creations in this exact combination
            </p>
            <button
              type="button"
              onClick={() => router.replace("/collections", { scroll: false })}
              className="border border-bone text-bone text-[10.5px] uppercase tracking-[0.14em] px-6 py-3 hover:border-amber hover:text-amber transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 mt-12">
            {filteredPieces.map((piece) => (
              <PieceCard key={piece.id} piece={piece} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default function CollectionsPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-[58px] min-h-screen bg-ground text-ink-secondary flex items-center justify-center font-display text-xl">
          Loading Maison Delacroix Wardrobe...
        </div>
      }
    >
      <CollectionsContent />
    </Suspense>
  );
}
