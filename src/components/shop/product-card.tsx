/**
 * Basilica Web — Product Card
 * ==============================
 * Card de producto para listados y grids.
 * Muestra imagen, nombre, precio, categoría y badge de descuento.
 */

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { cn, formatPEN, getDiscountPercentage } from "@/lib/utils";
import type { ProductCard as ProductCardType } from "@/types";

interface ProductCardProps {
  product: ProductCardType;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const mainImage = product.images[0];
  const hasDiscount =
    product.compareAtPrice &&
    Number(product.compareAtPrice) > Number(product.basePrice);
  const discount = hasDiscount
    ? getDiscountPercentage(
        Number(product.compareAtPrice),
        Number(product.basePrice)
      )
    : 0;

  return (
    <article
      className={cn(
        "group relative bg-white rounded-2xl overflow-hidden border border-border/50 hover:border-secondary/50 hover:shadow-lg transition-all duration-300",
        className
      )}
    >
      {/* ── Image ── */}
      <Link
        href={`/productos/${product.slug}`}
        className="block relative aspect-square overflow-hidden bg-cream"
      >
        {mainImage ? (
          <Image
            src={mainImage.url}
            alt={mainImage.alt || product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted">
            <ShoppingBag className="w-12 h-12" />
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {hasDiscount && (
            <span className="bg-error text-white text-xs font-bold px-2.5 py-1 rounded-full">
              -{discount}%
            </span>
          )}
          {product.isFeatured && (
            <span className="bg-accent text-white text-xs font-bold px-2.5 py-1 rounded-full">
              Destacado
            </span>
          )}
          {product.isCustomizable && (
            <span className="bg-secondary text-primary-dark text-xs font-bold px-2.5 py-1 rounded-full">
              Personalizable
            </span>
          )}
        </div>

        {/* Quick actions (hover) */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            className="p-2 bg-white/90 rounded-full shadow-sm hover:bg-white transition-colors"
            aria-label="Añadir a favoritos"
          >
            <Heart className="w-4 h-4 text-primary" />
          </button>
        </div>
      </Link>

      {/* ── Info ── */}
      <div className="p-4">
        {/* Categoría */}
        <Link
          href={`/categoria/${product.category.slug}`}
          className="text-xs text-muted uppercase tracking-wider hover:text-primary transition-colors"
        >
          {product.category.name}
        </Link>

        {/* Nombre */}
        <Link href={`/productos/${product.slug}`}>
          <h3 className="mt-1.5 font-semibold text-foreground leading-tight line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Descripción corta */}
        {product.shortDescription && (
          <p className="mt-1 text-sm text-muted line-clamp-1">
            {product.shortDescription}
          </p>
        )}

        {/* Rating */}
        {product.averageRating && product._count?.reviews ? (
          <div className="mt-2 flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-warning text-warning" />
            <span className="text-xs font-medium">
              {product.averageRating.toFixed(1)}
            </span>
            <span className="text-xs text-muted">
              ({product._count.reviews})
            </span>
          </div>
        ) : null}

        {/* Precio */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-lg font-bold text-primary">
            {formatPEN(Number(product.basePrice))}
          </span>
          {hasDiscount && (
            <span className="text-sm text-muted line-through">
              {formatPEN(Number(product.compareAtPrice))}
            </span>
          )}
        </div>

        {/* CTA */}
        <button
          className="mt-3 w-full py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-light active:bg-primary-dark transition-colors flex items-center justify-center gap-2"
          aria-label={`Añadir ${product.name} al carrito`}
        >
          <ShoppingBag className="w-4 h-4" />
          Añadir al carrito
        </button>
      </div>
    </article>
  );
}
