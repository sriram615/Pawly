import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Auth } from '../api';
import AnimatedPage from '../components/AnimatedPage';

export default function AuthPage({ onLogin }) {
  const [tab, setTab] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('owner');
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  const handleAuth = async () => {
    try {
      if (tab === 'login') {
        const res = await Auth.login(email, password);
        onLogin(res.user);
        toast.success(`Welcome back, ${res.user.name}! 🐾`);
        navigate('/dashboard');
      } else {
        await Auth.register({ name, email, phone, password, is_walker: role === 'walker' });
        const res = await Auth.login(email, password);
        onLogin(res.user);
        toast.success('Account created successfully! 🎉');
        navigate('/dashboard');
      }
    } catch(e) {
      toast.error(e.message || 'Authentication failed');
    }
  };

  return (
    <AnimatedPage className="page active" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 72px)' }}>
      <div className="auth-card">
        <h2>Welcome to PAWLY 🐾</h2>
        <p>Connect with verified dog walkers near you</p>
        <div className="auth-tabs">
          <button className={`auth-tab ${tab==='login'?'active':''}`} onClick={()=>setTab('login')}>Login</button>
          <button className={`auth-tab ${tab==='register'?'active':''}`} onClick={()=>setTab('register')}>Register</button>
        </div>

        {tab === 'login' ? (
          <div>
            <div className="form-group"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" /></div>
            <div className="form-group"><label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" /></div>
            <button className="btn-full" onClick={handleAuth}>Login & Go to Dashboard →</button>
          </div>
        ) : (
          <div>
            <div className="form-group"><label>Full Name</label><input type="text" value={name} onChange={e=>setName(e.target.value)} placeholder="John Doe" /></div>
            <div className="form-group"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="john@example.com" /></div>
            <div className="form-group"><label>Phone</label><input type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+919876543210" /></div>
            <div className="form-group"><label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Create strong password" /></div>
            <div className="form-group"><label>I am a</label></div>
            <div className="role-cards">
              <div className={`role-card ${role==='owner'?'selected':''}`} onClick={()=>setRole('owner')}><div className="role-icon">🐶</div><span>Pet Owner</span></div>
              <div className={`role-card ${role==='walker'?'selected':''}`} onClick={()=>setRole('walker')}><div className="role-icon">🦮</div><span>Walker</span></div>
            </div>
            <button className="btn-full" onClick={handleAuth}>Create Account →</button>
          </div>
        )}
      </div>
    </AnimatedPage>
  );
}
