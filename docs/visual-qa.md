# Revisión visual local

## Cobertura

Chromium con Playwright recorrió 29 vistas en la compilación de producción final a 1920, 1440, 1280, 1024, 768, 430, 390, 375 y 320 px. Las 261 combinaciones incluyeron las 12 categorías, portada, menú, burger, pizza, calzone, alitas, bolsa con una pizza, solicitud, vista previa, experiencia, galería, ubicación, reservación, vista previa de reservación, entrada QR, exhibidor QR y error 404.

La revisión comprobó el estado HTTP, encabezado principal, errores de consola, excepciones, imágenes cargadas inválidas y anchura del documento en cada combinación. Resultado final: cero incidencias en las 261 combinaciones.

## Evidencia local

Las capturas regeneradas se encuentran en `qa-captures/`, excluidas de Git. Para reproducir, inicia el servidor de producción, configura `ROMA_QA_URL` con su origen local si es distinto de `http://127.0.0.1:3000` y ejecuta `node tests/visual-review.mjs`.

| Vista | Escritorio | Móvil |
|---|---|---|
| Portada | [1440 px](../qa-captures/inicio-1440.png) | [390 px](../qa-captures/inicio-390.png) |
| Menú | [1440 px](../qa-captures/menu-1440.png) | [390 px](../qa-captures/menu-390.png) |
| Producto | [1440 px](../qa-captures/detalle-1440.png) | [390 px](../qa-captures/detalle-390.png) |
| Pizza | [1440 px](../qa-captures/pizza-1440.png) | [390 px](../qa-captures/pizza-390.png) |
| Calzone | [1440 px](../qa-captures/calzone-1440.png) | [390 px](../qa-captures/calzone-390.png) |
| Bolsa | [1440 px](../qa-captures/carrito-1440.png) | [390 px](../qa-captures/carrito-390.png) |
| Solicitud | [1440 px](../qa-captures/solicitud-1440.png) | [390 px](../qa-captures/solicitud-390.png) |
| Vista previa del pedido | [1440 px](../qa-captures/vista-pedido-1440.png) | [390 px](../qa-captures/vista-pedido-390.png) |
| Experiencia | [1440 px](../qa-captures/experiencia-1440.png) | [390 px](../qa-captures/experiencia-390.png) |
| Galería | [1440 px](../qa-captures/galeria-1440.png) | [390 px](../qa-captures/galeria-390.png) |
| Ubicación | [1440 px](../qa-captures/ubicacion-1440.png) | [390 px](../qa-captures/ubicacion-390.png) |
| Reservación | [1440 px](../qa-captures/reserva-1440.png) | [390 px](../qa-captures/reserva-390.png) |
| Vista previa de reservación | [1440 px](../qa-captures/vista-reserva-1440.png) | [390 px](../qa-captures/vista-reserva-390.png) |
| Menú QR | [1440 px](../qa-captures/menu-qr-1440.png) | [390 px](../qa-captures/menu-qr-390.png) |
| Exhibidor QR | [1440 px](../qa-captures/exhibidor-qr-1440.png) | [390 px](../qa-captures/exhibidor-qr-390.png) |

## Accesibilidad y métricas

- **`axe-core` (post-refinamiento final):** 0 violaciones en las 12 rutas revisadas a `1440 px` y `390 px` (24 ejecuciones en total), validando además los encabezados fotográficos de categoría, la barra fija horizontal sin scrollbar nativa y la barra inferior fija de personalización en móvil. Constituye una muestra automatizada y no sustituye una auditoría completa con lectores de pantalla.
- **Web Vitals locales en Chromium (390×844 px, loopback):** `CLS 0`, `FCP 52 ms`, `LCP 52 ms` en navegación sin estrangulamiento. Ver [qa-report.md](./qa-report.md) para el detalle frente a la medición previa de Lighthouse.
