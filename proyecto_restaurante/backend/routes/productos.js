
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Obtener todos los productos
router.get('/', async (req, res) => {
    try {
        const sql = `
            SELECT producto_id, nombre, descripcion, precio,
                   categoria, disponible
            FROM productos
            ORDER BY producto_id ASC
        `;

        const [rows] = await db.query(sql);

        res.json(rows);

    } catch (error) {
        console.error('Error al consultar productos:', error);
        res.status(500).json({
            error: 'Error al obtener los productos'
        });
    }
});

// Registrar un nuevo producto
router.post('/', async (req, res) => {
    try {
        const { nombre, descripcion, precio, categoria, disponible } = req.body;

        // Validar los campos obligatorios
        if (!nombre || precio === undefined || !categoria) {
            return res.status(400).json({
                error: 'Nombre, precio y categoría son obligatorios'
            });
        }

        const sql = `
            INSERT INTO productos
            (nombre, descripcion, precio, categoria, disponible)
            VALUES (?, ?, ?, ?, ?)
        `;

        const [resultado] = await db.query(sql, [
            nombre,
            descripcion || null,
            precio,
            categoria,
            disponible === undefined ? 1 : disponible
        ]);

        res.status(201).json({
            mensaje: 'Producto registrado correctamente',
            producto_id: resultado.insertId
        });

    } catch (error) {
        console.error('Error al registrar producto:', error);
        res.status(500).json({
            error: 'Error al registrar el producto'
        });
    }
});
module.exports = router;
