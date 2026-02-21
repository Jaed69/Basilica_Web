# 🗄 Base de Datos

## Tecnología

- **Motor**: PostgreSQL 16
- **ORM**: Prisma 6.x
- **Schema**: `prisma/schema.prisma`
- **Seed**: `prisma/seed.ts`

## Diagrama Entidad-Relación

> Genera el diagrama ERD ejecutando:
> ```bash
> npx prisma generate
> ```
> Se creará automáticamente en `docs/erd.svg` (requiere mermaid-cli).

## Modelos Principales

### Usuarios y Autenticación

| Modelo | Descripción |
|--------|-------------|
| `User` | Usuario registrado (nombre, email, phone, role, image) |
| `Account` | Cuentas OAuth vinculadas (Google, etc.) |
| `Session` | Sesiones activas |
| `VerificationToken` | Tokens de verificación email |
| `Address` | Direcciones de envío del usuario |
| `CustomerProfile` | Perfil extendido (preferencias, notas, cumpleaños) |
| `Allergy` | Catálogo de alérgenos (gluten, lactosa, etc.) |
| `CustomerAllergy` | Relación usuario ↔ alergia (severidad) |
| `ProductInteraction` | Historial: vistas, compras, favoritos, búsquedas |

### Catálogo

| Modelo | Descripción |
|--------|-------------|
| `Category` | Categorías con jerarquía (parent/children), SEO, orden |
| `Product` | Producto con precios, stock, flags, SEO, tags |
| `ProductImage` | Imágenes del producto (Cloudinary, con alt text) |
| `ProductVariant` | Variantes: tamaño, porciones, precio diferenciado |
| `ProductAllergen` | Alérgenos presentes en cada producto |

### Ventas

| Modelo | Descripción |
|--------|-------------|
| `CartItem` | Carrito persistente (server-side) |
| `Order` | Pedido con estado, totales, dirección, delivery/pickup |
| `OrderItem` | Items del pedido (snapshot de precio, personalización) |
| `Review` | Reseñas de productos (rating 1-5, verificadas) |
| `Favorite` | Productos favoritos del usuario |
| `Coupon` | Cupones de descuento (%, monto fijo, uso limitado) |

### Cotizaciones

| Modelo | Descripción |
|--------|-------------|
| `QuotationRequest` | Solicitud de cotización (evento, fecha, presupuesto) |
| `QuotationItem` | Items solicitados con especificaciones |
| `QuotationResponse` | Respuesta con precio, PDF adjunto |

### Comunicación

| Modelo | Descripción |
|--------|-------------|
| `Conversation` | Hilo de chat (web o WhatsApp) |
| `Message` | Mensajes individuales (user/bot/agent) |
| `ChatbotKnowledge` | Base de conocimiento para respuestas IA |

### Configuración

| Modelo | Descripción |
|--------|-------------|
| `StoreConfig` | Singleton: nombre, address, horarios, redes sociales, delivery |
| `Banner` | Banners promocionales (hero, sidebar, popup) |
| `BlogPost` | Blog con SEO para content marketing |

## Relaciones Clave

```
User 1──N Address
User 1──1 CustomerProfile
User 1──N CustomerAllergy ──N Allergy
User 1──N Order 1──N OrderItem
User 1──N CartItem
User 1──N Review
User 1──N Favorite
User 1──N QuotationRequest
User 1──N Conversation 1──N Message
User 1──N ProductInteraction

Category 1──N Product
Category 1──N Category (auto-referencia: subcategorías)
Product 1──N ProductImage
Product 1──N ProductVariant
Product 1──N ProductAllergen ──N Allergy
Product 1──N OrderItem
Product 1──N CartItem
Product 1──N Review
```

## Enums

| Enum | Valores |
|------|---------|
| `UserRole` | CUSTOMER, ADMIN, STAFF |
| `OrderStatus` | PENDING → CONFIRMED → PREPARING → READY → DELIVERING → DELIVERED / CANCELLED |
| `PaymentStatus` | PENDING → PAID / FAILED / REFUNDED |
| `PaymentMethod` | CULQI_CARD, CULQI_YAPE, TRANSFER, CASH, FREE |
| `DeliveryType` | DELIVERY, PICKUP, DINE_IN |
| `QuotationStatus` | PENDING → REVIEWING → QUOTED → ACCEPTED / REJECTED / EXPIRED |
| `ConversationStatus` | ACTIVE, WAITING, RESOLVED, CLOSED |
| `MessageSender` | USER, BOT, AGENT |
| `ChannelType` | WEB, WHATSAPP, INSTAGRAM |
| `SweetnessLevel` | NONE, LOW, MEDIUM, HIGH, EXTRA |

## Comandos de Base de Datos

```bash
# Generar Prisma Client
npm run db:generate

# Aplicar schema a la DB (desarrollo)
npm run db:push

# Crear migración con nombre
npm run db:migrate

# Ejecutar seed
npm run db:seed

# Abrir Prisma Studio
npm run db:studio
```

## Migraciones

### Crear una migración

```bash
npx prisma migrate dev --name nombre_descriptivo
```

### Aplicar migraciones en producción

```bash
npx prisma migrate deploy
```

### Resetear la base de datos (⚠️ destructivo)

```bash
npx prisma migrate reset
```

## Convenciones

- Los campos `id` usan `@default(cuid())`
- Todas las tablas tienen `createdAt` y `updatedAt`
- Soft delete: campo `isActive: Boolean @default(true)` (no se eliminan registros)
- Índices en campos de búsqueda frecuente (`slug`, `email`, `status`)
- Los precios se almacenan como `Float` (en soles PEN)
- Las imágenes almacenan la URL completa de Cloudinary
