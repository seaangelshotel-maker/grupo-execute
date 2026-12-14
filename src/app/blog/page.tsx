import { meta } from "@/lib/seo";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { dataBR, getPosts } from "@/lib/blog";

export const metadata = meta("Blog — Grupo Execute", "Artigos sobre empreendedorismo, tecnologia, marketing, inteligência artificial e gestão para quem quer vender mais.", "/blog");

export default async function Blog() {
  const posts = await getPosts();
  return (
    <main>
      <PageHero tag="Blog" title="Ideias para quem executa." text="Artigos sobre empreendedorismo, tecnologia, marketing, inteligência artificial e gestão." />
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        {posts.length === 0 ? (
          <div className="rounded-2xl border border-black/10 bg-zinc-100 p-12 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-black/45">Em breve</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">Os primeiros artigos estão chegando.</h2>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-3">
            {posts.map((p) => (
              <Link key={p.id} href={`/blog/${p.slug}`} className="group block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {p.hasImage ? <img src={`/img/articles/${p.id}`} alt={p.title} loading="lazy" className="aspect-[16/10] w-full rounded-2xl object-cover" /> : <div className="aspect-[16/10] w-full rounded-2xl bg-zinc-200" />}
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-black/45">{p.category} · {dataBR(p.date)}</p>
                <h2 className="mt-2 text-2xl font-black tracking-tight group-hover:underline">{p.title}</h2>
                <p className="mt-2 text-zinc-600">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
