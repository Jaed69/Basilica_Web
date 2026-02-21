# 💳 Pagos — Integración Culqi

## Tecnología

- **Pasarela**: [Culqi](https://culqi.com/) — Gateway de pagos certificado en Perú
- **SDK Frontend**: `culqi-js` (carga vía `<script>`)
- **API Backend**: REST API v2 de Culqi
- **Moneda**: PEN (Soles peruanos)

## Métodos de Pago Soportados

| Método | Estado | Descripción |
|--------|--------|-------------|
| Tarjetas de crédito/débito | ✅ Implementado | Visa, Mastercard, Amex, Diners |
| Yape (vía Culqi) | ✅ Implementado | Pago con código QR o número |
| Transferencia bancaria | 🔜 Futuro | Confirmación manual |
| Efectivo (contraentrega) | 🔜 Futuro | Solo delivery/pickup |

## Variables de Entorno

```env
NEXT_PUBLIC_CULQI_PUBLIC_KEY=pk_test_xxxxxxxxxxxxxxx
CULQI_SECRET_KEY=sk_test_xxxxxxxxxxxxxxx
CULQI_WEBHOOK_SECRET=whk_xxxxxxxxxxxxxxx
```

> En desarrollo, usar las claves que empiezan con `pk_test_` y `sk_test_`.

## Flujo de Pago con Tarjeta

```
1. Cliente llena checkout → selecciona "Tarjeta"
2. Se carga Culqi.js en el frontend
3. Culqi Checkout captura datos de la tarjeta
4. Culqi retorna un TOKEN (nunca vemos datos de la tarjeta)
5. Enviamos el token al Server Action
6. Server Action crea un CARGO vía Culqi REST API
7. Si el cargo es exitoso → creamos la Orden (status: PAID)
8. Si falla → notificamos al usuario
9. Culqi envía webhook de confirmación → actualizamos orden
```

### Código de Referencia

```typescript
// Frontend: Configurar Culqi Checkout
Culqi.publicKey = process.env.NEXT_PUBLIC_CULQI_PUBLIC_KEY;
Culqi.settings({
  title: "Basilica Cafetería",
  currency: "PEN",
  amount: totalEnCentavos, // ej: 8500 = S/ 85.00
  order: orderNumber,
});

// Callback cuando el usuario completa el checkout
Culqi.token = function () {
  const token = Culqi.token.id;
  // Enviar token al servidor
  createCharge(token, totalEnCentavos);
};
```

```typescript
// Backend: Server Action para crear el cargo
"use server";

async function createCharge(tokenId: string, amount: number) {
  const response = await fetch("https://api.culqi.com/v2/charges", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.CULQI_SECRET_KEY}`,
    },
    body: JSON.stringify({
      amount,
      currency_code: "PEN",
      email: session.user.email,
      source_id: tokenId,
      description: `Pedido Basilica #${orderNumber}`,
      metadata: { order_id: orderId },
    }),
  });
  // Verificar respuesta...
}
```

## Flujo de Pago con Yape

```
1. Cliente selecciona "Yape" en checkout
2. Se muestra formulario para número de celular + OTP
3. Culqi procesa el pago Yape
4. Se recibe confirmación inmediata
5. Creamos la orden
```

## Webhook de Culqi

Ruta: `POST /api/webhooks/culqi`

```typescript
// src/app/api/webhooks/culqi/route.ts
export async function POST(req: Request) {
  // 1. Verificar firma del webhook
  // 2. Parsear el evento
  // 3. Actualizar estado de la orden según evento:
  //    - charge.creation.success → PAID
  //    - charge.creation.failure → FAILED
  //    - refund.creation.success → REFUNDED
}
```

## Estados de Pago

```
PENDING → PAID       (pago exitoso)
PENDING → FAILED     (pago rechazado)
PAID    → REFUNDED   (reembolso procesado)
```

## Seguridad

- **Nunca** almacenamos datos de tarjeta (PCI compliance via Culqi)
- El secret key **nunca** se expone al frontend
- Los webhooks verifican la firma de Culqi
- Los montos se validan en el servidor (no confiar en el frontend)
- Rate limiting en el endpoint de webhooks

## Testing

Culqi proporciona tarjetas de prueba:

| Tarjeta | Resultado |
|---------|-----------|
| 4111 1111 1111 1111 | Aprobada |
| 4000 0000 0000 0002 | Rechazada |
| CVV: 123 | Cualquier CVV de 3 dígitos |
| Fecha: cualquier futura | MM/YY futuro |

## Alternativas de Contacto

Si Culqi no está configurado o el usuario prefiere otro método:
- **WhatsApp**: Hacer pedido por chat
- **Transferencia**: Se generan datos de cuenta bancaria
- **Contra-entrega**: Solo en determinadas zonas de Lima

Ver [CHANNELS.md](./CHANNELS.md) para detalles de WhatsApp y chatbot.
