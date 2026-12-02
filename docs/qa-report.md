# Reporte de Aseguramiento de Calidad (QA) — ROMA Digital Experience

## Resumen de verificaciones ejecutadas

| Verificación | Alcance | Resultado observado |
| --- | --- | --- |
| `npm run lint` | ESLint (`eslint-config-next/core-web-vitals` + `typescript`) | 0 errores, 0 advertencias |
| `npm run typecheck` | `next typegen && tsc --noEmit` en modo estricto | 0 errores |
| `npm run test` | Vitest (`tests/unit/cart.test.ts`) | 11 / 11 pruebas aprobadas |
| `npm run build` | `next build --webpack` | Compilación exitosa; 125 páginas prerenderizadas (`○ Static` / `● SSG`) |
| `npm run test:e2e` | Playwright (`tests/e2e/restaurant.spec.ts`, desktop y móvil) | 10 / 10 pruebas aprobadas |
| `node tests/visual-review.mjs` | 29 vistas × 9 anchos (`1920, 1440, 1280, 1024, 768, 430, 390, 375, 320 px`) | 261 / 261 comprobaciones, 0 incidencias (sin errores de consola, sin imágenes rotas, sin desbordamiento horizontal, `h1` presente) |
| Auditoría `axe-core` | 12 rutas clave (`/`, `/menu`, `/menu/pizzas`, `/producto/pizzas-griega`, `/producto/pizzas-francia`, `/producto/calzone-armado-a-tu-eleccion`, `/pedido`, `/reservar`, `/galeria`, `/experiencia`, `/ubicaciones`, `/utilidades/qr`) en `1440 px` y `390 px` | 0 violaciones detectadas en las 24 ejecuciones |
| Auditoría de dependencias | `references/npm-audit.json` (544 dependencias) | 0 vulnerabilidades |

## Mediciones de rendimiento observadas

- **Muestra actual en Chromium local (390×844 px, loopback sin estrangulamiento de red):** `CLS: 0`, `FCP: 52 ms`, `LCP: 52 ms` tras eliminar `max-width: 13ch` dependiente del glifo en `.hero h1` y fijar `min-height: 290px` en `.hero-text` móvil.
- **Referencia previa de Lighthouse móvil simulado (4G lento / 4× CPU, antes del ajuste de CLS y conversión estática de `/menu` y `/producto/[slug]`):** Rendimiento `82`, Accesibilidad `96`, Buenas prácticas `100`, SEO `66` (esperado por `noindex, nofollow` en modo demostración), `CLS 0.152`, `LCP 3.5 s`. El paquete `lighthouse` no está instalado en el entorno actual para repetir la corrida simulada completa; las mediciones reales de campo deberán validarse tras desplegar en Vercel.

## Hallazgos corregidos durante QA

1. **Contraste en `/experiencia`:** La regla `.story-copy p:not(.kicker)` aplicaba `--muted` sobre la sección oscura `.ink`; se corrigió con `.ink .story-copy p:not(.kicker) { color: #d0d0c7; }`, logrando 0 violaciones en `axe-core`.
2. **Alineación en pie de página:** En la columna «Visítanos», el teléfono y el enlace a Google Maps compartían línea sin separación; se apilaron en `.footer-links-stack` manteniendo `min-height: 44px` por enlace.
3. **Descriptivo de marca en cabecera y CLS móvil:** Se estabilizó `.logo` en una sola línea y se eliminó `max-width: 13ch` del `h1` hero en móvil para suprimir el desplazamiento de `<figure>` durante la carga de `Cormorant Garamond`.
4. **Rutas estáticas:** `/menu` y las 99 rutas de `/producto/[slug]` pasaron de renderizado dinámico (`ƒ`) a prerenderizado estático (`○` / `● SSG`).

5. **Refinamiento comercial UX (paso final):**
   - **Menú digital con identidad visual:** Se añadieron encabezados fotográficos referenciales por categoría (Pizzas, Burgers, Alitas y boneless, Calzone y Ensaladas) usando activos locales optimizados de ROMA (`Fotografía referencial de la categoría`).
   - **Barra fija de categorías:** Se ocultó la barra de desplazamiento gris nativa en `.cat-nav` y se agregaron controles discretos de desplazamiento (`ChevronLeft`/`ChevronRight`) accesibles con mouse, teclado y tacto, más `scroll-margin-top` en `.menu-group` para evitar encabezados tapados.
   - **Descubribilidad de productos:** Cada platillo en `.menu-row` integra un indicador editorial «Ver detalles» con `ArrowUpRight` y estados claros de hover y `:focus-visible`.
   - **Detalle de producto y móvil:** Se redujo el medallón `capitan.webp` a un sello editorial complementario de `48×48 px`, se evitó repetir ingredientes cuando la descripción los espeja, se agrupó la cuadrícula de tamaños (`.variants-grid`) y se implementó una barra inferior fija en móvil (`max-width: 760px`) con subtotal de referencia, nota de extras por confirmar, botón «Agregar a mi pedido» y respeto a `env(safe-area-inset-bottom)` más margen inferior en pie de página para no cubrir contenido.
   - **Refinamiento global:** Se amplió moderadamente `.wrap` a `1520 px` máximo en escritorio y se mejoró la legibilidad del logotipo y enlaces del encabezado manteniendo ROMA Ink, Warm Paper, Antique Brass, Cormorant Garamond y Manrope.

## Revisión visual contra Stitch

- **Portada (`1440 px` y `390 px`):** Conserva las 11 secciones (hero cinematográfico, franja editorial con patrón de mosaico, índice asimétrico de 12 categorías con `pizza-jardin.webp`, selección de carta en 4 columnas con `Más del menú`, cocina B&N, patio principal `patio-principal.webp`, galería previa, empaque para llevar, bloque de ubicación en 2 columnas, CTA final y pie de página).
- **Menú y personalización:** Barra fija de categorías, búsqueda sin acentos (`clasica`, `camaron`), regla de `Mini` oculta como botón cuando la celda en el PDF está en blanco, selector visual de 15 salsas con indicador numérico y gráfico de picor en alitas/boneless, y constructor de calzone con límite máximo estricto de 4 ingredientes.
- **Experiencia, Galería, Ubicaciones, Reserva y QR:** Composición editorial fiel a Stitch; la demostración mantiene deshabilitados cobros, envíos reales de pedido/reservación y códigos QR scannable mientras no exista dominio autorizado.
