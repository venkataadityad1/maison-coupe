export type CategorySlug =
  | "all"
  | "haute-couture"
  | "tailoring"
  | "eveningwear"
  | "knitwear"
  | "accessories";

export type AudienceSlug = "all" | "Homme" | "Femme";

export interface GarmentPiece {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  audience: "Homme" | "Femme";
  category: Exclude<CategorySlug, "all">;
  categoryLabel: string;
  collection: string;
  priceEur: number;
  atelierOrigin: "Paris — Place Vendôme" | "Milan — Via Montenapoleone";
  fabric: string;
  lining: string;
  craftHours: number;
  careNote: string;
  description: string;
  silhouettes: string[];
  sizes: string[];
  bespokeAvailable: boolean;
  image: string;
  badge?: "Haute Couture" | "Made to Measure" | "Limited Edition";
  featured?: boolean;
}

export interface CartItem {
  piece: GarmentPiece;
  size: string;
  quantity: number;
  monogram?: string;
  giftWrap: boolean;
}

export interface SalonLocation {
  id: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  specialty: string;
}

export type CurrencyCode = "EUR" | "USD" | "GBP" | "CHF";

export type OrderStatus =
  | "Commission Registered"
  | "Atelier Cutting & Basting"
  | "Final Fitting & Pressing"
  | "Dispatched / Ready for Collection";

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  preferredSalon: string;
  preferredCurrency: CurrencyCode;
  createdAt: string;
}

export interface OrderRecord {
  orderRef: string;
  createdAt: string;
  status: OrderStatus;
  deliveryMethod: "courier" | "salon";
  fullName: string;
  email: string;
  address: string;
  city: string;
  country: string;
  currency: CurrencyCode;
  totalEur: number;
  items: CartItem[];
}

export interface AtelierAppointmentRequest {
  salonId: string;
  service:
    | "Haute Couture Fitting"
    | "Bespoke Tailoring"
    | "Bridal & Eveningwear"
    | "Private Archive Viewing";
  preferredDate: string;
  preferredTime: string;
  fullName: string;
  email: string;
  phone: string;
  notes: string;
}
