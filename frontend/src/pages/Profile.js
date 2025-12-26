import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';

export default function Profile() {
  const { username } = useParams();
  const [user, setUser] = useState(null);
  const [userPosts, setUserPosts] = useState([]);

  useEffect(() => {
    api.get(`/users/${username}/`).then(res => setUser(res.data));
    api.get(`/posts/?author__username=${username}`).then(res => setUserPosts(res.data));
  }, [username]);

  if (!user) return <p className="container">Загрузка…</p>;

  return (
    <>
      <div className="profile-cover" style={{ background: `linear-gradient(120deg,var(--primary),var(--accent))` }} />

      <div className="profile-header container">
        <img className="profile-avatar" src={user.avatar_url || 'https://i.pravatar.cc/200?u=' + user.username} alt="avatar" />
        <div className="profile-info">
          <h1>{user.username}</h1>
          <p className="profile-email">{user.email}</p>
          <div className="profile-stats">
              <div><b>{user.post_count}</b> постов</div>
              <div><b>{user.total_likes || 0}</b> лайков</div>
              <div><b>{user.total_dislikes || 0}</b> дизлайков</div>
              <div className={user.is_online ? 'online' : 'offline'}>
                {user.is_online ? '🟢 онлайн' : `🔴 был в сети ${new Date(user.last_seen).toLocaleString()}`}
              </div>
            </div>
        </div>
      </div>

      <div className="container page">
        <h2>Посты {user.username}</h2>
        <div className="posts">
          {userPosts.map(p => (
            <div className="post-card" key={p.id}>
              {p.image && <img src={p.image} alt={p.title} />}
              <div className="info">
                <h3>{p.title}</h3>
                <p>{p.content}</p>
                <small>❤️ {p.likes_count} 👎 {p.dislikes_count} 💬 {p.comments.length}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
