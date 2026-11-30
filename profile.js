
document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // CHECK LOGIN STATUS
    // =========================================

    let currentUser;

    try {
        currentUser = JSON.parse(localStorage.getItem("currentUser"));
    } catch (error) {
        currentUser = null;
    }

    if (!currentUser || !currentUser.email) {
        window.location.href = "index.html";
        return;
    }


    // =========================================
    // GET HTML ELEMENTS
    // =========================================

    const profileForm = document.getElementById("profileForm");

    const profileName = document.getElementById("profileName");
    const profileEmail = document.getElementById("profileEmail");

    const profileDisplayName = document.getElementById("profileDisplayName");
    const profileDisplayEmail = document.getElementById("profileDisplayEmail");
    const profileAvatar = document.getElementById("profileAvatar");

    const logoutButton = document.getElementById("logoutButton");

    // Notification elements
    const notificationModalElement = document.getElementById("profileNotificationModal");
    const notificationIcon = document.getElementById("profileNotificationIcon");
    const notificationTitle = document.getElementById("profileNotificationTitle");
    const notificationMessage = document.getElementById("profileNotificationMessage");

    // Bootstrap notification modal
    const notificationModal = bootstrap.Modal.getOrCreateInstance(
        notificationModalElement
    );


    // =========================================
    // DISPLAY USER INFORMATION
    // =========================================

    function displayProfile() {

        const fullName = currentUser.fullname || "ResearchSpace User";
        const email = currentUser.email || "";

        // Display information in form
        profileName.value = fullName;
        profileEmail.value = email;

        // Display information in profile section
        profileDisplayName.textContent = fullName;
        profileDisplayEmail.textContent = email;

        // Generate user's initials
        const nameParts = fullName.trim().split(/\s+/);

        const initials = nameParts
            .slice(0, 2)
            .map(part => part.charAt(0).toUpperCase())
            .join("");

        profileAvatar.textContent = initials || "U";
    }


    // =========================================
    // SHOW NOTIFICATION
    // =========================================

    function showNotification(title, message, success = true) {

        notificationTitle.textContent = title;
        notificationMessage.textContent = message;

        notificationIcon.className = success
            ? "bi bi-check-circle-fill"
            : "bi bi-exclamation-circle-fill";

        notificationIcon.style.color = success
            ? "#536849"
            : "#B65D50";

        notificationModal.show();
    }


    // =========================================
    // SAVE PROFILE CHANGES
    // =========================================

    profileForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const newName = profileName.value.trim();

        // Validate name
        if (newName.length < 2) {

            showNotification(
                "Invalid Name",
                "Please enter a valid name with at least 2 characters.",
                false
            );

            return;
        }

        const userEmail = currentUser.email.trim().toLowerCase();

        let users = [];

        // Retrieve registered users
        try {

            users = JSON.parse(localStorage.getItem("researchUsers")) || [];

            if (!Array.isArray(users)) {
                throw new Error("Invalid user data.");
            }

        } catch (error) {

            showNotification(
                "Unable to Update Profile",
                "Your account information could not be retrieved. Please try again.",
                false
            );

            return;
        }


        // Find current registered user
        const userIndex = users.findIndex(user =>
            user.email &&
            user.email.trim().toLowerCase() === userEmail
        );


        // Check whether account exists
        if (userIndex === -1) {

            showNotification(
                "Account Not Found",
                "Your registered account could not be found. Please log in again.",
                false
            );

            return;
        }


        // Update registered user's information
        users[userIndex].fullname = newName;

        // Update currently logged-in user
        const updatedUser = {
            ...currentUser,
            fullname: newName
        };


        // Save changes to LocalStorage
        try {

            localStorage.setItem(
                "researchUsers",
                JSON.stringify(users)
            );

            localStorage.setItem(
                "currentUser",
                JSON.stringify(updatedUser)
            );

            // Update current user data
            currentUser = updatedUser;

            // Refresh profile information
            displayProfile();

            // Show success notification
            showNotification(
                "Profile Updated!",
                "Your profile information has been saved successfully."
            );

        } catch (error) {

            showNotification(
                "Update Failed",
                "Unable to save your profile changes. Please try again.",
                false
            );

        }

    });


    // =========================================
    // LOGOUT
    // =========================================

    logoutButton.addEventListener("click", function () {

        localStorage.removeItem("currentUser");

        window.location.href = "index.html";

    });


    // =========================================
    // INITIALIZE PROFILE
    // =========================================

    displayProfile();

});
