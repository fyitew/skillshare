import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((cfg) => {
  const t = localStorage.getItem('access');
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const orig = err.config;
    if (err.response?.status === 401 && !orig._retry) {
      orig._retry = true;
      try {
        const { data } = await axios.post(
          'http://localhost:8000/api/auth/refresh/',
          { refresh: localStorage.getItem('refresh') }
        );
        localStorage.setItem('access', data.access);
        return api(orig);
      } catch {
        localStorage.clear();
        window.location = '/login';
      }
    }
    return Promise.reject(err);
  }
);

export default api;