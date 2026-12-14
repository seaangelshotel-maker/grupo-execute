import { meta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import PhoneFrame from "@/components/PhoneFrame";
import { getCases } from "@/lib/portfolio";

export const metadata = meta("Projetos — Grupo Execute", "Sites, lojas online e sistemas que já colocamos no ar: Lagos GO, Guida Trips, Mundo Mulher, K21 Festas e mais.", "/projetos");


export default async function Projetos() {
  const cases = await getCases();
  return (
    <main>
      <PageHero tag="Projetos próprios" title="Nossa prova é o que operamos." text="Desenvolvemos e administramos produtos digitais próprios. Eles mostram, na prática, do que a Execute é capaz." />
      <section className="grain bg-black text-white">
        <div className="mx-auto max-w-7xl divide-y divide-white/10 px-6 md:px-10">
          {cases.map((c, i) => (
            <article key={c.id} className="grid items-center gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
              <div className={i % 2 ? "md:order-2" : ""}>
                <PhoneFrame src={c.img} alt={`${c.n} no celular`} />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-white/45">{String(i + 1).padStart(2, "0")} · {c.t}</p>
                <h2 className="mt-3 text-5xl font-black tracking-tighter md:text-7xl">{c.n}</h2>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">{c.d}</p>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-bold transition hover:bg-white hover:text-black">
                  Visitar {c.url.replace("https://", "")} <span aria-hidden>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
