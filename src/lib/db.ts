/**
 * Basilica Web — Prisma Client Singleton
 * =======================================
 * Garantiza una única instancia de PrismaClient en desarrollo
 * (evita el "too many connections" con hot reload de Next.js).
 *
 * @example
 * import { db } from "@/lib/db";
 * const products = await db.product.findMany();
 */

import { PrismaClient } from "@/generated/prisma";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/** Instancia singleton de Prisma Client */
export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
