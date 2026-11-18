import { ImageResponse } from "next/og";

import { formatHours } from "@respondeaki/core";

import { getPublicProfile } from "@/server/study";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Perfil no RespondeAki";

type Params = { params: Promise<{ handle: string }> };

export default async function Image({ params }: Params) {
  const { handle } = await params;
  const profile = await getPublicProfile(handle.toLowerCase());

  if (!profile) {
    return new ImageResponse(
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#141a26",
          color: "#ffffff",
          fontSize: 48,
        }}
      >
        Perfil não encontrado
      </div>,
      { ...size },
    );
  }

  const { user, summary } = profile;

  const statStyle = {
    display: "flex",
    flexDirection: "column",
    marginRight: 64,
  } as const;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "72px",
        background: "linear-gradient(135deg, #141a26 0%, #1d2b8a 100%)",
        color: "#ffffff",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: "#2340ed",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
            fontWeight: 700,
            marginRight: 12,
          }}
        >
          RA
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#91b2ff", fontWeight: 600 }}>
          RespondeAki
        </div>
      </div>

      <div style={{ display: "flex", fontSize: 72, fontWeight: 800, marginTop: 40 }}>
        {user.name}
      </div>
      <div style={{ display: "flex", fontSize: 30, color: "#bed1ff", marginTop: 8 }}>
        @{user.handle}
      </div>

      {user.bio ? (
        <div
          style={{
            display: "flex",
            fontSize: 24,
            color: "#c3c9d6",
            marginTop: 16,
            maxWidth: 900,
          }}
        >
          {user.bio}
        </div>
      ) : null}

      <div style={{ display: "flex", marginTop: 48 }}>
        <div style={statStyle}>
          <span style={{ fontSize: 24, color: "#8b93a7" }}>Total estudado</span>
          <span style={{ fontSize: 44, fontWeight: 700, color: "#ffffff", marginTop: 4 }}>
            {formatHours(summary.totalSeconds)}
          </span>
        </div>
        <div style={statStyle}>
          <span style={{ fontSize: 24, color: "#8b93a7" }}>Sequência</span>
          <span style={{ fontSize: 44, fontWeight: 700, color: "#ffffff", marginTop: 4 }}>
            {summary.streak} {summary.streak === 1 ? "dia" : "dias"}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 24, color: "#8b93a7" }}>Materiais</span>
          <span style={{ fontSize: 44, fontWeight: 700, color: "#ffffff", marginTop: 4 }}>
            {profile.documents.length}
          </span>
        </div>
      </div>
    </div>,
    { ...size },
  );
}

