import { formatClock, formatDuration } from "@respondeaki/core";

import { WORDMARK } from "@/lib/brand";
import { FONT, WIDTH, WORDMARK_FONT, drawMark, font, wrapText } from "@/lib/share-card";
import type { StickerStats } from "@/server/share-stickers";

/**
 * Etiquetas de compartilhar no estilo das do Strava: PNG transparente para
 * colar por cima de uma foto no story. O replay é o único em vídeo.
 */
export type StickerStyle =
  | "splits"
  | "numbers"
  | "start"
  | "week"
  | "receipt"
  | "chips"
  | "countdown"
  | "replay";

export const STICKER_LABELS: Record<StickerStyle, string> = {
  splits: "Parciais",
  numbers: "Números",
  start: "Hora de início",
  week: "Semana",
  receipt: "Recibo",
  chips: "Chips",
  countdown: "Prova",
  replay: "Replay",
};

export const PREMIUM_STICKERS: readonly StickerStyle[] = ["week", "countdown", "replay"];

export type StickerData = {
  duration: string;
  durationSeconds: number;
  subject: string;
  date: string;
  handle: string;
  questions: number;
  stats: StickerStats;
};

const ACCENT = "#5d88fc";
const MARGIN = 96;
const INNER = WIDTH - MARGIN * 2;

type Ctx = CanvasRenderingContext2D;

function setup(canvas: HTMLCanvasElement, height: number, transparent = true): Ctx {
  canvas.width = WIDTH;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Seu navegador não conseguiu criar a imagem.");
  context.textBaseline = "alphabetic";
  context.fillStyle = "#ffffff";
  context.strokeStyle = "#ffffff";
  if (transparent) {
    // fundo transparente: a sombra mantém tudo legível sobre qualquer foto
    context.shadowColor = "rgba(0, 0, 0, 0.55)";
    context.shadowBlur = 18;
    context.shadowOffsetY = 3;
  }
  return context;
}

/** Marca do Fokar centralizada em x, com a base em y. */
function drawBrand(context: Ctx, centerX: number, y: number, scale = 1) {
  const size = 56 * scale;
  context.save();
  context.font = WORDMARK_FONT.replace("60px", `${Math.round(48 * scale)}px`);
  const textWidth = context.measureText(WORDMARK).width;
  const total = size * 0.9 + 12 * scale + textWidth;
  const left = centerX - total / 2;
  drawMark(context, left + size * 0.12, y - size * 0.92, size);
  context.textAlign = "left";
  context.fillText(WORDMARK, left + size * 0.9 + 12 * scale, y - size * 0.18);
  context.restore();
}

function spaced(context: Ctx, text: string, x: number, y: number, spacing = 6) {
  context.letterSpacing = `${spacing}px`; // ignorado onde não há suporte
  context.fillText(text, x, y);
  context.letterSpacing = "0px";
}

function fit(context: Ctx, text: string, max: number, weight: number, width: number): number {
  let size = max;
  context.font = font(size, weight);
  while (size > 20 && context.measureText(text).width > width) {
    size -= 2;
    context.font = font(size, weight);
  }
  return size;
}

/** Corta com reticências o que não cabe na largura. */
function clip(context: Ctx, text: string, width: number): string {
  if (context.measureText(text).width <= width) return text;
  let cut = text;
  while (cut.length > 1 && context.measureText(`${cut}…`).width > width) cut = cut.slice(0, -1);
  return `${cut.trimEnd()}…`;
}

function bar(context: Ctx, x: number, y: number, width: number, height: number, color: string) {
  context.save();
  context.fillStyle = color;
  context.beginPath();
  context.roundRect(x, y, Math.max(width, height), height, height / 2);
  context.fill();
  context.restore();
}

// ---------------------------------------------------------------------------
// Parciais por matéria
// ---------------------------------------------------------------------------

