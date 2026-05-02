import React, { useEffect, useState } from 'react';
import { Walkers } from '../api';
import AnimatedPage from '../components/AnimatedPage';
import { BlockSkeleton } from '../components/Skeleton';

export default function WalkersPage() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { Walkers.list().then(setList).catch(()=>{}).finally(()=>setLoading(false)); }, []);

  return (
    <AnimatedPage className="page active walkers-wrap">
      <div className="dash-header"><h2 className="page-heading">Find a Walker 🦮</h2></div>
      <div className="filter-bar" style={{display:'flex', gap:10, marginBottom:20}}>
        <input type="date" className="form-group" style={{padding:8}} />
        <button className="btn-primary" style={{padding:'8px 16px'}}>Search</button>
      </div>
      <div className="walkers-list">
        {loading ? <BlockSkeleton lines={3} height="80px" /> : 
         list.length ? list.map(w => (
          <div className="walker-card" key={w._id}>
            <div className="walker-avatar" style={{width:48,height:48,background:'var(--p)',color:'#fff',borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center'}}>{w.user_id?.name?.charAt(0)}</div>
            <div style={{flex:1}}>
              <div className="walker-name">{w.user_id?.name}</div>
              <div className="walker-bio">{w.bio || 'Professional dog walker'}</div>
            </div>
          </div>
        )) : <p style={{textAlign:'center', padding:40}}>No walkers found, or using search filter above.</p>}
      </div>
    </AnimatedPage>
  );
}
