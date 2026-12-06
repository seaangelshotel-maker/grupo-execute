import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer id="contato" className="grain border-t border-white/10 bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/50">Contato</p>
        <h2 className="mt-4 max-w-4xl text-5xl font-black leading-[1.02] tracking-tight md:text-7xl">Tem uma ideia? A gente transforma em operação.</h2>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="https://wa.me/5522988227730" target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-7 py-3.5 font-bold text-black transition hover:bg-zinc-200">Chamar no WhatsApp</a>
          <a href="mailto:yurirmg@gmail.com" className="rounded-full border border-white/30 px-7 py-3.5 font-bold transition hover:bg-white hover:text-black">Enviar e-mail</a>
        </div>
        <div className="mt-20 flex flex-col justify-between gap-8 border-t border-white/15 pt-8 md:flex-row md:items-center">
          <Logo tagline />
          <div className="flex gap-6 text-sm text-white/60">
            <Link href="/quem-somos" className="hover:text-white">Quem somos</Link>
            <Link href="/solucoes" className="hover:text-white">Soluções</Link>
            <Link href="/projetos" className="hover:text-white">Projetos</Link>
          </div>
          <p className="text-xs text-white/40">© 2026 Grupo Execute</p>
        </div>
      </div>
    </footer>
  );
}
