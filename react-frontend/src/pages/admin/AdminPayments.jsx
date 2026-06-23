import React from 'react';
import AdminLayout from '../../components/AdminLayout';

export default function AdminPayments() {
  return (
    <AdminLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2>Payments</h2>
        <p className="text-muted">View transactions and payment summaries (UI only).</p>

        <div className="glass-card" style={{ padding: '1rem' }}>
          <div style={{ color: 'var(--text-muted)' }}>Payments list placeholder</div>
        </div>
      </div>
    </AdminLayout>
  );
}
