
import {
    auth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from "./firebase.js";

import {
    updateProfile
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// REGISTRATION
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("newEmail").value.trim();
        const password = document.getElementById("newPassword").value;

        try {
            const userCredential =
                await createUserWithEmailAndPassword(auth, email, password);

            await updateProfile(userCredential.user, {
                displayName: name
            });

            alert("Account created successfully! You can now log in.");

            registerForm.reset();

        } catch (error) {
            alert("Registration failed: " + error.message);
        }
    });
}

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        try {
            await signInWithEmailAndPassword(auth, email, password);

            alert("Login successful! Welcome to Campus Connect.");

           window.location.href = "dashboard.html";

        } catch (error) {
            alert("Login failed: " + error.message);
        }
    });
}
