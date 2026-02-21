# 📝 Changelog

Todos los cambios notables del proyecto se documentan aquí.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto sigue [Semantic Versioning](https://semver.org/lang/es/).

---

## [0.1.0] — 2025-06-XX

### Añadido (Added)

#### Infraestructura
- Proyecto Next.js 16 con App Router y TypeScript
- Docker Compose para PostgreSQL 16 local
- Variables de entorno con `.env.example` documentado
- Configuración de Next.js con standalone output y security headers
- Middleware de protección de rutas (Auth.js)

#### Base de Datos
- Schema Prisma completo con 28 modelos
- Seed con datos iniciales (admin, categorías, productos, conocimiento chatbot)
- Generadores: prisma-client + prisma-erd-generator

#### Autenticación
- Auth.js v5 con Credentials + Google OAuth
- JWT strategy con role-based access control
- Protección de rutas `/admin/*` y `/mi-cuenta/*`
- Type augmentation para Session con `role` e `id`

#### Frontend
- Design system completo (colores, tipografía, animaciones)
- Layout raíz con Navbar y Footer
- Home page con Hero, Features, Categorías, Productos Destacados, Testimonios, Newsletter
- Componentes UI: Button (variants + sizes + loading)
- Componente ProductCard con badges y acciones
- Página 404 personalizada

#### SEO
- Metadata base con Open Graph y Twitter Cards (es_PE)
- robots.ts dinámico
- sitemap.ts dinámico
- JSON-LD Bakery (schema.org) en footer

#### Estado del Cliente
- Zustand cart store con persistencia localStorage
- Tipos TypeScript para toda la app

#### Utilidades
- Zod validators para todos los formularios
- Funciones utilitarias (formatPEN, cn, slugify, etc.)
- Constantes centralizadas (navegación, colores, estados)

#### Documentación
- docs/README.md — Índice y quick start
- docs/ARCHITECTURE.md — Stack, estructura, patrones
- docs/SETUP.md — Guía de instalación paso a paso
- docs/DATABASE.md — Modelos, relaciones, comandos
- docs/AUTH.md — Autenticación y autorización
- docs/PAYMENTS.md — Integración Culqi
- docs/CHANNELS.md — WhatsApp Business + Chatbot IA
- docs/SEO.md — Estrategia y datos estructurados
- docs/DEPLOYMENT.md — Docker, VPS, Nginx, SSL
- docs/API.md — Referencia de endpoints
- docs/CONTRIBUTING.md — Guía para contribuidores
- docs/CHANGELOG.md — Este archivo

### Pendiente (Planned)

- Páginas de auth (login, registro, recuperar contraseña)
- Catálogo de productos con filtros y búsqueda
- Página de detalle de producto
- Carrito drawer y checkout
- Panel de administración completo
- Integración de pagos con Culqi
- Widget de chatbot IA
- Integración WhatsApp Business API
- Blog con SEO
- Sistema de recomendaciones
- PWA (Progressive Web App)
- Tests E2E
