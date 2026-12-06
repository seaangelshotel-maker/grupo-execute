import PageHero from "@/components/PageHero";
import Ph from "@/components/Ph";

export const metadata = { title: "Projetos — Grupo Execute" };

const projetos = [
  { n: "Lagos GO", t: "Plataforma da Região dos Lagos", d: "Integra turistas, moradores, empresas e serviços: turismo, experiências, negócios locais e comunidade. É o nosso grande case de desenvolvimento tecnológico e comercial." },
  { n: "Guida Trips", t: "Agência de turismo", d: "Integrada à Lagos GO, cuida da operação de passeios e experiências, do atendimento, do planejamento de viagens e da conversão comercial." },
  { n: "Execute Studio", t: "Central de conteúdo e operação", d: "Nossa plataforma interna para produzir, aprovar e publicar conteúdo das marcas, com apoio de inteligência artificial." },
];

export default function Projetos() {
  return (
    <main>
      <PageHero tag="Projetos próprios" title="Nossa prova é o que operamos." text="Desenvolvemos e administramos produtos digitais próprios. Eles mostram, na prática, do que a Execute é capaz." />
      <section className="mx-auto max-w-7xl space-y-px bg-black px-0">
        {projetos.map((p) => (
          <article key={p.n} className="grid gap-8 bg-white px-6 py-14 md:grid-cols-[1fr_1.4fr] md:px-10">
            <Ph label={`Imagem · ${p.n}`} className="aspect-[16/9] md:col-span-2" />
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-black/40">{p.t}</p>
              <h2 className="mt-3 text-5xl font-black tracking-tighter md:text-7xl">{p.n}</h2>
            </div>
            <p className="self-end text-lg leading-relaxed text-zinc-700">{p.d}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
