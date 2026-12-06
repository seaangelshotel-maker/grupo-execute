const frentes = [
  { t: "Sites, plataformas e apps", d: "Produtos digitais construídos do zero, rápidos e prontos para crescer." },
  { t: "Inteligência artificial e automação", d: "Processos que rodam sozinhos: atendimento, conteúdo e operação." },
  { t: "Marketing e aquisição", d: "Tráfego, conteúdo e estrutura comercial que geram clientes." },
  { t: "Projetos próprios", d: "Lagos GO e Guida Trips: nossos cases em operação real." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-zinc-900">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="text-xl font-extrabold tracking-tight">Grupo <span className="text-amber-500">Execute</span></span>
        <nav className="hidden gap-6 text-sm font-medium text-zinc-600 md:flex">
          <a href="#solucoes">Soluções</a><a href="#projetos">Projetos</a><a href="#contato">Contato</a>
        </nav>
      </header>
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16">
        <p className="mb-4 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-700">Tecnologia · Estratégia · Execução</p>
        <h1 className="max-w-3xl text-5xl font-black leading-[1.05] tracking-tight md:text-6xl">Transformamos ideias em estruturas, produtos e operações.</h1>
        <p className="mt-6 max-w-2xl text-lg text-zinc-600">O Grupo Execute une tecnologia, marketing e inteligência comercial para construir negócios que funcionam.</p>
        <a href="#contato" className="mt-8 inline-block rounded-xl bg-amber-500 px-6 py-3 font-bold text-white shadow hover:bg-amber-600">Falar com a Execute</a>
      </section>
      <section id="solucoes" className="mx-auto grid max-w-6xl gap-4 px-6 pb-24 md:grid-cols-2">
        {frentes.map((f) => (
          <div key={f.t} className="rounded-2xl border border-zinc-200 p-6">
            <h3 className="text-lg font-bold">{f.t}</h3><p className="mt-2 text-zinc-600">{f.d}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
