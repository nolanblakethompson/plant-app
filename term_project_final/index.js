import { Plant } from "./utilities/localStoredGarden.js";
import { fetchWeather } from "./utilities/weather.js";
import { BackgroundChanger } from "./utilities/bgChanges.js";
import { Coins } from "./utilities/coins.js";

const plantManager = new Plant();
const bgManager = new BackgroundChanger();
const coinManager = new Coins();

document.addEventListener("DOMContentLoaded", () => {
    fetchWeather('02215');
    plantManager.renderGarden();

    const content = document.getElementById("content");
    if (content) {
        bgManager.content = content;
        bgManager.setBgDarkGreen();
    } else {
        console.error("content not found");
    }

    document.getElementById("bg-dark-green").addEventListener("click", () => bgManager.setBgDarkGreen());
    document.getElementById("bg-green").addEventListener("click", () => bgManager.setBgGreen());
    document.getElementById("bg-pink").addEventListener("click", () => bgManager.setBgPink());

    
    const existingCoins = localStorage.getItem("coins");
    if (!existingCoins || !JSON.parse(existingCoins).user?.coins) {
        fetch('coins.json')
            .then(res => res.json())
            .then(data => {
                localStorage.setItem("coins", JSON.stringify(data));
                coinManager.updateCoinsDisplay(data.user.coins);
            })
            .catch(error => {
                console.error("Error fetching coins data:", error);
            });
    } else {
        const coinData = JSON.parse(existingCoins);
        coinManager.updateCoinsDisplay(coinData.user.coins);
    }

    document.body.addEventListener("click", function (event) {
        if (event.target && event.target.id === "removeBtn") {
            const plantId = event.target.getAttribute("data-id");
            plantManager.removeFromGarden(plantId);
        }
    });
});
