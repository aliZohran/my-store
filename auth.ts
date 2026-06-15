import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  trustHost: true,
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string },
        });

        if (!user || !user.password) return null;

        const isValid = await bcrypt.compare(
          credentials.password as string,
          user.password
        );

        if (!isValid) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    async signIn({ user, account }) {
      if (account?.provider !== "google" || !user.email) {
        return true;
      }

      try {
        const existing = await prisma.user.findUnique({
          where: { email: user.email },
        });

        if (existing) {
          user.id = existing.id;
          user.role = existing.role;
          if (!existing.name || !existing.image) {
            await prisma.user.update({
              where: { id: existing.id },
              data: {
                name: existing.name ?? user.name ?? null,
                image: existing.image ?? user.image ?? null,
              },
            });
          }
          return true;
        }

        const created = await prisma.user.create({
          data: {
            email: user.email,
            password: null,
            name: user.name ?? null,
            image: user.image ?? null,
          },
        });
        user.id = created.id;
        user.role = created.role;
        return true;
      } catch (error) {
        console.error("[auth] Google sign-in failed:", error);
        return false;
      }
    },
  },
});
