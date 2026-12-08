/** Potongan ilustrasi bergaya flat storybook yang dipakai ulang di peta dan latar halaman. */
export const FONT = "Nunito Variable, Nunito, sans-serif";

export function Cloud({ x, y, s = 1, opacity = 0.95 }: { x: number; y: number; s?: number; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#ffffff" opacity={opacity}>
      <ellipse cx="0" cy="0" rx="62" ry="24" />
      <ellipse cx="-28" cy="-14" rx="30" ry="24" />
      <ellipse cx="18" cy="-20" rx="36" ry="30" />
    </g>
  );
}

export function RoundTree({ x, y, s = 1, color = "#2f9e44", light = "#69db7c" }: { x: number; y: number; s?: number; color?: string; light?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-6" y="-6" width="12" height="40" rx="5" fill="#8b5e3c" />
      <circle cx="0" cy="-30" r="34" fill={color} />
      <circle cx="-14" cy="-42" r="14" fill={light} opacity="0.65" />
      <circle cx="16" cy="-20" r="6" fill="#ff8787" />
      <circle cx="-10" cy="-16" r="5" fill="#ff8787" />
    </g>
  );
}

export function PineTree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-5" y="-2" width="10" height="26" rx="4" fill="#8b5e3c" />
      <path d="M0-74 30-26H-30Z" fill="#2b8a3e" />
      <path d="M0-56 34-4H-34Z" fill="#2f9e44" />
      <path d="M0-74 12-55H-6Z" fill="#8ce99a" opacity="0.7" />
    </g>
  );
}

export function Flower({ x, y, color = "#f06595", s = 1 }: { x: number; y: number; color?: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0v16" stroke="#2f9e44" strokeWidth="3" />
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse key={angle} cx="0" cy="-6" rx="4.5" ry="7" fill={color} transform={`rotate(${angle})`} />
      ))}
      <circle r="4" fill="#ffd43b" />
    </g>
  );
}

export function House({ x, y, roof = "#ff8a65", wall = "#ffffff", s = 1 }: { x: number; y: number; roof?: string; wall?: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-34" y="0" width="68" height="54" rx="6" fill={wall} />
      <path d="M-44 6 0-32 44 6Z" fill={roof} />
      <rect x="-9" y="24" width="18" height="30" rx="4" fill="#8b5e3c" />
      <rect x="-28" y="12" width="14" height="13" rx="3" fill="#a5d8ff" />
      <rect x="14" y="12" width="14" height="13" rx="3" fill="#a5d8ff" />
    </g>
  );
}

export function Butterfly({ x, y, color = "#b197fc" }: { x: number; y: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="-7" cy="-4" rx="8" ry="6" fill={color} transform="rotate(-25 -7 -4)" />
      <ellipse cx="7" cy="-4" rx="8" ry="6" fill={color} transform="rotate(25 7 -4)" />
      <ellipse cx="-5" cy="5" rx="5" ry="4" fill={color} opacity="0.8" />
      <ellipse cx="5" cy="5" rx="5" ry="4" fill={color} opacity="0.8" />
      <rect x="-1.5" y="-8" width="3" height="16" rx="1.5" fill="#2f2a4a" />
    </g>
  );
}

export function LetterBlock({ x, y, letter, color, s = 1 }: { x: number; y: number; letter: string; color: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-22" y="-22" width="44" height="44" rx="8" fill={color} />
      <rect x="-22" y="14" width="44" height="8" rx="4" fill="#000" opacity="0.12" />
      <text x="0" y="9" textAnchor="middle" fontFamily={FONT} fontSize="28" fontWeight="900" fill="#2f2a4a">
        {letter}
      </text>
    </g>
  );
}

export function Bunting({ x1, x2, y, sag = 30, colors }: { x1: number; x2: number; y: number; sag?: number; colors: string[] }) {
  const count = Math.max(4, Math.round((x2 - x1) / 70));
  const flags = Array.from({ length: count }, (_, i) => {
    const t = (i + 0.5) / count;
    const fx = x1 + (x2 - x1) * t;
    const fy = y + sag * 4 * t * (1 - t);
    return (
      <path key={i} d={`M${fx - 18} ${fy} L${fx + 18} ${fy} L${fx} ${fy + 34} Z`} fill={colors[i % colors.length]} />
    );
  });
  return (
    <g>
      <path d={`M${x1} ${y} Q${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`} stroke="#8b5e3c" strokeWidth="3" fill="none" />
      {flags}
    </g>
  );
}

