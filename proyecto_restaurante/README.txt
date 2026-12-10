PROYECTO RESTAURANTE - VERSIÓN REVISADA

IMPORTANTE:
- Este ZIP no incluye node_modules. Se instalan las dependencias una sola vez.
- La base de datos MySQL que ya tengas en XAMPP no se borra al reemplazar los archivos del proyecto.
- No ejecutes schema.sql sobre una base con datos sin hacer primero una copia de seguridad.

PASOS PARA ABRIR EL PROYECTO

1. Extrae la carpeta proyecto_restaurante.
2. Abre XAMPP y enciende Apache y MySQL.
3. Abre VS Code y abre la carpeta proyecto_restaurante completa.
4. Abre una terminal en VS Code y ejecuta:

   cd backend
   npm.cmd install
   npm.cmd start

5. La terminal debe mostrar:
   ARCHIVO pedidos.js CARGADO
   Servidor ejecutándose en http://localhost:3000

6. Prueba estas direcciones en el navegador:
   http://localhost:3000/
   http://localhost:3000/api/prueba-db
   http://localhost:3000/api/productos
   http://localhost:3000/api/pedidos/prueba

La última debe mostrar un JSON con el mensaje:
"La ruta de pedidos funciona correctamente."

PARA PROBAR UN PEDIDO
1. Entra a http://localhost:3000/
2. Agrega productos al carrito.
3. Continúa al formulario, completa los datos y confirma.
4. Comprueba en phpMyAdmin las tablas clientes y pedidos de restaurante_db.

CONFIGURACIÓN DE MYSQL
El archivo backend/.env está configurado para XAMPP por defecto:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=restaurante_db
DB_PORT=3306

Si tu usuario o contraseña de MySQL son diferentes, edita esos valores en backend/.env.
