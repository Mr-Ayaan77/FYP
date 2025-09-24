document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".container");
    const pwShowHide = document.querySelectorAll(".showHidePw");
    const pwFields = document.querySelectorAll("#login-password, #signup-password");

    const signUp = document.querySelector(".signup-link");
    const login = document.querySelector(".login-link");

    // Toggle password visibility
    pwShowHide.forEach(eyeIcon => {
        eyeIcon.addEventListener("click", () => {
            pwFields.forEach(pwField => {
                const isPassword = pwField.type === "password";
                pwField.type = isPassword ? "text" : "password";
            });

            // Toggle all eye icons
            pwShowHide.forEach(icon => {
                icon.classList.toggle("uil-eye");
                icon.classList.toggle("uil-eye-slash");
            });
        });
    });

    // Switch to Sign Up form
    if (signUp) {
        signUp.addEventListener("click", () => {
            container?.classList.add("active");
        });
    }

    // Switch to Login form
    if (login) {
        login.addEventListener("click", () => {
            container?.classList.remove("active");
        });
    }
});
