const API_KEY = "79e6cd6f7729cb1562f0df6ecdec1074"; // api key

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const resultDiv = document.getElementById("weatherResult");
  const errorMsg = document.getElementById("errorMsg");

  if (!city) return;

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=imperial`
    );
    const data = await response.json();

    if (data.cod !== 200) {
      resultDiv.classList.add("hidden");
      errorMsg.classList.remove("hidden");
      return;
    }

    // Fill in the data
    document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById("description").textContent = data.weather[0].description;
    document.getElementById("temp").textContent = `🌡️ Temp: ${Math.round(data.main.temp)}°F`;
    document.getElementById("feelsLike").textContent = `Feels like: ${Math.round(data.main.feels_like)}°F`;
    document.getElementById("humidity").textContent = `💧 Humidity: ${data.main.humidity}%`;
    document.getElementById("wind").textContent = `💨 Wind: ${Math.round(data.wind.speed)} mph`;

    const icon = data.weather[0].icon;
    document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    errorMsg.classList.add("hidden");
    resultDiv.classList.remove("hidden");

  } catch (error) {
    errorMsg.classList.remove("hidden");
    resultDiv.classList.add("hidden");
  }
}

// lets you press Enter to search too
document.getElementById("cityInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") getWeather();
});