import React, { useEffect, useState } from 'react';
import { Bookings, Pets } from '../api';
import { Link } from 'react-router-dom';
import AnimatedPage from '../components/AnimatedPage';
import { BlockSkeleton } from '../components/Skeleton';

export default function Dashboard({ user }) {
  const [bks, setBks] = useState([]);
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    Promise.all([
      Bookings.list().then(setBks).catch(()=>console.error('No bookings')),
      !user.is_walker ? Pets.list().then(setPets).catch(()=>console.error('No pets')) : Promise.resolve()
    ]).finally(() => setLoading(false));
  }, [user]);

  if (!user) return <div style={{padding: 40}}>Please log in.</div>;

  if (user.is_walker) {
    return (
      <AnimatedPage className="page active wdash-wrap">
        <div className="dash-header">
          <div className="dash-greeting"><h2 className="page-heading">Walker Dashboard 🦮</h2><p className="page-sub">{user.name}</p></div>
        </div>
        <div className="wdash-grid">
          <div className="card-block">
            <h3>Assigned Bookings</h3>
            {loading ? <BlockSkeleton lines={2} height="60px" /> : 
             bks.length ? bks.map(b => (
               <div className="booking-row" key={b._id}>
                 <div className="booking-avatar">🐕</div>
                 <div className="booking-info">
                   <strong>{b.pet.name} ({b.owner.name})</strong>
                   <span>{b.date} · {b.duration} min</span>
                 </div>
                 <span className={`status-badge badge-${b.status.toLowerCase()}`}>{b.status}</span>
               </div>
            )) : <p style={{color:'var(--txt3)', fontSize:13, padding:'20px 0', textAlign:'center'}}>No assigned bookings yet.</p>}
          </div>
        </div>
      </AnimatedPage>
    );
  }

  // Owner Dashboard
  return (
    <AnimatedPage className="page active dash-wrap">
      <div className="dash-header" style={{display:'flex', justifyContent:'space-between', width:'100%'}}>
        <div><h2 className="page-heading">Good morning 👋</h2><p className="page-sub">Here's everything happening with your pets today.</p></div>
        <div style={{textAlign:'right'}}><div style={{fontFamily:'Outfit, sans-serif', fontSize:18, fontWeight:800}}>Today</div></div>
      </div>
      <div className="stats-grid">
        <div className="stat-card"><div className="stat-label">Active Bookings</div><div className="stat-val">{bks.length}</div></div>
        <div className="stat-card"><div className="stat-label">My Pets</div><div className="stat-val">{pets.length}</div></div>
      </div>
      <div className="dash-grid" style={{display:'grid', gridTemplateColumns:'2fr 1fr', gap:22}}>
        <div className="card-block">
          <h3>Upcoming Bookings <Link to="/bookings">See all →</Link></h3>
          {loading ? <BlockSkeleton lines={3} height="50px" /> :
           bks.length ? bks.map(b => (
            <div className="booking-row" key={b._id}>
              <div className="booking-avatar">🐕</div>
              <div className="booking-info">
                <strong>{b.pet.name} × {b.walker_id?.name || 'Pending'}</strong>
                <span>{b.date}</span>
              </div>
              <span className={`status-badge badge-${b.status.toLowerCase()}`}>{b.status}</span>
            </div>
          )) : <p style={{color:'var(--txt3)', fontSize:13, padding:'20px 0', textAlign:'center'}}>No upcoming bookings.</p>}
        </div>
        <div className="card-block">
          <h3>My Pets <Link to="/profile">Manage →</Link></h3>
          {loading ? <BlockSkeleton lines={2} height="50px" /> :
           pets.length ? pets.map(p => (
            <div className="pet-chip" key={p._id}>
              <div className="pet-emoji">🐕</div>
              <div className="pet-info"><strong>{p.name}</strong><span>{p.breed}</span></div>
            </div>
          )) : <p style={{color:'var(--txt3)', fontSize:13, padding:'20px 0', textAlign:'center'}}>No pets added.</p>}
        </div>
      </div>
    </AnimatedPage>
  );
}
