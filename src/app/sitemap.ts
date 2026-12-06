import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";

const base = "https://grupo-execute.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rotas = ["", "/quem-somos", "/solucoes", "/projetos", "/blog", "/club"];
  const posts = await getPosts();
  return [
    ...rotas.map((r) => ({ url: base + r, changeFrequency: "monthly" as const, priority: r === "" ? 1 : 0.7 })),
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.date || undefined, priority: 0.6 })),
  ];
}
