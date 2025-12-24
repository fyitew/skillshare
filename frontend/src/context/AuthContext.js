import { createContext, useState, useEffect } from 'react';
import api from '../api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);       
  const [loading, setLoading] = useState(true);

  const login = async (username, password) => {
    const { data } = await api.post('/auth/login/', { username, password });
    localStorage.setItem('access', data.access);
    localStorage.setItem('refresh', data.refresh);
    setUser({ username });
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
      try {
        const { data } = await api.get('/users/me/'); 
        setUser(data);
      } catch {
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