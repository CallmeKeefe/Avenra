/**
 * Firebase SDK configuration for Avenra
 *
 * This module initializes Firebase services with environment variables.
 * Required environment variables (to be set in .env.local or Vercel):
 *
 * - NEXT_PUBLIC_FIREBASE_API_KEY
 * - NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
 * - NEXT_PUBLIC_FIREBASE_PROJECT_ID
 * - NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
 * - NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
 * - NEXT_PUBLIC_FIREBASE_APP_ID
 * - NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID (optional, for Analytics)
 *
 * Guest-first approach: Authentication is optional. Users can access
 * core learning features without signing in. Authentication is only
 * required for persistent session storage.
 */

import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth, GoogleAuthProvider, GithubAuthProvider } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  databaseURL: 'https://avenra-ai-default-rtdb.firebaseio.com',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || undefined,
};

// Initialize Firebase app (only if not already initialized)
let firebaseApp: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

export function initializeFirebase(): { app: FirebaseApp; auth: Auth; db: Firestore } | null {
  // Only initialize in browser environment
  if (typeof window === 'undefined') {
    return null;
  }

  // Check if config is complete
  if (!firebaseConfig.apiKey || !firebaseConfig.authDomain || !firebaseConfig.projectId) {
    console.warn('[firebase] Configuration incomplete - authentication features disabled');
    return null;
  }

  // Initialize app only once
  if (!getApps().length) {
    firebaseApp = initializeApp(firebaseConfig);
    auth = getAuth(firebaseApp);
    db = getFirestore(firebaseApp);
  } else {
    firebaseApp = getApps()[0];
    auth = getAuth();
    db = getFirestore();
  }

  return { app: firebaseApp, auth, db };
}

// Export singleton instances
export function getFirebaseApp(): FirebaseApp | null {
  return firebaseApp;
}

export function getFirebaseAuth(): Auth | null {
  return auth;
}

export function getFirebaseDb(): Firestore | null {
  return db;
}

// Export providers for authentication
export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();

// Export types for use throughout the app
export type { FirebaseApp, Auth, Firestore };