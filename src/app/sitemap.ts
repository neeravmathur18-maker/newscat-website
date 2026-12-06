import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about/",
    "/contact/",
    "/editorial-policy/",
    "/news-sources/",
    "/privacy-policy/",
    "/terms/",
    "/disclaimer/",
    "/delete-account/",
  ];

  const lastModified = new Date("2026-12-07T00:00:00.000Z");

  return routes.map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/about/" || route === "/news-sources/" ? 0.9 : 0.7,
  }));
}
