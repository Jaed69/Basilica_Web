/**
 * Basilica Web — Schemas de Validación con Zod
 * =============================================
 * Schemas compartidos entre frontend y backend para
 * garantizar la integridad de los datos.
 */

import { z } from "zod";

// ─────────────────────────────────────────────
// AUTH
// ─────────────────────────────────────────────

/** Schema para login con email y contraseña */
export const loginSchema = z.object({
  email: z
    .string()
    .email("Ingresa un email válido")
    .min(1, "El email es requerido"),
  password: z
    .string()
    .min(6, "La contraseña debe tener al menos 6 caracteres"),
});

/** Schema para registro de nuevo usuario */
export const registerSchema = z
  .object({
    name: z
      .string()
      .min(2, "El nombre debe tener al menos 2 caracteres")
      .max(100, "El nombre es demasiado largo"),
    email: z
      .string()
      .email("Ingresa un email válido")
      .min(1, "El email es requerido"),
    phone: z
      .string()
      .regex(/^(\+51)?9\d{8}$/, "Ingresa un número de celular válido (9 dígitos)")
      .optional()
      .or(z.literal("")),
    password: z
      .string()
      .min(8, "La contraseña debe tener al menos 8 caracteres")
      .regex(/[A-Z]/, "Debe contener al menos una mayúscula")
      .regex(/[0-9]/, "Debe contener al menos un número"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });

// ─────────────────────────────────────────────
// PRODUCTOS
// ─────────────────────────────────────────────

/** Schema para crear/editar un producto (admin) */
export const productSchema = z.object({
  name: z.string().min(2, "El nombre es requerido").max(200),
  slug: z.string().min(2).max(200).optional(),
  description: z.string().optional(),
  shortDescription: z.string().max(200).optional(),
  basePrice: z.coerce.number().positive("El precio debe ser mayor a 0"),
  compareAtPrice: z.coerce.number().positive().optional().nullable(),
  categoryId: z.string().min(1, "Selecciona una categoría"),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  isCustomizable: z.boolean().default(false),
  preparationTime: z.coerce.number().int().positive().optional().nullable(),
  weight: z.coerce.number().int().positive().optional().nullable(),
  tags: z.array(z.string()).optional(),
  metaTitle: z.string().max(70).optional(),
  metaDescription: z.string().max(160).optional(),
});

/** Schema para una variante de producto */
export const productVariantSchema = z.object({
  name: z.string().min(1, "El nombre es requerido"),
  sku: z.string().min(1, "El SKU es requerido"),
  price: z.coerce.number().positive("El precio debe ser mayor a 0"),
  stock: z.coerce.number().int().min(0, "El stock no puede ser negativo"),
  weight: z.coerce.number().int().positive().optional().nullable(),
  isActive: z.boolean().default(true),
});

// ─────────────────────────────────────────────
// CARRITO Y CHECKOUT
// ─────────────────────────────────────────────

/** Schema para añadir un item al carrito */
export const addToCartSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().optional().nullable(),
  quantity: z.coerce.number().int().min(1).max(99),
  customization: z.record(z.string(), z.string()).optional(),
});

/** Schema para dirección de entrega */
export const addressSchema = z.object({
  label: z.string().min(1, "Ingresa un nombre para la dirección"),
  street: z.string().min(5, "Ingresa la dirección completa"),
  district: z.string().min(2, "Selecciona un distrito"),
  city: z.string().default("Lima"),
  reference: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  isDefault: z.boolean().default(false),
});

/** Schema para el checkout */
export const checkoutSchema = z.object({
  deliveryType: z.enum(["PICKUP", "DELIVERY"]),
  deliveryAddressId: z.string().optional().nullable(),
  scheduledDate: z.string().optional(),
  scheduledTimeSlot: z.string().optional(),
  paymentMethod: z.enum(["CULQI_CARD", "YAPE", "TRANSFER", "CASH_PICKUP"]),
  notes: z.string().max(500).optional(),
  couponCode: z.string().optional(),
});

