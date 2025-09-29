import { Plant } from "./localStoredGarden.js";
import { Coins } from './coins.js';

const coinManager = new Coins();
const plantManager = new Plant();

export const showPopup = (plantId) => {
    const popup = document.getElementById("popup");
    if (!popup) {
        console.error("Popup container not found!");
        return;
    }

    const allPlants = JSON.parse(localStorage.getItem("shop{plants}"));
    if (!allPlants) {
        console.error("No plants data found in localStorage!");
        return;
    }

    const selectedPlant = allPlants.find(plant => plant.id === plantId);
    if (!selectedPlant) {
        console.error(`Plant not found with ID: ${plantId}`);
        return;
    }

    popup.innerHTML = `
      <div class="popup-content">
        <div class="popup-close" id="popup-close">&times;</div>
        <img src="${selectedPlant.image}" alt="${selectedPlant.name}" class="popup-image">
        <h2 class="popup-title">${selectedPlant.name}</h2>
        <button class="buy-button" data-id="${selectedPlant.id}">buy me!</button>
        <p class="popup-cost">Costs: $${selectedPlant.cost}</p>
        <p class="popup-earns">Earns: $${selectedPlant.earns}</p>
        <p class="popup-description">${selectedPlant.description}</p>
      </div>
    `;

    popup.style.display = "block";

    
    const buyButton = popup.querySelector(".buy-button");
    const closeButton = popup.querySelector("#popup-close");

    if (buyButton) {
        buyButton.addEventListener("click", () => {
            try {
                const success = coinManager.handlePurchase(selectedPlant);
                if (success) {
                   
    plantManager.addToGarden(selectedPlant.id);
                } else {
                    console.log("Not enough coins to buy the plant.");
                }
            } catch (error) {
                console.error("An error occurred during purchase:", error.message);
            }
        }, { once: true }); 
    } else {
        console.error("Buy button not found in popup!");
    }

    if (closeButton) {
        closeButton.addEventListener("click", () => {
            popup.style.display = "none";
        }, { once: true }); 
    } else {
        console.error("Close button not found in popup!");
    }
};
