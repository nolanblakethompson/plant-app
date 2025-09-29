import { showPopup } from './utilities/popup.js';
import { Coins } from './utilities/coins.js';
import { MysteryBox } from './utilities/mysteryBox.js';
import { fetchWeather } from './utilities/weather.js';

const coinManager = new Coins();

document.addEventListener('DOMContentLoaded', () => {

  fetchWeather('02215'); 
  coinManager.updateCoinsDisplay();
  loadShopPlants();
  const box = new MysteryBox("user123");
  box.loadState();
  box.loadImages();

  const button = document.getElementById("mystery-box-button");
  const result = document.getElementById("result");

  button.addEventListener("click", () => {
    const message = box.openBox();
    result.textContent = message;
  });
});
// Regular function

function loadShopPlants() {
  fetch('plants.json')
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {

  localStorage.setItem("shop{plants}", JSON.stringify(data));
      renderShopCards(data);
    })
    .catch(error => console.error('Error loading plants:', error));
}
// Regular function

function renderShopCards(plants) {
  const container = document.querySelector("#shop-container");
  if (!container) {
    console.error('Error: #shop-container not found.');
    return;
  }

  plants.forEach((plant) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${plant.image}" class="card-image" alt="${plant.name}" />
      <button class="card-expand-button" data-id="${plant.id}">
        ${plant.name} &#x2192;
      </button>
    `;

    container.appendChild(card);

    const button = card.querySelector(".card-expand-button");
    if (button) {
      button.addEventListener("click", () => {
        if (typeof showPopup === 'function') {
          showPopup(plant.id);
        } else {
          console.error('Error: showPopup function is not defined.');
        }
      });
    }
  });
}

