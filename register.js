// ==============================
// SHOW / HIDE PASSWORD
// ==============================

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {

    if (password.type === "password") {

        password.type = "text";
        togglePassword.innerHTML = '<i class="fas fa-eye-slash"></i>';

    } else {

        password.type = "password";
        togglePassword.innerHTML = '<i class="fas fa-eye"></i>';

    }

});

// ==============================
// REGISTER BUTTON
// ==============================

const registerBtn = document.querySelector(".register-btn");

registerBtn.addEventListener("click", function (e) {

    e.preventDefault();

    // Get all input values
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const jobRole = document.getElementById("jobRole").value;
    const passwordValue = document.getElementById("password").value;
    const confirmPasswordValue = document.getElementById("confirmPassword").value;

    // Check empty fields
    if (
        fullName === "" ||
        email === "" ||
        phone === "" ||
        jobRole === "" ||
        passwordValue === "" ||
        confirmPasswordValue === ""
    ) {
        alert("Please fill in all fields.");
        return;
    }

    // Check password
    if (passwordValue !== confirmPasswordValue) {
        alert("Passwords do not match!");
        return;
    }

    // Save user in localStorage
    const user = {
        fullName,
        email,
        phone,
        jobRole,
        password: passwordValue
    };

    localStorage.setItem("mockmentorUser", JSON.stringify(user));

    registerBtn.innerHTML = "✓ Account Created";
    registerBtn.disabled = true;

    setTimeout(() => {
        window.location.href = "login.html";
    }, 1500);

});