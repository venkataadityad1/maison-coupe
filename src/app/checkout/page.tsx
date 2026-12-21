"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { useMaison } from "@/context/MaisonContext";
import { Footer } from "@/components/Footer";

export default function CheckoutPage() {
  const { cart, bagSubtotal, clearBag, currency, formatPrice, recordOrder, user } =
    useMaison();
  const [deliveryMethod, setDeliveryMethod] = useState<"courier" | "salon">(
    "courier"
  );
  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("France");
  const [orderRef, setOrderRef] = useState<string | null>(null);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `MD-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    recordOrder({
      orderRef: ref,
      deliveryMethod,
      fullName: fullName.trim() || user?.fullName || "Valued Client",
      email: email.trim() || user?.email || "",
      address: deliveryMethod === "courier" ? address.trim() : "Private Salon Collection",
      city: deliveryMethod === "courier" ? city.trim() : "",
      country: deliveryMethod === "courier" ? country.trim() : "",
      currency,
      totalEur: bagSubtotal,
      items: cart,
    });
    setOrderRef(ref);
    clearBag();
  };

  if (orderRef) {
    return (
      <div className="pt-[58px] min-h-screen flex flex-col bg-ground text-bone">
        <div className="max-w-2xl mx-auto px-5 py-20 text-center space-y-6 flex-1">
          <CheckCircle2 className="w-12 h-12 text-amber mx-auto stroke-[1.5]" />
          <p className="text-[10.5px] uppercase tracking-[0.14em] text-amber">
            Commission Confirmed
          </p>
          <h1 className="font-display font-bold tracking-[-0.03em] text-4xl text-bone">
            Thank You, {fullName || "Valued Client"}
          </h1>
          <p className="text-sm text-ink-secondary leading-relaxed">
            Your Maison Coupe order has been registered with our Place
            Vendôme concierge. An archival dossier has been dispatched to{" "}
            <span className="text-bone">{email}</span>.
          </p>
          <div className="bg-ground-secondary p-6 border border-hairline text-xs uppercase tracking-[0.14em] text-amber">
            Order Reference: {orderRef}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/profile"
              className="inline-block border border-amber bg-amber/10 text-amber text-[10.5px] uppercase tracking-[0.14em] px-8 py-4 hover:bg-amber hover:text-ground transition-colors"
            >
              Track Order in Profile
            </Link>
            <Link
              href="/collections"
              className="inline-block border border-bone text-bone text-[10.5px] uppercase tracking-[0.14em] px-8 py-4 hover:border-amber hover:text-amber transition-colors"
            >
              Return to Collections
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="pt-[58px] min-h-screen flex flex-col bg-ground text-bone">
        <div className="max-w-xl mx-auto px-5 py-24 text-center space-y-5 flex-1">
          <h1 className="font-display text-3xl text-bone">
            Your Shopping Bag is Empty
          </h1>
          <p className="text-sm text-ink-secondary">
            Add a creation from our Automne–Hiver 2026 collection to proceed to
            private checkout.
          </p>
          <Link
            href="/collections"
            className="inline-block border border-bone text-bone text-[10.5px] uppercase tracking-[0.14em] px-8 py-4 hover:border-amber hover:text-amber transition-colors"
          >
            Explore Creations
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="pt-[58px] min-h-screen flex flex-col bg-ground text-bone">
      <div className="max-w-[1320px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20 flex-1">
        <div className="pb-8 hairline-b flex items-center justify-between">
          <div>
            <p className="text-[10.5px] uppercase tracking-[0.14em] text-amber">
              Encrypted Private Client Checkout
            </p>
            <h1 className="font-display font-bold tracking-[-0.03em] text-3xl sm:text-4xl text-bone mt-1">
              Order Dossier
            </h1>
          </div>
          <Lock className="w-5 h-5 text-teal stroke-[1.5]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-10">
          <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-[10.5px] uppercase tracking-[0.14em] text-muted">
                1. Delivery Preference
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod("courier")}
                  className={`p-4 text-left border transition-colors cursor-pointer ${
                    deliveryMethod === "courier"
                      ? "border-amber bg-ground-secondary"
                      : "border-hairline hover:border-bone/40"
                  }`}
                >
                  <p className="text-xs font-medium text-bone">
                    White-Glove Insured Courier
                  </p>
                  <p className="text-[11px] text-ink-secondary mt-1">
                    Complimentary worldwide delivery in cedar archival box.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod("salon")}
                  className={`p-4 text-left border transition-colors cursor-pointer ${
                    deliveryMethod === "salon"
                      ? "border-amber bg-ground-secondary"
                      : "border-hairline hover:border-bone/40"
                  }`}
                >
                  <p className="text-xs font-medium text-bone">
                    Private Salon Collection
                  </p>
                  <p className="text-[11px] text-ink-secondary mt-1">
                    Collect with final fitting in Paris, Milan, or London.
                  </p>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-[10.5px] uppercase tracking-[0.14em] text-muted">
                2. Client Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name"
                  className="bg-ground-secondary border border-hairline px-4 py-3 text-xs text-bone placeholder:text-muted focus:outline-none focus:border-amber"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="bg-ground-secondary border border-hairline px-4 py-3 text-xs text-bone placeholder:text-muted focus:outline-none focus:border-amber"
                />
              </div>

              {deliveryMethod === "courier" && (
                <div className="space-y-4">
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street Address & Residence"
                    className="w-full bg-ground-secondary border border-hairline px-4 py-3 text-xs text-bone placeholder:text-muted focus:outline-none focus:border-amber"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City & Postal Code"
                      className="bg-ground-secondary border border-hairline px-4 py-3 text-xs text-bone placeholder:text-muted focus:outline-none focus:border-amber"
                    />
                    <input
                      type="text"
                      required
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="Country"
                      className="bg-ground-secondary border border-hairline px-4 py-3 text-xs text-bone placeholder:text-muted focus:outline-none focus:border-amber"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="bg-ground-secondary border border-hairline p-4 flex items-center gap-3 text-xs text-ink-secondary">
              <ShieldCheck className="w-4 h-4 text-amber shrink-0" />
              <span>
                Bespoke and Couture pieces include complimentary alterations at
                any Maison Coupe salon.
              </span>
            </div>

            <button
              type="submit"
              className="w-full border border-bone text-bone text-[10.5px] uppercase tracking-[0.15em] py-4 hover:border-amber hover:text-amber transition-colors cursor-pointer"
            >
              Confirm Commission — {formatPrice(bagSubtotal)}
            </button>
          </form>

          <aside className="lg:col-span-5 bg-ground-secondary p-6 sm:p-8 border border-hairline h-fit space-y-6">
            <h2 className="text-[10.5px] uppercase tracking-[0.14em] text-muted pb-4 hairline-b">
              Selected Creations ({cart.length})
            </h2>

            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={`${item.piece.id}-${item.size}`}
                  className="flex gap-4 pb-4 hairline-b"
                >
                  <img
                    src={item.piece.image}
                    alt={item.piece.name}
                    className="w-16 aspect-[3/4] object-cover bg-ground border border-hairline"
                  />
                  <div className="flex-1 text-xs">
                    <p className="font-display text-sm text-bone">
                      {item.piece.name}
                    </p>
                    <p className="text-ink-secondary mt-0.5">
                      Size: {item.size} · Qty: {item.quantity}
                    </p>
                    {item.monogram && (
                      <p className="text-amber mt-0.5">
                        Monogram: {item.monogram}
                      </p>
                    )}
                  </div>
                  <p className="text-xs font-medium text-bone">
                    {formatPrice(item.piece.priceEur * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-ink-secondary">
                <span>White-Glove Courier</span>
                <span>Complimentary</span>
              </div>
              <div className="flex justify-between text-ink-secondary">
                <span>Archival Cedar Packaging</span>
                <span>Included</span>
              </div>
              <div className="flex justify-between pt-3 hairline-t font-display text-xl text-bone">
                <span>Total</span>
                <span className="text-amber">{formatPrice(bagSubtotal)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
}
