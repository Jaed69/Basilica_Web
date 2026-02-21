# 🔍 Estrategia SEO

## Objetivos

- Posicionar "tortas artesanales Lima", "cafetería artesanal Lima", "pan de masa madre Lima"
- Generar tráfico orgánico hacia la tienda
- Mejorar CTR con rich snippets (schema.org)
- Alcanzar Core Web Vitals en verde

## Implementación Técnica

### 1. Metadata Dinámica

Cada página define su propio `metadata` o `generateMetadata()`:

```typescript
// Página estática
export const metadata: Metadata = {
  title: "Nuestros Productos",
  description: "Descubre tortas artesanales, panes de masa madre...",
};

// Página dinámica (producto)
export async function generateMetadata({ params }): Promise<Metadata> {
  const product = await getProduct(params.slug);
  return {
    title: product.metaTitle || product.name,
    description: product.metaDescription || product.shortDescription,
    openGraph: {
      images: [product.images[0]?.url],
    },
  };
}
```

### 2. Template de Título

Configurado en `layout.tsx`:

```typescript
title: {
  template: "%s | Basilica — Cafetería Artesanal Lima",
  default: "Basilica — Cafetería Artesanal en Lima | Tortas, Panes y Café",
}
```

### 3. Robots.txt

Archivo: `src/app/robots.ts`

- Permite indexación de páginas públicas
- Bloquea: `/admin/`, `/api/`, `/mi-cuenta/`, `/checkout/`
- Incluye referencia al sitemap

### 4. Sitemap Dinámico

Archivo: `src/app/sitemap.ts`

- Genera URLs para: home, productos, categorías, blog
- Prioridades diferenciadas por tipo de página
- `changeFrequency` apropiado para cada sección
- Se actualiza automáticamente con nuevos productos

### 5. Datos Estructurados (JSON-LD)

#### Bakery (Local Business)

Incluido en el Footer para todas las páginas:

```json
{
  "@context": "https://schema.org",
  "@type": "Bakery",
  "name": "Basilica Cafetería Artesanal",
  "address": { "streetAddress": "...", "addressLocality": "Lima" },
  "geo": { "latitude": -12.0464, "longitude": -77.0428 },
  "openingHours": "Mo-Sa 07:00-20:00",
  "priceRange": "$$",
  "servesCuisine": "Peruvian, Bakery, Coffee"
}
```

#### Product (por producto)

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Torta de Chocolate Clásica",
  "description": "...",
  "image": "https://res.cloudinary.com/...",
  "offers": {
    "@type": "Offer",
    "price": "85.00",
    "priceCurrency": "PEN",
    "availability": "InStock"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "24"
  }
}
```

#### BreadcrumbList

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "position": 1, "name": "Inicio", "item": "https://basilica.pe" },
    { "position": 2, "name": "Tortas", "item": "https://basilica.pe/categoria/tortas" },
    { "position": 3, "name": "Torta de Chocolate" }
  ]
}
```

### 6. Imágenes Optimizadas

- Todas las imágenes via **Cloudinary** con transformaciones automáticas
- Formato WebP/AVIF servido por CDN
- `alt` text descriptivo en español
- Lazy loading con `loading="lazy"` (Next.js Image lo maneja)
- Dimensiones explícitas para evitar CLS

### 7. URLs Amigables

| Patrón | Ejemplo |
|--------|---------|
| `/productos` | Catálogo general |
| `/producto/[slug]` | `/producto/torta-de-chocolate-clasica` |
| `/categoria/[slug]` | `/categoria/tortas-y-pasteles` |
| `/blog/[slug]` | `/blog/como-elegir-torta-cumpleanos` |

### 8. Canonical URLs

Configuradas globalmente:

```typescript
metadataBase: new URL("https://basilica.pe"),
alternates: {
  canonical: "/",
},
```

### 9. Open Graph y Twitter Cards

Cada página incluye:
- `og:title`, `og:description`, `og:image`
- `og:locale`: `es_PE`
- `og:type`: `website` (o `product` para productos)
- `twitter:card`: `summary_large_image`

## Keywords Objetivo

### Primarias (alta intención)
- tortas artesanales lima
- pastelería artesanal lima
- pan de masa madre lima
- cafetería artesanal lima
- tortas personalizadas lima

### Secundarias (informacionales)
- torta de chocolate para cumpleaños
- mejores cafeterías lima
- pan artesanal delivery lima
- catering eventos lima
- bocaditos para eventos lima

### Long-tail
- "dónde comprar torta de chocolate artesanal en lima"
- "cafetería con opciones sin gluten lima"
- "catering para matrimonios lima precios"

## Checklist SEO

- [x] Metadata base en layout.tsx
- [x] Template de título con marca
- [x] robots.ts configurado
- [x] sitemap.ts dinámico
- [x] JSON-LD Bakery en footer
- [x] Página 404 personalizada
- [x] URLs amigables con slugs
- [ ] JSON-LD Product por producto
- [ ] JSON-LD BreadcrumbList
- [ ] Blog con artículos SEO
- [ ] Canonical en todas las páginas
- [ ] Imágenes con alt text
- [ ] Core Web Vitals optimización
- [ ] Google Search Console configurado
- [ ] Google Analytics / GA4
