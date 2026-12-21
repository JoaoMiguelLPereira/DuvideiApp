/**
 * Duelo de questões: o que a tela e o servidor combinam. Sem nada do banco
 * aqui, para poder ser importado pelos componentes do navegador.
 */

/** Questões da partida normal; empate depois delas vai para morte súbita. */
export const DUEL_QUESTIONS = 5;
/** Limite de segurança: passou disso na morte súbita, é empate. */
export const DUEL_MAX_ROUNDS = 15;
/** Tempos por questão que quem desafia pode escolher. */
export const DUEL_SECONDS = [60, 180, 300] as const;
export type DuelSeconds = (typeof DUEL_SECONDS)[number];
/** Por quanto tempo o convite pode ser aceito. */
export const DUEL_INVITE_MINUTES = 10;

export type DuelCourse = {
  slug: string;
  title: string;
  questions: number;
  /** grupo no seletor: a faculdade de cada um ou "Geral" */
  group: string;
};

export type DuelStatus =
  | "PENDING"
  | "ACTIVE"
  | "FINISHED"
  | "DECLINED"
  | "EXPIRED"
  | "CANCELED";

/** O duelo visto por um dos dois. O gabarito da questão aberta nunca vem. */
export type DuelView = {
  id: string;
  status: DuelStatus;
  /** quem está vendo foi quem desafiou */
  challenger: boolean;
  courseTitle: string;
  secondsPerQuestion: number;
  /** até quando o convite vale */
  expiresAt: string;
  myScore: number;
  otherScore: number;
  /** questão aberta agora (só com o duelo em andamento) */
  round: {
    number: number;
    suddenDeath: boolean;
    statement: string;
    options: string[];
    deadline: string;
    /** a opção que eu marquei; null = ainda não respondi */
    myAnswer: number | null;
    otherAnswered: boolean;
  } | null;
  /** a última questão fechada, para mostrar quem acertou */
  lastResult: {
    number: number;
    correct: number;
    /** null = não respondeu a tempo */
    myAnswer: number | null;
    otherAnswer: number | null;
  } | null;
  outcome: "won" | "lost" | "draw" | null;
  /** relógio do servidor, para o cronômetro não depender do aparelho */
  serverNow: string;
};

/** Placar dos duelos já terminados entre as duas pessoas da conversa. */
export type DuelRecord = { me: number; other: number; draws: number };

export const OPTION_LETTERS = "ABCDEFGHIJKLMN";

export function formatDuelSeconds(seconds: number): string {
  return seconds % 60 === 0 ? `${seconds / 60} min` : `${seconds}s`;
}
