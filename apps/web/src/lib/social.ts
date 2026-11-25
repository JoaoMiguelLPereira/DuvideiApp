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
