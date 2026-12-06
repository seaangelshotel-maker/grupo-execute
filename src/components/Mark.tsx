// Símbolo da Execute (pirâmide em metal escovado), redesenhado em vetor a partir da logo oficial.
export default function Mark({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size * 0.88} viewBox="310 395 635 405" className={className} aria-hidden fill="none">
      <defs>
        <linearGradient id="mx" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f4f4" />
          <stop offset=".35" stopColor="#a9a9a9" />
          <stop offset=".6" stopColor="#ececec" />
          <stop offset="1" stopColor="#8c8c8c" />
        </linearGradient>
      </defs>
      <g fill="url(#mx)">
        <polygon points="630,408 728,536 625,537 418,787 320,787" />
        <polygon points="570,653 607,576 762,576 822,654" />
        <polygon points="462,787 522,692 858,692 932,787" />
      </g>
    </svg>
  );
}
