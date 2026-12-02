# Inventario de composición y recursos visuales

## Archivos recibidos

Se conservaron los ZIP y el PDF originales. Se verificó el destino de cada entrada antes de la extracción. Ambos ZIP comparten una carpeta raíz. El archivo con extensión doble contiene las pantallas y el otro contiene las fotografías. Los directorios terminados en .png o .jpg son contenedores del archivo de imagen.

## Revisión visual

Se revisaron las 33 imágenes en una hoja de contacto. Las fotografías de alimentos se clasifican por su contenido visible. El catálogo y las descripciones del platillo provienen del menú. La correspondencia entre fotografía y nombre comercial requiere confirmación. Las bebidas fotografiadas sin ingredientes verificables se conservan como referencia.

| ID original | Contenido observado | Dimensiones originales | Recurso local preparado |
|---|---|---|---|
| 0429aa | Hamburguesa con pollo crujiente y verdura | 1600 × 1066 | `public/images/food/burger-principal.webp` |
| 079095 | Preparación de bebida en recipiente de barro | 1066 × 1600 | Referencia |
| 116f0d | Café con leche en taza rayada | 1200 × 1600 | `public/images/food/cafe.webp` |
| 129271 | Detalle de pizza con aceitunas | 1066 × 1600 | `public/images/food/pizza-aceitunas.webp` |
| 15dcc1 | Pizza con papas sobre tabla redonda | 1600 × 900 | `public/images/food/pizza-papas.webp` |
| 201294 | Mesa con botana y botella de bebida | 1280 × 1600 | Referencia |
| 23dbc7 | Pizza en mesa junto a copa y botellas | 1600 × 1066 | Referencia |
| 25d29d | Papas gajo frente a botella y plantas | 1280 × 1600 | Referencia |
| 2702a8 | Bolsa de papel original a contraluz | 1066 × 1600 | `public/images/packaging/roma-empaque.webp` |
| 2a37ac | Presentación de pizza en tabla | 1600 × 1066 | `public/images/food/pizza-presentacion.webp` |
| 350b7f | Bebida verde en vaso alto | 900 × 1600 | Referencia |
| 4f3ecd | Pizza en jardín sobre pedestal de madera | 1200 × 1600 | `public/images/food/pizza-jardin.webp` |
| 56e0f9 | Gráfica de marca con retrato y conchas | 940 × 788 | Referencia |
| 65ecab | Bebida naranja con fruta | 1280 × 1600 | Referencia |
| 6ba4b4 | Grabado de pez y marca geométrica original | 1600 × 609 | `public/brand/roma-brand-fish.webp` |
| 6d25aa | Bebida bicolor con escarchado y cítrico | 1206 × 1600 | Referencia |
| 6ee895 | Patio con mosaicos, arco de ladrillo, piedra y mobiliario | 1600 × 1200 | `public/images/restaurant/patio-principal.webp` |
| 7f684e | Manos preparando masa sobre una superficie enharinada, en blanco y negro | 1600 × 900 | `public/images/craftsmanship/preparacion-masa.webp` |
| 952ad3 | Servicio de botana en mesa, toma vertical | 900 × 1600 | Referencia |
| 9d6f2b | Bebida naranja en vaso, decorada con cítrico | 1200 × 1600 | Referencia |
| 9d83c8 | Manos estirando la masa, en blanco y negro | 1600 × 900 | `public/images/craftsmanship/elaboracion-masa.webp` |
| a2096c | Cajas de ROMA iluminadas por el sol | 1066 × 1600 | `public/images/packaging/cajas-luz.webp` |
| a41fd3 | Cajas de empaque con gráficos geométricos, en blanco y negro | 1600 × 931 | `public/images/packaging/roma-cajas.webp` |
| a75629 | Terraza con sombrillas y mesas | 1600 × 900 | `public/images/restaurant/terraza.webp` |
| b6510b | Botana en tazón sobre mesa de madera | 900 × 1600 | `public/images/food/botana.webp` |
| c2dc1e | Bebida rojiza frente a hojas | 900 × 1600 | Referencia |
| ddadf4 | Bebida espumosa en taza de vidrio sobre mesa exterior | 1431 × 1600 | Referencia |
| df95b5 | Ensalada servida con aderezo | 1600 × 1066 | `public/images/food/ensalada.webp` |
| e906d5 | Composición cenital de alimentos, papas y bebidas | 1280 × 1600 | Referencia |
| ec24f9 | Bebida roja junto a cítricos | 960 × 640 | Referencia |
| f0dd9c | Hablador de mesa y copa en exterior | 720 × 960 | Referencia |
| f87710 | Mesa oscura con botana y bebidas | 900 × 1600 | Referencia |
| fa9a53 | Hamburguesa con botella comercial de cerveza | 1600 × 1066 | Referencia |

## Identidad

La imagen de identidad se encuentra en `identidad_principal_9f7718.jpg/screen.jpeg`. Se aisló la forma clara de la marca desde esta imagen a resolución completa mediante una máscara de luminancia. `public/brand/roma-wordmark.png` conserva la geometría original con fondo transparente para navegación en superficies oscuras. `public/brand/roma-medallion.webp` conserva la composición completa del medallón. El grabado de pez conserva su composición horizontal original.

