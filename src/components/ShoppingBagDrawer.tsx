"use client";

import React from "react";
import Link from "next/link";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useMaison } from "@/context/MaisonContext";
import { formatEur } from "@/data/catalog";

export function ShoppingBagDrawer() {
  const {
    cart,
    isBagOpen,
    setIsBagOpen,
    removeFromBag,
    updateQuantity,
    bagSubtotal,
  } = useMaison();

  if (!isBagOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs"
        onClick={() => setIsBagOpen(false)}
      />

      <div className="relative w-full max-w-md bg-ground-secondary h-full flex flex-col z-10 border-l border-hairline">
        <div className="px-6 py-5 hairline-b flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg tracking-[-0.02em] uppercase text-bone">
              Shopping Bag<span className="text-amber">.</span>
            </h2>
            <p className="text-[10.5px] tracking-[0.14em] uppercase text-muted mt-0.5">
              Complimentary White-Glove Courier
            </p>
          </div>
          <button
            type="button"
            aria-label="Close shopping bag"
            onClick={() => setIsBagOpen(false)}
            className="p-2 text-ink-secondary hover:text-amber transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
              <p className="font-display text-xl tracking-[-0.02em] text-bone">
                Your bag is empty
              </p>
              <p className="text-xs text-ink-secondary max-w-xs leading-relaxed">
                Explore our Automne–Hiver 2026 Haute Couture and Sartorial
                Tailoring collections.
              </p>
              <Link
                href="/collections"
                onClick={() => setIsBagOpen(false)}
                className="mt-2 inline-block border border-hairline text-bone text-[10.5px] uppercase tracking-[0.14em] px-7 py-3.5 hover:border-amber hover:text-amber transition-colors"
              >
                Explore Creations
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.piece.id}-${item.size}`}
                className="flex gap-4 pb-6 hairline-b"
              >
                <Link
                  href={`/pieces/${item.piece.slug}`}
                  onClick={() => setIsBagOpen(false)}
                  className="w-20 aspect-[3/4] bg-ground shrink-0 overflow-hidden border border-hairline"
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
                        className="font-display text-sm tracking-[-0.01em] text-bone hover:text-amber transition-colors leading-snug"
                      >
                        {item.piece.name}
                      </Link>
                      <button
                        type="button"
                        aria-label={`Remove ${item.piece.name}`}
                        onClick={() => removeFromBag(item.piece.id, item.size)}
                        className="text-muted hover:text-amber transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
                      </button>
                    </div>

                    <p className="text-[10.5px] uppercase tracking-[0.14em] text-ink-secondary mt-1">
                      Size: {item.size}
                    </p>
                    {item.monogram && (
                      <p className="text-[10.5px] text-amber mt-0.5">
                        Monogram: {item.monogram}
                      </p>
                    )}
                    {item.giftWrap && (
                      <p className="text-[10.5px] text-teal mt-1">
                        • Archival garment box included
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center hairline-all">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          updateQuantity(item.piece.id, item.size, item.quantity - 1)
                        }
                        className="p-1.5 text-ink-secondary hover:text-amber cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs text-bone">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateQuantity(item.piece.id, item.size, item.quantity + 1)
                        }
                        className="p-1.5 text-ink-secondary hover:text-amber cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-xs font-medium tracking-wide text-bone">
                      {formatEur(item.piece.priceEur * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="px-6 py-6 hairline-t bg-ground space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] uppercase tracking-[0.14em] text-ink-secondary">
                Subtotal
              </span>
              <span className="font-display text-xl text-bone">
                {formatEur(bagSubtotal)}
              </span>
            </div>
            <p className="text-[11px] text-muted">
              Includes insured white-glove courier delivery and bespoke garment care kit.
            </p>
            <Link
              href="/checkout"
              onClick={() => setIsBagOpen(false)}
              className="block w-full text-center border border-bone text-bone text-[10.5px] uppercase tracking-[0.15em] py-4 hover:border-amber hover:text-amber transition-colors"
            >
              Proceed to Private Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
