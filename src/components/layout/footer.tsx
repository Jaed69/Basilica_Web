/**
 * Basilica Web — Footer
 * ======================
 * Pie de página con links, info de la tienda, redes sociales y SEO.
 */

import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
} from "lucide-react";
import { SITE_NAME } from "@/constants";

const footerLinks = {
  tienda: [
    { label: "Tortas y Pasteles", href: "/categoria/tortas-y-pasteles" },
    { label: "Panes Artesanales", href: "/categoria/panes-artesanales" },
    { label: "Café y Bebidas", href: "/categoria/cafe-y-bebidas" },
    { label: "Bocaditos", href: "/categoria/bocaditos-y-snacks" },
    { label: "Catering", href: "/cotizacion" },
  ],
  empresa: [
    { label: "Nosotros", href: "/nosotros" },
    { label: "Blog", href: "/blog" },
    { label: "Contacto", href: "/contacto" },
    { label: "Trabaja con nosotros", href: "/contacto" },
  ],
  legal: [
    { label: "Términos y condiciones", href: "/terminos" },
    { label: "Política de privacidad", href: "/privacidad" },
    { label: "Política de devoluciones", href: "/devoluciones" },
    { label: "Libro de reclamaciones", href: "/reclamaciones" },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      {/* ── Main footer ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* ── Brand & Contact ── */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="font-serif text-3xl font-bold text-secondary">
                {SITE_NAME}
              </span>
            </Link>
            <p className="text-white/70 text-sm mb-6 leading-relaxed">
              Cafetería artesanal con las mejores tortas, panes de masa madre y
              café de especialidad en Lima.
            </p>

            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-secondary" />
                <span>Av. La Molina 1234, La Molina, Lima</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0 text-secondary" />
                <a href="tel:+51999999999" className="hover:text-secondary transition-colors">
                  +51 999 999 999
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 shrink-0 text-secondary" />
                <a href="mailto:hola@basilica.pe" className="hover:text-secondary transition-colors">
                  hola@basilica.pe
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-0.5 shrink-0 text-secondary" />
                <div>
                  <p>Lun - Jue: 7:00 - 21:00</p>
                  <p>Vie - Sáb: 7:00 - 22:00</p>
                  <p>Dom: 8:00 - 20:00</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── Tienda links ── */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-secondary mb-4">
              Nuestra Tienda
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.tienda.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Empresa links ── */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-secondary mb-4">
              Empresa
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.empresa.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-serif text-lg font-semibold text-secondary mb-4 mt-8">
              Legal
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Newsletter & Social ── */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-secondary mb-4">
              Suscríbete
            </h3>
            <p className="text-sm text-white/70 mb-4">
              Recibe ofertas exclusivas, nuevos productos y recetas directamente
              en tu correo.
            </p>
            <form className="flex gap-2 mb-8">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 px-4 py-2.5 bg-primary-light border border-white/20 rounded-lg text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-secondary text-primary-dark font-semibold rounded-lg text-sm hover:bg-secondary-light transition-colors"
              >
                Enviar
              </button>
            </form>

            <h3 className="font-serif text-lg font-semibold text-secondary mb-4">
              Síguenos
            </h3>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/basilica.pe"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-primary-light rounded-lg hover:bg-secondary/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com/basilica.pe"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-primary-light rounded-lg hover:bg-secondary/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/51999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-primary-light rounded-lg hover:bg-secondary/20 transition-colors"
                aria-label="WhatsApp"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/50">
          <p>
            © {currentYear} {SITE_NAME}. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            <span>Hecho con ☕ en Lima, Perú</span>
          </div>
        </div>
      </div>

      {/* ── Structured Data: LocalBusiness (JSON-LD) ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Bakery",
            name: SITE_NAME,
            description:
              "Cafetería artesanal con tortas, panes de masa madre y café de especialidad en Lima",
            url: "https://basilica.pe",
            telephone: "+51999999999",
            email: "hola@basilica.pe",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Av. La Molina 1234",
              addressLocality: "La Molina",
              addressRegion: "Lima",
              addressCountry: "PE",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: -12.0864,
              longitude: -76.9425,
            },
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
                opens: "07:00",
                closes: "21:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Friday", "Saturday"],
                opens: "07:00",
                closes: "22:00",
              },
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: "Sunday",
                opens: "08:00",
                closes: "20:00",
              },
            ],
            priceRange: "$$",
            servesCuisine: ["Pastelería", "Panadería", "Café"],
            image: "https://basilica.pe/images/storefront.jpg",
            sameAs: [
              "https://instagram.com/basilica.pe",
              "https://facebook.com/basilica.pe",
            ],
          }),
        }}
      />
    </footer>
  );
}
