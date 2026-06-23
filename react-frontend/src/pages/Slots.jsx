import React, { useState, useEffect } from 'react';
import { Search, Car, Bike, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../services/firebase/firebaseConfig';
import Layout from '../components/Layout';

const TYPE_OPTIONS = ['all', 'car', 'bike'];
const ZONE_OPTIONS = ['all', 'Zone A', 'Zone B', 'Zone C'];

const formatPrice = (price) => `Rs. ${Number(price || 0).toLocaleString()}`;
const normalize = (value) => String(value || '').trim().toLowerCase();
const normalizeZone = (value) => normalize(value).replace(/\s+/g, '').replace('zone', '');

export default function Slots() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [zoneFilter, setZoneFilter] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    const slotsRef = collection(db, 'parkingSlots');
    const unsubscribe = onSnapshot(
      slotsRef,
      (snapshot) => {
        const slotsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setSlots(slotsData);
        setError('');
        setLoading(false);
      },
      (firestoreError) => {
        setError(firestoreError?.message || 'Unable to load parking slots.');
        setLoading(false);
        console.error('ParkingSlots error:', firestoreError);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleSelect = (slot) => {
    if (slot.status !== 'available') return;

    const slotPrice = slot.price || (slot.type === 'bike' ? 50 : 100);
    const slotData = {
      id: slot.id,
      slotNumber: slot.slotNumber || slot.id,
      zone: slot.zone || 'No Zone',
      type: slot.type || 'car',
      status: slot.status || 'available',
      price: slotPrice,
      timestamp: Date.now()
    };

    localStorage.setItem('selectedSlot', JSON.stringify(slotData));
    navigate('/booking');
  };

  const filteredSlots = slots.filter(slot => {
    const slotNumber = slot.slotNumber || slot.id || '';
    const slotType = slot.type || 'car';
    const slotStatus = slot.status || 'available';
    const slotZone = slot.zone || '';

    const matchesSearch = normalize(slotNumber).includes(normalize(searchTerm));
    const matchesType = typeFilter === 'all' || normalize(slotType) === normalize(typeFilter);
    const matchesStatus = statusFilter === 'all' || normalize(slotStatus) === normalize(statusFilter);
    const matchesZone = zoneFilter === 'all' || normalizeZone(slotZone) === normalizeZone(zoneFilter);

    return matchesSearch && matchesType && matchesStatus && matchesZone;
  });

  const cardStyle = {
    background: '#0b1120',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '18px',
    padding: '1.5rem',
    minHeight: '260px',
    boxShadow: '0 16px 34px rgba(0, 0, 0, 0.35)'
  };

  return (
    <Layout>
      <div style={{ color: '#f8fafc', padding: '2rem', minHeight: '100vh' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h1 style={{ margin: 0, fontSize: '2.5rem', color: '#f8fafc' }}>Select a Parking Slot</h1>
            <p style={{ color: '#cbd5e1', maxWidth: '740px', lineHeight: 1.75 }}>
              Browse real-time parking availability from Firestore. Choose a slot and continue to booking.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
            <div style={{ flex: 1, minWidth: '260px', position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: '#94a3b8' }} />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Slot Number..."
                style={{ width: '100%', padding: '0.95rem 1rem 0.95rem 3rem', borderRadius: '999px', border: '1px solid rgba(255,255,255,0.12)', background: '#09101f', color: '#f8fafc' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
            <button
              onClick={() => setTypeFilter('all')}
              style={{ padding: '0.85rem 1rem', borderRadius: '999px', border: typeFilter === 'all' ? '1px solid #38bdf8' : '1px solid rgba(255,255,255,0.1)', background: typeFilter === 'all' ? '#111827' : '#0b1120', color: '#f8fafc', cursor: 'pointer' }}
            >
              All Types
            </button>
            <button
              onClick={() => setTypeFilter('car')}
              style={{ padding: '0.85rem 1rem', borderRadius: '999px', border: typeFilter === 'car' ? '1px solid #38bdf8' : '1px solid rgba(255,255,255,0.1)', background: typeFilter === 'car' ? '#111827' : '#0b1120', color: '#f8fafc', cursor: 'pointer' }}
            >
              Car
            </button>
            <button
              onClick={() => setTypeFilter('bike')}
              style={{ padding: '0.85rem 1rem', borderRadius: '999px', border: typeFilter === 'bike' ? '1px solid #38bdf8' : '1px solid rgba(255,255,255,0.1)', background: typeFilter === 'bike' ? '#111827' : '#0b1120', color: '#f8fafc', cursor: 'pointer' }}
            >
              Bike
            </button>
            <button
              onClick={() => setStatusFilter('available')}
              style={{ padding: '0.85rem 1rem', borderRadius: '999px', border: statusFilter === 'available' ? '1px solid #38bdf8' : '1px solid rgba(255,255,255,0.1)', background: statusFilter === 'available' ? '#111827' : '#0b1120', color: '#f8fafc', cursor: 'pointer' }}
            >
              Available Only
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem' }}>
            {ZONE_OPTIONS.map(zone => (
              <button
                key={zone}
                onClick={() => setZoneFilter(zone)}
                style={{
                  padding: '0.85rem 1rem',
                  borderRadius: '999px',
                  border: zoneFilter === zone ? '1px solid #38bdf8' : '1px solid rgba(255,255,255,0.1)',
                  background: zoneFilter === zone ? '#111827' : '#0b1120',
                  color: '#f8fafc',
                  cursor: 'pointer'
                }}
              >
                {zone}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div style={{ padding: '2rem', borderRadius: '1rem', background: '#09101f', border: '1px solid rgba(255,255,255,0.08)', color: '#cbd5e1' }}>
            Loading parking slots...
          </div>
        )}

        {error && (
          <div style={{ padding: '1.5rem', borderRadius: '1rem', background: '#2b3448', border: '1px solid #ef4444', color: '#fee2e2', marginBottom: '1.5rem' }}>
            <strong>Permission error:</strong> {error}
          </div>
        )}

        {!loading && !error && filteredSlots.length === 0 && (
          <div style={{ padding: '2rem', borderRadius: '1rem', background: '#09101f', border: '1px solid rgba(255,255,255,0.08)', color: '#cbd5e1' }}>
            No parking slots found for the selected filters.
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {filteredSlots.map(slot => {
            const slotType = slot.type || 'car';
            const status = slot.status || 'available';
            const slotPrice = slot.price || (slotType === 'bike' ? 50 : 100);
            const available = normalize(status) === 'available';

            return (
              <div key={slot.id} style={cardStyle}>
                <div style={{ marginBottom: '1.3rem' }}>
                  <p style={{ margin: 0, color: '#94a3b8', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.14em' }}>Slot Number</p>
                  <h2 style={{ margin: '0.35rem 0 0.5rem', color: '#f8fafc' }}>{slot.slotNumber || slot.id}</h2>
                  <span style={{ display: 'inline-block', padding: '0.25rem 0.6rem', borderRadius: '999px', background: available ? '#0f766e' : '#7c2d12', color: '#f8fafc', fontWeight: 700, fontSize: '0.7rem', whiteSpace: 'nowrap' }}>
                    {available ? 'Available' : 'Booked'}
                  </span>
                </div>

                <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#cbd5e1' }}>
                    <span>Zone</span>
                    <strong style={{ color: '#f8fafc' }}>{slot.zone || 'No Zone'}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#cbd5e1' }}>
                    <span>Vehicle Type</span>
                    <strong style={{ color: '#f8fafc', textTransform: 'capitalize' }}>{slotType}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#cbd5e1' }}>
                    <span>Status</span>
                    <strong style={{ color: '#f8fafc', textTransform: 'capitalize' }}>{status}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#cbd5e1' }}>
                    <span>1 Hour Price</span>
                    <strong style={{ color: '#f8fafc' }}>{formatPrice(slotPrice)}</strong>
                  </div>
                </div>

                <button
                  onClick={() => handleSelect(slot)}
                  disabled={!available}
                  style={{
                    width: '100%',
                    padding: '0.95rem 1rem',
                    borderRadius: '14px',
                    border: 'none',
                    background: available ? '#2563eb' : 'rgba(255,255,255,0.08)',
                    color: available ? '#f8fafc' : '#94a3b8',
                    cursor: available ? 'pointer' : 'not-allowed',
                    fontWeight: 700,
                    transition: 'transform 0.2s ease'
                  }}
                >
                  {available ? 'Select Slot' : 'Unavailable'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
