/**
 * Basilica Web — Configuración de Auth.js (NextAuth v5)
 * =====================================================
 * Proveedores: Credentials (email/password) y Google OAuth.
 * Adapter: Prisma (PostgreSQL).
 *
 * Roles soportados: CUSTOMER, STAFF, ADMIN
 *
 * Nota: Las callbacks de JWT/session/authorized están en
 * auth.config.ts (edge-compatible) para usarse en middleware.
 *
 * @see https://authjs.dev/getting-started/installation
 */

import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { compare } from "bcryptjs";
import { db } from "@/lib/db";
import { authConfig } from "@/lib/auth.config";

/**
 * Configuración principal de Auth.js
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(db),
  providers: [
    // ── Google OAuth ──
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
      allowDangerousEmailAccountLinking: true,
    }),

    // ── Credentials (Email + Password) ──
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Contraseña", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await db.user.findUnique({
          where: { email: credentials.email as string },
        });

        if (!user || !user.passwordHash) return null;

        const isValid = await compare(
          credentials.password as string,
          user.passwordHash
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
});
