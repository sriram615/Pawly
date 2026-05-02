import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  const loc = useLocation();

  return (
    <nav>
      <Link to="/" className="nav-logo" style={{ textDecoration: 'none' }}>
        <div className="nav-logo-icon">🐾</div>PAWLY
      </Link>
      <div className="nav-links">
        <Link to="/" className={loc.pathname === '/' ? 'active' : ''}><button>Home</button></Link>
        <Link to="/dashboard" className={loc.pathname === '/dashboard' ? 'active' : ''}><button>Dashboard</button></Link>
        <Link to="/walkers" className={loc.pathname === '/walkers' ? 'active' : ''}><button>Services</button></Link>
        <Link to="/bookings" className={loc.pathname === '/bookings' ? 'active' : ''}><button>Track</button></Link>
        <Link to="/profile" className={loc.pathname === '/profile' ? 'active' : ''}><button>Profile</button></Link>
      </div>
      <div>
        {user ? (
          <button className="nav-cta" onClick={onLogout} style={{background: '#c00'}}>Log Out ({user.name})</button>
        ) : (
          <Link to="/auth"><button className="nav-cta">Sign In</button></Link>
        )}
      </div>
    </nav>
  );
}
