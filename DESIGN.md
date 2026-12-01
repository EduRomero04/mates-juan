---
name: Mates Juan
description: Sistema de diseño cálido, artesanal y editorial para tienda de equipos materos, termos y yerbas.
colors:
  forest-yerba: "#193c30"
  forest-hover: "#224f40"
  terracotta-leather: "#a04d32"
  terracotta-deep: "#893f27"
  warm-cream: "#faf8f3"
  linen-page: "#faf8f4"
  soft-sage: "#e9ede5"
  deep-canopy: "#101a15"
  muted-moss: "#657369"
  mist-sage: "#ced6ce"
  pale-herb: "#cfd8cd"
  sand-border: "#dedcd3"
  canopy-border: "#334339"
  forest-border: "#3e5a4b"
  pure-white: "#ffffff"
typography:
  display:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(26px, 3.8vw, 56px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "clamp(26px, 3vw, 40px)"
    fontWeight: 400
    lineHeight: 1.3
  title:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "clamp(18px, 1.7vw, 23px)"
    fontWeight: 400
    lineHeight: 1.35
  body:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Manrope, system-ui, -apple-system, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "1.8px"
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "12px"
  dialog: "16px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "68px"
components:
  button-primary:
    backgroundColor: "{colors.forest-yerba}"
    textColor: "{colors.pure-white}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.forest-hover}"
  button-promo:
    backgroundColor: "{colors.terracotta-leather}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "48px"
  button-promo-hover:
    backgroundColor: "{colors.terracotta-deep}"
  chip-filter:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.forest-yerba}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  chip-filter-active:
    backgroundColor: "{colors.forest-yerba}"
    textColor: "{colors.pure-white}"
  input-search:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.forest-yerba}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "46px"
---

# Design System: Mates Juan

## Overview

**Creative North Star: "El Taller Matero Editorial"**

Mates Juan combina la nobleza táctil de los materiales criollos —cuero vacuno curtido, calabaza gruesa, alpaca maciza y yerba estacionada— con la serenidad y el orden de una tienda boutique contemporánea. La interfaz evita tanto el folclore recargado como la frialdad genérica de una plantilla corporativa: deja respirar la fotografía sobre lienzos crema cálido y salvia suave, reservando los fondos oscuros de monte para momentos inmersivos de promoción y respaldo comercial.

La densidad visual es equilibrada y serena: grillas amplias en escritorio que pasan a pares compactos de lectura inmediata en teléfonos, con jerarquías claras entre el relato editorial en serif (`Lora`) y la precisión comercial de precios, filtros y botones en sans geométrica (`Manrope`). Se rechazan explícitamente los gradientes neón/violetas, las sombras flotantes pesadas sobre tarjetas en reposo y cualquier artificio visual que compita con la textura real de los productos.

**Key Characteristics:**
- Paleta orgánica anclada en verde yerba profundo, papel crema cálido, salvia suave y acentos puntuales en terracota cuero.
- Dualidad tipográfica intencional: `Lora` aporta calidez artesanal en títulos editoriales y marca; `Manrope` resuelve navegación, precios y controles con nitidez moderna.
- Superficies planas por defecto separadas por cambios de tono (`#faf8f3` ↔ `#e9ede5` ↔ `#101a15`) y bordes arena sutiles, reservando sombras solo para capas flotantes reales (`<dialog>`, menús popover y controles sobre foto).
- Componentes nativos modernos (`<dialog>`, `popover`, `scroll-snap`) con foco visible en terracota y micro-transiciones suaves que respetan `prefers-reduced-motion`.

## Colors

La paleta nace directamente de la mesa matera: hoja de yerba mate oscura, cuero curtido al tanino y lino crudo iluminado con luz natural.

### Primary
- **Verde Yerba Profundo** (`#193c30`): Color rector de marca, barra superior de beneficios, botones primarios de acción (`Conocé más`, `Finalizar pedido por WhatsApp`, agregar en mobile), pie de página y texto principal sobre fondos claros. Su variante de interacción es **Verde Monte Activo** (`#224f40`).

### Secondary
- **Terracota Cuero** (`#a04d32`): Acento cálido inspirado en la vaqueta repujada. Destaca precios vigentes, etiquetas eyebrow, enlaces de categoría (`Ver todo`), badges promocionales, foco de teclado (`:focus-visible`) y botones primarios dentro del Hero oscuro. En hover profundiza a **Cuero Tostado** (`#893f27`).

