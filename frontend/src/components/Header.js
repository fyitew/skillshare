import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Header() {
  const { user, logout } = useContext(AuthContext);
  return (
    <header className="header">
      <div className="container wrap">
        <Link to="/"><h1>SkillShare</h1></Link>
        <nav>
            {user?.is_staff && (
              <Link to="/system/panel" style={{ marginLeft: 12 }}>Админ-панель</Link>
            )}
          {user ? (
            <>

              <Link to="/create-post">Создать</Link>
              <Link to={`/users/${user.username}`}>Профиль</Link>
              <button onClick={logout} style={{marginLeft:12}}>Выйти</button>
            </>
          ) : (
            <>
              <Link to="/login">Войти</Link>
              <Link to="/register">Регистрация</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}