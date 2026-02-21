/**
 * sitemap.ts — Sitemap dinámico para SEO
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
 *
 * TODO: Cuando la base de datos esté conectada, añadir consultas
 * dinámicas para productos, categorías y blog posts.
 */
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://basilica.pe";
  const now = new Date();

  // ── Páginas estáticas ──
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/productos`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/nosotros`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contacto`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/cotizacion`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    },
  ];

  // ── Categorías (estáticas por ahora) ──
  const categorySlugs = [
    "tortas-y-pasteles",
    "panes-artesanales",
    "cafe-y-bebidas",
    "bocaditos-y-snacks",
    "catering-y-eventos",
    "productos-personalizados",
  ];

  const categoryPages: MetadataRoute.Sitemap = categorySlugs.map((slug) => ({
    url: `${baseUrl}/categoria/${slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // TODO: Consultar productos dinámicamente
  // const products = await db.product.findMany({
  //   where: { isActive: true },
  //   select: { slug: true, updatedAt: true },
  // });
  // const productPages = products.map(p => ({
  //   url: `${baseUrl}/producto/${p.slug}`,
  //   lastModified: p.updatedAt,
  //   changeFrequency: 'weekly' as const,
  //   priority: 0.8,
  // }));

  return [...staticPages, ...categoryPages];
}
