import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Car, Bike, MapPin } from 'lucide-react';
import Layout from '../components/Layout';
import { db, auth } from '../services/firebase/firebaseConfig';
import { addDoc, updateDoc, getDoc, doc, collection, serverTimestamp } from 'firebase/firestore';

export default function Booking() {
  const [slotData, setSlotData] = useState(null);
  const [hours, setHours] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const serviceFee = 20;

  useEffect(() => {
    const data = localStorage.getItem('selectedSlot');
    if (data) {
      setSlotData(JSON.parse(data));
    }
  }, []);

  if (!slotData) {
    return (
      <Layout>
        <div className="booking-container" style={{ maxWidth: '900px', margin: '0 auto', padding: '1rem' }}>
          <div className="glass-card" style={{ textAlign: 'center', padding: '4rem' }}>
            <AlertCircle size={48} style={{ color: 'var(--warning)', margin: '0 auto 1rem auto' }} />
            <h3>No Slot Selected</h3>
            <p className="text-muted">Please select a parking spot first.</p>
            <button className="btn btn-primary" style={{ marginTop: '2rem' }} onClick={() => navigate('/parking-slots')}>
              Browse Slots
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  const basePrice = Number(slotData.price) || (slotData.type === 'bike' ? 50 : 100);
  const totalAmount = (basePrice * hours) + serviceFee;

  const handleConfirm = async () => {
    if (!auth.currentUser) {
      alert("Please login first to confirm booking.");
      navigate('/login');
      return;
    }

    setLoading(true);
    
    try {
      const slotRef = doc(db, 'parkingSlots', slotData.id);
      const slotDoc = await getDoc(slotRef);
      
      if (!slotDoc.exists()) {
        throw new Error("Slot does not exist!");
      }
      
      if (slotDoc.data().status === 'booked') {
        throw new Error("Sorry, this slot is already booked. Please choose another one.");
      }
      
      // Prevent any undefined fields with explicit fallbacks
      const safeType = slotData?.type || "car";
      const safeSlotNumber = slotData?.slotNumber || slotData?.id || "N/A";
      const safePrice = slotData?.price || 0;
      const generatedBookingId = "BKG-" + Date.now();
      
      const bookingRecord = {
        bookingId: generatedBookingId,
        userId: auth.currentUser?.uid || "unknown",
        slotId: slotData?.id || "unknown",
        slotNumber: safeSlotNumber,
        zone: slotData?.zone || "",
        type: safeType,
        price: safePrice,
        status: 'active',
        duration: hours || 1,
        totalAmount: totalAmount || 0,
        createdAt: serverTimestamp()
      };
      
      // Clean out any strictly undefined properties just in case
      Object.keys(bookingRecord).forEach(key => {
        if (bookingRecord[key] === undefined) {
          delete bookingRecord[key];
        }
      });
      
      console.log("before addDoc - bookingRecord:", bookingRecord);
      
      const docRef = await addDoc(collection(db, 'bookings'), bookingRecord);
      
      console.log("after successful addDoc - Document written with ID: ", docRef.id);
      
      // Update slot status
      await updateDoc(slotRef, { status: 'booked' });
      
      localStorage.setItem('currentBookingId', generatedBookingId);
      localStorage.setItem('pendingAmount', totalAmount);
      localStorage.setItem('selectedDuration', hours + (hours > 1 ? ' Hours' : ' Hour'));
      navigate('/payment');
      
    } catch (error) {
      console.error("inside catch(error) - Booking error: ", error);
      alert("Error confirming booking: " + error.message);
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="booking-container" style={{ maxWidth: '900px', margin: '0 auto', padding: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2rem', alignItems: 'start' }}>
          
          {/* Left: Slot Details */}
          <div className="glass-card slot-detail-card" style={{ padding: '2rem', position: 'relative', background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01))' }}>
            <span className="badge success" style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>Selected Spot</span>
            <div className="slot-id-badge text-gradient" style={{ fontSize: '3.5rem', fontWeight: 800, margin: '1rem 0', letterSpacing: '-2px' }}>
              {slotData.slotNumber || slotData.id}
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', margin: '2rem 0' }}>
              <div className="detail-box">
                <p className="text-muted" style={{ fontSize: '0.8rem', marginBottom: '0.25rem' }}>Vehicle Category</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {slotData.type === 'bike' ? <Bike style={{ color: 'var(--accent-primary)' }} /> : <Car style={{ color: 'var(--accent-primary)' }} />}
                  <span style={{ fontWeight: 600 }}>{slotData.type === 'bike' ? 'Bike' : 'Car'}</span>
                </div>
              </div>
              <div className="detail-box">
                <p className="text-muted" style={{ fontSize: '0.8rem', marginBottom: '0.25rem' }}>Parking Zone</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--accent-primary)' }}>{slotData.zone || 'No Zone'}</span>
                </div>
              </div>
              <div className="detail-box">
                <p className="text-muted" style={{ fontSize: '0.8rem', marginBottom: '0.25rem' }}>Mall Location</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MapPin style={{ color: 'var(--accent-primary)' }} />
                  <span style={{ fontWeight: 600 }}>Mall of Sialkot</span>
                </div>
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '2rem' }}>
              <label>Select Duration</label>
              <div className="duration-selector" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '1rem' }}>
                {[1, 2, 4].map(h => (
                  <div 
                    key={h}
                    onClick={() => setHours(h)}
                    style={{ 
                      background: hours === h ? 'var(--accent-primary)' : 'rgba(255,255,255,0.03)', 
                      border: `1px solid ${hours === h ? 'var(--accent-primary)' : 'var(--glass-border)'}`, 
                      boxShadow: hours === h ? '0 0 15px var(--accent-glow)' : 'none',
                      padding: '0.75rem', borderRadius: 'var(--border-radius-md)', color: 'var(--text-pure)', cursor: 'pointer', textAlign: 'center', transition: 'all 0.3s' 
                    }}
                  >
                    {h} Hour{h > 1 ? 's' : ''}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Summary & Payment */}
          <div className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Booking Summary</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem', fontSize: '0.95rem' }}>
              <span className="text-muted">Base Rate</span>
              <span>Rs. <span>{basePrice}</span></span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem', fontSize: '0.95rem' }}>
              <span className="text-muted">Duration</span>
              <span>{hours} Hour{hours > 1 ? 's' : ''}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.25rem', fontSize: '0.95rem' }}>
              <span className="text-muted">Service Fee</span>
              <span>Rs. {serviceFee}</span>
            </div>
            
            <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px dashed var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontWeight: 600 }}>Grand Total</div>
              <div className="text-gradient" style={{ fontSize: '1.75rem', fontWeight: 800 }}>Rs. <span>{totalAmount}</span></div>
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button onClick={handleConfirm} disabled={loading} className="btn btn-primary" style={{ padding: '1rem' }}>
                <span>{loading ? 'Processing...' : 'Confirm Booking'}</span>
              </button>
              <button className="btn btn-outline" style={{ padding: '1rem', color: '#ff8080', borderColor: 'rgba(239, 68, 68, 0.2)' }} onClick={() => navigate('/parking-slots')}>
                <span>Cancel Reservation</span>
              </button>
            </div>

            <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1.5rem' }}>
              By confirming, you agree to the ParkNGo Terms of Service.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
