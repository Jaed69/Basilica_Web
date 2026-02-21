# 📱 Canales de Comunicación

## WhatsApp Business API + Chatbot IA

Basilica ofrece dos canales de comunicación alternativos/complementarios a la tienda web:

1. **WhatsApp Business** — para pedidos, consultas y cotizaciones
2. **Chatbot IA** — asistente virtual en la web

---

## 1. WhatsApp Business Cloud API

### Configuración

```env
WHATSAPP_TOKEN=tu_token_permanente
WHATSAPP_PHONE_NUMBER_ID=tu_phone_number_id
WHATSAPP_VERIFY_TOKEN=basilica_verify_token_2026
WHATSAPP_BUSINESS_ACCOUNT_ID=tu_business_account_id
```

### Requisitos

1. Cuenta de [Meta Business](https://business.facebook.com/)
2. App creada en [Meta Developers](https://developers.facebook.com/)
3. WhatsApp Business API habilitada
4. Número de teléfono verificado
5. Webhook configurado en: `POST /api/webhooks/whatsapp`

### Flujo de Mensajes

```
Cliente envía mensaje por WhatsApp
  ↓
Meta envía webhook → POST /api/webhooks/whatsapp
  ↓
Parsear mensaje (texto, imagen, ubicación, etc.)
  ↓
  ├── Comando conocido → Respuesta automática
  │   ├── "menú" → Enviar catálogo
  │   ├── "horarios" → Enviar horarios
  │   ├── "pedido" → Iniciar flujo de pedido
  │   └── "cotización" → Solicitar datos del evento
  │
  ├── Consulta abierta → OpenAI con contexto
  │   └── Genera respuesta + knowledge base
  │
  └── Necesita agente → Escalar a STAFF
      └── Notificar en panel admin
```

### Webhook de Verificación

```typescript
// GET /api/webhooks/whatsapp — Verificación
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    return new Response(challenge, { status: 200 });
  }
  return new Response("Forbidden", { status: 403 });
}
```

### Enviar Mensajes

```typescript
async function sendWhatsAppMessage(to: string, text: string) {
  await fetch(
    `https://graph.facebook.com/v18.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to,
        type: "text",
        text: { body: text },
      }),
    }
  );
}
```

### Templates de WhatsApp

Los mensajes proactivos (notificaciones) requieren templates aprobados por Meta:

| Template | Uso |
|----------|-----|
| `order_confirmation` | Confirmar pedido recibido |
| `order_ready` | Pedido listo para recojo/envío |
| `delivery_update` | Actualización de delivery |
| `quotation_response` | Cotización lista |

---

## 2. Chatbot IA (Web)

### Tecnología

- **Motor**: OpenAI GPT-4o-mini
- **Base de conocimiento**: Tabla `ChatbotKnowledge` en PostgreSQL
- **Widget**: Componente React flotante

### Variables de Entorno

```env
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx
OPENAI_ORG_ID=org-xxxxxxxxxxxxxxx  # opcional
```

### Arquitectura del Chatbot

```
Usuario escribe mensaje en widget
  ↓
Server Action: processMessage()
  ↓
1. Guardar mensaje en Conversation + Message
2. Buscar en ChatbotKnowledge por keywords
3. Construir prompt con:
   - System prompt (personalidad Basilica)
   - Knowledge base relevante
   - Historial de conversación (últimos 10 msgs)
   - Mensaje actual
4. Llamar OpenAI Chat Completions
5. Guardar respuesta como Message (sender: BOT)
6. Retornar al cliente
```

### System Prompt

```
Eres el asistente virtual de Basilica, una cafetería artesanal en Lima, Perú.
Tu rol es ayudar a los clientes con:
- Información sobre productos y precios
- Estado de pedidos
- Horarios y ubicación
- Cotizaciones para eventos
- Recomendaciones personalizadas

Reglas:
- Responde siempre en español
- Sé amable y profesional
- Si no sabes algo, sugiere contactar por WhatsApp
- Nunca inventes precios o información
- Usa la base de conocimiento proporcionada
```

### Knowledge Base

La tabla `ChatbotKnowledge` almacena pares pregunta-respuesta que el bot usa como referencia:

| Categoría | Ejemplo |
|-----------|---------|
| `horarios` | "Lunes a Sábado de 7am a 8pm, Domingos de 8am a 3pm" |
| `delivery` | "Hacemos delivery en Lima Metropolitana, gratis en pedidos +S/ 80" |
| `alergias` | "Todos nuestros productos indican alérgenos, podemos personalizar" |
| `pedidos` | "Puedes hacer tu pedido por la web o WhatsApp" |
| `pagos` | "Aceptamos tarjetas, Yape y transferencia bancaria" |
| `catering` | "Ofrecemos servicio para eventos, cotiza sin compromiso" |
| `personalizar` | "Podemos adaptar dulzor, ingredientes y decoración" |
| `ubicacion` | "Estamos en Av. La Molina 1234, Lima - Perú" |

### Widget del Chat

```
┌─────────────────────┐
│  🤖 Basilica Bot    │ ←─ Header con toggle
├─────────────────────┤
│                     │
│  Mensajes...        │ ←─ Historial scrollable
│                     │
├─────────────────────┤
│  [Escribe aquí...] →│ ←─ Input + send button
└─────────────────────┘
```

- Botón flotante en esquina inferior derecha
- Se abre/cierra con animación
- Muestra sugerencias rápidas (chips) al inicio
- Indicador de "escribiendo..." durante la respuesta
- Opción de "Hablar con un agente" → escala a WhatsApp

### Escalamiento a Agente Humano

Si el chatbot no puede resolver:
1. Cambia `Conversation.status` a `WAITING`
2. Muestra al usuario: "Te conecto con un agente"
3. Notifica al panel admin (badge en sidebar)
4. El agente responde desde el admin → se envía por el mismo canal

---

## Modelo de Datos

```prisma
model Conversation {
  id        String             @id @default(cuid())
  userId    String?
  channel   ChannelType        @default(WEB)
  status    ConversationStatus @default(ACTIVE)
  metadata  Json?              // datos del canal (WhatsApp phone, etc.)
  messages  Message[]
  createdAt DateTime           @default(now())
  updatedAt DateTime           @updatedAt
}

model Message {
  id             String        @id @default(cuid())
  conversationId String
  sender         MessageSender // USER, BOT, AGENT
  type           MessageType   @default(TEXT)
  content        String
  metadata       Json?
  createdAt      DateTime      @default(now())
}
```

## Métricas a Monitorear

| Métrica | Descripción |
|---------|-------------|
| Mensajes/día | Volumen de interacciones |
| Resolución automática | % resuelto sin agente |
| Tiempo de respuesta | Latencia del bot |
| Escalamientos | Conversaciones que requirieron humano |
| Satisfacción | Rating post-conversación |
| Temas frecuentes | Keywords más buscadas |
