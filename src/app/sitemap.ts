import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";

const base = "https://grupo-execute.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const rotas = ["", "/quem-somos", "/solucoes", "/projetos", "/blog", "/club"];
  return [
    ...rotas.map((r) => ({ url: base + r, changeFrequency: "monthly" as const, priority: r === "" ? 1 : 0.7 })),
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.date, priority: 0.6 })),
  ];
}
