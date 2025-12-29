# 📊 Dashboard Analytics Full-Stack

Sistema completo de analytics con autenticación JWT, gráficos interactivos y gestión de métricas en tiempo real.

## 🚀 Características

- ✅ **Autenticación JWT** - Registro y login seguros con bcrypt
- ✅ **Dashboard Interactivo** - Gráficos animados con Recharts
- ✅ **CRUD Completo** - Crear, leer, actualizar y eliminar métricas
- ✅ **Estadísticas en Tiempo Real** - Promedios, máximos y mínimos por categoría
- ✅ **Diseño Moderno** - UI responsiva con Tailwind CSS y gradientes
- ✅ **API RESTful** - Backend escalable con Node.js y Express

## 🛠️ Tecnologías

### Backend
- Node.js + Express.js
- MySQL
- JWT (JsonWebToken)
- Bcrypt
- CORS

### Frontend
- React 18 + Vite
- Tailwind CSS
- Recharts (gráficos)
- Axios
- React Router DOM
- Lucide React (iconos)

## 📦 Instalación

### Requisitos Previos
- Node.js 16+
- MySQL 8+

### 1. Clonar el repositorio
```bash
git clone https://github.com/lucianobidart/dashboard-analytics-fullstack.git
cd dashboard-analytics-fullstack
```

### 2. Configurar Backend
```bash
cd server
npm install
```

Crear archivo `.env` en la carpeta `server`:
```env
PORT=5000
DB_HOST=localhost
DB_PORT=3307
DB_USER=dashboard_user
DB_PASSWORD=1234
DB_NAME=dashboard_analytics
JWT_SECRET=tu_clave_secreta_super_segura_123
```

Crear base de datos en MySQL:
```sql
CREATE DATABASE IF NOT EXISTS dashboard_analytics;
USE dashboard_analytics;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'user') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE analytics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  metric_name VARCHAR(100) NOT NULL,
  metric_value DECIMAL(10,2) NOT NULL,
  category VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

Iniciar servidor backend:
```bash
npm run dev
```
El servidor estará en **http://localhost:5000**

### 3. Configurar Frontend

Abre otra terminal:
```bash
cd client
npm install
npm run dev
```
El frontend estará en **http://localhost:5173**

## 🎮 Uso

1. Abre **http://localhost:5173** en tu navegador
2. **Regístrate** con un nuevo usuario
3. **Inicia sesión**
4. Explora el dashboard:
   - ✨ Ver estadísticas por categoría con gráficos
   - ➕ Crear nuevas métricas
   - 📊 Visualizar gráficos de barras y pie charts
   - 🗑️ Eliminar métricas

## 🔐 API Endpoints

### Auth
- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/profile` - Obtener perfil del usuario autenticado

### Analytics (requieren autenticación)
- `GET /api/analytics` - Obtener todas las métricas del usuario
- `POST /api/analytics` - Crear nueva métrica
- `PUT /api/analytics/:id` - Actualizar métrica
- `DELETE /api/analytics/:id` - Eliminar métrica
- `GET /api/analytics/stats` - Obtener estadísticas agregadas
- `GET /api/analytics/category/:category` - Filtrar por categoría

## 📂 Estructura del Proyecto
```
dashboard-analytics-fullstack/
├── server/                  # Backend
│   ├── config/
│   │   └── database.js     # Configuración MySQL
│   ├── controllers/
│   │   ├── authController.js
│   │   └── analyticsController.js
│   ├── middleware/
│   │   └── auth.js         # Middleware JWT
│   ├── models/
│   │   ├── User.js
│   │   └── Analytics.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── analyticsRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── client/                  # Frontend
    ├── src/
    │   ├── components/
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   └── Dashboard.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── tailwind.config.js
    └── package.json
```

## 🎨 Características del Diseño

- 🌈 Gradientes modernos y colores vibrantes
- 💫 Animaciones suaves y transiciones
- 📱 Totalmente responsivo
- 🎯 Cards con hover effects
- 📊 Gráficos interactivos con tooltips
- 🔔 Modal animado para crear métricas

## 👨‍💻 Autor

**Luciano Bidart**
- GitHub: [@lucianobidart](https://github.com/lucianobidart)

## 📄 Licencia

MIT License - Este proyecto es de uso libre.

## 🤝 Contribuciones

Las contribuciones son bienvenidas:
1. Fork el proyecto
2. Crea tu rama (`git checkout -b feature/NuevaCaracteristica`)
3. Commit tus cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/NuevaCaracteristica`)
5. Abre un Pull Request

---