export function SignPost({ x, y, label, color = "#ffd43b" }: { x: number; y: number; label: string; color?: string }) {
  const width = Math.max(90, label.length * 12 + 26);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-4" y="0" width="8" height="46" rx="3" fill="#8b5e3c" />
      <rect x={-width / 2} y="-30" width={width} height="32" rx="8" fill={color} stroke="#8b5e3c" strokeWidth="3" />
      <text x="0" y="-8" textAnchor="middle" fontFamily={FONT} fontSize="17" fontWeight="900" fill="#2f2a4a">
        {label}
      </text>
    </g>
  );
}

type KidPose = "wave" | "cheer" | "read" | "look";

/** Anak kecil bergaya flat (tinggi ±72 unit, titik acuan di kaki). Pose sederhana untuk menghidupkan peta. */
export function Kid({
  x,
  y,
  s = 1,
  skin = "#e0a878",
  shirt = "#ff8787",
  hair = "#3b2a20",
  pants = "#4c6ef5",
  pose = "wave",
  flip = false,
  book = "#ffd43b",
}: {
  x: number;
  y: number;
  s?: number;
  skin?: string;
  shirt?: string;
  hair?: string;
  pants?: string;
  pose?: KidPose;
  flip?: boolean;
  book?: string;
}) {
  const arm = { stroke: shirt, strokeWidth: 7, strokeLinecap: "round" as const, fill: "none" };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g className="map-hop">
        <ellipse cx="0" cy="2" rx="16" ry="4" fill="#000" opacity="0.12" />
        <path d="M-6-24v20M6-24v20" stroke={pants} strokeWidth="8" strokeLinecap="round" />
        <ellipse cx="-7" cy="-2" rx="6" ry="3.5" fill="#495057" />
        <ellipse cx="7" cy="-2" rx="6" ry="3.5" fill="#495057" />
        <rect x="-13" y="-50" width="26" height="30" rx="10" fill={shirt} />
        {pose === "wave" && (
          <>
            <path d="M-11-44-19-28" {...arm} />
            <circle cx="-19" cy="-27" r="4" fill={skin} />
            <g className="map-wave">
              <path d="M11-44 23-64" {...arm} />
              <circle cx="24" cy="-66" r="4.5" fill={skin} />
            </g>
          </>
        )}
        {pose === "cheer" && (
          <g className="map-wave">
            <path d="M-11-44-22-64M11-44 22-64" {...arm} />
            <circle cx="-23" cy="-66" r="4.5" fill={skin} />
            <circle cx="23" cy="-66" r="4.5" fill={skin} />
          </g>
        )}
        {pose === "read" && (
          <>
            <path d="M-11-44-8-32M11-44 8-32" {...arm} />
            <path d="M-17-44 0-40 17-44 17-26 0-22-17-26Z" fill={book} stroke="#8b5e3c" strokeWidth="2" strokeLinejoin="round" />
            <path d="M0-40v18" stroke="#8b5e3c" strokeWidth="2" />
            <path d="M-13-36h9M-13-31h9M4-36h9M4-31h9" stroke="#ffffff" strokeWidth="1.6" opacity="0.8" />
          </>
        )}
        {pose === "look" && (
          <>
            <path d="M-11-44-18-28" {...arm} />
            <circle cx="-18" cy="-27" r="4" fill={skin} />
            <path d="M11-44 24-48" {...arm} />
            <circle cx="25" cy="-48" r="4" fill={skin} />
            <path d="M27-50 32-56" stroke="#8b5e3c" strokeWidth="4" strokeLinecap="round" />
            <circle cx="37" cy="-61" r="8" fill="#d0ebff" stroke="#495057" strokeWidth="3" />
          </>
        )}
        <circle cx="0" cy="-64" r="14" fill={skin} />
        <path d="M-14-65a14 14 0 0 1 28 0q-7-7-14-6q-8-1-14 6Z" fill={hair} />
        <circle cx="-5" cy="-63" r="1.9" fill="#2f2a4a" />
        <circle cx="5" cy="-63" r="1.9" fill="#2f2a4a" />
        <circle cx="-9" cy="-58" r="2.6" fill="#ff8787" opacity="0.55" />
        <circle cx="9" cy="-58" r="2.6" fill="#ff8787" opacity="0.55" />
        <path d="M-4-57q4 4 8 0" stroke="#2f2a4a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
}

