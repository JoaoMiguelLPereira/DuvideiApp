import { describe, expect, it } from "vitest";

import { imageVerdict } from "./image-verdict";

const clean = {
  status: "success",
  nudity: { sexual_activity: 0.01, sexual_display: 0.01, erotica: 0.01, very_suggestive: 0.02, none: 0.95 },
  gore: { prob: 0.01 },
  "self-harm": { prob: 0.01 },
  offensive: { nazi: 0.01, middle_finger: 0.02 },
  text: { profanity: [], personal: [], link: [], social: [] },
  qr: { personal: [], link: [], social: [], profanity: [] },
  faces: [{ attributes: { minor: 0.1 } }],
};

describe("imageVerdict", () => {
  it("libera foto limpa", () => {
    expect(imageVerdict(clean)).toEqual({ verdict: "allow", reasons: [] });
  });

  it("bloqueia conteúdo sexual explícito", () => {
    const result = imageVerdict({ ...clean, nudity: { ...clean.nudity, sexual_display: 0.93 } });
    expect(result.verdict).toBe("block");
    expect(result.reasons[0]).toContain("conteúdo sexual");
  });

  it("manda para revisão nudez no meio-termo", () => {
    expect(imageVerdict({ ...clean, nudity: { ...clean.nudity, erotica: 0.5 } }).verdict).toBe("review");
  });

  it("bloqueia menor com qualquer sinal de nudez", () => {
    const result = imageVerdict({
      ...clean,
      nudity: { ...clean.nudity, very_suggestive: 0.35 },
      faces: [{ attributes: { minor: 0.8 } }],
    });
    expect(result.verdict).toBe("block");
  });

  it("menor sem nudez segue normal", () => {
    expect(imageVerdict({ ...clean, faces: [{ attributes: { minor: 0.95 } }] }).verdict).toBe("allow");
  });

  it("manda telefone escrito na foto para revisão", () => {
    const result = imageVerdict({ ...clean, text: { ...clean.text, personal: [{ match: "11999999999" }] } });
    expect(result).toEqual({ verdict: "review", reasons: ["dado pessoal escrito na foto"] });
  });

  it("manda símbolo ofensivo para revisão", () => {
    const result = imageVerdict({ ...clean, offensive: { nazi: 0.9 } });
    expect(result.verdict).toBe("review");
    expect(result.reasons[0]).toContain("nazi");
  });

  it("bloqueia gore alto", () => {
    expect(imageVerdict({ ...clean, gore: { prob: 0.9 } }).verdict).toBe("block");
  });

  it("aguenta resposta vazia ou estranha", () => {
    expect(imageVerdict(null).verdict).toBe("allow");
    expect(imageVerdict({ nudity: "x", faces: "y" }).verdict).toBe("allow");
  });
});
