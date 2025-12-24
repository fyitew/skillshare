import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Header from './components/Header';
import Home       from './pages/Home';
import Login      from './pages/Login';
import Register   from './pages/Register';
import CreatePost from './pages/CreatePost';
import Profile    from './pages/Profile';
import Admin      from './pages/Admin';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Header />
        <main className="page">
          <Routes>
            <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
            <Route path="/create-post" element={<PrivateRoute><CreatePost /></PrivateRoute>} />
            <Route path="/users/:username" element={<PrivateRoute><Profile /></PrivateRoute>} />
            <Route path="/admin" element={<PrivateRoute><Admin /></PrivateRoute>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
      </AuthProvider>
    </BrowserRouter>
  );
}
export default App;