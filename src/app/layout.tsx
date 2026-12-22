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
  metadataBase: new URL("https://maison-coupe.vercel.app"),
  title: {
    default:
      "Maison Coupe. | Haute Couture & Sartorial Tailoring — Paris & Milano",
    template: "%s | Maison Coupe.",
  },
  description:
    "Founded in 1924 at Place Vendôme. Architectural Haute Couture gowns, full-canvas bespoke tailoring, fine Scottish cashmere, and eveningwear crafted in Paris and Milan.",
  keywords: [
    "Maison Coupe",
    "Haute Couture",
    "Bespoke Tailoring",
    "Place Vendôme",
    "Milan Sartoria",
    "Luxury Fashion",
    "Cashmere",
    "Eveningwear",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://maison-coupe.vercel.app",
    siteName: "Maison Coupe.",
    title: "Maison Coupe. | Haute Couture & Sartorial Tailoring — Paris & Milano",
    description:
      "Architectural Haute Couture gowns, full-canvas bespoke tailoring, and fine Scottish cashmere crafted in Paris and Milan.",
    images: [
      {
        url: "/images/couture-gown.jpg",
        width: 1200,
        height: 1600,
        alt: "Maison Coupe Haute Couture — Place Vendôme",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maison Coupe. | Haute Couture & Sartorial Tailoring",
    description:
      "Architectural Haute Couture gowns and full-canvas bespoke tailoring crafted in Paris and Milan.",
    images: ["/images/couture-gown.jpg"],
  },
  verification: {
    google: "jdNtdT1BSqi3fhnRstnnMYJlysNWxQ5rGRZGCD87wyQ",
  },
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
