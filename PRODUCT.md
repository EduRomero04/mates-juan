# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Compradores en toda la Argentina que buscan equipos materos nobles —para uso diario en su propia ronda o para hacer un regalo especial— desde celular o computadora. Valoran materiales reales (calabaza gruesa, cuero vacuno legítimo, alpaca maciza, acero térmico), precios claros con beneficios bancarios o descuento por transferencia y una compra ágil sin registros forzados.

## Product Purpose

Mates Juan es la tienda online oficial de la marca: exhibe su catálogo seleccionado de mates, bombillas, materas, yerberas, termos y yerbas, permite explorar por categoría o buscador instantáneo, calcula en vivo el envío gratis y el ahorro por transferencia en el carrito, y convierte el pedido armado en un mensaje listo para cerrar por WhatsApp (preparando la base para conectarse en el futuro a su catálogo y órdenes en PostgreSQL).

## Positioning

Selección artesanal revisada pieza por pieza —espesor de calabaza, costuras en vaqueta y terminación de virolas y filtros en alpaca— combinada con asesoramiento directo y condiciones comerciales transparentes (envío gratis desde $65.000, 3 y 6 cuotas sin interés y 15% OFF directo por transferencia).

## Operating Context

- **Exploración rápida y compra desde mobile o desktop:** el cliente entra desde redes sociales (Instagram, TikTok, Facebook) o búsqueda directa, recorre promociones activas, filtra por rubro (`Mates`, `Bombillas`, `Materas`, `Yerberas`, `Termos`, `Yerbas`) y suma productos en un toque.
- **Cierre conversacional hoy, backend transaccional mañana:** actualmente el checkout envía el detalle exacto con cantidades, subtotal y monto con 15% OFF al WhatsApp oficial (`+54 9 11 5842-3910`). El proyecto ya cuenta con el modelo relacional en PostgreSQL (`schema.sql`) alineado a clientes, stock, promociones y envíos (`CADETE`, `ENCOMIENDA` por Correo Argentino/Andreani y `RETIRO_LOCAL`).
- **Punto físico de respaldo:** atención y retiro en Av. Córdoba 4820, Palermo, CABA (lunes a sábado de 10:00 a 19:00 hs).

## Capabilities and Constraints

- **Stack actual:** HTML5 semántico (`index.html`, con variante alternativa de banners en `gemini.html`), CSS3 nativo sin frameworks (`styles.css` usando `<dialog closedby="any">`, Popover API y scroll-snap) y JavaScript vanilla (`app.js`) con persistencia de carrito en `localStorage` (`mates_juan_cart_v1`).
- **Reglas comerciales vigentes a preservar:**
  - Envío gratis a todo el país desde `$65.000` (despacho en 24 hs hábiles por Correo Argentino y Andreani).
  - 15% de descuento abonando por transferencia bancaria.
  - 3 y 6 cuotas sin interés con tarjetas bancarias (Visa, Mastercard, Amex, Cabal), más Mercado Pago y MODO con QR.
- **Evolución prevista:** integración futura con base de datos PostgreSQL definida en `schema.sql` respetando los `slug` del catálogo (`mate-imperial`, `mate-torpedo`, `bombilla-pico-loro`, `matera-canasta-cuero`, `box-regalo`, etc.) y las categorías del sitio.

## Brand Commitments

- **Nombre:** Mates Juan.
- **Voz e idioma:** español rioplatense (`es-AR`, voseo natural: *"Buscá"*, *"Encontrá tu próximo compañero"*, *"Comprá con tranquilidad"*), cercano, conocedor del oficio matero y sin exageraciones artificiales.
- **Datos de contacto confirmados:** WhatsApp `+54 9 11 5842-3910`, correo `hola@matesjuan.com.ar`, retiro en `Av. Córdoba 4820, Palermo, CABA`.

## Evidence on Hand

- Catálogo base y lógica de carrito en `app.js` (10 productos con `id`, categoría, descripción técnica de materiales, precio vigente y precio anterior).
- Activos fotográficos e íconos locales en `./assets/` (`promo-mates.jpg`, `promo-matera.jpg`, `promo-bombillas.jpg`, `promo-local.jpg`, láminas compuestas `20c34.png`, `93a59.png`, `ed4d8.png`, `2ce33.png` e íconos SVG).
- Esquema de base de datos en `schema.sql`.
- **Ausencias confirmadas (no fabricar):** no inventar reseñas de clientes falsas, sellos de premios inexistentes, contadores de urgencia artificiales ni pasarelas de cobro con tarjeta dentro del sitio mientras el cierre siga operando vía WhatsApp.

## Product Principles

1. **El material real manda:** describir cada pieza por su nobleza concreta (calabaza gruesa, vaqueta legítima, alpaca maciza, doble capa térmica) antes que con adjetivos vacíos.
2. **Transparencia comercial desde el primer vistazo:** cuotas, descuento por transferencia y cuánto falta para el envío gratis siempre visibles y calculados sin letra chica.
3. **Cero fricción hasta la ronda:** permitir explorar, buscar, filtrar y armar el pedido en segundos desde el celular sin obligar a crear cuenta para consultar o comprar.
4. **Evolución sin romper la base:** cualquier mejora de interfaz o conexión futura con el backend (`schema.sql`) debe mantener intactos los identificadores de catálogo, la accesibilidad nativa y la ligereza del frontend.
