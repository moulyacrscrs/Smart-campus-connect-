
import { auth, db } from "./firebase.js";

import {
  collection,
  getDocs,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const ADMIN_EMAIL = "moulyacrscrs@gmail.com";

const list = document.getElementById("complaintsList");
const message = document.getElementById("message");

document.getElementById("refreshBtn").addEventListener("click", loadComplaints);

document.getElementById("logoutBtn").addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "login.html";
});

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  if (user.email?.toLowerCase() !== ADMIN_EMAIL) {
    message.textContent = "Access denied. Admin only.";
    return;
  }

  await loadComplaints();
});

async function loadComplaints() {
  if (auth.currentUser?.email?.toLowerCase() !== ADMIN_EMAIL) return;

  message.textContent = "Loading complaints...";
  list.innerHTML = "";

  try {
    const snapshot = await getDocs(collection(db, "complaints"));

    const complaints = snapshot.docs.map(item => ({
      id: item.id,
      ...item.data()
    }));

    document.getElementById("totalCount").textContent = complaints.length;
    document.getElementById("pendingCount").textContent =
      complaints.filter(c => c.status === "Pending").length;
    document.getElementById("progressCount").textContent =
      complaints.filter(c => c.status === "In Progress").length;
    document.getElementById("resolvedCount").textContent =
      complaints.filter(c => c.status === "Resolved").length;

    if (complaints.length === 0) {
      message.textContent = "No complaints found.";
      return;
    }

    message.textContent = "Complaints loaded successfully.";

    complaints.forEach(complaint => {
      const card = document.createElement("div");
      card.className = "complaint";

      const title = document.createElement("h3");
      title.textContent = "Complaint ID: " + (complaint.complaintID || complaint.id);

      const details = document.createElement("p");
      details.textContent =
        "Student: " + (complaint.studentName || "N/A") +
        " | Email: " + (complaint.studentEmail || "N/A") +
        " | Department: " + (complaint.department || "N/A") +
        " | Category: " + (complaint.category || "N/A") +
        " | Location: " + (complaint.location || "N/A") +
        " | Priority: " + (complaint.priority || "N/A") +
        " | Description: " + (complaint.description || "N/A") +
        " | Status: " + (complaint.status || "Pending");

      const select = document.createElement("select");

      ["Pending", "In Progress", "Resolved"].forEach(status => {
        const option = document.createElement("option");
        option.value = status;
        option.textContent = status;
        select.appendChild(option);
      });

      select.value = complaint.status || "Pending";

      const button = document.createElement("button");
      button.textContent = "Update Status";

      button.addEventListener("click", async () => {
        button.disabled = true;

        try {
          await updateDoc(doc(db, "complaints", complaint.id), {
            status: select.value
          });

          message.textContent = "Status updated successfully!";
          await loadComplaints();

        } catch (error) {
          message.textContent = "Update failed: " + error.message;
          button.disabled = false;
        }
      });

      card.append(title, details, select, button);
      list.appendChild(card);
    });

  } catch (error) {
    console.error(error);
    message.textContent = "Error: " + error.message;
  }
}
