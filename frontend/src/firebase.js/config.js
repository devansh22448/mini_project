// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCTRotzILHKdEeM3NC3v_gcBi6oT0exKfg",
  authDomain: "askit-8b900.firebaseapp.com",
  projectId: "askit-8b900",
  storageBucket: "askit-8b900.firebasestorage.app",
  messagingSenderId: "1078066769632",
  appId: "1:1078066769632:web:51ce9f47cbd095ca362a85",
};

// Initialize Firebase
let app;
try {
  app = initializeApp(firebaseConfig);
} catch (error) {
  console.error('Firebase initialization error:', error);
  throw error;
}

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

// Verify Firebase is initialized
if (!app || !auth || !db) {
  console.error('Firebase services not properly initialized');
}
