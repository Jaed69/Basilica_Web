# 🚀 Despliegue en Producción

## Arquitectura de Producción

```
Internet
  ↓ HTTPS (443)
┌──────────────────────────┐
│       NGINX              │ ←── SSL (Let's Encrypt)
│   (Reverse Proxy)        │     Compresión gzip/brotli
└──────────┬───────────────┘     Rate limiting
           │ :3000
┌──────────▼───────────────┐
│   NEXT.JS (standalone)   │ ←── Docker container
│   Node.js runtime        │
└──────────┬───────────────┘
           │ :5432
┌──────────▼───────────────┐
│     POSTGRESQL 16        │ ←── Docker container
│   (alpine, persistent)   │     Volume montado
└──────────────────────────┘
```

## Requisitos del VPS

| Recurso | Mínimo | Recomendado |
|---------|--------|-------------|
| CPU | 1 vCPU | 2 vCPU |
| RAM | 1 GB | 2 GB |
| Disco | 20 GB SSD | 40 GB SSD |
| OS | Ubuntu 22.04 LTS | Ubuntu 24.04 LTS |
| Docker | 24.x | latest |
| Docker Compose | 2.x | latest |

## Archivos de Configuración

### Dockerfile (Multi-stage build)

```dockerfile
# Ver: ./Dockerfile en la raíz del proyecto
```

El build multi-stage:
1. **deps**: Instala solo dependencias
2. **builder**: Copia código y hace `npm run build`
3. **runner**: Imagen mínima con solo el output standalone

### docker-compose.prod.yml

```yaml
# Ver: ./docker-compose.prod.yml en la raíz del proyecto
```

### nginx.conf

```nginx
# Ver: ./nginx.conf en la raíz del proyecto
```

## Pasos de Despliegue

### 1. Preparar el VPS

```bash
# Conectar por SSH
ssh root@tu-servidor

# Actualizar sistema
apt update && apt upgrade -y

# Instalar Docker
curl -fsSL https://get.docker.com | sh

# Instalar Docker Compose
apt install docker-compose-plugin

# Crear usuario para la app
adduser basilica
usermod -aG docker basilica
su - basilica
```

### 2. Clonar y Configurar

```bash
git clone https://github.com/tu-usuario/Basilica_Web.git
cd Basilica_Web

# Crear .env de producción
cp .env.example .env
nano .env
```

### 3. Configurar Variables de Producción

```env
NODE_ENV=production
DATABASE_URL=postgresql://basilica:PASSWORD_SEGURO@db:5432/basilica_db
AUTH_SECRET=genera_con_openssl_rand_base64_32
AUTH_URL=https://basilica.pe
NEXT_PUBLIC_BASE_URL=https://basilica.pe

# API keys de producción
NEXT_PUBLIC_CULQI_PUBLIC_KEY=pk_live_xxx
CULQI_SECRET_KEY=sk_live_xxx
OPENAI_API_KEY=sk-xxx
# ... etc
```

### 4. Build y Deploy

```bash
# Build y levantar
docker compose -f docker-compose.prod.yml up -d --build

# Verificar que los contenedores estén corriendo
docker compose -f docker-compose.prod.yml ps

# Ver logs
docker compose -f docker-compose.prod.yml logs -f app

# Ejecutar migraciones
docker compose -f docker-compose.prod.yml exec app npx prisma migrate deploy

# Seed inicial (solo la primera vez)
docker compose -f docker-compose.prod.yml exec app npx prisma db seed
```

### 5. Configurar SSL con Let's Encrypt

```bash
# Instalar Certbot
apt install certbot python3-certbot-nginx

# Obtener certificado
certbot --nginx -d basilica.pe -d www.basilica.pe

# Auto-renovación
certbot renew --dry-run
```

## Actualizar la Aplicación

```bash
cd ~/Basilica_Web
git pull origin main

# Rebuild y deploy
docker compose -f docker-compose.prod.yml up -d --build

# Migraciones si hay cambios en el schema
docker compose -f docker-compose.prod.yml exec app npx prisma migrate deploy
```

## Backups

### Base de Datos

```bash
# Backup manual
docker compose -f docker-compose.prod.yml exec db \
  pg_dump -U basilica basilica_db > backup_$(date +%Y%m%d).sql

# Restaurar
cat backup_YYYYMMDD.sql | docker compose -f docker-compose.prod.yml exec -T db \
  psql -U basilica basilica_db
```

### Backup Automático (cron)

```bash
# Editar crontab
crontab -e

# Agregar: backup diario a las 3 AM
0 3 * * * cd /home/basilica/Basilica_Web && docker compose -f docker-compose.prod.yml exec -T db pg_dump -U basilica basilica_db | gzip > /home/basilica/backups/db_$(date +\%Y\%m\%d).sql.gz
```

## Monitoreo

### Health Check

```bash
# Verificar que la app responde
curl -f http://localhost:3000/api/health || echo "App down!"
```

### Logs

```bash
# Logs de la app
docker compose -f docker-compose.prod.yml logs -f app

# Logs de nginx
docker compose -f docker-compose.prod.yml logs -f nginx

# Logs de la DB
docker compose -f docker-compose.prod.yml logs -f db
```

### Recursos del sistema

```bash
# CPU y memoria de containers
docker stats

# Espacio en disco
df -h
```

## Troubleshooting

| Problema | Solución |
|----------|----------|
| 502 Bad Gateway | Verificar que el container `app` está corriendo |
| DB connection refused | Verificar que `db` está healthy, revisar DATABASE_URL |
| Out of memory | Aumentar swap: `fallocate -l 2G /swapfile` |
| SSL no renueva | Verificar puertos 80/443 abiertos, crontab activo |
| Build falla | Verificar `.env`, correr `docker compose build --no-cache` |
