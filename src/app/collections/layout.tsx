import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Collections — Automne–Hiver 2026",
  description:
    "Explore the complete Maison Coupe Automne–Hiver 2026 Homme & Femme collection: Haute Couture gowns, full-canvas bespoke tailoring, Scottish cashmere, and eveningwear.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
