/**
 * Latar halaman yang tenang (revisi klien 18 Desember 2026: latar bergambar ramai terasa
 * "pusing" bagi anak). Hanya gradasi langit lembut, dua awan samar, dan bukit landai berwarna
 * pucat di bawah. Tidak ada gerak, pohon, batu, atau bunga, sehingga perhatian anak tetap pada
 * panel materi. Warna bukit diberi sedikit nuansa tema pos agar anak tetap tahu sedang di mana.
 */
export type SceneVariant = "map" | "alphabet" | "forest" | "village" | "summit" | "info" | "celebrate";

/** [langit atas, langit bawah, bukit belakang, bukit depan] — semua pucat agar teks tetap kontras. */
const PALETTE: Record<SceneVariant, [string, string, string, string]> = {
  map: ["#d6eeff", "#f4faff", "#e1f3d8", "#d3ecc8"],
  alphabet: ["#ffe6d8", "#fff8f1", "#f8e6d6", "#e4f1d6"],
  forest: ["#dcf3df", "#f5fcf5", "#d5edd5", "#c6e5c6"],
  village: ["#d9edff", "#f6fbff", "#e3f0e0", "#d6eacf"],
  summit: ["#ebe3ff", "#faf7ff", "#e8e1f5", "#dcecd6"],
  info: ["#dff4f7", "#fffcf0", "#e4f3dc", "#d6ecce"],
  celebrate: ["#fff1c9", "#fffbef", "#f4ecd2", "#e1f0d3"],
};

function SoftCloud({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="#ffffff" opacity="0.7">
      <ellipse cx="0" cy="0" rx="70" ry="26" />
      <ellipse cx="-40" cy="8" rx="44" ry="20" />
      <ellipse cx="44" cy="8" rx="48" ry="20" />
    </g>
  );
}

export function SceneBackdrop({ variant = "map", className }: { variant?: SceneVariant; className?: string }) {
  const [skyTop, skyBottom, hillBack, hillFront] = PALETTE[variant];
  const id = `scene-${variant}`;
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className={className ?? "h-full w-full"}
      aria-hidden="true"
      data-scene={variant}
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={skyTop} />
          <stop offset="1" stopColor={skyBottom} />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id}-sky)`} />
      <SoftCloud x={190} y={120} scale={1.1} />
      <SoftCloud x={1390} y={170} scale={0.9} />
      <path d="M0 770C300 720 560 740 820 760S1300 720 1600 750V900H0Z" fill={hillBack} />
      <path d="M0 830C340 800 620 815 900 835S1360 805 1600 820V900H0Z" fill={hillFront} />
    </svg>
  );
}
