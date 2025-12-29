const Analytics = require('../models/Analytics');

// Crear nueva métrica
exports.createMetric = async (req, res) => {
  try {
    const { metricName, metricValue, category } = req.body;
    const userId = req.user.id;

    // Validaciones
    if (!metricName || metricValue === undefined || !category) {
      return res.status(400).json({
        success: false,
        message: 'Todos los campos son requeridos'
      });
    }

    const metricId = await Analytics.create(userId, metricName, metricValue, category);

    res.status(201).json({
      success: true,
      message: 'Métrica creada exitosamente',
      metricId
    });
  } catch (error) {
    console.error('Error creando métrica:', error);
    res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

// Obtener todas las métricas del usuario
exports.getMetrics = async (req, res) => {
  try {
    const userId = req.user.id;
    const metrics = await Analytics.findByUserId(userId);

    res.json({
      success: true,
      count: metrics.length,
      metrics
    });
  } catch (error) {
    console.error('Error obteniendo métricas:', error);
    res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

// Obtener métricas por categoría
exports.getMetricsByCategory = async (req, res) => {
  try {
    const userId = req.user.id;
    const { category } = req.params;

    const metrics = await Analytics.findByCategory(userId, category);

    res.json({
      success: true,
      category,
      count: metrics.length,
      metrics
    });
  } catch (error) {
    console.error('Error obteniendo métricas por categoría:', error);
    res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

// Obtener estadísticas
exports.getStats = async (req, res) => {
  try {
    const userId = req.user.id;
    const stats = await Analytics.getStats(userId);

    res.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('Error obteniendo estadísticas:', error);
    res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

// Actualizar métrica
exports.updateMetric = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { metricValue } = req.body;

    if (metricValue === undefined) {
      return res.status(400).json({
        success: false,
        message: 'El valor de la métrica es requerido'
      });
    }

    const updated = await Analytics.update(id, userId, metricValue);

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Métrica no encontrada o no tienes permiso'
      });
    }

    res.json({
      success: true,
      message: 'Métrica actualizada exitosamente'
    });
  } catch (error) {
    console.error('Error actualizando métrica:', error);
    res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};

// Eliminar métrica
exports.deleteMetric = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const deleted = await Analytics.delete(id, userId);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Métrica no encontrada o no tienes permiso'
      });
    }

    res.json({
      success: true,
      message: 'Métrica eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error eliminando métrica:', error);
    res.status(500).json({
      success: false,
      message: 'Error en el servidor'
    });
  }
};