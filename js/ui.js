export function displayWeather(data) {
  const result = document.getElementById("result");

  result.innerHTML = `
    <h2>${data.name}</h2>
    <p>🌡️ Température : ${data.main.temp} °C</p>
    <p>☁️ Météo : ${data.weather[0].description}</p>
    <p>💧 Humidité : ${data.main.humidity} %</p>
  `;
}

export function displayError(message) {
document.getElementById("result").innerHTML =
`<p class="error">❌ ${message}</p>`;
}
