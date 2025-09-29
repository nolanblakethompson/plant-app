
import { Coins } from './coins.js';
import {Alert} from "./alerts.js";

const alertManager = new Alert();
const coinManager = new Coins();

export class Plant {
// Class method or shorthand function
    constructor() {
        this.gardenKey = "garden{plants}";
        this.shopKey = "shop{plants}";
        this.gardenData = JSON.parse(localStorage.getItem(this.gardenKey)) || [];
    }
// Class method or shorthand function

    addToGarden(plantId) {
        const allPlants = JSON.parse(localStorage.getItem(this.shopKey)) || [];

        if (!Array.isArray(allPlants) || allPlants.length === 0) {
            console.error("No plants available in the shop to add!");
            return;
        }

        const plant = allPlants.find(p => p.id === plantId);
        if (!plant) {
            console.error(`Plant not found with ID: ${plantId}`);
            return;
        }

        const garden = JSON.parse(localStorage.getItem(this.gardenKey)) || [];
        const newPlantId = Date.now() + Math.floor(Math.random() * 1000);
        const plantToAdd = { ...plant, id: newPlantId };
        garden.push(plantToAdd);
        localStorage.setItem(this.gardenKey, JSON.stringify(garden));
        console.log(`Plant "${plantToAdd.name}" added to the garden with new ID: ${plantToAdd.id}`);
    }
// Class method or shorthand function

    
    renderGarden() {
        const container = document.getElementById("garden-container");

        if (container && this.gardenData.length > 0) {
            container.innerHTML = ""; 
            this.gardenData.forEach((item) => {
                const card = document.createElement("div");
                card.classList.add("card");

                card.innerHTML = `
                    <button class="card-water" data-id="${item.id}">
                        <img src="${item.imageTwo}" class="card-image" />
                    </button>
                    <button data-id="${item.id}" id=removeBtn class="btn-secondary"> Sell </button>
                `;

                container.appendChild(card);

                const waterButton = card.querySelector(".card-water");
                waterButton.addEventListener("click", (event) => {
                    this.handleWaterButton(item.id, event); 
                });
            });
        } else if (container) {
            container.innerHTML = `<p>No plants in your garden yet! Visit the shop and buy some :) </p>`;
        }
    }
// Class method or shorthand function

    handleWaterButton(plantId, event) {
    const plant = this.gardenData.find((p) => p.id === plantId);
  
    if (!plant) {
      console.error("Plant not found with ID:", plantId);
      return;
    }
  
    const coinsData = JSON.parse(localStorage.getItem("coins")) || { user: { coins: 0 } };
    const currentCoins = coinsData.user.coins;
  
    plant.water += 1;
    coinsData.user.coins = currentCoins + plant.earns;
  
    localStorage.setItem("garden{plants}", JSON.stringify(this.gardenData));
    
    localStorage.setItem("coins", JSON.stringify(coinsData));
  
    coinManager.updateCoinsDisplay();
    coinManager.trackClick(event);
    coinManager.animateCoinGain(plant.earns, event);
    
    if (event && event.clientX !== undefined && event.clientY !== undefined) {
      const coinImage = document.createElement("img");
      coinImage.src = "./assets/coin.png";
      coinImage.alt = "Coin";
      coinImage.style.position = "absolute";
      coinImage.style.width = "30px";
      coinImage.style.height = "30px";
      coinImage.style.pointerEvents = "none";
      coinImage.style.left = `${event.clientX}px`;
      coinImage.style.top = `${event.clientY}px`;
      coinImage.style.transition = "transform 1s ease, opacity 1s ease";
  
      document.body.appendChild(coinImage);
  
      requestAnimationFrame(() => {
        coinImage.style.transform = "translateY(-100px)";
        coinImage.style.opacity = "0";
      });
  
      setTimeout(() => {
        coinImage.remove();
      }, 1000);
    }
  }
// Class method or shorthand function

    async removeFromGarden(plantId) {
        const coinsData = JSON.parse(localStorage.getItem("coins")) || { user: { coins: 0 } };
        const currentCoins = coinsData.user.coins;

        console.log("Plant ID to remove:", plantId);
        console.log("Current garden:", this.gardenData);
        const plantToRemove = this.gardenData.find(p => p.id === Number(plantId));

        
        if (!plantToRemove) {
            console.error(`Plant with ID ${plantId} not found in the garden.`);
            return;
        }

        
        const sellValue = plantToRemove.sell || 0; 

        const isConfirmed = await alertManager.createAlert(`Are you sure you want to sell this plant for ${sellValue}?`, "warning");
        if (!isConfirmed) {
            console.log("Plant removal canceled.");
            return; 
        }

        coinsData.user.coins = currentCoins + sellValue;
        console.log(`Added ${sellValue} coins. New total: ${coinsData.user.coins}`);


        this.gardenData = this.gardenData.filter(p => p.id !== Number(plantId));
        console.log("Updated garden after removal:", this.gardenData);

        
        localStorage.setItem(this.gardenKey, JSON.stringify(this.gardenData));
        localStorage.setItem("coins", JSON.stringify(coinsData));
        console.log(`Plant with ID ${plantId} removed from garden.`);

        coinManager.updateCoinsDisplay();
        this.renderGarden();
    }
// Class method or shorthand function

    getPlantImage(plantId) {
// Class method or shorthand function
        switch(plantId.growth) {
            case "seedling":
                return "./assets/seedling.png";  
            case "bloom":
                return "./assets/bloom.png";  
        }
    }

    }

