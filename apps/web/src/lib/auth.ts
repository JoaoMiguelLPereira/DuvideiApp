import { compare } from "bcryptjs";
import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";

import { loginSchema } from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

import { clientIp, rateLimit } from "@/lib/rate-limit";
import { getAccountState } from "@/server/account-state";
import { findOrCreateOAuthUser } from "@/server/users";

/** Tentativas demais: o formulário mostra uma mensagem própria (code). */
export class LoginRateLimitedError extends CredentialsSignin {
  code = "rate_limited";
}

const LOGIN_WINDOW_MS = 15 * 60 * 1000;
/** Por e-mail: barra força bruta numa conta mesmo trocando de IP. */
const LOGIN_LIMIT_PER_EMAIL = 10;
/** Por IP: barra varrer muitas contas a partir da mesma origem. */
const LOGIN_LIMIT_PER_IP = 30;

/**
 * Hash bcrypt de uma senha fictícia. Usado para igualar o tempo de resposta do
 * login quando o e-mail não existe, evitando que um atacante descubra contas
 * pelo tempo ("enumerar e-mail por timing").
 */
const DUMMY_BCRYPT_HASH =
  "$2b$12$WQu9UiPKue/bY2bwNkSo/OfsIzi2LYYod0YQH0mZ2qmN1gcv6XAjC";

/**
 * Auth.js v5 com sessão JWT (sem adapter): o app mobile vai consumir a mesma
 * API, então mantemos o fluxo simples de credenciais + cookie assinado.
 *
 * O Google entra como provedor extra: sem adapter, quem cria a conta no nosso
 * banco é o callback `signIn` (via `findOrCreateOAuthUser`). As credenciais
 * ficam em GOOGLE_CLIENT_ID/GOOGLE_CLIENT_SECRET — sem elas o provedor não é
 * registrado e o botão "Continuar com Google" não aparece.
 */
const googleProvider = (() => {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) return null;

  return Google({
    clientId,
    clientSecret,
    authorization: {
      params: { scope: "openid email profile", prompt: "select_account" },
    },
  });
})();

/** A UI usa isto para só mostrar o botão quando o provedor está configurado. */
export function googleEnabled(): boolean {
  return googleProvider !== null;
}

export const { handlers, auth, signIn, signOut, unstable_update: updateSession } =
  NextAuth({
  // sem valor padrão: um segredo conhecido deixaria qualquer um forjar sessões.
  // Faltando AUTH_SECRET, o Auth.js recusa os pedidos (MissingSecret).
  secret: process.env.AUTH_SECRET,
  trustHost: true,
  logger: {
    error(error) {
      if (error.name === "JWTSessionError") {
        console.warn("[auth] Cookie de sessão antigo ou inválido ignorado.");
        return;
      }
      // o objeto `cause` some no log padrão ([Object]); é ele que diz o motivo real
      console.error("[auth][error]", error.name, error.message);
      if (error.cause) console.error("[auth][error][causa]", error.cause);
    },
  },
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24 * 30, // 30 dias
  },
  pages: {
    signIn: "/entrar",
  },
  providers: [
    ...(googleProvider ? [googleProvider] : []),
    Credentials({
      name: "E-mail e senha",
      credentials: {
        email: { label: "E-mail", type: "email" },
        password: { label: "Senha", type: "password" },
      },
      async authorize(credentials, request) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        // fica aqui (e não só na action) porque o POST direto em
        // /api/auth/callback/credentials também passa por este ponto
        const ipHit = rateLimit(`login:ip:${clientIp(request.headers)}`, {
          limit: LOGIN_LIMIT_PER_IP,
          windowMs: LOGIN_WINDOW_MS,
        });
        const emailHit = rateLimit(
          `login:email:${parsed.data.email.toLowerCase()}`,
          { limit: LOGIN_LIMIT_PER_EMAIL, windowMs: LOGIN_WINDOW_MS },
        );
        if (!ipHit.allowed || !emailHit.allowed) {
          throw new LoginRateLimitedError();
        }

        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email },
          select: {
            id: true,
            name: true,
            email: true,
            handle: true,
            role: true,
            sessionEpoch: true,
            passwordHash: true,
          },
        });

        if (!user?.passwordHash) {
          // compara mesmo sem usuário: resposta com o mesmo custo da senha errada
          await compare(parsed.data.password, DUMMY_BCRYPT_HASH);
          return null;
        }

        const valid = await compare(parsed.data.password, user.passwordHash);
        if (!valid) return null;

        // sem `image`: a foto é um data URL e estouraria o cookie da sessão
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          handle: user.handle,
          role: user.role,
          sessionEpoch: user.sessionEpoch,
        };
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider !== "google") return true;

      // identidade cujo e-mail o próprio Google não validou não entra
      if (profile?.email_verified === false) return false;
      if (!user.email) return false;

      // sem adapter: a conta é criada/amarrada aqui, já com e-mail confirmado
      const dbUser = await findOrCreateOAuthUser({
        name: user.name ?? user.email.split("@")[0] ?? "Estudante",
        email: user.email,
      });

      // o "sub" do Google não serve como id: as sessões usam o id do banco
      user.id = dbUser.id;
      user.handle = dbUser.handle;
      user.role = dbUser.role;
      user.sessionEpoch = dbUser.sessionEpoch;
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.handle = user.handle;
        token.role = user.role;
        token.epoch = user.sessionEpoch ?? 0;
      }

      // revogação de sessão: o epoch muda quando a senha é redefinida (ou a
      // conta é apagada), então um token antigo deixa de valer na próxima ida.
      if (typeof token.id === "string" && token.id) {
        // a mesma consulta serve layout e página (e-mail, @, premium)
        const dbUser = await getAccountState(token.id);
        if (!dbUser) {
          // conta apagada: derruba a sessão
          return { name: token.name, email: token.email };
        }
        if (token.epoch !== undefined && token.epoch !== dbUser.sessionEpoch) {
          // senha redefinida depois deste login: derruba a sessão
          return { name: token.name, email: token.email };
        }
        // mantém o epoch em dia (cobre tokens emitidos antes deste recurso)
        token.epoch = dbUser.sessionEpoch;
        // o papel acompanha o banco: promover ou rebaixar vale sem novo login
        token.role = dbUser.role;
        // o @ também vem do banco, nunca do pedido: `update()` da sessão aceita
        // dados do navegador e deixaria alguém se passar pelo @ de outra pessoa.
        // Depois do onboarding do @, `updateSession` só força esta releitura.
        token.handle = dbUser.handle;
      }

      // rede de segurança: se o id do banco não veio no login, resolve pelo e-mail
      if (!token.id && typeof token.email === "string" && token.email) {
        const dbUser = await prisma.user.findUnique({
          where: { email: token.email.toLowerCase() },
          select: { id: true, handle: true, role: true, sessionEpoch: true },
        });
        if (dbUser) {
          token.id = dbUser.id;
          token.handle = dbUser.handle;
          token.role = dbUser.role;
          token.epoch = dbUser.sessionEpoch;
        }
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = typeof token.id === "string" ? token.id : "";
        session.user.handle =
          typeof token.handle === "string" ? token.handle : "";
        session.user.role =
          token.role === "MODERATOR" || token.role === "ADMIN"
            ? token.role
            : "USER";
      }
      return session;
    },
  },
});
