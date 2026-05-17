const express = require('express');
const dotenv = require('dotenv');
const conectarDB = require('./config/db');

// Configuración
dotenv.config();
const app = express();

// Conectar a la BD
// conectarDB(); // Nota: Si estás usando el pool de MySQL, asegúrate de que esto no choque, o coméntalo si manejas la conexión directo en el pool.

// Middlewares
app.use(express.json());

//IMPORTACIONES
const authRoutes = require('./routes/auth');
const empleadosRoutes = require('./routes/empleados');
app.use(express.static('public'));

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/empleados', empleadosRoutes); // Esta es la línea 27 que fallaba

// Puerto para probar
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});