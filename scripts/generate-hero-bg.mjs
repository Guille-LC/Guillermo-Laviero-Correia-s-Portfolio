// Genera los fondos del hero (claro y oscuro) en public/.
// Uso: node scripts/generate-hero-bg.mjs
import { writeFileSync } from "node:fs";

const W = 1920;
const H = 760;
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

const palettes = {
  dark: {
    file: "public/hero-bg.svg",
    bg: "#0a0a0a",
    grid: ["#ffffff", 0.05],
    symbols: ["#ffffff", 0.04],
    glow1: ["#34d399", 0.3],
    glow2: ["#22d3ee", 0.18],
    window: ["#141416", 0.7],
    border: "#27272a",
    text: "#e4e4e7",
    lineNo: "#52525b",
    comment: "#71717a",
    keyword: "#c084fc",
    type: "#22d3ee",
    string: "#34d399",
    literal: "#f472b6",
    fn: "#fbbf24",
    codeOpacity: 0.55,
  },
  light: {
    file: "public/hero-bg-light.svg",
    bg: "#fafafa",
    grid: ["#000000", 0.06],
    symbols: ["#000000", 0.04],
    glow1: ["#34d399", 0.35],
    glow2: ["#22d3ee", 0.18],
    window: ["#ffffff", 0.85],
    border: "#e4e4e7",
    text: "#3f3f46",
    lineNo: "#a1a1aa",
    comment: "#a1a1aa",
    keyword: "#9333ea",
    type: "#0e7490",
    string: "#047857",
    literal: "#db2777",
    fn: "#d97706",
    codeOpacity: 0.75,
  },
};

// Cada línea es una lista de [tipo de token, texto]. "t" = texto normal.
const code = [
  [["keyword", "import"], ["t", " { "], ["type", "Developer"], ["t", " } "], ["keyword", "from"], ["t", " "], ["string", '"@/types"'], ["t", ";"]],
  [],
  [["keyword", "const"], ["t", " dev: "], ["type", "Developer"], ["t", " = {"]],
  [["t", "  role: "], ["string", '"Full Stack"'], ["t", ","]],
  [["t", "  stack: ["], ["string", '"TypeScript"'], ["t", ", "], ["string", '"Next.js"'], ["t", "],"]],
  [["t", "  backend: ["], ["string", '"Node.js"'], ["t", ", "], ["string", '"PostgreSQL"'], ["t", "],"]],
  [["t", "  seo: "], ["literal", "true"], ["t", ","]],
  [["t", "};"]],
  [],
  [["comment", "// De la idea a producción"]],
  [["keyword", "export async function"], ["t", " "], ["fn", "ship"], ["t", "(idea: "], ["type", "string"], ["t", ") {"]],
  [["t", "  "], ["keyword", "const"], ["t", " api = "], ["keyword", "await"], ["t", " "], ["fn", "createApi"], ["t", "(idea);"]],
  [["t", "  "], ["keyword", "const"], ["t", " ui = "], ["fn", "render"], ["t", "(<"], ["type", "App"], ["t", " api={api} />);"]],
  [["t", "  "], ["keyword", "return"], ["t", " "], ["fn", "deploy"], ["t", "(ui);"]],
  [["t", "}"]],
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function render(p) {
  // Ventana del editor, pegada al borde derecho
  const win = { x: 1040, y: 80, w: 830, h: 600 };
  const fontSize = 21;
  const lineHeight = 33;
  const firstLineY = win.y + 48 + 44;
  const lineNoX = win.x + 62;
  const codeX = win.x + 86;

  const lineNumbers = code
    .concat([[]])
    .map((_, i) => `<text x="${lineNoX}" y="${firstLineY + i * lineHeight}">${i + 1}</text>`)
    .join("\n        ");

  const lines = code
    .map((tokens, i) => {
      if (tokens.length === 0) return "";
      const body = tokens
        .map(([kind, text]) =>
          kind === "t" ? esc(text) : `<tspan fill="${p[kind]}">${esc(text)}</tspan>`,
        )
        .join("");
      return `<text x="${codeX}" y="${firstLineY + i * lineHeight}">${body}</text>`;
    })
    .filter(Boolean)
    .join("\n      ");

  const cursorY = firstLineY + code.length * lineHeight - fontSize + 3;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
  <defs>
    <radialGradient id="glow1" cx="80%" cy="15%" r="60%">
      <stop offset="0%" stop-color="${p.glow1[0]}" stop-opacity="${p.glow1[1]}"/>
      <stop offset="100%" stop-color="${p.glow1[0]}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="5%" cy="95%" r="55%">
      <stop offset="0%" stop-color="${p.glow2[0]}" stop-opacity="${p.glow2[1]}"/>
      <stop offset="100%" stop-color="${p.glow2[0]}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="${p.grid[0]}" stroke-opacity="${p.grid[1]}" stroke-width="1"/>
    </pattern>
    <linearGradient id="codeFade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#000"/>
      <stop offset="22%" stop-color="#fff"/>
    </linearGradient>
    <mask id="codeMask">
      <rect x="${win.x - 40}" y="0" width="${W - win.x + 40}" height="${H}" fill="url(#codeFade)"/>
    </mask>
  </defs>

  <rect width="${W}" height="${H}" fill="${p.bg}"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <rect width="${W}" height="${H}" fill="url(#glow1)"/>
  <rect width="${W}" height="${H}" fill="url(#glow2)"/>

  <g font-family="${MONO}" font-weight="700" fill="${p.symbols[0]}" fill-opacity="${p.symbols[1]}">
    <text x="40" y="300" font-size="280">&lt;/&gt;</text>
    <text x="620" y="760" font-size="220">{ }</text>
  </g>

  <g mask="url(#codeMask)" opacity="${p.codeOpacity}">
    <rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" rx="16" fill="${p.window[0]}" fill-opacity="${p.window[1]}" stroke="${p.border}"/>
    <line x1="${win.x}" y1="${win.y + 48}" x2="${win.x + win.w}" y2="${win.y + 48}" stroke="${p.border}"/>
    <circle cx="${win.x + 30}" cy="${win.y + 24}" r="7" fill="#f87171"/>
    <circle cx="${win.x + 54}" cy="${win.y + 24}" r="7" fill="#fbbf24"/>
    <circle cx="${win.x + 78}" cy="${win.y + 24}" r="7" fill="#34d399"/>
    <text x="${win.x + 106}" y="${win.y + 30}" font-family="${MONO}" font-size="16" fill="${p.comment}">portfolio.ts</text>

    <g font-family="${MONO}" font-size="${fontSize}" fill="${p.text}" xml:space="preserve">
      <g fill="${p.lineNo}" text-anchor="end">
        ${lineNumbers}
      </g>
      ${lines}
      <rect x="${codeX + 2}" y="${cursorY}" width="11" height="${fontSize + 2}" fill="${p.string}"/>
    </g>
  </g>
</svg>
`;
}

for (const p of Object.values(palettes)) {
  writeFileSync(p.file, render(p));
  console.log(`generado ${p.file}`);
}
