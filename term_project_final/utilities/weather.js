const apiKey = '4cda4245f26ca1195326819266d454a9';

export function fetchWeather(zipCode) {
    const url = `http:

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            const weatherDiv = document.querySelector('.weather-box');
            if (weatherDiv) {
                const { main, weather } = data;
                const temperature = main.temp;
                const description = weather[0].description;

                weatherDiv.textContent = `Current Weather: ${temperature}°C, ${description}`;
                console.log(`Weather data: ${JSON.stringify(data)}`);
            }
        })
        .catch(error => {
            console.error('Error fetching weather data:', error);
        });
}

