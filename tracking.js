
import { auth, db } from "./firebase.js";
import {
    collection,
    query,
    where,
    getDocs
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import { onAuthStateChanged } from
"https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const complaintsContainer =
    document.getElementById("complaintsContainer");

onAuthStateChanged(auth, async function(user) {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    try {
            const q = query(
            collection(db, "complaints"),
             where("userId", "==", user.uid)
            );

        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {

            complaintsContainer.innerHTML =
                "<p>You have not submitted any complaints yet.</p>";

            return;
        }

        complaintsContainer.innerHTML = "";

        querySnapshot.forEach(function(doc) {

            const complaint = doc.data();

            const card = document.createElement("div");
            card.className = "complaint-card";

            const heading = document.createElement("h3");
            heading.textContent = "Complaint ID: " + complaint.complaintID;

            const details = document.createElement("p");
            details.textContent =
                "Category: " + complaint.category +
                " | Department: " + complaint.department;

            const location = document.createElement("p");
            location.textContent = "Location: " + complaint.location;

            const priority = document.createElement("p");
            priority.textContent = "Priority: " + complaint.priority;

            const status = document.createElement("p");
            status.textContent = "Status: " + complaint.status;

            card.append(
                heading,
                details,
                location,
                priority,
                status
            );

            complaintsContainer.appendChild(card);

        });

    } catch (error) {

        console.error("Error loading complaints:", error);

        complaintsContainer.textContent =
            "Unable to load complaints. Please try again.";

    }

});
