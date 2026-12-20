
function reportIssue() {
    alert("Welcome to Campus Connect! Issue reporting will be available here.");
}

function showLogin() {
    alert("Campus Connect Login Page - Coming Soon!");
}

function showRegister(event) {

    event.preventDefault();

    let register = document.getElementById(
        "registerSection"
    );

    register.classList.remove("hidden");

}

// Navigate to the complaint page

function reportIssue() {
    window.location.href = "issue.html";
}


// Handle complaint submission

const issueForm = document.getElementById("issueForm");

if (issueForm) {

    issueForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get student details

        let name = document.getElementById("studentName").value;

        let department = document.getElementById("department").value;

        let category = document.getElementById("category").value;

        let location = document.getElementById("location").value;

        let priority = document.getElementById("priority").value;

        let description = document.getElementById("description").value;

        // Generate complaint ID

        let complaintID = "CC" + Date.now();

        // Create complaint object

        let complaint = {
            id: complaintID,
            name: name,
            department: department,
            category: category,
            location: location,
            priority: priority,
            description: description,
            status: "Pending"
        };

        // Save complaint for our prototype

        let complaints = JSON.parse(
            localStorage.getItem("complaints") || "[]"
        );

        complaints.push(complaint);

        localStorage.setItem(
            "complaints",
            JSON.stringify(complaints)
        );

        // Display confirmation

        document.getElementById("successMessage").innerHTML =
            "Complaint submitted successfully!<br>" +
            "Your Complaint ID: " + complaintID;

        // Clear form

        issueForm.reset();

    });

}