### Neutral
- **Crema Papel Cálido** (`#faf8f3`) y **Lino Base** (`#faf8f4`): Lienzo principal del sitio, encabezado, grilla de categorías, más vendidos y paneles de modales, más texto claro invertido sobre fondos oscuros.
- **Salvia Suave** (`#e9ede5`): Superficie secundaria para alternar ritmo entre secciones (`Sobre nosotros`), fondos de contenedores fotográficos de categorías, barra de envío gratis en carrito y estados hover discretos.
- **Monte Nocturno** (`#101a15`): Fondo inmersivo de alto contraste para la sección `Comprá con tranquilidad` y base tonal del carrusel promocional.
- **Musgo Apagado** (`#657369`): Texto secundario para descripciones breves de productos, precios tachados y mensajes de estado vacío.
- **Bruma Salvia** (`#ced6ce`) y **Hierba Pálida** (`#cfd8cd`): Textos secundarios legibles sobre los bloques oscuros de beneficios y pie de página.
- **Borde Arena** (`#dedcd3`), **Divisor Monte** (`#334339`) y **Divisor Bosque** (`#3e5a4b`): Líneas estructurales de 1px para separar encabezado, ítems de beneficios y cierre legal sin endurecer la página.
- **Blanco Puro** (`#ffffff`): Superficie interna para tarjetas dentro de modales (ítems del carrito, resultados de búsqueda, chips e inputs) para despegarlos del fondo crema del diálogo.

### Named Rules
**La Regla del Cuero Contado.** El acento Terracota Cuero (`#a04d32`) nunca tiñe bloques enteros de sección: actúa como pespunte visual en precios, cejas editoriales, foco y llamados promocionales puntuales.
**La Regla de Tinta Verde.** Nunca usar negro puro (`#000000`) para tipografía sobre fondos claros; toda lectura principal descansa sobre Verde Yerba Profundo (`#193c30`).

## Typography

**Display Font:** Manrope (`system-ui, -apple-system, sans-serif` como respaldo) para titulares promocionales de alto impacto en el Hero, y Lora (`Georgia, serif`) para títulos editoriales de sección.
**Body Font:** Manrope (`system-ui, -apple-system, sans-serif`)

**Character:** El cruce entre la serif caligráfica contemporánea (`Lora`) y la sans funcional (`Manrope`) equilibra tradición artesanal y claridad de e-commerce: `Lora` invita a quedarse en la historia de la marca, mientras `Manrope` hace que leer precios en pesos argentinos, cuotas y botones sea instantáneo.

### Hierarchy
- **Display Hero** (`600`, `clamp(26px, 3.8vw, 56px)`, `line-height: 1.08`, `-0.02em`, mayúsculas en `Manrope`): Titulares promocionales sobre fotografía oscura en el carrusel inicial.
- **Headline Editorial** (`400`, `clamp(26px, 3vw, 40px)`, `line-height: 1.3`, en `Lora`): Encabezados de secciones principales (`Encontrá tu próximo compañero`, `Los más vendidos`, `Una costumbre bien nuestra`, `Comprá con tranquilidad`).
- **Title de Categoría y Diálogo** (`400–500`, `clamp(18px, 1.7vw, 23px)`, `line-height: 1.35`, en `Lora`): Nombres de rubros en tarjetas de categoría, logotipo `MATES JUAN` y encabezados de modales.
- **Title de Producto** (`600`, `clamp(13.5px, 1.1vw, 15px)`, `line-height: 1.4`, en `Manrope`): Nombre concreto de cada pieza en grillas de catálogo, buscador y carrito.
- **Body** (`400`, `14px–15.5px`, `line-height: 1.55–1.6`, en `Manrope`, ancho máximo `620px` en bloques narrativos): Párrafos de historia de marca y descripciones de beneficios de compra.
- **Label / Eyebrow** (`600`, `11px`, `line-height: 1.45`, `letter-spacing: 1.8px`, mayúsculas en `Manrope`): Cejas de sección (`SOBRE NOSOTROS`), barra superior de promociones (`0.9px` tracking) y badges en píldora (`1.3px` tracking).

### Named Rules
**La Regla del Oficio y el Precio.** `Lora` nombra el mundo, la marca y las grandes secciones; `Manrope` maneja siempre precios, botones, cantidades, filtros y especificaciones técnicas. Nunca renderizar precios ni controles interactivos en serif.

## Layout

El sitio se estructura sobre un contenedor fluido centrado de hasta `1560px` (`--site-max-w`) con márgenes laterales elásticos `clamp(16px, 4.8vw, 96px)` (`--gutter`) y `clamp(16px, 4vw, 64px)` en el encabezado.

