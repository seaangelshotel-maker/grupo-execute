import Mark from "./Mark";

export default function Logo({ tagline = false, club = false }: { tagline?: boolean; club?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-white md:gap-4">
      <Mark size={60} className="h-auto w-9 md:w-[60px]" />
      <span className="h-6 w-px bg-white/60 md:h-10" />
      <span className="flex flex-col leading-none">
        <span className="text-[7px] font-light uppercase tracking-[0.5em] text-white/80 md:text-[10px] md:tracking-[0.55em]">{club ? "Grupo Execute" : "Grupo"}</span>
        <span className="mt-0.5 text-base font-light uppercase tracking-[0.1em] md:mt-1 md:text-2xl md:tracking-[0.12em]">{club ? "Club" : "Execute!"}</span>
        {tagline && <span className="mt-2 text-[8px] uppercase tracking-[0.28em] text-white/60">Soluções tecnológicas empresariais e marketing</span>}
      </span>
    </span>
  );
}
