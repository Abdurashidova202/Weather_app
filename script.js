
function getWeather() {
    const city = document.getElementById("city").value.trim();
    const result = document.getElementById("result");

    if (city === "") {
        result.innerText = "Please enter a city name!";
        return;
    }

    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}`)
        .then(response => response.json())
        .then(data => {
            if (!data.results || data.results.length === 0) {
                throw new Error("City not found");
            }

            const foundCity = data.results[0].name;
            const country = data.results[0].country || null;

            // Agar kiritilgan nom bilan topilgan nom mos kelmasa yoki davlat ma'lumoti bo'lmasa
            if (foundCity.toLowerCase() !== city.toLowerCase() || !country) {
                throw new Error("City not found");
            }

            const lat = data.results[0].latitude;
            const lon = data.results[0].longitude;

            return fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
            )
            .then(response => response.json())
            .then(weatherData => ({
                weatherData,
                foundCity,
                country
            }));
        })
        .then(data => {
            const weather = data.weatherData.current_weather;

            result.innerHTML = `
                <h3>${data.foundCity}, ${data.country}</h3>
                <p>Temperature: ${weather.temperature}°C</p>
                <p>Wind Speed: ${weather.windspeed} km/h</p>
                <p>Wind Direction: ${weather.winddirection}°</p>
            `;
        })
        .catch(() => {
            result.innerText = "City not found!";
        });
}
