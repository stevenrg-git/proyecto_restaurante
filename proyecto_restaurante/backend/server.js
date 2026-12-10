const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const db = require('./config/db');
const productosRoutes = require('./routes/productos');
const pedidosRoutes = require('./routes/pedidos');

const app = express();

app.use(cors());
app.use(express.json());

// Archivos del frontend
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Rutas de la API
app.use('/api/productos', productosRoutes);
app.use('/api/pedidos', pedidosRoutes);

// Comprobar conexión con MySQL
app.get('/api/prueba-db', async (req, res) => {
    try {
        const [resultado] = await db.query(
            'SELECT DATABASE() AS nombre_base'
        );

        res.json({
            mensaje: 'Conexión con MySQL exitosa',
            base_de_datos: resultado[0].nombre_base
        });
    } catch (error) {
        console.error('Error de conexión:', error.message);
        res.status(500).json({
            mensaje: 'Error al conectar con MySQL',
            error: error.message
        });
    }
});

// Página principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

// Respuesta JSON para rutas API inexistentes (SIEMPRE al final)
app.use('/api', (req, res) => {
    res.status(404).json({
        mensaje: 'La ruta solicitada no existe.',
        ruta: req.originalUrl
    });
});

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
    console.log('ARCHIVO pedidos.js CARGADO');
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
