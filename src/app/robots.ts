/**
 * robots.ts — Configuración de crawlers
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots
 */
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://basilica.pe";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/api/",
          "/mi-cuenta/",
          "/mis-pedidos/",
          "/mis-favoritos/",
          "/mis-preferencias/",
          "/mis-direcciones/",
          "/checkout/",
          "/login",
          "/registro",
        ],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