/** Gelembung suku kata yang melayang pelan. */
export function SyllableBubble({ x, y, text, color, delay = 0 }: { x: number; y: number; text: string; color: string; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="map-bob map-hover" style={{ animationDelay: `${delay}s` }}>
        <circle r="24" fill={color} stroke="#ffffff" strokeWidth="4" />
        <circle cx="-9" cy="-10" r="5" fill="#ffffff" opacity="0.55" />
        <text y="7" textAnchor="middle" fontFamily={FONT} fontSize="19" fontWeight="900" fill="#2f2a4a">
          {text}
        </text>
      </g>
    </g>
  );
}

/** Bintang kecil berkelip. */
export function Sparkle({ x, y, s = 1, color = "#ffd43b", delay = 0 }: { x: number; y: number; s?: number; color?: string; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path className="map-twinkle" style={{ animationDelay: `${delay}s` }} d="M0-12 3-3 12 0 3 3 0 12-3 3-12 0-3-3Z" fill={color} />
    </g>
  );
}

/** Anak duduk (titik acuan di dudukan). Dipakai untuk ayunan, jungkat-jungkit, dan lingkaran baca. */
export function SitKid({
  x,
  y,
  s = 1,
  skin = "#e0a878",
  shirt = "#ff8787",
  hair = "#3b2a20",
  pants = "#4c6ef5",
  flip = false,
  armsUp = false,
}: {
  x: number;
  y: number;
  s?: number;
  skin?: string;
  shirt?: string;
  hair?: string;
  pants?: string;
  flip?: boolean;
  armsUp?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-2-4H16V12" stroke={pants} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <ellipse cx="19" cy="13" rx="6" ry="3.5" fill="#495057" />
      <rect x="-12" y="-32" width="24" height="30" rx="10" fill={shirt} />
      {armsUp ? (
        <path d="M-8-26-16-42M8-26 16-42" stroke={shirt} strokeWidth="6.5" strokeLinecap="round" />
      ) : (
        <path d="M6-24 18-16" stroke={shirt} strokeWidth="6.5" strokeLinecap="round" />
      )}
      <circle cx="0" cy="-45" r="13" fill={skin} />
      <path d="M-13-46a13 13 0 0 1 26 0q-6-6-13-5q-7-1-13 5Z" fill={hair} />
      <circle cx="4" cy="-45" r="1.8" fill="#2f2a4a" />
      <circle cx="-4" cy="-45" r="1.8" fill="#2f2a4a" />
      <circle cx="8" cy="-40" r="2.4" fill="#ff8787" opacity="0.55" />
      <path d="M-3-39q4 3.5 8 0" stroke="#2f2a4a" strokeWidth="1.7" fill="none" strokeLinecap="round" />
    </g>
  );
}

/** Bola sepak sederhana. */
export function Ball({ r = 10 }: { r?: number }) {
  return (
    <g>
      <circle r={r} fill="#ffffff" stroke="#343a40" strokeWidth="1.6" />
      <path d={`M0-${r * 0.38}l${r * 0.36} ${r * 0.26}-${r * 0.14} ${r * 0.42}h-${r * 0.44}l-${r * 0.14}-${r * 0.42}Z`} fill="#343a40" />
    </g>
  );
}

/** Semak bulat kecil. */
export function Bush({ x, y, s = 1, color = "#40c057" }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="-14" cy="0" r="14" fill={color} />
      <circle cx="12" cy="0" r="15" fill={color} />
      <circle cx="0" cy="-10" r="16" fill={color} />
      <circle cx="-4" cy="-14" r="6" fill="#ffffff" opacity="0.25" />
    </g>
  );
}
