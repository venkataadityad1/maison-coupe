"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { GarmentPiece } from "@/types/maison";
import { formatEur } from "@/data/catalog";
import { useMaison } from "@/context/MaisonContext";

interface PieceCardProps {
  piece: GarmentPiece;
}

export function PieceCard({ piece }: PieceCardProps) {
  const { isWishlisted, toggleWishlist } = useMaison();
  const saved = isWishlisted(piece.id);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-ground-secondary border border-hairline">
        <Link href={`/pieces/${piece.slug}`} className="block w-full h-full">
          <img
            src={piece.image}
            alt={`${piece.name} — ${piece.subtitle}`}
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        {piece.badge && (
          <span className="absolute top-3.5 left-3.5 bg-ground/85 backdrop-blur-xs text-amber text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border border-hairline">
            {piece.badge}
          </span>
        )}

        <button
          type="button"
          aria-label={saved ? `Remove ${piece.name} from wishlist` : `Save ${piece.name} to wishlist`}
          onClick={() => toggleWishlist(piece.id)}
          className="absolute top-3.5 right-3.5 w-8 h-8 flex items-center justify-center bg-ground/85 backdrop-blur-xs text-bone hover:text-amber transition-colors border border-hairline cursor-pointer"
        >
          <Heart
            className={`w-3.5 h-3.5 stroke-[1.5] ${saved ? "fill-amber text-amber" : ""}`}
          />
        </button>
      </div>

      <div className="pt-4 flex flex-col gap-1">
        <div className="flex items-center justify-between text-[10.5px] uppercase tracking-[0.14em] text-ink-secondary">
          <span className="text-teal">
            {piece.audience} · {piece.categoryLabel}
          </span>
          <span>{piece.atelierOrigin.split(" — ")[0]}</span>
        </div>

        <Link
          href={`/pieces/${piece.slug}`}
          className="font-display text-base sm:text-lg tracking-[-0.02em] text-bone group-hover:text-amber transition-colors leading-snug mt-0.5"
        >
          {piece.name}
        </Link>

        <p className="text-xs text-muted line-clamp-1">{piece.subtitle}</p>

        <p className="text-xs tracking-[0.08em] text-bone mt-1 font-medium">
          {formatEur(piece.priceEur)}
        </p>
      </div>
    </article>
  );
}
