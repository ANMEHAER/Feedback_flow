// Handle Feedback Form Submission
document.getElementById("feedbackForm").addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validate
    if (!name || !email || !message) {
        document.getElementById("feedbackStatus").textContent = "Please fill in all fields.";
        return;
    }

    // Send data to backend API
    fetch("http://localhost:5000/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message })
    })
        .then((response) => response.json())
        .then((data) => {
            document.getElementById("feedbackStatus").textContent = "Thank you for your feedback!";
            document.getElementById("feedbackForm").reset();
        })
        .catch((error) => {
            console.error("Error:", error);
            document.getElementById("feedbackStatus").textContent = "An error occurred. Please try again later.";
        });
});
