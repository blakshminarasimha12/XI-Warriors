
document.addEventListener("DOMContentLoaded", function () {

    const intro = document.getElementById("intro");
    const enterBtn = document.getElementById("enterBtn");
    const skipBtn = document.getElementById("skipBtn");

    // Close the cinematic intro
    function closeIntro() {
        if (!intro) return;

        intro.classList.add("intro-hidden");

        setTimeout(function () {
            intro.style.display = "none";
        }, 1000);
    }

    // Enter button
    if (enterBtn) {
        enterBtn.addEventListener("click", closeIntro);
    }

    // Skip button
    if (skipBtn) {
        skipBtn.addEventListener("click", closeIntro);
    }

    // Automatic intro close after 10 seconds
    if (intro) {
        setTimeout(closeIntro, 10000);
    }

    // Mobile navigation
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("nav-open");
        });

        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("nav-open");
            });
        });
    }

    // Current year
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});

