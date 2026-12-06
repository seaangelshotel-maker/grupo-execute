import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/club/perfil", "/club/conteudo"] }],
    sitemap: "https://grupo-execute.vercel.app/sitemap.xml",
  };
}
