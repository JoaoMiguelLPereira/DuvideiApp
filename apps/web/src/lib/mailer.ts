import nodemailer, { type Transporter } from "nodemailer";

/**
 * Envio de e-mail por SMTP. Com Gmail: SMTP_HOST="smtp.gmail.com",
 * SMTP_PORT="465", SMTP_USER (o Gmail) e SMTP_PASS (uma "senha de app").
 */
let transporter: Transporter | null = null;

export class MailNotConfiguredError extends Error {
  constructor() {
    super("O envio de e-mail não está configurado.");
  }
}

function getTransporter(): Transporter {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  // o Google mostra a senha de app em grupos de 4 ("abcd efgh ..."); os
  // espaços não fazem parte dela
  const pass = process.env.SMTP_PASS?.replace(/\s/g, "");
  if (!host || !user || !pass) throw new MailNotConfiguredError();

  const port = Number(process.env.SMTP_PORT ?? 465);
  transporter ??= nodemailer.createTransport({
    host,
    port,
    // 465 já começa criptografado; 587 negocia depois (STARTTLS)
    secure: port === 465,
    auth: { user, pass },
  });
  return transporter;
}

export async function sendMail(message: {
  to: string;
  subject: string;
  text: string;
  html: string;
}): Promise<void> {
  await getTransporter().sendMail({
    from: process.env.EMAIL_FROM ?? process.env.SMTP_USER,
    ...message,
  });
}
