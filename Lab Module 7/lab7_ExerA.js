// Automatic Image Slideshow
let slideIndex = 0;
function showSlides() {
    let slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}
showSlides();

// Volunteer Registration Progress Bar, Percentage Text, Full Message, and Reset (Requirement 6)
let progress = 0;
const bar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const statusMessage = document.getElementById("status-message");

// Increase progress by 10% on each Join click until reaching 100%
joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        bar.style.width = progress + "%";
        bar.textContent = progress + "%";
        progressText.textContent = progress + "%";

        // Display full message and disable Join button at 100%
        if (progress === 100) {
            statusMessage.textContent = "Registration full!";
            joinBtn.disabled = true;
        }
    }
});

// Reset progress bar, text, status message, and re-enable Join button
resetBtn.addEventListener("click", function () {
    progress = 0;
    bar.style.width = "0%";
    bar.textContent = "0%";
    progressText.textContent = "0%";
    statusMessage.textContent = "";
    joinBtn.disabled = false;
});

// Independent FAQ Accordion using querySelectorAll (Requirement 7)
const collapsibleButtons = document.querySelectorAll(".collapsible");
collapsibleButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // Select only the answer panel immediately following the clicked question button
        const panel = this.nextElementSibling;
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});