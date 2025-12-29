const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./config/database');

// Importar rutas
const authRoutes = require('./routes/authRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');

// Configuración
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 Dashboard Analytics API funcionando!',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      analytics: '/api/analytics',
      test: '/api/test-db'
    }
  });
});

// Ruta de prueba de base de datos
app.get('/api/test-db', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT COUNT(*) as total FROM users');
    res.json({ 
      success: true,
      message: 'Base de datos conectada',
      usuarios: rows[0].total
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Error de conexión',
      error: error.message 
    });
  }
});

// Rutas de la API
app.use('/api/auth', authRoutes);
app.use('/api/analytics', analyticsRoutes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});