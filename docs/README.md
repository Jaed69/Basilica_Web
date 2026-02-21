# 📚 Documentación — Basilica Web

Documentación técnica completa para el desarrollo, mantenimiento y despliegue del e-commerce de **Basilica Cafetería**.

## Índice

| Documento | Descripción |
|-----------|-------------|
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Arquitectura general, stack y estructura de carpetas |
| [SETUP.md](./SETUP.md) | Guía de instalación y configuración del entorno |
| [DATABASE.md](./DATABASE.md) | Modelos Prisma, migraciones y relaciones |
| [AUTH.md](./AUTH.md) | Sistema de autenticación y autorización |
| [PAYMENTS.md](./PAYMENTS.md) | Integración con Culqi (tarjetas, Yape) |
| [CHANNELS.md](./CHANNELS.md) | WhatsApp Business API y Chatbot IA |
| [SEO.md](./SEO.md) | Estrategia SEO, metadata y datos estructurados |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Docker, VPS, Nginx, SSL y CI/CD |
| [API.md](./API.md) | Referencia de endpoints y Server Actions |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | Guía para contribuidores |
| [CHANGELOG.md](./CHANGELOG.md) | Historial de cambios por versión |

## Quick Start

```bash
# 1. Clonar e instalar
git clone https://github.com/tu-usuario/Basilica_Web.git
cd Basilica_Web
npm install

# 2. Levantar PostgreSQL
docker compose up -d

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales

# 4. Base de datos
npx prisma generate
npx prisma db push
npm run db:seed

# 5. Desarrollo
npm run dev
```

Ver [SETUP.md](./SETUP.md) para instrucciones detalladas.

---

*Última actualización: Junio 2025*