- **Ritmo vertical:** Las secciones principales respiran con `padding-block: clamp(44px, 5vw, 68px)`, alternando fondos Crema (`#faf8f3`), Salvia (`#e9ede5`), Monte Nocturno (`#101a15`) y Verde Yerba (`#193c30`) en el footer para marcar capítulos sin necesidad de líneas divisorias.
- **Grillas adaptativas:**
  - **Categorías:** 3 columnas en escritorio (`repeat(3, minmax(0, 1fr))`), bajando a 2 columnas desde `<= 860px` y manteniendo 2 columnas compactas (`gap: 20px 12px`) en celulares (`<= 640px`).
  - **Productos (Más vendidos):** 4 columnas en escritorio (`repeat(4, minmax(0, 1fr))`), pasando a 2 columnas desde `<= 1040px` hasta mobile para preservar fotos cuadradas legibles sin scroll interminable de 1 columna.
  - **Bloques editoriales (`Sobre nosotros` y `Beneficios`):** 2 columnas simétricas (`~1.02fr 1fr` con `gap: clamp(32px, 5vw, 80px)`) que colapsan a 1 columna en `<= 860px`.
- **Breakpoints del sistema:** `1681px+` (ajuste de máscara dual en Hero ultrawide), `<= 1040px` (tablet horizontal: activa drawer hamburguesa y botón mobile de compra), `<= 860px` (tablet vertical: apila bloques dobles), `<= 640px` (smartphones: Hero apilado vertical `240px + 1fr` y carrito a ancho completo).

## Elevation & Depth

El sistema utiliza **capas tonales planas en reposo**: las tarjetas de categorías y productos no llevan `box-shadow` ni bordes pesados; se recortan limpiamente por contraste suave entre el contenedor fotográfico (`#e9ede5` o `#f1efe9`) y el lienzo crema (`#faf8f3`). Las sombras existen únicamente cuando una superficie flota de verdad sobre el documento.

### Shadow Vocabulary
- **Popover Flotante** (`box-shadow: 0 14px 34px rgba(16, 26, 21, 0.14)`): Menús desplegables de navegación.
- **Hoja Lateral Mobile** (`box-shadow: 16px 0 40px rgba(10, 18, 14, 0.25)`): Drawer deslizable del menú en celulares y tablets.
- **Control sobre Fotografía** (`box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35)`): Flechas circulares del carrusel promocional.
- **Diálogo Modal** (`box-shadow: 0 24px 60px rgba(16, 26, 21, 0.24)`): Modal de buscador y panel lateral del carrito sobre backdrop traslúcido (`rgba(16, 26, 21, 0.52)` con `backdrop-filter: blur(2px)`).

### Named Rules
**La Regla de Superficie Plana en Reposo.** Ninguna tarjeta dentro del flujo normal del documento lleva sombra proyectada; la profundidad se reserva exclusivamente para capas superpuestas (`popover`, `dialog`, controles flotantes).

## Shapes

Lenguaje geométrico de esquinas suavizadas pero firmes, evitando tanto el filo rígido de `0px` (salvo drawers a pantalla completa en mobile) como el redondeo inflado excesivo:

- **Contenedores fotográficos de tarjetas y collage (`12px`, `10px` en mobile):** Marco amable para fotos de productos `1:1` y categorías `400/250`.
- **Botones, inputs y acciones rápidas (`8px`):** Radio estándar táctil para todos los CTA primarios, secundarios, buscador y botones de cierre.
- **Ítems internos de lista (`10px`) y controles de cantidad (`6px`):** Escalón menor para filas blancas dentro de los diálogos de búsqueda y carrito.
- **Píldoras y badges (`999px`):** Reservado para filtros de categoría (`.filter-pill`), badges promocionales del Hero, contador compacto del carrito e indicadores de paginación del carrusel.
- **Diálogos (`16px` en buscador centrado; `16px 0 0 16px` en drawer derecho del carrito):** En mobile (`<= 640px`), el carrito pasa a `0px` ocupando el `100vw`.

## Components

### Buttons
Carácter firme, directo y táctil, siempre en `Manrope 600` con `touch-action: manipulation`.
- **Shape:** Esquinas suavizadas (`8px`), altura estándar `48px` en CTAs principales (`40px` en quick-add sobre foto, `36px–38px` en variantes compactas y mobile).
- **Primary (`.btn--primary`):** Fondo Verde Yerba Profundo (`#193c30`), texto blanco (`#ffffff`), padding horizontal `24px`. En hover pasa a `#224f40`.
- **Promo Primary (`.btn--promo-primary`):** Fondo Terracota Cuero (`#a04d32`) con texto blanco para destacar sobre el Hero oscuro; hover en `#893f27`.
- **Promo Outline (`.btn--promo-outline`):** Fondo cristalino `rgba(255, 255, 255, 0.08)` con borde `1px solid rgba(255, 255, 255, 0.36)` y `backdrop-filter: blur(4px)` sobre fotografía oscura.
- **Focus:** Anillo exterior de `2px solid #a04d32` con `outline-offset: 3px` (blanco sobre controles oscuros del Hero).

