/**
 * Basilica Web — Button Component
 * =================================
 * Botón reutilizable con variantes de estilo.
 *
 * @example
 * <Button variant="primary" size="lg">Añadir al carrito</Button>
 * <Button variant="outline" asChild><Link href="/productos">Ver más</Link></Button>
 */

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Variante visual del botón */
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  /** Tamaño del botón */
  size?: "sm" | "md" | "lg" | "icon";
  /** ¿Ocupa todo el ancho? */
  fullWidth?: boolean;
  /** ¿Está cargando? (muestra spinner) */
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      fullWidth = false,
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const variants = {
      primary:
        "bg-primary text-white hover:bg-primary-light active:bg-primary-dark shadow-sm",
      secondary:
        "bg-secondary text-primary-dark hover:bg-secondary-light active:bg-secondary-dark shadow-sm",
      outline:
        "border-2 border-primary text-primary hover:bg-primary hover:text-white",
      ghost:
        "text-primary hover:bg-cream active:bg-cream-dark",
      danger:
        "bg-error text-white hover:bg-red-700 active:bg-red-800",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm rounded-lg",
      md: "px-5 py-2.5 text-sm rounded-xl",
      lg: "px-8 py-3.5 text-base rounded-xl",
      icon: "p-2.5 rounded-xl",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
          variants[variant],
          sizes[size],
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
