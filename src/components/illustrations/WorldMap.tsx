/**
 * Peta dunia petualangan (SVG lokal). Empat wilayah dihubungkan satu jalur:
 * Gerbang Huruf (coral), Hutan Suku Kata (sage/forest), Kampung Cerita (sky/beige),
 * Puncak Tantangan (lavender/honey). Tombol pos diletakkan di atas SVG oleh AdventureMap.
 */

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-5" y="0" width="10" height="26" rx="4" fill="#8B6A4E" />
      <path d="M0-58 30-4H-30Z" fill="#557D5B" />
      <path d="M0-74 24-30H-24Z" fill="#6E9A73" />
    </g>
  );
}

export function WorldMap({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 520" className={className} aria-hidden="true">
      <rect width="1200" height="520" fill="#DCE9D9" />
      {/* tepi peta seperti kertas */}
      <path d="M0 0h1200v520H0Z" fill="none" stroke="#E8DCC7" strokeWidth="16" />
      {/* sungai */}
      <path d="M540 520C560 450 520 420 560 360S690 300 700 240 640 120 700 0" fill="none" stroke="#A8CBE8" strokeWidth="34" strokeLinecap="round" />
      <path d="M540 520C560 450 520 420 560 360S690 300 700 240 640 120 700 0" fill="none" stroke="#E3EFF8" strokeWidth="6" strokeDasharray="20 26" />

      {/* Wilayah 1: Gerbang Huruf — taman coral */}
      <ellipse cx="180" cy="390" rx="200" ry="120" fill="#FBE4DC" />
      <g transform="translate(180 330)">
        <rect x="-70" y="-30" width="22" height="100" rx="6" fill="#C98B6B" />
        <rect x="48" y="-30" width="22" height="100" rx="6" fill="#C98B6B" />
        <path d="M-82-30Q0-100 82-30V-14Q0-80-82-14Z" fill="#EAA18C" />
        <text x="-26" y="-36" fontSize="26" fontWeight="800" fill="#FFFEFA" fontFamily="Nunito Variable, sans-serif">b d</text>
      </g>
      {[90, 270, 120, 250].map((x, i) => (
        <circle key={x} cx={x} cy={i < 2 ? 450 : 470} r="9" fill={i % 2 ? "#F2D58B" : "#EAA18C"} />
      ))}

      {/* Wilayah 2: Hutan Suku Kata */}
      <ellipse cx="460" cy="210" rx="210" ry="130" fill="#9ABF91" />
      <Tree x={340} y={190} />
      <Tree x={390} y={150} s={1.2} />
      <Tree x={560} y={160} s={1.1} />
      <Tree x={600} y={230} s={0.9} />
      <Tree x={330} y={270} s={0.9} />
      <g transform="translate(445 285)">
        <rect x="-44" y="0" width="40" height="28" rx="6" fill="#F2D58B" />
        <rect x="4" y="0" width="40" height="28" rx="6" fill="#FFFEFA" />
        <text x="-36" y="21" fontSize="18" fontWeight="800" fill="#403B35" fontFamily="Nunito Variable, sans-serif">ba</text>
        <text x="14" y="21" fontSize="18" fontWeight="800" fill="#403B35" fontFamily="Nunito Variable, sans-serif">ju</text>
      </g>

      {/* Wilayah 3: Kampung Cerita */}
      <ellipse cx="760" cy="400" rx="200" ry="110" fill="#F3EBDD" />
      {[
        [680, 360, "#A8CBE8"],
        [770, 340, "#EAA18C"],
        [850, 375, "#C2AFE0"],
      ].map(([x, y, roof]) => (
        <g key={`${x}`} transform={`translate(${x} ${y})`}>
          <rect x="-30" y="0" width="60" height="48" rx="6" fill="#FFFEFA" />
          <path d="M-40 4 0-30 40 4Z" fill={roof as string} />
          <rect x="-8" y="22" width="16" height="26" rx="3" fill="#8B6A4E" />
        </g>
      ))}
      <g transform="translate(760 440)">
        <rect x="-26" y="0" width="52" height="34" rx="4" fill="#557DA6" />
        <path d="M-26 0 0 10 26 0" fill="none" stroke="#FFFEFA" strokeWidth="3" />
      </g>

      {/* Wilayah 4: Puncak Tantangan */}
      <ellipse cx="1040" cy="200" rx="190" ry="150" fill="#E8DFEF" />
      <path d="M900 300 1030 80 1160 300Z" fill="#C2AFE0" />
      <path d="M1030 80 1060 132 1036 122 1016 140 1000 130Z" fill="#FFFEFA" />
      <path d="M1030 80V30" stroke="#403B35" strokeWidth="5" />
      <path d="M1032 32h46l-12 14 12 14h-46Z" fill="#F2D58B" />
      <g fill="#FFFEFA">
        <ellipse cx="930" cy="70" rx="44" ry="16" />
        <ellipse cx="1140" cy="110" rx="36" ry="14" />
      </g>

      {/* Jalur petualangan 1 → 4 */}
      <path
        d="M180 370C240 300 330 260 470 220S640 330 760 360 960 250 1030 160"
        fill="none"
        stroke="#F2D58B"
        strokeWidth="26"
        strokeLinecap="round"
      />
      <path
        d="M180 370C240 300 330 260 470 220S640 330 760 360 960 250 1030 160"
        fill="none"
        stroke="#B77C35"
        strokeWidth="4"
        strokeDasharray="12 16"
        strokeLinecap="round"
      />
      {/* mawar angin */}
      <g transform="translate(70 70)">
        <circle r="34" fill="#FFFEFA" stroke="#E8DCC7" strokeWidth="4" />
        <path d="M0-26 7 0 0 26-7 0Z" fill="#B95F56" />
        <text x="-6" y="-36" fontSize="16" fontWeight="800" fill="#403B35" fontFamily="Nunito Variable, sans-serif">U</text>
      </g>
    </svg>
  );
}
