import PageHero from "@/components/PageHero";
import { posts } from "@/lib/posts";

export const metadata = {
  title: "Blog — Grupo Execute",
  description: "Artigos sobre empreendedorismo, tecnologia, marketing, inteligência artificial e gestão.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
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
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((p) => (
              <article key={p.slug} className="rounded-2xl border border-black/10 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-black/45">{p.category} · {p.date}</p>
                <h2 className="mt-3 text-2xl font-black tracking-tight">{p.title}</h2>
                <p className="mt-3 text-zinc-600">{p.excerpt}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
