import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(form.username, form.password);
      nav('/');
    } catch (err) {
      alert(err.response?.data?.detail || 'Ошибка входа');
    }
  };

  return (
    <form className="form-box" onSubmit={submit}>
      <h2>Вход</h2>
      <input name="username" placeholder="Логин" value={form.username} onChange={change} required />
      <input name="password" type="password" placeholder="Пароль" value={form.password} onChange={change} required />
      <button type="submit">Войти</button>
    </form>
  );
}