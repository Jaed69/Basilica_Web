# 🔐 Autenticación y Autorización

## Tecnología

- **Librería**: Auth.js v5 (NextAuth beta)
- **Adaptador**: `@auth/prisma-adapter`
- **Estrategia**: JWT (stateless sessions)
- **Archivo**: `src/lib/auth.ts`

## Proveedores Configurados

### 1. Credentials (Email + Password)

```
POST /api/auth/callback/credentials
Body: { email, password }
```

- Password hasheado con `bcryptjs` (12 salt rounds)
- Validación con Zod (`loginSchema`)
- Busca usuario por email → compara hash → retorna user

### 2. Google OAuth

```
GET /api/auth/signin/google
```

- Requiere: `AUTH_GOOGLE_ID` y `AUTH_GOOGLE_SECRET`
- Callback URL: `{AUTH_URL}/api/auth/callback/google`
- Configurar en [Google Cloud Console](https://console.cloud.google.com/apis/credentials)

## Roles de Usuario

| Rol | Acceso |
|-----|--------|
| `CUSTOMER` | Tienda, carrito, pedidos, perfil, favoritos |
| `STAFF` | Todo lo de CUSTOMER + panel admin (lectura) |
| `ADMIN` | Acceso completo al panel de administración |

## Rutas Protegidas

Definidas en `src/middleware.ts` y el callback `authorized` en `auth.ts`:

| Ruta | Acceso |
|------|--------|
| `/admin/*` | Solo `ADMIN` y `STAFF` |
| `/mi-cuenta/*` | Usuarios autenticados |
| `/mis-pedidos/*` | Usuarios autenticados |
| `/mis-favoritos/*` | Usuarios autenticados |
| `/mis-preferencias/*` | Usuarios autenticados |
| `/mis-direcciones/*` | Usuarios autenticados |
| `/checkout/*` | Usuarios autenticados |
| Todo lo demás | Público |

## Flujo de Autenticación

### Login con Credentials

```
1. Usuario envía email + password
2. Server Action valida con Zod
3. Busca usuario en PostgreSQL (Prisma)
4. Compara password con bcrypt
5. Genera JWT con { id, role, email, name }
6. Setea cookie HttpOnly con el token
7. Redirect a página previa o home
```

### Login con Google

```
1. Usuario clickea "Continuar con Google"
2. Redirect a consent screen de Google
3. Google retorna code → Auth.js intercambia por token
4. Si el email ya existe → vincula Account
5. Si es nuevo → crea User + Account
6. Genera JWT
7. Redirect a home
```

## Acceso a la Sesión

### Server Components / Server Actions

```typescript
import { auth } from "@/lib/auth";

export default async function Page() {
  const session = await auth();
  
  if (!session) {
    redirect("/login");
  }
  
  // session.user.id
  // session.user.role
  // session.user.email
}
```

### Client Components

```typescript
"use client";
import { useSession } from "next-auth/react";

export function ProfileButton() {
  const { data: session, status } = useSession();
  
  if (status === "loading") return <Skeleton />;
  if (!session) return <LoginButton />;
  
  return <span>{session.user.name}</span>;
}
```

### API Routes

```typescript
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  
  if (!session || session.user.role !== "ADMIN") {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  // ...
}
```

## Páginas de Auth

| Ruta | Propósito |
|------|-----------|
| `/login` | Formulario de login (credentials + Google) |
| `/registro` | Formulario de registro |
| `/recuperar-password` | Envío de email para resetear |
| `/reset-password/[token]` | Formulario para nueva contraseña |

## Seguridad

- Passwords hasheados con bcrypt (12 rounds)
- JWT almacenado en HttpOnly cookie (no accesible desde JS)
- CSRF protection incluido por Auth.js
- Rate limiting recomendado en producción (nginx o middleware)
- Las rutas de API verifican sesión + rol antes de procesar
- Tokens de verificación expiran (configurable)

## Callbacks Configurados

```typescript
callbacks: {
  jwt({ token, user }) {
    // Agrega role e id al JWT
    if (user) {
      token.role = user.role;
      token.id = user.id;
    }
    return token;
  },
  session({ session, token }) {
    // Expone role e id en la sesión del cliente
    session.user.role = token.role;
    session.user.id = token.id;
    return session;
  },
  authorized({ auth, request }) {
    // Protección de rutas por middleware
    // /admin → ADMIN o STAFF
    // /mi-cuenta, /checkout, etc. → autenticado
  }
}
```

## Type Augmentation

Los tipos de Auth.js se extienden en `src/types/next-auth.d.ts` para incluir `role` e `id` en las interfaces `User`, `Session` y `JWT`.