function drawSplits(canvas: HTMLCanvasElement, data: StickerData) {
  const rows = data.stats.daySubjects.slice(0, 6);
  const rowHeight = 86;
  const height = 230 + rows.length * rowHeight + 150;
  const context = setup(canvas, height);

  context.textAlign = "left";
  context.font = font(60, 700);
  context.fillText("Parciais por matéria", MARGIN, 140);

  const max = Math.max(...rows.map((row) => row.seconds), 1);
  const labelWidth = 250;
  const valueWidth = 190;
  const barX = MARGIN + labelWidth + 24;
  const barMax = INNER - labelWidth - valueWidth - 48;

  rows.forEach((row, index) => {
    const y = 250 + index * rowHeight;
    context.font = font(36, 500);
    context.textAlign = "left";
    context.fillText(clip(context, row.subject, labelWidth), MARGIN, y + 12);
    bar(context, barX, y - 14, (row.seconds / max) * barMax, 30, ACCENT);
    context.textAlign = "right";
    context.font = font(36, 600);
    context.fillText(formatDuration(row.seconds), WIDTH - MARGIN, y + 12);
  });

  drawBrand(context, WIDTH / 2, height - 60);
}

// ---------------------------------------------------------------------------
// Números grandes
// ---------------------------------------------------------------------------

function drawNumbers(canvas: HTMLCanvasElement, data: StickerData) {
  const items: Array<[string, string]> = [["Tempo de estudo", data.duration]];
  if (data.questions > 0) items.push(["Questões", String(data.questions)]);
  if (data.stats.streak > 0) {
    items.push([
      "Sequência",
      data.stats.streak === 1 ? "1 dia" : `${data.stats.streak} dias seguidos`,
    ]);
  }
  items.push(["Matéria", data.subject]);

  const block = 210;
  const height = 80 + items.length * block + 130;
  const context = setup(canvas, height);
  context.textAlign = "center";

  items.forEach(([label, value], index) => {
    const top = 80 + index * block;
    context.font = font(40, 500);
    context.fillText(label, WIDTH / 2, top + 40);
    const size = fit(context, value, index === 0 ? 128 : 96, 800, INNER);
    context.font = font(size, 800);
    context.fillText(value, WIDTH / 2, top + 40 + size * 0.95 + 10);
  });

  drawBrand(context, WIDTH / 2, height - 40);
}

// ---------------------------------------------------------------------------
// Hora de início
// ---------------------------------------------------------------------------

function startPhrase(hour: number): string {
  if (hour < 5) return "virou a noite estudando";
  if (hour < 8) return "acordou cedo pra estudar";
  if (hour < 12) return "manhã de estudo";
  if (hour < 18) return "tarde de estudo";
  if (hour < 22) return "estudando à noite";
  return "estudando até tarde";
}

function drawStart(canvas: HTMLCanvasElement, data: StickerData) {
  const height = 620;
  const context = setup(canvas, height);
  context.textAlign = "center";

  context.font = font(38, 700);
  spaced(context, "COMEÇOU ÀS", WIDTH / 2, 90);

  context.font = `italic 800 170px ${FONT}`;
  const time = data.stats.startTime;
  const pillWidth = context.measureText(time).width + 200;
  const pillX = (WIDTH - pillWidth) / 2;
  context.lineWidth = 7;
  context.beginPath();
  context.roundRect(pillX, 140, pillWidth, 230, 115);
  context.stroke();
  context.fillText(time, WIDTH / 2, 316);

  context.font = font(48, 500);
  context.fillText(startPhrase(data.stats.startHour), WIDTH / 2, 460);

  drawBrand(context, WIDTH / 2, height - 40);
}

// ---------------------------------------------------------------------------
// Semana em barras (premium)
// ---------------------------------------------------------------------------

const DAY_INITIALS = ["D", "S", "T", "Q", "Q", "S", "S"];

