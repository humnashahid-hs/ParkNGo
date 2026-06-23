import React from 'react';
import AdminLayout from '../../components/AdminLayout';

export default function ActiveBookings() {
  return (
    <AdminLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2>Active Bookings</h2>
        <p className="text-muted">View and manage currently active bookings (UI only).</p>

        <div className="glass-card" style={{ padding: '1rem' }}>
          <div style={{ color: 'var(--text-muted)' }}>Active bookings list placeholder</div>
        </div>
      </div>
    </AdminLayout>
  );
}
