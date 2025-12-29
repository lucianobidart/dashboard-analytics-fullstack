const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const { authMiddleware } = require('../middleware/auth');

// Todas las rutas requieren autenticación
router.use(authMiddleware);

// Crear nueva métrica
router.post('/', analyticsController.createMetric);

// Obtener todas las métricas del usuario
router.get('/', analyticsController.getMetrics);

// Obtener estadísticas
router.get('/stats', analyticsController.getStats);

// Obtener métricas por categoría
router.get('/category/:category', analyticsController.getMetricsByCategory);

// Actualizar métrica
router.put('/:id', analyticsController.updateMetric);

// Eliminar métrica
router.delete('/:id', analyticsController.deleteMetric);

module.exports = router;