import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const assetsDir = join(__dirname, "..", "assets");
mkdirSync(assetsDir, { recursive: true });

// Mantido em sincronia com apps/web/src/lib/brand.ts
const LOGO_PATH = "M12 12H31V88H12Z M60 12H86L57 50L86 88H60L36 50Z";
const LOGO_DOT = { cx: 84, cy: 50, r: 11 };
const LOGO_DOT_COLOR = "#f2643b";

const ICON_BG = "#2340ed";
const SPLASH_LIGHT_BG = "#f7f5f2";
const SPLASH_DARK_BG = "#111216";

function buildLogoSvg({ size, glyphRatio, background, kColor }) {
  const glyphSize = Math.round(size * glyphRatio);
  const offset = Math.round((size - glyphSize) / 2);
  const bgRect = background
    ? `<rect width="${size}" height="${size}" fill="${background}" />`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  ${bgRect}
  <svg x="${offset}" y="${offset}" width="${glyphSize}" height="${glyphSize}" viewBox="0 0 100 100">
    <path d="${LOGO_PATH}" fill="${kColor}" />
    <circle cx="${LOGO_DOT.cx}" cy="${LOGO_DOT.cy}" r="${LOGO_DOT.r}" fill="${LOGO_DOT_COLOR}" />
  </svg>
</svg>`;
}

async function writePng(filename, svg, size) {
  const out = join(assetsDir, filename);
  await sharp(Buffer.from(svg)).resize(size, size).png().toFile(out);
  console.log(`Gerado: ${out}`);
}

await Promise.all([
  // Ícone completo (1024x1024), igual ao maskable do PWA
  writePng(
    "icon-only.png",
    buildLogoSvg({
      size: 1024,
      glyphRatio: 0.5,
      background: ICON_BG,
      kColor: "#ffffff",
    }),
    1024,
  ),
  // Camada de primeiro plano para ícone adaptativo (zona segura ~60%)
  writePng(
    "icon-foreground.png",
    buildLogoSvg({
      size: 1024,
      glyphRatio: 0.5,
      kColor: "#ffffff",
    }),
    1024,
  ),
  // Camada de fundo para ícone adaptativo
  writePng(
    "icon-background.png",
    `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><rect width="1024" height="1024" fill="${ICON_BG}" /></svg>`,
    1024,
  ),
  // Splash claro (2732x2732, símbolo ~25% da largura)
  writePng(
    "splash.png",
    buildLogoSvg({
      size: 2732,
      glyphRatio: 0.25,
      background: SPLASH_LIGHT_BG,
      kColor: "#15161a",
    }),
    2732,
  ),
  // Splash escuro (2732x2732, símbolo ~25% da largura)
  writePng(
    "splash-dark.png",
    buildLogoSvg({
      size: 2732,
      glyphRatio: 0.25,
      background: SPLASH_DARK_BG,
      kColor: "#ffffff",
    }),
    2732,
  ),
]);
