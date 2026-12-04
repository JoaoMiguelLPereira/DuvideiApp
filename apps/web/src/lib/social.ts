/** Formatos que o servidor devolve e os componentes do browser leem. */

export type PersonRef = {
  name: string;
  handle: string;
  avatarUrl: string | null;
};

export type FeedCommentItem = {
  id: string;
  text: string;
  createdAt: string;
  author: PersonRef;
  canDelete: boolean;
};

export type NotificationType = "LIKE" | "COMMENT" | "FOLLOW";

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

export type MessageItem = {
  id: string;
  text: string;
  createdAt: string;
  fromMe: boolean;
};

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
};
