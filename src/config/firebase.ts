import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyBvx5AKugLSPqRlQUek8nVko3nS3eaUUq4",
  authDomain: "marketmate-101.firebaseapp.com",
  projectId: "marketmate-101",
  storageBucket: "marketmate-101.firebasestorage.app",
  messagingSenderId: "896082401769",
  appId: "1:896082401769:web:0d794ba3ccd1f1c6b3d378",
  measurementId: "G-KJX1T0M0CH"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);