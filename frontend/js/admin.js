// // Fetch all feedbacks from backend API
// function fetchFeedbacks() {
//     fetch("http://localhost:5000/api/feedback")
//         .then(response => response.json())
//         .then(data => {
//             const feedbackList = document.getElementById("feedbackList");
//             feedbackList.innerHTML = ""; // Clear existing list
//             data.forEach(feedback => {
//                 const li = document.createElement("li");
//                 li.textContent = `Name: ${feedback.name} | Email: ${feedback.email} | Message: ${feedback.message}`;
//                 feedbackList.appendChild(li);
//             });
//         })
//         .catch(error => console.error("Error fetching feedbacks:", error));
// }

// // Fetch all surveys from backend API
// function fetchSurveys() {
//     fetch("http://localhost:5000/api/survey")
//         .then(response => response.json())
//         .then(data => {
//             const surveyList = document.getElementById("surveyList");
//             surveyList.innerHTML = ""; // Clear existing list
//             data.forEach(survey => {
//                 const li = document.createElement("li");
//                 li.textContent = `Age: ${survey.age} | Satisfaction: ${survey.satisfaction}`;
//                 surveyList.appendChild(li);
//             });
//         })
//         .catch(error => console.error("Error fetching surveys:", error));
// }



// Feedback Chart (using Chart.js)
const ctx = document.getElementById('feedbackChart').getContext('2d');
const feedbackChart = new Chart(ctx, {
    type: 'pie',
    data: {
        labels: ['Positive', 'Neutral', 'Negative'],
        datasets: [{
            data: [70, 20, 10],
            backgroundColor: [
                '#6B1E1E', // Maroon
                '#FF8A80', // Coral
                '#B34478'  // Pink
            ],
        }]
    },
    options: {
        responsive: true
    }
});
