// En src/lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  "projectId": "studio-6420327855-fc4aa",
  "appId": "1:653903187755:web:abeb7b97f2c2ace6c03f6e",
  "storageBucket": "studio-6420327855-fc4aa.firebasestorage.app",
  "apiKey": "AIzaSyCuUz9Rsem3h0dNFInnxBoBNgaHPzUrYbY",
  "authDomain": "studio-6420327855-fc4aa.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "653903187755"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
