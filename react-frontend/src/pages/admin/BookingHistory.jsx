import React from 'react';
import AdminLayout from '../../components/AdminLayout';

export default function BookingHistory() {
  return (
    <AdminLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2>Booking History</h2>
        <p className="text-muted">Historical bookings and export (UI only).</p>

        <div className="glass-card" style={{ padding: '1rem' }}>
          <div style={{ color: 'var(--text-muted)' }}>Booking history table placeholder</div>
        </div>
      </div>
    </AdminLayout>
  );
}
