"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CartItem, GarmentPiece } from "@/types/maison";

interface MaisonContextValue {
  cart: CartItem[];
  wishlist: string[];
  isBagOpen: boolean;
  isSearchOpen: boolean;
  setIsBagOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  addToBag: (piece: GarmentPiece, size: string, options?: { monogram?: string; giftWrap?: boolean }) => void;
  removeFromBag: (pieceId: string, size: string) => void;
  updateQuantity: (pieceId: string, size: string, quantity: number) => void;
  clearBag: () => void;
  toggleWishlist: (pieceId: string) => void;
  isWishlisted: (pieceId: string) => boolean;
  bagCount: number;
  bagSubtotal: number;
}

const MaisonContext = createContext<MaisonContextValue | null>(null);

const CART_STORAGE_KEY = "maison_delacroix_bag_v1";
const WISHLIST_STORAGE_KEY = "maison_delacroix_wishlist_v1";

export function MaisonProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
        if (savedCart) setCart(JSON.parse(savedCart));
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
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
      prev.includes(pieceId) ? prev.filter((id) => id !== pieceId) : [...prev, pieceId]
    );
  };

  const isWishlisted = (pieceId: string) => wishlist.includes(pieceId);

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
        isBagOpen,
        isSearchOpen,
        setIsBagOpen,
        setIsSearchOpen,
        addToBag,
        removeFromBag,
        updateQuantity,
        clearBag,
        toggleWishlist,
        isWishlisted,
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
