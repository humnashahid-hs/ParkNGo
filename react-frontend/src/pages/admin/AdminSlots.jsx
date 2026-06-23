import React from 'react';
import AdminLayout from '../../components/AdminLayout';

export default function AdminSlots() {
  return (
    <AdminLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2>Parking Slots</h2>
        <p className="text-muted">Manage parking slots and layout (UI only).</p>

        <div className="glass-card" style={{ padding: '1rem' }}>
          <div style={{ color: 'var(--text-muted)' }}>Slots grid placeholder</div>
        </div>
      </div>
    </AdminLayout>
  );
}
