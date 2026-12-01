-- ============================================================================
-- SCHEMA BASE DE DATOS · MATES JUAN
-- Motor objetivo: PostgreSQL
-- Alineado con el diagrama de clases UML y el frontend actual (index.html / app.js)
-- ============================================================================

-- ==========================================
-- 1. TABLAS INDEPENDIENTES (PADRES)
-- ==========================================

CREATE TABLE cliente (
    codigo_cliente SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(200) NOT NULL,
    dni INT NOT NULL UNIQUE CHECK (dni > 0),
    telefono VARCHAR(30) NOT NULL,
    mail_de_contacto VARCHAR(100) NOT NULL UNIQUE,
    fecha_alta TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE metodo_pago (
    codigo_pago SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    -- Soporta el 15% OFF por transferencia bancaria del carrito (app.js)
    porcentaje_descuento DECIMAL(5, 2) NOT NULL DEFAULT 0.00
        CHECK (porcentaje_descuento >= 0 AND porcentaje_descuento <= 100),
    -- Soporta las 3 y 6 cuotas sin interés mostradas en index.html
    max_cuotas_sin_interes INT NOT NULL DEFAULT 1
        CHECK (max_cuotas_sin_interes >= 1),
    activo BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE metodo_envio (
    codigo_envio SERIAL PRIMARY KEY,
    -- Incluye RETIRO_LOCAL por el punto de retiro en Palermo (index.html)
    tipo_envio VARCHAR(20) NOT NULL
        CHECK (tipo_envio IN ('CADETE', 'ENCOMIENDA', 'RETIRO_LOCAL')),
    -- Permite 0.00 para retiro en local o envío gratis desde $65.000
    valor DECIMAL(10, 2) NOT NULL DEFAULT 0.00
        CHECK (valor >= 0),
    -- Clave candidata compuesta para garantizar herencia exclusiva en las tablas hijas
    CONSTRAINT uq_metodo_envio_tipo UNIQUE (codigo_envio, tipo_envio)
);

CREATE TABLE producto (
    codigo SERIAL PRIMARY KEY,
    -- Identificador legible usado por el frontend (ej: 'mate-imperial', 'box-regalo')
    slug VARCHAR(80) NOT NULL UNIQUE,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    imagen_url VARCHAR(255),
    precio_costo DECIMAL(10, 2) NOT NULL CHECK (precio_costo >= 0),
    -- Precio de lista regular (se muestra tachado como oldPrice cuando en_promo = TRUE)
    precio_venta DECIMAL(10, 2) NOT NULL CHECK (precio_venta >= 0),
    -- Atributos del diagrama UML + ofertas del frontend
    en_promo BOOLEAN NOT NULL DEFAULT FALSE,
    precio_promo DECIMAL(10, 2) CHECK (precio_promo IS NULL OR precio_promo >= 0),
    stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
    -- Permite poblar la sección "Los más vendidos" y ocultar productos discontinuados
    destacado BOOLEAN NOT NULL DEFAULT FALSE,
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    -- Incluye BOMBILLAS (presente en el catálogo y filtros del frontend)
    tipo_producto VARCHAR(30) NOT NULL CHECK (
        tipo_producto IN (
            'MATES',
            'BOMBILLAS',
            'YERBAS',
            'YERBERO',
            'PORTA_MATE',
            'TERMOS',
            'COMBO'
        )
    ),
    -- Clave candidata compuesta para garantizar herencia exclusiva en las tablas hijas
    CONSTRAINT uq_producto_tipo UNIQUE (codigo, tipo_producto),
    CONSTRAINT chk_precio_venta_vs_costo CHECK (precio_venta >= precio_costo),
    CONSTRAINT chk_promo_coherente CHECK (
        (en_promo = FALSE AND precio_promo IS NULL)
        OR (en_promo = TRUE AND precio_promo IS NOT NULL AND precio_promo > 0 AND precio_promo < precio_venta)
    )
);

-- ==========================================
-- 2. HIJAS DE MÉTODO DE ENVÍO (HERENCIA DISJUNTA)
-- ==========================================

CREATE TABLE cadete (
    codigo_envio INT PRIMARY KEY,
    tipo_envio VARCHAR(20) NOT NULL DEFAULT 'CADETE' CHECK (tipo_envio = 'CADETE'),
    direccion VARCHAR(200) NOT NULL,
    franja_horaria VARCHAR(80),
    CONSTRAINT fk_cadete_envio
        FOREIGN KEY (codigo_envio, tipo_envio)
        REFERENCES metodo_envio(codigo_envio, tipo_envio)
        ON DELETE CASCADE
);

CREATE TABLE encomienda (
    codigo_envio INT PRIMARY KEY,
    tipo_envio VARCHAR(20) NOT NULL DEFAULT 'ENCOMIENDA' CHECK (tipo_envio = 'ENCOMIENDA'),
    -- Empresas mencionadas en la sección de beneficios de index.html
    empresa_correo VARCHAR(50) NOT NULL DEFAULT 'Correo Argentino'
        CHECK (empresa_correo IN ('Correo Argentino', 'Andreani', 'Otro')),
    codigo_seguimiento VARCHAR(100),
    calle VARCHAR(100) NOT NULL,
    numero INT NOT NULL CHECK (numero > 0),
    piso INT,
    depto VARCHAR(10),
    codigo_postal VARCHAR(15) NOT NULL,
    ciudad VARCHAR(100) NOT NULL,
    provincia VARCHAR(100) NOT NULL,
    CONSTRAINT fk_encomienda_envio
        FOREIGN KEY (codigo_envio, tipo_envio)
        REFERENCES metodo_envio(codigo_envio, tipo_envio)
        ON DELETE CASCADE
);

CREATE TABLE retiro_local (
    codigo_envio INT PRIMARY KEY,
    tipo_envio VARCHAR(20) NOT NULL DEFAULT 'RETIRO_LOCAL' CHECK (tipo_envio = 'RETIRO_LOCAL'),
    punto_retiro VARCHAR(200) NOT NULL DEFAULT 'Av. Córdoba 4820, Palermo, CABA',
    persona_autorizada VARCHAR(150),
    CONSTRAINT fk_retiro_envio
        FOREIGN KEY (codigo_envio, tipo_envio)
        REFERENCES metodo_envio(codigo_envio, tipo_envio)
        ON DELETE CASCADE
);

-- ==========================================
-- 3. HIJAS DE PRODUCTO (HERENCIA DISJUNTA)
-- ==========================================

CREATE TABLE mates (
    codigo INT PRIMARY KEY,
    tipo_producto VARCHAR(30) NOT NULL DEFAULT 'MATES' CHECK (tipo_producto = 'MATES'),
    tipo VARCHAR(50) NOT NULL, -- Ej: Imperial, Torpedo, Camionero, Algarrobo
    material VARCHAR(50),      -- Ej: Calabaza y cuero vacuno, Algarrobo
    virola VARCHAR(50),        -- Ej: Alpaca cincelada, Alpaca lisa, Acero
    con_bombilla BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_mates_producto
        FOREIGN KEY (codigo, tipo_producto)
        REFERENCES producto(codigo, tipo_producto)
        ON DELETE CASCADE
);

CREATE TABLE bombillas (
    codigo INT PRIMARY KEY,
    tipo_producto VARCHAR(30) NOT NULL DEFAULT 'BOMBILLAS' CHECK (tipo_producto = 'BOMBILLAS'),
    tipo VARCHAR(50) NOT NULL,     -- Ej: Pico de loro, Chata, Resorte
    material VARCHAR(50) NOT NULL, -- Ej: Alpaca maciza, Acero inoxidable
    desarmable BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_bombillas_producto
        FOREIGN KEY (codigo, tipo_producto)
        REFERENCES producto(codigo, tipo_producto)
        ON DELETE CASCADE
);

CREATE TABLE yerbas (
    codigo INT PRIMARY KEY,
    tipo_producto VARCHAR(30) NOT NULL DEFAULT 'YERBAS' CHECK (tipo_producto = 'YERBAS'),
    marca VARCHAR(80) NOT NULL,
    tamano VARCHAR(30) NOT NULL, -- Ej: 500 g, 1 kg
    molienda VARCHAR(50),        -- Ej: Uruguaya, Despalada, Con palo
    CONSTRAINT fk_yerbas_producto
        FOREIGN KEY (codigo, tipo_producto)
        REFERENCES producto(codigo, tipo_producto)
        ON DELETE CASCADE
);

-- Corresponde a la categoría "Yerberas" del frontend
CREATE TABLE yerbero (
    codigo INT PRIMARY KEY,
    tipo_producto VARCHAR(30) NOT NULL DEFAULT 'YERBERO' CHECK (tipo_producto = 'YERBERO'),
    material VARCHAR(50) NOT NULL, -- Ej: Cuero gamuzado, Lata
    con_pico_vertedor BOOLEAN NOT NULL DEFAULT TRUE,
    CONSTRAINT fk_yerbero_producto
        FOREIGN KEY (codigo, tipo_producto)
        REFERENCES producto(codigo, tipo_producto)
        ON DELETE CASCADE
);

-- Corresponde a la categoría "Materas" del frontend
CREATE TABLE porta_mate (
    codigo INT PRIMARY KEY,
    tipo_producto VARCHAR(30) NOT NULL DEFAULT 'PORTA_MATE' CHECK (tipo_producto = 'PORTA_MATE'),
    tipo VARCHAR(50) NOT NULL, -- Ej: Canasta rígida, Bolso matero
    material VARCHAR(50),      -- Ej: Cuero vacuno legítimo
    CONSTRAINT fk_porta_mate_producto
        FOREIGN KEY (codigo, tipo_producto)
        REFERENCES producto(codigo, tipo_producto)
        ON DELETE CASCADE
);

CREATE TABLE termos (
    codigo INT PRIMARY KEY,
    tipo_producto VARCHAR(30) NOT NULL DEFAULT 'TERMOS' CHECK (tipo_producto = 'TERMOS'),
    litros DECIMAL(4, 2) NOT NULL CHECK (litros > 0),
    tipo VARCHAR(50) NOT NULL, -- Ej: Media manija, Bala, Con pico cebador
    CONSTRAINT fk_termos_producto
        FOREIGN KEY (codigo, tipo_producto)
        REFERENCES producto(codigo, tipo_producto)
        ON DELETE CASCADE
);

-- Corresponde a los Boxes / Equipos completos (ej: 'box-regalo')
CREATE TABLE combo (
    codigo INT PRIMARY KEY,
    tipo_producto VARCHAR(30) NOT NULL DEFAULT 'COMBO' CHECK (tipo_producto = 'COMBO'),
    detalle_combo VARCHAR(255),
    CONSTRAINT fk_combo_producto
        FOREIGN KEY (codigo, tipo_producto)
        REFERENCES producto(codigo, tipo_producto)
        ON DELETE CASCADE
);

-- ==========================================
-- 4. COMPOSICIÓN DEL COMBO
-- ==========================================

CREATE TABLE items_combo (
    codigo_item_combo SERIAL PRIMARY KEY,
    codigo_combo INT NOT NULL REFERENCES combo(codigo) ON DELETE CASCADE,
    codigo_producto INT NOT NULL REFERENCES producto(codigo) ON DELETE RESTRICT,
    cantidad INT NOT NULL DEFAULT 1 CHECK (cantidad > 0),
    CONSTRAINT uq_combo_producto UNIQUE (codigo_combo, codigo_producto),
    CONSTRAINT chk_no_auto_combo CHECK (codigo_combo <> codigo_producto)
);

-- ==========================================
-- 5. COMPRA E ÍTEMS (COMPOSICIÓN)
-- ==========================================

CREATE TABLE compra (
    codigo SERIAL PRIMARY KEY,
    subtotal DECIMAL(10, 2) NOT NULL CHECK (subtotal >= 0),
    descuento DECIMAL(10, 2) NOT NULL DEFAULT 0.00 CHECK (descuento >= 0),
    costo_envio DECIMAL(10, 2) NOT NULL DEFAULT 0.00 CHECK (costo_envio >= 0),
    precio_total DECIMAL(10, 2) NOT NULL CHECK (precio_total >= 0),
    cuotas INT NOT NULL DEFAULT 1 CHECK (cuotas >= 1),
    canal VARCHAR(20) NOT NULL DEFAULT 'WHATSAPP'
        CHECK (canal IN ('WEB', 'WHATSAPP', 'LOCAL')),
    estado VARCHAR(20) NOT NULL DEFAULT 'PENDIENTE'
        CHECK (estado IN ('PENDIENTE', 'PAGADA', 'EN_PREPARACION', 'ENVIADA', 'ENTREGADA', 'CANCELADA')),
    fecha_de_compra DATE NOT NULL DEFAULT CURRENT_DATE,
    fecha_entrega DATE,
    creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    codigo_cliente INT NOT NULL REFERENCES cliente(codigo_cliente) ON DELETE RESTRICT,
    -- UNIQUE porque cada instancia de envío (con su dirección) pertenece a una sola compra
    codigo_envio INT NOT NULL UNIQUE REFERENCES metodo_envio(codigo_envio) ON DELETE RESTRICT,
    codigo_pago INT NOT NULL REFERENCES metodo_pago(codigo_pago) ON DELETE RESTRICT,
    CONSTRAINT chk_fechas_compra
        CHECK (fecha_entrega IS NULL OR fecha_entrega >= fecha_de_compra),
    CONSTRAINT chk_calculo_precio_total
        CHECK (precio_total = subtotal - descuento + costo_envio)
);

CREATE TABLE items (
    codigo_item SERIAL PRIMARY KEY,
    codigo_compra INT NOT NULL REFERENCES compra(codigo) ON DELETE CASCADE,
    codigo_producto INT NOT NULL REFERENCES producto(codigo) ON DELETE RESTRICT,
    cantidad INT NOT NULL CHECK (cantidad > 0),
    -- Congela el precio unitario vigente al momento de la compra (precio_promo o precio_venta)
    precio_unitario DECIMAL(10, 2) NOT NULL CHECK (precio_unitario >= 0),
    precio_total DECIMAL(10, 2) NOT NULL CHECK (precio_total >= 0),
    CONSTRAINT uq_compra_producto UNIQUE (codigo_compra, codigo_producto),
    CONSTRAINT chk_subtotal_item CHECK (precio_total = ROUND(precio_unitario * cantidad, 2))
);

-- ==========================================
-- 6. ÍNDICES PARA RENDIMIENTO DE CONSULTAS
-- ==========================================

CREATE INDEX idx_producto_catalogo ON producto(tipo_producto) WHERE activo = TRUE;
CREATE INDEX idx_producto_destacados ON producto(destacado) WHERE activo = TRUE AND destacado = TRUE;
CREATE INDEX idx_items_combo_producto ON items_combo(codigo_producto);
CREATE INDEX idx_compra_cliente ON compra(codigo_cliente);
CREATE INDEX idx_compra_estado ON compra(estado);
CREATE INDEX idx_items_compra ON items(codigo_compra);
CREATE INDEX idx_items_producto ON items(codigo_producto);
