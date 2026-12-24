import { itemAt, type NonEmpty } from "../lib/util";

type Wallpaper = {
  name: string;
  css: string;
  /** Drives adaptive glass contrast on the home and lock screens. */
  tone: "light" | "dark";
  /** Average colour, for the light the screen throws on the desk. */
  glow: string;
};

/** Upper edges of the folds, back to front, as Bézier paths across a 390×844 screen. */
const FOLDS = [
  "M-20 210C70 90 170 120 240 220S370 330 410 200",
  "M-20 400C60 270 150 260 230 370S350 520 410 390",
  "M-20 520C80 470 130 620 230 610S360 500 410 560",
  "M-20 700C70 590 160 650 220 730S350 800 410 690",
];

/**
 * Sheets of silk lit from above: each fold is bright along its crest and sinks into shade, drawn as one SVG.
 * `folds` gives each sheet its crest and shade colours, back to front.
 */
function silk(sky: [string, string], folds: [string, string][]): string {
  const gradient = (id: string, from: string, to: string) =>
    `<linearGradient id="${id}" x1=".25" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="${from}"/><stop offset=".62" stop-color="${to}"/></linearGradient>`;
  const defs = [gradient("s", ...sky), ...folds.map(([crest, shade], i) => gradient(`f${i}`, crest, shade))].join("");
  const sheets = folds
    .map(
      (_, i) =>
        `<path d="${FOLDS[i]}V864H-20z" fill="url(#f${i})"/><path d="${FOLDS[i]}" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="1.2"/>`,
    )
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs><rect width="390" height="844" fill="url(#s)"/>${sheets}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") center / cover, ${sky[1]}`;
}

/** Original, procedural wallpapers. */
export const wallpapers: NonEmpty<Wallpaper> = [
  {
    name: "Aurora",
    tone: "dark",
    glow: "#a9a4ff",
    css: silk(
      ["#1b1147", "#0a0722"],
      [
        ["#5b3df0", "#1c1054"],
        ["#c33fd0", "#3a1270"],
        ["#ff5f8f", "#6a1a78"],
        ["#ffa45c", "#a52a72"],
      ],
    ),
  },
  {
    name: "Gün Batımı",
    tone: "light",
    glow: "#ffd2b0",
    css: silk(
      ["#ffe9c9", "#ffd3a3"],
      [
        ["#ffd9a0", "#ffb98a"],
        ["#ffbf8f", "#ff9a86"],
        ["#ff9f95", "#fb7f95"],
        ["#ff8fa8", "#e96aa0"],
      ],
    ),
  },
  {
    name: "Okyanus",
    tone: "dark",
    glow: "#9cc8ff",
    css: silk(
      ["#0b2f66", "#041230"],
      [
        ["#1f7be0", "#08275c"],
        ["#27a6d9", "#0a3a74"],
        ["#2fd0c8", "#0b4a7e"],
        ["#7ae6d0", "#0e5d86"],
      ],
    ),
  },
  {
    name: "Nane",
    tone: "light",
    glow: "#c9ffe9",
    css: silk(
      ["#e6fff4", "#c9f5e2"],
      [
        ["#d2fbe8", "#a9ead0"],
        ["#b4f1dd", "#8fdfd2"],
        ["#a1e6e2", "#84d0e0"],
        ["#a5dcf0", "#7fc0e6"],
      ],
    ),
  },
  {
    name: "Grafit",
    tone: "dark",
    glow: "#b4bac8",
    css: silk(
      ["#2a2c33", "#0e0f12"],
      [
        ["#555965", "#1c1e23"],
        ["#6b707d", "#22242a"],
        ["#4c505b", "#17181c"],
        ["#7d8391", "#24262d"],
      ],
    ),
  },
  {
    name: "Lavanta",
    tone: "light",
    glow: "#e6dcff",
    css: silk(
      ["#f6ecff", "#e6dcff"],
      [
        ["#efdcff", "#d8c8fb"],
        ["#e2cdfb", "#c5b8f8"],
        ["#f3c9ea", "#c9aef2"],
        ["#c9c4ff", "#a9a4f4"],
      ],
    ),
  },
];

export const wallpaperOf = (index: number) => itemAt(wallpapers, index);
