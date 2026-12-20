import type { Block, Lesson, LessonExercise } from "@/content/aulas/types";
import { rateLimit, type RateLimitResult } from "@/lib/rate-limit";
import type { SessionUser } from "@/lib/session";

/**
 * Tutor das aulas: responde dúvidas usando o texto da aula aberta como
 * contexto. Usa o DeepSeek V4.1 Flash pela API compatível com OpenAI; a chave
 * fica só no servidor (DEEPSEEK_API_KEY).
 */

const DEEPSEEK_URL = "https://api.deepseek.com/chat/completions";
/** o nome `deepseek-flash` aponta para a versão atual do V4.1 Flash */
export const TUTOR_MODEL = "deepseek-flash";

/** tamanho máximo de cada mensagem do aluno */
export const TUTOR_MAX_QUESTION = 2000;
/** quantas mensagens anteriores (aluno + tutor) vão junto em cada pergunta */
export const TUTOR_MAX_HISTORY = 12;

export function tutorEnabled(): boolean {
  return Boolean(process.env.DEEPSEEK_API_KEY);
}

// ---------------------------------------------------------------------------
// Acesso e limites
// ---------------------------------------------------------------------------

/**
 * Quem pode usar o tutor e quantas perguntas por dia.
 *
 * Por enquanto todo mundo com conta verificada tem o mesmo limite
 * (TUTOR_DAILY_LIMIT, padrão 20). Quando a regra de premium/grátis for
 * decidida, é só aqui que muda: por exemplo, `isPremium(user.id)` para dar
 * limites diferentes ou barrar quem não assina.
 */
export async function tutorDailyLimit(user: SessionUser): Promise<number> {
  void user;
  const value = Number(process.env.TUTOR_DAILY_LIMIT);
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : 20;
}

/**
 * Limite em memória: rajada (5 por minuto) e cota diária. Zera se o servidor
 * reiniciar; se o site passar a rodar em várias instâncias, troque por uma
 * contagem no banco ou no Redis.
 */
export async function checkTutorLimit(user: SessionUser): Promise<RateLimitResult> {
  const burst = rateLimit(`tutor-burst:${user.id}`, { limit: 5, windowMs: 60_000 });
  if (!burst.allowed) return burst;
  const daily = await tutorDailyLimit(user);
  return rateLimit(`tutor-day:${user.id}`, { limit: daily, windowMs: 24 * 60 * 60_000 });
}

// ---------------------------------------------------------------------------
// Contexto da aula
// ---------------------------------------------------------------------------

function blockText(block: Block): string {
  switch (block.type) {
    case "text":
    case "warning":
      return block.text;
    case "list":
      return block.items.map((item) => `- ${item}`).join("\n");
    case "formula":
      return `${block.title}: ${block.text}`;
    case "intuition":
      return block.title ? `${block.title}: ${block.text}` : block.text;
    case "recipe":
      return `${block.title}\n${block.steps.map((step, i) => `${i + 1}. ${step}`).join("\n")}`;
    case "compare":
      return [
        block.title,
        `${block.left.label}: ${block.left.items.join("; ")}`,
        `${block.right.label}: ${block.right.items.join("; ")}`,
      ].join("\n");
    case "checkpoint": {
      const correct = block.options.find((option) => option.correct);
      return `Pergunta rápida: ${block.question}${correct ? ` (resposta: ${correct.label})` : ""}`;
    }
    case "example":
      return [
        `Exemplo${block.title ? `: ${block.title}` : ""}`,
        block.statement,
        ...block.steps.map((step, i) => `${i + 1}. ${step}`),
        `Resposta: ${block.answer}`,
      ].join("\n");
    case "plot":
      return `[Gráfico: ${block.plot.alt}]`;
  }
}

function exerciseText(exercise: LessonExercise, number: number): string {
  return [
    `Exercício ${number}: ${exercise.statement}`,
    `Dica: ${exercise.hint}`,
    `Resolução: ${exercise.steps.join(" ")}`,
    `Resposta: ${exercise.answer}`,
  ].join("\n");
}

