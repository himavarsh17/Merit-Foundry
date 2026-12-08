
// PASSWORD VISIBILITY

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.innerText = "Hide";
        togglePassword.setAttribute("aria-label", "Hide password");
    } else {
        passwordInput.type = "password";
        togglePassword.innerText = "Show";
        togglePassword.setAttribute("aria-label", "Show password");
    }

});


// LOGIN FORM

const loginForm = document.getElementById("loginForm");
const formMessage = document.getElementById("formMessage");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;

    formMessage.className = "form-message";

    if (!email || !password) {

        showMessage("Please enter your email and password.", "error");
        return;

    }

    if (password.length < 8) {

        showMessage("Password must contain at least 8 characters.", "error");
        return;

    }

    // Backend authentication will be connected later.

    showMessage(
        "Your form is valid! Student authentication will be enabled after backend integration.",
        "success"
    );

});


// DISPLAY FORM MESSAGE

function showMessage(message, type) {

    formMessage.innerText = message;
    formMessage.className = "form-message " + type;

}


// FORGOT PASSWORD

document.getElementById("forgotPassword")
    .addEventListener("click", function (event) {

        event.preventDefault();

        alert(
            "Password recovery will be available after backend integration."
        );

    });
