import React from 'react';
import {
  Users,
  ParkingCircle,
  CheckCircle,
  CalendarDays,
  CalendarCheck,
  CreditCard,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';

export default function AdminDashboard() {
  // Mock Data
  const stats = [
    { label: 'Total Users', value: '150', change: '+12% this week', icon: <Users size={24} />, color: '#3B82F6' },
    { label: 'Total Parking Slots', value: '100', change: 'Capacity limit', icon: <ParkingCircle size={24} />, color: '#8B5CF6' },
    { label: 'Available Slots', value: '74', change: 'Current real-time', icon: <CheckCircle size={24} />, color: '#10B981' },
    { label: 'Active Bookings', value: '26', change: 'Currently parked', icon: <CalendarDays size={24} />, color: '#F59E0B' },
    { label: 'Completed Bookings', value: '342', change: 'All-time total', icon: <CalendarCheck size={24} />, color: '#EC4899' },
    { label: 'Total Payments', value: 'Rs. 84,200', change: '+Rs. 4,300 today', icon: <CreditCard size={24} />, color: '#EF4444' }
  ];

  const recentActivities = [
    { id: 1, type: 'Booking', message: 'User John Doe booked slot A-12', time: '5 mins ago', status: 'success' },
    { id: 2, type: 'Payment', message: 'Received Rs. 320 from Jane Smith (EasyPaisa)', time: '12 mins ago', status: 'success' },
    { id: 3, type: 'User', message: 'New registration: Ali Khan (ali@example.com)', time: '45 mins ago', status: 'info' },
    { id: 4, type: 'Release', message: 'Slot B-03 released by user David Miller', time: '1 hour ago', status: 'warning' },
    { id: 5, type: 'System', message: 'Database backup completed successfully', time: '2 hours ago', status: 'success' }
  ];

  return (
    <AdminLayout>
      <div style={{ padding: '1rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Admin Dashboard</h2>
          <p className="text-muted">Overview and key metrics for Mall of Sialkot ParkNGo</p>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          {stats.map((stat, i) => (
            <div key={i} className="stat-card glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="text-muted" style={{ fontWeight: 500 }}>{stat.label}</span>
                <div style={{ color: stat.color, background: 'rgba(255, 255, 255, 0.05)', padding: '0.5rem', borderRadius: '8px' }}>
                  {stat.icon}
                </div>
              </div>
              <div>
                <h3 style={{ fontSize: '2rem', margin: 0, fontWeight: 700 }}>{stat.value}</h3>
                <span style={{ fontSize: '0.8rem', color: stat.color === '#10B981' ? '#10B981' : 'var(--text-muted)' }}>{stat.change}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic section: recent activity */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
          {/* Recent Activity */}
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp size={20} style={{ color: 'var(--accent-primary)' }} /> Recent Activity Log
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {recentActivities.map(act => (
                <div key={act.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                  <div>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px',
                      marginRight: '0.75rem',
                      background: act.status === 'success' ? 'rgba(16, 185, 129, 0.1)' : act.status === 'warning' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                      color: act.status === 'success' ? '#10B981' : act.status === 'warning' ? '#F59E0B' : '#3B82F6'
                    }}>
                      {act.type}
                    </span>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-pure)' }}>{act.message}</span>
                  </div>
                  <span className="text-muted" style={{ fontSize: '0.8rem' }}>{act.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats Summary */}
          <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <AlertCircle size={20} style={{ color: 'var(--accent-primary)' }} /> Live Parking Distribution
              </h3>
              <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '2rem' }}>Percentage check of slot utilization by vehicle category.</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                    <span>Car Slots Booked (16 / 70)</span>
                    <span style={{ fontWeight: 600 }}>22.8%</span>
                  </div>
                  <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '22.8%', height: '100%', background: '#3B82F6', borderRadius: '4px' }}></div>
                  </div>
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                    <span>Bike Slots Booked (10 / 30)</span>
                    <span style={{ fontWeight: 600 }}>33.3%</span>
                  </div>
                  <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '33.3%', height: '100%', background: '#10B981', borderRadius: '4px' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ background: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)', padding: '1rem', borderRadius: '8px', marginTop: '2rem' }}>
              <h4 style={{ margin: '0 0 0.5rem 0', color: '#3B82F6' }}>Note</h4>
              <p className="text-muted" style={{ margin: 0, fontSize: '0.8rem', lineHeight: '1.4' }}>All metric cards display live mock data. Real-time Firebase Firestore syncing can be linked in the next phase.</p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
