function getWeather() {
    let city = document.getElementById("city").value;
    let result = document.getElementById("result");

    // check empty input
    if (!city) {
        result.innerHTML = "⚠️ Please enter a city name";
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=2f9d67bdd6fce70bd9dd67d41a536918&units=metric`)
    .then(res => res.json().then(data => ({ status: res.status, body: data })))
    .then(obj => {

        // error handling
        if (obj.status !== 200) {
            result.innerHTML = `❌ ${obj.body.message}`;
            return;
        }

        let data = obj.body;

        result.innerHTML = `
            <h2>${data.name}</h2>
            <p>🌡️ Temperature: ${data.main.temp} °C</p>
            <p>☁️ Weather: ${data.weather[0].description}</p>
            <p>💧 Humidity: ${data.main.humidity}%</p>
            <p>🌬️ Wind Speed: ${data.wind.speed} m/s</p>
        `;
    })
    .catch(error => {
        console.log(error);
        result.innerHTML = "❌ Error fetching data. Check internet or API key.";
    });
}