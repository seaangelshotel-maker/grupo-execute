import Mark from "./Mark";

export default function Logo({ tagline = false }: { tagline?: boolean }) {
  return (
    <span className="inline-flex items-center gap-4 text-white">
      <Mark size={60} />
      <span className="h-10 w-px bg-white/60" />
      <span className="flex flex-col leading-none">
        <span className="text-[10px] font-light uppercase tracking-[0.55em] text-white/80">Grupo</span>
        <span className="mt-1 text-2xl font-light uppercase tracking-[0.12em]">Execute!</span>
        {tagline && <span className="mt-2 text-[8px] uppercase tracking-[0.28em] text-white/60">Soluções tecnológicas empresariais e marketing</span>}
      </span>
    </span>
  );
}
