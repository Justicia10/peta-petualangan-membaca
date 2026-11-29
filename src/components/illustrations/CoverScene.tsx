/**
 * Ilustrasi cover bergaya flat storybook (SVG lokal, tanpa aset eksternal):
 * bukit pastel, jalan setapak, anak membawa buku & kompas.
 * Dapat diganti ilustrasi final; lihat docs/ASSET_MANIFEST.md.
 */
export function CoverScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax slice" className={className} role="img" aria-label="Ilustrasi anak membawa buku dan kompas di jalan petualangan">
      <defs>
        <linearGradient id="cover-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E3EFF8" />
          <stop offset="1" stopColor="#FFF6E8" />
        </linearGradient>
      </defs>
      <rect width="1200" height="520" fill="url(#cover-sky)" />
      {/* matahari & awan */}
      <circle cx="1030" cy="110" r="58" fill="#F2D58B" />
      <g fill="#FFFEFA">
        <ellipse cx="200" cy="110" rx="70" ry="26" />
        <ellipse cx="250" cy="92" rx="48" ry="30" />
        <ellipse cx="860" cy="70" rx="60" ry="20" />
        <ellipse cx="900" cy="56" rx="40" ry="24" />
      </g>
      {/* gunung */}
      <path d="M760 330 900 150 1040 330Z" fill="#C2AFE0" />
      <path d="M900 150 930 190 905 182 885 200 870 190Z" fill="#FFFEFA" />
      <path d="M900 150v-46" stroke="#403B35" strokeWidth="5" />
      <path d="M902 106h44l-12 14 12 14h-44Z" fill="#EAA18C" />
      {/* bukit */}
      <path d="M0 360C180 270 360 300 520 350S880 300 1200 330V520H0Z" fill="#9ABF91" />
      <path d="M0 420C220 360 420 390 640 430S1000 380 1200 410V520H0Z" fill="#557D5B" />
      {/* pohon */}
      {[
        [110, 330],
        [170, 350],
        [1110, 340],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x - 6} y={y} width="12" height="34" rx="4" fill="#8B6A4E" />
          <circle cx={x} cy={y - 8} r="34" fill="#557D5B" />
          <circle cx={x - 12} cy={y - 18} r="14" fill="#9ABF91" opacity="0.6" />
        </g>
      ))}
      {/* rumah */}
      <g transform="translate(660 300)">
        <rect x="0" y="30" width="80" height="60" rx="6" fill="#FFFEFA" />
        <path d="M-10 34 40 -6 90 34Z" fill="#EAA18C" />
        <rect x="30" y="56" width="20" height="34" rx="4" fill="#A8CBE8" />
      </g>
      {/* jalan setapak */}
      <path
        d="M600 520C560 470 470 450 420 410S380 340 470 320 640 300 700 330"
        fill="none"
        stroke="#F2D58B"
        strokeWidth="38"
        strokeLinecap="round"
      />
      <path
        d="M600 520C560 470 470 450 420 410S380 340 470 320 640 300 700 330"
        fill="none"
        stroke="#FFFEFA"
        strokeWidth="4"
        strokeDasharray="14 18"
        strokeLinecap="round"
      />
      {/* anak */}
      <g transform="translate(300 300)">
        <ellipse cx="40" cy="168" rx="46" ry="10" fill="#403B35" opacity="0.12" />
        <rect x="22" y="120" width="14" height="46" rx="7" fill="#403B35" />
        <rect x="44" y="120" width="14" height="46" rx="7" fill="#403B35" />
        <path d="M8 70Q40 50 72 70L76 128H4Z" fill="#557DA6" />
        <circle cx="40" cy="36" r="30" fill="#E7B98F" />
        <path d="M10 32Q14 2 42 4T72 30Q60 18 40 20T10 32Z" fill="#403B35" />
        <circle cx="30" cy="40" r="3.5" fill="#403B35" />
        <circle cx="52" cy="40" r="3.5" fill="#403B35" />
        <path d="M32 52Q41 58 50 52" stroke="#403B35" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="24" cy="50" r="5" fill="#EAA18C" opacity="0.7" />
        <circle cx="58" cy="50" r="5" fill="#EAA18C" opacity="0.7" />
        {/* buku */}
        <path d="M-6 84h36v40h-36Z" fill="#EAA18C" />
        <path d="M30 84h4v40h-4Z" fill="#B95F56" />
        <path d="M-2 92h26M-2 100h26M-2 108h20" stroke="#FFFEFA" strokeWidth="3" />
        {/* kompas */}
        <circle cx="86" cy="96" r="18" fill="#F2D58B" stroke="#403B35" strokeWidth="3" />
        <path d="M86 82 90 96 86 110 82 96Z" fill="#B95F56" />
      </g>
    </svg>
  );
}