## Pantallas de Stitch

Se inspeccionaron los 30 archivos HTML como texto, sin ejecutar sus scripts. Cada fila identifica una composición reutilizable o la vista funcional que representa. Los dos formatos de una misma vista se adaptan dentro de una ruta compartida.

| Exportación | Contenido principal | Imágenes remotas | Enlaces de fragmento |
|---|---|---:|---:|
| roma_404_error_states | Parece que este sabor se nos escapó. · No encontramos ese antojo. · Algo no salió como esperábamos. | 1 | 3 |
| roma_calzone_builder | Calzone armado a tu elección · Tu selección | 0 | 5 |
| roma_component_library_interaction_states | Biblioteca de componentes. · 1. Botones y estados (8 estados) · 2. Campos de texto y selectores | 0 | 0 |
| roma_digital_menu_desktop | El menú. · Pizzas · Burgers | 0 | 13 |
| roma_digital_menu_mobile | El menú. · Pizzas · Burgers | 0 | 6 |
| roma_empty_cart_feedback_states | Carrito vacío y estados. · Tu próximo antojo está esperando. | 0 | 3 |
| roma_gallery_desktop | Momentos ROMA. | 8 | 7 |
| roma_gallery_lightbox | Visor de Galería — ROMA | 1 | 0 |
| roma_gallery_mobile | Momentos ROMA. | 6 | 1 |
| roma_homepage_desktop | Aromas y sabores que enriquecen el alma. · ¿Qué se te antoja hoy? · Sabores con personalidad. | 12 | 24 |
| roma_homepage_mobile | Aromas y sabores que enriquecen el alma. · ¿Qué se te antoja hoy? · Sabores con personalidad. | 6 | 16 |
| roma_la_experiencia_desktop | Más que una mesa. · Una identidad que se disfruta. · Todo comienza con los detalles. | 10 | 9 |
| roma_la_experiencia_mobile | Más que una mesa. · Una identidad que se disfruta. · Todo comienza con los detalles. | 5 | 3 |
| roma_locations_contact_desktop | Encuentra tu ROMA. · ROMA — San Martín de Hidalgo · Horarios de referencia | 1 | 7 |
| roma_locations_contact_mobile | Encuentra tu ROMA. · ROMA — San Martín de Hidalgo · Horarios de referencia | 1 | 1 |
| roma_mobile_navigation_global_states | Navegación Móvil — ROMA | 0 | 7 |
| roma_order_preview | Tu pedido está listo para revisar. · Resumen de selección · Siguientes pasos en implementación final | 0 | 3 |
| roma_order_request_desktop | Prepara tu pedido. · Mensaje estructurado | 0 | 3 |
| roma_order_request_mobile | Prepara tu pedido. | 0 | 2 |
| roma_pizza_customization | Pizza Francia · 1. Selecciona el tamaño · 2. Ingredientes extra | 1 | 7 |
| roma_product_details_desktop | Pizza Roma · Elige el tamaño · Ingredientes extra | 1 | 7 |
| roma_product_details_mobile | Pizza Roma · Tamaño · Ingredientes extra | 1 | 1 |
| roma_qr_menu_display | Descubre nuestro menú. · Del hablador físico al menú móvil. | 2 | 0 |
| roma_qr_menu_experience | Pizzas · Roma · Francia | 0 | 5 |
| roma_reservation_inquiry_desktop | Una mesa para compartir. | 1 | 1 |
| roma_reservation_inquiry_mobile | Una mesa para compartir. | 1 | 2 |
| roma_reservation_preview | Tu visita comienza aquí. · Resumen de solicitud | 0 | 3 |
| roma_shopping_cart_desktop | El menú. · Tu pedido · Pizza Roma | 1 | 2 |
| roma_shopping_cart_mobile | Tu pedido · Pizza Roma · Alitas (450 g) | 1 | 2 |
| roma_wings_boneless_customization | Elige tu porción. · 1. Producto · 2. Selecciona tu salsa | 1 | 5 |

## Diferencias respecto a la entrega

Las carpetas `uploads/`, `components/` y los archivos de aplicación descritos por los documentos de Stitch no aparecen en el ZIP de pantallas. Los archivos HTML contienen URL temporales, recursos de CDN, botones estáticos y enlaces de fragmento que describen prototipos independientes. Dos recursos raster distintos se repiten en imágenes Base64: la identidad ROMA y la fotografía de botana. Las fotografías de terraza y elaboración conservan las proporciones originales al convertirse a WebP. El inventario de Stitch atribuye fotos a recetas como Roma, Francia y SUSY Q sin aportar una identificación comprobable del producto. La fotografía del hablador incluye un código impreso y una copa, por lo que queda fuera de los recursos preparados para publicación.

La cubierta de la página 1 del menú aporta dos elementos independientes: el grabado del capitán en **public/illustrations/capitan.webp** y la banda geométrica en **public/patterns/mosaico.webp**. Ambos conservan el trazo original y usan transparencia para integrarse en superficies de papel.
