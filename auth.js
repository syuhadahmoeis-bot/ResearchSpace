
// ======================================
// RESEARCHSPACE AUTHENTICATION SYSTEM
// ======================================


// ======================================
// NOTIFICATION FUNCTION
// ======================================

function showNotification(title, message, type, buttonText, callback = null) {

    const modalElement = document.getElementById("notificationModal");

    const modal = bootstrap.Modal.getOrCreateInstance(modalElement);

    const icon = document.getElementById("notificationIcon");
    const titleElement = document.getElementById("notificationTitle");
    const messageElement = document.getElementById("notificationMessage");
    const button = document.getElementById("notificationButton");

    titleElement.textContent = title;
    messageElement.textContent = message;
    button.textContent = buttonText;

    if (type === "success") {

        icon.innerHTML = `
            <i class="bi bi-check-circle-fill"
            style="font-size: 55px; color: #66765B;"></i>
        `;

    } else if (type === "error") {

        icon.innerHTML = `
            <i class="bi bi-x-circle-fill"
            style="font-size: 55px; color: #B85C50;"></i>
        `;

    } else {

        icon.innerHTML = `
            <i class="bi bi-exclamation-circle-fill"
            style="font-size: 55px; color: #B49A68;"></i>
        `;

    }

    // Replace button to prevent duplicate events
    const newButton = button.cloneNode(true);
    button.replaceWith(newButton);

    newButton.addEventListener("click", function() {

        if (callback !== null) {
            callback();
        }

    });

    modal.show();
}



// ======================================
// REGISTER SYSTEM
// ======================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        let users = JSON.parse(localStorage.getItem("researchUsers")) || [];


        // Password length validation
        if (password.length < 6) {

            showNotification(
                "Weak Password!",
                "Your password must contain at least 6 characters.",
                "warning",
                "Try Again"
            );

            return;
        }


        // Password confirmation
        if (password !== confirmPassword) {

            showNotification(
                "Password Does Not Match!",
                "Please make sure both passwords are the same.",
                "error",
                "Try Again"
            );

            return;
        }


        // Check existing email
        const existingUser = users.find(user => user.email === email);

        if (existingUser) {

            showNotification(
                "Email Already Exists!",
                "This email has already been registered. Please use another email.",
                "error",
                "Try Again"
            );

            return;
        }


        // Create new account
        const newUser = {
            fullname: fullname,
            email: email,
            password: password
        };

        users.push(newUser);

        localStorage.setItem("researchUsers", JSON.stringify(users));


        // Success notification
        showNotification(
            "Registration Successful!",
            "Your account has been created successfully. Welcome to ResearchSpace!",
            "success",
            "Continue to Login",
            function() {
                window.location.href = "index.html";
            }
        );

    });

}



// ======================================
// LOGIN SYSTEM
// ======================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;

        let users = JSON.parse(localStorage.getItem("researchUsers")) || [];

        const existingUser = users.find(user => user.email === email);


        // Check email
        if (!existingUser) {

            showNotification(
                "Account Not Found!",
                "We could not find an account with this email address. Please register first.",
                "error",
                "Try Again"
            );

            return;
        }


        // Check password
        if (existingUser.password !== password) {

            showNotification(
                "Incorrect Password!",
                "The password you entered is incorrect. Please try again.",
                "error",
                "Try Again"
            );

            return;
        }


        // Save current user
        localStorage.setItem("currentUser", JSON.stringify({
            fullname: existingUser.fullname,
            email: existingUser.email
        }));


        // Login success
        showNotification(
            "Login Successful!",
            "Welcome back, " + existingUser.fullname + "! You have successfully signed in to ResearchSpace.",
            "success",
            "Go to Dashboard",
            function() {
                window.location.href = "dashboard.html";
            }
        );

    });

}



// ======================================
// FORGOT PASSWORD SYSTEM
// ======================================

// Open Forgot Password Modal

const forgotPasswordLink = document.getElementById("forgotPasswordLink");

if (forgotPasswordLink) {

    forgotPasswordLink.addEventListener("click", function(event) {

        event.preventDefault();

        const resetForm = document.getElementById("resetPasswordForm");

        if (resetForm) {
            resetForm.reset();
        }

        const resetModalElement = document.getElementById("forgotPasswordModal");

        const resetModal = bootstrap.Modal.getOrCreateInstance(resetModalElement);

        resetModal.show();

    });

}



// ======================================
// RESET PASSWORD FUNCTION
// ======================================

const resetPasswordForm = document.getElementById("resetPasswordForm");

if (resetPasswordForm) {

    resetPasswordForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get reset information
        const email = document.getElementById("resetEmail").value.trim().toLowerCase();

        const newPassword = document.getElementById("newPassword").value;

        const confirmNewPassword = document.getElementById("confirmNewPassword").value;


        // Get registered users
        let users = JSON.parse(localStorage.getItem("researchUsers")) || [];


        // Find registered account
        const existingUser = users.find(user => user.email === email);


        // Check email
        if (!existingUser) {

            showNotification(
                "Account Not Found!",
                "We could not find an account with this email address.",
                "error",
                "Try Again"
            );

            return;
        }


        // Check password length
        if (newPassword.length < 6) {

            showNotification(
                "Weak Password!",
                "Your new password must contain at least 6 characters.",
                "warning",
                "Try Again"
            );

            return;
        }


        // Check password confirmation
        if (newPassword !== confirmNewPassword) {

            showNotification(
                "Password Does Not Match!",
                "Please make sure both new passwords are the same.",
                "error",
                "Try Again"
            );

            return;
        }


        // Update password
        existingUser.password = newPassword;

        localStorage.setItem("researchUsers", JSON.stringify(users));


        // Close reset modal
        const resetModalElement = document.getElementById("forgotPasswordModal");

        const resetModal = bootstrap.Modal.getOrCreateInstance(resetModalElement);

        resetModal.hide();


        // Show success notification
        showNotification(
            "Password Reset Successful!",
            "Your password has been updated. You can now sign in using your new password.",
            "success",
            "Back to Login",
            function() {

                resetPasswordForm.reset();

                document.getElementById("email").value = email;

                document.getElementById("password").value = "";

            }
        );

    });

}


