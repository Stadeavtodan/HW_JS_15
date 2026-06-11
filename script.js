const playersContainer = document.getElementById("players");
const teamContainer = document.getElementById("team");
const teamZone = document.getElementById("teamDropZone");
const message = document.getElementById("message");

let team = [];

fetch("players.json")
.then(response => response.json())
.then(players => {

    players.forEach(player => {

        const card = document.createElement("div");

        card.classList.add("card");
        card.draggable = true;

        card.dataset.id = player.id;

        card.innerHTML = `
            <img src="character.png">
            <h3>${player.name}</h3>
            <p><b>Клас:</b> ${player.class}</p>
            <p><b>Рівень:</b> ${player.level}</p>

            <b>Навички:</b>
            <ul>
                ${player.skills.map(skill =>
                    `<li>${skill}</li>`
                ).join("")}
            </ul>

            <p>💪 ${player.stats.strength}</p>
            <p>🏃 ${player.stats.agility}</p>
            <p>🧠 ${player.stats.intelligence}</p>
        `;

        card.addEventListener("dragstart", e => {

            e.dataTransfer.setData(
                "player",
                JSON.stringify(player)
            );

        });

        playersContainer.appendChild(card);

    });

});


teamZone.addEventListener("dragover", e => {
    e.preventDefault();
});

teamZone.addEventListener("drop", e => {

    e.preventDefault();

    const player =
        JSON.parse(
            e.dataTransfer.getData("player")
        );

    message.textContent = "";

    if(team.length >= 3){

        message.textContent =
            "У команді може бути максимум 3 персонажі!";

        return;
    }

    const hasSkill =
        player.skills.includes("Magic") ||
        player.skills.includes("Leadership");

    if(!hasSkill){

        message.textContent =
            "Персонаж не має навички Magic або Leadership!";

        return;
    }

    if(team.find(p => p.id === player.id)){

        message.textContent =
            "Цей персонаж вже у команді!";

        return;
    }

    team.push(player);

    renderTeam();
});


function renderTeam(){

    teamContainer.innerHTML = "";

    team.forEach(player => {

        const div = document.createElement("div");

        div.classList.add("team-card");

        div.innerHTML = `
            <h3>${player.name}</h3>
            <p>${player.class}</p>
            <p>Level ${player.level}</p>
        `;

        teamContainer.appendChild(div);
    });
}