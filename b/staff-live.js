/* Staff-only Firebase app: a SECOND app instance, so the owner panel keeps its own
   auth session and never shares it with the customer storefront on the same origin. */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged }
  from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getFirestore, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, collection, query, orderBy, serverTimestamp }
  from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';

const config = { apiKey:'AIzaSyBJb5Ob4lviunI69PrawCX-8kgq3OMvwDk',
  authDomain:'pharmacy-clinics-staging.firebaseapp.com', projectId:'pharmacy-clinics-staging',
  storageBucket:'pharmacy-clinics-staging.firebasestorage.app',
  messagingSenderId:'718843893389', appId:'1:1:718843893389:web:e2ab690e8c89278a8374c4' };

const staffApp = initializeApp(config, 'staff-panel');
export const auth = getAuth(staffApp);
export const db = getFirestore(staffApp);
export { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged };
export { doc, getDoc, getDocs, setDoc, addDoc, updateDoc, collection, query, orderBy, serverTimestamp };
