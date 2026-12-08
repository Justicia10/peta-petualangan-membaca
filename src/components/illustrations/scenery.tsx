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
