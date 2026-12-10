
-- =============================================
-- PROYECTO: SISTEMA WEB DE GESTION DE RESTAURANTE
-- MOTOR: MYSQL
-- ARCHIVO: schema.sql
-- =============================================

-- Crear y seleccionar la base de datos
CREATE DATABASE IF NOT EXISTS restaurante_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE restaurante_db;


-- =============================================
-- TABLA 1: CLIENTES
-- =============================================

CREATE TABLE IF NOT EXISTS clientes (
    cliente_id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    telefono VARCHAR(20),
    correo VARCHAR(100) UNIQUE
) ENGINE=InnoDB;


-- =============================================
-- TABLA 2: PRODUCTOS
-- =============================================

CREATE TABLE IF NOT EXISTS productos (
    producto_id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10,2) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    disponible BOOLEAN NOT NULL DEFAULT TRUE,

    CONSTRAINT chk_precio
    CHECK (precio > 0)

) ENGINE=InnoDB;


-- =============================================
-- TABLA 3: PEDIDOS
-- =============================================

CREATE TABLE IF NOT EXISTS pedidos (
    pedido_id INT AUTO_INCREMENT PRIMARY KEY,
    codigo_pedido VARCHAR(30) NOT NULL,

    cliente_id INT NOT NULL,
    producto_id INT NOT NULL,

    cantidad INT NOT NULL,
    precio_unitario DECIMAL(10,2) NOT NULL,
    numero_mesa INT NOT NULL,

    estado ENUM(
        'pendiente',
        'en_preparacion',
        'listo',
        'entregado',
        'cancelado'
    ) NOT NULL DEFAULT 'pendiente',

    metodo_pago ENUM(
        'efectivo',
        'tarjeta',
        'transferencia',
        'otro'
    ) NOT NULL DEFAULT 'efectivo',

    estado_pago ENUM(
        'pendiente',
        'pagado'
    ) NOT NULL DEFAULT 'pendiente',

    fecha_pedido TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- Relaciones con clientes y productos
    CONSTRAINT fk_pedido_cliente
    FOREIGN KEY (cliente_id)
    REFERENCES clientes(cliente_id),

    CONSTRAINT fk_pedido_producto
    FOREIGN KEY (producto_id)
    REFERENCES productos(producto_id),

    -- Validaciones
    CONSTRAINT chk_cantidad
    CHECK (cantidad > 0),

    CONSTRAINT chk_precio_unitario
    CHECK (precio_unitario > 0),

    CONSTRAINT chk_numero_mesa
    CHECK (numero_mesa > 0)

) ENGINE=InnoDB;


-- =============================================
-- INDICES PARA CONSULTAS
-- =============================================

CREATE INDEX idx_pedidos_codigo
ON pedidos(codigo_pedido);

CREATE INDEX idx_pedidos_estado
ON pedidos(estado);

CREATE INDEX idx_pedidos_cliente
ON pedidos(cliente_id);

CREATE INDEX idx_pedidos_producto
ON pedidos(producto_id);


-- =============================================
-- VERIFICAR TABLAS CREADAS
-- =============================================

SHOW TABLES;

