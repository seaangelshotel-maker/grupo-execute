/* eslint-disable @next/next/no-img-element */
export default function PhoneFrame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative mx-auto aspect-[54/100] w-full max-w-[250px] rounded-[2.6rem] bg-gradient-to-b from-zinc-200 via-zinc-500 to-zinc-300 p-[3px] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.7)] ${className}`}>
      <div className="h-full w-full rounded-[2.45rem] bg-black p-[7px]">
        <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-zinc-900">
          {src ? <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover object-top" /> : <div className="h-full w-full bg-zinc-800" />}
          <span className="absolute left-1/2 top-2 h-1.5 w-14 -translate-x-1/2 rounded-full bg-black/70" />
        </div>
      </div>
    </div>
  );
}