function drawWeek(canvas: HTMLCanvasElement, data: StickerData) {
  const height = 960;
  const context = setup(canvas, height);
  context.textAlign = "center";

  const week = data.stats.week;
  const max = Math.max(...week.map((day) => day.seconds), 1);
  const barWidth = 78;
  const gap = 46;
  const total = week.length * barWidth + (week.length - 1) * gap;
  const left = (WIDTH - total) / 2;
  const base = 520;
  const maxHeight = 420;

  week.forEach((day, index) => {
    const x = left + index * (barWidth + gap);
    const h = day.seconds > 0 ? Math.max((day.seconds / max) * maxHeight, 20) : 12;
    const last = index === week.length - 1;
    context.save();
    context.fillStyle = last ? "#ffffff" : ACCENT;
    context.beginPath();
    context.roundRect(x, base - h, barWidth, h, 14);
    context.fill();
    context.restore();
    const [y, m, d] = day.date.split("-").map(Number);
    const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    context.font = font(38, last ? 800 : 500);
    context.fillText(DAY_INITIALS[weekday] ?? "", x + barWidth / 2, base + 64);
  });

  const label = `${formatDuration(data.stats.weekSeconds)} na semana`;
  const size = fit(context, label, 84, 800, INNER);
  context.font = font(size, 800);
  context.fillText(label, WIDTH / 2, base + 190);

  drawBrand(context, WIDTH / 2, height - 50);
}

// ---------------------------------------------------------------------------
// Recibo do dia
// ---------------------------------------------------------------------------

function leader(context: Ctx, left: string, right: string, x: number, width: number, y: number) {
  context.textAlign = "left";
  const leftText = clip(context, left, width * 0.55);
  context.fillText(leftText, x, y);
  context.textAlign = "right";
  context.fillText(right, x + width, y);
  const start = x + context.measureText(leftText).width + 16;
  const end = x + width - context.measureText(right).width - 16;
  context.textAlign = "left";
  let dots = "";
  while (context.measureText(`${dots}.`).width < end - start) dots += ".";
  context.fillText(dots, start, y);
}

function drawReceipt(canvas: HTMLCanvasElement, data: StickerData) {
  const lines: Array<[string, string]> = data.stats.daySubjects
    .slice(0, 5)
    .map((row) => [row.subject, formatDuration(row.seconds)]);
  lines.push(["Sessões", String(data.stats.daySessions)]);
  if (data.questions > 0) lines.push(["Questões", String(data.questions)]);
  lines.push(["Total", formatDuration(data.stats.daySeconds)]);

  const boxWidth = 720;
  const x = (WIDTH - boxWidth) / 2;
  const boxTop = 40;
  const boxHeight = 400 + lines.length * 62;
  const height = boxTop + boxHeight + 80;
  const context = setup(canvas, height);

  // contorno com o pé serrilhado de cupom
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(x, boxTop + boxHeight);
  context.lineTo(x, boxTop);
  context.lineTo(x + boxWidth, boxTop);
  context.lineTo(x + boxWidth, boxTop + boxHeight);
  const teeth = 16;
  const step = boxWidth / teeth;
  for (let i = teeth - 1; i >= 0; i--) {
    context.lineTo(x + i * step + step / 2, boxTop + boxHeight + 26);
    context.lineTo(x + i * step, boxTop + boxHeight);
  }
  context.stroke();

  drawBrand(context, WIDTH / 2, boxTop + 120, 0.9);
  context.textAlign = "center";
  context.font = font(72, 700);
  context.fillText(data.stats.weekday, WIDTH / 2, boxTop + 230);
  context.font = font(36, 500);
  context.fillText(data.stats.shortDate, WIDTH / 2, boxTop + 285);

  context.font = font(34, 500);
  lines.forEach(([left, right], index) => {
    const isTotal = index === lines.length - 1;
    context.font = font(34, isTotal ? 800 : 500);
    leader(context, left, right, x + 56, boxWidth - 112, boxTop + 380 + index * 62);
  });
}

