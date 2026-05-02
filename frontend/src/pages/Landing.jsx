import React from 'react';
import { Link } from 'react-router-dom';
import AnimatedPage from '../components/AnimatedPage';

export default function Landing() {
  return (
    <AnimatedPage className="page active">
      <section className="hero">
        <div className="hero-paw-bg">🐾🐾🐾🐾🐾🐾🐾🐾</div>
        <div className="hero-badge">🐾 A brand new way to walk your dog</div>
        <h1>Your dog deserves<br/>a <em>perfect</em> walk</h1>
        <p>Safe, subscription-powered, vet-friendly walks with India's top-rated dog walkers. Right from your sofa.</p>
        <div className="hero-ctas">
          <Link to="/auth"><button className="btn-primary">Book Your First Walk →</button></Link>
          <Link to="/walkers"><button className="btn-ghost">Meet Walkers 🐕</button></Link>
        </div>
      </section>

      <div className="section">
        <div className="section-label">Why PAWLY</div>
        <div className="section-title">Everything your pup needs,<br/>nothing they don't.</div>
        <div className="features-grid">
          <div className="feature-card"><div className="feat-icon">💰</div><h3>Smart Pricing Engine</h3><p>Dynamic pricing based on dog size, duration, time slot & special needs. Always fair, always transparent.</p></div>
          <div className="feature-card"><div className="feat-icon">📸</div><h3>Daily Photo Updates</h3><p>Receive cute photos and a detailed summary after every walk. Know exactly how much fun your pup had.</p></div>
          <div className="feature-card"><div className="feat-icon">🔄</div><h3>Walk Subscriptions</h3><p>Save up to 20% with 3×, 5×/week or daily plans. Auto-scheduled, auto-renewed, stress-free.</p></div>
          <div className="feature-card"><div className="feat-icon">❤️</div><h3>Special Needs Support</h3><p>Reactive, senior, or medically complex dogs. Our trained walkers handle them with extra care.</p></div>
          <div className="feature-card"><div className="feat-icon">⭐</div><h3>Verified Reviews</h3><p>Every review is linked to a real completed walk. No fake scores. Just honest feedback from real owners.</p></div>
          <div className="feature-card"><div className="feat-icon">🤖</div><h3>Smart Auto-Matching</h3><p>Our system matches your pet's needs, location, and schedule with the ideal walker automatically.</p></div>
        </div>
      </div>

      <div className="section" style={{paddingTop: 0}}>
        <div className="section-label">How It Works</div>
        <div className="section-title">Four steps to a <em>happier dog</em>.</div>
        <div className="steps">
          <div className="step"><div className="step-num">01</div><h3>Register</h3><p>Create your profile, add your dog's details and any special requirements.</p></div>
          <div className="step"><div className="step-num">02</div><h3>Find a Walker</h3><p>Filter by slot, location, capability. Pick the perfect match in seconds.</p></div>
          <div className="step"><div className="step-num">03</div><h3>Book & Relax</h3><p>Track your walker's status. Get real-time updates and adorable photo notes post-walk.</p></div>
          <div className="step"><div className="step-num">04</div><h3>Review & Repeat</h3><p>Leave a verified review, subscribe for regular walks, and save more each week.</p></div>
        </div>
      </div>

      <div className="cta-banner">
        <div>
          <h2>Ready to give your pup the best walks of their life?</h2>
          <p>Join pet owners who've made PAWLY the best decision for their dogs.</p>
        </div>
        <div style={{display:'flex',gap:12,flexShrink:0}}>
          <Link to="/auth"><button className="btn-white">Create Free Account</button></Link>
          <Link to="/walkers"><button className="btn-white-ghost">Browse Walkers</button></Link>
        </div>
      </div>

      <footer>© 2026 <strong>PAWLY</strong> — Built with love for dogs everywhere 🐾</footer>
    </AnimatedPage>
  );
}
