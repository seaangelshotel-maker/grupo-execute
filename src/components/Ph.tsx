// Quadrado cinza para imagem a inserir depois.
export default function Ph({ label = "Imagem", className = "aspect-[4/3]" }: { label?: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center bg-zinc-200 text-xs font-bold uppercase tracking-widest text-zinc-400 ${className}`}>
      {label}
    </div>
  );
}
