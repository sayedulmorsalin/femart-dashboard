import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "mock-api-key-for-local-demo-only",
  authDomain: "femart-demo.firebaseapp.com",
  projectId: "femart-demo",
  storageBucket: "femart-demo.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};

let app;
let auth: any;
let db: any;

try {
  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
  auth = getAuth(app);
  db = getFirestore(app);
} catch (e) {
  console.warn("Failed to initialize real Firebase, using a client-side mock.", e);
  auth = {
    currentUser: null,
    onAuthStateChanged: (cb: any) => cb(null),
  };
  db = {};
}

export { auth, db };
