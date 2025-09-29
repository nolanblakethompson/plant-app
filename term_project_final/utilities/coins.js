import { Alert } from "./alerts.js";

const alertManager = new Alert();

export class Coins {
// Class method or shorthand function
  constructor() {
    document.addEventListener('DOMContentLoaded', () => {
      this.loadCoinsData();
      this.clickCount = 0;
      this.clickThreshold = this.getRandomThreshold();
    });

    this.coinImagePath = "./assets/coin.png"; 
    this.coinSize = 30;                       
  }
// Class method or shorthand function

  loadCoinsData() {
    fetch('coins.json')
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        if (!localStorage.getItem('coins')) {
          localStorage.setItem('coins', JSON.stringify(data));
        }
        this.updateCoinsDisplay();
      })
      .catch(error => console.error('Error loading coins.json:', error));
  }
// Class method or shorthand function

  handlePurchase(selectedPlant) {
    const coinsData = JSON.parse(localStorage.getItem('coins'));

    if (coinsData?.user) {
      const userCoins = coinsData.user.coins;

      if (userCoins >= selectedPlant.cost) {
        coinsData.user.coins -= selectedPlant.cost;
        localStorage.setItem('coins', JSON.stringify(coinsData));
        alertManager.createAlert(`${selectedPlant.name} added to your garden!`, "positive");
        this.updateCoinsDisplay();

        return true;
      } else {
        alertManager.createAlert("Not enough coins :(", "neutral");
        return false;
      }
    } else {
      alert('Error: Coins data not found in localStorage.');
      throw new Error('Coins data not found');
    }
  }
// Class method or shorthand function

  updateCoinsDisplay() {
    const coinsData = JSON.parse(localStorage.getItem('coins'));
    const coinsAmount = coinsData?.user?.coins || 0;

    const coinsElement = document.getElementById('coins-amount');
    if (coinsElement) {
      coinsElement.textContent = coinsAmount;
    }
  }
// Class method or shorthand function

  getRandomThreshold() {
    return Math.floor(Math.random() * 41) + 20; 
  }
// Class method or shorthand function

  trackClick(event) {
    this.clickCount++;
  
    if (this.clickCount >= this.clickThreshold) {
      this.doubleCoins(event);
      this.clickCount = 0;
      this.clickThreshold = this.getRandomThreshold();
    }
  }
// Class method or shorthand function
  
  doubleCoins(event) {
    const coinsData = JSON.parse(localStorage.getItem('coins'));
    if (coinsData?.user) {
      const oldCoins = coinsData.user.coins;
      coinsData.user.coins *= 2;
      const addedCoins = coinsData.user.coins - oldCoins;
  
      localStorage.setItem('coins', JSON.stringify(coinsData));
      this.updateCoinsDisplay();
  
      fetch('/api/doubleCoinsEvent', {
        method: 'POST',
        body: JSON.stringify({ timestamp: Date.now() }),
        headers: {
          'Content-Type': 'application/json'
        }
      });
  
      alertManager.createAlert("Double coin reward!", "positive");
      this.animateCoinGain(addedCoins, event, this.coinSize + 2); 
    }
  }
// Class method or shorthand function
  
  animateCoinGain(amount, event, size = this.coinSize) {
    if (!event) return;

    const coinImage = document.createElement("img");
    coinImage.src = this.coinImagePath;
    coinImage.alt = "+coins";
    coinImage.style.position = "fixed";
    coinImage.style.left = `${event.clientX}px`;
    coinImage.style.top = `${event.clientY}px`;
    coinImage.style.width = `${size}px`;
    coinImage.style.height = `${size}px`;
    coinImage.style.zIndex = "9999";
    coinImage.style.pointerEvents = "none";
    coinImage.style.transition = "transform 1s ease, opacity 1s ease";

    const label = document.createElement("div");
    label.textContent = `+${amount}`;
    label.style.position = "fixed";
    label.style.left = `${event.clientX + size}px`;
    label.style.top = `${event.clientY}px`;
    label.style.fontWeight = "bold";
    label.style.fontSize = "14px";
    label.style.color = "gold";
    label.style.zIndex = "9999";
    label.style.pointerEvents = "none";
    label.style.transition = "transform 1s ease, opacity 1s ease";

    document.body.appendChild(coinImage);
    document.body.appendChild(label);

    requestAnimationFrame(() => {
      coinImage.style.transform = "translateY(-100px)";
      coinImage.style.opacity = "0";
      label.style.transform = "translateY(-100px)";
      label.style.opacity = "0";
    });

    setTimeout(() => {
      coinImage.remove();
      label.remove();
    }, 1000);
  }
}