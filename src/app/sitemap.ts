import type { MetadataRoute } from "next";
import { GARMENT_PIECES } from "@/data/catalog";

const SITE_URL = "https://maison-coupe.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/collections",
    "/atelier",
    "/maison",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.85,
  }));

  const pieceRoutes: MetadataRoute.Sitemap = GARMENT_PIECES.map((piece) => ({
    url: `${SITE_URL}/pieces/${piece.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...pieceRoutes];
}
