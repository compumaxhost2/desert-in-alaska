import type { MetadataRoute } from "next";
import { blogs } from "@/data/BlogData";

const siteUrl = "https://www.desertinalaska.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about-us",
    "/services",
    "/services-are",
    "/projects",
    "/blog",
    "/contact",
    "/faqs",
    "/oakland-county-michigan",
    "/wayne-county-michigan",
    "/services/commercial-fire-suppression-detroit",
    "/services/commercial-hvac-detroit",
    "/services/kitchen-exhaust-systems-detroit",
    "/services/gas-piping-detroit",
    "/services/industrial-dry-chemical-fire-suppression-detroit",
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" as const : "monthly" as const,
    priority: route === "" ? 1 : route.startsWith("/services/") ? 0.8 : 0.7,
  }));

  const blogEntries = blogs.map((blog) => ({
    url: `${siteUrl}/blog/${blog.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.64,
  }));

  return [...staticEntries, ...blogEntries];
}
