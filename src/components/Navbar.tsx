"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useMaison } from "@/context/MaisonContext";

const NAV_LINKS = [
  { href: "/collections", label: "Collections" },
  { href: "/collections?audience=Homme", label: "Homme" },
  { href: "/collections?audience=Femme", label: "Femme" },
  { href: "/maison", label: "La Maison" },
  { href: "/wishlist", label: "Wishlist" },
];

export function Navbar() {
  const pathname = usePathname();
  const { bagCount, wishlist, setIsBagOpen, setIsSearchOpen } = useMaison();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-40 h-[58px] bg-[#FAF8F5]/82 backdrop-blur-[14px] hairline-b"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-full flex items-center justify-between gap-6">
          {/* Display Wordmark at 15px with trailing amber period */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 -ml-1.5 text-bone hover:text-amber transition-colors cursor-pointer"
            >
              <Menu className="w-4 h-4 stroke-[1.5]" />
            </button>

            <Link
              href="/"
              className="font-display text-[15px] font-bold tracking-[-0.02em] uppercase text-bone whitespace-nowrap"
            >
              Maison Delacroix<span className="text-amber">.</span>
            </Link>
          </div>

          {/* Center-Right Uppercase Links at 10.5px */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[10.5px] uppercase tracking-[0.14em] transition-colors ${
                    active ? "text-amber" : "text-ink-secondary hover:text-amber"
                  }`}
                >
                  {item.label}
                  {item.href === "/wishlist" && wishlist.length > 0
                    ? ` (${wishlist.length})`
                    : ""}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="text-[10.5px] uppercase tracking-[0.14em] text-ink-secondary hover:text-amber transition-colors cursor-pointer"
            >
              Search
            </button>

            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="text-[10.5px] uppercase tracking-[0.14em] text-ink-secondary hover:text-amber transition-colors cursor-pointer"
            >
              Bag ({bagCount})
            </button>
          </nav>

          {/* Right: Mobile Bag + Single Pill Button */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="lg:hidden text-[10.5px] uppercase tracking-[0.14em] text-bone hover:text-amber transition-colors cursor-pointer"
            >
              Bag ({bagCount})
            </button>

            <Link
              href="/atelier"
              className="rounded-full border border-hairline px-4 py-1.5 text-[10.5px] uppercase tracking-[0.14em] text-bone hover:border-amber hover:text-amber transition-colors whitespace-nowrap"
            >
              Book Salon
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-ground-secondary h-full p-8 flex flex-col justify-between z-10 border-r border-hairline">
            <div>
              <div className="flex items-center justify-between pb-6 hairline-b">
                <span className="font-display text-[15px] font-bold tracking-[-0.02em] uppercase text-bone">
                  Maison Delacroix<span className="text-amber">.</span>
                </span>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileOpen(false)}
                  className="p-1 text-ink-secondary hover:text-amber cursor-pointer"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>
              <nav className="mt-8 flex flex-col gap-5">
                {[
                  { href: "/collections", label: "All Creations" },
                  { href: "/collections?audience=Homme", label: "Homme (Menswear)" },
                  { href: "/collections?audience=Femme", label: "Femme (Couture)" },
                  { href: "/collections?category=tailoring", label: "Bespoke Tailoring" },
                  { href: "/collections?category=eveningwear", label: "Eveningwear & Smokings" },
                  { href: "/collections?category=haute-couture", label: "Haute Couture" },
                  { href: "/collections?category=knitwear", label: "Cashmere Knitwear" },
                  { href: "/collections?category=accessories", label: "Leather & Silk" },
                  { href: "/atelier", label: "Private Atelier" },
                  { href: "/maison", label: "La Maison" },
                  { href: "/wishlist", label: "Wishlist" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-display text-lg tracking-[-0.02em] text-bone hover:text-amber transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setIsSearchOpen(true);
                  }}
                  className="text-left font-display text-lg tracking-[-0.02em] text-ink-secondary hover:text-amber transition-colors cursor-pointer"
                >
                  Search
                </button>
              </nav>
            </div>
            <div className="pt-6 hairline-t text-[10.5px] tracking-[0.14em] uppercase text-muted">
              18 Place Vendôme · Paris
            </div>
          </div>
        </div>
      )}
    </>
  );
}
