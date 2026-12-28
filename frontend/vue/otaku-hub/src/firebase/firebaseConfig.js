import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  TwitterAuthProvider,
  setPersistence,
  browserLocalPersistence,
  onAuthStateChanged,
  connectAuthEmulator
} from 'firebase/auth';

import {
  getFirestore,
  connectFirestoreEmulator,
  enableMultiTabIndexedDbPersistence,
  waitForPendingWrites,
  disableNetwork,
  enableNetwork
} from 'firebase/firestore';

// ✅ Firebase config object
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// ✅ Initialise Firebase core services
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// ✅ Auth providers
const googleProvider = new GoogleAuthProvider();
const twitterProvider = new TwitterAuthProvider();

// ✅ Connection state
let isOnline = true;

// ✅ Initialise Firebase with persistence
const initializeFirebase = async () => {
  try {
    await enableMultiTabIndexedDbPersistence(db).catch((err) => {
      if (err.code === 'failed-precondition') {
        console.warn('Multiple tabs open, persistence enabled in first tab only');
      } else if (err.code === 'unimplemented') {
        console.warn('Browser does not support multi-tab persistence');
      }
    });

    await setPersistence(auth, browserLocalPersistence);
    await waitForPendingWrites(db);

    console.log('✅ Firebase initialised successfully');
  } catch (err) {
    console.error('❌ Firebase init error:', err);
    try {
      await disableNetwork(db);
      await enableNetwork(db);
      console.log('✅ Network connection recovered');
    } catch (recoveryErr) {
      console.error('❌ Recovery failed:', recoveryErr);
    }
  }
};

// ✅ Network event listeners
window.addEventListener('online', async () => {
  isOnline = true;
  try {
    await enableNetwork(db);
    console.log('✅ Network connection restored');
  } catch (err) {
    console.error('❌ Failed to restore network:', err);
  }
});

window.addEventListener('offline', async () => {
  isOnline = false;
  try {
    await disableNetwork(db);
    console.log('⚠️ Network offline');
  } catch (err) {
    console.error('❌ Error disabling network:', err);
  }
});

// ✅ Call initialisation
initializeFirebase().catch(console.error);

// 🔁 Export everything needed across the app
export {
  app,
  auth,
  db,
  googleProvider,
  twitterProvider,
  initializeFirebase,
  firebaseConfig,        // ✅ Needed for migrate-reviews.js
};

// 🔐 Auth state checker
export const checkAuthState = (callback) => onAuthStateChanged(auth, callback);

// 📡 Online status checker
export const isConnected = () => isOnline;
