import Mark from "./Mark";

export default function PageHero({ tag, title, text }: { tag: string; title: string; text: string }) {
  return (
    <section className="grain relative overflow-hidden bg-black text-white">
      <Mark size={520} className="pointer-events-none absolute -right-24 top-1/2 hidden -translate-y-1/2 opacity-[0.07] md:block" />
      <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-20 md:pb-28 md:pt-28">
        <p className="reveal text-sm font-bold uppercase tracking-[0.3em] text-white/45">{tag}</p>
        <h1 className="reveal d1 mt-5 max-w-5xl text-5xl font-black leading-[1.02] tracking-tight md:text-8xl">{title}</h1>
        <p className="reveal d2 mt-8 max-w-2xl text-lg text-white/65 md:text-xl">{text}</p>
      </div>
    </section>
  );
}
