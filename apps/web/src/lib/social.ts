/** Formatos que o servidor devolve e os componentes do browser leem. */

export type PersonRef = {
  name: string;
  handle: string;
  avatarUrl: string | null;
};

export type FeedCommentItem = {
  id: string;
  /** comentário do topo da conversa; null = comentário direto na publicação */
  parentId: string | null;
  text: string;
  createdAt: string;
  author: PersonRef;
  canDelete: boolean;
  /** escrito por quem está vendo (não aparece "Denunciar") */
  isOwn: boolean;
};

export type NotificationType = "LIKE" | "COMMENT" | "REPLY" | "FOLLOW";

export type NotificationItem = {
  id: string;
  type: NotificationType;
  unread: boolean;
  createdAt: string;
  actor: PersonRef;
  /** trecho do comentário */
  preview: string | null;
  href: string;
};

export type MessageKind = "TEXT" | "SESSION" | "INVITE" | "INVITE_REPLY" | "DUEL";
export type InviteStatus = "PENDING" | "ACCEPTED" | "DECLINED";

/** Sessão de estudo compartilhada na conversa. */
export type SharedSession = {
  subjectName: string | null;
  durationSeconds: number;
  startedAt: string;
  mode: "FREE" | "POMODORO";
  note: string | null;
};

export type MessageItem = {
  id: string;
  kind: MessageKind;
  /** em sessão e convite é o recado (pode vir vazio) */
  text: string;
  createdAt: string;
  fromMe: boolean;
  /** SESSION: null quando a sessão foi apagada depois */
  session?: SharedSession | null;
  /** INVITE */
  invite?: {
    subjectId: string | null;
    subjectName: string | null;
    /** horário proposto; null = agora */
    at: string | null;
    status: InviteStatus;
    /** depois disso o convite não pode mais ser respondido */
    expiresAt: string;
  };
  /** DUEL: null se o duelo foi apagado */
  duel?: { id: string } | null;
  /** INVITE_REPLY */
  reply?: { inviteId: string | null; accepted: boolean };
  /** reação de quem vê e da outra pessoa (emoji ou null) */
  reactions: MessageReactions;
};

export type MessageReactions = { mine: string | null; theirs: string | null };

export type ConversationItem = {
  id: string;
  other: PersonRef;
  lastMessage: { text: string; fromMe: boolean; createdAt: string } | null;
  unread: number;
};

export type ThreadPage = {
  other: PersonRef;
  messages: MessageItem[];
  /** há mensagens mais antigas que as desta página */
  hasOlder: boolean;
  /** a outra pessoa leu tudo o que você mandou até este instante */
  seenUntil: string | null;
};

/** Conferência leve da conversa aberta (`?depois=`): só o que chegou e o "visto". */
export type NewMessagesPage = {
  messages: MessageItem[];
  seenUntil: string | null;
  /** reações postas ou tiradas desde `depois`, em mensagens já na tela */
  reactions: ({ id: string } & MessageReactions)[];
};
