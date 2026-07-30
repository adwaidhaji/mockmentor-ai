// ===============================
// MockMentor AI Dashboard
// dashboard.js
// ===============================

document.addEventListener("DOMContentLoaded", () => {
    console.log("Dashboard Loaded Successfully");

    initializeDashboard();
});

function initializeDashboard() {
    initializeNotifications();
    initializeCoachTips();
    initializeChart();
}
// ===============================
// Notification Menu
// ===============================

function initializeNotifications() {

    const notificationBtn =
        document.getElementById("notificationBtn");

    const notificationMenu =
        document.getElementById("notificationMenu");

    if (!notificationBtn || !notificationMenu) return;

    notificationBtn.addEventListener("click", (e) => {

        e.stopPropagation();

        notificationMenu.classList.toggle("active");

    });

    document.addEventListener("click", () => {

        notificationMenu.classList.remove("active");

    });

}
// ===============================
// AI Coach Tips
// ===============================

function initializeCoachTips() {

    const coachButton =
        document.getElementById("coachButton");

    const coachTip =
        document.getElementById("coachTip");

    if (!coachButton || !coachTip) return;

    const tips = [

        "Practice HR questions before technical rounds.",

        "Maintain eye contact while answering.",

        "Explain your projects using the STAR method.",

        "Keep answers concise and structured.",

        "Practice coding daily for at least 30 minutes.",

        "Review your resume before every interview.",

        "Research the company before attending interviews."

    ];

    coachButton.addEventListener("click", () => {

        const randomIndex =
            Math.floor(Math.random() * tips.length);

        coachTip.textContent = tips[randomIndex];

    });

}
// ===============================
// Performance Chart
// ===============================

function initializeChart() {

    const canvas = document.getElementById("performanceChart");

    if (!canvas) return;

    new Chart(canvas, {
        type: "line",
        data: {
            labels: [
                "Mon",
                "Tue",
                "Wed",
                "Thu",
                "Fri",
                "Sat",
                "Sun"
            ],
            datasets: [{
                label: "Interview Score",
                data: [72, 78, 75, 84, 88, 92, 90],
                borderColor: "#2563eb",
                backgroundColor: "rgba(37,99,235,0.15)",
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: true
                }
            },

            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });

}