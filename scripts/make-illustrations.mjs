// Membuat ilustrasi SVG lokal (gaya flat storybook, palet design token) ke public/assets/learning/.
// Jalankan: node scripts/make-illustrations.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "assets", "learning");
mkdirSync(out, { recursive: true });

const C = {
  forest: "#557D5B", sage: "#9ABF91", sky: "#A8CBE8", coral: "#EAA18C", lavender: "#C2AFE0",
  cream: "#FFF6E8", surface: "#FFFEFA", honey: "#F2D58B", sand: "#E8DCC7", mist: "#DCE9D9",
  text: "#403B35", skin: "#E7B98F", wood: "#8B6A4E", blue: "#557DA6", red: "#B95F56", skylight: "#E3EFF8",
};

const svg = (w, h, body, bg = C.cream) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
  `<rect width="${w}" height="${h}" rx="24" fill="${bg}"/>${body}</svg>\n`;

const bubbles = (list) =>
  list
    .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.surface}" stroke="${C.sky}" stroke-width="3"/>`)
    .join("");

// Kepala anak sederhana; hair: "short" | "bun" | "hijab"
function head(x, y, s = 1, hair = "short") {
  let back = "";
  let front = "";
  if (hair === "hijab") {
    back = `<path d="M-36 6Q-38-40 0-42T36 6Q32 46 0 48T-36 6Z" fill="${C.surface}" stroke="${C.sand}" stroke-width="3"/>`;
  } else if (hair === "bun") {
    front = `<circle cx="0" cy="-34" r="12" fill="${C.text}"/><path d="M-30 0Q-28-32 0-32T30 0Q20-14 0-14T-30 0Z" fill="${C.text}"/>`;
  } else {
    front = `<path d="M-30 -2Q-26-34 2-32T30 -4Q18-16 0-16T-30 -2Z" fill="${C.text}"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s})">${back}<circle r="28" fill="${C.skin}"/>${front}
    <circle cx="-10" cy="4" r="3.5" fill="${C.text}"/><circle cx="10" cy="4" r="3.5" fill="${C.text}"/>
    <path d="M-8 14Q0 20 8 14" stroke="${C.text}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="-18" cy="12" r="5" fill="${C.coral}" opacity=".6"/><circle cx="18" cy="12" r="5" fill="${C.coral}" opacity=".6"/></g>`;
}

const files = {
  "kata-baju.svg": svg(240, 240, `
    <circle cx="120" cy="120" r="92" fill="${C.mist}"/>
    <path d="M78 52h84l38 34-22 26-16-12v94H78v-94l-16 12-22-26Z" fill="${C.sky}" stroke="${C.blue}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M100 52q20 22 40 0" fill="none" stroke="${C.blue}" stroke-width="4"/>
    <circle cx="120" cy="104" r="5" fill="${C.blue}"/><circle cx="120" cy="128" r="5" fill="${C.blue}"/><circle cx="120" cy="152" r="5" fill="${C.blue}"/>
    <rect x="132" y="94" width="22" height="18" rx="4" fill="${C.honey}"/>`),

  "kata-cuci.svg": svg(240, 240, `
    <circle cx="120" cy="120" r="92" fill="${C.skylight}"/>
    <path d="M150 40h30v22h-14v18h-16Z" fill="${C.sand}" stroke="${C.wood}" stroke-width="3"/>
    <path d="M158 84q4 10 0 16" stroke="${C.sky}" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path d="M70 140q-10-40 20-44l40-6q16 0 16 14t-16 14l-20 2 34 4q14 2 12 16t-16 12l-40-2q-26-2-30-10Z" fill="${C.skin}" stroke="#c99a6f" stroke-width="3"/>
    ${bubbles([[98, 98, 12], [130, 84, 9], [160, 120, 14], [82, 176, 10], [180, 176, 11], [118, 192, 7]])}
    <rect x="30" y="176" width="70" height="30" rx="12" fill="${C.coral}"/>
    <text x="65" y="196" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="800" fill="${C.surface}">sabun</text>`),

  "kata-ngaji.svg": svg(240, 240, `
    <circle cx="120" cy="120" r="92" fill="${C.mist}"/>
    <path d="M86 140h68l12 58H74Z" fill="${C.forest}"/>
    ${head(120, 98, 1.1, "hijab")}
    <path d="M78 166l42-10 42 10-4 28-38-8-38 8Z" fill="${C.honey}" stroke="${C.wood}" stroke-width="3"/>
    <path d="M120 156v30" stroke="${C.wood}" stroke-width="3"/>
    <path d="M88 174h22M88 182h18M130 174h22M134 182h18" stroke="${C.wood}" stroke-width="2"/>
    <path d="M60 212h120l-10-14H70Z" fill="${C.wood}"/>`),

  "kata-nyapu.svg": svg(240, 240, `
    <circle cx="120" cy="120" r="92" fill="${C.surface}" stroke="${C.sand}" stroke-width="4"/>
    <path d="M150 32l-46 132" stroke="${C.wood}" stroke-width="9" stroke-linecap="round"/>
    <path d="M86 156l40 14-6 14-60 22q-12 2-8-10Z" fill="${C.honey}" stroke="#c9a24a" stroke-width="3"/>
    <path d="M70 196l46-24M80 200l40-22M62 186l46-22" stroke="#c9a24a" stroke-width="2"/>
    <path d="M98 158l26 10" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="150" cy="196" rx="8" ry="4" fill="${C.sage}"/><ellipse cx="168" cy="188" rx="8" ry="4" fill="${C.sage}"/><ellipse cx="184" cy="200" rx="8" ry="4" fill="${C.sage}"/>
    <path d="M42 210h156" stroke="${C.sand}" stroke-width="4" stroke-linecap="round"/>`),

  "kata-sehat.svg": svg(240, 240, `
    <circle cx="120" cy="120" r="92" fill="${C.mist}"/>
    <path d="M92 130h56l8 66H84Z" fill="${C.coral}"/>
    <path d="M92 138l-34-30M148 138l34-30" stroke="${C.skin}" stroke-width="14" stroke-linecap="round"/>
    <circle cx="56" cy="104" r="10" fill="${C.skin}"/><circle cx="184" cy="104" r="10" fill="${C.skin}"/>
    ${head(120, 96, 1.1, "short")}
    <rect x="94" y="196" width="18" height="20" rx="6" fill="${C.text}"/><rect x="128" y="196" width="18" height="20" rx="6" fill="${C.text}"/>
    <path d="M40 60l6 12 13 2-10 9 3 13-12-7-11 7 2-13-9-9 13-2Z" fill="${C.honey}"/>
    <path d="M196 46l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2Z" fill="${C.honey}"/>
    <path d="M186 150c6-10 22-4 14 10l-14 14-14-14c-8-14 8-20 14-10Z" fill="${C.red}"/>`),

  "kosakata-sabun.svg": svg(240, 160, `
    <rect x="56" y="58" width="128" height="64" rx="28" fill="${C.coral}" stroke="${C.red}" stroke-width="4"/>
    <rect x="76" y="70" width="88" height="24" rx="12" fill="${C.surface}" opacity=".55"/>
    ${bubbles([[64, 44, 14], [96, 30, 10], [180, 44, 16], [150, 28, 8], [204, 84, 9]])}
    <path d="M40 136h160" stroke="${C.sand}" stroke-width="4" stroke-linecap="round"/>`, C.skylight),

  "kosakata-halaman.svg": svg(240, 160, `
    <path d="M0 108h240v28q0 24-24 24H24Q0 160 0 136Z" fill="${C.sage}"/>
    <rect x="128" y="50" width="80" height="60" rx="6" fill="${C.surface}"/>
    <path d="M118 54l50-36 50 36Z" fill="${C.coral}"/>
    <rect x="158" y="78" width="20" height="32" rx="3" fill="${C.wood}"/>
    <path d="M168 112q-40 20-80 48" stroke="${C.honey}" stroke-width="16" fill="none" stroke-linecap="round"/>
    <rect x="40" y="76" width="8" height="34" rx="3" fill="${C.wood}"/><circle cx="44" cy="64" r="26" fill="${C.forest}"/>
    <circle cx="30" cy="134" r="6" fill="${C.honey}"/><circle cx="64" cy="142" r="6" fill="${C.coral}"/><circle cx="206" cy="136" r="6" fill="${C.honey}"/>`, C.skylight),

  "kosakata-membantu.svg": svg(240, 160, `
    <path d="M44 160v-44q0-14 14-14h28q14 0 14 14v44Z" fill="${C.lavender}"/>
    ${head(72, 74, 0.85, "bun")}
    <path d="M140 160v-50q0-16 16-16h32q16 0 16 16v50Z" fill="${C.blue}"/>
    ${head(172, 64, 0.95, "hijab")}
    <path d="M98 122q22 12 44-4" stroke="${C.skin}" stroke-width="12" fill="none" stroke-linecap="round"/>
    <rect x="104" y="98" width="36" height="28" rx="6" fill="${C.honey}" stroke="${C.wood}" stroke-width="3"/>
    <path d="M110 40c4-8 12-6 12 2 0-8 8-10 12-2 4 10-12 20-12 20s-16-10-12-20Z" fill="${C.red}"/>`, C.mist),

  "cerita-rumah-sehat.svg": svg(480, 240, `
    <circle cx="420" cy="50" r="28" fill="${C.honey}"/>
    <path d="M0 170h480v46q0 24-24 24H24Q0 240 0 216Z" fill="${C.sage}"/>
    <rect x="290" y="74" width="150" height="100" rx="8" fill="${C.surface}"/>
    <path d="M276 80l89-56 89 56Z" fill="${C.coral}"/>
    <rect x="350" y="118" width="30" height="56" rx="4" fill="${C.wood}"/>
    <rect x="306" y="98" width="30" height="28" rx="4" fill="${C.sky}"/><rect x="394" y="98" width="30" height="28" rx="4" fill="${C.sky}"/>
    <path d="M120 120h52l8 60h-68Z" fill="${C.coral}"/>
    ${head(146, 92, 0.95, "bun")}
    <path d="M118 136l-26 14" stroke="${C.skin}" stroke-width="11" stroke-linecap="round"/>
    ${bubbles([[84, 154, 12], [70, 138, 7], [98, 130, 5]])}
    <rect x="124" y="180" width="14" height="22" rx="5" fill="${C.text}"/><rect x="154" y="180" width="14" height="22" rx="5" fill="${C.text}"/>
    <path d="M214 104h60l10 92h-80Z" fill="${C.blue}"/>
    ${head(244, 74, 1.05, "hijab")}
    <path d="M280 120l-14 92" stroke="${C.wood}" stroke-width="7" stroke-linecap="round"/>
    <path d="M250 206l30 6-6 14-34-4Z" fill="${C.honey}"/>
    <ellipse cx="306" cy="212" rx="7" ry="3.5" fill="${C.forest}"/><ellipse cx="324" cy="206" rx="7" ry="3.5" fill="${C.forest}"/><ellipse cx="340" cy="216" rx="7" ry="3.5" fill="${C.forest}"/>`, C.skylight),
};

for (const [name, content] of Object.entries(files)) writeFileSync(join(out, name), content);
console.log(`${Object.keys(files).length} ilustrasi dibuat di ${out}`);
