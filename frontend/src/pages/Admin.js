import { useEffect, useState } from 'react';
import api from '../api';

export default function Admin() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get('/admin/users/')
      .then(res => setUsers(res.data))
      .catch(err => alert('Доступ запрещён'));
  }, []);

  return (
    <div className="container page">
      <h2>Админ-панель</h2>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #ccc' }}>
            <th>Имя</th>
            <th>Email</th>
            <th>Постов</th>
            <th>Статус</th>
            <th>Последний вход</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.post_count}</td>
              <td>{u.is_online ? '🟢 онлайн' : '🔴 оффлайн'}</td>
              <td>{new Date(u.last_seen).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}