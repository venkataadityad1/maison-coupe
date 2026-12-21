"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Heart,
  LogOut,
  Package,
  Search,
  User,
} from "lucide-react";
import { useMaison } from "@/context/MaisonContext";
import {
  CURRENCIES,
  GARMENT_PIECES,
  SALONS,
} from "@/data/catalog";
import { CurrencyCode, OrderStatus } from "@/types/maison";
import { PieceCard } from "@/components/PieceCard";
import { Footer } from "@/components/Footer";

type ProfileTab = "orders" | "wishlist" | "account";

const ORDER_STAGES: OrderStatus[] = [
  "Commission Registered",
  "Atelier Cutting & Basting",
  "Final Fitting & Pressing",
  "Dispatched / Ready for Collection",
];

export default function ProfilePage() {
  const {
    user,
    orders,
    wishlist,
    currency,
    setCurrency,
    formatPrice,
    createAccount,
    updateProfile,
    signOut,
  } = useMaison();

  const [activeTab, setActiveTab] = useState<ProfileTab>("orders");

  // Create Account form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredSalon, setPreferredSalon] = useState(SALONS[0].id);
  const [preferredCurrency, setPreferredCurrency] =
    useState<CurrencyCode>(currency);

  // Edit Account form state
  const [editSaved, setEditSaved] = useState(false);

  // Order lookup state
  const [lookupRef, setLookupRef] = useState("");

  const savedPieces = GARMENT_PIECES.filter((p) => wishlist.includes(p.id));

  const trimmedLookup = lookupRef.trim().toLowerCase();
  const displayedOrders = trimmedLookup
    ? orders.filter((o) => o.orderRef.toLowerCase().includes(trimmedLookup))
    : orders;

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    createAccount({
      fullName,
      email,
      phone,
      preferredSalon,
      preferredCurrency,
    });
  };

  const handleUpdateAccount = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    updateProfile({
      fullName: String(formData.get("fullName") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim() || undefined,
      preferredSalon: String(
        formData.get("preferredSalon") || SALONS[0].id
      ),
      preferredCurrency: String(
        formData.get("preferredCurrency") || currency
      ) as CurrencyCode,
    });
    setEditSaved(true);
    setTimeout(() => setEditSaved(false), 2500);
  };

  return (
    <div className="pt-[58px] min-h-screen flex flex-col bg-ground text-bone">
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20 flex-1">
        {/* Header */}
        <div className="pb-10 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-[10.5px] uppercase tracking-[0.14em] text-amber">
              Private Client Dossier
            </p>
            <h1 className="font-display font-bold tracking-[-0.03em] text-4xl sm:text-5xl text-bone">
              {user ? user.fullName : "Client Profile"}
            </h1>
            <p className="text-sm text-ink-secondary">
              {user
                ? `${user.email} · Preferred Salon: ${
                    SALONS.find((s) => s.id === user.preferredSalon)
                      ?.city ?? "Paris — Flagship Maison"
                  }`
                : "Create your private Maison Coupe account to manage commissions, track bespoke orders, and curate your wishlist."}
            </p>
          </div>

          {user && (
            <button
              type="button"
              onClick={signOut}
              className="self-start md:self-auto inline-flex items-center gap-2 border border-hairline px-4 py-2.5 text-[10.5px] uppercase tracking-[0.14em] text-ink-secondary hover:border-amber hover:text-amber transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 stroke-[1.5]" />
              Sign Out
            </button>
          )}
        </div>

        {!user ? (
          /* Unauthenticated View: Create Account + Quick Order Tracking */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
            <section className="lg:col-span-7 bg-ground-secondary border border-hairline p-6 sm:p-10 space-y-6">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.14em] text-teal">
                  01 · New Client Registration
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-bone mt-1">
                  Create Your Account
                </h2>
                <p className="text-xs text-ink-secondary mt-2 leading-relaxed">
                  Register a private client profile to store your preferred salon,
                  currency, saved wardrobe, and bespoke order history.
                </p>
              </div>

              <form onSubmit={handleCreateAccount} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Camille Laurent"
                      className="w-full bg-ground border border-hairline px-4 py-3 text-xs text-bone placeholder:text-muted focus:outline-none focus:border-amber"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="camille@example.com"
                      className="w-full bg-ground border border-hairline px-4 py-3 text-xs text-bone placeholder:text-muted focus:outline-none focus:border-amber"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-2">
                      Telephone
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+33 1 42 68 ..."
                      className="w-full bg-ground border border-hairline px-4 py-3 text-xs text-bone placeholder:text-muted focus:outline-none focus:border-amber"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-2">
                      Preferred Salon
                    </label>
                    <select
                      value={preferredSalon}
                      onChange={(e) => setPreferredSalon(e.target.value)}
                      className="w-full bg-ground border border-hairline px-4 py-3 text-xs text-bone focus:outline-none focus:border-amber"
                    >
                      {SALONS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.city}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-2">
                      Preferred Currency
                    </label>
                    <select
                      value={preferredCurrency}
                      onChange={(e) =>
                        setPreferredCurrency(e.target.value as CurrencyCode)
                      }
                      className="w-full bg-ground border border-hairline px-4 py-3 text-xs text-bone focus:outline-none focus:border-amber"
                    >
                      {CURRENCIES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto border border-bone bg-bone text-ground text-[10.5px] uppercase tracking-[0.15em] px-8 py-4 hover:bg-amber hover:border-amber transition-colors cursor-pointer"
                >
                  Create Private Account
                </button>
              </form>
            </section>

            {/* Quick Order & Wishlist Preview */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-ground-secondary border border-hairline p-6 sm:p-8 space-y-4">
                <p className="text-[10.5px] uppercase tracking-[0.14em] text-amber">
                  02 · Order Tracking
                </p>
                <h2 className="font-display text-xl text-bone">
                  Track a Commission
                </h2>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  {orders.length > 0
                    ? `You have ${orders.length} ${
                        orders.length === 1 ? "commission" : "commissions"
                      } recorded on this device. Create an account to view and manage your full dossier.`
                    : "Place a bespoke or ready-to-wear commission at checkout to track its atelier progress here."}
                </p>
                {orders.slice(0, 2).map((ord) => (
                  <div
                    key={ord.orderRef}
                    className="p-4 bg-ground border border-hairline text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between text-amber uppercase tracking-[0.12em] text-[10px]">
                      <span>{ord.orderRef}</span>
                      <span>{ord.status}</span>
                    </div>
                    <p className="text-bone font-medium">
                      {ord.items.length}{" "}
                      {ord.items.length === 1 ? "Creation" : "Creations"} ·{" "}
                      {formatPrice(ord.totalEur)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-ground-secondary border border-hairline p-6 sm:p-8 space-y-3">
                <p className="text-[10.5px] uppercase tracking-[0.14em] text-teal">
                  03 · Saved Wardrobe
                </p>
                <p className="text-xs text-ink-secondary">
                  {savedPieces.length}{" "}
                  {savedPieces.length === 1 ? "creation" : "creations"} currently
                  saved in your wishlist.
                </p>
                <Link
                  href="/wishlist"
                  className="inline-block text-[10.5px] uppercase tracking-[0.14em] text-bone hover:text-amber transition-colors"
                >
                  View Wishlist &rarr;
                </Link>
              </div>
            </aside>
          </div>
        ) : (
          /* Authenticated Client Dossier */
          <div className="mt-10 space-y-10">
            {/* Tabs */}
            <div
              role="tablist"
              aria-label="Profile sections"
              className="flex flex-wrap items-center gap-2 sm:gap-4 hairline-b pb-4"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "orders"}
                onClick={() => setActiveTab("orders")}
                className={`inline-flex items-center gap-2 px-4 py-2 text-[10.5px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  activeTab === "orders"
                    ? "border-amber text-amber bg-ground-secondary"
                    : "border-hairline text-ink-secondary hover:text-bone"
                }`}
              >
                <Package className="w-3.5 h-3.5 stroke-[1.5]" />
                Track Orders ({orders.length})
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "wishlist"}
                onClick={() => setActiveTab("wishlist")}
                className={`inline-flex items-center gap-2 px-4 py-2 text-[10.5px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  activeTab === "wishlist"
                    ? "border-amber text-amber bg-ground-secondary"
                    : "border-hairline text-ink-secondary hover:text-bone"
                }`}
              >
                <Heart className="w-3.5 h-3.5 stroke-[1.5]" />
                Wishlist ({savedPieces.length})
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "account"}
                onClick={() => setActiveTab("account")}
                className={`inline-flex items-center gap-2 px-4 py-2 text-[10.5px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  activeTab === "account"
                    ? "border-amber text-amber bg-ground-secondary"
                    : "border-hairline text-ink-secondary hover:text-bone"
                }`}
              >
                <User className="w-3.5 h-3.5 stroke-[1.5]" />
                Account &amp; Currency
              </button>
            </div>

            {/* Tab 1: Track Orders */}
            {activeTab === "orders" && (
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-2xl text-bone">
                      Commission &amp; Order Tracking
                    </h2>
                    <p className="text-xs text-ink-secondary mt-1">
                      Follow each creation from Place Vendôme cutting to final
                      delivery.
                    </p>
                  </div>
                  <div className="relative w-full sm:w-72">
                    <Search className="w-3.5 h-3.5 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={lookupRef}
                      onChange={(e) => setLookupRef(e.target.value)}
                      placeholder="Filter by Order Ref (e.g. MD-2026)"
                      className="w-full bg-ground-secondary border border-hairline pl-9 pr-4 py-2.5 text-xs text-bone placeholder:text-muted focus:outline-none focus:border-amber"
                    />
                  </div>
                </div>

                {displayedOrders.length === 0 ? (
                  <div className="py-16 text-center bg-ground-secondary border border-hairline space-y-4">
                    <p className="font-display text-xl text-bone">
                      {orders.length === 0
                        ? "No commissions placed yet"
                        : "No orders match that reference"}
                    </p>
                    <p className="text-xs text-ink-secondary max-w-md mx-auto">
                      {orders.length === 0
                        ? "When you complete a private checkout, your order reference and atelier progress will appear here."
                        : "Check your order reference number or clear the filter to view all commissions."}
                    </p>
                    {orders.length === 0 && (
                      <Link
                        href="/collections"
                        className="inline-block border border-bone text-bone text-[10.5px] uppercase tracking-[0.14em] px-7 py-3.5 hover:border-amber hover:text-amber transition-colors"
                      >
                        Explore Creations
                      </Link>
                    )}
                  </div>
                ) : (
                  <div className="space-y-6">
                    {displayedOrders.map((order) => {
                      const stageIdx = Math.max(
                        0,
                        ORDER_STAGES.indexOf(order.status)
                      );
                      return (
                        <div
                          key={order.orderRef}
                          className="bg-ground-secondary border border-hairline p-6 sm:p-8 space-y-6"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 hairline-b">
                            <div>
                              <p className="text-[10.5px] uppercase tracking-[0.14em] text-amber">
                                Order Reference: {order.orderRef}
                              </p>
                              <p className="text-xs text-ink-secondary mt-1">
                                Placed{" "}
                                {new Date(order.createdAt).toLocaleDateString(
                                  "en-GB",
                                  {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                  }
                                )}{" "}
                                ·{" "}
                                {order.deliveryMethod === "courier"
                                  ? `White-Glove Courier (${order.city || order.country})`
                                  : "Private Salon Collection"}
                              </p>
                            </div>
                            <div className="text-left sm:text-right">
                              <p className="text-[10px] uppercase tracking-[0.14em] text-muted">
                                Commission Total
                              </p>
                              <p className="font-display text-xl text-bone">
                                {formatPrice(order.totalEur)}
                              </p>
                            </div>
                          </div>

                          {/* 4-Stage Progress Timeline */}
                          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                            {ORDER_STAGES.map((stage, idx) => {
                              const completed = idx <= stageIdx;
                              return (
                                <div
                                  key={stage}
                                  className={`p-3 border text-[10.5px] uppercase tracking-[0.12em] flex items-center gap-2 ${
                                    completed
                                      ? "border-amber bg-ground text-bone"
                                      : "border-hairline text-muted"
                                  }`}
                                >
                                  <span
                                    className={`w-2 h-2 rounded-full shrink-0 ${
                                      completed ? "bg-amber" : "bg-hairline"
                                    }`}
                                  />
                                  <span>{stage}</span>
                                </div>
                              );
                            })}
                          </div>

                          {/* Items */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                            {order.items.map((item) => (
                              <div
                                key={`${order.orderRef}-${item.piece.id}-${item.size}`}
                                className="flex gap-3 p-3 bg-ground border border-hairline"
                              >
                                <img
                                  src={item.piece.image}
                                  alt={item.piece.name}
                                  className="w-14 aspect-[3/4] object-cover shrink-0 border border-hairline"
                                />
                                <div className="min-w-0 text-xs space-y-0.5">
                                  <Link
                                    href={`/pieces/${item.piece.slug}`}
                                    className="font-display text-sm text-bone hover:text-amber transition-colors block truncate"
                                  >
                                    {item.piece.name}
                                  </Link>
                                  <p className="text-ink-secondary">
                                    Size: {item.size} · Qty: {item.quantity}
                                  </p>
                                  {item.monogram && (
                                    <p className="text-amber">
                                      Monogram: {item.monogram}
                                    </p>
                                  )}
                                  <p className="text-bone font-medium pt-1">
                                    {formatPrice(
                                      item.piece.priceEur * item.quantity
                                    )}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Wishlist */}
            {activeTab === "wishlist" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-2xl text-bone">
                      Saved Wardrobe
                    </h2>
                    <p className="text-xs text-ink-secondary mt-1">
                      {savedPieces.length}{" "}
                      {savedPieces.length === 1
                        ? "creation saved"
                        : "creations saved"}{" "}
                      to your private dossier.
                    </p>
                  </div>
                  <Link
                    href="/collections"
                    className="text-[10.5px] uppercase tracking-[0.14em] text-amber hover:text-bone transition-colors"
                  >
                    Explore More &rarr;
                  </Link>
                </div>

                {savedPieces.length === 0 ? (
                  <div className="py-16 text-center bg-ground-secondary border border-hairline space-y-4">
                    <p className="font-display text-xl text-bone">
                      Your wishlist is empty
                    </p>
                    <p className="text-xs text-ink-secondary max-w-md mx-auto">
                      Tap the heart icon on any creation to save it here for
                      your next salon appointment or commission.
                    </p>
                    <Link
                      href="/collections"
                      className="inline-block border border-bone text-bone text-[10.5px] uppercase tracking-[0.14em] px-7 py-3.5 hover:border-amber hover:text-amber transition-colors"
                    >
                      Explore Creations
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                    {savedPieces.map((piece) => (
                      <PieceCard key={piece.id} piece={piece} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: Account & Currency */}
            {activeTab === "account" && (
              <div className="max-w-2xl bg-ground-secondary border border-hairline p-6 sm:p-10 space-y-6">
                <div>
                  <h2 className="font-display text-2xl text-bone">
                    Account &amp; Preferences
                  </h2>
                  <p className="text-xs text-ink-secondary mt-1">
                    Update your private client details, preferred salon, and
                    display currency.
                  </p>
                </div>

                <form onSubmit={handleUpdateAccount} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-2">
                        Full Name
                      </label>
                      <input
                        name="fullName"
                        type="text"
                        required
                        defaultValue={user.fullName}
                        className="w-full bg-ground border border-hairline px-4 py-3 text-xs text-bone focus:outline-none focus:border-amber"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-2">
                        Email Address
                      </label>
                      <input
                        name="email"
                        type="email"
                        required
                        defaultValue={user.email}
                        className="w-full bg-ground border border-hairline px-4 py-3 text-xs text-bone focus:outline-none focus:border-amber"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-2">
                        Telephone
                      </label>
                      <input
                        name="phone"
                        type="tel"
                        defaultValue={user.phone ?? ""}
                        className="w-full bg-ground border border-hairline px-4 py-3 text-xs text-bone focus:outline-none focus:border-amber"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-2">
                        Preferred Salon
                      </label>
                      <select
                        name="preferredSalon"
                        defaultValue={user.preferredSalon}
                        className="w-full bg-ground border border-hairline px-4 py-3 text-xs text-bone focus:outline-none focus:border-amber"
                      >
                        {SALONS.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.city}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.14em] text-muted mb-2">
                        Currency
                      </label>
                      <select
                        name="preferredCurrency"
                        value={currency}
                        onChange={(e) =>
                          setCurrency(e.target.value as CurrencyCode)
                        }
                        className="w-full bg-ground border border-hairline px-4 py-3 text-xs text-bone focus:outline-none focus:border-amber"
                      >
                        {CURRENCIES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      type="submit"
                      className="border border-bone text-bone text-[10.5px] uppercase tracking-[0.15em] px-7 py-3.5 hover:border-amber hover:text-amber transition-colors cursor-pointer"
                    >
                      Save Preferences
                    </button>
                    {editSaved && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-amber">
                        <CheckCircle2 className="w-4 h-4" />
                        Preferences updated
                      </span>
                    )}
                  </div>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
