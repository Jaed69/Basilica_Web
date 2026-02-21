/**
 * Basilica Web — Navbar
 * ======================
 * Barra de navegación principal responsive.
 * Incluye: logo, links de navegación, buscador, carrito, usuario.
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ShoppingBag,
  Search,
  User,
  Heart,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/constants";
import { useCartStore } from "@/stores/cart-store";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const pathname = usePathname();
  const totalItems = useCartStore((s) => s.totalItems);
  const toggleCart = useCartStore((s) => s.toggleCart);

  // No mostrar navbar en el admin
  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-border">
      {/* ── Top bar (promo / info) ── */}
      <div className="bg-primary text-white text-center py-1.5 text-sm">
        <p>
          🚚 Envío gratis en pedidos mayores a S/ 80 |{" "}
          <Link href="/productos" className="underline hover:text-secondary">
            Ver productos
          </Link>
        </p>
      </div>

      {/* ── Main navbar ── */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="font-serif text-2xl md:text-3xl font-bold text-primary tracking-tight">
              Basilica
            </span>
          </Link>

          {/* ── Desktop Navigation ── */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.slice(0, 7).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                  pathname === link.href
                    ? "text-primary bg-cream"
                    : "text-muted hover:text-primary hover:bg-cream/50"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* ── Actions (desktop) ── */}
          <div className="flex items-center gap-2">
            {/* Buscador */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 rounded-lg text-muted hover:text-primary hover:bg-cream/50 transition-colors"
              aria-label="Buscar productos"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Favoritos */}
            <Link
              href="/mis-favoritos"
              className="hidden md:flex p-2 rounded-lg text-muted hover:text-primary hover:bg-cream/50 transition-colors"
              aria-label="Mis favoritos"
            >
              <Heart className="w-5 h-5" />
            </Link>

            {/* Cuenta */}
            <Link
              href="/mi-cuenta"
              className="hidden md:flex p-2 rounded-lg text-muted hover:text-primary hover:bg-cream/50 transition-colors"
              aria-label="Mi cuenta"
            >
              <User className="w-5 h-5" />
            </Link>

            {/* Carrito */}
            <button
              onClick={toggleCart}
              className="relative p-2 rounded-lg text-muted hover:text-primary hover:bg-cream/50 transition-colors"
              aria-label="Carrito de compras"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems()}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-muted hover:text-primary hover:bg-cream/50 transition-colors"
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* ── Search bar (expandable) ── */}
        {isSearchOpen && (
          <div className="py-3 border-t border-border animate-fade-in">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
              <input
                type="search"
                placeholder="Buscar tortas, panes, bebidas..."
                className="w-full pl-10 pr-4 py-3 bg-cream/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
                autoFocus
              />
            </div>
          </div>
        )}
      </nav>

      {/* ── Mobile menu ── */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-border bg-white animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "block px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "text-primary bg-cream"
                    : "text-muted hover:text-primary hover:bg-cream/50"
                )}
              >
                {link.label}
              </Link>
            ))}
            <hr className="my-2 border-border" />
            <Link
              href="/mi-cuenta"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-muted hover:text-primary hover:bg-cream/50"
            >
              <User className="w-5 h-5" />
              Mi Cuenta
            </Link>
            <Link
              href="/mis-favoritos"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-muted hover:text-primary hover:bg-cream/50"
            >
              <Heart className="w-5 h-5" />
              Mis Favoritos
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
