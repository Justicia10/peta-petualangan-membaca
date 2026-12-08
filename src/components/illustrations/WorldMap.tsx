import { Bunting, Butterfly, Cloud, FONT, Flower, House, LetterBlock, PineTree, RoundTree, SignPost } from "./scenery";

/**
 * Peta dunia petualangan (CLIENT_REVISION CR-01) — ilustrasi orisinal berlapis:
 * langit, bukit, sungai dengan jembatan, jalan setapak berbatu, dan empat wilayah yang
 * sesuai materi: (1) Gerbang Huruf (taman huruf, gerbang, balok huruf), (2) Hutan Suku Kata
 * (pepohonan, papan "ba-ju"), (3) Kampung Cerita (rumah & perpustakaan), (4) Puncak Tantangan
 * (gunung, bendera bintang). Penanda pos yang bisa diklik diletakkan di atasnya oleh AdventureMap.
 */
const PATH = "M180 372C238 300 330 262 468 222S640 330 762 362 960 252 1030 162";

export function WorldMap({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 520" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="map-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd3ff" />
          <stop offset="1" stopColor="#d7f2ff" />
        </linearGradient>
        <linearGradient id="map-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b2f2bb" />
          <stop offset="1" stopColor="#8ce99a" />
        </linearGradient>
        <linearGradient id="map-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#74c0fc" />
          <stop offset="1" stopColor="#4dabf7" />
        </linearGradient>
      </defs>

      {/* Langit & latar jauh */}
      <rect width="1200" height="520" fill="url(#map-sky)" />
      <circle cx="560" cy="48" r="34" fill="#ffe066" />
      <circle cx="560" cy="48" r="48" fill="#ffe066" opacity="0.25" />
      <Cloud x={300} y={60} s={0.9} />
      <Cloud x={840} y={44} s={0.7} />
      <Cloud x={1130} y={250} s={0.6} />
      <path d="M380 40q8-8 16 0q8-8 16 0M420 60q6-6 12 0q6-6 12 0" stroke="#4c6ef5" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M0 150C140 96 260 120 380 140S620 96 760 128 1000 84 1200 120V520H0Z" fill="#a9e34b" opacity="0.55" />
      <path d="M0 176C160 136 300 170 460 166S720 140 880 170 1080 150 1200 160V520H0Z" fill="url(#map-ground)" />

      {/* Wilayah 4: Puncak Tantangan */}
      <path d="M842 120C900 60 940 60 980 80S1080 40 1180 120V260H842Z" fill="#e5dbff" opacity="0.8" />
      <path d="M1006 228 1138 228 1072 120Z" fill="#9775fa" />
      <path d="M880 286 1030 50 1180 286Z" fill="#b197fc" />
      <path d="M1030 50 1066 108 1044 100 1028 120 1012 104 996 110Z" fill="#ffffff" />
      <path d="M1030 50 1180 286H1112Z" fill="#9775fa" opacity="0.45" />
      <path d="M1030 52V4" stroke="#5f3dc4" strokeWidth="5" strokeLinecap="round" />
      <path d="M1032 6h52l-14 15 14 15h-52Z" fill="#ffd43b" />
      <path d="M1052 12l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#f08c00" />
      <path d="M960 262q30-14 40-40M1000 222q24-10 30-30" stroke="#ffffff" strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" fill="none" />
      <Cloud x={930} y={110} s={0.45} />
      <Bunting x1={900} x2={1170} y={300} sag={10} colors={["#ff6b6b", "#ffd43b", "#51cf66", "#339af0", "#845ef7"]} />

      {/* Sungai & jembatan */}
      <path d="M700 0C640 90 724 150 690 236S560 330 572 420 540 520 540 520" fill="none" stroke="url(#map-river)" strokeWidth="40" strokeLinecap="round" />
      <path d="M700 0C640 90 724 150 690 236S560 330 572 420 540 520 540 520" fill="none" stroke="#d0ebff" strokeWidth="5" strokeDasharray="16 26" strokeLinecap="round" />
      <g transform="translate(626 306) rotate(-18)">
        <rect x="-50" y="-14" width="100" height="28" rx="10" fill="#c97a40" />
        <path d="M-46-14v-12M-22-14v-12M2-14v-12M26-14v-12M46-14v-12" stroke="#8b5e3c" strokeWidth="5" strokeLinecap="round" />
        <path d="M-48-24h96" stroke="#8b5e3c" strokeWidth="4" />
      </g>

      {/* Wilayah 1: Gerbang Huruf — taman huruf */}
      <ellipse cx="180" cy="402" rx="200" ry="104" fill="#ffd8c2" />
      <ellipse cx="180" cy="402" rx="170" ry="80" fill="#ffe8d9" />
      <g transform="translate(180 334)">
        <rect x="-74" y="-34" width="22" height="104" rx="7" fill="#e8590c" />
        <rect x="52" y="-34" width="22" height="104" rx="7" fill="#e8590c" />
        <path d="M-88-30Q0-108 88-30V-12Q0-86-88-12Z" fill="#ff8a65" />
        <rect x="-60" y="-98" width="120" height="30" rx="10" fill="#fff4e6" stroke="#e8590c" strokeWidth="3" />
        <text x="0" y="-77" textAnchor="middle" fontFamily={FONT} fontSize="16" fontWeight="900" fill="#d9480f">
          GERBANG HURUF
        </text>
      </g>
      <LetterBlock x={60} y={420} letter="b" color="#ffa8a8" s={0.8} />
      <LetterBlock x={96} y={448} letter="d" color="#ffd43b" s={0.8} />
      <LetterBlock x={298} y={420} letter="p" color="#a5d8ff" s={0.8} />
      <LetterBlock x={262} y={450} letter="q" color="#b2f2bb" s={0.8} />
      {[[40, 360, "#f06595"], [320, 362, "#ffd43b"], [140, 470, "#ff6b6b"], [224, 476, "#845ef7"], [350, 470, "#f06595"]].map(([x, y, c]) => (
        <Flower key={`${x}-${y}`} x={x as number} y={y as number} color={c as string} />
      ))}

      {/* Wilayah 2: Hutan Suku Kata */}
      <ellipse cx="462" cy="214" rx="214" ry="112" fill="#69db7c" />
      <ellipse cx="462" cy="226" rx="176" ry="80" fill="#8ce99a" />
      <PineTree x={318} y={190} s={1.05} />
      <PineTree x={360} y={150} s={1.25} />
      <RoundTree x={410} y={124} s={0.85} />
      <PineTree x={560} y={146} s={1.2} />
      <RoundTree x={612} y={210} s={0.8} />
      <PineTree x={596} y={262} s={0.9} />
      <PineTree x={330} y={276} s={0.85} />
      <g transform="translate(372 300)">
        <ellipse cx="0" cy="0" rx="14" ry="8" fill="#ff6b6b" />
        <rect x="-4" y="0" width="8" height="10" rx="3" fill="#fff4e6" />
        <circle cx="-5" cy="-2" r="2" fill="#fff" />
        <circle cx="5" cy="-1" r="2" fill="#fff" />
      </g>
      <g transform="translate(540 300)">
        <rect x="-3" y="-14" width="6" height="36" rx="3" fill="#8b5e3c" />
        <rect x="-50" y="-44" width="46" height="30" rx="7" fill="#ffd43b" />
        <rect x="4" y="-44" width="46" height="30" rx="7" fill="#74c0fc" />
        <text x="-27" y="-22" textAnchor="middle" fontFamily={FONT} fontSize="19" fontWeight="900" fill="#2f2a4a">ba</text>
        <text x="27" y="-22" textAnchor="middle" fontFamily={FONT} fontSize="19" fontWeight="900" fill="#2f2a4a">ju</text>
      </g>

      {/* Wilayah 3: Kampung Cerita */}
      <ellipse cx="850" cy="420" rx="290" ry="100" fill="#d0ebff" />
      <ellipse cx="850" cy="424" rx="250" ry="76" fill="#e7f5ff" />
      <House x={664} y={366} roof="#4dabf7" s={0.82} />
      <House x={884} y={322} roof="#b197fc" s={0.72} />
      <g transform="translate(1010 446)">
        <rect x="-62" y="-6" width="124" height="66" rx="8" fill="#fff8e1" />
        <path d="M-74 0 0-44 74 0Z" fill="#ff922b" />
        <rect x="-48" y="-32" width="96" height="22" rx="6" fill="#ffffff" stroke="#e8590c" strokeWidth="2" />
        <text x="0" y="-16" textAnchor="middle" fontFamily={FONT} fontSize="12" fontWeight="900" fill="#d9480f">
          PERPUSTAKAAN
        </text>
        <rect x="-12" y="26" width="24" height="34" rx="4" fill="#8b5e3c" />
        <path d="M-46 14h22v26h-22ZM24 14h22v26H24Z" fill="#74c0fc" />
        <path d="M-35 14v26M35 14v26" stroke="#fff" strokeWidth="2" />
      </g>
      <g transform="translate(1118 486)">
        <rect x="-16" y="-10" width="32" height="24" rx="4" fill="#adb5bd" />
        <path d="M-20-10h40" stroke="#8b5e3c" strokeWidth="4" />
        <path d="M-14-10V-38H14V-10M-18-38h36" stroke="#8b5e3c" strokeWidth="4" fill="none" />
      </g>
      <RoundTree x={608} y={444} s={0.6} />
      <RoundTree x={1150} y={416} s={0.5} />
      <Flower x={700} y={470} color="#ffd43b" />
      <Flower x={848} y={474} color="#f06595" />

      {/* Jalan setapak 1 → 4 */}
      <path d={PATH} fill="none" stroke="#f1d58a" strokeWidth="30" strokeLinecap="round" />
      <path d={PATH} fill="none" stroke="#ffe8a3" strokeWidth="22" strokeLinecap="round" />
      <path d={PATH} fill="none" stroke="#c78f3c" strokeWidth="4" strokeDasharray="10 18" strokeLinecap="round" />

      {/* Hiasan kecil */}
      <Butterfly x={256} y={256} color="#f783ac" />
      <Butterfly x={700} y={180} color="#b197fc" />
      <Butterfly x={1110} y={330} color="#ffd43b" />
      <SignPost x={86} y={210} label="Mulai di sini!" color="#ffe066" />
      <Flower x={1170} y={500} color="#ff6b6b" />
      <Flower x={900} y={500} color="#ffd43b" />

      {/* Mawar angin */}
      <g transform="translate(66 64)">
        <circle r="36" fill="#ffffff" stroke="#ffe066" strokeWidth="5" />
        <path d="M0-28 7 0 0 28-7 0Z" fill="#e03131" />
        <path d="M0 28-7 0 0 0Z" fill="#1971c2" />
        <text x="0" y="-40" textAnchor="middle" fontFamily={FONT} fontSize="15" fontWeight="900" fill="#2f2a4a">U</text>
      </g>
    </svg>
  );
}
