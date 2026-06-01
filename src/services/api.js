import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://api.voyageoptima.com/v1',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
    }
    return Promise.reject(error);
  }
);

export default api;

// API service functions
export const voyageService = {
  getVoyages: () => api.get('/voyages'),
  getVoyage: (id) => api.get(`/voyages/${id}`),
  createVoyage: (data) => api.post('/voyages', data),
  optimizeRoute: (data) => api.post('/routes/optimize', data),
  compareRoutes: (data) => api.post('/routes/compare', data),
};

export const weatherService = {
  getForecasts: (params) => api.get('/weather/forecasts', { params }),
  getAlerts: (region) => api.get(`/weather/alerts/${region}`),
  getWindLayer: (params) => api.get('/weather/wind', { params }),
  getWaveLayer: (params) => api.get('/weather/waves', { params }),
  getCurrentLayer: (params) => api.get('/weather/currents', { params }),
};

export const vesselService = {
  getVessels: () => api.get('/vessels'),
  getVessel: (id) => api.get(`/vessels/${id}`),
  updateVessel: (id, data) => api.put(`/vessels/${id}`, data),
};
