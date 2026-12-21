"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { GarmentPiece } from "@/types/maison";
import { useMaison } from "@/context/MaisonContext";

interface PieceCardProps {
  piece: GarmentPiece;
}

export function PieceCard({ piece }: PieceCardProps) {
  const { isWishlisted, toggleWishlist, formatPrice } = useMaison();
  const saved = isWishlisted(piece.id);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-cream border border-white/75 shadow-[0_16px_40px_rgba(61,36,16,0.08)]">
        <Link href={`/pieces/${piece.slug}`} className="block w-full h-full">
          <img
            src={piece.image}
            alt={`${piece.name} — ${piece.subtitle}`}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cocoon/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </Link>

        {piece.badge && (
          <span className="absolute top-3.5 left-3.5 glass-capsule px-3 py-1 font-label text-[9.5px] font-semibold uppercase tracking-[0.22em] text-cocoon">
            {piece.badge}
          </span>
        )}

        <button
          type="button"
          aria-label={
            saved
              ? `Remove ${piece.name} from wishlist`
              : `Save ${piece.name} to wishlist`
          }
          onClick={() => toggleWishlist(piece.id)}
          className="absolute top-3.5 right-3.5 w-8 h-8 glass-capsule flex items-center justify-center text-cocoon hover:text-camel cursor-pointer"
        >
          <Heart
            className={`w-3.5 h-3.5 stroke-[1.5] ${
              saved ? "fill-camel text-camel" : ""
            }`}
          />
        </button>

        {/* Hover-only Frosted Inspect Pill */}
        <Link
          href={`/pieces/${piece.slug}`}
          className="absolute inset-x-4 bottom-4 glass-strong rounded-full px-4 py-2 flex items-center justify-between opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
        >
          <span className="font-label text-[9.5px] font-semibold uppercase tracking-[0.24em] text-cocoon">
            Inspect Creation
          </span>
          <span className="font-label text-[10px] font-semibold text-camel">
            &rarr;
          </span>
        </Link>
      </div>

      <div className="pt-3.5 px-1 flex flex-col gap-1">
        <div className="flex items-center justify-between font-label text-[10px] uppercase tracking-[0.2em] text-fawn">
          <span className="text-mocha">
            {piece.audience} · {piece.categoryLabel}
          </span>
          <span>{piece.atelierOrigin.split(" — ")[0]}</span>
        </div>
        <Link
          href={`/pieces/${piece.slug}`}
          className="font-display text-lg font-medium text-cocoon group-hover:text-camel transition-colors leading-snug"
        >
          {piece.name}
        </Link>
        <p className="text-xs text-dune/80 line-clamp-1">{piece.subtitle}</p>
        <p className="font-label text-[11px] font-semibold tracking-[0.16em] text-camel mt-0.5">
          {formatPrice(piece.priceEur)}
        </p>
      </div>
    </article>
  );
}
