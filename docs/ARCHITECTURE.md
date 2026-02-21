# 🏗️ Arquitectura — Basilica Web

## Stack Tecnológico

| Capa | Tecnología | Versión |
|------|-----------|---------|
| Framework | Next.js (App Router) | 16.x |
| UI | React + TypeScript | 19.x |
| Estilos | Tailwind CSS | 4.x |
| Base de Datos | PostgreSQL | 16 |
| ORM | Prisma | 6.x |
| Auth | Auth.js (NextAuth v5) | beta |
| Estado (cliente) | Zustand | 5.x |
| Validación | Zod | 3.x |
| Pagos | Culqi | SDK JS |
| Chatbot IA | OpenAI GPT-4o-mini | API |
| Mensajería | WhatsApp Business API | Cloud |
| Imágenes | Cloudinary | next-cloudinary |
| Iconos | Lucide React | — |
| Deploy | Docker + VPS + Nginx | — |

## Estructura de Carpetas

```
Basilica_Web/
├── docs/                    # 📚 Documentación
├── prisma/
│   ├── schema.prisma        # Modelos de la base de datos
│   ├── seed.ts              # Datos iniciales
│   └── migrations/          # Historial de migraciones
├── public/
│   ├── images/              # Assets estáticos
│   └── icons/               # Favicons y PWA
├── src/
│   ├── app/                 # App Router (rutas y páginas)
│   │   ├── (auth)/          # Login, registro, recuperar contraseña
│   │   ├── (shop)/          # Tienda: productos, categorías, detalle
│   │   ├── (account)/       # Mi cuenta, pedidos, favoritos
│   │   ├── admin/           # Panel administrativo
│   │   ├── api/             # API Routes (webhooks, uploads)
│   │   ├── globals.css      # Design system y variables CSS
│   │   ├── layout.tsx       # Layout raíz
│   │   ├── page.tsx         # Home / Landing
│   │   ├── robots.ts        # SEO: robots.txt
│   │   ├── sitemap.ts       # SEO: sitemap.xml
│   │   └── not-found.tsx    # Página 404
│   ├── components/
│   │   ├── layout/          # Navbar, Footer, Sidebar
│   │   ├── ui/              # Primitivos: Button, Input, Modal...
│   │   ├── shop/            # ProductCard, FilterBar, CartDrawer...
│   │   ├── admin/           # Tablas, formularios, gráficos
│   │   └── chat/            # Widget chatbot, mensajes
│   ├── lib/
│   │   ├── auth.ts          # Configuración Auth.js
│   │   ├── db.ts            # Singleton Prisma Client
│   │   ├── utils.ts         # Funciones utilitarias
│   │   └── validators.ts    # Esquemas Zod
│   ├── services/            # (futuro) Lógica de negocio
│   ├── stores/
│   │   └── cart-store.ts    # Zustand: carrito de compras
│   ├── types/
│   │   ├── index.ts         # Tipos compartidos
│   │   └── next-auth.d.ts   # Augmentación de Auth.js
│   ├── constants/
│   │   └── index.ts         # Constantes de la app
│   ├── generated/
│   │   └── prisma/          # Prisma Client generado
│   └── middleware.ts        # Protección de rutas
├── docker-compose.yml       # PostgreSQL local
├── Dockerfile               # Build de producción
├── nginx.conf               # Proxy reverso
├── .env.example             # Template de variables
├── next.config.ts           # Configuración Next.js
├── tailwind.config.ts       # (si se necesita override)
├── tsconfig.json            # TypeScript
└── package.json             # Dependencias y scripts
```

## Patrones de Arquitectura

### 1. Server Components por defecto
Todas las páginas y componentes son **Server Components** por defecto. Solo se marcan como `"use client"` los que necesitan interactividad (formularios, estado, efectos).

### 2. Server Actions para mutaciones
Los formularios envían datos via **Server Actions** (`"use server"`), evitando API routes manuales para CRUD típico.

### 3. API Routes para integraciones externas
Los webhooks (Culqi, WhatsApp) y uploads usan `app/api/` routes.

### 4. Validación compartida
Los schemas de Zod en `validators.ts` se usan tanto en el cliente (formularios) como en el servidor (Server Actions).

### 5. Zustand solo para estado efímero
El carrito usa Zustand con `persist` (localStorage). El estado persistente (usuario, pedidos) vive en la base de datos.

## Flujo de Datos

```
Cliente (Browser)
  ↓ Server Component / Server Action
  ↓ Prisma Client
  ↓ PostgreSQL
```

```
WhatsApp → Webhook API Route → Prisma → Respuesta automática
Chatbot Widget → Server Action → OpenAI API → Respuesta
Culqi.js → Token → Server Action → Culqi REST API → Orden
```

## Decisiones de Diseño

| Decisión | Razón |
|----------|-------|
| Next.js App Router | SSR, SEO, Server Components, Server Actions — todo en uno |
| PostgreSQL | Relacional, robusto, excelente con Prisma |
| Auth.js v5 | Soporte nativo para App Router y Server Components |
| Zustand (no Redux) | API mínima, perfecto para un solo store (carrito) |
| Tailwind CSS 4 | Utility-first, diseño consistente, rápido de iterar |
| Cloudinary | CDN, transformaciones on-the-fly, optimización automática |
| Monolito (no microservicios) | Un servidor, una base de datos — ideal para el tamaño del proyecto |
