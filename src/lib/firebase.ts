
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDrm0LmeyrN7jB4XPKPAr65zDRgQ1g-vWs",
  authDomain: "codeverse-rpg.firebaseapp.com",
  projectId: "codeverse-rpg",
  storageBucket: "codeverse-rpg.firebasestorage.app",
  messagingSenderId: "361638778367",
  appId: "1:361638778367:web:4f31efd7b8648dcb5a43ca"
};


// Evitar reinicializar la app en el hot-reload de Next.js
const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
