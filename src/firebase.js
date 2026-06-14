import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCpyOhkF1dujHcSs81EUFUM1YMK4XNEq80",
  authDomain: "cv-ats-8a38c.firebaseapp.com",
  projectId: "cv-ats-8a38c",
  storageBucket: "cv-ats-8a38c.firebasestorage.app",
  messagingSenderId: "479747536977",
  appId: "1:479747536977:web:92b519a018a1062322e070",
};

const app = initializeApp(firebaseConfig);
export const auth     = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db       = getFirestore(app);