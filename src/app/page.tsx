/**
 * Basilica Web — Home Page
 * =========================
 * Landing page con hero, categorías, productos destacados,
 * testimonios, CTA de cotización, y newsletter.
 */

import Link from "next/link";
import {
  ShoppingBag,
  Truck,
  Award,
  Clock,
  Star,
  ArrowRight,
  MessageCircle,
  ChefHat,
  Wheat,
  Coffee,
  PartyPopper,
  Cake,
  UtensilsCrossed,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// ── Datos estáticos para la landing ──
const categories = [
  {
    name: "Tortas y Pasteles",
    slug: "tortas-y-pasteles",
    icon: Cake,
    description: "Artesanales para toda ocasión",
  },
  {
    name: "Panes Artesanales",
    slug: "panes-artesanales",
    icon: Wheat,
    description: "Masa madre y fermentación lenta",
  },
  {
    name: "Café y Bebidas",
    slug: "cafe-y-bebidas",
    icon: Coffee,
    description: "Especialidad de Cusco",
  },
  {
    name: "Bocaditos y Snacks",
    slug: "bocaditos-y-snacks",
    icon: UtensilsCrossed,
    description: "Dulces y salados para compartir",
  },
  {
    name: "Catering",
    slug: "catering-y-eventos",
    icon: PartyPopper,
    description: "Eventos y celebraciones",
  },
  {
    name: "Personalizados",
    slug: "productos-personalizados",
    icon: ChefHat,
    description: "Diseñados a tu medida",
  },
];

const features = [
  {
    icon: Award,
    title: "Ingredientes Premium",
    description: "Los mejores insumos locales e importados",
  },
  {
    icon: Clock,
    title: "Horneado Diario",
    description: "Todo fresco, cada mañana con masa madre",
  },
  {
    icon: Truck,
    title: "Delivery en Lima",
    description: "Envío gratis en pedidos +S/ 80",
  },
  {
    icon: ChefHat,
    title: "100% Artesanal",
    description: "Sin conservantes ni aditivos",
  },
];

const testimonials = [
  {
    name: "María García",
    rating: 5,
    comment:
      "La torta de chocolate es increíble. La pedí para el cumpleaños de mi hija y todos quedaron encantados. ¡Repetiré!",
    product: "Torta de Chocolate Clásica",
  },
  {
    name: "Carlos Mendoza",
    rating: 5,
    comment:
      "El pan de masa madre es el mejor que he probado en Lima. La corteza crujiente y la miga perfecta. Vengo cada semana.",
    product: "Pan de Masa Madre",
  },
  {
    name: "Ana Luisa Torres",
    rating: 5,
    comment:
      "Excelente servicio de catering para nuestro evento corporativo. Todo llegó perfecto y a tiempo. Muy profesionales.",
    product: "Catering Corporativo",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ═══════════ HERO SECTION ═══════════ */}
      <section className="relative bg-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <span className="inline-block px-4 py-1.5 bg-secondary/20 text-primary text-sm font-medium rounded-full mb-6">
                ☕ Cafetería Artesanal en Lima
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary leading-tight">
                Sabores que
                <span className="text-secondary block">cuentan historias</span>
              </h1>
              <p className="mt-6 text-lg text-muted max-w-lg leading-relaxed">
                Tortas artesanales, panes de masa madre y café de especialidad.
                Cada producto elaborado con pasión y los mejores ingredientes.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="/productos">
                  <Button size="lg" variant="primary">
                    <ShoppingBag className="w-5 h-5" />
                    Ver Productos
                  </Button>
                </Link>
                <Link href="/cotizacion">
                  <Button size="lg" variant="outline">
                    <MessageCircle className="w-5 h-5" />
                    Cotizar Evento
                  </Button>
                </Link>
              </div>
              <div className="mt-10 flex items-center gap-6 text-sm text-muted">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                    ))}
                  </div>
                  <span>4.9/5 en Google</span>
                </div>
                <div className="h-4 w-px bg-border" />
                <span>+2,000 clientes felices</span>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="aspect-square rounded-3xl bg-secondary/10 border-2 border-dashed border-secondary/30 flex items-center justify-center">
                <div className="text-center text-muted">
                  <Cake className="w-24 h-24 mx-auto mb-4 text-secondary/50" />
                  <p className="text-sm">Imagen hero principal</p>
                  <p className="text-xs text-muted/60 mt-1">Reemplazar con foto</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                  <Truck className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Delivery Gratis</p>
                  <p className="text-xs text-muted">En pedidos +S/ 80</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FEATURES BAR ═══════════ */}
      <section className="bg-white border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {features.map((f) => (
              <div key={f.title} className="flex items-start gap-3">
                <div className="shrink-0 w-10 h-10 bg-cream rounded-xl flex items-center justify-center">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{f.title}</h3>
                  <p className="text-xs text-muted mt-0.5">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CATEGORIES GRID ═══════════ */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
              Nuestras Categorías
            </h2>
            <p className="mt-3 text-muted max-w-2xl mx-auto">
              Desde tortas artesanales hasta café de especialidad, descubre todo lo que
              Basilica tiene para ti.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categoria/${cat.slug}`}
                className="group relative bg-cream rounded-2xl p-6 md:p-8 hover:bg-secondary/10 border border-transparent hover:border-secondary/30 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow mb-4">
                  <cat.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-muted mt-1">{cat.description}</p>
                <ArrowRight className="w-4 h-4 text-muted mt-3 group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FEATURED PRODUCTS ═══════════ */}
      <section className="py-16 md:py-24 bg-cream/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
                Productos Destacados
              </h2>
              <p className="mt-3 text-muted">Los favoritos de nuestros clientes</p>
            </div>
            <Link
              href="/productos"
              className="hidden md:flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-light transition-colors"
            >
              Ver todos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Torta de Chocolate Clásica", price: "S/ 85.00", cat: "Tortas" },
              { name: "Pan de Masa Madre", price: "S/ 18.00", cat: "Panes" },
              { name: "Café Latte Especialidad", price: "S/ 14.00", cat: "Bebidas" },
              { name: "Alfajores (Caja x6)", price: "S/ 24.00", cat: "Bocaditos" },
            ].map((p, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden border border-border/50 hover:shadow-lg transition-shadow"
              >
                <div className="aspect-square bg-cream flex items-center justify-center">
                  <div className="text-center text-muted">
                    <ShoppingBag className="w-12 h-12 mx-auto mb-2 text-muted/30" />
                    <p className="text-xs">Foto del producto</p>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs text-muted uppercase tracking-wider">{p.cat}</p>
                  <h3 className="mt-1 font-semibold text-foreground">{p.name}</h3>
                  <p className="mt-2 text-lg font-bold text-primary">{p.price}</p>
                  <button className="mt-3 w-full py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-light transition-colors flex items-center justify-center gap-2">
                    <ShoppingBag className="w-4 h-4" />
                    Añadir al carrito
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link href="/productos">
              <Button variant="outline">
                Ver todos los productos <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════ CATERING CTA ═══════════ */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-white/10 text-secondary text-sm font-medium rounded-full mb-6">
                🎉 Catering y Eventos
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">
                ¿Tienes un evento especial?
              </h2>
              <p className="mt-4 text-white/70 text-lg leading-relaxed max-w-lg">
                Bodas, cumpleaños, corporativos — diseñamos la experiencia
                gastronómica perfecta. Cotiza sin compromiso.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link href="/cotizacion">
                  <Button size="lg" className="bg-secondary text-primary-dark hover:bg-secondary-light">
                    Solicitar Cotización <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <a
                  href="https://wa.me/51999999999?text=Hola%2C%20quiero%20cotizar%20un%20evento"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                    <MessageCircle className="w-5 h-5" /> WhatsApp
                  </Button>
                </a>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="aspect-video rounded-2xl bg-white/5 border-2 border-dashed border-white/20 flex items-center justify-center">
                <div className="text-center text-white/40">
                  <PartyPopper className="w-16 h-16 mx-auto mb-3" />
                  <p className="text-sm">Foto de evento/catering</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
              Lo que dicen nuestros clientes
            </h2>
            <p className="mt-3 text-muted max-w-2xl mx-auto">
              La satisfacción de nuestros clientes es nuestra mejor carta de presentación.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-border/50 hover:shadow-md transition-shadow">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-sm text-foreground leading-relaxed">
                  &ldquo;{t.comment}&rdquo;
                </p>
                <div className="mt-4 pt-4 border-t border-border/50">
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted">{t.product}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ NEWSLETTER ═══════════ */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">
            ¿No te pierdas nada?
          </h2>
          <p className="mt-3 text-muted max-w-lg mx-auto">
            Suscríbete para recibir ofertas exclusivas, nuevos productos y recetas.
          </p>
          <form className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="tu@email.com"
              className="flex-1 px-5 py-3 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
            />
            <Button size="lg" variant="primary">Suscribirme</Button>
          </form>
          <p className="mt-3 text-xs text-muted">Sin spam. Date de baja cuando quieras.</p>
        </div>
      </section>
    </>
  );
}
