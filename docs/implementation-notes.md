# Notas de implementación y arquitectura

## Arquitectura modular

El proyecto sigue Next.js App Router con separación clara entre rutas (`app/`), componentes reutilizables (`components/`), datos centralizados (`data/`) y lógica pura verificable (`lib/`):

- **`app/`**: Rutas compartidas y responsivas para escritorio y móvil:
  - `/` (`app/page.tsx`): Portada editorial con las 11 secciones aprobadas en Stitch.
  - `/menu` y `/menu/[categoria]`: Carta digital con búsqueda sin acentos y navegación fija por categorías; `/menu?source=qr` activa el modo directo de mesa.
  - `/producto/[slug]`: Detalle y personalización de los 99 platillos y bebidas sin alcohol (pre-renderizado estático mediante `generateStaticParams`), incluyendo reglas de tamaño Mini en pizzas, selector de 15 salsas con escala de picor en alitas/boneless y constructor de calzone con límite máximo de 4 ingredientes.
  - `/experiencia`, `/galeria`, `/ubicaciones`: Narrativa de marca desde 2012, archivo fotográfico con visor accesible (`Esc`, flechas, contador y restauración de foco) y datos de ubicación en San Martín de Hidalgo.
  - `/pedido`, `/pedido/solicitud`, `/pedido/preview`: Bolsa persistente y generación local de mensaje estructurado sin envío real.
  - `/reservar`, `/reservar/preview`: Consulta simulada de mesa con validación de fecha/comensales y vista previa local sin envío real.
  - `/utilidades/qr`: Exhibidor de mesa separado de la navegación principal de clientes.
  - `not-found.tsx`, `error.tsx`, `loading.tsx`, `robots.ts`: Estados globales y bloqueo de indexación para demostración.

- **`components/`**:
  - `shell.tsx`: Encabezado fijo, logotipo ROMA, navegación de escritorio, cajón móvil y pie de página.
  - `commerce.tsx`: `MenuList`, `ProductDetail`, `Builder`, `Quantity`, `Cart` y `SpiceIndicator`.
  - `store.tsx`: Proveedor de estado reactivo con `useSyncExternalStore` sobre `localStorage`.
  - `dialog.tsx`: Diálogo modal accesible sobre `<dialog>` nativo (`showModal()`, bloqueo de scroll, cierre con `Esc` y restauración de foco).
  - `gallery.tsx`, `requests.tsx`, `editorial.tsx`: Galería filtrable con visor, formularios simulados y componentes fotográficos reutilizables.

- **`data/` y `lib/`**:
  - `data/menu.ts`: Catálogo tipado con 12 categorías, 99 productos en centavos enteros, 24 extras de pizza, 12 ingredientes de calzone y 15 salsas con picor de 0 a 3.
  - `data/business.ts`: Fuente única de datos de contacto, dirección, horarios de referencia, redes y banderas `demo`.
  - `lib/cart.ts` y `lib/reservation.ts`: Funciones puras de validación, normalización de búsqueda, cálculo monetario, serialización segura (`roma.pedido.v1`) y generación de mensajes.

> **Nota sobre la estructura:** Se consolidaron helpers y vistas relacionadas en módulos cohesivos (`lib/cart.ts`, `lib/reservation.ts`, `components/commerce.tsx`, `components/requests.tsx`) en lugar de fragmentar archivos de una sola función, manteniendo tipado estricto y pruebas unitarias directas.

## Decisiones de rendimiento y movimiento

- **Tipografía local:** `@fontsource-variable/manrope` y `@fontsource-variable/cormorant-garamond` se cargan con `next/font/local` evitando peticiones externas a Google Fonts.
- **Animaciones:** Se utilizan transiciones CSS sobrias (`150ms–450ms`) con soporte completo para `prefers-reduced-motion: reduce`, evitando librerías adicionales de animación en el bundle cliente.
- **Imágenes:** Todos los recursos publicados en `public/` son WebP/PNG locales provenientes de `roma-assets.zip` y la portada del PDF, servidos mediante `next/image` con dimensiones explícitas o `sizes` responsivos.

## Seguridad y privacidad

- **Cabeceras en `next.config.mjs`:** `Content-Security-Policy` restrictiva (`default-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`, `form-action 'none'`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` restrictiva, `X-Robots-Tag: noindex, nofollow` y `poweredByHeader: false`.
- **Persistencia segura:** `localStorage` únicamente almacena identificadores y variantes validadas contra `data/menu.ts`. Las notas libres (`note`) y datos ficticios de contacto no se persisten entre sesiones.
- **Auditoría de dependencias:** `references/npm-audit.json` registró 0 vulnerabilidades en las 544 dependencias analizadas.
- **Control de acceso en Vercel:** `noindex, nofollow` y `robots.txt` (`Disallow: /`) evitan la indexación en buscadores, pero no proveen control de acceso; para compartir la demostración en privado se recomienda activar protección por contraseña o autenticación de Vercel Deployment Protection.
