import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GARMENT_PIECES } from "@/data/catalog";
import { PieceDetailClient } from "@/components/PieceDetailClient";

export function generateStaticParams() {
  return GARMENT_PIECES.map((piece) => ({
    slug: piece.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const piece = GARMENT_PIECES.find((p) => p.slug === slug);

  if (!piece) {
    return {
      title: "Creation Not Found",
    };
  }

  return {
    title: piece.name,
    description: `${piece.subtitle} — ${piece.description}`,
    alternates: {
      canonical: `/pieces/${piece.slug}`,
    },
    openGraph: {
      title: `${piece.name} | Maison Coupe.`,
      description: piece.subtitle,
      url: `https://maison-coupe.vercel.app/pieces/${piece.slug}`,
      images: [
        {
          url: piece.image,
          alt: `${piece.name} — ${piece.subtitle}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${piece.name} | Maison Coupe.`,
      description: piece.subtitle,
      images: [piece.image],
    },
  };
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: piece.name,
    description: piece.description,
    image: `https://maison-coupe.vercel.app${piece.image}`,
    sku: piece.id.toUpperCase(),
    brand: {
      "@type": "Brand",
      name: "Maison Coupe",
    },
    category: piece.categoryLabel,
    material: piece.fabric,
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: piece.priceEur,
      availability: "https://schema.org/InStock",
      url: `https://maison-coupe.vercel.app/pieces/${piece.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PieceDetailClient piece={piece} relatedPieces={relatedPieces} />
    </>
  );
}
