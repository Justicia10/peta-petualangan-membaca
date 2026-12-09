import {
  Bunting,
  Butterfly,
  Cloud,
  FONT,
  Flower,
  House,
  Kid,
  LetterBlock,
  PineTree,
  RoundTree,
  SignPost,
  Sparkle,
  SyllableBubble,
} from "./scenery";

/**
 * Peta dunia petualangan (CLIENT_REVISION CR-01) — ilustrasi orisinal berlapis:
 * langit, bukit, sungai dengan jembatan balok, jalan setapak berjejak kaki, dan empat wilayah
 * yang sesuai materi: (1) Gerbang Huruf (pelangi, gerbang, balok huruf b-d-p-q), (2) Hutan Suku
 * Kata (pepohonan, gelembung suku kata dari bahan ajar), (3) Kampung Cerita (rumah, perpustakaan,
 * anak membaca), (4) Puncak Tantangan (gunung, bendera bintang, anak bersorak).
 * Hiasan bergerak pelan (dimatikan oleh prefers-reduced-motion) dan bereaksi saat disorot.
 * Penanda pos yang bisa diklik diletakkan di atasnya oleh AdventureMap.
 */

type Pt = readonly [number, number];
/** Jalan setapak 1 → 4 sebagai tiga kurva Bézier kubik (sama dengan PATH). */
const SEGMENTS: ReadonlyArray<readonly [Pt, Pt, Pt, Pt]> = [
  [[180, 372], [238, 300], [330, 262], [468, 222]],
  [[468, 222], [606, 182], [640, 330], [762, 362]],
  [[762, 362], [884, 394], [960, 252], [1030, 162]],
];
const PATH = "M180 372C238 300 330 262 468 222S640 330 762 362 960 252 1030 162";

/** Jejak kaki kiri-kanan bergantian di sepanjang jalan setapak (dihitung sekali). */
const FOOTPRINTS = (() => {
  const prints: Array<{ x: number; y: number; angle: number; side: number }> = [];
  let index = 0;
  for (const [p0, p1, p2, p3] of SEGMENTS) {
    const steps = 13;
    for (let i = 1; i < steps; i += 1) {
      const t = i / steps;
      const u = 1 - t;
      const x = u ** 3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t ** 3 * p3[0];
      const y = u ** 3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t ** 3 * p3[1];
      const dx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
      const dy = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
      prints.push({ x, y, angle, side: index % 2 === 0 ? -1 : 1 });
      index += 1;
    }
  }
  return prints;
})();

