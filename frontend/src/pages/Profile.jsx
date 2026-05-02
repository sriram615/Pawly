import React from 'react';
import AnimatedPage from '../components/AnimatedPage';

export default function Profile({ user }) {
  if (!user) return <div style={{padding:40, textAlign:'center'}}>Please log in.</div>;

  return (
    <AnimatedPage className="page active profile-wrap">
      <div className="profile-hero" style={{display:'flex', alignItems:'center', gap:24, background:'#fff', padding:30, borderRadius:24, border:'2px solid var(--border)'}}>
        <div className="profile-avatar-big" style={{width:80,height:80,background:'var(--p)',color:'#fff',borderRadius:20,display:'flex',alignItems:'center',justifyContent:'center',fontSize:32}}>
          {user.name?.charAt(0)}
        </div>
        <div className="profile-meta">
          <h2 style={{fontSize:24, fontWeight:800}}>{user.name}</h2>
          <p style={{color:'var(--txt3)'}}>{user.email}</p>
          <span className="role-pill" style={{display:'inline-block', padding:'4px 12px', background:'var(--bg2)', borderRadius:99, fontSize:12, fontWeight:700, marginTop:8}}>
            {user.is_walker ? 'Walker' : 'Owner'}
          </span>
        </div>
      </div>
      
      <div className="profile-section" style={{marginTop:30}}>
        <h3>Personal Info</h3>
        <div className="profile-form-grid" style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, marginTop:16}}>
          <div className="form-group"><label>Full Name</label><input type="text" defaultValue={user.name} /></div>
          <div className="form-group"><label>Email</label><input type="email" defaultValue={user.email} /></div>
        </div>
      </div>
    </AnimatedPage>
  );
}
