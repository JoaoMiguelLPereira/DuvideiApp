import { describe, expect, it } from "vitest";

import {
  createFeedCommentSchema,
  createFeedPostSchema,
  fitWithin,
  MAX_FEED_COMMENT,
} from "./feed";

describe("fitWithin", () => {
  it("reduz mantendo a proporção", () => {
    expect(fitWithin(4000, 3000, 1280)).toEqual({ width: 1280, height: 960 });
    expect(fitWithin(3000, 4000, 1280)).toEqual({ width: 960, height: 1280 });
  });

  it("não amplia imagens pequenas nem zera um lado", () => {
    expect(fitWithin(300, 200, 1280)).toEqual({ width: 300, height: 200 });
    expect(fitWithin(10_000, 1, 1280)).toEqual({ width: 1280, height: 1 });
  });
});

describe("createFeedPostSchema", () => {
  it("converte as medidas que chegam como texto do formulário", () => {
    const parsed = createFeedPostSchema.parse({
      text: "  Mesa do dia ",
      photoWidth: "1280",
      photoHeight: "960",
    });
    expect(parsed).toMatchObject({
      text: "Mesa do dia",
      photoWidth: 1280,
      photoHeight: 960,
    });
  });

  it("o tipo do post é estudo quando não vem, e só aceita os conhecidos", () => {
    expect(createFeedPostSchema.parse({}).kind).toBe("STUDY");
    expect(createFeedPostSchema.parse({ kind: "PROJECT" }).kind).toBe("PROJECT");
    expect(createFeedPostSchema.safeParse({ kind: "MEME" }).success).toBe(false);
  });

  it("rejeita texto longo e medidas inválidas", () => {
    expect(
      createFeedPostSchema.safeParse({ text: "x".repeat(501) }).success,
    ).toBe(false);
    expect(createFeedPostSchema.safeParse({ photoWidth: "0" }).success).toBe(
      false,
    );
    expect(createFeedPostSchema.safeParse({ photoWidth: "9999" }).success).toBe(
      false,
    );
  });
});

describe("createFeedCommentSchema", () => {
  it("tira os espaços das pontas", () => {
    expect(createFeedCommentSchema.parse({ text: "  boa!  " }).text).toBe(
      "boa!",
    );
  });

  it("recusa vazio, longo demais e o que não é texto", () => {
    for (const text of ["", "   ", "a".repeat(MAX_FEED_COMMENT + 1), 3, null]) {
      expect(createFeedCommentSchema.safeParse({ text }).success).toBe(false);
    }
  });
});
