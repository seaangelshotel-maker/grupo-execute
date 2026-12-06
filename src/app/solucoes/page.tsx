import PageHero from "@/components/PageHero";

export const metadata = { title: "Soluções — Grupo Execute" };

const itens = [
  ["Sites, plataformas e aplicativos", "Institucionais, comunidades, áreas de membros, lojas e sistemas sob medida."],
  ["Sistemas e ferramentas digitais", "Painéis, calculadoras, geradores e ferramentas internas que resolvem problemas reais."],
  ["Inteligência artificial", "Agentes de atendimento, geração de conteúdo e análise de dados aplicados ao seu processo."],
  ["Automação de processos", "Integração entre sistemas, fluxos de atendimento e rotinas operacionais automáticas."],
  ["Marketing digital e aquisição", "Tráfego pago, conteúdo e funis de captação de clientes."],
  ["Estrutura comercial e inteligência", "Processo de vendas, indicadores e decisões baseadas em dados."],
  ["Desenvolvimento de marcas e projetos", "Da ideia à operação: posicionamento, identidade e produto."],
  ["Soluções personalizadas", "Quando o problema é só seu, a solução também será."],
];

export default function Solucoes() {
  return (
    <main>
      <PageHero tag="Soluções" title="Tudo o que uma operação digital precisa." text="Das ferramentas à aquisição de clientes, entregamos a estrutura completa e deixamos você no controle." />
      <section className="mx-auto max-w-7xl px-6 pb-28">
        <div className="border-t border-black">
          {itens.map(([t, d], i) => (
            <div key={t} className="group grid items-center gap-4 border-b border-black py-8 transition-colors hover:bg-black hover:px-6 hover:text-white md:grid-cols-[80px_1fr_1.2fr]">
              <span className="text-sm font-bold text-black/40 group-hover:text-white/50">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-2xl font-black tracking-tight md:text-3xl">{t}</h3>
              <p className="text-zinc-600 group-hover:text-white/70">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
