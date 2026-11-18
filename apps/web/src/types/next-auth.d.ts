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
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    handle?: string;
    role?: AppRole;
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    id?: string;
    handle?: string;
    role?: AppRole;
  }
}
