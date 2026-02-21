/**
 * Basilica Web — Zustand Cart Store
 * ===================================
 * Estado global del carrito de compras.
 * Persiste en localStorage para visitantes.
 * Se sincroniza con la DB para usuarios autenticados.
 *
 * @example
 * const { items, addItem, removeItem, total } = useCartStore();
 */

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

/** Item individual en el carrito */
export interface CartItem {
  /** ID del producto */
  productId: string;
  /** ID de la variante seleccionada (null si no tiene variantes) */
  variantId: string | null;
  /** Nombre del producto (para mostrar sin fetch) */
  productName: string;
  /** Nombre de la variante */
  variantName: string | null;
  /** URL de la imagen principal */
  image: string | null;
  /** Precio unitario en PEN */
  price: number;
  /** Cantidad */
  quantity: number;
  /** Slug del producto (para links) */
  slug: string;
  /** Personalización (mensaje, decoración, etc.) */
  customization?: Record<string, string>;
}

/** Estado y acciones del carrito */
interface CartState {
  /** Lista de items en el carrito */
  items: CartItem[];
  /** ¿Está abierto el drawer/sidebar del carrito? */
  isOpen: boolean;

  // ── Acciones ──
  /** Añade un item al carrito (o incrementa cantidad si ya existe) */
  addItem: (item: CartItem) => void;
  /** Elimina un item del carrito */
  removeItem: (productId: string, variantId: string | null) => void;
  /** Actualiza la cantidad de un item */
  updateQuantity: (
    productId: string,
    variantId: string | null,
    quantity: number
  ) => void;
  /** Vacía el carrito completamente */
  clearCart: () => void;
  /** Abre/cierra el drawer del carrito */
  toggleCart: () => void;
  /** Abre el drawer del carrito */
  openCart: () => void;
  /** Cierra el drawer del carrito */
  closeCart: () => void;

  // ── Getters computados ──
  /** Número total de items (sumando cantidades) */
  totalItems: () => number;
  /** Subtotal del carrito en PEN */
  subtotal: () => number;
}

// ─────────────────────────────────────────────
// Helper: genera key único para cada item
// ─────────────────────────────────────────────

function itemKey(productId: string, variantId: string | null): string {
  return `${productId}::${variantId ?? "default"}`;
}

// ─────────────────────────────────────────────
// Store
// ─────────────────────────────────────────────

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (item) =>
        set((state) => {
          const existingIndex = state.items.findIndex(
            (i) =>
              itemKey(i.productId, i.variantId) ===
              itemKey(item.productId, item.variantId)
          );

          if (existingIndex >= 0) {
            // Item ya existe → incrementar cantidad
            const updated = [...state.items];
            updated[existingIndex] = {
              ...updated[existingIndex],
              quantity: updated[existingIndex].quantity + item.quantity,
            };
            return { items: updated, isOpen: true };
          }

          // Item nuevo → añadir
          return { items: [...state.items, item], isOpen: true };
        }),

      removeItem: (productId, variantId) =>
        set((state) => ({
          items: state.items.filter(
            (i) =>
              itemKey(i.productId, i.variantId) !==
              itemKey(productId, variantId)
          ),
        })),

      updateQuantity: (productId, variantId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter(
                (i) =>
                  itemKey(i.productId, i.variantId) !==
                  itemKey(productId, variantId)
              ),
            };
          }

          return {
            items: state.items.map((i) =>
              itemKey(i.productId, i.variantId) ===
              itemKey(productId, variantId)
                ? { ...i, quantity }
                : i
            ),
          };
        }),

      clearCart: () => set({ items: [] }),

      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      totalItems: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),

      subtotal: () =>
        get().items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        ),
    }),
    {
      name: "basilica-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
);
