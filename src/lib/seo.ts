import type { Metadata } from "next";

export const OG_IMG = "/opengraph-image.png";

export function meta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Grupo Execute", locale: "pt_BR", type: "website", images: [{ url: OG_IMG, width: 1200, height: 630, alt: "Grupo Execute" }] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMG] },
  };
}
