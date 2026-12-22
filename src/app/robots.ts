import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/checkout", "/profile", "/wishlist"],
      },
    ],
    sitemap: "https://maison-coupe.vercel.app/sitemap.xml",
    host: "https://maison-coupe.vercel.app",
  };
}
