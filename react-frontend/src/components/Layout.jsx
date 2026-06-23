import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ParkingCircle, 
  Calendar, 
  CreditCard, 
  MessageSquare, 
  LogOut 
} from 'lucide-react';
import { signOut } from 'firebase/auth';
import { auth, db } from '../services/firebase/firebaseConfig';
import { doc, onSnapshot } from 'firebase/firestore';

export default function Layout({ children }) {
  const navigate = useNavigate();
  const [username, setUsername] = React.useState('');
  const [loadingUser, setLoadingUser] = React.useState(true);

  React.useEffect(() => {
    let docUnsubscribe = null;

    const authUnsubscribe = auth.onAuthStateChanged((user) => {
      // Clean up any previous Firestore listener
      if (docUnsubscribe) docUnsubscribe();

      if (user) {
        // Real-time listener on the user document
        const userDocRef = doc(db, 'users', user.uid);
        docUnsubscribe = onSnapshot(
          userDocRef,
          (snap) => {
            if (snap.exists()) {
              setUsername(snap.data().name || 'User');
            } else {
              setUsername('User');
            }
            setLoadingUser(false);
          },
          (error) => {
            console.error('Error listening to user doc:', error);
            setUsername('User');
            setLoadingUser(false);
          }
        );
      } else {
        setUsername('');
        setLoadingUser(false);
      }
    });

    return () => {
      authUnsubscribe();
      if (docUnsubscribe) docUnsubscribe();
    };
  }, []);

  const handleLogout = async (e) => {
    e.preventDefault();
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    if (confirmLogout) {
      try {
        await signOut(auth);
        navigate('/login');
      } catch (error) {
        console.error("Error signing out: ", error);
        alert("Failed to log out. Please try again.");
      }
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar glass-panel">
        <div className="brand">
          <div className="brand-icon">P</div>
          <h2 className="text-gradient">ParkNGo</h2>
        </div>

        <nav className="nav-menu">
          <NavLink to="/dashboard" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/parking-slots" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <ParkingCircle size={20} />
            <span>Parking Slots</span>
          </NavLink>
          <NavLink to="/booking" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <Calendar size={20} />
            <span>Booking</span>
          </NavLink>
          <NavLink to="/payment" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <CreditCard size={20} />
            <span>Payment</span>
          </NavLink>
          <NavLink to="/ai-chatbot" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <MessageSquare size={20} />
            <span>AI Chatbot</span>
          </NavLink>
          <a href="#" className="nav-item logout-link" style={{ marginTop: 'auto', color: 'var(--danger)' }} onClick={handleLogout}>
            <LogOut size={20} />
            <span>Logout</span>
          </a>
        </nav>

        <div className="glass-card" style={{ padding: '1rem', marginTop: '1.5rem' }}>
          <p className="text-muted" style={{ fontSize: '0.8rem', marginBottom: '0.5rem' }}>Mall of Sialkot</p>
          <p id="userNameDisplay" style={{ fontWeight: 600, fontSize: '0.9rem' }}>
            {loadingUser ? 'Welcome!' : `Welcome, ${username}!`}
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Navbar */}
        <header className="top-header" style={{ justifyContent: 'flex-end' }}>
          <div className="header-actions">
            <div className="user-profile" id="profileTrigger" style={{ display: 'flex', alignItems: 'center', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--glass-border)', padding: '0.5rem 1.25rem', borderRadius: 'var(--border-radius-pill)' }}>
              <span id="navUserName" style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-pure)' }}>
                {loadingUser ? 'Loading...' : `Welcome, ${username}`}
              </span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        {children}
      </main>
    </div>
  );
}
