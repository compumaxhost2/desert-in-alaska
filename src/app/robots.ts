import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/cgi-bin/", "/message-sent", "/message-failed"],
    },
    sitemap: "https://www.desertinalaska.com/sitemap.xml",
  };
}
