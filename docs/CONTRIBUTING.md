# 🤝 Guía de Contribución

## Primeros Pasos

1. Haz fork del repositorio
2. Clona tu fork: `git clone https://github.com/tu-usuario/Basilica_Web.git`
3. Sigue la [guía de setup](./SETUP.md)
4. Crea una rama para tu feature: `git checkout -b feature/nombre-descriptivo`

## Convenciones de Código

### Nombres

| Elemento | Convención | Ejemplo |
|----------|-----------|---------|
| Componentes React | PascalCase | `ProductCard.tsx` |
| Archivos de utilidad | camelCase | `formatPrice.ts` |
| Archivos de ruta | kebab-case | `mis-pedidos/page.tsx` |
| Variables/funciones | camelCase | `const totalPrice = ...` |
| Constantes | UPPER_SNAKE_CASE | `const MAX_ITEMS = 10` |
| Tipos/Interfaces | PascalCase | `interface ProductCard { }` |
| Enums (Prisma) | PascalCase | `OrderStatus` |
| CSS classes | kebab-case (Tailwind) | `bg-primary text-white` |

### Archivos

- Un componente por archivo
- Colocar en la carpeta correcta (`ui/`, `shop/`, `admin/`, `layout/`)
- Server Components por defecto, `"use client"` solo si es necesario
- Exportar tipos junto al componente cuando son específicos

### TypeScript

- Estricto: `strict: true` en tsconfig
- Preferir `interface` sobre `type` para objetos
- Usar `unknown` en vez de `any`
- Tipar todos los parámetros y retornos de funciones

### Commits

Seguir [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: agregar filtro de alérgenos en catálogo
fix: corregir cálculo de descuento en carrito
docs: actualizar guía de deployment
style: formatear componentes de admin
refactor: extraer lógica de pago a service
test: agregar tests para validadores Zod
chore: actualizar dependencias
```

### Branches

```
main        ← producción (protegida)
develop     ← integración
feature/*   ← nuevas funcionalidades
fix/*       ← corrección de bugs
docs/*      ← documentación
```

## Pull Requests

1. Asegúrate de que el linting pase: `npm run lint`
2. Asegúrate de que el build funcione: `npm run build`
3. Describe claramente los cambios
4. Incluye capturas de pantalla si hay cambios visuales
5. Referencia issues relacionados: `Closes #123`

### Template de PR

```markdown
## Descripción
Breve descripción de los cambios.

## Tipo de cambio
- [ ] Bug fix
- [ ] Nueva funcionalidad
- [ ] Cambio de breaking
- [ ] Documentación
- [ ] Refactoring

## Checklist
- [ ] Mi código sigue las convenciones del proyecto
- [ ] He hecho self-review de mi código
- [ ] He comentado mi código donde es necesario
- [ ] He actualizado la documentación correspondiente
- [ ] Mis cambios no generan nuevos warnings
- [ ] He verificado que el build pasa
```

## Estructura de un Componente

```typescript
/**
 * NombreDelComponente — Descripción breve
 * @module components/carpeta/NombreDelComponente
 */
"use client"; // solo si es necesario

import { useState } from "react";
import { cn } from "@/lib/utils";

// ── Types ──
interface NombreDelComponenteProps {
  title: string;
  variant?: "default" | "compact";
  className?: string;
}

// ── Component ──
export function NombreDelComponente({
  title,
  variant = "default",
  className,
}: NombreDelComponenteProps) {
  // hooks
  // handlers
  // render
  return (
    <div className={cn("base-classes", className)}>
      {title}
    </div>
  );
}
```

## Reportar Bugs

Abre un issue con:
1. Descripción del problema
2. Pasos para reproducir
3. Comportamiento esperado vs actual
4. Capturas de pantalla
5. Información del entorno (browser, OS)
