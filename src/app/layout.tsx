import type { Metadata } from "next";
import { Cormorant_Garamond, Josefin_Sans, DM_Sans } from "next/font/google";
import "./globals.css";
import { MaisonProvider } from "@/context/MaisonContext";
import { Navbar } from "@/components/Navbar";
import { ShoppingBagDrawer } from "@/components/ShoppingBagDrawer";
import { SearchOverlay } from "@/components/SearchOverlay";
import { SilkBackdrop } from "@/components/SilkBackdrop";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-josefin",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Maison Coupe. | Haute Couture & Sartorial Tailoring — Paris & Milano",
  description:
    "Founded in 1924 at Place Vendôme. Architectural Haute Couture gowns, full-canvas bespoke tailoring, fine Scottish cashmere, and eveningwear crafted in Paris and Milan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${josefin.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-cocoon relative">
        {/* Fixed Full-Viewport Flowing Silk Backdrop */}
        <SilkBackdrop />

        <MaisonProvider>
          <Navbar />
          <ShoppingBagDrawer />
          <SearchOverlay />
          <main className="flex-1 relative z-10">{children}</main>
        </MaisonProvider>
      </body>
    </html>
  );
}
