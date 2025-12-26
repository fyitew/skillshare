import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import StaffRoute from './components/StaffRoute';
import Header from './components/Header';
import Home       from './pages/Home';
import Login      from './pages/Login';
import Register   from './pages/Register';
import CreatePost from './pages/CreatePost';
import Profile    from './pages/Profile';
import Admin      from './pages/Admin';


console.log('Home:', Home);
console.log('Login:', Login);
console.log('Register:', Register);
console.log('CreatePost:', CreatePost);
console.log('Profile:', Profile);
console.log('Admin:', Admin);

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
            <Route path="/system/panel" element={
                           <StaffRoute>
                             <Admin />
                           </StaffRoute>
                         } />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
      </AuthProvider>
    </BrowserRouter>
  );
}
export default App;