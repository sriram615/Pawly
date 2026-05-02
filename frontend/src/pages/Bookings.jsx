import React, { useEffect, useState } from 'react';
import { Bookings } from '../api';
import AnimatedPage from '../components/AnimatedPage';
import { BlockSkeleton } from '../components/Skeleton';

export default function BookingsPage({ user }) {
  const [bks, setBks] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    if (user) Bookings.list().then(setBks).catch(()=>{}).finally(()=>setLoading(false));
  }, [user]);

  if (!user) return <div style={{padding:40, textAlign:'center'}}>Please log in to view your bookings.</div>;

  return (
    <AnimatedPage className="page active bookings-wrap">
      <h2 className="page-heading">My Bookings 📅</h2>
      <div className="tabs" style={{display:'flex', gap:8, marginBottom:20}}>
        <button className="ftab active" style={{padding:8, borderRadius:8, background:'var(--p)', color:'#fff', border:'none'}}>All</button>
      </div>
      <div>
        {loading ? <BlockSkeleton lines={4} height="80px" /> : 
         bks.length ? bks.map(b => (
          <div className="booking-card" key={b._id} style={{background:'#fff', margin:'0 0 14px', padding:20, borderRadius:16, border:'2px solid var(--border)'}}>
            <div style={{display:'flex', justifyContent:'space-between'}}>
              <div><strong>{b.pet.name}</strong></div>
              <span className={`status-badge badge-${b.status.toLowerCase()}`}>{b.status}</span>
            </div>
            <div style={{fontSize:13, color:'var(--txt3)', marginTop:10}}>{b.date} · {b.duration} mins</div>
          </div>
        )) : <p style={{textAlign:'center', padding:40}}>You have no bookings.</p>}
      </div>
    </AnimatedPage>
  );
}
