/**
 * Basilica Web — Constantes Globales
 * ====================================
 * Valores estáticos usados en toda la aplicación.
 */

// ─────────────────────────────────────────────
// MARCA
// ─────────────────────────────────────────────

export const SITE_NAME = "Basilica";
export const SITE_DESCRIPTION =
  "Cafetería artesanal — Tortas, panes y café de especialidad en Lima";
export const SITE_URL =
  process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

// ─────────────────────────────────────────────
// SEO
// ─────────────────────────────────────────────

export const DEFAULT_META = {
  title: "Basilica | Cafetería Artesanal — Tortas, Panes y Café en Lima",
  description:
    "Descubre tortas artesanales, panes de masa madre y café de especialidad. Pedidos online con delivery en Lima. Catering para eventos.",
  keywords: [
    "cafetería Lima",
    "tortas artesanales",
    "panes de masa madre",
    "café de especialidad",
    "pastelería Lima",
    "delivery tortas Lima",
    "catering eventos Lima",
    "pastelería artesanal",
    "basilica cafetería",
    "tortas personalizadas Lima",
  ],
};

// ─────────────────────────────────────────────
// NAVEGACIÓN
// ─────────────────────────────────────────────

export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Productos", href: "/productos" },
  { label: "Tortas", href: "/categoria/tortas-y-pasteles" },
  { label: "Panes", href: "/categoria/panes-artesanales" },
  { label: "Café", href: "/categoria/cafe-y-bebidas" },
  { label: "Catering", href: "/cotizacion" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/contacto" },
] as const;

export const ACCOUNT_LINKS = [
  { label: "Mi Cuenta", href: "/mi-cuenta", icon: "User" },
  { label: "Mis Pedidos", href: "/mis-pedidos", icon: "Package" },
  { label: "Mis Favoritos", href: "/mis-favoritos", icon: "Heart" },
  { label: "Mis Preferencias", href: "/mis-preferencias", icon: "Settings" },
  { label: "Mis Direcciones", href: "/mis-direcciones", icon: "MapPin" },
] as const;

export const ADMIN_LINKS = [
  { label: "Dashboard", href: "/admin/dashboard", icon: "LayoutDashboard" },
  { label: "Productos", href: "/admin/productos", icon: "ShoppingBag" },
  { label: "Pedidos", href: "/admin/pedidos", icon: "ClipboardList" },
  { label: "Cotizaciones", href: "/admin/cotizaciones", icon: "FileText" },
  { label: "Clientes", href: "/admin/clientes", icon: "Users" },
  { label: "Inventario", href: "/admin/inventario", icon: "Warehouse" },
  { label: "Blog", href: "/admin/blog", icon: "PenSquare" },
  { label: "Chat", href: "/admin/chat", icon: "MessageCircle" },
  { label: "Reportes", href: "/admin/reportes", icon: "BarChart3" },
  { label: "Configuración", href: "/admin/configuracion", icon: "Settings" },
] as const;

// ─────────────────────────────────────────────
// OPCIONES DE FORMULARIOS
// ─────────────────────────────────────────────

/** Tipos de evento para cotización */
export const EVENT_TYPES = [
  { value: "BIRTHDAY", label: "Cumpleaños" },
  { value: "WEDDING", label: "Boda" },
  { value: "CORPORATE", label: "Evento Corporativo" },
  { value: "BABY_SHOWER", label: "Baby Shower" },
  { value: "ANNIVERSARY", label: "Aniversario" },
  { value: "OTHER", label: "Otro" },
] as const;

/** Franjas horarias para delivery/recojo */
export const TIME_SLOTS = [
  { value: "08:00-10:00", label: "8:00 AM - 10:00 AM" },
  { value: "10:00-12:00", label: "10:00 AM - 12:00 PM" },
  { value: "12:00-14:00", label: "12:00 PM - 2:00 PM" },
  { value: "14:00-16:00", label: "2:00 PM - 4:00 PM" },
  { value: "16:00-18:00", label: "4:00 PM - 6:00 PM" },
  { value: "18:00-20:00", label: "6:00 PM - 8:00 PM" },
] as const;

/** Niveles de dulzor */
export const SWEETNESS_LEVELS = [
  { value: "VERY_LOW", label: "Muy bajo", emoji: "🍋" },
  { value: "LOW", label: "Bajo", emoji: "🌿" },
  { value: "MEDIUM", label: "Medio", emoji: "🍯" },
  { value: "HIGH", label: "Alto", emoji: "🍰" },
  { value: "VERY_HIGH", label: "Muy alto", emoji: "🍭" },
] as const;

/** Sabores disponibles para preferencias */
export const FLAVOR_OPTIONS = [
  "Chocolate",
  "Vainilla",
  "Frutal",
  "Café",
  "Caramelo",
  "Matcha",
  "Cítrico",
  "Frutos rojos",
  "Coco",
  "Dulce de leche",
  "Menta",
  "Canela",
] as const;

/** Restricciones dietéticas */
export const DIETARY_RESTRICTIONS = [
  { value: "vegano", label: "Vegano" },
  { value: "vegetariano", label: "Vegetariano" },
  { value: "sin_gluten", label: "Sin Gluten" },
  { value: "sin_azucar", label: "Sin Azúcar" },
  { value: "sin_lactosa", label: "Sin Lactosa" },
  { value: "keto", label: "Keto" },
] as const;

/** Distritos de Lima para delivery */
export const LIMA_DISTRICTS = [
  "La Molina",
  "Surco",
  "San Borja",
  "Miraflores",
  "San Isidro",
  "Barranco",
  "Surquillo",
  "Ate",
  "Jesús María",
  "Lince",
  "Magdalena",
  "Pueblo Libre",
  "San Miguel",
  "Chorrillos",
] as const;

// ─────────────────────────────────────────────
// ESTADOS DE PEDIDO (para UI)
// ─────────────────────────────────────────────

export const ORDER_STATUS_CONFIG = {
  PENDING: { label: "Pendiente", color: "bg-yellow-100 text-yellow-800", icon: "Clock" },
  CONFIRMED: { label: "Confirmado", color: "bg-blue-100 text-blue-800", icon: "CheckCircle" },
  PREPARING: { label: "Preparando", color: "bg-orange-100 text-orange-800", icon: "ChefHat" },
  READY: { label: "Listo", color: "bg-green-100 text-green-800", icon: "Package" },
  DELIVERING: { label: "En camino", color: "bg-purple-100 text-purple-800", icon: "Truck" },
  DELIVERED: { label: "Entregado", color: "bg-emerald-100 text-emerald-800", icon: "CheckCircle2" },
  CANCELLED: { label: "Cancelado", color: "bg-red-100 text-red-800", icon: "XCircle" },
} as const;

export const PAYMENT_STATUS_CONFIG = {
  PENDING: { label: "Pendiente", color: "bg-yellow-100 text-yellow-800" },
  PAID: { label: "Pagado", color: "bg-green-100 text-green-800" },
  FAILED: { label: "Fallido", color: "bg-red-100 text-red-800" },
  REFUNDED: { label: "Reembolsado", color: "bg-gray-100 text-gray-800" },
} as const;

// ─────────────────────────────────────────────
// PALETA DE COLORES (design tokens)
// ─────────────────────────────────────────────

export const COLORS = {
  primary: "#5C3D2E",     // Café oscuro
  secondary: "#D4A574",   // Caramelo
  cream: "#F5E6D3",       // Crema
  accent: "#2D5016",      // Verde oliva
  background: "#FAFAF8",  // Blanco cálido
  text: "#1A1A1A",        // Negro suave
} as const;
