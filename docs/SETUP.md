# 🔧 Guía de Instalación y Configuración

## Requisitos Previos

| Software | Versión mínima | Verificar |
|----------|---------------|-----------|
| Node.js | 20.x LTS | `node --version` |
| npm | 10.x | `npm --version` |
| Docker | 24.x | `docker --version` |
| Docker Compose | 2.x | `docker compose version` |
| Git | 2.x | `git --version` |

## 1. Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/Basilica_Web.git
cd Basilica_Web
```

## 2. Instalar Dependencias

```bash
npm install
```

Esto también ejecuta `postinstall` que corre `prisma generate`.

## 3. Base de Datos (PostgreSQL)

### Opción A: Docker (recomendado)

```bash
docker compose up -d
```

Esto levanta PostgreSQL 16 en el puerto `5432` con:
- **Usuario**: `basilica`
- **Password**: `basilica_dev_2026`
- **Base de datos**: `basilica_db`

### Opción B: PostgreSQL local

Instala PostgreSQL 16, crea la base de datos manualmente:

```sql
CREATE USER basilica WITH PASSWORD 'tu_password';
CREATE DATABASE basilica_db OWNER basilica;
```

## 4. Variables de Entorno

```bash
cp .env.example .env
```

Edita `.env` con tus valores. Las variables **mínimas** para desarrollo:

```env
DATABASE_URL="postgresql://basilica:basilica_dev_2026@localhost:5432/basilica_db"
AUTH_SECRET="genera-con-openssl-rand-base64-32"
AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_BASE_URL="http://localhost:3000"
```

### Generar AUTH_SECRET

```bash
openssl rand -base64 32
```

### Variables opcionales para desarrollo

| Variable | Para qué | Cómo obtener |
|----------|----------|-------------|
| `AUTH_GOOGLE_ID/SECRET` | Login con Google | [Google Cloud Console](https://console.cloud.google.com/) |
| `CLOUDINARY_*` | Subir imágenes | [cloudinary.com](https://cloudinary.com/) |
| `CULQI_*` | Pagos | [culqi.com](https://culqi.com/) (modo test) |
| `OPENAI_API_KEY` | Chatbot IA | [platform.openai.com](https://platform.openai.com/) |
| `WHATSAPP_*` | WhatsApp bot | [Meta Business](https://business.facebook.com/) |

## 5. Migrar y Sembrar Base de Datos

```bash
# Generar Prisma Client
npm run db:generate

# Crear tablas
npm run db:push
# O usar migraciones (recomendado para producción):
npm run db:migrate

# Cargar datos iniciales
npm run db:seed
```

## 6. Iniciar Servidor de Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

### Credenciales de prueba (después del seed)

| Rol | Email | Password |
|-----|-------|----------|
| Admin | admin@basilica.pe | Admin2026! |

## 7. Herramientas Útiles

```bash
# Prisma Studio — explorador visual de la DB
npm run db:studio

# Linting
npm run lint

# Build de producción
npm run build

# Iniciar en modo producción
npm start
```

## Puertos Utilizados

| Servicio | Puerto | Descripción |
|----------|--------|-------------|
| Next.js Dev | 3000 | App principal |
| PostgreSQL | 5432 | Base de datos |
| Prisma Studio | 5555 | GUI de la DB |

## Solución de Problemas

### Error: `P1001: Can't reach database server`
- Verifica que Docker esté corriendo: `docker ps`
- Verifica el puerto: `docker compose logs db`
- Reinicia: `docker compose down && docker compose up -d`

### Error: `EACCES: permission denied`
- En Linux/Mac: `sudo chown -R $(whoami) node_modules`

### Error: `prisma generate` falla
- Elimina `node_modules/.prisma` y regenera: `npx prisma generate`

### Error: `AUTH_SECRET` missing
- Genera uno: `openssl rand -base64 32`
- Agrégalo a `.env`
