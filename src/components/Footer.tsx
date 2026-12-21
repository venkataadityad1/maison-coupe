"use client";

import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-ground hairline-t text-bone mt-auto">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10.5px] uppercase tracking-[0.14em] text-muted">
        <p>&copy; 2026 Maison Delacroix Paris · Strictly Haute Couture &amp; Sartoria</p>
        <div className="flex items-center gap-6">
          <Link href="/collections" className="hover:text-amber transition-colors">
            Collections
          </Link>
          <Link href="/atelier" className="hover:text-amber transition-colors">
            Private Salons
          </Link>
          <Link href="/maison" className="hover:text-amber transition-colors">
            La Maison
          </Link>
        </div>
      </div>
    </footer>
  );
}
