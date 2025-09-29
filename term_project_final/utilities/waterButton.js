import { Coins } from './coins.js';

const coinManager = new Coins();

export function handleWaterButton(plantId, event) {
    
    const gardenData = JSON.parse(localStorage.getItem("garden{plants}")) || [];
    const plant = gardenData.find((p) => p.id === plantId);
  
    if (!plant) {
      console.error("Plant not found with ID:", plantId);
      return;
    }
  
    
    const coinsData = JSON.parse(localStorage.getItem("coins")) || { user: { coins: 0 } };
    const currentCoins = coinsData.user.coins;
  
    plant.water += 1;
    coinsData.user.coins = currentCoins + plant.earns;
  
    
    localStorage.setItem("garden{plants}", JSON.stringify(gardenData));
  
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
  