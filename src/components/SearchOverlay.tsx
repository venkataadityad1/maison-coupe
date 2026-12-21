"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X, Search } from "lucide-react";
import { useMaison } from "@/context/MaisonContext";
import { GARMENT_PIECES } from "@/data/catalog";

export function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen, formatPrice } = useMaison();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSearchOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const q = query.trim().toLowerCase();
  const results = q
    ? GARMENT_PIECES.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.audience.toLowerCase().includes(q)
      )
    : GARMENT_PIECES.slice(0, 4);

  return (
    <div
      className="fixed inset-0 z-50 bg-ivory/95 backdrop-blur-2xl overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Search Maison Coupe Archive"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-12">
        <div className="flex items-center justify-between pb-6 border-b border-camel/25">
          <div className="flex items-center gap-4 flex-1">
            <Search className="w-5 h-5 text-camel stroke-[1.5]" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search gowns, cashmere, smoking, or ateliers..."
              className="w-full bg-transparent text-lg sm:text-2xl font-display font-light text-cocoon placeholder:text-fawn/60 focus:outline-none"
            />
          </div>
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setIsSearchOpen(false)}
            className="glass-capsule p-2.5 text-cocoon hover:text-camel transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        <div className="mt-8">
          <p className="editorial-label text-fawn mb-6">
            {q
              ? `${results.length} ${results.length === 1 ? "Creation" : "Creations"} Found`
              : "Curated Suggestions"}
          </p>

          {results.length === 0 ? (
            <p className="font-display text-2xl font-light text-dune py-12">
              No creations match &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {results.map((piece) => (
                <Link
                  key={piece.id}
                  href={`/pieces/${piece.slug}`}
                  onClick={() => setIsSearchOpen(false)}
                  className="group block"
                >
                  <div className="aspect-[3/4] rounded-2xl bg-cream overflow-hidden mb-3 border border-white/75 shadow-sm">
                    <img
                      src={piece.image}
                      alt={piece.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="micro-label text-camel">{piece.categoryLabel}</p>
                  <h3 className="font-display text-base font-medium text-cocoon group-hover:text-camel transition-colors mt-1">
                    {piece.name}
                  </h3>
                  <p className="text-xs text-dune mt-0.5">
                    {formatPrice(piece.priceEur)}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
