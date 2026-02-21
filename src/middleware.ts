/**
 * Basilica Web — Middleware
 * =========================
 * Protege rutas de admin y cuenta con Auth.js.
 * Usa auth.config.ts (edge-compatible, sin Prisma).
 */

import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";

const { auth } = NextAuth(authConfig);
export default auth;

export const config = {
  matcher: [
    // Rutas protegidas de administración
    "/admin/:path*",
    // Rutas protegidas de cuenta del cliente
    "/mi-cuenta/:path*",
    "/mis-pedidos/:path*",
    "/mis-favoritos/:path*",
    "/mis-preferencias/:path*",
    "/mis-direcciones/:path*",
    // Checkout requiere autenticación
    "/checkout/:path*",
  ],
};
