import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import AuthPage from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Walkers from './pages/Walkers';
import Bookings from './pages/Bookings';
import Profile from './pages/Profile';
import { Auth } from './api';
import { BlockSkeleton } from './components/Skeleton';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    Auth.check()
      .then(res => {
        if (res.user) setUser(res.user);
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = async () => {
    try {
      await Auth.logout();
    } catch(e) {}
    setUser(null);
    navigate('/');
  };

  if (loading) return <div style={{padding: 40, maxWidth: 1200, margin: '0 auto'}}><BlockSkeleton lines={4} height="80px" /></div>;

  const ProtectedRoute = ({ children }) => {
    if (!user) {
      toast.error("Please login to access this page.", { id: 'auth-redirect' });
      return <Navigate to="/auth" replace />;
    }
    return children;
  };

  return (
    <>
      <Navbar user={user} onLogout={handleLogout} />
      <div className="page-content">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Landing />} />
            <Route path="/auth" element={<AuthPage onLogin={setUser} />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard user={user} /></ProtectedRoute>} />
            <Route path="/walkers" element={<ProtectedRoute><Walkers /></ProtectedRoute>} />
            <Route path="/bookings" element={<ProtectedRoute><Bookings user={user} /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile user={user} /></ProtectedRoute>} />
          </Routes>
        </AnimatePresence>
      </div>
    </>
  );
}
