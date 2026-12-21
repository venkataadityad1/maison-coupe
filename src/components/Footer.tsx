"use client";

import React from "react";
import Link from "next/link";
import { useMaison } from "@/context/MaisonContext";
import { CURRENCIES } from "@/data/catalog";
import { CurrencyCode } from "@/types/maison";

export function Footer() {
  const { currency, setCurrency } = useMaison();

  return (
    <footer className="bg-cocoon text-aurora border-t border-camel/20 mt-auto relative z-10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left space-y-1">
          <p className="font-display text-lg tracking-[0.26em] uppercase text-ivory">
            Maison Coupe<span className="text-taupe">.</span>
          </p>
          <p className="editorial-label text-aurora/75">
            &copy; 2026 Maison Coupe Paris · Strictly Haute Couture &amp; Sartoria
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 editorial-label text-aurora/85">
          <Link href="/collections" className="hover:text-ivory transition-colors">
            Collections
          </Link>
          <Link href="/atelier" className="hover:text-ivory transition-colors">
            Private Salons
          </Link>
          <Link href="/maison" className="hover:text-ivory transition-colors">
            La Maison
          </Link>
          <Link href="/profile" className="hover:text-ivory transition-colors">
            Profile
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-aurora/65">Currency:</span>
            <select
              aria-label="Footer Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-cocoon border border-aurora/35 rounded-full px-3 py-1 font-label text-[10px] tracking-[0.2em] text-ivory focus:outline-none focus:border-taupe cursor-pointer"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code} className="bg-cocoon text-ivory">
                  {c.code}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
}