### Chips
Filtros rápidos de rubro dentro del modal buscador (`.filter-pill`).
- **Style:** Píldora (`999px`), padding `6px 12px`, `Manrope 600` a `12px`, fondo blanco (`#ffffff`) y borde `1px solid #dedcd3`.
- **State:** Activo (`.is-active`) invierte a fondo Verde Yerba Profundo (`#193c30`) y texto blanco sin sombra.

### Cards / Containers
Tarjetas editoriales limpias sin marco exterior; la foto abre la tarjeta y el precio cierra alineado al pie (`margin-top: auto`).
- **Corner Style:** `12px` en el contenedor multimedia (`10px` en `<= 640px`).
- **Background:** Imagen sobre base `#f1efe9` (productos `1:1`) o `#e9ede5` (categorías `400/250`); cuerpo transparente sobre el fondo crema de sección.
- **Shadow Strategy:** Sin sombra (ver *Elevation & Depth*).
- **Interactive Behavior:** En escritorio con puntero (`hover: hover` y `min-width: 1025px`), `product-card` revela un botón flotante inferior `.product-card__quick-add` (`rgba(25, 60, 48, 0.94)` que vira a `#a04d32` en hover); en tablets y celulares muestra siempre fijo `.product-card__mobile-add` debajo del precio.

### Inputs / Fields
- **Style:** Campo de búsqueda (`.search-input`) de `46px` de alto, fondo `#ffffff`, borde `1px solid #dedcd3`, radio `8px` y `font-size: 16px` para evitar auto-zoom indeseado en iOS Safari.
- **Focus:** Contorno nítido `2px solid #a04d32` con separación de `3px`.

### Navigation
- **Desktop (`> 1040px`):** Barra horizontal en `#faf8f3` con borde inferior `#dedcd3`, precedida por la `promo-bar` en `#193c30`. Logo en `Lora 500`, enlaces en `Manrope 500` (`14px`) que viran a `#a04d32` en hover, más acciones de búsqueda y carrito a la derecha.
- **Mobile & Tablet (`<= 1040px`):** `<dialog class="nav-drawer">` deslizable con `scroll-snap-type: x mandatory`, hoja crema de `min(20rem, 82dvw, 100dvw - 32px)` y flecha `→` en terracota por cada enlace; el carrito reemplaza su texto por un badge circular compacto.

### Hero Split Carousel & Cart Drawer
- **Hero Split Carousel (`.hero-carousel`):** Carrusel nativo `scroll-snap` con diapositivas divididas (`52%` foto con máscara degradada hacia `#101713` / `#14100d` + `48%` bloque promocional) en desktop y corte vertical limpio (`240px` foto arriba + contenido abajo) en mobile.
- **Cart Drawer (`.cart-dialog`):** Panel lateral derecho en `<dialog>` (`max-width: 420px`) con barra dinámica de progreso hacia envío gratis en fondo salvia (`#e9ede5`), controles `− / +` de `30x30px`, desglose automático de `Subtotal` vs `Con transferencia (15% OFF)` en terracota y CTA directo a WhatsApp.

## Do's and Don'ts

### Do:
- **Do** mantener siempre `font-size: 16px` o mayor en inputs de formulario y búsqueda para evitar zoom forzado en navegadores móviles.
- **Do** ofrecer siempre equivalente táctil visible en pantallas `<= 1040px` para cualquier acción que en escritorio dependa de `:hover` (como `.product-card__mobile-add` frente a `.product-card__quick-add`).
- **Do** alternar los fondos `--bg-cream` (`#faf8f3`) y `--bg-sage` (`#e9ede5`) para separar secciones consecutivas antes de recurrir a bordes o cajas.
- **Do** respetar `prefers-reduced-motion` desactivando desplazamientos suaves y transiciones discretas cuando el usuario lo solicite.

### Don't:
- **Don't** agregar `box-shadow` ni bordes envolventes a `.product-card` o `.category-card`; rompería el carácter editorial limpio del catálogo.
- **Don't** usar tipografía serif (`Lora`) en precios, badges de descuento, filtros ni botones de compra.
- **Don't** introducir grises neutros fríos/azulados (tipo Tailwind Slate/Gray); todos los neutros, textos apagados y bordes deben conservar su subtono cálido o verde yerba.
- **Don't** colocar texto sobre fotografía sin garantizar contraste mediante máscara o velo oscuro (`linear-gradient` sobre `#0a100d`).
