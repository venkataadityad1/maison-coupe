import React from "react";
import { notFound } from "next/navigation";
import { GARMENT_PIECES } from "@/data/catalog";
import { PieceDetailClient } from "@/components/PieceDetailClient";

export function generateStaticParams() {
  return GARMENT_PIECES.map((piece) => ({
    slug: piece.slug,
  }));
}

export default async function PiecePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const piece = GARMENT_PIECES.find((p) => p.slug === slug);

  if (!piece) {
    notFound();
  }

  const relatedPieces = GARMENT_PIECES.filter(
    (p) => p.id !== piece.id
  ).slice(0, 4);

  return <PieceDetailClient piece={piece} relatedPieces={relatedPieces} />;
}
