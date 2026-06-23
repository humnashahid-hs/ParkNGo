import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCf2sZAsswwkR5jpawevn4amuglXrQWMP4",
  authDomain: "parkngo-933ac.firebaseapp.com",
  databaseURL: "https://parkngo-933ac-default-rtdb.firebaseio.com",
  projectId: "parkngo-933ac",
  storageBucket: "parkngo-933ac.firebasestorage.app",
  messagingSenderId: "941767561989",
  appId: "1:941767561989:web:04ff27620a49d25b4f1d6c",
  measurementId: "G-YDCQ88J6T0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics (optional, works only in browser)
let analytics;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}

// Initialize Auth and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;