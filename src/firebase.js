// src/firebase.js
import { initializeApp } from 'firebase/app'
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  sendEmailVerification,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyAens19rfc_UL8XK-QM1lzoH129It8LOms",
  authDomain: "sampel-project-eac9f.firebaseapp.com",
  projectId: "sampel-project-eac9f",
  storageBucket: "sampel-project-eac9f.firebasestorage.app",
  messagingSenderId: "868263472859",
  appId: "1:868263472859:web:be83bc604a144d5ee026fe"
};

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const googleProvider = new GoogleAuthProvider()

export {
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  sendEmailVerification,
  onAuthStateChanged,
  googleProvider,
  signInWithPopup
}
