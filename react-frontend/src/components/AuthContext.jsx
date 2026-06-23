import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase/firebaseConfig';

const AuthContext = createContext({
  user: null,
  role: null,
  loading: true,
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      // Always reset to loading while we resolve the role
      setLoading(true);

      if (!currentUser) {
        setUser(null);
        setRole(null);
        setLoading(false);
        return;
      }

      try {
        const userDocRef = doc(db, 'users', currentUser.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          const roleRaw = userDoc.data().role;
          const roleNorm = String(roleRaw || '').toLowerCase();
          // ── DEBUG: check these values in your browser console ──
          console.log('[AuthContext] UID       :', currentUser.uid);
          console.log('[AuthContext] role (raw) :', JSON.stringify(roleRaw));
          console.log('[AuthContext] role (norm):', roleNorm);
          console.log('[AuthContext] isAdmin?   :', roleNorm === 'admin');
          // ────────────────────────────────────────────────────────
          setRole(roleNorm);
        } else {
          console.warn('[AuthContext] No Firestore document found for UID:', currentUser.uid);
          setRole(null);
        }
      } catch (err) {
        console.error('AuthContext: Failed to read user role:', err);
        setRole(null);
      } finally {
        setUser(currentUser);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, role, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
