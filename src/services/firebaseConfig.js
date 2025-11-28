import { initializeApp } from 'firebase/app';
// Import other firebase services as needed, e.g., Firestore
import { getFirestore } from 'firebase/firestore';
// import { getAuth } from 'firebase/auth'; // Example for Authentication
// import { getDatabase } from 'firebase/database'; // Example for Realtime Database

// TODO: Replace with your actual Firebase project configuration
const firebaseConfig = {
    apiKey: "AIzaSyACRpZqCbwr3gkjuFLkNfhWIYPPg2iOwX8",
    authDomain: "foodie-c33b8.firebaseapp.com",
    projectId: "foodie-c33b8",
    storageBucket: "foodie-c33b8.firebasestorage.app",
    messagingSenderId: "57053344804",
    appId: "1:57053344804:web:ec67ae02116a58d1bc94b1",
    measurementId: "G-DBZ2ENLE5F"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export Firebase services
const db = getFirestore(app); // Initialize Firestore
// const auth = getAuth(app); // Initialize Auth (if needed)
// const realtimeDb = getDatabase(app); // Initialize Realtime DB (if needed)

export { app, db /*, auth, realtimeDb */ }; // Export the initialized app and services