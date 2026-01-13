import { fetchWeather } from "./api.js";
import { displayWeather, displayError } from "./ui.js";

const button = document.getElementById("search-btn");

button.addEventListener("click", async () => {
  const city = document.getElementById("city-input").value;

  if (city === "") {
    displayError("Veuillez entrer une ville");
    return;
  }

  try {
    const data = await fetchWeather(city);
    displayWeather(data);
  } catch (error) {
    displayError(error.message);
  }
});

