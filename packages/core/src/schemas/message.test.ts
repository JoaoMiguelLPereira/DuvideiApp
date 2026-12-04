import { describe, expect, it } from "vitest";

import { MAX_MESSAGE, sendMessageSchema } from "./message";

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
});
