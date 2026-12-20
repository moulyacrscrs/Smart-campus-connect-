
import { auth, db } from "./firebase.js";

import {
    collection,
    addDoc,
    getDocs,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const CLOUD_NAME = "im4t18xr";
const UPLOAD_PRESET = "campusconnect_items_upload";

const form = document.getElementById("itemForm");
const message = document.getElementById("message");
const itemsList = document.getElementById("itemsList");
const submitBtn = document.getElementById("submitBtn");

let currentUser = null;

onAuthStateChanged(auth, (user) => {
    if (!user) {
        window.location.href = "login.html";
        return;
    }

    currentUser = user;
    loadItems();
});

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!currentUser) return;

    const imageFile = document.getElementById("itemImage").files[0];

    if (imageFile) {
        if (!["image/jpeg", "image/png", "image/webp"].includes(imageFile.type)) {
            message.textContent = "Please select a JPG, PNG or WebP image.";
            return;
        }

        if (imageFile.size > 2 * 1024 * 1024) {
            message.textContent = "Image must be smaller than 2 MB.";
            return;
        }
    }

    submitBtn.disabled = true;
    message.textContent = "Submitting report...";

    try {
        let imageUrl = "";

        if (imageFile) {
            const uploadData = new FormData();
            uploadData.append("file", imageFile);
            uploadData.append("upload_preset", UPLOAD_PRESET);

            const response = await fetch(
                `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
                {
                    method: "POST",
                    body: uploadData
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error?.message || "Image upload failed.");
            }

            imageUrl = result.secure_url;
        }

        const item = {
            type: document.getElementById("type").value,
            itemName: document.getElementById("itemName").value.trim(),
            description: document.getElementById("description").value.trim(),
            location: document.getElementById("location").value.trim(),
            contactName: document.getElementById("contactName").value.trim(),
            contactPhone: document.getElementById("contactPhone").value.trim(),
            contactEmail: currentUser.email || "",
            userId: currentUser.uid,
            studentEmail: currentUser.email || "",
            imageUrl: imageUrl,
            status: "Active",
            createdAt: serverTimestamp()
        };

        await addDoc(collection(db, "lostFound"), item);

        message.textContent = "Report submitted successfully!";
        form.reset();

        await loadItems();

    } catch (error) {
        message.textContent = "Error: " + error.message;
        console.error(error);
    } finally {
        submitBtn.disabled = false;
    }
});

async function loadItems() {
    itemsList.textContent = "Loading items...";

    try {
        const snapshot = await getDocs(collection(db, "lostFound"));

        itemsList.innerHTML = "";

        if (snapshot.empty) {
            itemsList.textContent = "No lost or found items reported yet.";
            return;
        }

        snapshot.forEach((doc) => {
            const item = doc.data();

            const card = document.createElement("div");
            card.className = "item";

            const title = document.createElement("h3");
            title.textContent = `${item.type}: ${item.itemName}`;

            const description = document.createElement("p");
            description.textContent = "Description: " + item.description;

            const location = document.createElement("p");
            location.textContent = "Location: " + item.location;

            const status = document.createElement("p");
            status.textContent = "Status: " + item.status;

            card.append(title);

            if (item.imageUrl) {
                const image = document.createElement("img");
                image.src = item.imageUrl;
                image.alt = item.itemName || "Reported item";
                image.loading = "lazy";
                card.appendChild(image);
            }

            const contact = document.createElement("p");
            contact.textContent =
                "Contact: " + (item.contactName || "Not provided");

            const phone = document.createElement("p");
            phone.textContent =
                "Phone: " + (item.contactPhone || "Not provided");

            const email = document.createElement("p");
            email.textContent =
                "Email: " + (item.contactEmail || item.studentEmail || "Not provided");

            card.append(
                description,
                location,
                status,
                contact,
                phone,
                email
            );

            itemsList.appendChild(card);
        });

    } catch (error) {
        itemsList.textContent = "Unable to load items: " + error.message;
        console.error(error);
    }
}
