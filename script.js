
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

// XI WARRIORS - WEBSITE SQUAD DISPLAY

function showFullSquad() {

    const squadSection = document.getElementById("fullSquad");

    squadSection.hidden = false;

    renderWebsitePlayers();

    squadSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

function renderWebsitePlayers() {

    const playerList = document.getElementById("websitePlayerList");

    if (!playerList) return;

    let players = [];

    try {
        players = JSON.parse(
            localStorage.getItem("xiWarriorsPlayers")
        ) || [];
    } catch (error) {
        players = [];
    }

    playerList.innerHTML = "";

    if (players.length === 0) {
        playerList.textContent = "No players added yet.";
        return;
    }

    players.forEach(function (player) {

        const card = document.createElement("div");
        card.className = "website-player-card";

        if (player.photo) {

            const img = document.createElement("img");
            img.src = player.photo;
            img.alt = player.name;

            img.onerror = function () {
                const placeholder = document.createElement("div");
                placeholder.className = "website-player-placeholder";
                placeholder.textContent = player.name.charAt(0);
                img.replaceWith(placeholder);
            };

            card.appendChild(img);

        } else {

            const placeholder = document.createElement("div");
            placeholder.className = "website-player-placeholder";
            placeholder.textContent = player.name.charAt(0);

            card.appendChild(placeholder);

        }

        const info = document.createElement("div");
        info.className = "website-player-info";

        const name = document.createElement("h3");
        name.textContent = player.name;

        const role = document.createElement("p");
        role.textContent = "Role: " + player.role;

        const jersey = document.createElement("p");
        jersey.textContent = "Jersey Number: " + (player.jersey || "-");

        const batting = document.createElement("p");
        batting.textContent = "Batting: " + (player.batting || "-");

        const bowling = document.createElement("p");
        bowling.textContent = "Bowling: " + (player.bowling || "-");

        const position = document.createElement("p");
        position.className = "player-position";
        position.textContent = player.position;

        info.append(
            name,
            role,
            jersey,
            batting,
            bowling,
            position
        );

        card.appendChild(info);

        playerList.appendChild(card);

    });

}

// Refresh squad when admin updates players in another tab

window.addEventListener("storage", function (event) {

    if (event.key === "xiWarriorsPlayers") {

        const squadSection = document.getElementById("fullSquad");

        if (squadSection && !squadSection.hidden) {
            renderWebsitePlayers();
        }

    }

});

