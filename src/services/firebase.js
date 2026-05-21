import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const requiredFirebaseConfig = {
  apiKey: firebaseConfig.apiKey,
  authDomain: firebaseConfig.authDomain,
  projectId: firebaseConfig.projectId,
  storageBucket: firebaseConfig.storageBucket,
  messagingSenderId: firebaseConfig.messagingSenderId,
  appId: firebaseConfig.appId,
};

export const firebaseConfigured = Object.values(requiredFirebaseConfig).every(Boolean);

const fallbackConfig = {
  apiKey: 'demo-api-key',
  authDomain: 'quickbite-demo.firebaseapp.com',
  projectId: 'quickbite-demo',
  storageBucket: 'quickbite-demo.appspot.com',
  messagingSenderId: '000000000000',
  appId: '1:000000000000:web:quickbitedemo',
  measurementId: 'G-QUICKBITE',
};

export function requireFirebaseConfig() {
  if (!firebaseConfigured) {
    throw new Error('Firebase is not configured. Copy .env.example to .env, fill in your Firebase values, and restart Expo.');
  }
}

export const app = getApps().length ? getApp() : initializeApp(firebaseConfigured ? firebaseConfig : fallbackConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