// ---------------------------------------------------------------------------
// Chips
// ---------------------------------------------------------------------------

function drawChips(canvas: HTMLCanvasElement, data: StickerData) {
  const chips: Array<{ text: string; strong?: boolean }> = [
    { text: WORDMARK.toUpperCase(), strong: true },
    { text: data.stats.shortDate.replace(".", "").toUpperCase() },
    { text: data.subject.toUpperCase() },
    { text: data.duration.toUpperCase() },
  ];
  if (data.questions > 0) chips.push({ text: `${data.questions} QUESTÕES` });
  if (data.stats.streak > 1) chips.push({ text: `${data.stats.streak} DIAS SEGUIDOS` });
  if (data.stats.institution) chips.push({ text: data.stats.institution.toUpperCase() });

  const measure = document.createElement("canvas").getContext("2d");
  if (!measure) throw new Error("Seu navegador não conseguiu criar a imagem.");
  const chipHeight = 84;
  const gap = 18;
  const padding = 34;

  // quebra em linhas centralizadas
  const rows: Array<Array<{ text: string; strong?: boolean; width: number }>> = [[]];
  let rowWidth = 0;
  for (const chip of chips) {
    measure.font = font(38, chip.strong ? 800 : 500);
    const text = clip(measure, chip.text, INNER - padding * 2);
    const width = measure.measureText(text).width + padding * 2;
    const row = rows[rows.length - 1];
    if (row.length > 0 && rowWidth + gap + width > INNER) {
      rows.push([]);
      rowWidth = 0;
    }
    rows[rows.length - 1].push({ ...chip, text, width });
    rowWidth += (rowWidth ? gap : 0) + width;
  }

  const height = 60 + rows.length * (chipHeight + gap) + 40;
  const context = setup(canvas, height);
  context.lineWidth = 4;
  context.textAlign = "center";

  rows.forEach((row, index) => {
    const total = row.reduce((sum, chip) => sum + chip.width, 0) + gap * (row.length - 1);
    let cursor = (WIDTH - total) / 2;
    const y = 60 + index * (chipHeight + gap);
    for (const chip of row) {
      context.beginPath();
      context.roundRect(cursor, y, chip.width, chipHeight, chipHeight / 2);
      context.stroke();
      context.font = font(38, chip.strong ? 800 : 500);
      context.fillText(chip.text, cursor + chip.width / 2, y + chipHeight / 2 + 14);
      cursor += chip.width + gap;
    }
  });
}

// ---------------------------------------------------------------------------
// Contagem para a prova (premium)
// ---------------------------------------------------------------------------

function drawCountdown(canvas: HTMLCanvasElement, data: StickerData) {
  const exam = data.stats.nextExam;
  if (!exam) {
    canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
    throw new Error("Marque uma prova na agenda do painel para usar esta etiqueta.");
  }
  const height = 760;
  const context = setup(canvas, height);
  context.textAlign = "center";

  context.font = font(40, 700);
  const title = exam.subject && !exam.title.includes(exam.subject)
    ? `${exam.title} de ${exam.subject}`
    : exam.title;
  const lines = wrapText(
    title.toUpperCase(),
    (line) => context.measureText(line).width <= INNER,
    2,
  );
  lines.forEach((line, index) => spaced(context, line, WIDTH / 2, 90 + index * 56, 4));
  const titleBottom = 90 + (lines.length - 1) * 56;

  const big =
    exam.daysLeft <= 0 ? "é hoje" : exam.daysLeft === 1 ? "amanhã" : `${exam.daysLeft} dias`;
  context.font = font(190, 800);
  context.fillText(big, WIDTH / 2, titleBottom + 220);

  const barWidth = 640;
  const barX = (WIDTH - barWidth) / 2;
  const barY = titleBottom + 290;
  let caption: string;
  if (exam.goalSeconds) {
    const progress = Math.min(exam.studiedSeconds / exam.goalSeconds, 1);
    bar(context, barX, barY, barWidth, 30, "rgba(255, 255, 255, 0.3)");
    bar(context, barX, barY, barWidth * progress, 30, ACCENT);
    caption = `${Math.round(progress * 100)}% da meta da semana`;
  } else {
    caption = `${formatDuration(exam.studiedSeconds)} de estudo nos últimos 7 dias`;
  }
  context.font = font(40, 500);
  context.fillText(caption, WIDTH / 2, barY + (exam.goalSeconds ? 100 : 30));

  drawBrand(context, WIDTH / 2, height - 40);
}

