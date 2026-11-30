import type { MetadataRoute } from "next";
import { listings } from "@/listings/data";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/listings", "/how-it-works", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p}` })),
    ...listings.map((l) => ({ url: `${siteUrl}/listings/${l.id}` })),
  ];
}
