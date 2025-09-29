import { Coins } from './coins.js';
import {Alert} from "./alerts.js";

const coinManager = new Coins();
const alertManager = new Alert();

export class MysteryBox {
// Class method or shorthand function
  constructor(userId) {
    this.userId = userId;
    this.rewards = ["coin", "plant"];
    this.maxBoxes = 3; 
    this.boxIntervalMinutes = 30;
    this.cooldownSeconds = 10;

    
    this.usesRemaining = 1;
    this.lastOpened = null;
    this.lastBoxTime = Date.now();

    this.loadState();
    this.regenerateBoxes();
    this.showBoxStatus();
  }
// Class method or shorthand function

  regenerateBoxes() {
    const now = Date.now();
    const intervalMs = this.boxIntervalMinutes * 60 * 1000;

    let boxesToAdd = Math.floor((now - this.lastBoxTime) / intervalMs);
    if (boxesToAdd > 0) {
      this.usesRemaining = Math.min(this.usesRemaining + boxesToAdd, this.maxBoxes);
      this.lastBoxTime += boxesToAdd * intervalMs;
      this.saveState();
    }
  }
// Class method or shorthand function

  showBoxStatus() {
    console.log(`You have ${this.usesRemaining} mystery box(es)!`);
    const display = document.getElementById('box-count');
    if (display) {
      display.textContent = `You have ${this.usesRemaining} mystery box(es)!`;
    }
  }
// Class method or shorthand function

  canOpen() {
    const now = Date.now();
    if (this.usesRemaining <= 0) return false;
    if (this.lastOpened && now - this.lastOpened < this.cooldownSeconds * 1000) return false;
    return true;
  }
// Class method or shorthand function

  openBox(event) {
    this.regenerateBoxes(); 

    if (!this.canOpen()) {
      alertManager.createAlert("You can't open the box yet!", "neutral");
      return "";
    }

    const reward = this.getRandomReward(event);
    this.usesRemaining--;
    this.lastOpened = Date.now();
    this.saveState();
    this.showBoxStatus();
    alertManager.createAlert(`You got: ${reward}!`, "positive");
  }
// Class method or shorthand function

  getRandomReward(event) {
    const weights = [0.7, 0.3]; 
    const random = Math.random();
    let cumulativeWeight = 0;

    for (let i = 0; i < this.rewards.length; i++) {
        cumulativeWeight += weights[i];
        if (random < cumulativeWeight) {
          const reward = this.rewards[i];
          if (reward === "coin") {
            const coinAmount = this.coinReward(event); 
            return `${coinAmount} coins!`; 
          } else if (reward === "plant") {
            const plantReward = this.plantReward(); 
            return plantReward; 
          }
       
      }
    }
  }
// Class method or shorthand function

  coinReward(event) {
    const rewardAmount = Math.floor(Math.random() * 500) + 1;
    const coinsData = JSON.parse(localStorage.getItem('coins'));

    if (coinsData?.user) {
      coinsData.user.coins += rewardAmount;
      localStorage.setItem('coins', JSON.stringify(coinsData));
      coinManager.updateCoinsDisplay();

      coinManager.animateCoinGain(rewardAmount, event);
    } else {
      console.error('Error: Coins data not found in localStorage.');
    }
    return rewardAmount;
  }
// Class method or shorthand function

  plantReward() {
    const gardenKey = "garden{plants}";
    const shopKey = "shop{plants}";

    
    const allPlants = JSON.parse(localStorage.getItem(shopKey)) || [];
    const garden = JSON.parse(localStorage.getItem(gardenKey)) || [];

    if (!Array.isArray(allPlants) || allPlants.length === 0) {
        alert("No plants available in the shop to add!");
        return;
    }

    
    const randomPlant = allPlants[Math.floor(Math.random() * allPlants.length)];

    
    const newPlantId = Date.now() + Math.floor(Math.random() * 1000);
    const plantToAdd = { ...randomPlant, id: newPlantId };

    
    garden.push(plantToAdd);
    localStorage.setItem(gardenKey, JSON.stringify(garden));

    return plantToAdd.name
  }
// Class method or shorthand function

  saveState() {
    const data = {
      usesRemaining: this.usesRemaining,
      lastOpened: this.lastOpened,
      lastBoxTime: this.lastBoxTime,
    };
    localStorage.setItem(`mysteryBox_${this.userId}`, JSON.stringify(data));
  }
// Class method or shorthand function

  loadState() {
    const data = JSON.parse(localStorage.getItem(`mysteryBox_${this.userId}`));
    if (data) {
      this.usesRemaining = data.usesRemaining ?? 1;
      this.lastOpened = data.lastOpened ?? null;
      this.lastBoxTime = data.lastBoxTime ?? Date.now();
    }
  }
// Class method or shorthand function
  async loadImages() {
    try {
      const boxResponse = await fetch('assets/box.png');
      const openBoxResponse = await fetch('assets/open-box.png');
      const container = document.querySelector('.mystery-box-container');

      if (!boxResponse.ok || !openBoxResponse.ok) {
        throw new Error('Failed to load images');
      }

      const boxBlob = await boxResponse.blob();
      const openBoxBlob = await openBoxResponse.blob();

      const boxUrl = URL.createObjectURL(boxBlob);
      const openBoxUrl = URL.createObjectURL(openBoxBlob);

      
      const mysteryBox = document.createElement('img');
      mysteryBox.src = boxUrl; 
      mysteryBox.alt = 'Mystery Box';
      mysteryBox.style.cursor = 'pointer';
      mysteryBox.style.width = '30px'; 
      mysteryBox.style.height = '30px';

      
      container.addEventListener('mouseover', () => {
        mysteryBox.src = openBoxUrl; 
      });

      container.addEventListener('mouseout', () => {
        mysteryBox.src = boxUrl; 
      });

      
      if (container) {
        container.appendChild(mysteryBox);
      } else {
        console.error('Mystery box container not found in the DOM.');
      }
    } catch (error) {
      console.error('Error loading images:', error);
    }
  }
}