// ---------------------------------------------------------------------------
// Replay animado (premium, em vídeo)
// ---------------------------------------------------------------------------

export const REPLAY_HEIGHT = 1920;
export const REPLAY_SECONDS = 6;

function ease(t: number): number {
  return 1 - (1 - t) ** 3;
}

/** Um quadro do replay; `t` vai de 0 a 1 ao longo do vídeo. */
export function drawReplayFrame(canvas: HTMLCanvasElement, data: StickerData, t: number) {
  if (canvas.width !== WIDTH || canvas.height !== REPLAY_HEIGHT) {
    canvas.width = WIDTH;
    canvas.height = REPLAY_HEIGHT;
  }
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Seu navegador não conseguiu criar a imagem.");

  const gradient = context.createLinearGradient(0, 0, WIDTH, REPLAY_HEIGHT);
  gradient.addColorStop(0, "#2340ed");
  gradient.addColorStop(1, "#141a26");
  context.fillStyle = gradient;
  context.fillRect(0, 0, WIDTH, REPLAY_HEIGHT);
  context.fillStyle = "#ffffff";
  context.textAlign = "center";
  context.textBaseline = "alphabetic";

  const rows = data.stats.daySubjects.slice(0, 6);
  const rowGap = 170;
  // menos matérias, conteúdo mais para baixo: o bloco fica no meio do story
  const shift = (6 - rows.length) * (rowGap / 2);

  drawBrand(context, WIDTH / 2, 240 + shift * 0.6, 1.2);
  context.font = font(40, 700);
  spaced(context, "REPLAY DO DIA", WIDTH / 2, 360 + shift * 0.6, 8);

  // o relógio corre nos primeiros 70% e para no total do dia
  const clockT = ease(Math.min(t / 0.7, 1));
  const total = data.stats.daySeconds || data.durationSeconds;
  context.font = font(190, 800);
  context.fillText(formatClock(total * clockT), WIDTH / 2, 620 + shift * 0.8);

  const max = Math.max(...rows.map((row) => row.seconds), 1);
  rows.forEach((row, index) => {
    // cada barra começa um pouco depois da anterior
    const start = 0.1 + index * 0.08;
    const local = ease(Math.min(Math.max((t - start) / 0.45, 0), 1));
    const y = 800 + shift + index * rowGap;
    context.textAlign = "left";
    context.font = font(50, 600);
    context.globalAlpha = Math.min(local * 3, 1);
    context.fillText(clip(context, row.subject, 600), MARGIN, y);
    context.textAlign = "right";
    context.fillText(formatDuration(row.seconds * local), WIDTH - MARGIN, y);
    context.globalAlpha = 1;
    bar(context, MARGIN, y + 32, INNER, 32, "rgba(255, 255, 255, 0.18)");
    if (local > 0) bar(context, MARGIN, y + 32, (row.seconds / max) * INNER * local, 32, "#ffffff");
  });

  const outro = Math.min(Math.max((t - 0.75) / 0.15, 0), 1);
  context.globalAlpha = outro;
  context.textAlign = "center";
  context.font = font(52, 700);
  const footer =
    data.stats.streak > 1 ? `${data.stats.streak} dias seguidos estudando` : `${data.stats.weekday}, ${data.stats.shortDate}`;
  context.fillText(footer, WIDTH / 2, 1660);
  context.font = font(38, 500);
  context.fillText(`@${data.handle}`, WIDTH / 2, 1730);
  context.globalAlpha = 1;
}

