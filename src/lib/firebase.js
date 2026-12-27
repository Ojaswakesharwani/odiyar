import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
);

let db = null;
if (isFirebaseConfigured) {
  const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
  db = getFirestore(app);
}

/**
 * Generates a unique 4-character alphanumeric reference ID prefixed with ODY-
 */
export function generateBookingRef() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i += 1) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `ODY-${code}`;
}

/**
 * Writes a reservation request to Firestore `bookings` collection.
 * Falls back gracefully in local preview if Firebase env vars are not yet set.
 */
export async function submitReservation(payload) {
  const bookingRef = generateBookingRef();
  const record = {
    ...payload,
    bookingRef,
    status: 'pending_confirmation',
    createdAt: db ? serverTimestamp() : new Date().toISOString(),
  };

  if (db) {
    const docRef = await addDoc(collection(db, 'bookings'), record);
    return { id: docRef.id, bookingRef, mode: 'firestore' };
  }

  // Local preview mode when .env Firebase keys are not configured
  await new Promise((resolve) => setTimeout(resolve, 600));
  return { id: `local-${bookingRef}`, bookingRef, mode: 'local-preview' };
}
