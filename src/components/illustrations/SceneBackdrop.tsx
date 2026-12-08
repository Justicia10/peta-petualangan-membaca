import type { ReactNode } from "react";
import { Bunting, Butterfly, Cloud, Flower, House, LetterBlock, PineTree, RoundTree, SignPost } from "./scenery";

/**
 * Latar ilustrasi kontekstual per halaman (CLIENT_REVISION CR-11). Detail diletakkan di tepi
 * (sudut atas & strip bawah) sehingga area tengah tempat panel bacaan tetap tenang.
 * Gaya sama dengan peta (flat storybook, SVG lokal).
 */
export type SceneVariant = "map" | "alphabet" | "forest" | "village" | "summit" | "info" | "celebrate";

const SKY: Record<SceneVariant, [string, string]> = {
  map: ["#8fd3ff", "#e7f8ff"],
  alphabet: ["#ffd8c2", "#fff4e6"],
  forest: ["#b2f2bb", "#ebfbee"],
  village: ["#a5d8ff", "#f0f9ff"],
  summit: ["#d0bfff", "#f6f1ff"],
  info: ["#c5f6fa", "#fff9db"],
  celebrate: ["#ffe066", "#fff9db"],
};

const GROUND: Record<SceneVariant, [string, string]> = {
  map: ["#a9e34b", "#69db7c"],
  alphabet: ["#ffc9a8", "#8ce99a"],
  forest: ["#69db7c", "#2f9e44"],
  village: ["#b2f2bb", "#69db7c"],
  summit: ["#d0bfff", "#8ce99a"],
  info: ["#96f2d7", "#69db7c"],
  celebrate: ["#ffd8a8", "#8ce99a"],
};

function EdgeDetails({ variant }: { variant: SceneVariant }): ReactNode {
  switch (variant) {
    case "alphabet":
      return (
        <>
          <LetterBlock x={90} y={800} letter="b" color="#ffa8a8" />
          <LetterBlock x={150} y={840} letter="p" color="#a5d8ff" />
          <LetterBlock x={1450} y={810} letter="d" color="#ffd43b" />
          <LetterBlock x={1520} y={846} letter="q" color="#b2f2bb" />
          <LetterBlock x={1380} y={850} letter="ng" color="#d0bfff" s={0.9} />
          {[40, 230, 1300, 1580].map((x, i) => (
            <Flower key={x} x={x} y={860} color={["#f06595", "#ffd43b", "#ff6b6b", "#845ef7"][i]} s={1.4} />
          ))}
        </>
      );
    case "forest":
      return (
        <>
          <PineTree x={60} y={820} s={1.8} />
          <PineTree x={170} y={850} s={1.4} />
          <RoundTree x={260} y={850} s={1} />
          <PineTree x={1430} y={830} s={1.7} />
          <PineTree x={1540} y={840} s={1.5} />
          <RoundTree x={1340} y={860} s={0.9} />
          <SignPost x={350} y={830} label="ba - ju" color="#ffe066" />
        </>
      );
    case "village":
      return (
        <>
          <House x={110} y={790} roof="#4dabf7" s={1.3} />
          <RoundTree x={240} y={850} s={0.9} />
          <House x={1480} y={796} roof="#b197fc" s={1.3} />
          <RoundTree x={1350} y={850} s={0.9} />
          <Flower x={320} y={866} color="#f06595" s={1.3} />
          <Flower x={1270} y={866} color="#ffd43b" s={1.3} />
        </>
      );
    case "summit":
      return (
        <>
          <path d="M-40 900 160 560 360 900Z" fill="#b197fc" />
          <path d="M160 560 196 620 170 612 150 632 132 616Z" fill="#fff" />
          <path d="M1240 900 1450 520 1660 900Z" fill="#9775fa" />
          <path d="M1450 520 1490 586 1462 576 1440 598 1420 580Z" fill="#fff" />
          <path d="M1450 522V448" stroke="#5f3dc4" strokeWidth="6" strokeLinecap="round" />
          <path d="M1452 450h60l-16 17 16 17h-60Z" fill="#ffd43b" />
        </>
      );
    case "info":
      return (
        <>
          <SignPost x={140} y={810} label="Petunjuk" color="#ffe066" />
          <RoundTree x={290} y={850} s={1} />
          <g transform="translate(1460 800)">
            <rect x="-70" y="-10" width="140" height="70" rx="10" fill="#ffffff" />
            <path d="M0-10v70" stroke="#e8590c" strokeWidth="4" />
            <path d="M-56 8h44M-56 24h44M12 8h44M12 24h44" stroke="#adb5bd" strokeWidth="4" strokeLinecap="round" />
          </g>
          <Flower x={1330} y={866} color="#f06595" s={1.3} />
        </>
      );
    case "celebrate":
      return (
        <>
          <Bunting x1={0} x2={700} y={0} sag={22} colors={["#ff6b6b", "#ffd43b", "#51cf66", "#339af0", "#845ef7"]} />
          <Bunting x1={900} x2={1600} y={0} sag={22} colors={["#845ef7", "#339af0", "#51cf66", "#ffd43b", "#ff6b6b"]} />
          {[80, 200, 1400, 1520].map((x, i) => (
            <Flower key={x} x={x} y={860} color={["#f06595", "#ffd43b", "#ff6b6b", "#845ef7"][i]} s={1.5} />
          ))}
        </>
      );
    case "map":
    default:
      return (
        <>
          <RoundTree x={80} y={840} s={1.2} />
          <PineTree x={190} y={860} s={1.2} />
          <PineTree x={1460} y={850} s={1.3} />
          <RoundTree x={1550} y={860} s={1} />
          <Flower x={300} y={870} color="#f06595" s={1.3} />
          <Flower x={1350} y={870} color="#ffd43b" s={1.3} />
        </>
      );
  }
}

export function SceneBackdrop({ variant = "map", className }: { variant?: SceneVariant; className?: string }) {
  const [skyTop, skyBottom] = SKY[variant];
  const [hillFar, hillNear] = GROUND[variant];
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
      <circle cx="1480" cy="90" r="52" fill="#ffe066" opacity="0.9" />
      <circle cx="1480" cy="90" r="74" fill="#ffe066" opacity="0.2" />
      <Cloud x={160} y={110} s={1.1} />
      <Cloud x={420} y={60} s={0.6} opacity={0.8} />
      <Cloud x={1250} y={130} s={0.8} />
      <Butterfly x={330} y={260} color="#f783ac" />
      <Butterfly x={1300} y={300} color="#b197fc" />
      <path d="M0 760C220 700 420 730 640 750S1100 700 1600 740V900H0Z" fill={hillFar} opacity="0.8" />
      <path d="M0 820C260 780 520 800 800 830S1300 790 1600 810V900H0Z" fill={hillNear} />
      <EdgeDetails variant={variant} />
    </svg>
  );
}
