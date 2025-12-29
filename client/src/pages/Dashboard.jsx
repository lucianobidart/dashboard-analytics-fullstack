import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { analyticsAPI } from '../services/api';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, DollarSign, Activity, LogOut, Plus, Trash2, BarChart3 } from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [metrics, setMetrics] = useState([]);
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newMetric, setNewMetric] = useState({
    metricName: '',
    metricValue: '',
    category: 'revenue',
  });

  const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [metricsRes, statsRes] = await Promise.all([
        analyticsAPI.getAll(),
        analyticsAPI.getStats(),
      ]);
      setMetrics(metricsRes.data.metrics);
      setStats(statsRes.data.stats);
    } catch (error) {
      console.error('Error cargando datos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateMetric = async (e) => {
    e.preventDefault();
    try {
      await analyticsAPI.create({
        ...newMetric,
        metricValue: parseFloat(newMetric.metricValue),
      });
      setShowModal(false);
      setNewMetric({ metricName: '', metricValue: '', category: 'revenue' });
      loadData();
    } catch (error) {
      console.error('Error creando métrica:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Eliminar esta métrica?')) {
      try {
        await analyticsAPI.delete(id);
        loadData();
      } catch (error) {
        console.error('Error eliminando métrica:', error);
      }
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'revenue':
        return <DollarSign className="w-6 h-6" />;
      case 'users':
        return <Users className="w-6 h-6" />;
      case 'marketing':
        return <TrendingUp className="w-6 h-6" />;
      default:
        return <Activity className="w-6 h-6" />;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'revenue':
        return {
          bg: 'bg-gradient-to-br from-green-50 to-emerald-100',
          text: 'text-green-700',
          badge: 'bg-green-100 text-green-800',
          icon: 'bg-green-500'
        };
      case 'users':
        return {
          bg: 'bg-gradient-to-br from-blue-50 to-indigo-100',
          text: 'text-blue-700',
          badge: 'bg-blue-100 text-blue-800',
          icon: 'bg-blue-500'
        };
      case 'marketing':
        return {
          bg: 'bg-gradient-to-br from-purple-50 to-pink-100',
          text: 'text-purple-700',
          badge: 'bg-purple-100 text-purple-800',
          icon: 'bg-purple-500'
        };
      default:
        return {
          bg: 'bg-gradient-to-br from-gray-50 to-slate-100',
          text: 'text-gray-700',
          badge: 'bg-gray-100 text-gray-800',
          icon: 'bg-gray-500'
        };
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <div className="text-2xl font-semibold text-gray-700">Cargando...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-3 rounded-xl shadow-lg">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Dashboard Analytics
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Bienvenido, <span className="font-semibold text-gray-900">{user?.username}</span>
                </p>
              </div>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <LogOut size={20} />
              <span className="font-medium">Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => {
            const colors = getCategoryColor(stat.category);
            return (
              <div
                key={index}
                className={`${colors.bg} rounded-2xl shadow-xl p-6 transform hover:scale-105 transition-all duration-300 border border-white/50`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`${colors.icon} p-3 rounded-xl shadow-lg text-white`}>
                    {getCategoryIcon(stat.category)}
                  </div>
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold ${colors.badge} shadow-md`}>
                    {stat.category.toUpperCase()}
                  </span>
                </div>
                <h3 className={`text-3xl font-bold ${colors.text} mb-2`}>
                  {parseFloat(stat.avg_value).toLocaleString('es-ES', { maximumFractionDigits: 0 })}
                </h3>
                <p className="text-sm font-medium text-gray-600 mb-4">Promedio</p>
                <div className="flex justify-between text-xs font-semibold text-gray-600 bg-white/50 rounded-lg p-3">
                  <span>📉 Min: {parseFloat(stat.min_value).toLocaleString('es-ES', { maximumFractionDigits: 0 })}</span>
                  <span>📈 Max: {parseFloat(stat.max_value).toLocaleString('es-ES', { maximumFractionDigits: 0 })}</span>
                </div>
                <div className="mt-3 text-xs text-gray-500">
                  {stat.total_metrics} {stat.total_metrics === 1 ? 'métrica' : 'métricas'}
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Bar Chart */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-full"></div>
              Comparativa por Categoría
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stats}>
                <defs>
                  <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  </linearGradient>
                  <linearGradient id="colorMax" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.3}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="category" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                  }}
                />
                <Legend />
                <Bar dataKey="avg_value" fill="url(#colorAvg)" name="Promedio" radius={[8, 8, 0, 0]} />
                <Bar dataKey="max_value" fill="url(#colorMax)" name="Máximo" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-purple-500 to-pink-600 rounded-full"></div>
              Distribución de Métricas
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={stats}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ category, total_metrics }) => `${category}: ${total_metrics}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="total_metrics"
                >
                  {stats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Add Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-semibold"
          >
            <Plus size={20} />
            Nueva Métrica
          </button>
        </div>

        {/* Metrics Table */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-full"></div>
              Todas las Métricas
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Métrica</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Valor</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Categoría</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Fecha</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {metrics.map((metric) => {
                  const colors = getCategoryColor(metric.category);
                  return (
                    <tr key={metric.id} className="hover:bg-gray-50 transition-colors duration-150">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900">{metric.metric_name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-bold text-gray-900">
                          {parseFloat(metric.metric_value).toLocaleString('es-ES', { minimumFractionDigits: 2 })}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${colors.badge} shadow-sm`}>
                          {metric.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {new Date(metric.created_at).toLocaleDateString('es-ES')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <button
                          onClick={() => handleDelete(metric.id)}
                          className="flex items-center gap-1 px-3 py-1.5 text-red-600 hover:text-white hover:bg-red-600 rounded-lg font-medium transition-all duration-200"
                        >
                          <Trash2 size={16} />
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 transform animate-scaleIn">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Plus className="text-blue-600" />
              Nueva Métrica
            </h2>
            <form onSubmit={handleCreateMetric} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nombre de la Métrica
                </label>
                <input
                  type="text"
                  value={newMetric.metricName}
                  onChange={(e) => setNewMetric({ ...newMetric, metricName: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Ej: Ventas Enero"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Valor
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={newMetric.metricValue}
                  onChange={(e) => setNewMetric({ ...newMetric, metricValue: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Ej: 25000"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Categoría
                </label>
                <select
                  value={newMetric.category}
                  onChange={(e) => setNewMetric({ ...newMetric, category: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                >
                  <option value="revenue">💰 Revenue</option>
                  <option value="users">👥 Users</option>
                  <option value="marketing">📈 Marketing</option>
                  <option value="traffic">🚀 Traffic</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg font-semibold"
                >
                  Crear Métrica
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-xl hover:bg-gray-300 transition-all duration-200 font-semibold"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;