const RAINBOW = ["#ff6b6b", "#ffa94d", "#ffd43b", "#69db7c", "#4dabf7", "#9775fa"];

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
      <g transform="translate(780 62)">
        <circle r="48" fill="#ffe066" opacity="0.25" className="map-pulse" />
        <circle r="34" fill="#ffe066" />
        <circle cx="-11" cy="-4" r="3" fill="#2f2a4a" />
        <circle cx="11" cy="-4" r="3" fill="#2f2a4a" />
        <path d="M-10 8q10 9 20 0" stroke="#2f2a4a" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="-19" cy="6" r="5" fill="#ff922b" opacity="0.45" />
        <circle cx="19" cy="6" r="5" fill="#ff922b" opacity="0.45" />
      </g>
      <g className="map-drift">
        <Cloud x={300} y={60} s={0.9} />
        <Cloud x={900} y={40} s={0.6} />
      </g>
      <g className="map-drift map-drift--slow">
        <Cloud x={1130} y={250} s={0.6} />
        <Cloud x={190} y={150} s={0.45} opacity={0.8} />
      </g>
      <path d="M396 92q8-8 16 0q8-8 16 0M436 112q6-6 12 0q6-6 12 0" stroke="#4c6ef5" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {[[150, 40, 0.9, "#ffd43b", 0], [470, 22, 0.7, "#ffffff", 0.8], [850, 140, 0.8, "#ffd43b", 1.6], [920, 26, 0.7, "#ffffff", 0.4], [1180, 40, 0.8, "#ffd43b", 1.2], [640, 120, 0.6, "#ffffff", 2]].map(
        ([x, y, s, c, d]) => (
          <Sparkle key={`${x}-${y}`} x={x as number} y={y as number} s={s as number} color={c as string} delay={d as number} />
        ),
      )}

      {/* Balon udara */}
      <g transform="translate(244 74)">
        <g className="map-bob map-hover" style={{ animationDelay: "0.6s" }}>
          <path d="M0-34C24-34 32-14 28 2 24 16 10 24 6 30H-6C-10 24-24 16-28 2-32-14-24-34 0-34Z" fill="#ff8787" />
          <path d="M0-34C10-34 13-14 12 2 11 16 4 24 3 30H-3C-4 24-11 16-12 2-13-14-10-34 0-34Z" fill="#ffd43b" />
          <text y="4" textAnchor="middle" fontFamily={FONT} fontSize="18" fontWeight="900" fill="#2f2a4a">a</text>
          <path d="M-5 30-7 40M5 30 7 40" stroke="#8b5e3c" strokeWidth="1.6" />
          <rect x="-9" y="40" width="18" height="12" rx="3" fill="#c97a40" />
        </g>
      </g>

      {/* Bukit */}
      <path d="M0 150C140 96 260 120 380 140S620 96 760 128 1000 84 1200 120V520H0Z" fill="#a9e34b" opacity="0.55" />
      <path d="M0 176C160 136 300 170 460 166S720 140 880 170 1080 150 1200 160V520H0Z" fill="url(#map-ground)" />

      {/* Pelangi di belakang Gerbang Huruf */}
      <g opacity="0.85">
        {RAINBOW.map((color, i) => {
          const r = 158 - i * 11;
          return <path key={color} d={`M${180 - r} 318A${r} ${r} 0 0 1 ${180 + r} 318`} stroke={color} strokeWidth="11" fill="none" />;
        })}
      </g>

      {/* Wilayah 4: Puncak Tantangan */}
      <path d="M842 120C900 60 940 60 980 80S1080 40 1180 120V260H842Z" fill="#e5dbff" opacity="0.8" />
      <path d="M1006 228 1138 228 1072 120Z" fill="#9775fa" />
      <path d="M880 286 1030 50 1180 286Z" fill="#b197fc" />
      <path d="M1030 50 1066 108 1044 100 1028 120 1012 104 996 110Z" fill="#ffffff" />
      <path d="M1030 50 1180 286H1112Z" fill="#9775fa" opacity="0.45" />
      <path d="M1030 52V4" stroke="#5f3dc4" strokeWidth="5" strokeLinecap="round" />
      <g className="map-flag">
        <path d="M1032 6h52l-14 15 14 15h-52Z" fill="#ffd43b" />
        <path d="M1052 12l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#f08c00" />
      </g>
      <path d="M960 262q30-14 40-40M1000 222q24-10 30-30" stroke="#ffffff" strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" fill="none" />
      <Cloud x={930} y={110} s={0.45} />
      <Bunting x1={900} x2={1170} y={300} sag={10} colors={["#ff6b6b", "#ffd43b", "#51cf66", "#339af0", "#845ef7"]} />

      {/* Sungai & jembatan balok warna-warni */}
      <path d="M700 0C640 90 724 150 690 236S560 330 572 420 540 520 540 520" fill="none" stroke="url(#map-river)" strokeWidth="40" strokeLinecap="round" />
      <path d="M700 0C640 90 724 150 690 236S560 330 572 420 540 520 540 520" fill="none" stroke="#d0ebff" strokeWidth="5" strokeDasharray="16 26" strokeLinecap="round" className="map-flow" />
      <g transform="translate(586 470)">
        <g className="map-bob" style={{ animationDelay: "1.2s" }}>
          <path d="M-14 0h28l-6 8h-16Z" fill="#ffffff" />
          <path d="M0 0v-16l10 12Z" fill="#ff8787" />
        </g>
      </g>
      <g transform="translate(626 306) rotate(-18)">
        <path d="M-58 10Q0-20 58 10" stroke="#8b5e3c" strokeWidth="6" fill="none" />
        {["#ff6b6b", "#ffa94d", "#ffd43b", "#69db7c", "#4dabf7"].map((color, i) => (
          <rect key={color} x={-50 + i * 20} y={-14 + Math.abs(i - 2) * 3} width="19" height="26" rx="4" fill={color} stroke="#8b5e3c" strokeWidth="2" />
        ))}
        <path d="M-50-28Q0-48 50-28" stroke="#8b5e3c" strokeWidth="4" fill="none" />
        <path d="M-46-28v16M-22-37v18M2-40v20M26-37v18M46-28v16" stroke="#8b5e3c" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Wilayah 1: Gerbang Huruf — taman huruf */}
      <ellipse cx="180" cy="402" rx="200" ry="104" fill="#ffd8c2" />
      <ellipse cx="180" cy="402" rx="170" ry="80" fill="#ffe8d9" />
      <g transform="translate(180 334)">
        <rect x="-74" y="-34" width="22" height="104" rx="7" fill="#e8590c" />
        <rect x="52" y="-34" width="22" height="104" rx="7" fill="#e8590c" />
        <path d="M-88-30Q0-108 88-30V-12Q0-86-88-12Z" fill="#ff8a65" />
        <rect x="-60" y="-98" width="120" height="30" rx="10" fill="#fff4e6" stroke="#e8590c" strokeWidth="3" />
        <text x="0" y="-76" textAnchor="middle" fontFamily={FONT} fontSize="19" fontWeight="900" fill="#d9480f">
          Aa  Bb  Cc
        </text>
      </g>
      {([[60, 420, "b", "#ffa8a8"], [96, 448, "d", "#ffd43b"], [298, 420, "p", "#a5d8ff"], [262, 450, "q", "#b2f2bb"]] as const).map(([x, y, letter, color]) => (
        <g key={letter} className="map-hover">
          <LetterBlock x={x} y={y} letter={letter} color={color} s={0.8} />
        </g>
      ))}
      {[[40, 360, "#f06595"], [320, 362, "#ffd43b"], [140, 470, "#ff6b6b"], [224, 476, "#845ef7"], [350, 470, "#f06595"], [20, 470, "#ffd43b"]].map(([x, y, c]) => (
        <Flower key={`${x}-${y}`} x={x as number} y={y as number} color={c as string} />
      ))}
      <g className="map-hover">
        <Kid x={28} y={330} s={0.78} pose="wave" shirt="#ff8787" pants="#4c6ef5" skin="#c68b59" hair="#2b1d14" />
      </g>
      <g className="map-hover">
        <Kid x={62} y={344} s={0.72} pose="cheer" shirt="#ffd43b" pants="#e64980" skin="#e0a878" hair="#5c3b28" />
      </g>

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
      <SyllableBubble x={318} y={86} text="cu" color="#ffc9c9" delay={0} />
      <SyllableBubble x={478} y={70} text="nga" color="#d0bfff" delay={0.9} />
      <SyllableBubble x={640} y={60} text="nya" color="#a5d8ff" delay={1.8} />
      <SyllableBubble x={406} y={42} text="se" color="#ffec99" delay={2.4} />
      <g className="map-hover">
        <Kid x={286} y={322} s={0.72} pose="look" shirt="#69db7c" pants="#495057" skin="#e0a878" hair="#3b2a20" />
      </g>
      <g transform="translate(276 264)">
        <g className="map-flutter">
          <Butterfly x={0} y={0} color="#f783ac" />
        </g>
      </g>

      {/* Wilayah 3: Kampung Cerita */}
      <ellipse cx="850" cy="420" rx="290" ry="100" fill="#d0ebff" />
      <ellipse cx="850" cy="424" rx="250" ry="76" fill="#e7f5ff" />
      <House x={664} y={366} roof="#4dabf7" s={0.82} />
      <House x={884} y={322} roof="#b197fc" s={0.72} />
      <g transform="translate(1010 446)">
        <rect x="-62" y="-6" width="124" height="66" rx="8" fill="#fff8e1" />
        <path d="M-74 0 0-44 74 0Z" fill="#ff922b" />
        <circle cx="0" cy="-16" r="10" fill="#fff8e1" />
        <path d="M-6-19q6-3 6 1q0-4 6-1v8q-6-3-6 1q0-4-6-1Z" fill="#4dabf7" />
        <rect x="-56" y="0" width="112" height="20" rx="6" fill="#ffffff" stroke="#e8590c" strokeWidth="2" />
        <text x="0" y="15" textAnchor="middle" fontFamily={FONT} fontSize="14" fontWeight="900" fill="#d9480f">
          Perpustakaan
        </text>
        <rect x="-11" y="30" width="22" height="30" rx="4" fill="#8b5e3c" />
        <path d="M-48 26h22v20h-22ZM26 26h22v20H26Z" fill="#74c0fc" />
        <path d="M-37 26v20M37 26v20" stroke="#fff" strokeWidth="2" />
      </g>
      <g transform="translate(1118 486)">
        <rect x="-16" y="-10" width="32" height="24" rx="4" fill="#adb5bd" />
        <path d="M-20-10h40" stroke="#8b5e3c" strokeWidth="4" />
        <path d="M-14-10V-38H14V-10M-18-38h36" stroke="#8b5e3c" strokeWidth="4" fill="none" />
      </g>
      {/* Tikar baca di depan perpustakaan */}
      <g transform="translate(904 486)">
        <rect x="-44" y="-8" width="88" height="22" rx="6" fill="#ffd8a8" stroke="#ffa94d" strokeWidth="2" />
        <path d="M-30-8v22M-10-8v22M10-8v22M30-8v22" stroke="#ffa94d" strokeWidth="2" opacity="0.6" />
      </g>
      <g className="map-hover">
        <Kid x={884} y={496} s={0.66} pose="read" shirt="#b197fc" pants="#495057" skin="#8d5a3b" hair="#1d1410" book="#ff8787" />
      </g>
      <g className="map-hover">
        <Kid x={926} y={496} s={0.62} pose="read" flip shirt="#ffa94d" pants="#1c7ed6" skin="#e0a878" hair="#5c3b28" book="#74c0fc" />
      </g>
      <RoundTree x={608} y={444} s={0.6} />
      <Flower x={700} y={470} color="#ffd43b" />
      <Flower x={848} y={474} color="#f06595" />
      {/* Layang-layang di atas kampung */}
      <g transform="translate(830 214)">
        <g className="map-bob map-hover" style={{ animationDelay: "0.3s" }}>
          <path d="M0-26 18 0 0 30-18 0Z" fill="#ff6b6b" />
          <path d="M0-26V30M-18 0h36" stroke="#ffffff" strokeWidth="2" />
          <path d="M0 30q-10 14 4 22t-2 24" stroke="#8b5e3c" strokeWidth="2" fill="none" />
          <path d="M-2 44h8M-4 60h8" stroke="#ffd43b" strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>

      {/* Anak bersorak di kaki Puncak */}
      <g className="map-hover">
        <Kid x={1140} y={402} s={0.66} pose="cheer" shirt="#4dabf7" pants="#495057" skin="#c68b59" hair="#2b1d14" />
      </g>
      <g className="map-hover">
        <Kid x={1176} y={410} s={0.6} pose="wave" flip shirt="#f783ac" pants="#5f3dc4" skin="#e0a878" hair="#3b2a20" />
      </g>

      {/* Jalan setapak 1 → 4 dengan jejak kaki */}
      <path d={PATH} fill="none" stroke="#f1d58a" strokeWidth="30" strokeLinecap="round" />
      <path d={PATH} fill="none" stroke="#ffe8a3" strokeWidth="22" strokeLinecap="round" />
      {FOOTPRINTS.map(({ x, y, angle, side }) => (
        <g key={`${x.toFixed(1)}-${y.toFixed(1)}`} transform={`translate(${x} ${y}) rotate(${angle + 90}) translate(${side * 5} 0)`} fill="#c78f3c" opacity="0.7">
          <ellipse cx="0" cy="1" rx="3.2" ry="5" />
          <circle cx={-1.8 * side} cy="-6" r="1.3" />
          <circle cx="0.6" cy="-6.8" r="1.3" />
          <circle cx={2.6 * side} cy="-5.6" r="1.2" />
        </g>
      ))}

      {/* Hiasan kecil */}
      <g transform="translate(700 180)">
        <g className="map-flutter" style={{ animationDelay: "1s" }}>
          <Butterfly x={0} y={0} color="#b197fc" />
        </g>
      </g>
      <g transform="translate(1110 330)">
        <g className="map-flutter" style={{ animationDelay: "2s" }}>
          <Butterfly x={0} y={0} color="#ffd43b" />
        </g>
      </g>
      <SignPost x={86} y={210} label="Mulai di sini!" color="#ffe066" />
      <Flower x={1170} y={500} color="#ff6b6b" />
      <Flower x={790} y={500} color="#ffd43b" />
      <Flower x={420} y={470} color="#845ef7" />
      <Flower x={480} y={500} color="#ff6b6b" />

      {/* Mawar angin */}
      <g transform="translate(66 64)">
        <circle r="36" fill="#ffffff" stroke="#ffe066" strokeWidth="5" />
        <g className="map-compass">
          <path d="M0-28 7 0 0 28-7 0Z" fill="#e03131" />
          <path d="M0 28-7 0 0 0Z" fill="#1971c2" />
        </g>
        <text x="0" y="-40" textAnchor="middle" fontFamily={FONT} fontSize="15" fontWeight="900" fill="#2f2a4a">U</text>
      </g>

      {/* Bingkai buku cerita */}
      <rect x="10" y="10" width="1180" height="500" rx="22" fill="none" stroke="#ffffff" strokeWidth="4" strokeDasharray="2 14" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}
