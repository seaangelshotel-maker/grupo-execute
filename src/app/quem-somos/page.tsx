import { meta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Ph from "@/components/Ph";

export const metadata = meta("Quem somos — Grupo Execute", "Conheça o Grupo Execute: tecnologia, inteligência artificial, marketing e estrutura comercial para empresas que querem vender mais.", "/quem-somos");

const principios = [
  ["Executar primeiro", "Plano bom é o que sai do papel. Priorizamos entregar, medir e melhorar."],
  ["Tecnologia com propósito", "Cada ferramenta existe para vender mais, custar menos ou escalar melhor."],
  ["Prova em casa", "Operamos produtos próprios. O que oferecemos, nós mesmos usamos."],
  ["Autonomia do cliente", "Entregamos sistemas que você administra sem depender de código."],
];

export default function QuemSomos() {
  return (
    <main>
      <PageHero tag="Quem somos" title="Uma estrutura de tecnologia, estratégia e execução." text="Não somos só uma agência de marketing. Desenvolvemos soluções tecnológicas, comerciais e estratégicas para transformar ideias em estruturas, produtos e operações." />
      <section className="mx-auto grid max-w-7xl gap-px border-y border-black bg-black px-0 md:grid-cols-2">
        {principios.map(([t, d], i) => (
          <div key={t} className="bg-white p-10 md:p-14">
            <span className="text-sm font-bold text-black/40">0{i + 1}</span>
            <h3 className="mt-8 text-3xl font-black tracking-tight">{t}</h3>
            <p className="mt-3 max-w-md text-zinc-600">{d}</p>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-7xl px-6 pt-20"><Ph label="Foto da equipe" className="aspect-[21/9]" /></section>
      <section className="mx-auto max-w-7xl px-6 py-28">
        <h2 className="max-w-3xl text-4xl font-black leading-tight tracking-tight md:text-6xl">Visão</h2>
        <p className="mt-8 max-w-3xl text-xl leading-relaxed text-zinc-700">Ser a estrutura que une conhecimento, tecnologia e oportunidades de negócio: construindo relacionamentos, distribuindo conhecimento, comercializando produtos digitais e gerando negócios reais para quem faz parte do ecossistema.</p>
      </section>
    </main>
  );
}
