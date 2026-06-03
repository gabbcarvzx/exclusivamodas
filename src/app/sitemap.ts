import type { MetadataRoute } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://exclusivamodafeminina.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/catalogo", "/sobre", "/contato"].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
