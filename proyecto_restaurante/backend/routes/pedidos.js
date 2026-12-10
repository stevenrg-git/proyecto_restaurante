
const express = require('express');
const crypto = require('crypto');
const db = require('../config/db');

const router = express.Router();
//temporal
console.log("ARCHIVO pedidos.js CARGADO");

router.get('/prueba', (req, res) => {
    res.json({
        mensaje: 'La ruta de pedidos funciona correctamente.'
    });
});
// Registrar un pedido
router.post('/', async (req, res) => {
    let connection;
    let transaccionIniciada = false;

    try {
        const { nombre, correo, mesa, pago, productos } = req.body || {};

        // Validar datos
        if (
            !nombre || !correo || !mesa || !pago ||
            !Array.isArray(productos) || productos.length === 0
        ) {
            return res.status(400).json({
                mensaje: 'Faltan datos para registrar el pedido.'
            });
        }

        const numeroMesa = Number(mesa);
        const metodoPago = String(pago).toLowerCase();

        if (!Number.isInteger(numeroMesa) ||
            numeroMesa < 1 || numeroMesa > 10) {
            return res.status(400).json({
                mensaje: 'El número de mesa no es válido.'
            });
        }

        const metodosPago = ['efectivo', 'tarjeta', 'transferencia'];

        if (!metodosPago.includes(metodoPago)) {
            return res.status(400).json({
                mensaje: 'El método de pago no es válido.'
            });
        }

        // Conectar con MySQL dentro del try
        connection = await db.getConnection();

        await connection.beginTransaction();
        transaccionIniciada = true;

        // Buscar cliente por correo
        const [clientes] = await connection.execute(
            'SELECT cliente_id FROM clientes WHERE correo = ?',
            [correo]
        );

        let clienteId;

        if (clientes.length > 0) {
            clienteId = clientes[0].cliente_id;
        } else {
            const [nuevoCliente] = await connection.execute(
                'INSERT INTO clientes (nombre, correo) VALUES (?, ?)',
                [nombre, correo]
            );

            clienteId = nuevoCliente.insertId;
        }

        // Generar código del pedido
        const codigoPedido =
            'PED-' + Date.now() +
            crypto.randomBytes(3).toString('hex').toUpperCase();

        // Guardar cada producto
        for (const producto of productos) {
            const productoId = Number(
                producto.producto_id ?? producto.id
            );

            const cantidad = Number(producto.cantidad);

            if (
                !Number.isInteger(productoId) || productoId <= 0 ||
                !Number.isInteger(cantidad) || cantidad <= 0
            ) {
                throw new Error('Hay un producto o una cantidad inválida.');
            }

            // Consultar producto en MySQL
            const [productosDB] = await connection.execute(
                `SELECT producto_id, precio, disponible
                 FROM productos
                 WHERE producto_id = ?`,
                [productoId]
            );

            if (
                productosDB.length === 0 ||
                !productosDB[0].disponible
            ) {
                throw new Error(
                    `El producto con ID ${productoId} no está disponible.`
                );
            }

            const precio = productosDB[0].precio;

            await connection.execute(
                `INSERT INTO pedidos
                (codigo_pedido, cliente_id, producto_id, cantidad,
                 precio_unitario, numero_mesa, metodo_pago,
                 estado, estado_pago)
                VALUES (?, ?, ?, ?, ?, ?, ?, 'pendiente', 'pendiente')`,
                [
                    codigoPedido,
                    clienteId,
                    productoId,
                    cantidad,
                    precio,
                    numeroMesa,
                    metodoPago
                ]
            );
        }

        await connection.commit();
        transaccionIniciada = false;

        return res.status(201).json({
            mensaje: 'Pedido registrado correctamente.',
            codigo_pedido: codigoPedido
        });

    } catch (error) {
        if (connection && transaccionIniciada) {
            await connection.rollback();
        }

        console.error('Error al registrar pedido:', error);

        return res.status(500).json({
            mensaje: 'Error al registrar el pedido.',
            detalle: error.message
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
});

module.exports = router;
