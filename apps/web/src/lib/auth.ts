import { compare } from "bcryptjs";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

import { loginSchema } from "@respondeaki/core";
import { prisma } from "@respondeaki/db";

/**
 * Auth.js v5 com sessão JWT (sem adapter): o app mobile vai consumir a mesma
 * API, então mantemos o fluxo simples de credenciais + cookie assinado.
 * Google OAuth entra depois, quando houver credenciais.
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24 * 30, // 30 dias
  },
  pages: {
    signIn: "/entrar",
  },
  providers: [
    Credentials({
      name: "E-mail e senha",
      credentials: {
        email: { label: "E-mail", type: "email" },
        password: { label: "Senha", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email },
          select: {
            id: true,
            name: true,
            email: true,
            handle: true,
            role: true,
            passwordHash: true,
          },
        });

        if (!user?.passwordHash) return null;

        const valid = await compare(parsed.data.password, user.passwordHash);
        if (!valid) return null;

        // sem `image`: a foto é um data URL e estouraria o cookie da sessão
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          handle: user.handle,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.handle = user.handle;
        token.role = user.role;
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
