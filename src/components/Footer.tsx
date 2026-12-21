"use client";

import React from "react";
import Link from "next/link";
import { useMaison } from "@/context/MaisonContext";
import { CURRENCIES } from "@/data/catalog";
import { CurrencyCode } from "@/types/maison";

export function Footer() {
  const { currency, setCurrency } = useMaison();

  return (
    <footer className="bg-ground hairline-t text-bone mt-auto">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10.5px] uppercase tracking-[0.14em] text-muted">
        <p>&copy; 2026 Maison Coupe Paris · Strictly Haute Couture &amp; Sartoria</p>
        <div className="flex flex-wrap items-center gap-6">
          <Link href="/collections" className="hover:text-amber transition-colors">
            Collections
          </Link>
          <Link href="/atelier" className="hover:text-amber transition-colors">
            Private Salons
          </Link>
          <Link href="/maison" className="hover:text-amber transition-colors">
            La Maison
          </Link>
          <Link href="/profile" className="hover:text-amber transition-colors">
            Profile
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-muted">Currency:</span>
            <select
              aria-label="Footer Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-ground border border-hairline px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-bone focus:outline-none focus:border-amber cursor-pointer"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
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
