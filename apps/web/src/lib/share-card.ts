import { LOGO_DOT, LOGO_DOT_COLOR, LOGO_PATH, WORDMARK } from "@/lib/brand";
import { wordmarkFont } from "@/lib/fonts";

/** Desenha no browser a imagem de um tempo de estudo para redes sociais. */
export type ShareStyle = "photo" | "color" | "sticker";

export type ShareData = {
  duration: string;
  subject: string;
  date: string;
  handle: string;
  photoUrl: string | null;
  /** Questões feitas na sessão; 0 não aparece na imagem. */
  questions: number;
};

export const WIDTH = 1080;
const STORY_HEIGHT = 1920; // formato de story (9:16)
const STICKER_HEIGHT = 860;
const MARGIN = 96;
export const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';

export const WORDMARK_FONT = `600 60px ${wordmarkFont.style.fontFamily}`;

export function font(size: number, weight = 600): string {
  return `${weight} ${size}px ${FONT}`;
}

/** Maior tamanho de fonte, até `max`, com que o texto cabe na largura. */
function fitFont(
  context: CanvasRenderingContext2D,
  text: string,
  max: number,
  weight: number,
): number {
  let size = max;
  context.font = font(size, weight);
  while (size > 24 && context.measureText(text).width > WIDTH - MARGIN * 2) {
    size -= 4;
    context.font = font(size, weight);
  }
  return size;
}

/** Quebra em até `maxLines` linhas; o que sobrar vira reticências. */
export function wrapText(
  text: string,
  fits: (line: string) => boolean,
  maxLines: number,
): string[] {
  const lines: string[] = [];
  let line = "";

  for (const word of text.split(/\s+/).filter(Boolean)) {
    const next = line ? `${line} ${word}` : word;
    if (!line || fits(next)) {
      line = next;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);

  const kept = lines.slice(0, maxLines);
  const last = kept.length - 1;
  if (last >= 0) {
    let tail = kept[last];
    const cut = lines.length > maxLines;
    if (cut || !fits(tail)) {
      while (tail.length > 1 && !fits(`${tail}…`)) tail = tail.slice(0, -1);
      kept[last] = `${tail.trimEnd()}…`;
    }
  }
  return kept;
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Não consegui carregar a foto."));
    image.src = url;
  });
}

function drawColor(context: CanvasRenderingContext2D, height: number) {
  const gradient = context.createLinearGradient(0, 0, WIDTH, height);
  gradient.addColorStop(0, "#2340ed");
  gradient.addColorStop(1, "#141a26");
  context.fillStyle = gradient;
  context.fillRect(0, 0, WIDTH, height);
}

/** Foto cobrindo o story inteiro, escurecida embaixo para o texto aparecer. */
function drawPhoto(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  height: number,
) {
  const scale = Math.max(
    WIDTH / image.naturalWidth,
    height / image.naturalHeight,
  );
  const w = image.naturalWidth * scale;
  const h = image.naturalHeight * scale;
  context.imageSmoothingQuality = "high";
  context.drawImage(image, (WIDTH - w) / 2, (height - h) / 2, w, h);

  const shade = context.createLinearGradient(0, height * 0.35, 0, height);
  shade.addColorStop(0, "rgba(20, 26, 38, 0)");
  shade.addColorStop(0.55, "rgba(20, 26, 38, 0.75)");
  shade.addColorStop(1, "rgba(20, 26, 38, 0.92)");
  context.fillStyle = shade;
  context.fillRect(0, 0, WIDTH, height);
}

export function drawMark(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
) {
  const mark = new Path2D(LOGO_PATH);
  const dot = new Path2D();
  dot.arc(LOGO_DOT.cx, LOGO_DOT.cy, LOGO_DOT.r, 0, Math.PI * 2);

  context.save();
  context.translate(x - size * 0.12, y);
  context.scale(size / 100, size / 100);
  context.fill(mark);
  context.fillStyle = LOGO_DOT_COLOR;
  context.fill(dot);
  context.restore();
}

function drawContent(
  context: CanvasRenderingContext2D,
  data: ShareData,
  bottom: number,
) {
  context.textAlign = "left";
  context.textBaseline = "alphabetic";
  context.fillStyle = "#ffffff";

  // de baixo para cima: marca, data, matéria, tempo e rótulo
  let y = bottom;

  drawMark(context, MARGIN, y - 72, 72);
  context.font = WORDMARK_FONT;
  context.fillText(WORDMARK, MARGIN + 86, y - 17);
  y -= 136;

  context.font = font(36, 500);
  context.fillText(`@${data.handle} · ${data.date}`, MARGIN, y);
  y -= 76;

  context.font = font(64, 600);
  const lines = wrapText(
    data.subject,
    (line) => context.measureText(line).width <= WIDTH - MARGIN * 2,
    2,
  );
  for (const line of [...lines].reverse()) {
    context.fillText(line, MARGIN, y);
    y -= 78;
  }
  y -= 24;

  if (data.questions > 0) {
    context.font = font(64, 800);
    const label = data.questions === 1 ? "questão feita" : "questões feitas";
    context.fillText(`${data.questions} ${label}`, MARGIN, y);
    y -= 100;
  }

  const size = fitFont(context, data.duration, 220, 800);
  context.fillText(data.duration, MARGIN, y);
  y -= size * 0.86 + 24;

  context.font = font(36, 700);
  context.letterSpacing = "4px"; // ignorado onde não há suporte
  context.fillText("TEMPO DE ESTUDO", MARGIN, y);
  context.letterSpacing = "0px";
}

export async function drawShareCard(
  canvas: HTMLCanvasElement,
  style: ShareStyle,
  data: ShareData,
  isCancelled: () => boolean,
): Promise<void> {
  // carrega antes de mexer no canvas, para a prévia anterior não piscar
  const image =
    style === "photo" && data.photoUrl ? await loadImage(data.photoUrl) : null;
  // o canvas não espera a fonte; se ela falhar, sai na fonte do aparelho
  await document.fonts.load(WORDMARK_FONT, WORDMARK).catch(() => null);
  // outro modelo foi escolhido enquanto a foto carregava
  if (isCancelled()) return;

  const height = style === "sticker" ? STICKER_HEIGHT : STORY_HEIGHT;
  canvas.width = WIDTH;
  canvas.height = height;

  const context = canvas.getContext("2d");
  if (!context) throw new Error("Seu navegador não conseguiu criar a imagem.");

  if (style === "sticker") {
    // fundo transparente: a sombra mantém o texto legível sobre qualquer foto
    context.shadowColor = "rgba(0, 0, 0, 0.55)";
    context.shadowBlur = 18;
    context.shadowOffsetY = 3;
  } else if (image) {
    drawPhoto(context, image, height);
  } else {
    drawColor(context, height);
  }

  // no story, a faixa de baixo fica livre para os controles do Instagram
  drawContent(context, data, style === "sticker" ? height - 48 : height - 300);
}
