import { describe, expect, it } from "vitest";

import { lessonVideoSchema, parseYouTubeId, youtubeEmbedUrl } from "./lesson-video";

const ID = "dQw4w9WgXcQ";

describe("parseYouTubeId", () => {
  it.each([
    ID,
    ` ${ID} `,
    `https://www.youtube.com/watch?v=${ID}`,
    `https://youtube.com/watch?v=${ID}&t=42s&list=PL123`,
    `youtube.com/watch?v=${ID}`,
    `https://m.youtube.com/watch?v=${ID}`,
    `https://youtu.be/${ID}`,
    `https://youtu.be/${ID}?si=abc&t=10`,
    `https://www.youtube.com/shorts/${ID}`,
    `https://www.youtube.com/live/${ID}?feature=share`,
    `https://www.youtube.com/embed/${ID}`,
    `https://www.youtube-nocookie.com/embed/${ID}?rel=0`,
  ])("lê %s", (input) => {
    expect(parseYouTubeId(input)).toBe(ID);
  });

  it.each([
    "",
    "não é link",
    "https://vimeo.com/123456789",
    `https://evil.com/watch?v=${ID}`,
    `https://youtube.com.evil.com/watch?v=${ID}`,
    "https://www.youtube.com/watch?v=curto",
    "https://www.youtube.com/@canal",
    `javascript:alert(1)//${ID}`,
  ])("recusa %s", (input) => {
    expect(parseYouTubeId(input)).toBeNull();
  });
});

describe("youtubeEmbedUrl", () => {
  it("usa o domínio sem cookies", () => {
    expect(youtubeEmbedUrl(ID)).toBe(`https://www.youtube-nocookie.com/embed/${ID}?rel=0`);
  });
});

describe("lessonVideoSchema", () => {
  it("aceita link válido e põe free como falso", () => {
    const parsed = lessonVideoSchema.parse({
      courseSlug: "calculo-2",
      lessonSlug: "edo",
      url: `https://youtu.be/${ID}`,
    });
    expect(parsed.free).toBe(false);
  });

  it("recusa link de fora do YouTube", () => {
    const result = lessonVideoSchema.safeParse({
      courseSlug: "calculo-2",
      lessonSlug: "edo",
      url: "https://vimeo.com/1",
    });
    expect(result.success).toBe(false);
  });
});
