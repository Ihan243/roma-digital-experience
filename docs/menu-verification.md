# Verificación de la carta

El catálogo usa las nueve páginas del PDF entregado por AB Studio. Se extrajo el texto por posición y se revisaron las páginas renderizadas, incluidos los espacios en blanco de las tablas y los medios círculos de la escala de picor. La copia conservada en `references/menu/roma-menu.pdf` tiene el mismo SHA-256 que el original (1f881c0238433510523b9f464bd10caf6637a81fcc7a64391dadb6d73b2dc517).

## Cobertura

| Página | Contenido incorporado |
| --- | --- |
| 1 | Portada e identidad. |
| 2 | Siete bebidas fresh, cinco limonadas. La naranjada tiene dos tamaños ($40 y $59). La limonada natural cuesta $47 o $66. Las cuatro infusiones cuestan $67 o $92. |
| 3 | Seis bebidas frías y calientes. La piñada de $70 se presenta con las bebidas fresh, por su receta explícita de jugo de piña, crema de coco y leche. |
| 4 | Seis malteadas y cinco batidos a $83. Trece entradas para botanear, con porciones cuando aparecen impresas. |
| 5 | Alitas de 450 g a $128, pesadas en crudo, con 5 a 8 piezas según el tamaño. Boneless de 300 g a $148. Quince salsas. |
| 6 | Nueve baguettes de $116 a $129. La carta titula la sección «Baguett». |
| 7 | Diecisiete burgers, todas con papas a la francesa. La Clásica cuesta $99, Chicken Burger $109, La Roma $129 y Kali Uchis $139. |
| 8 | Veintiuna pizzas, nueve con tamaño mini, y veinticuatro ingredientes extra. |
| 9 | Seis ensaladas a $139 y un calzone de $98 con doce opciones y un máximo de cuatro ingredientes. |

Los 99 productos tienen identificadores únicos. Se usan centavos enteros y precios en MXN. El orden reproduce las filas dentro de cada sección, primero la columna izquierda y después la derecha. Todos los precios son referencias pendientes de confirmación por el restaurante. La carta tampoco acredita disponibilidad diaria ni permisos de publicación.

## Pizzas

Las 21 pizzas tienen mediana ($209), grande ($269) y extra grande ($299). Solo tienen mini ($98) Vegetariana, Carnes frías, Carnívora, Clásica, Mexicana, Hawaiana, Roma, Especial e Italiana. Están en blanco las celdas mini de Griega, Americana, Irlanda, Patagonia, Albania, Camerún, Francia, Singapur, Berlín, Al pastor, Suiza y Pizza Gouda & Pesto.

La lista impresa de extras carece de importes. Su selección genera un cargo pendiente de cotización. Se normalizaron «Loganiza» a «Longaniza», «Champiñones org.» a «Champiñones orgánicos» y algunos acentos. El calzone tiene una lista independiente y su máximo de cuatro ingredientes no implica un mínimo.

## Picor

Los tres símbolos se transcribieron con incrementos de medio punto.

| Salsa | Picor sobre 3 |
| --- | ---: |
| BBQ | 1 |
| Diabla | 2 |
| Búfalo | 1 |
| Mango habanero | 3 |
| Chipotle | 1 |
| Inframundo | 3 |
| Quixosis | 0.5 |
| Aguachile | 1.5 |
| Costa brava | 1.5 |
| Hulalá | 0.5 |
| Parmesano red | 0.5 |
| Parmesano ajo | 1.5 |
| Frutos rojos | 1 |
| Parmesano Ranch | 1.5 |
| Teriyaki | 0 |

## Bebidas y confirmaciones

La limonada Especial contiene vino y el latte Madian contiene licor. La versión con Baileys de la malteada, la coctelería, las cervezas y las sangrías se excluyeron del catálogo. La preparación de «Sangría preparada», la variante «Crema Irlandesa» del latte y la formulación de la bebida rotulada solamente «Arizona» necesitan confirmación antes de incluirse. El PDF sí describe los ingredientes de la piñada por separado. «Verde» se conserva tal como aparece entre las opciones de Naranja Signature.

Las bebidas sencillas y los acompañamientos que la carta únicamente nombra mantienen su nombre y precio. Se omiten las recetas y cantidades desconocidas. No se verificaron alérgenos, sustituciones, cargos por extras ni correspondencias entre fotos y platillos individuales. Las selecciones destacadas son editoriales. `data/menu.ts` conserva la página fuente por producto.
