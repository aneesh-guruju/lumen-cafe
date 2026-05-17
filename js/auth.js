import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBiln3BmX-m9J2E1n_AHyEvB01gfzaBN1I",
  authDomain: "lumen-cafe.firebaseapp.com",
  databaseURL:
    "https://lumen-cafe-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "lumen-cafe",
  storageBucket: "lumen-cafe.firebasestorage.app",
  messagingSenderId: "21278408301",
  appId: "1:21278408301:web:46e871486b87011dea8964",
  measurementId: "G-VBZ56WY4VQ",
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
};
