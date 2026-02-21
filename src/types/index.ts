/**
 * Basilica Web — Types y Interfaces globales
 * ============================================
 * Tipos TypeScript que extienden los modelos de Prisma
 * con datos computados, relaciones incluidas, etc.
 */

import type {
  Product,
  ProductImage,
  ProductVariant,
  ProductAllergen,
  Category,
  Review,
  Order,
  OrderItem,
  User,
  Allergy,
  Banner,
  BlogPost,
  Coupon,
  QuotationRequest,
  QuotationItem,
  QuotationResponse,
  CustomerProfile,
  Conversation,
  Message,
  StoreConfig,
} from "@/generated/prisma";

// ─────────────────────────────────────────────
// PRODUCTOS — Con relaciones incluidas
// ─────────────────────────────────────────────

/** Producto con todas sus relaciones para la página de detalle */
export type ProductWithDetails = Product & {
  category: Category;
  images: ProductImage[];
  variants: ProductVariant[];
  allergens: (ProductAllergen & { allergy: Allergy })[];
  reviews: (Review & { user: Pick<User, "id" | "name" | "image"> })[];
  _count?: {
    favorites: number;
    reviews: number;
  };
};

/** Producto con datos mínimos para cards y listados */
export type ProductCard = Pick<
  Product,
  | "id"
  | "name"
  | "slug"
  | "shortDescription"
  | "basePrice"
  | "compareAtPrice"
  | "isFeatured"
  | "isCustomizable"
> & {
  category: Pick<Category, "id" | "name" | "slug">;
  images: Pick<ProductImage, "url" | "alt">[];
  _count?: {
    reviews: number;
  };
  /** Rating promedio calculado */
  averageRating?: number;
};

// ─────────────────────────────────────────────
// CATEGORÍAS
// ─────────────────────────────────────────────

/** Categoría con conteo de productos y subcategorías */
export type CategoryWithCounts = Category & {
  children: Category[];
  _count: {
    products: number;
  };
};

// ─────────────────────────────────────────────
// PEDIDOS
// ─────────────────────────────────────────────

/** Pedido con todos los detalles para la vista de detalle */
export type OrderWithDetails = Order & {
  items: (OrderItem & {
    product: Pick<Product, "id" | "name" | "slug">;
    variant: Pick<ProductVariant, "id" | "name"> | null;
  })[];
  user: Pick<User, "id" | "name" | "email" | "phone">;
  coupon: Pick<Coupon, "id" | "code" | "discountType" | "discountValue"> | null;
};

/** Pedido resumido para listados (Mis Pedidos, Admin) */
export type OrderSummary = Pick<
  Order,
  | "id"
  | "orderNumber"
  | "status"
  | "paymentStatus"
  | "total"
  | "deliveryType"
  | "createdAt"
> & {
  _count: {
    items: number;
  };
};

// ─────────────────────────────────────────────
// COTIZACIONES
// ─────────────────────────────────────────────

/** Cotización con detalles completos */
export type QuotationWithDetails = QuotationRequest & {
  user: Pick<User, "id" | "name" | "email"> | null;
  items: QuotationItem[];
  response: QuotationResponse | null;
};

// ─────────────────────────────────────────────
// USUARIO / CLIENTE
// ─────────────────────────────────────────────

/** Perfil completo del cliente con todas sus preferencias */
export type CustomerWithProfile = Pick<
  User,
  "id" | "name" | "email" | "phone" | "image" | "createdAt"
> & {
  customerProfile: CustomerProfile | null;
  allergies: { allergy: Allergy }[];
};

// ─────────────────────────────────────────────
// CHAT
// ─────────────────────────────────────────────

/** Conversación con mensajes para el widget */
export type ConversationWithMessages = Conversation & {
  messages: Message[];
  user: Pick<User, "id" | "name" | "image"> | null;
};

// ─────────────────────────────────────────────
// CONFIGURACIÓN
// ─────────────────────────────────────────────

/** Schedule tipado para la configuración de tienda */
export interface StoreSchedule {
  lunes: string;
  martes: string;
  miercoles: string;
  jueves: string;
  viernes: string;
  sabado: string;
  domingo: string;
}

/** Redes sociales tipadas */
export interface StoreSocialMedia {
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  whatsapp?: string;
  youtube?: string;
}

/** Config tipada (JSON fields resueltos) */
export type StoreConfigTyped = Omit<
  StoreConfig,
  "schedule" | "socialMedia" | "deliveryZones"
> & {
  schedule: StoreSchedule | null;
  socialMedia: StoreSocialMedia | null;
  deliveryZones: string[] | null;
};

// ─────────────────────────────────────────────
// SEO
// ─────────────────────────────────────────────

/** Metadata para SEO dinámico */
export interface SEOMetadata {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: "website" | "article" | "product";
}

// ─────────────────────────────────────────────
// API / RESPONSES
// ─────────────────────────────────────────────

/** Respuesta paginada genérica */
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

/** Respuesta de API genérica */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ─────────────────────────────────────────────
// FILTROS
// ─────────────────────────────────────────────

/** Filtros para la página de productos */
export interface ProductFilters {
  search?: string;
  categorySlug?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: "price_asc" | "price_desc" | "newest" | "popular" | "name";
  allergenFree?: string[]; // IDs de alergias a excluir
  isFeatured?: boolean;
  page?: number;
  pageSize?: number;
}
