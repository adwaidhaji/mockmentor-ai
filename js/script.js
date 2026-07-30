document.addEventListener("DOMContentLoaded", function () {
    console.log(" MockMentor AI Loaded");
});
document.addEventListener("DOMContentLoaded", function () {
    console.log(" MockMentor AI Loaded");
});
function logout() {

    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
        window.location.href = "login.html";
    }

}