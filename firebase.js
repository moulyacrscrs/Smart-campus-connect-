
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAIsaqAzcxTMaG0knHlKRJuEEe2xud7-14",
    authDomain: "campus-connect-baf63.firebaseapp.com",
    projectId: "campus-connect-baf63",
    storageBucket: "campus-connect-baf63.firebasestorage.app",
    messagingSenderId: "948994865469",
    appId: "1:948994865469:web:347def1f5d5a650fb2ed54",
    measurementId: "G-D9Q5EFQV0C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
const auth = getAuth(app);

// Initialize Firestore Database
const db = getFirestore(app);

// Export Firebase functions
export {
    auth,
    db,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
};
