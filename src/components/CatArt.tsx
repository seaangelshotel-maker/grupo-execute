// Ilustrações vetoriais do catálogo: traço prata sobre fundo preto.
const S = "url(#prata)";
const common = { fill: "none", stroke: S, strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const fillS = { fill: S, stroke: "none" };

const arts: Record<string, React.ReactNode> = {
  sites: (<g {...common}>
    <rect x="70" y="50" width="260" height="190" rx="14" /><path d="M70 82h260" /><circle cx="92" cy="66" r="4" {...fillS} /><circle cx="108" cy="66" r="4" {...fillS} /><circle cx="124" cy="66" r="4" {...fillS} />
    <rect x="92" y="104" width="110" height="64" rx="8" /><path d="M92 186h110M92 204h70" /><rect x="222" y="104" width="86" height="40" rx="8" />
    <path d="M222 168h86l-8 34h-70z" /><circle cx="244" cy="216" r="5" {...fillS} /><circle cx="286" cy="216" r="5" {...fillS} /></g>),
  sistemas: (<g {...common}>
    <rect x="60" y="50" width="280" height="190" rx="14" /><path d="M60 88h280M150 88v152" />
    <path d="M82 110h50M82 134h50M82 158h34" /><path d="M176 220v-46M212 220v-80M248 220v-62M284 220v-100" strokeWidth="14" />
    <circle cx="300" cy="68" r="6" {...fillS} /></g>),
  ia: (<g {...common}>
    <rect x="140" y="95" width="120" height="110" rx="18" /><path d="M170 128h60M170 152h60M170 176h36" />
    <path d="M140 120h-44M140 150h-60M140 180h-44M260 120h44M260 150h60M260 180h44M180 95V62M220 95V62M180 205v33M220 205v33" />
    <circle cx="96" cy="120" r="7" /><circle cx="80" cy="150" r="7" /><circle cx="96" cy="180" r="7" /><circle cx="304" cy="120" r="7" /><circle cx="320" cy="150" r="7" /><circle cx="304" cy="180" r="7" />
    <path d="M330 56l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" {...fillS} /></g>),
  marketing: (<g {...common}>
    <rect x="130" y="40" width="140" height="220" rx="22" /><path d="M175 58h50" />
    <path d="M200 156c-18-14-34-26-34-42a18 18 0 0 1 34-8 18 18 0 0 1 34 8c0 16-16 28-34 42z" />
    <path d="M158 220v-18M182 220v-32M206 220v-44M230 220v-26" strokeWidth="9" />
    <path d="M300 90c14 10 14 30 0 40M322 74c24 18 24 62 0 80M100 90c-14 10-14 30 0 40M78 74c-24 18-24 62 0 80" /></g>),
  comercial: (<g {...common}>
    <path d="M70 56h260l-92 100v70l-76 20v-90z" /><path d="M104 92h192M138 128h124" />
    <path d="M270 236l34-44 26 22 40-58" /><path d="M350 156l-2 24M350 156l-24 6" /></g>),
  marca: (<g {...common}>
    <rect x="52" y="70" width="210" height="150" rx="14" /><path d="M140 112l56 33-56 33z" {...fillS} />
    <path d="M310 64l58 116H252z" /><path d="M310 116l24 64M310 116l-24 64" /><path d="M240 204h140" /></g>),
  design: (<g {...common}>
    <rect x="60" y="60" width="150" height="150" rx="16" /><path d="M60 140c40-50 80 30 150-20" />
    <path d="M250 70c40 0 70 30 70 70s-30 70-70 70c-20 0-24-16-12-26 12-10 4-26-14-26h-22c-12 0-18-10-18-22 0-36 30-66 66-66z" />
    <circle cx="260" cy="100" r="7" {...fillS} /><circle cx="296" cy="128" r="7" {...fillS} /><circle cx="236" cy="132" r="7" {...fillS} />
    <path d="M110 250l70-70 16 16-70 70-24 8z" /></g>),
};

export default function CatArt({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 400 290" className="h-full w-full" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="prata" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f4f5" /><stop offset=".5" stopColor="#a1a1aa" /><stop offset="1" stopColor="#e4e4e7" /></linearGradient>
        <radialGradient id="brilho" cx=".5" cy=".4" r=".7"><stop offset="0" stopColor="#3f3f46" stopOpacity=".55" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="400" height="290" fill="#000" /><rect width="400" height="290" fill="url(#brilho)" />
      {arts[name]}
    </svg>
  );
}
