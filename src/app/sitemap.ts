import type { MetadataRoute } from "next";
import { GARMENT_PIECES } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://maison-delacroix.vercel.app";

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/collections",
    "/atelier",
    "/maison",
    "/wishlist",
    "/checkout",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const pieceRoutes: MetadataRoute.Sitemap = GARMENT_PIECES.map((piece) => ({
    url: `${baseUrl}/pieces/${piece.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...pieceRoutes];
}
