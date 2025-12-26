import { Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function StaffRoute({ children }) {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <p className="container">Загрузка…</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (!user.is_staff) return <Navigate to="/" replace />;

  return children;
}