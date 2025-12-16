import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import RedirectHandler from './pages/RedirectHandler';
import { AuthState, User, UserRole } from './types';
import { getCurrentUser, logoutUser } from './services/storage';

// Wrapper to pass navigation props
const HomeWrapper = () => {
  const { pathname } = useLocation();
  // We can't use useNavigate inside the component definition if we are inside Router
  // But we are rendering inside Routes.
  // Actually, standard Link or useNavigate hook is better.
  // For simplicity with the provided template, I'll just use hrefs or custom navigation inside components via hook.
  return <Home onNavigate={(path) => window.location.hash = path} />;
};

const RedirectRoute = () => {
    const { slug } = useParams();
    return <RedirectHandler alias={slug || ''} />;
};

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({
    user: null,
    isAuthenticated: false
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setAuth({ user, isAuthenticated: true });
    }
    setIsLoading(false);
  }, []);

  const handleLoginSuccess = (user: User) => {
    setAuth({ user, isAuthenticated: true });
  };

  const handleLogout = () => {
    logoutUser();
    setAuth({ user: null, isAuthenticated: false });
    window.location.hash = '/';
  };

  const refreshUser = () => {
      const user = getCurrentUser();
      if(user) setAuth({ user, isAuthenticated: true });
  }

  if (isLoading) return <div className="flex h-screen items-center justify-center">Cargando Bity.pw...</div>;

  return (
    <HashRouter>
        {/* Render Navbar only if not handling a redirect */}
       <Routes>
           <Route path="/r/:slug" element={null} />
           <Route path="*" element={
               <Navbar 
                user={auth.user} 
                onLogout={handleLogout} 
                onNavigate={(path) => window.location.hash = path} 
               />
           } />
       </Routes>

      <div className="w-full">
        <Routes>
          <Route path="/" element={auth.isAuthenticated ? <Navigate to="/dashboard" /> : <HomeWrapper />} />
          
          <Route path="/login" element={
            auth.isAuthenticated ? <Navigate to="/dashboard" /> : <Login onLoginSuccess={handleLoginSuccess} />
          } />
          
          <Route path="/register" element={
            auth.isAuthenticated ? <Navigate to="/dashboard" /> : <Register onLoginSuccess={handleLoginSuccess} />
          } />
          
          <Route path="/dashboard" element={
            auth.isAuthenticated ? 
                <Dashboard user={auth.user!} onRefreshUser={refreshUser} /> 
                : <Navigate to="/login" />
          } />
          
          <Route path="/admin" element={
            auth.isAuthenticated && auth.user?.role === UserRole.ADMIN ? 
                <Admin /> 
                : <Navigate to="/dashboard" />
          } />

          {/* Redirect Handler Route */}
          <Route path="/r/:slug" element={<RedirectRoute />} />
        </Routes>
      </div>
    </HashRouter>
  );
};

export default App;
