import PageHero from "@/components/PageHero";
import CatArt from "@/components/CatArt";

export const metadata = {
  title: "Soluções — Grupo Execute",
  description: "Sites, sistemas sob medida, inteligência artificial, marketing, estrutura comercial, marca e vídeo: tudo o que sua empresa precisa para vender mais.",
  alternates: { canonical: "/solucoes" },
};

const cats = [
  { art: "sites", t: "Sites e lojas online", d: "Sua empresa aberta na internet o dia todo, pronta para receber clientes e pedidos.", i: ["Site da empresa e página de vendas", "Loja virtual com Pix, frete e retirada na loja", "Site de reservas: passeios, hotel, salão, eventos", "Cardápio digital e catálogo de produtos"] },
  { art: "sistemas", t: "Sistemas sob medida", d: "Ferramentas feitas do jeito da sua empresa, no lugar de planilhas e papel.", i: ["CRM: controle de clientes, com lembrete para voltar a vender", "PDV: caixa e estoque, funciona até sem internet", "Agenda online para o cliente marcar horário", "Painel de resultados: vendas e clientes numa tela só", "Área de membros, cursos e comunidade", "Qualquer sistema que a sua empresa precisar"] },
  { art: "ia", t: "Inteligência artificial", d: "Tecnologia que trabalha o dia inteiro por você, sem aumentar sua equipe.", i: ["Atendente virtual no WhatsApp, Instagram e site, 24 horas", "Criação de textos, legendas e artigos", "Criação de imagens e artes", "Roteiros e recomendações automáticas para o cliente", "Análise de dados para decidir melhor", "Influenciador virtual para a sua marca"] },
  { art: "marketing", t: "Marketing de conteúdo", d: "Sua marca sendo vista, lembrada e procurada.", i: ["Gestão de redes sociais: posts, carrosséis e stories", "Anúncios pagos no Instagram, Facebook e Google", "Blog e Google: textos para aparecer nas buscas", "Automações: mensagens e tarefas que andam sozinhas"] },
  { art: "comercial", t: "Comercial e operação", d: "Organização para vender mais e atender melhor, todo dia.", i: ["Processo de vendas organizado, do primeiro contato ao fechamento", "Atendimento ao cliente com padrão e agilidade", "Sistemas da empresa conversando entre si", "Rotinas automáticas no dia a dia", "Parcerias com criadores de conteúdo e influenciadores"] },
  { art: "marca", t: "Marca e vídeo", d: "Uma marca forte, que as pessoas reconhecem e confiam.", i: ["Posicionamento: como a sua marca quer ser vista", "Identidade visual: logo, cores e padrão", "Produção de vídeo para a empresa e para as redes", "Vídeos para parceiros e campanhas"] },
  { art: "design", t: "Design e criação", d: "Tudo o que sua marca mostra, com cara de profissional.", i: ["Artes para redes sociais", "Material impresso: cardápio, banner, cartão e panfleto", "Apresentações de vendas", "Layout de sites e aplicativos"] },
];

export default function Solucoes() {
  return (
    <main>
      <PageHero tag="Soluções" title="Tudo o que sua empresa precisa para vender mais." text="Do site ao atendimento, da marca aos anúncios: cuidamos da parte digital e você cuida do seu negócio." />
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="space-y-24 md:space-y-32">
          {cats.map((c, k) => (
            <article key={c.t} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <div className={`overflow-hidden rounded-3xl border border-black/10 bg-black shadow-xl ${k % 2 ? "md:order-2" : ""}`}>
                <div className="aspect-[400/290]"><CatArt name={c.art} /></div>
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-black/40">{String(k + 1).padStart(2, "0")}</p>
                <h2 className="mt-2 text-4xl font-black tracking-tight md:text-5xl">{c.t}</h2>
                <p className="mt-4 text-lg text-zinc-600">{c.d}</p>
                <ul className="mt-6 space-y-2.5">
                  {c.i.map((x) => (
                    <li key={x} className="flex gap-3 text-zinc-800"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black" />{x}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
