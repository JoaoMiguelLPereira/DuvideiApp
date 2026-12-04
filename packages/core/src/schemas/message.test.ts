import { describe, expect, it } from "vitest";

import {
  INVITE_EXPIRES_MS,
  inviteDeadline,
  MAX_MESSAGE,
  MAX_MESSAGE_NOTE,
  sendMessageSchema,
} from "./message";

describe("sendMessageSchema", () => {
  it("tira os espaços das pontas", () => {
    expect(sendMessageSchema.parse({ text: "  oi  " })).toEqual({ text: "oi" });
  });

  it("recusa mensagem vazia ou só com espaços", () => {
    expect(sendMessageSchema.safeParse({ text: "" }).success).toBe(false);
    expect(sendMessageSchema.safeParse({ text: "   \n " }).success).toBe(false);
  });

  it("recusa mensagem longa demais", () => {
    expect(sendMessageSchema.safeParse({ text: "a".repeat(MAX_MESSAGE) }).success).toBe(true);
    expect(sendMessageSchema.safeParse({ text: "a".repeat(MAX_MESSAGE + 1) }).success).toBe(false);
  });

  it("aceita sessão compartilhada sem recado", () => {
    expect(sendMessageSchema.parse({ kind: "SESSION", sessionId: "s1" })).toEqual({
      kind: "SESSION",
      sessionId: "s1",
      text: "",
    });
  });

  it("exige a sessão ao compartilhar", () => {
    expect(sendMessageSchema.safeParse({ kind: "SESSION" }).success).toBe(false);
  });

  it("aceita convite para agora ou com horário", () => {
    expect(sendMessageSchema.safeParse({ kind: "INVITE" }).success).toBe(true);
    expect(
      sendMessageSchema.safeParse({
        kind: "INVITE",
        subjectId: "calc2",
        at: "2026-12-05T14:00:00.000Z",
        text: "biblioteca?",
      }).success,
    ).toBe(true);
  });

  it("recusa convite com horário inválido ou recado longo", () => {
    expect(sendMessageSchema.safeParse({ kind: "INVITE", at: "amanhã" }).success).toBe(false);
    expect(
      sendMessageSchema.safeParse({ kind: "INVITE", text: "a".repeat(MAX_MESSAGE_NOTE + 1) })
        .success,
    ).toBe(false);
  });
});

describe("inviteDeadline", () => {
  const sentAt = new Date("2026-12-04T10:00:00Z");

  it("convite para agora vale por algumas horas a partir do envio", () => {
    expect(inviteDeadline({ at: null, sentAt }).getTime()).toBe(
      sentAt.getTime() + INVITE_EXPIRES_MS,
    );
  });

  it("convite com horário vale até algumas horas depois do horário", () => {
    const at = new Date("2026-12-06T18:00:00Z");
    expect(inviteDeadline({ at, sentAt }).getTime()).toBe(at.getTime() + INVITE_EXPIRES_MS);
  });
});
