
import { auth } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// Check whether a student is logged in
onAuthStateChanged(auth, function(user) {

    if (user) {

        // Display student name
        document.getElementById("studentName").textContent =
            user.displayName || "Student";

        document.getElementById("profileName").textContent =
            user.displayName || "Student";

        // Display student email
        document.getElementById("profileEmail").textContent =
            user.email;

    } else {

        // If nobody is logged in, return to login page
        window.location.href = "login.html";

    }

});

// Logout functionality
const logoutButton = document.getElementById("logoutBtn");

logoutButton.addEventListener("click", async function() {

    try {

        await signOut(auth);

        alert("You have logged out successfully!");

        window.location.href = "login.html";

    } catch (error) {

        alert("Logout failed: " + error.message);

    }

});
