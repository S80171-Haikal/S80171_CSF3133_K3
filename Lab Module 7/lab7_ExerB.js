// Select all required form fields that contribute to the progress bar (25% each)
const formFields = [
    document.getElementById("fullname"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const readyMessage = document.getElementById("ready-message");

// Calculate and update form completion percentage whenever a field changes
function updateFormProgress() {
    let filledCount = 0;

    // Count how many of the 4 fields currently contain non-empty input
    formFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    // Each filled field adds 25% (4 fields = 100%)
    const percentage = filledCount * 25;

    // Update progress bar width and text indicators
    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";
    progressText.textContent = percentage + "%";

    // Show "Ready to submit!" only when all 4 fields are filled (100%)
    if (percentage === 100) {
        readyMessage.textContent = "Ready to submit!";
    } else {
        readyMessage.textContent = "";
    }
}

// Listen for both typing ("input") and dropdown selection ("change") events
formFields.forEach(function (field) {
    field.addEventListener("input", updateFormProgress);
    field.addEventListener("change", updateFormProgress);
});

// Coach Profile Card "Contact" button interaction
const contactBtn = document.getElementById("contact-btn");
const coachContactInfo = document.getElementById("coach-contact-info");

contactBtn.addEventListener("click", function () {
    coachContactInfo.textContent = "Email: coach.amirul@kampusfit.edu.my | Office: Sports Complex Room 12";
});

// Handle membership form submission
const membershipForm = document.getElementById("membership-form");
membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for joining KampusFit! Your membership registration has been received.");
    membershipForm.reset();
    updateFormProgress();
});