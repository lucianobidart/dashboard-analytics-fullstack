const db = require('../config/database');

class Analytics {
  static async create(userId, metricName, metricValue, category) {
    const [result] = await db.query(
      'INSERT INTO analytics (user_id, metric_name, metric_value, category) VALUES (?, ?, ?, ?)',
      [userId, metricName, metricValue, category]
    );
    return result.insertId;
  }

  static async findByUserId(userId) {
    const [rows] = await db.query(
      'SELECT * FROM analytics WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    return rows;
  }

  static async findByCategory(userId, category) {
    const [rows] = await db.query(
      'SELECT * FROM analytics WHERE user_id = ? AND category = ? ORDER BY created_at DESC',
      [userId, category]
    );
    return rows;
  }

  static async getStats(userId) {
    const [rows] = await db.query(
      `SELECT 
        category,
        COUNT(*) as total_metrics,
        AVG(metric_value) as avg_value,
        MAX(metric_value) as max_value,
        MIN(metric_value) as min_value
      FROM analytics 
      WHERE user_id = ? 
      GROUP BY category`,
      [userId]
    );
    return rows;
  }

  static async delete(id, userId) {
    const [result] = await db.query(
      'DELETE FROM analytics WHERE id = ? AND user_id = ?',
      [id, userId]
    );
    return result.affectedRows > 0;
  }

  static async update(id, userId, metricValue) {
    const [result] = await db.query(
      'UPDATE analytics SET metric_value = ? WHERE id = ? AND user_id = ?',
      [metricValue, id, userId]
    );
    return result.affectedRows > 0;
  }
}

module.exports = Analytics;