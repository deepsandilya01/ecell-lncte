import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration - Replace with your actual config
const firebaseConfig = {
  apiKey: "AIzaSyDjWK-EGs8wQzo_yc2QzmbB712_-TMnMl8",
  authDomain: "e-summit-88337.firebaseapp.com",
  projectId: "e-summit-88337",
  storageBucket: "e-summit-88337.firebasestorage.app",
  messagingSenderId: "765754620598",
  appId: "1:765754620598:web:6e25dc382a88e13b364417"
  
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;
