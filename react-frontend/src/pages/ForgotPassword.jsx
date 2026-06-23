import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../services/firebase/firebaseConfig';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const [error, setError] = useState('');

  const handleReset = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    
    if(email) {
      try {
        await sendPasswordResetEmail(auth, email);
        setMessage('A password reset link has been sent to ' + email);
      } catch (err) {
        if (err.code === 'auth/user-not-found') {
          setError('No account found with this email.');
        } else {
          setError(err.message);
        }
      }
    }
  };

  return (
    <div style={{ background: 'url(/assets/parkngo_aesthetic_parking_1777045938106_1777055435530.png) center/cover no-repeat fixed', position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(4, 9, 20, 0.9)', backdropFilter: 'blur(10px)', zIndex: 0 }}></div>
      
      <div className="auth-container" style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '420px', padding: '2rem' }}>
        <div className="auth-card glass-panel" style={{ padding: '2.5rem' }}>
          <div className="auth-header" style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div className="brand-icon" style={{ margin: '0 auto 1.5rem auto' }}>P</div>
            <h1 className="text-gradient" style={{ fontSize: '2rem' }}>Reset Password</h1>
            <p className="text-muted">Enter your email to receive reset instructions</p>
          </div>

          {message && <div style={{ color: '#10B981', background: 'rgba(16, 185, 129, 0.1)', padding: '0.75rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid rgba(16, 185, 129, 0.3)', marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.85rem' }}>{message}</div>}
          {error && <div style={{ color: 'var(--danger)', background: 'rgba(239, 68, 68, 0.1)', padding: '0.75rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid rgba(239, 68, 68, 0.3)', marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.85rem' }}>{error}</div>}

          <form onSubmit={handleReset}>
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input type="email" placeholder="name@example.com" required value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--glass-border)', padding: '0.8rem 1rem 0.8rem 2.8rem', borderRadius: 'var(--border-radius-md)', color: 'white', boxSizing: 'border-box' }} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}>
              <span>Send Reset Email</span>
            </button>
          </form>

          <div className="auth-footer" style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Remember your password? <Link to="/login" style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>Back to Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
