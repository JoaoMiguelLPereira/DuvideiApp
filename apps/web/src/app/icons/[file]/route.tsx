import { ImageResponse } from "next/og";

import { LOGO_DOT, LOGO_DOT_COLOR, LOGO_PATH } from "@/lib/brand";

/**
 * Ícones PNG do manifest. "any" tem cantos arredondados; "maskable" ocupa o
 * quadrado inteiro e deixa o símbolo dentro da zona segura (80% central),
 * porque o Android recorta o ícone no formato que quiser.
 */
const ICONS: Record<string, { size: number; maskable: boolean }> = {
  "icon-192.png": { size: 192, maskable: false },
  "icon-512.png": { size: 512, maskable: false },
  "maskable-512.png": { size: 512, maskable: true },
};

export const dynamic = "force-static";

export function generateStaticParams() {
  return Object.keys(ICONS).map((file) => ({ file }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  // hasOwn: "__proto__"/"constructor" não podem virar ícone
  const icon = Object.hasOwn(ICONS, file) ? ICONS[file] : undefined;
  if (!icon) return new Response("Not found", { status: 404 });

  const { size, maskable } = icon;
  const glyph = Math.round(size * (maskable ? 0.5 : 0.64));

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#2340ed",
        borderRadius: maskable ? 0 : Math.round(size * 0.225),
      }}
    >
      <svg width={glyph} height={glyph} viewBox="0 0 100 100" fill="#ffffff">
        <path d={LOGO_PATH} />
        <circle {...LOGO_DOT} fill={LOGO_DOT_COLOR} />
      </svg>
    </div>,
    {
      width: size,
      height: size,
      headers: { "Cache-Control": "public, max-age=604800, immutable" },
    },
  );
}