// ─────────────────────────────────────────────
// COTIZACIONES
// ─────────────────────────────────────────────

/** Schema para solicitud de cotización */
export const quotationRequestSchema = z.object({
  name: z.string().min(2, "Ingresa tu nombre"),
  email: z.string().email("Ingresa un email válido"),
  phone: z.string().min(9, "Ingresa un número de contacto válido"),
  eventType: z.enum([
    "WEDDING",
    "CORPORATE",
    "BIRTHDAY",
    "BABY_SHOWER",
    "ANNIVERSARY",
    "OTHER",
  ]),
  eventDate: z.string().optional(),
  guestCount: z.coerce.number().int().positive().optional(),
  description: z
    .string()
    .min(20, "Describe tu pedido con al menos 20 caracteres")
    .max(2000),
  budget: z.coerce.number().positive().optional().nullable(),
});

// ─────────────────────────────────────────────
// PREFERENCIAS DEL CLIENTE
// ─────────────────────────────────────────────

/** Schema para actualizar preferencias del cliente */
export const customerPreferencesSchema = z.object({
  sweetnessLevel: z
    .enum(["VERY_LOW", "LOW", "MEDIUM", "HIGH", "VERY_HIGH"])
    .default("MEDIUM"),
  flavorPreferences: z.array(z.string()).optional(),
  dietaryRestrictions: z.array(z.string()).optional(),
  allergyIds: z.array(z.string()).optional(),
  birthdate: z.string().optional().nullable(),
  preferredContactMethod: z
    .enum(["email", "whatsapp", "phone"])
    .default("email"),
});

// ─────────────────────────────────────────────
// REVIEWS
// ─────────────────────────────────────────────

/** Schema para crear un review */
export const reviewSchema = z.object({
  productId: z.string().min(1),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().max(1000).optional(),
});

// ─────────────────────────────────────────────
// CONTACTO / CHAT
// ─────────────────────────────────────────────

/** Schema para formulario de contacto */
export const contactSchema = z.object({
  name: z.string().min(2, "Ingresa tu nombre"),
  email: z.string().email("Ingresa un email válido"),
  phone: z.string().optional(),
  subject: z.string().min(5, "Ingresa el asunto"),
  message: z
    .string()
    .min(10, "El mensaje debe tener al menos 10 caracteres")
    .max(2000),
});

/** Schema para mensaje del chatbot */
export const chatMessageSchema = z.object({
  content: z
    .string()
    .min(1, "Escribe un mensaje")
    .max(1000, "El mensaje es demasiado largo"),
  conversationId: z.string().optional(),
});

// ─────────────────────────────────────────────
// BLOG (Admin)
// ─────────────────────────────────────────────

/** Schema para crear/editar post del blog */
export const blogPostSchema = z.object({
  title: z.string().min(5, "El título debe tener al menos 5 caracteres").max(200),
  slug: z.string().min(2).max(200).optional(),
  content: z.string().min(50, "El contenido debe tener al menos 50 caracteres"),
  excerpt: z.string().max(300).optional(),
  coverImage: z.string().url().optional().nullable(),
  author: z.string().min(2),
  tags: z.array(z.string()).optional(),
  publishedAt: z.string().optional().nullable(),
  metaTitle: z.string().max(70).optional(),
  metaDescription: z.string().max(160).optional(),
});

// ─────────────────────────────────────────────
// TYPES INFERIDOS (para reusar en componentes)
// ─────────────────────────────────────────────

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type ProductVariantInput = z.infer<typeof productVariantSchema>;
export type AddToCartInput = z.infer<typeof addToCartSchema>;
export type AddressInput = z.infer<typeof addressSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type QuotationRequestInput = z.infer<typeof quotationRequestSchema>;
export type CustomerPreferencesInput = z.infer<typeof customerPreferencesSchema>;
export type ReviewInput = z.infer<typeof reviewSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type ChatMessageInput = z.infer<typeof chatMessageSchema>;
export type BlogPostInput = z.infer<typeof blogPostSchema>;
