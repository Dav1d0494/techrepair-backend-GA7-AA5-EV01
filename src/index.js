// Archivo principal del servidor
// Inicializa la aplicación Express y configura los middlewares

const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/database');

// Configurar variables de entorno
dotenv.config();

// Inicializar aplicación Express
const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Conexión a la base de datos
connectDB();

// Rutas de usuarios (registro e inicio de sesión)
const userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);

// Puerto del servidor
const PORT = process.env.PORT || 3000;

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});