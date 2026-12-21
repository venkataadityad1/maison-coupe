import type { Metadata } from "next";
import { Syne, Sora } from "next/font/google";
import "./globals.css";
import { MaisonProvider } from "@/context/MaisonContext";
import { Navbar } from "@/components/Navbar";
import { ShoppingBagDrawer } from "@/components/ShoppingBagDrawer";
import { SearchOverlay } from "@/components/SearchOverlay";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: "Maison Delacroix. | Haute Couture & Sartorial Tailoring — Paris & Milano",
  description:
    "Founded in 1924 at Place Vendôme. Architectural Haute Couture gowns, full-canvas bespoke tailoring, fine Scottish cashmere, and eveningwear crafted in Paris and Milan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${sora.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-ground text-bone">
        <MaisonProvider>
          <Navbar />
          <ShoppingBagDrawer />
          <SearchOverlay />
          <main className="flex-1">{children}</main>
        </MaisonProvider>
      </body>
    </html>
  );
}
