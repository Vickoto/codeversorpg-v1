
import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  "projectId": "studio-6420327855-ae880",
  "appId": "1:244971921584:web:e55808e4f4109afeffdb75",
  "storageBucket": "studio-6420327855-ae880.firebasestorage.app",
  "apiKey": "AIzaSyCMU6QlEqjagSkAPPoc-Mta2-K5LYS-wV0",
  "authDomain": "studio-6420327855-ae880.firebaseapp.com",
  "messagingSenderId": "244971921584"
};

type FirebaseInstances = {
  app: FirebaseApp;
  auth: Auth;
  db: Firestore;
};

// Singleton to prevent re-initialization
let instances: FirebaseInstances | null = null;

export function getFirebaseInstances(): FirebaseInstances {
  if (typeof window === 'undefined') {
    // This is a safeguard for server-side rendering, though we should avoid calling it there.
    // Returning null or a mock object might be another option depending on server-side needs.
    // For now, we'll throw an error to make it clear it's a client-side only function.
    throw new Error("Firebase can only be initialized on the client side.");
  }
  
  if (!instances) {
    const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
    const auth = getAuth(app);
    const db = getFirestore(app);
    instances = { app, auth, db };
  }
  
  return instances;
}
