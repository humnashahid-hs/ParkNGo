import React, { useState, useEffect } from 'react';
import { ParkingCircle, CalendarDays, CreditCard, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { collection, query, where, onSnapshot, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../services/firebase/firebaseConfig';

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeBooking, setActiveBooking] = useState(null);
  const [loadingAction, setLoadingAction] = useState(false);

  useEffect(() => {
    // We need to wait for auth state to be available, or just rely on currentUser if already logged in
    const authUnsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        const bookingsRef = collection(db, 'bookings');
        const q = query(
          bookingsRef, 
          where('userId', '==', user.uid),
          where('status', '==', 'active')
        );
        
        const unsubscribe = onSnapshot(q, (snapshot) => {
          if (!snapshot.empty) {
            setActiveBooking({ id: snapshot.docs[0].id, ...snapshot.docs[0].data() });
          } else {
            setActiveBooking(null);
          }
        });
        return () => unsubscribe();
      }
    });
    return () => authUnsubscribe();
  }, []);

  const handleExitParking = async () => {
    if (!activeBooking) return;
    setLoadingAction(true);
    try {
      const bookingRef = doc(db, 'bookings', activeBooking.id);
      await updateDoc(bookingRef, {
        status: 'completed',
        exitTime: serverTimestamp()
      });

      if (activeBooking.slotId) {
         const slotRef = doc(db, 'parkingSlots', activeBooking.slotId);
         await updateDoc(slotRef, {
           status: 'available'
         });
      }
      
      alert("Parking exited successfully! Slot is now available.");
    } catch (error) {
      console.error("Error exiting parking:", error);
      alert("Failed to exit parking.");
    }
    setLoadingAction(false);
  };

  return (
    <Layout>
      <div className="dashboard-grid">
        {/* Summary Cards */}
        <div className="stats-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
          <div className="stat-card glass-card">
            <div className="stat-header">
              <span className="text-muted">Available Slots</span>
              <div className="stat-icon" style={{ color: '#10B981' }}><ParkingCircle size={24} /></div>
            </div>
            <div className="stat-value" id="availableSlotsCount">
              -- <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>/ 100</span>
            </div>
            <span className="text-muted" style={{ fontSize: '0.8rem' }}>Mall of Sialkot</span>
          </div>

          <div className="stat-card glass-card">
            <div className="stat-header">
              <span className="text-muted">Active Booking</span>
              <div className="stat-icon" style={{ color: '#3B82F6' }}><CalendarDays size={24} /></div>
            </div>
            {activeBooking ? (
              <>
                <div className="stat-value" style={{ fontSize: '1.5rem', marginTop: '0.5rem', display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                  {activeBooking.slotNumber}
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 'normal', textTransform: 'capitalize' }}>
                    ({activeBooking.zone ? `${activeBooking.zone} - ` : ''}{activeBooking.type})
                  </span>
                </div>
                
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem', marginBottom: '0.5rem', lineHeight: '1.5' }}>
                  <div>Entry: {activeBooking.createdAt ? new Date(activeBooking.createdAt.seconds * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'Just now'}</div>
                  <div>Charges: Rs. {activeBooking.totalAmount || 0}</div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                  <span className="badge success">Active</span>
                  <button 
                    onClick={handleExitParking}
                    disabled={loadingAction}
                    className="btn btn-outline"
                    style={{ fontSize: '0.7rem', padding: '0.4rem 0.8rem', color: '#ff8080', borderColor: 'rgba(239, 68, 68, 0.2)' }}
                  >
                    {loadingAction ? 'Exiting...' : 'Exit Parking'}
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="stat-value" style={{ fontSize: '1.2rem', marginTop: '0.5rem', color: 'var(--text-muted)' }}>
                  No Active Booking
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                  <span className="badge" style={{ background: 'rgba(255,255,255,0.05)' }}>None</span>
                </div>
              </>
            )}
          </div>

          <div className="stat-card glass-card">
            <div className="stat-header">
              <span className="text-muted">Payment Status</span>
              <div className="stat-icon" style={{ color: '#F59E0B' }}><CreditCard size={24} /></div>
            </div>
            <div className="stat-value" style={{ fontSize: '1.5rem', marginTop: '0.5rem' }} id="paymentStatusText">
              No Dues
            </div>
            <span className="badge success" id="paymentDetailBadge" style={{ marginTop: '0.5rem', display: 'none' }}>
              Transaction #---
            </span>
          </div>

          <div className="stat-card glass-card">
            <div className="stat-header">
              <span className="text-muted">AI Help</span>
              <div className="stat-icon" style={{ color: '#EF4444' }}><MessageSquare size={24} /></div>
            </div>
            <div className="stat-value" style={{ fontSize: '1.1rem', marginTop: '0.5rem' }}>24/7 Support</div>
            <button 
              className="btn btn-outline" 
              style={{ fontSize: '0.7rem', marginTop: '0.5rem', width: '100%' }}
              onClick={() => navigate('/ai-chatbot')}
            >
              Chat Now
            </button>
          </div>
        </div>

        {/* Main Section: Live Status & Map */}
        <section className="chart-section glass-card" style={{ gridColumn: 'span 8' }}>
          <div className="section-header">
            <h3 className="text-gradient">Interactive Parking Map</h3>
            <p className="text-muted">Mall of Sialkot - Ground Floor Overview</p>
          </div>
          <div 
            className="map-placeholder"
            style={{ 
              height: '350px', 
              borderRadius: 'var(--border-radius-md)', 
              background: 'rgba(255,255,255,0.02)', 
              border: '1px dashed var(--glass-border)', 
              display: 'grid', 
              gridTemplateColumns: 'repeat(6, 1fr)', 
              gap: '10px', 
              padding: '2rem', 
              overflow: 'hidden' 
            }}
            id="miniMap"
          >
            {/* Mini map icons will be injected by JS */}
          </div>
        </section>

        {/* Activity Log */}
        <section className="recent-activity glass-card" style={{ gridColumn: 'span 4' }}>
          <div className="section-header">
            <h3 className="text-gradient">My Recent Activity</h3>
          </div>
          <div className="activity-list" id="recentActivityList">
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
              Fetching activity...
            </div>
          </div>
          <button 
            className="btn btn-outline" 
            style={{ width: '100%', marginTop: '2rem' }}
            onClick={() => navigate('/parking-slots')}
          >
            New Booking
          </button>
        </section>
      </div>
    </Layout>
  );
}