/** Grava o replay como vídeo (MP4 onde o navegador sabe gravar, senão WebM). */
export async function recordReplay(
  canvas: HTMLCanvasElement,
  data: StickerData,
  isCancelled: () => boolean,
): Promise<Blob | null> {
  if (typeof MediaRecorder === "undefined" || !canvas.captureStream) {
    throw new Error("Seu navegador não grava vídeo. Tente pelo Chrome ou Safari atualizado.");
  }
  const type = ["video/mp4;codecs=avc1", "video/mp4", "video/webm;codecs=vp9", "video/webm"].find(
    (candidate) => MediaRecorder.isTypeSupported(candidate),
  );
  if (!type) throw new Error("Seu navegador não grava vídeo neste formato.");

  drawReplayFrame(canvas, data, 0);
  const stream = canvas.captureStream(30);
  const recorder = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 6_000_000 });
  const chunks: Blob[] = [];
  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) chunks.push(event.data);
  };
  const done = new Promise<void>((resolve) => {
    recorder.onstop = () => resolve();
  });

  recorder.start();
  const startedAt = performance.now();
  await new Promise<void>((resolve) => {
    function frame(now: number) {
      if (isCancelled()) return resolve();
      const elapsed = (now - startedAt) / 1000;
      // 1s parado no fim para o story não cortar o resultado
      drawReplayFrame(canvas, data, Math.min(elapsed / (REPLAY_SECONDS - 1), 1));
      if (elapsed >= REPLAY_SECONDS) return resolve();
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
  recorder.stop();
  await done;
  stream.getTracks().forEach((track) => track.stop());
  if (isCancelled()) return null;
  return new Blob(chunks, { type: type.split(";")[0] });
}

/** Replay em loop, sem gravar: a prévia de quem ainda não é premium. */
export function playReplay(
  canvas: HTMLCanvasElement,
  data: StickerData,
  isCancelled: () => boolean,
  onFrame?: () => void,
) {
  const startedAt = performance.now();
  function frame(now: number) {
    if (isCancelled()) return;
    const elapsed = ((now - startedAt) / 1000) % REPLAY_SECONDS;
    drawReplayFrame(canvas, data, Math.min(elapsed / (REPLAY_SECONDS - 1), 1));
    onFrame?.();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/**
 * Faixa "prévia" por cima do desenho: quem não é premium vê como fica, mas
 * um print da tela não serve como etiqueta.
 */
export function drawPreviewMark(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return;
  context.save();
  context.shadowColor = "transparent";
  context.translate(canvas.width / 2, canvas.height / 2);
  context.rotate(-Math.PI / 9);
  const bandWidth = Math.hypot(canvas.width, canvas.height);
  context.fillStyle = "rgba(245, 158, 11, 0.85)";
  context.fillRect(-bandWidth / 2, -70, bandWidth, 140);
  context.fillStyle = "#ffffff";
  context.font = font(72, 800);
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.letterSpacing = "10px";
  context.fillText("PRÉVIA · PREMIUM", 0, 4);
  context.restore();
}

const DRAWERS: Record<Exclude<StickerStyle, "replay">, (canvas: HTMLCanvasElement, data: StickerData) => void> = {
  splits: drawSplits,
  numbers: drawNumbers,
  start: drawStart,
  week: drawWeek,
  receipt: drawReceipt,
  chips: drawChips,
  countdown: drawCountdown,
};

export async function drawSticker(
  canvas: HTMLCanvasElement,
  style: Exclude<StickerStyle, "replay">,
  data: StickerData,
): Promise<void> {
  await document.fonts.load(WORDMARK_FONT, WORDMARK).catch(() => null);
  DRAWERS[style](canvas, data);
}

