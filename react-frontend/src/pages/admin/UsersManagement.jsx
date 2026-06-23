import React from 'react';
import AdminLayout from '../../components/AdminLayout';

export default function UsersManagement() {
  return (
    <AdminLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2>Users Management</h2>
        <p className="text-muted">List, search and manage application users (UI only).</p>

        <div className="glass-card" style={{ padding: '1rem' }}>
          <div style={{ color: 'var(--text-muted)' }}>Users table placeholder</div>
        </div>
      </div>
    </AdminLayout>
  );
}
