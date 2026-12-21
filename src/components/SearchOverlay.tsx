"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useMaison } from "@/context/MaisonContext";
import { GARMENT_PIECES } from "@/data/catalog";

export function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen, formatPrice } = useMaison();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSearchOpen(false);
    };
    if (isSearchOpen) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const q = query.trim().toLowerCase();
  const results = q
    ? GARMENT_PIECES.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q)
      )
    : GARMENT_PIECES.slice(0, 4);

  return (
    <div className="fixed inset-0 z-50 bg-ground/95 backdrop-blur-md flex flex-col">
      <div className="max-w-[1200px] w-full mx-auto px-6 sm:px-10 py-8">
        <div className="flex items-center justify-between pb-6 hairline-b">
          <div className="flex items-center gap-4 flex-1">
            <Search className="w-5 h-5 text-amber stroke-[1.5]" />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search couture gowns, cashmere, tuxedo, silk..."
              className="w-full bg-transparent font-display text-xl sm:text-2xl tracking-[-0.02em] text-bone placeholder:text-muted focus:outline-none"
            />
          </div>
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setIsSearchOpen(false)}
            className="p-2 text-ink-secondary hover:text-amber cursor-pointer"
          >
            <X className="w-6 h-6 stroke-[1.5]" />
          </button>
        </div>

        <div className="mt-8">
          <p className="text-[10.5px] uppercase tracking-[0.14em] text-muted mb-6">
            {q ? `${results.length} Creations Found` : "Curated Suggestions"}
          </p>

          {results.length === 0 ? (
            <p className="font-display text-xl text-ink-secondary py-12">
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
                  <div className="aspect-[3/4] bg-ground-secondary overflow-hidden mb-3 border border-hairline">
                    <img
                      src={piece.image}
                      alt={piece.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="text-[10.5px] uppercase tracking-[0.14em] text-amber">
                    {piece.categoryLabel}
                  </p>
                  <h3 className="font-display text-sm tracking-[-0.01em] text-bone group-hover:text-amber transition-colors mt-1">
                    {piece.name}
                  </h3>
                  <p className="text-xs text-ink-secondary mt-1">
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
