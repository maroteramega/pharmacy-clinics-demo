import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getAuth, connectAuthEmulator, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, deleteUser }
  from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
import { getFirestore, connectFirestoreEmulator, doc, getDoc, setDoc, addDoc, updateDoc, getDocs, collection, query, where, orderBy, serverTimestamp }
  from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import { getStorage, connectStorageEmulator, ref as storageRef, uploadBytes, getDownloadURL }
  from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js';

const app = initializeApp({ apiKey:'AIzaSyBJb5Ob4lviunI69PrawCX-8kgq3OMvwDk', authDomain:'pharmacy-clinics-staging.firebaseapp.com', projectId:'pharmacy-clinics-staging', storageBucket:'pharmacy-clinics-staging.firebasestorage.app', messagingSenderId:'718843893389', appId:'1:1:718843893389:web:e2ab690e8c89278a8374c4' });
export const auth = getAuth(app); 
export const db = getFirestore(app); 
export const storage = getStorage(app); 
export { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, deleteUser };
export { doc, getDoc, setDoc, addDoc, updateDoc, getDocs, collection, query, where, orderBy, serverTimestamp };
export { storageRef, uploadBytes, getDownloadURL };

export function el(id){ return document.getElementById(id); }
export function money(n){ return Number(n||0).toLocaleString('ar-EG') + ' ج.م'; }
export function timeAr(ts){
  if(!ts) return '';
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleString('ar-EG',{weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit'});
}
