import { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import api from '../api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);       
  const [loading, setLoading] = useState(true);

  const login = async (username, password) => {
  const { data: tokens } = await api.post('/auth/login/', { username, password });
  localStorage.setItem('access', tokens.access);
  localStorage.setItem('refresh', tokens.refresh);

  const { data: me } = await api.get('/users/me/');
  setUser(me);
};

const register = async (body) => {
  await api.post('/auth/register/', body);
  await login(body.username, body.password); 
};

  const logout = () => {
  localStorage.clear();
  setUser(null);
  window.location = '/login'; 
};

  useEffect(() => {
  (async () => {
    const refresh = localStorage.getItem('refresh');
    if (!refresh) {
      setLoading(false);
      return;
    }
    try {
      const { data } = await axios.post(
        'http://localhost:8000/api/auth/refresh/',
        { refresh }
      );
      localStorage.setItem('access', data.access);
      const res = await api.get('/users/me/');
      setUser(res.data);
    } catch {
      localStorage.clear();
      setUser(null);
    } finally {
      setLoading(false);
    }
  })();
}, []);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};