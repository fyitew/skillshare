import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Register() {
  const nav = useNavigate();
  const { register } = useContext(AuthContext);

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    password2: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (form.password !== form.password2) {
      setError('Пароли не совпадают');
      return false;
    }
    if (form.password.length < 4) {
      setError('Пароль минимум 4 символа');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await register(form);       
      nav('/');                  
    } catch (err) {
      const msg = err.response?.data?.username ||
                  err.response?.data?.email ||
                  err.response?.data?.detail ||
                  'Ошибка регистрации';
      setError(msg);
    }
  };

  return (
    <form className="form-box" onSubmit={handleSubmit}>
      <h2>Регистрация</h2>

      {error && <div className="error">{error}</div>}

      <input
        name="username"
        placeholder="Логин"
        value={form.username}
        onChange={handleChange}
        minLength={3}
        required
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <input
        name="password"
        type="password"
        placeholder="Пароль"
        value={form.password}
        onChange={handleChange}
        required
      />

      <input
        name="password2"
        type="password"
        placeholder="Повторите пароль"
        value={form.password2}
        onChange={handleChange}
        required
      />

      <button type="submit">Создать аккаунт</button>
    </form>
  );
}