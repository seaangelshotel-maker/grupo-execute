import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { dataBR, getPost } from "@/lib/blog";


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getPost((await params).slug);
  if (!p) return { title: "Artigo não encontrado" };
  const img = p.hasImage ? [`/img/articles/${p.id}`] : undefined;
  return {
    title: `${p.title} — Grupo Execute`, description: p.excerpt, alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.excerpt, images: img, publishedTime: p.date || undefined, locale: "pt_BR" },
  };
}

function Corpo({ texto }: { texto: string }) {
  return (
    <>
      {texto.split(/\n{2,}/).map((bloco, i) => {
        const b = bloco.trim();
        if (b.startsWith("### ")) return <h3 key={i} className="mt-8 text-xl font-black">{b.slice(4)}</h3>;
        if (b.startsWith("## ")) return <h2 key={i} className="mt-12 text-3xl font-black tracking-tight">{b.slice(3)}</h2>;
        return <p key={i} className="mt-5 text-lg leading-relaxed text-zinc-700">{b}</p>;
      })}
    </>
  );
}

async function Conteudo({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPost((await params).slug);
  if (!p) notFound();
  const ld = { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.excerpt, datePublished: p.date, author: { "@type": "Organization", name: "Grupo Execute" }, publisher: { "@type": "Organization", name: "Grupo Execute" } };
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Link href="/blog" className="text-sm font-bold text-black/50 hover:text-black">← Blog</Link>
      <p className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-black/45">{p.category} · {dataBR(p.date)}</p>
      <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight md:text-6xl">{p.title}</h1>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {p.hasImage && <img src={`/img/articles/${p.id}`} alt={p.title} className="mt-10 w-full rounded-2xl" />}
      <article className="mt-8"><Corpo texto={p.body} /></article>
    </main>
  );
}

export default function Artigo({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<main className="mx-auto min-h-[60vh] max-w-3xl px-6 py-16" />}>
      <Conteudo params={params} />
    </Suspense>
  );
}
