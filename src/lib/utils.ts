/**
 * Basilica Web — Utilidades Generales
 * ====================================
 * Funciones helper usadas en toda la aplicación.
 */

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combina clases de Tailwind CSS de forma inteligente.
 * Resuelve conflictos automáticamente (ej: "px-2 px-4" → "px-4").
 *
 * @param inputs - Clases CSS a combinar
 * @returns String de clases combinadas sin conflictos
 *
 * @example
 * cn("px-2 py-1", condition && "bg-red-500", "px-4")
 * // → "py-1 px-4 bg-red-500" (px-2 se resolvió a px-4)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formatea un número como precio en soles peruanos (PEN).
 *
 * @param amount - Monto numérico
 * @returns String formateado: "S/ 85.00"
 *
 * @example
 * formatPEN(85) // → "S/ 85.00"
 * formatPEN(1234.5) // → "S/ 1,234.50"
 */
export function formatPEN(amount: number | string): string {
  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  return new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
    minimumFractionDigits: 2,
  }).format(num);
}

/**
 * Genera un slug amigable para URLs a partir de un texto.
 *
 * @param text - Texto a convertir en slug
 * @returns Slug en minúsculas con guiones
 *
 * @example
 * slugify("Torta de Chocolate Clásica") // → "torta-de-chocolate-clasica"
 */
export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Eliminar acentos
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // Solo alfanuméricos, espacios y guiones
    .replace(/[\s_]+/g, "-") // Espacios a guiones
    .replace(/-+/g, "-") // Guiones múltiples a uno
    .replace(/^-|-$/g, ""); // Eliminar guiones al inicio/final
}

/**
 * Genera un número de pedido formateado.
 *
 * @param prefix - Prefijo (BAS para pedidos, COT para cotizaciones)
 * @param sequence - Número secuencial
 * @returns Número formateado: "BAS-000001"
 *
 * @example
 * generateOrderNumber("BAS", 42) // → "BAS-000042"
 */
export function generateOrderNumber(prefix: string, sequence: number): string {
  return `${prefix}-${sequence.toString().padStart(6, "0")}`;
}

/**
 * Trunca un texto a una longitud máxima con ellipsis.
 *
 * @param text - Texto a truncar
 * @param maxLength - Longitud máxima (default: 100)
 * @returns Texto truncado con "..." si excede maxLength
 *
 * @example
 * truncate("Descripción muy larga...", 20) // → "Descripción muy l..."
 */
export function truncate(text: string, maxLength: number = 100): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + "...";
}

/**
 * Espera un número de milisegundos (para throttling, debugging).
 *
 * @param ms - Milisegundos a esperar
 *
 * @example
 * await sleep(1000); // Espera 1 segundo
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Calcula el porcentaje de descuento entre dos precios.
 *
 * @param originalPrice - Precio original
 * @param currentPrice - Precio actual (con descuento)
 * @returns Porcentaje de descuento redondeado
 *
 * @example
 * getDiscountPercentage(100, 75) // → 25
 */
export function getDiscountPercentage(
  originalPrice: number,
  currentPrice: number
): number {
  if (originalPrice <= 0) return 0;
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

/**
 * Formatea una fecha en formato legible para Perú.
 *
 * @param date - Fecha a formatear
 * @param options - Opciones de formateo
 * @returns Fecha formateada: "20 de febrero de 2026"
 *
 * @example
 * formatDate(new Date()) // → "20 de febrero de 2026"
 */
export function formatDate(
  date: Date | string,
  options?: Intl.DateTimeFormatOptions
): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("es-PE", {
    year: "numeric",
    month: "long",
    day: "numeric",
    ...options,
  });
}

/**
 * Genera las URL absolutas para SEO (Open Graph, canonical, etc.)
 *
 * @param path - Path relativo
 * @returns URL absoluta
 *
 * @example
 * absoluteUrl("/productos/torta-chocolate") // → "https://basilica.pe/productos/torta-chocolate"
 */
export function absoluteUrl(path: string): string {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  return `${baseUrl}${path}`;
}
