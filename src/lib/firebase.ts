import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Chaves públicas do app web (seguras no cliente; a proteção está nas regras do Firestore).
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? "AIzaSyCEd6QZRIswHuzIwXyAurqO99Zf7-4lkb8",
  authDomain: "grupo-execute.firebaseapp.com",
  projectId: "grupo-execute",
  storageBucket: "grupo-execute.firebasestorage.app",
  messagingSenderId: "670115852781",
  appId: "1:670115852781:web:76aca5bbbce9c5dd98f7e4",
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
