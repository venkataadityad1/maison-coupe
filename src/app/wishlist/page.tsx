"use client";

import React from "react";
import Link from "next/link";
import { useMaison } from "@/context/MaisonContext";
import { GARMENT_PIECES } from "@/data/catalog";
import { PieceCard } from "@/components/PieceCard";
import { Footer } from "@/components/Footer";

export default function WishlistPage() {
  const { wishlist } = useMaison();
  const savedPieces = GARMENT_PIECES.filter((p) => wishlist.includes(p.id));

  return (
    <div className="pt-[58px] min-h-screen flex flex-col bg-ground text-bone">
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20 flex-1">
        <div className="pb-10 hairline-b space-y-2">
          <p className="text-[10.5px] uppercase tracking-[0.14em] text-amber">
            Private Selection
          </p>
          <h1 className="font-display font-bold tracking-[-0.03em] text-4xl sm:text-5xl text-bone">
            Saved Wardrobe
          </h1>
          <p className="text-sm text-ink-secondary">
            {savedPieces.length}{" "}
            {savedPieces.length === 1 ? "creation saved" : "creations saved"} for
            your private salon review.
          </p>
        </div>

        {savedPieces.length === 0 ? (
          <div className="py-24 text-center space-y-5">
            <p className="font-display text-2xl text-bone">
              Your private wishlist is currently empty
            </p>
            <p className="text-xs text-ink-secondary max-w-md mx-auto leading-relaxed">
              Select the heart icon on any Haute Couture gown, bespoke coat, or
              evening piece to curate your personal dossier.
            </p>
            <Link
              href="/collections"
              className="inline-block border border-bone text-bone text-[10.5px] uppercase tracking-[0.14em] px-8 py-4 hover:border-amber hover:text-amber transition-colors"
            >
              Explore the Wardrobe
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 mt-12">
            {savedPieces.map((piece) => (
              <PieceCard key={piece.id} piece={piece} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
