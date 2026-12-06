import Link from "next/link";
import Mark from "@/components/Mark";
import PhoneFrame from "@/components/PhoneFrame";
import { cases } from "@/lib/portfolio";

const solucoes = [
  ["01", "Sites, plataformas e apps", "Produtos digitais do zero ao ar: rápidos, responsivos e prontos para crescer."],
  ["02", "Inteligência artificial", "IA aplicada ao negócio: atendimento, conteúdo, análise e decisão."],
  ["03", "Automação de processos", "O que é repetitivo roda sozinho, com menos erro e menos custo."],
  ["04", "Marketing e aquisição", "Tráfego, conteúdo e funil para gerar clientes de forma previsível."],
  ["05", "Estrutura comercial", "Processo de vendas, dados e inteligência de negócio."],
  ["06", "Marcas e projetos próprios", "Construímos e operamos produtos nossos. É a nossa prova."],
];
const faixa = ["Tecnologia", "Estratégia", "Inteligência artificial", "Automação", "Marketing", "Execução"];

export default function Home() {
  return (
    <main>
      <section className="grain relative overflow-hidden bg-black text-white">
        <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 lg:block">
          <Mark size={470} className="opacity-90 drop-shadow-[0_0_80px_rgba(255,255,255,0.18)]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 pb-28 pt-20 md:pb-40 md:pt-32">
          <p className="reveal text-sm font-bold uppercase tracking-[0.3em] text-white/45">Soluções tecnológicas empresariais e marketing</p>
          <h1 className="reveal d1 mt-6 max-w-3xl text-6xl font-black leading-[0.97] tracking-tighter md:text-7xl lg:text-[5.5rem]">
            Ideia não paga conta.<br /><span className="bg-gradient-to-r from-white via-zinc-400 to-white bg-clip-text font-light italic text-transparent">Execução paga.</span>
          </h1>
          <p className="reveal d2 mt-10 max-w-xl text-xl text-white/65">
            O Grupo Execute transforma ideias em estruturas, produtos e operações, reunindo tecnologia, inteligência artificial, marketing e visão comercial em um só lugar.
          </p>
          <div className="reveal d3 mt-10 flex flex-wrap gap-4">
            <Link href="/solucoes" className="rounded-full bg-white px-7 py-3.5 font-bold text-black transition hover:bg-zinc-300">Ver soluções</Link>
            <Link href="/projetos" className="rounded-full border border-white/40 px-7 py-3.5 font-bold transition hover:bg-white hover:text-black">Nossos projetos</Link>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-b border-black bg-white py-5 text-black">
        <div className="marquee flex w-max gap-12 whitespace-nowrap text-2xl font-black uppercase tracking-widest">
          {[...faixa, ...faixa, ...faixa, ...faixa].map((t, i) => (<span key={i} className="flex items-center gap-12">{t}<span className="text-black/25">/</span></span>))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="flex items-end justify-between gap-6">
          <h2 className="max-w-2xl text-4xl font-black leading-tight tracking-tight md:text-6xl">O que a Execute faz</h2>
          <Link href="/solucoes" className="hidden text-sm font-bold underline underline-offset-4 md:block">Todas as soluções →</Link>
        </div>
        <div className="mt-14 grid border-l border-t border-black md:grid-cols-3">
          {solucoes.map(([n, t, d]) => (
            <div key={n} className="group border-b border-r border-black p-8 transition-colors duration-300 hover:bg-black hover:text-white">
              <span className="text-sm font-bold text-black/40 group-hover:text-white/50">{n}</span>
              <h3 className="mt-10 text-2xl font-black leading-tight">{t}</h3>
              <p className="mt-3 text-zinc-600 group-hover:text-white/70">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-zinc-100">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-28 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-black/45">Três pilares</p>
            <h2 className="mt-4 text-4xl font-black leading-tight tracking-tight md:text-6xl">Uma estrutura. Três frentes.</h2>
          </div>
          <div className="space-y-px bg-black">
            {[
              ["Grupo Execute", "Tecnologia, estratégia, marketing e inteligência comercial. Atende empresas e desenvolve soluções sob medida."],
              ["Lagos GO", "Plataforma digital da Região dos Lagos: turismo, serviços, negócios locais e comunidade. Nosso grande case."],
              ["Guida Trips", "Agência de turismo integrada à Lagos GO: passeios, experiências, planejamento de viagens e atendimento."],
            ].map(([t, d]) => (
              <div key={t} className="bg-white p-7">
                <h3 className="text-xl font-black">{t}</h3>
                <p className="mt-2 text-zinc-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-28">
        <h2 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">Cases e resultados</h2>
        <div className="-mx-6 mt-12 flex snap-x gap-6 overflow-x-auto px-6 pb-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
          {cases.map((c) => (
            <a key={c.slug} href={c.url} target="_blank" rel="noopener noreferrer" className="group w-[210px] shrink-0 snap-start lg:w-auto">
              <PhoneFrame src={c.img} alt={`${c.n} no celular`} className="transition group-hover:-translate-y-2" />
              <p className="mt-5 text-center text-lg font-black tracking-tight">{c.n}</p>
              <p className="text-center text-sm text-black/50">{c.t}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="grain bg-black text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/45">Comunidade</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-black leading-tight tracking-tight md:text-6xl">Execute Club</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/65">Conteúdo de empreendedorismo, networking e oportunidades para quem executa. Entre para o clube.</p>
          <Link href="/club" className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 font-bold text-black transition hover:bg-zinc-300">Conhecer o Club</Link>
        </div>
      </section>
    </main>
  );
}
