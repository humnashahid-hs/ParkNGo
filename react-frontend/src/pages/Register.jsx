import React, { useState } from 'react';
import { User, Mail, Lock, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../services/firebase/firebaseConfig';

export default function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match!');
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, 'users', userCredential.user.uid), {
        uid: userCredential.user.uid,
        name: fullName,
        email: email,
        role: 'user', // Default role
        createdAt: serverTimestamp()
      });
      navigate('/login?registered=true');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ background: 'url(https://images.unsplash.com/photo-1590674899484-d5640e854abe?q=80&w=2067&auto=format&fit=crop) center/cover no-repeat fixed', position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(4, 9, 20, 0.65)', backdropFilter: 'blur(5px)', zIndex: 0 }}></div>
      
      <div className="auth-container" style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '420px', padding: '1.5rem' }}>
        <div className="auth-card glass-panel" style={{ padding: '2rem' }}>
          <div className="auth-header" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div className="brand-icon" style={{ margin: '0 auto 1rem auto', width: '40px', height: '40px', fontSize: '1.2rem', lineHeight: '40px' }}>P</div>
            <h1 className="text-gradient" style={{ fontSize: '2rem' }}>Create Account</h1>
            <p className="text-muted">Join Mall of Sialkot ParkNGo</p>
          </div>

          {error && <div style={{ color: '#ff8080', background: 'rgba(239, 68, 68, 0.1)', padding: '0.75rem', borderRadius: 'var(--border-radius-sm)', border: '1px solid rgba(239, 68, 68, 0.3)', marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.85rem' }}>{error}</div>}

          <form onSubmit={handleRegister}>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input type="text" placeholder="Enter your full name" required value={fullName} onChange={e => setFullName(e.target.value)} style={{ width: '100%', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--glass-border)', padding: '0.7rem 1rem 0.7rem 2.6rem', borderRadius: 'var(--border-radius-md)', color: 'white', boxSizing: 'border-box', fontSize: '0.9rem' }} />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input type="email" placeholder="name@example.com" required value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--glass-border)', padding: '0.7rem 1rem 0.7rem 2.6rem', borderRadius: 'var(--border-radius-md)', color: 'white', boxSizing: 'border-box', fontSize: '0.9rem' }} />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input type="password" placeholder="Min. 8 characters" required minLength="8" value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--glass-border)', padding: '0.7rem 1rem 0.7rem 2.6rem', borderRadius: 'var(--border-radius-md)', color: 'white', boxSizing: 'border-box', fontSize: '0.9rem' }} />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Confirm Password</label>
              <div style={{ position: 'relative' }}>
                <ShieldCheck size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input type="password" placeholder="Repeat your password" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} style={{ width: '100%', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--glass-border)', padding: '0.7rem 1rem 0.7rem 2.6rem', borderRadius: 'var(--border-radius-md)', color: 'white', boxSizing: 'border-box', fontSize: '0.9rem' }} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.8rem', fontSize: '1rem' }}>
              <span>Create Account</span>
            </button>
          </form>

          <div className="auth-footer" style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
