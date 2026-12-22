import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Private Salons — Paris, Milan & London",
  description:
    "Book a confidential Haute Couture or bespoke tailoring consultation at Maison Coupe salons in Paris Place Vendôme, Milan Via Montenapoleone, or London Mayfair.",
  alternates: { canonical: "/atelier" },
};

export default function AtelierLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
