
import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDrm0LmeyrN7jB4XPKPAr65zDRgQ1g-vWs",
  authDomain: "codeverse-rpg.firebaseapp.com",
  projectId: "codeverse-rpg",
  storageBucket: "codeverse-rpg.appspot.com",
  messagingSenderId: "361638778367",
  appId: "1:361638778367:web:4f31efd7b8648dcb5a43ca"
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
