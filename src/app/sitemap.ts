import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.SITE_URL || "http://127.0.0.1:3000";
  return ["/", "/about", "/contact", "/size-guide", "/faq"].map((path) => ({
    url: new URL(path, site).href,
  }));
}
