import { ImageResponse } from "next/og";

import { LOGO_DOT, LOGO_DOT_COLOR, LOGO_PATH } from "@/lib/brand";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Ícone de quem adiciona o site à tela inicial do celular. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#2340ed",
      }}
    >
      <svg width="116" height="116" viewBox="0 0 100 100" fill="#ffffff">
        <path d={LOGO_PATH} />
        <circle {...LOGO_DOT} fill={LOGO_DOT_COLOR} />
      </svg>
    </div>,
    { ...size },
  );
}
