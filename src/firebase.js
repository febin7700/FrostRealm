// src/firebase.js
import { initializeApp } from "firebase/app";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
} from "firebase/auth";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";
import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

const firebaseConfig = {
 apiKey: "AIzaSyBe2MPdkXD3KYOkViJd-r9xgn5idt1Mev0",
  authDomain: "frosttrealm.firebaseapp.com",
  projectId: "frosttrealm",
  storageBucket: "frosttrealm.firebasestorage.app",
  messagingSenderId: "291391314338",
  appId: "1:291391314338:web:9136e1b7b75758de863afb",
  measurementId: "G-J7DPKL5Y6F",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
  doc,
  setDoc,
  getDoc,
  ref,
  uploadBytes,
  getDownloadURL,
};


