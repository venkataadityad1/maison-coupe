"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useMaison } from "@/context/MaisonContext";
import { CURRENCIES } from "@/data/catalog";
import { CurrencyCode } from "@/types/maison";

const NAV_LINKS = [
  { href: "/collections", label: "Collections" },
  { href: "/collections?audience=Homme", label: "Homme" },
  { href: "/collections?audience=Femme", label: "Femme" },
  { href: "/maison", label: "La Maison" },
  { href: "/wishlist", label: "Wishlist" },
];

export function Navbar() {
  const pathname = usePathname();
  const {
    bagCount,
    wishlist,
    currency,
    setCurrency,
    user,
    setIsBagOpen,
    setIsSearchOpen,
  } = useMaison();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 py-4 px-4 sm:px-8 pointer-events-none">
        <div className="max-w-[1440px] mx-auto glass-capsule px-5 sm:px-8 py-3 rounded-[32px] flex items-center justify-between gap-4 pointer-events-auto">
          {/* Left: Mobile Menu + Brand Wordmark */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden glass-capsule p-2 text-cocoon hover:text-camel transition-colors cursor-pointer"
            >
              <Menu className="w-4 h-4 stroke-[1.5]" />
            </button>

            <Link
              href="/"
              className="font-display text-lg sm:text-xl font-semibold tracking-[0.22em] uppercase text-cocoon whitespace-nowrap"
            >
              Maison Coupe<span className="text-camel">.</span>
            </Link>
          </div>

          {/* Center-Right: Uppercase Josefin Sans Links */}
          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative font-label text-[11px] font-semibold uppercase tracking-[0.28em] transition-colors ${
                    active ? "text-camel" : "text-cocoon hover:text-camel"
                  }`}
                >
                  {item.label}
                  {item.href === "/wishlist" && wishlist.length > 0
                    ? ` (${wishlist.length})`
                    : ""}
                  <span
                    className={`absolute left-0 -bottom-1 h-px w-full bg-camel transition-transform duration-300 origin-left ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}

            <Link
              href="/profile"
              className={`group relative font-label text-[11px] font-semibold uppercase tracking-[0.28em] transition-colors ${
                pathname === "/profile"
                  ? "text-camel"
                  : "text-cocoon hover:text-camel"
              }`}
            >
              {user ? user.fullName.split(" ")[0] : "Profile"}
              <span
                className={`absolute left-0 -bottom-1 h-px w-full bg-camel transition-transform duration-300 origin-left ${
                  pathname === "/profile"
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>

            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="font-label text-[11px] font-semibold uppercase tracking-[0.28em] text-dune hover:text-camel transition-colors cursor-pointer"
            >
              Search
            </button>

            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="font-label text-[11px] font-semibold uppercase tracking-[0.28em] text-dune hover:text-camel transition-colors cursor-pointer"
            >
              Bag ({bagCount})
            </button>
          </nav>

          {/* Right: Currency Pill + Mobile Bag + Book Salon Capsule */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <label htmlFor="nav-currency" className="sr-only">
              Select Currency
            </label>
            <select
              id="nav-currency"
              aria-label="Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-ivory/70 border border-camel/30 rounded-full px-3 py-1.5 font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-cocoon hover:border-camel focus:outline-none cursor-pointer"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code} className="bg-ivory text-cocoon">
                  {c.code}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="lg:hidden font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-cocoon hover:text-camel transition-colors cursor-pointer"
            >
              Bag ({bagCount})
            </button>

            <Link
              href="/atelier"
              className="glass-capsule px-4 sm:px-5 py-1.5 font-label text-[10px] font-semibold uppercase tracking-[0.26em] text-cocoon hover:text-camel whitespace-nowrap"
            >
              Book Salon
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Ivory Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden bg-ivory flex flex-col justify-between p-8">
          <div className="flex items-center justify-between pb-6 border-b border-camel/20">
            <span className="font-display text-lg font-semibold tracking-[0.24em] uppercase text-cocoon">
              Maison Coupe<span className="text-camel">.</span>
            </span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="glass-capsule p-2.5 text-cocoon hover:text-camel cursor-pointer"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          <nav className="flex flex-col items-center gap-6 my-auto">
            {[
              { href: "/collections", label: "Collections" },
              { href: "/collections?audience=Homme", label: "Homme" },
              { href: "/collections?audience=Femme", label: "Femme" },
              { href: "/atelier", label: "Private Atelier" },
              { href: "/maison", label: "La Maison" },
              { href: "/wishlist", label: "Wishlist" },
              {
                href: "/profile",
                label: user
                  ? `Profile (${user.fullName.split(" ")[0]})`
                  : "Client Profile",
              },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-3xl font-light tracking-[0.04em] text-cocoon hover:text-camel transition-colors"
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
              className="font-display text-3xl font-light tracking-[0.04em] text-fawn hover:text-camel transition-colors cursor-pointer"
            >
              Search
            </button>
          </nav>

          <div className="pt-6 border-t border-camel/20 text-center micro-label text-fawn">
            18 Place Vendôme · Paris &amp; Milano
          </div>
        </div>
      )}
    </>
  );
}
