# 📡 Referencia de API

## Convenciones

- **Base URL**: `https://basilica.pe/api`
- **Formato**: JSON
- **Auth**: Session cookie (Auth.js) o Bearer token para webhooks
- **Errores**: `{ error: string, details?: any }`

> La mayoría de operaciones CRUD usan **Server Actions** (no API routes).
> Las API routes se reservan para webhooks e integraciones externas.

## Server Actions (principales)

### Autenticación

| Action | Archivo | Descripción |
|--------|---------|-------------|
| `login` | `src/app/(auth)/login/actions.ts` | Login con email + password |
| `register` | `src/app/(auth)/registro/actions.ts` | Registrar nuevo usuario |
| `logout` | — | `signOut()` de Auth.js |

### Productos

| Action | Archivo | Descripción |
|--------|---------|-------------|
| `getProducts` | `src/services/product.service.ts` | Listar productos con filtros |
| `getProductBySlug` | `src/services/product.service.ts` | Detalle de producto |
| `createProduct` | `src/app/admin/productos/actions.ts` | Crear producto (ADMIN) |
| `updateProduct` | `src/app/admin/productos/actions.ts` | Actualizar producto (ADMIN) |
| `deleteProduct` | `src/app/admin/productos/actions.ts` | Desactivar producto (ADMIN) |

### Pedidos

| Action | Archivo | Descripción |
|--------|---------|-------------|
| `createOrder` | `src/app/(shop)/checkout/actions.ts` | Crear pedido + pago |
| `getMyOrders` | `src/services/order.service.ts` | Pedidos del usuario actual |
| `updateOrderStatus` | `src/app/admin/pedidos/actions.ts` | Cambiar estado (ADMIN) |

### Cotizaciones

| Action | Archivo | Descripción |
|--------|---------|-------------|
| `submitQuotation` | `src/app/(shop)/cotizacion/actions.ts` | Enviar solicitud |
| `respondQuotation` | `src/app/admin/cotizaciones/actions.ts` | Responder (ADMIN) |

### Chat

| Action | Archivo | Descripción |
|--------|---------|-------------|
| `sendMessage` | `src/services/chat.service.ts` | Enviar mensaje al chatbot |

## API Routes (Route Handlers)

### Webhooks

#### `POST /api/webhooks/culqi`

Recibe notificaciones de pagos de Culqi.

```
Headers:
  Content-Type: application/json
  X-Culqi-Signature: sha256=...

Body:
  {
    "type": "charge.creation.success",
    "data": { ... }
  }

Response: 200 OK
```

#### `GET /api/webhooks/whatsapp`

Verificación del webhook de WhatsApp.

```
Query params:
  hub.mode=subscribe
  hub.verify_token=basilica_verify_token_2026
  hub.challenge=CHALLENGE_STRING

Response: 200 CHALLENGE_STRING
```

#### `POST /api/webhooks/whatsapp`

Recibe mensajes de WhatsApp.

```
Headers:
  Content-Type: application/json

Body:
  {
    "entry": [{
      "changes": [{
        "value": {
          "messages": [{
            "from": "51999999999",
            "type": "text",
            "text": { "body": "Hola" }
          }]
        }
      }]
    }]
  }

Response: 200 OK
```

### Upload

#### `POST /api/upload`

Subir imágenes a Cloudinary. Requiere autenticación ADMIN.

```
Headers:
  Content-Type: multipart/form-data

Body:
  file: File
  folder: string (e.g., "products", "banners")

Response:
  {
    "url": "https://res.cloudinary.com/...",
    "publicId": "basilica/products/abc123"
  }
```

### Health

#### `GET /api/health`

Health check para monitoreo.

```
Response: 200
{
  "status": "ok",
  "timestamp": "2025-06-01T00:00:00.000Z",
  "version": "1.0.0"
}
```

## Códigos de Estado

| Código | Uso |
|--------|-----|
| 200 | Éxito |
| 201 | Recurso creado |
| 400 | Datos inválidos (Zod validation error) |
| 401 | No autenticado |
| 403 | No autorizado (rol insuficiente) |
| 404 | Recurso no encontrado |
| 429 | Rate limit excedido |
| 500 | Error interno del servidor |

## Filtros de Productos

Los productos se pueden filtrar por query params:

```
GET /productos?category=tortas&minPrice=20&maxPrice=100&sort=price-asc&page=2
```

| Param | Tipo | Descripción |
|-------|------|-------------|
| `category` | string | Slug de categoría |
| `search` | string | Búsqueda por nombre/tags |
| `minPrice` | number | Precio mínimo |
| `maxPrice` | number | Precio máximo |
| `sort` | string | `price-asc`, `price-desc`, `newest`, `popular`, `rating` |
| `page` | number | Número de página (default: 1) |
| `limit` | number | Items por página (default: 12) |
| `isCustomizable` | boolean | Solo personalizables |
| `allergenFree` | string[] | Sin alérgenos específicos |
