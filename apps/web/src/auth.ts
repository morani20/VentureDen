import {
  DEMO_USER,
  DEMO_USER_ID,
} from "@workspace/sanity/mock-data";
import NextAuth, { type NextAuthResult } from "next-auth";
import Credentials from "next-auth/providers/credentials";

/**
 * Demo authentication.
 * "Sign in" logs you in as the demo founder (Mohamed Rani). No GitHub app,
 * database or secret service is needed. Swap this provider for GitHub when
 * you connect a real backend.
 */
const nextAuth: NextAuthResult = NextAuth({
  trustHost: true,
  secret: process.env.AUTH_SECRET ?? "demo-secret-change-me-in-production",
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      id: "demo",
      name: "Demo account",
      credentials: {},
      authorize: async () => DEMO_USER,
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = DEMO_USER_ID;
      }
      return token;
    },
    session({ session, token }) {
      Object.assign(session, { id: token.id });
      return session;
    },
  },
});

export const handlers: NextAuthResult["handlers"] = nextAuth.handlers;
export const auth: NextAuthResult["auth"] = nextAuth.auth;
export const signIn: NextAuthResult["signIn"] = nextAuth.signIn;
export const signOut: NextAuthResult["signOut"] = nextAuth.signOut;
