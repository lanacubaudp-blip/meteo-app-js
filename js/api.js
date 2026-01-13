const API_KEY = "b9b94c444d94aecf15afc4928290dae3";

export async function fetchWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=fr&appid=${API_KEY}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Ville non trouvée");
  }

  const data = await response.json();
  return data;
}
