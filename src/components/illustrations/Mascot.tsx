/**
 * Maskot pemandu: burung hantu kecil pembawa buku (SVG lokal, gaya flat ceria).
 * mood "wave" melambai, "cheer" bertepuk/bersorak.
 */
export function Mascot({ size = 120, mood = "wave", className }: { size?: number; mood?: "wave" | "cheer"; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" className={className} aria-hidden="true">
      <ellipse cx="80" cy="150" rx="44" ry="7" fill="#1d3a6e" opacity="0.15" />
      {/* badan */}
      <path d="M38 78q0-46 42-46t42 46v34q0 32-42 32t-42-32Z" fill="#ff922b" />
      <path d="M52 92q0-22 28-22t28 22v24q0 20-28 20t-28-20Z" fill="#ffe8cc" />
      {/* motif dada */}
      <path d="M66 98q4 5 8 0M80 104q4 5 8 0M66 114q4 5 8 0M80 120q4 5 8 0" stroke="#ffa94d" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* telinga */}
      <path d="M46 46 40 20l24 18Z" fill="#e8590c" />
      <path d="M114 46l6-26-24 18Z" fill="#e8590c" />
      {/* mata */}
      <circle cx="62" cy="64" r="18" fill="#fff" />
      <circle cx="98" cy="64" r="18" fill="#fff" />
      <circle cx="64" cy="66" r="8" fill="#2f2a4a" />
      <circle cx="96" cy="66" r="8" fill="#2f2a4a" />
      <circle cx="67" cy="62" r="3" fill="#fff" />
      <circle cx="99" cy="62" r="3" fill="#fff" />
      {/* paruh & pipi */}
      <path d="M74 76h12l-6 10Z" fill="#fab005" />
      <circle cx="48" cy="82" r="6" fill="#f06595" opacity="0.5" />
      <circle cx="112" cy="82" r="6" fill="#f06595" opacity="0.5" />
      {/* topi petualang */}
      <path d="M50 36q30-22 60 0l-4 8q-26-14-52 0Z" fill="#2b8a3e" />
      <circle cx="80" cy="24" r="6" fill="#ffd43b" />
      {/* sayap */}
      {mood === "wave" ? (
        <>
          <path d="M40 92q-22-8-24-34 18 6 26 22Z" fill="#e8590c" />
          <path d="M120 96q12 18 2 34-10-10-10-26Z" fill="#e8590c" />
        </>
      ) : (
        <>
          <path d="M40 92q-24-14-18-40 16 10 22 26Z" fill="#e8590c" />
          <path d="M120 92q24-14 18-40-16 10-22 26Z" fill="#e8590c" />
        </>
      )}
      {/* buku */}
      <rect x="96" y="112" width="34" height="26" rx="4" fill="#4dabf7" transform="rotate(-10 113 125)" />
      <path d="M100 118l26-4" stroke="#fff" strokeWidth="3" transform="rotate(-10 113 125)" />
      {/* kaki */}
      <path d="M66 144h10M84 144h10" stroke="#fab005" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}
