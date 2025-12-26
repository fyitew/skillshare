import { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

export default function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    if (image) formData.append('image', image);

    try {
      await api.post('/posts/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      nav('/');
    } catch (err) {
      alert('Ошибка при создании поста');
    }
  };

  return (
    <form className="form-box" onSubmit={handleSubmit}>
      <h2>Создать пост</h2>

      <input
        placeholder="Заголовок"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Текст поста"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
        rows={6}
        style={{ width: '100%', resize: 'vertical' }}
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <button type="submit">Опубликовать</button>
    </form>
  );
}