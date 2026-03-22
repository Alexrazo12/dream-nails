import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

// Adjuntar token JWT automáticamente
api.interceptors.request.use(config => {
  const token = localStorage.getItem('dream_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Si el token expiró, limpiar sesión
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 403) {
      localStorage.removeItem('dream_token');
      window.location.href = '/admin/login';
    }
    return Promise.reject(err);
  }
);

export default api;
