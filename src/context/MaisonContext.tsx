"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  CartItem,
  CurrencyCode,
  GarmentPiece,
  OrderRecord,
  UserProfile,
} from "@/types/maison";
import { formatPrice as formatCatalogPrice } from "@/data/catalog";

interface CreateAccountInput {
  fullName: string;
  email: string;
  phone?: string;
  preferredSalon: string;
  preferredCurrency: CurrencyCode;
}

interface MaisonContextValue {
  cart: CartItem[];
  wishlist: string[];
  currency: CurrencyCode;
  user: UserProfile | null;
  orders: OrderRecord[];
  isBagOpen: boolean;
  isSearchOpen: boolean;
  setIsBagOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setCurrency: (currency: CurrencyCode) => void;
  formatPrice: (amountEur: number) => string;
  addToBag: (
    piece: GarmentPiece,
    size: string,
    options?: { monogram?: string; giftWrap?: boolean }
  ) => void;
  removeFromBag: (pieceId: string, size: string) => void;
  updateQuantity: (pieceId: string, size: string, quantity: number) => void;
  clearBag: () => void;
  toggleWishlist: (pieceId: string) => void;
  isWishlisted: (pieceId: string) => boolean;
  createAccount: (input: CreateAccountInput) => UserProfile;
  updateProfile: (updates: Partial<Omit<UserProfile, "id" | "createdAt">>) => void;
  signOut: () => void;
  recordOrder: (order: Omit<OrderRecord, "createdAt" | "status">) => OrderRecord;
  bagCount: number;
  bagSubtotal: number;
}

const MaisonContext = createContext<MaisonContextValue | null>(null);

const CART_STORAGE_KEY = "maison_coupe_bag_v1";
const WISHLIST_STORAGE_KEY = "maison_coupe_wishlist_v1";
const CURRENCY_STORAGE_KEY = "maison_coupe_currency_v1";
const USER_STORAGE_KEY = "maison_coupe_user_v1";
const ORDERS_STORAGE_KEY = "maison_coupe_orders_v1";

export function MaisonProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [currency, setCurrencyState] = useState<CurrencyCode>("EUR");
  const [user, setUser] = useState<UserProfile | null>(null);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
        const savedCurrency = localStorage.getItem(CURRENCY_STORAGE_KEY) as CurrencyCode | null;
        const savedUser = localStorage.getItem(USER_STORAGE_KEY);
        const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);

        if (savedCart) setCart(JSON.parse(savedCart));
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
        if (
          savedCurrency &&
          ["EUR", "USD", "GBP", "CHF"].includes(savedCurrency)
        ) {
          setCurrencyState(savedCurrency);
        }
        if (savedUser) setUser(JSON.parse(savedUser));
        if (savedOrders) setOrders(JSON.parse(savedOrders));
      } catch {
        // Ignore storage errors in restricted contexts
      }
      setHydrated(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage errors
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // Ignore storage errors
    }
  }, [currency, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders, hydrated]);

  const setCurrency = (next: CurrencyCode) => {
    setCurrencyState(next);
    setUser((prev) => (prev ? { ...prev, preferredCurrency: next } : prev));
  };

  const formatPrice = (amountEur: number) =>
    formatCatalogPrice(amountEur, currency);

  const addToBag = (
    piece: GarmentPiece,
    size: string,
    options?: { monogram?: string; giftWrap?: boolean }
  ) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.piece.id === piece.id && item.size === size
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
          monogram: options?.monogram ?? updated[existingIndex].monogram,
          giftWrap: options?.giftWrap ?? updated[existingIndex].giftWrap,
        };
        return updated;
      }
      return [
        ...prev,
        {
          piece,
          size,
          quantity: 1,
          monogram: options?.monogram,
          giftWrap: options?.giftWrap ?? true,
        },
      ];
    });
    setIsBagOpen(true);
  };

  const removeFromBag = (pieceId: string, size: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.piece.id === pieceId && item.size === size))
    );
  };

  const updateQuantity = (pieceId: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromBag(pieceId, size);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.piece.id === pieceId && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearBag = () => setCart([]);

  const toggleWishlist = (pieceId: string) => {
    setWishlist((prev) =>
      prev.includes(pieceId)
        ? prev.filter((id) => id !== pieceId)
        : [...prev, pieceId]
    );
  };

  const isWishlisted = (pieceId: string) => wishlist.includes(pieceId);

  const createAccount = (input: CreateAccountInput): UserProfile => {
    const newProfile: UserProfile = {
      id: `mc-client-${Date.now()}`,
      fullName: input.fullName.trim(),
      email: input.email.trim(),
      phone: input.phone?.trim() || undefined,
      preferredSalon: input.preferredSalon,
      preferredCurrency: input.preferredCurrency,
      createdAt: new Date().toISOString(),
    };
    setUser(newProfile);
    setCurrencyState(input.preferredCurrency);
    return newProfile;
  };

  const updateProfile = (
    updates: Partial<Omit<UserProfile, "id" | "createdAt">>
  ) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      if (updates.preferredCurrency) {
        setCurrencyState(updates.preferredCurrency);
      }
      return updated;
    });
  };

  const signOut = () => {
    setUser(null);
  };

  const recordOrder = (
    order: Omit<OrderRecord, "createdAt" | "status">
  ): OrderRecord => {
    const newOrder: OrderRecord = {
      ...order,
      createdAt: new Date().toISOString(),
      status: "Commission Registered",
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const bagCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const bagSubtotal = cart.reduce(
    (acc, item) => acc + item.piece.priceEur * item.quantity,
    0
  );

  return (
    <MaisonContext.Provider
      value={{
        cart,
        wishlist,
        currency,
        user,
        orders,
        isBagOpen,
        isSearchOpen,
        setIsBagOpen,
        setIsSearchOpen,
        setCurrency,
        formatPrice,
        addToBag,
        removeFromBag,
        updateQuantity,
        clearBag,
        toggleWishlist,
        isWishlisted,
        createAccount,
        updateProfile,
        signOut,
        recordOrder,
        bagCount,
        bagSubtotal,
      }}
    >
      {children}
    </MaisonContext.Provider>
  );
}

export function useMaison() {
  const ctx = useContext(MaisonContext);
  if (!ctx) {
    throw new Error("useMaison must be used within MaisonProvider");
  }
  return ctx;
}
