import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyAMqDy5nesRF9YzWx6yY5qwG1Zl4ZoSDWU",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "jobsite-19b89.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "jobsite-19b89",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "jobsite-19b89.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "636419888913",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:636419888913:web:d159429187f9bb813e1eb0",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-T7LJFLLVPR",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export const formatFirebaseAuthError = (error: unknown): string => {
  const err = error as { code?: string; message?: string };
  const code = err?.code || "";

  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Invalid email or password. Please check your credentials or sign up.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/email-already-in-use":
      return "An account with this email already exists. Try signing in instead.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a moment and try again.";
    case "auth/popup-closed-by-user":
      return "Google sign-in popup was closed before completing.";
    case "auth/popup-blocked":
      return "Popup was blocked by your browser. Please allow popups and try again.";
    case "auth/operation-not-allowed":
      return "This sign-in method is not enabled in Firebase Authentication.";
    case "auth/unauthorized-domain":
      return "This domain is not yet authorized in Firebase Authentication settings.";
    case "auth/requires-recent-login":
      return "Please sign in again before updating your password.";
    default:
      return err?.message || "Authentication failed. Please try again.";
  }
};
