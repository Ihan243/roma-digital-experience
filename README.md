# ROMA — Digital Experience

Demostración comercial conceptual desarrollada por **AB Studio** para **ROMA — Aromas y Sabores** (San Martín de Hidalgo, Jalisco, México).

## Stack tecnológico

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript (`strict: true`)
- **Estilos e iconografía:** Tailwind CSS + CSS design tokens + Lucide React
- **Tipografía:** `@fontsource-variable/cormorant-garamond` y `@fontsource-variable/manrope` cargados localmente con `next/font/local`
- **Imágenes:** `next/image` con recursos auténticos locales optimizados en WebP/PNG
- **Pruebas:** Vitest (unitarias) y Playwright (E2E y revisión responsiva)

## Comandos locales

```bash
npm install
npm run dev        # Servidor de desarrollo local
npm run build      # Compilación de producción (webpack)
npm run start      # Servidor de producción local
npm run lint       # Verificación ESLint
npm run typecheck  # Generación de tipos Next.js + tsc --noEmit
npm run test       # Pruebas unitarias con Vitest
npm run test:e2e   # Pruebas end-to-end en escritorio y móvil con Playwright
```

## Modo demostración y variables de entorno

- La aplicación funciona de forma independiente con datos locales (`data/menu.ts`, `data/business.ts`).
- **No se requieren variables de entorno ni secretos** para ejecutar la demostración local.
- **No se realizan transacciones reales:** pedidos, reservaciones, pagos y envíos de WhatsApp están deshabilitados hasta contar con la confirmación del restaurante.
- `ROMA_PUBLIC_URL` (opcional): cuando se autorice un dominio HTTPS de producción, `app/utilidades/qr/page.tsx` generará el código QR apuntando a `/menu?source=qr`. Mientras no esté configurado, el exhibidor muestra una vista previa explícita sin simular un QR funcional.
- La demostración mantiene `noindex, nofollow` en `app/layout.tsx`, `app/robots.ts` y la cabecera `X-Robots-Tag` en `next.config.mjs`.

## Preparación para GitHub y Vercel

- `.gitignore` excluye `node_modules/`, `.next/`, `references/`, `*.zip`, `/*.pdf`, `qa-captures/`, `test-results/`, `playwright-report/` y `tmp/`.
- Antes de publicar externamente, AB Studio debe revisar la protección de despliegue en Vercel (por ejemplo, Vercel Deployment Protection) ya que `noindex` no restringe el acceso público a la URL.
