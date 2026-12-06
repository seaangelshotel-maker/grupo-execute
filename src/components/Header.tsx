import Link from "next/link";
import Logo from "./Logo";

const links = [
  ["Quem somos", "/quem-somos"],
  ["Soluções", "/solucoes"],
  ["Projetos", "/projetos"],
  ["Blog", "/blog"],
  ["Execute Club", "/club"],
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/90 text-white backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 md:px-6 md:py-4">
        <Link href="/" aria-label="Grupo Execute — início"><Logo /></Link>
        <nav className="hidden items-center gap-9 text-sm font-semibold md:flex">
          {links.map(([t, h]) => (
            <Link key={h} href={h} className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-white after:transition-all hover:after:w-full">{t}</Link>
          ))}
          <Link href="/#contato" className="rounded-full bg-white px-5 py-2.5 text-black transition hover:bg-zinc-300">Falar conosco</Link>
        </nav>
        <Link href="/#contato" className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-black md:hidden">Contato</Link>
      </div>
      <nav className="flex gap-5 overflow-x-auto border-t border-white/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest md:hidden">
        {links.map(([t, h]) => <Link key={h} href={h} className="whitespace-nowrap">{t}</Link>)}
      </nav>
    </header>
  );
}
