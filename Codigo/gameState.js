export const gameState = {
    inventory: [],
    missions: [
        { id: 1, name: "Cambiar el pañal a Ollie", requiredItem: "panal", completed: false },
        { id: 2, name: "Tira el pañal sucio", requiredItem: "panal-sus", completed: false },
        { id: 3, name: "Alimenta a Ollie", requiredItem: "juguete", completed: false },
        { id: 4, name: "Armar la torre de cubos", requiredItem: "torrecubos", completed: false },
        { id: 5, name: "Llevale el Dinoplush a Ollie para dormir", requiredItem: "dinoplush", completed: false }
    ],
    maxSlots: 6,
    selectedSlot: 0, // Inicia con la primera casilla seleccionada
    volume: 0.5,
    startTime: Date.now(),
    score: 0
};

export function checkCombination() {
    const tieneCubo1 = gameState.inventory.includes("cubo1");
    const tieneCubo2 = gameState.inventory.includes("cubo2");
    const tieneCubo3 = gameState.inventory.includes("cubo3");

    if (tieneCubo1 && tieneCubo2 && tieneCubo3) {
        gameState.inventory = gameState.inventory.filter(item => 
            item !== "cubo1" && item !== "cubo2" && item !== "cubo3"
        );
        gameState.inventory.push("torrecubos");
        gameState.selectedSlot = 0; // Regresa a la primera casilla
        console.log("¡Cubos combinados en una torre!");
    }
}

export function renderInventory() {
    const grid = document.getElementById("inventoryGrid");
    if (!grid) return; 
    grid.innerHTML = ""; 
    
    for (let i = 0; i < gameState.maxSlots; i++) {
        const slot = document.createElement("div");
        slot.classList.add("slot");
        
        if (gameState.selectedSlot === i) slot.classList.add("selected");
        
        slot.onclick = () => {
            gameState.selectedSlot = (gameState.selectedSlot === i) ? null : i;
            renderInventory(); 
        };
        
        if (gameState.inventory[i]) {
            const img = document.createElement("img");
            const itemName = gameState.inventory[i];
            
            if (itemName === "panal") img.src = "../Assets/Object/object.png";
            else if (itemName === "panal-sus") img.src = "../Assets/Object/panal-sus.png"; 
            else if (itemName === "juguete") img.src = "../Assets/Object/object2.png"; 
            else if (itemName === "cubo1" || itemName === "cubo3") img.src = "../Assets/Object/Cubo_M.png"; 
            else if (itemName === "cubo2") img.src = "../Assets/Object/Cubo_D.png"; 
            else if (itemName === "torrecubos") img.src = "../Assets/Object/Torrecubos.png"; 
            else if (itemName === "dinoplush") img.src = "../Assets/Object/Dinoplush.png"; 
            
            slot.appendChild(img);
        }
        grid.appendChild(slot);
    }
}

export function renderMissions() {
    const list = document.getElementById("missionList");
    if (!list) return;
    list.innerHTML = ""; 
    
    // Buscar el índice de la PRIMERA misión que no esté completada
    const currentMissionIndex = gameState.missions.findIndex(m => !m.completed);

    // Si encontró una misión pendiente, dibujarla
    if (currentMissionIndex !== -1) {
        const mission = gameState.missions[currentMissionIndex];
        const li = document.createElement("li");
        li.classList.add("mission-item");
        li.id = "mission-" + currentMissionIndex;
        li.innerText = mission.name;
        list.appendChild(li);
    }
}

export function completeMission(missionIndex) {
    const li = document.getElementById("mission-" + missionIndex);
    if (li) {
        li.classList.add("completed");
        setTimeout(() => {
            gameState.missions[missionIndex].completed = true;
            renderMissions();
        }, 1500);
    } else {
        gameState.missions[missionIndex].completed = true;
        renderMissions();
    }
}

export function resetGameState() {
    gameState.inventory = [];
    gameState.missions.forEach(mission => mission.completed = false);
    gameState.selectedSlot = 0; // Reinicia a la casilla 1
    gameState.startTime = Date.now();
    gameState.score = 0;
}

// ==================================================
// NUEVO: CONTROL DEL INVENTARIO CON TECLAS NUMÉRICAS
// ==================================================
window.addEventListener("keydown", (e) => {
    // Si el jugador presiona un número entre 1 y el máximo de slots (1 al 6)
    if (e.key >= "1" && e.key <= gameState.maxSlots.toString()) {
        gameState.selectedSlot = parseInt(e.key) - 1; // Restamos 1 porque los arrays empiezan en 0
        renderInventory();
    }
});