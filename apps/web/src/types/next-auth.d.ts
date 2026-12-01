import type { DefaultSession } from "next-auth";

type AppRole = "USER" | "MODERATOR" | "ADMIN";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      handle: string;
      role: AppRole;
    } & DefaultSession["user"];
  }

  interface User {
    handle: string;
    role: AppRole;
    /// muda a cada troca de senha: tokens antigos deixam de valer
    sessionEpoch?: number;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    handle?: string;
    role?: AppRole;
    epoch?: number;
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    id?: string;
    handle?: string;
    role?: AppRole;
    epoch?: number;
  }
}
