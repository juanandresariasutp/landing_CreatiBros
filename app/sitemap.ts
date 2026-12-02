import type { MetadataRoute } from "next";
import { portfolioCategories } from "@/lib/portfolio-data";
import { siteConfig } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/portafolio", "/audiovisual", "/nosotros", "/clientes", "/resenas"];
  const portfolioRoutes = portfolioCategories.map(
    (category) => `/portafolio/${category.slug}`,
  );

  return [...staticRoutes, ...portfolioRoutes].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route.startsWith("/portafolio") ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/portafolio" ? 0.9 : 0.8,
  }));
}
