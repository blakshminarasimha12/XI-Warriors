
document.addEventListener("DOMContentLoaded", function () {

    const playerForm = document.getElementById("playerForm");
    const playerFormContainer = document.getElementById("playerFormContainer");
    const addPlayerBtn = document.getElementById("addPlayerBtn");
    const playerList = document.getElementById("playerList");

    const totalPlayers = document.getElementById("totalPlayers");
    const totalBatsmen = document.getElementById("totalBatsmen");
    const totalBowlers = document.getElementById("totalBowlers");
    const totalAllrounders = document.getElementById("totalAllrounders");

    const photoInput = document.getElementById("playerPhoto");
    const photoPreview = document.getElementById("photoPreview");

    let editingPlayerId = null;
    let selectedPhotoData = "";

    // DEFAULT PLAYERS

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

    // LOAD PLAYERS

    let players;

    try {
        const savedPlayers = localStorage.getItem("xiWarriorsPlayers");

        players = savedPlayers
            ? JSON.parse(savedPlayers)
            : defaultPlayers;

        if (!Array.isArray(players)) {
            players = defaultPlayers;
        }

    } catch (error) {
        players = defaultPlayers;
    }

    // SAVE PLAYERS

    function savePlayers() {
        try {
            localStorage.setItem(
                "xiWarriorsPlayers",
                JSON.stringify(players)
            );
            return true;

        } catch (error) {
            alert("Storage is full. Please use a smaller player photo.");
            return false;
        }
    }

    // PHOTO UPLOAD

    photoInput.addEventListener("change", function () {

        const file = this.files[0];

        if (!file) return;

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            alert("Please select JPG, PNG or WEBP photo.");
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

    // CLEAR PHOTO

    function clearPhoto() {

        selectedPhotoData = "";

        photoInput.value = "";

        photoPreview.src = "";
        photoPreview.style.display = "none";

    }

    // STATISTICS

    function updateStatistics() {

        totalPlayers.textContent = players.length;

        totalBatsmen.textContent =
            players.filter(p => p.role === "Batsman").length;

        totalBowlers.textContent =
            players.filter(p => p.role === "Bowler").length;

        totalAllrounders.textContent =
            players.filter(p => p.role === "All-rounder").length;

    }

    // DISPLAY PLAYERS

    function renderPlayers() {

        playerList.innerHTML = "";

        players.forEach(function (player) {

            const card = document.createElement("div");
            card.className = "player-card";

            // PHOTO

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

            // PLAYER INFORMATION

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

            // EDIT AND DELETE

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

            info.append(
                name,
                role,
                jersey,
                batting,
                bowling,
                position,
                actions
            );

            card.append(photo, info);

            playerList.appendChild(card);

        });

        updateStatistics();

    }

    // ADD PLAYER BUTTON

    addPlayerBtn.addEventListener("click", function () {

        editingPlayerId = null;

        playerForm.reset();

        clearPhoto();

        addPlayerBtn.textContent = "+ Add Player";

        playerFormContainer.hidden = false;

        playerForm.scrollIntoView({
            behavior: "smooth"
        });

    });

    // SAVE PLAYER

    playerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const player = {

            id: editingPlayerId || Date.now(),

            name: document.getElementById("playerName").value.trim(),

            role: document.getElementById("playerRole").value,

            jersey: document.getElementById("jerseyNumber").value.trim(),

            batting: document.getElementById("battingStyle").value,

            bowling: document.getElementById("bowlingStyle").value,

            position: document.getElementById("playerPosition").value,

            photo: selectedPhotoData

        };

        if (!player.name) {
            alert("Please enter player name.");
            return;
        }

        if (editingPlayerId) {

            players = players.map(function (oldPlayer) {

                return oldPlayer.id === editingPlayerId
                    ? player
                    : oldPlayer;

            });

        } else {

            players.push(player);

        }

        if (!savePlayers()) {
            return;
        }

        renderPlayers();

        playerForm.reset();

        clearPhoto();

        playerFormContainer.hidden = true;

        editingPlayerId = null;

        addPlayerBtn.textContent = "+ Add Player";

        alert("Player saved successfully!");

    });

    // EDIT PLAYER

    function editPlayer(id) {

        const player = players.find(p => p.id === id);

        if (!player) return;

        editingPlayerId = id;

        document.getElementById("playerName").value = player.name;

        document.getElementById("playerRole").value = player.role;

        document.getElementById("jerseyNumber").value =
            player.jersey === "-" ? "" : player.jersey;

        document.getElementById("battingStyle").value =
            player.batting === "-" ? "" : player.batting;

        document.getElementById("bowlingStyle").value =
            player.bowling === "-" ? "" : player.bowling;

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

        addPlayerBtn.textContent = "Editing Player";

        playerForm.scrollIntoView({
            behavior: "smooth"
        });

    }

    // DELETE PLAYER

    function deletePlayer(id) {

        const player = players.find(p => p.id === id);

        if (!player) return;

        const confirmDelete = confirm(
            "Are you sure you want to delete " + player.name + "?"
        );

        if (!confirmDelete) return;

        const updatedPlayers = players.filter(p => p.id !== id);

        const oldPlayers = players;

        players = updatedPlayers;

        if (!savePlayers()) {
            players = oldPlayers;
            return;
        }

        renderPlayers();

        alert("Player deleted successfully!");

    }

    // CURRENT YEAR

    document.getElementById("year").textContent =
        new Date().getFullYear();

    // INITIAL DISPLAY

    renderPlayers();

});
