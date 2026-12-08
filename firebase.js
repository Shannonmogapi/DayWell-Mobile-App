import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyD_egFpg5fnq2P5DPk0on2Sjay9NdZ6W0I",
  authDomain: "daywell-de8fb.firebaseapp.com",
  projectId: "daywell-de8fb",
  storageBucket: "daywell-de8fb.firebasestorage.app",
  messagingSenderId: "661270402289",
  appId: "1:661270402289:web:708fee251a52071f2b4550"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };