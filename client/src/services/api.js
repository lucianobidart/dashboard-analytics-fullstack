import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Crear instancia de axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar el token a todas las peticiones
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getProfile: () => api.get('/auth/profile'),
};

// Analytics
export const analyticsAPI = {
  getAll: () => api.get('/analytics'),
  create: (data) => api.post('/analytics', data),
  update: (id, data) => api.put(`/analytics/${id}`, data),
  delete: (id) => api.delete(`/analytics/${id}`),
  getStats: () => api.get('/analytics/stats'),
  getByCategory: (category) => api.get(`/analytics/category/${category}`),
};

export default api;