import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// ── User pages ──
import Login          from './pages/Login';
import Register       from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard      from './pages/Dashboard';
import Slots          from './pages/Slots';
import Chatbot        from './pages/Chatbot';
import Booking        from './pages/Booking';
import Payment        from './pages/Payment';

// ── Route guards ──
import ProtectedRoute from './components/ProtectedRoute';
import AdminProtectedRoute from './components/AdminProtectedRoute';
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import UsersManagement from './pages/admin/UsersManagement';
import AdminSlots from './pages/admin/AdminSlots';
import ActiveBookings from './pages/admin/ActiveBookings';
import BookingHistory from './pages/admin/BookingHistory';
import AdminPayments from './pages/admin/AdminPayments';
import { AuthProvider } from './components/AuthContext';

import './index.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
        {/* ── Public ── */}
        <Route path="/"                element={<Login />} />
        <Route path="/login"           element={<Login />} />
        <Route path="/register"        element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* ── Protected User Routes ── */}
        <Route path="/dashboard"     element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/parking-slots" element={<ProtectedRoute><Slots /></ProtectedRoute>} />
        <Route path="/booking"       element={<ProtectedRoute><Booking /></ProtectedRoute>} />
        <Route path="/payment"       element={<ProtectedRoute><Payment /></ProtectedRoute>} />
        <Route path="/ai-chatbot"    element={<ProtectedRoute><Chatbot /></ProtectedRoute>} />

        {/* ── Admin Routes ── */}
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin/dashboard" element={<AdminProtectedRoute><AdminLayout><AdminDashboard /></AdminLayout></AdminProtectedRoute>} />
        <Route path="/admin/users" element={<AdminProtectedRoute><AdminLayout><UsersManagement /></AdminLayout></AdminProtectedRoute>} />
        <Route path="/admin/slots" element={<AdminProtectedRoute><AdminLayout><AdminSlots /></AdminLayout></AdminProtectedRoute>} />
        <Route path="/admin/active-bookings" element={<AdminProtectedRoute><AdminLayout><ActiveBookings /></AdminLayout></AdminProtectedRoute>} />
        <Route path="/admin/booking-history" element={<AdminProtectedRoute><AdminLayout><BookingHistory /></AdminLayout></AdminProtectedRoute>} />
        <Route path="/admin/payments" element={<AdminProtectedRoute><AdminLayout><AdminPayments /></AdminLayout></AdminProtectedRoute>} />

        {/* ── Redirects / Fallback ── */}
        <Route path="/slots"   element={<Navigate to="/parking-slots" replace />} />
        <Route path="/chatbot" element={<Navigate to="/ai-chatbot"    replace />} />
        <Route path="*"        element={<Navigate to="/login"         replace />} />
      </Routes>
    </Router>
  </AuthProvider>
  );
}

export default App;