/** A aula inteira em texto simples, com o LaTeX como está no código. */
export function lessonContext(courseTitle: string, lesson: Lesson): string {
  const sections = lesson.sections.map(
    (section, i) =>
      `## ${i + 1}. ${section.title}\n\n${section.blocks.map(blockText).join("\n\n")}`,
  );
  let number = 0;
  const exercises = lesson.exercises
    .flat()
    .map((exercise) => exerciseText(exercise, ++number));

  return [
    `# ${courseTitle}: ${lesson.title}`,
    lesson.summary,
    `Objetivos: ${lesson.goals.join("; ")}`,
    ...sections,
    "## Exercícios da aula",
    ...exercises,
  ].join("\n\n");
}

// ---------------------------------------------------------------------------
// Chamada ao modelo
// ---------------------------------------------------------------------------

const INSTRUCTIONS = `Você é o tutor de uma plataforma de estudos para estudantes universitários brasileiros de exatas (cálculo, álgebra linear, física, engenharia). O aluno está lendo a aula abaixo e vai tirar dúvidas com você.

Como responder:
- Em português do Brasil, num tom próximo e direto, como um monitor que explica bem.
- Respostas curtas: vá ao ponto. Use passo a passo só quando a pergunta pedir uma conta ou uma demonstração.
- Fórmulas em LaTeX entre $...$ (na linha) ou $$...$$ (em bloco). Use \\sen, \\tg e \\arctg para seno, tangente e arco-tangente. O texto aparece sem Markdown: não use negrito, títulos (#) nem tabelas; para listas, comece a linha com "- " ou "1.".
- Apoie-se na aula: use a mesma notação e, quando ajudar, cite a parte da aula onde aquilo aparece.
- Se o aluno pedir a resposta de um exercício da aula, dê primeiro uma dica e pergunte se ele quer tentar; só mostre a resolução completa se ele insistir.
- Confira as contas antes de responder. Se não tiver certeza, diga.
- Se a pergunta fugir do conteúdo de estudo, responda em uma frase e traga a conversa de volta para a aula.`;

export type TutorMessage = { role: "user" | "assistant"; content: string };

export type TutorEvent =
  | { type: "text"; text: string }
  /** stop, length, content_filter, insufficient_system_resource, aborted… */
  | { type: "done"; finishReason: string | null };

type Chunk = {
  choices?: { delta?: { content?: string | null }; finish_reason?: string | null }[];
};

/**
 * Faz a pergunta e devolve a resposta em pedaços, conforme chega.
 *
 * O cache do DeepSeek é automático e por prefixo: a aula vai sempre no começo
 * (prompt de sistema), então perguntas seguidas na mesma aula pagam o texto
 * dela a preço de cache (~2% do normal).
 */
export async function* streamTutorAnswer(
  context: string,
  messages: TutorMessage[],
  signal?: AbortSignal,
): AsyncGenerator<TutorEvent> {
  const response = await fetch(DEEPSEEK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
    },
    body: JSON.stringify({
      model: TUTOR_MODEL,
      stream: true,
      max_tokens: 8000,
      // O modelo pensa antes de responder, e esse raciocínio é cobrado como
      // saída. "low" pensa pouco (mais barato); "high" erra menos conta.
      reasoning_effort: "low",
      messages: [
        { role: "system", content: `${INSTRUCTIONS}\n\n<aula>\n${context}\n</aula>` },
        ...messages,
      ],
    }),
    signal,
  });

  if (!response.ok || !response.body) {
    const detail = await response.text().catch(() => "");
    throw new Error(`DeepSeek respondeu ${response.status}: ${detail.slice(0, 300)}`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let finishReason: string | null = null;

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    // eventos SSE: linhas "data: {...}", e "data: [DONE]" no fim
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const raw of lines) {
      const line = raw.trim();
      if (!line.startsWith("data:")) continue;
      const data = line.slice(5).trim();
      if (data === "[DONE]") continue;

      let chunk: Chunk;
      try {
        chunk = JSON.parse(data) as Chunk;
      } catch {
        continue;
      }
      const choice = chunk.choices?.[0];
      // o raciocínio vem em delta.reasoning_content e não é mostrado
      if (choice?.delta?.content) yield { type: "text", text: choice.delta.content };
      if (choice?.finish_reason) finishReason = choice.finish_reason;
    }
  }

  yield { type: "done", finishReason };
}
