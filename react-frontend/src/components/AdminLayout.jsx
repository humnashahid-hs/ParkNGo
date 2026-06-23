import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  ParkingCircle,
  CalendarClock,
  History,
  CreditCard,
  LogOut,
  Bell,
  Menu,
  X,
  ChevronRight,
  Shield
} from 'lucide-react';

import { signOut } from 'firebase/auth';
import { auth } from '../services/firebase/firebaseConfig';

const navItems = [
  { to: '/admin/dashboard',       icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
  { to: '/admin/users',           icon: <Users size={20} />,           label: 'Users Management' },
  { to: '/admin/slots',           icon: <ParkingCircle size={20} />,   label: 'Parking Slots' },
  { to: '/admin/active-bookings', icon: <CalendarClock size={20} />,   label: 'Active Bookings' },
  { to: '/admin/booking-history', icon: <History size={20} />,         label: 'Booking History' },
  { to: '/admin/payments',        icon: <CreditCard size={20} />,      label: 'Payments' },
];

export default function AdminLayout({ children }) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async (e) => {
    e.preventDefault();
    if (window.confirm('Are you sure you want to log out?')) {
      try {
        await signOut(auth);
        navigate('/login');
      } catch (error) {
        console.error('Error signing out admin:', error);
        alert('Failed to log out. Please try again.');
      }
    }
  };

  return (
    <div className="admin-shell">
      {/* ── Mobile overlay ── */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ══════════════ SIDEBAR ══════════════ */}
      <aside className={`admin-sidebar-fixed ${sidebarOpen ? 'sidebar-mobile-open' : ''}`}>
        {/* Brand */}
        <div className="sidebar-brand">
          <div className="brand-logo">
            <Shield size={18} strokeWidth={2.5} />
          </div>
          <div className="brand-text">
            <span className="brand-name">ParkNGo</span>
            <span className="brand-sub">Admin Panel</span>
          </div>
          <button
            className="sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav section label */}
        <p className="nav-section-label">Main Navigation</p>

        {/* Nav items */}
        <nav className="sidebar-nav">
          {navItems.map(({ to, icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive ? 'sidebar-nav-item active' : 'sidebar-nav-item'
              }
              onClick={() => setSidebarOpen(false)}
            >
              <span className="nav-icon">{icon}</span>
              <span className="nav-label">{label}</span>
              <ChevronRight size={14} className="nav-arrow" />
            </NavLink>
          ))}
        </nav>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Logout */}
        <div className="sidebar-footer">
          <a href="#" className="sidebar-nav-item logout-item" onClick={handleLogout}>
            <span className="nav-icon"><LogOut size={20} /></span>
            <span className="nav-label">Logout</span>
          </a>
          <div className="sidebar-admin-badge">
            <div className="admin-avatar">A</div>
            <div>
              <p className="admin-name">Admin</p>
              <p className="admin-role">Super Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ══════════════ MAIN AREA ══════════════ */}
      <div className="admin-main-area">
        {/* Top navigation bar */}
        <header className="admin-topbar">
          <div className="topbar-left">
            <button
              className="menu-toggle-btn"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>
            <div className="topbar-breadcrumb">
              <span className="breadcrumb-root">ParkNGo</span>
              <ChevronRight size={14} className="breadcrumb-sep" />
              <span className="breadcrumb-current">Admin</span>
            </div>
          </div>

          <div className="topbar-right">
            <button className="topbar-icon-btn" title="Notifications">
              <Bell size={20} />
              <span className="notif-dot" />
            </button>
            <div className="topbar-profile">
              <div className="topbar-avatar">A</div>
              <div className="topbar-profile-info">
                <span className="topbar-name">Admin</span>
                <span className="topbar-role">Administrator</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="admin-page-content">
          {children}
        </main>
      </div>
    </div>
  );
}
