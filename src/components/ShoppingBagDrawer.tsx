"use client";

import React from "react";
import Link from "next/link";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useMaison } from "@/context/MaisonContext";

export function ShoppingBagDrawer() {
  const {
    cart,
    isBagOpen,
    setIsBagOpen,
    removeFromBag,
    updateQuantity,
    bagSubtotal,
    formatPrice,
  } = useMaison();

  if (!isBagOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-cocoon/35 backdrop-blur-md"
        onClick={() => setIsBagOpen(false)}
      />

      <div className="relative w-full max-w-md glass-strong sm:rounded-3xl h-full flex flex-col z-10 overflow-hidden shadow-2xl">
        <div className="px-7 py-6 border-b border-camel/20 flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-light tracking-[0.04em] uppercase text-cocoon">
              Shopping Bag<span className="text-camel">.</span>
            </h2>
            <p className="micro-label text-fawn mt-1">
              Complimentary White-Glove Courier
            </p>
          </div>
          <button
            type="button"
            aria-label="Close shopping bag"
            onClick={() => setIsBagOpen(false)}
            className="glass-capsule p-2.5 text-cocoon hover:text-camel transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-7 py-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
              <p className="font-display text-2xl font-light text-cocoon">
                Your bag is empty
              </p>
              <p className="text-xs text-dune max-w-xs leading-relaxed">
                Explore our Automne–Hiver 2026 Haute Couture and Sartorial
                Tailoring collections.
              </p>
              <Link
                href="/collections"
                onClick={() => setIsBagOpen(false)}
                className="mt-2 inline-block glass-capsule px-8 py-3.5 font-label text-[11px] font-semibold uppercase tracking-[0.28em] text-cocoon hover:text-camel"
              >
                Explore Creations
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.piece.id}-${item.size}`}
                className="flex gap-4 pb-6 border-b border-camel/15"
              >
                <Link
                  href={`/pieces/${item.piece.slug}`}
                  onClick={() => setIsBagOpen(false)}
                  className="w-20 aspect-[3/4] rounded-2xl bg-cream shrink-0 overflow-hidden border border-white/70 shadow-sm"
                >
                  <img
                    src={item.piece.image}
                    alt={item.piece.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/pieces/${item.piece.slug}`}
                        onClick={() => setIsBagOpen(false)}
                        className="font-display text-base font-medium text-cocoon hover:text-camel transition-colors leading-snug"
                      >
                        {item.piece.name}
                      </Link>
                      <button
                        type="button"
                        aria-label={`Remove ${item.piece.name}`}
                        onClick={() => removeFromBag(item.piece.id, item.size)}
                        className="text-fawn hover:text-camel transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
                      </button>
                    </div>

                    <p className="font-label text-[10px] uppercase tracking-[0.2em] text-fawn mt-1">
                      Size: {item.size}
                    </p>
                    {item.monogram && (
                      <p className="text-[11px] text-camel mt-0.5">
                        Monogram: {item.monogram}
                      </p>
                    )}
                    {item.giftWrap && (
                      <p className="text-[11px] text-mocha mt-1">
                        • Archival garment box included
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center glass-capsule px-1 py-0.5">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          updateQuantity(item.piece.id, item.size, item.quantity - 1)
                        }
                        className="p-1.5 text-dune hover:text-camel cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs text-cocoon">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateQuantity(item.piece.id, item.size, item.quantity + 1)
                        }
                        className="p-1.5 text-dune hover:text-camel cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-xs font-medium tracking-wide text-cocoon">
                      {formatPrice(item.piece.priceEur * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="px-7 py-6 border-t border-camel/20 bg-ivory/80 space-y-4">
            <div className="flex items-center justify-between">
              <span className="editorial-label text-fawn">Subtotal</span>
              <span className="font-display text-2xl text-cocoon">
                {formatPrice(bagSubtotal)}
              </span>
            </div>
            <p className="text-[11px] text-fawn">
              Includes insured white-glove courier delivery and bespoke garment care kit.
            </p>
            <Link
              href="/checkout"
              onClick={() => setIsBagOpen(false)}
              className="block w-full text-center rounded-full bg-cocoon text-ivory font-label text-[11px] font-semibold uppercase tracking-[0.28em] py-4 hover:bg-camel transition-colors"
            >
              Proceed to Private Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
