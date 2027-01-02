
document.addEventListener("DOMContentLoaded", function () {

    const playerForm = document.getElementById("playerForm");
    const playerFormContainer = document.getElementById("playerFormContainer");
    const addPlayerBtn = document.getElementById("addPlayerBtn");
    const playerList = document.getElementById("playerList");

    const totalPlayers = document.getElementById("totalPlayers");
    const totalBatsmen = document.getElementById("totalBatsmen");
    const totalBowlers = document.getElementById("totalBowlers");
    const totalAllrounders = document.getElementById("totalAllrounders");

    let editingPlayerId = null;
    let selectedPhotoData = "";

    const defaultPlayers = [
        {
            id: 1,
            name: "Y VENKATA CHIRANJEEVI REDDY",
            role: "All-rounder",
            jersey: "-",
            batting: "-",
            bowling: "-",
            position: "Captain",
            photo: ""
        },
        {
            id: 2,
            name: "EDIGA VANNURSWAMY",
            role: "All-rounder",
            jersey: "-",
            batting: "-",
            bowling: "-",
            position: "Vice Captain",
            photo: ""
        },
        {
            id: 3,
            name: "B. LAKSHMI NARASIMHA REDDY",
            role: "All-rounder",
            jersey: "09",
            batting: "Right Hand",
            bowling: "Right Arm",
            position: "Player",
            photo: ""
        }
    ];
    const photoInput = document.getElementById("playerPhoto");
const photoPreview = document.getElementById("photoPreview");

photoInput.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        this.value = "";
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        alert("Photo size must be below 2 MB.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
        selectedPhotoData = event.target.result;
        photoPreview.src = selectedPhotoData;
        photoPreview.style.display = "block";
    };

    reader.readAsDataURL(file);
});
    let players;

    try {
        const savedPlayers = localStorage.getItem("xiWarriorsPlayers");
        players = savedPlayers ? JSON.parse(savedPlayers) : defaultPlayers;
        if (!Array.isArray(players)) players = defaultPlayers;
    } catch (error) {
        players = defaultPlayers;
    }

    function savePlayers() {
        localStorage.setItem("xiWarriorsPlayers", JSON.stringify(players));
    }

    function updateStatistics() {
        totalPlayers.textContent = players.length;

        totalBatsmen.textContent =
            players.filter(p => p.role === "Batsman").length;

        totalBowlers.textContent =
            players.filter(p => p.role === "Bowler").length;

        totalAllrounders.textContent =
            players.filter(p => p.role === "All-rounder").length;
    }

    function renderPlayers() {
        playerList.innerHTML = "";

        players.forEach(function (player) {

            const card = document.createElement("div");
            card.className = "player-card";

            const photo = document.createElement("div");
            photo.className = "player-photo";

            if (player.photo) {
                const img = document.createElement("img");
                img.src = player.photo;
                img.alt = player.name;
                img.onerror = function () {
                    photo.innerHTML = "";
                    const fallback = document.createElement("span");
                    fallback.textContent = player.name.charAt(0);
                    photo.appendChild(fallback);
                };
                photo.appendChild(img);
            } else {
                const initials = document.createElement("span");
                initials.textContent = player.name.charAt(0);
                photo.appendChild(initials);
            }

            const info = document.createElement("div");
            info.className = "player-info";

            const name = document.createElement("h3");
            name.textContent = player.name;

            const role = document.createElement("p");
            role.textContent = "Role: " + player.role;

            const jersey = document.createElement("p");
            jersey.textContent = "Jersey: " + (player.jersey || "-");

            const batting = document.createElement("p");
            batting.textContent = "Batting: " + (player.batting || "-");

            const bowling = document.createElement("p");
            bowling.textContent = "Bowling: " + (player.bowling || "-");

            const position = document.createElement("p");
            position.textContent = "Position: " + player.position;

            const actions = document.createElement("div");
            actions.className = "player-actions";

            const editButton = document.createElement("button");
            editButton.className = "edit-btn";
            editButton.textContent = "EDIT";
            editButton.addEventListener("click", function () {
                editPlayer(player.id);
            });

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "DELETE";
            deleteButton.addEventListener("click", function () {
                deletePlayer(player.id);
            });

            actions.append(editButton, deleteButton);

            info.append(name, role, jersey, batting, bowling, position, actions);
            card.append(photo, info);
            playerList.appendChild(card);
        });

        updateStatistics();
    }

    addPlayerBtn.addEventListener("click", function () {
        editingPlayerId = null;
        playerForm.reset();
        playerFormContainer.hidden = false;
        playerForm.scrollIntoView({ behavior: "smooth" });
    });

    playerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const player = {
            id: editingPlayerId || Date.now(),
            name: document.getElementById("playerName").value.trim(),
            role: document.getElementById("playerRole").value,
            jersey: document.getElementById("jerseyNumber").value.trim(),
            batting: document.getElementById("battingStyle").value.trim(),
            bowling: document.getElementById("bowlingStyle").value.trim(),
            position: document.getElementById("playerPosition").value,
            photo: selectedPhotoData
        };

        if (!player.name) {
            alert("Please enter player name.");
            return;
        }

        if (editingPlayerId) {
            players = players.map(function (oldPlayer) {
                return oldPlayer.id === editingPlayerId ? player : oldPlayer;
            });
        } else {
            players.push(player);
        }

        savePlayers();
        renderPlayers();

        playerForm.reset();
        selectedPhotoData = "";
photoPreview.style.display = "none";
photoInput.value = "";
        playerFormContainer.hidden = true;
        editingPlayerId = null;

        alert("Player saved successfully!");
    });

    function editPlayer(id) {
        const player = players.find(p => p.id === id);
        if (!player) return;

        editingPlayerId = id;

        document.getElementById("playerName").value = player.name;
        document.getElementById("playerRole").value = player.role;
        document.getElementById("jerseyNumber").value = player.jersey;
        document.getElementById("battingStyle").value = player.batting;
        document.getElementById("bowlingStyle").value = player.bowling;
        document.getElementById("playerPosition").value = player.position;
        selectedPhotoData = player.photo || "";
photoInput.value = "";

if (selectedPhotoData) {
    photoPreview.src = selectedPhotoData;
    photoPreview.style.display = "block";
} else {
    photoPreview.style.display = "none";
}

        playerFormContainer.hidden = false;
        playerForm.scrollIntoView({ behavior: "smooth" });

        addPlayerBtn.textContent = "Editing Player";
    }

    function deletePlayer(id) {
        const player = players.find(p => p.id === id);
        if (!player) return;

        const confirmDelete = confirm(
            "Are you sure you want to delete " + player.name + "?"
        );

        if (!confirmDelete) return;

        players = players.filter(p => p.id !== id);

        savePlayers();
        renderPlayers();

        alert("Player deleted successfully!");
    }

    document.getElementById("year").textContent = new Date().getFullYear();

    renderPlayers();

});
