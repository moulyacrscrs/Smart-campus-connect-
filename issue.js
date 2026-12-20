
import { auth, db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import { onAuthStateChanged } from
"https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const issueForm = document.getElementById("issueForm");

let currentUser = null;

// Check the logged-in student
onAuthStateChanged(auth, function(user) {

   if (user) {
    currentUser = user;

    document.getElementById("studentName").value =
        user.displayName || "Student";
}else {
        window.location.href = "login.html";
    }

});

// Handle complaint submission
if (issueForm) {

    issueForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        if (!currentUser) {
            alert("Please log in before submitting a complaint.");
            return;
        }

        const complaintID = "CC" + Date.now();

        const complaint = {
            complaintID: complaintID,

            userId: currentUser.uid,

            studentName: currentUser.displayName || "Student",

            studentEmail: currentUser.email,

            department: document.getElementById("department").value,

            category: document.getElementById("category").value,

            location: document.getElementById("location").value,

            priority: document.getElementById("priority").value,

            description: document.getElementById("description").value,

            status: "Pending",

            createdAt: serverTimestamp()
        };

        try {

            await addDoc(collection(db, "complaints"), complaint);

            document.getElementById("successMessage").innerHTML =
                "Complaint submitted successfully!<br>" +
                "Your Complaint ID: " + complaintID;

            issueForm.reset();

        } catch (error) {

            console.error("Complaint submission error:", error);

            alert("Complaint submission failed: " + error.message);

        }

    });

}
