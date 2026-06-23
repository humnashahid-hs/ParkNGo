import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Phone, ShieldCheck } from 'lucide-react';
import Layout from '../components/Layout';
import { db, auth } from '../services/firebase/firebaseConfig';
import { addDoc, collection, serverTimestamp, query, where, getDocs, updateDoc } from 'firebase/firestore';

export default function Payment() {
  const [amount, setAmount] = useState('0');
  const [bookingId, setBookingId] = useState('N/A');
  const [slotData, setSlotData] = useState({});
  const [duration, setDuration] = useState('1 Hour');
  
  const [method, setMethod] = useState('easypaisa');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    setAmount(localStorage.getItem('pendingAmount') || '0');
    setBookingId(localStorage.getItem('currentBookingId') || 'N/A');
    setSlotData(JSON.parse(localStorage.getItem('selectedSlot') || '{}'));
    setDuration(localStorage.getItem('selectedDuration') || '1 Hour');
  }, []);

  const handlePay = async () => {
    if (phone.length !== 11) {
      alert('Please enter a valid 11-digit mobile number.');
      return;
    }
    
    if (!auth.currentUser) {
      alert('You must be logged in to process payment.');
      return;
    }

    setLoading(true);
    
    try {
      const paymentRecord = {
        bookingId: bookingId,
        userId: auth.currentUser.uid,
        amount: Number(amount),
        method: method,
        phone: phone,
        status: 'completed',
        createdAt: serverTimestamp()
      };
      
      // 1. Create Firestore document in "payments" collection
      await addDoc(collection(db, 'payments'), paymentRecord);
      
      // 2. Update booking paymentStatus = paid
      const q = query(collection(db, 'bookings'), where('bookingId', '==', bookingId));
      const snapshot = await getDocs(q);
      
      if (!snapshot.empty) {
        const bookingDocRef = snapshot.docs[0].ref;
        await updateDoc(bookingDocRef, { paymentStatus: 'paid' });
      }
      
      // Clear storage
      localStorage.removeItem('pendingAmount');
      localStorage.removeItem('selectedSlot');
      localStorage.removeItem('selectedDuration');
      localStorage.removeItem('currentBookingId');
      
      alert('Payment Successful! Your slot is confirmed.');
      navigate('/dashboard');
      
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment failed: " + error.message);
    }
    
    setLoading(false);
  };

  return (
    <Layout>
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
        
        {/* Left: Payment Form */}
        <div className="glass-card" style={{ padding: '2.5rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Select Payment Method</h3>
          <div className="payment-methods" style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
            <div 
              onClick={() => setMethod('easypaisa')}
              style={{ flex: 1, padding: '1rem', borderRadius: 'var(--border-radius-md)', border: `2px solid ${method === 'easypaisa' ? 'var(--accent-primary)' : 'var(--glass-border)'}`, background: method === 'easypaisa' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(255,255,255,0.03)', cursor: 'pointer', textAlign: 'center', position: 'relative' }}
            >
              {method === 'easypaisa' && <CheckCircle size={18} style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', color: 'var(--accent-primary)' }} />}
              <div style={{ height: '35px', marginBottom: '0.5rem', display: 'flex', justifyContent: 'center' }}>
                <img 
                  src="https://easypaisa.com.pk/wp-content/uploads/2023/10/easypaisa-logo.png" 
                  alt="EasyPaisa" 
                  style={{ height: '30px', objectFit: 'contain' }} 
                  onError={(e) => {
                    e.target.style.display = 'none';
                    if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div style={{ display: 'none', height: '30px', width: '90px', backgroundColor: '#4caf50', color: 'white', borderRadius: '4px', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '13px', letterSpacing: '0.5px' }}>
                  easypaisa
                </div>
              </div>
              <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>EasyPaisa</p>
            </div>
            <div 
              onClick={() => setMethod('jazzcash')}
              style={{ flex: 1, padding: '1rem', borderRadius: 'var(--border-radius-md)', border: `2px solid ${method === 'jazzcash' ? 'var(--accent-primary)' : 'var(--glass-border)'}`, background: method === 'jazzcash' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(255,255,255,0.03)', cursor: 'pointer', textAlign: 'center', position: 'relative' }}
            >
              {method === 'jazzcash' && <CheckCircle size={18} style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', color: 'var(--accent-primary)' }} />}
              <div style={{ height: '35px', marginBottom: '0.5rem', display: 'flex', justifyContent: 'center' }}>
                <img 
                  src="https://propakistani.pk/wp-content/uploads/2016/04/Jazz-Cash-logo-e1482819875952.jpg" 
                  alt="JazzCash" 
                  style={{ height: '30px', objectFit: 'contain' }} 
                  onError={(e) => {
                    e.target.style.display = 'none';
                    if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div style={{ display: 'none', height: '30px', width: '90px', backgroundColor: '#ed1c24', color: 'white', borderRadius: '4px', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '13px', letterSpacing: '0.5px' }}>
                  JazzCash
                </div>
              </div>
              <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>JazzCash</p>
            </div>
          </div>

          <div className="form-group">
            <label>Mobile Wallet Number</label>
            <div style={{ marginTop: '0.5rem', position: 'relative' }}>
              <Phone size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                placeholder="03XX XXXXXXX" 
                value={phone}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '');
                  if (val.length <= 11) setPhone(val);
                }}
                style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: 'var(--border-radius-md)', color: 'white', boxSizing: 'border-box' }} 
              />
            </div>
          </div>

          <button onClick={handlePay} disabled={loading} className="btn btn-primary" style={{ width: '100%', marginTop: '2rem', padding: '1.25rem', fontSize: '1.1rem', borderRadius: 'var(--border-radius-pill)' }}>
            {loading ? 'Processing Transaction...' : `Pay Rs. ${amount}`}
          </button>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <ShieldCheck size={14} style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '4px' }} />
            Secure Encrypted Transaction
          </p>
        </div>

        {/* Right: Summary Sidebar */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Booking Summary</h3>
          
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}><span>Mall:</span><strong style={{ color: 'var(--text-pure)' }}>Mall of Sialkot</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}><span>Slot Number:</span><strong style={{ color: 'var(--text-pure)' }}>{slotData.slotNumber || slotData.id || '-'}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}><span>Parking Zone:</span><strong style={{ color: 'var(--text-pure)' }}>{slotData.zone || 'No Zone'}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}><span>Vehicle Type:</span><strong style={{ color: 'var(--text-pure)' }}>{(slotData.type || 'car').toUpperCase()}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}><span>Duration:</span><strong style={{ color: 'var(--text-pure)' }}>{duration}</strong></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}><span>Booking ID:</span><strong style={{ fontSize: '0.75rem', color: 'var(--accent-primary)' }}>#{bookingId.slice(-6).toUpperCase()}</strong></div>
            
            <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px dashed var(--glass-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 600 }}>Total Amount</span>
                <span className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 800 }}>Rs. <span>{amount}</span></span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </Layout>
  );
}
