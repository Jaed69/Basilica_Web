/**
 * not-found.tsx — Página 404 personalizada
 */
import Link from "next/link";
import { Home, ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="text-8xl font-serif font-bold text-secondary/50 mb-4">
          404
        </div>
        <h1 className="text-2xl font-serif font-bold text-primary mb-3">
          Página no encontrada
        </h1>
        <p className="text-muted mb-8 leading-relaxed">
          Lo sentimos, la página que buscas no existe o ha sido movida.
          Quizás puedas encontrar lo que necesitas aquí:
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <Button variant="primary">
              <Home className="w-4 h-4" /> Ir al Inicio
            </Button>
          </Link>
          <Link href="/productos">
            <Button variant="outline">
              <Search className="w-4 h-4" /> Ver Productos
            </Button>
          </Link>
        </div>
        <div className="mt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Volver atrás
          </Link>
        </div>
      </div>
    </div>
  );
}
