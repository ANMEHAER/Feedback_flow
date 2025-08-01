// Handle Login Form Submission
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Validate inputs
    if (!email || !password) {
        document.getElementById("loginStatus").textContent = "Please fill in all fields.";
        return;
    }

    // Send data to backend API
    fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    })
        .then((response) => response.json())
        .then((data) => {
            if (data.success) {
                document.getElementById("loginStatus").textContent = "Login successful! Redirecting...";
                // Optionally redirect user after login
                setTimeout(() => {
                    window.location.href = "admin.html";
                }, 1500);
            } else {
                document.getElementById("loginStatus").textContent = data.message || "Login failed.";
            }
        })
        .catch((error) => {
            console.error("Error:", error);
            document.getElementById("loginStatus").textContent = "An error occurred. Please try again.";
        });
});
