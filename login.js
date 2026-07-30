// ==============================
// SHOW / HIDE PASSWORD
// ==============================
console.log("login.js loaded");
const password = document.getElementById("password");
const toggle = document.getElementById("togglePassword");

toggle.addEventListener("click", () => {

    if (password.type === "password") {

        password.type = "text";

        toggle.innerHTML = '<i class="fas fa-eye-slash"></i>';

    } else {

        password.type = "password";

        toggle.innerHTML = '<i class="fas fa-eye"></i>';

    }

});

// ==============================
// LOGIN BUTTON EFFECT
// ==============================

const loginBtn = document.querySelector(".login-btn");

loginBtn.addEventListener("click", function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Check if fields are empty
    if (email === "" || password === "") {
        alert("Please enter your email and password.");
        return;
    }

    // Temporary demo account
    // Get saved user
const savedUser = JSON.parse(localStorage.getItem("mockmentorUser"));

if (!savedUser) {
    alert("No account found. Please register first.");
    return;
}

if (
    email === savedUser.email &&
    password === savedUser.password
) {

    loginBtn.innerHTML = "✓ Welcome";
    loginBtn.disabled = true;

    setTimeout(() => {
        window.location.href = "dashboard.html";
    }, 1000);

} else {

    alert("Invalid email or password.");

}

    if (email === demoEmail && password === demoPassword) {

        loginBtn.innerHTML = "✓ Welcome";
        loginBtn.style.opacity = ".8";

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);

    } else {

        alert("Invalid email or password.");

    }

});