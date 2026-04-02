import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC450kePwL6FdVXUSVli0bEP3DdnQs0qzU",
  authDomain: "psl-esport.firebaseapp.com",
  projectId: "psl-esport",
  storageBucket: "psl-esport.firebasestorage.app",
  messagingSenderId: "225108570173",
  appId: "1:225108570173:web:b6483c02368908f3783a54"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
