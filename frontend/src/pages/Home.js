import { useEffect, useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [myVotes, setMyVotes] = useState({}); 
console.log('posts loaded:', posts);
  useEffect(() => {
  api.get('/posts/').then(res => {
    setPosts(res.data);
    const votes = {};
    res.data.forEach(p => {
      const like = p.likes?.find(l => l.is_mine);
      votes[p.id] = like ? like.value : null;
    });
    setMyVotes(votes);
  }).catch(console.error);
}, []);

  const vote = async (postId, value) => {
  const old = myVotes[postId];
  const newVal = old === value ? null : value;

  console.log('⬅ old:', old, 'value:', value, 'newVal:', newVal); // ✅ отладка

  const { data } = await api.post(`/posts/${postId}/like/`, { value: newVal });
  console.log('➡ server response:', data);

  setPosts(prev =>
    prev.map(p =>
      p.id === postId
        ? { ...p, likes_count: data.likes_count, dislikes_count: data.dislikes_count }
        : p
    )
  );

  setMyVotes({ ...myVotes, [postId]: data.my_vote });
};

  const [commentText, setCommentText] = useState({});
  const sendComment = async (postId) => {
    const text = commentText[postId];
    if (!text) return;
    await api.post(`/posts/${postId}/comment/`, { text });
    setPosts(posts.map(p =>
      p.id === postId
        ? { ...p, comments: [...p.comments, { user: { username: 'я' }, text }] }
        : p
    ));
    setCommentText({ ...commentText, [postId]: '' });
  };

  return (
    <div className="container page">
      <h2>Лента постов</h2>

      <div className="posts">
        {posts.map(post => (
          <div className="post-card" key={post.id}>
            {post.image && <img src={post.image} alt={post.title} />}
            <div className="info">
              <h3>{post.title}</h3>
              <p>{post.content}</p>
              <small>Автор: <Link to={`/users/${post.author.username}`}>{post.author.username}</Link></small>

              <div className="vote-bar">
                <button
                  className={myVotes[post.id] === true ? 'active' : ''}
                  onClick={() => vote(post.id, true)}
                >❤️ {post.likes_count}</button>

                <button
                  className={myVotes[post.id] === false ? 'active' : ''}
                  onClick={() => vote(post.id, false)}
                >👎 {post.dislikes_count}</button>

                <span className="comment-icon">💬 {post.comments.length}</span>
              </div>

              <div className="comment-box">
                <input
                  placeholder="Комментарий"
                  value={commentText[post.id] || ''}
                  onChange={e => setCommentText({ ...commentText, [post.id]: e.target.value })}
                />
                <button onClick={() => sendComment(post.id)}>Отправить</button>
              </div>

              <ul className="comment-list">
                {post.comments.map((c, i) => (
                  <li key={i}><b>{c.user.username}:</b> {c.text}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}