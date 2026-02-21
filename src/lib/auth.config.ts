/**
 * Basilica Web — Auth.js Config (Edge-compatible)
 * ================================================
 * Configuración base de Auth.js sin dependencias de Node.js
 * (sin PrismaClient, sin bcrypt, sin db).
 *
 * Se usa en:
 *   - middleware.ts (Edge Runtime)
 *   - auth.ts (extiende con Prisma adapter y credentials)
 */

import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
    error: "/login",
    newUser: "/registro",
  },
  providers: [],  // Se agregan en auth.ts
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as { role: string }).role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as "CUSTOMER" | "STAFF" | "ADMIN";
      }
      return session;
    },
    async authorized({ auth: session, request }) {
      const isLoggedIn = !!session?.user;
      const { pathname } = request.nextUrl;

      // Rutas admin: solo ADMIN y STAFF
      if (pathname.startsWith("/admin")) {
        if (!isLoggedIn) return false;
        const role = session?.user?.role as string;
        return role === "ADMIN" || role === "STAFF";
      }

      // Rutas de cuenta: solo usuarios autenticados
      if (
        pathname.startsWith("/mi-cuenta") ||
        pathname.startsWith("/mis-pedidos") ||
        pathname.startsWith("/mis-favoritos") ||
        pathname.startsWith("/mis-preferencias") ||
        pathname.startsWith("/mis-direcciones") ||
        pathname.startsWith("/checkout")
      ) {
        return isLoggedIn;
      }

      return true;
    },
  },
} satisfies NextAuthConfig;
