const apiKey = "4c0f942297cd4df387b122951252608";
const weatherResult = document.getElementById("weatherResult"); 
const errorDiv = document.getElementById("error");  
const loader = document.getElementById("loader");

// Fetch Weather Function
async function fetchWeather(city) {
  loader.classList.remove("d-none"); 
  weatherResult.classList.add("d-none");
  errorDiv.innerHTML = "";

  try {
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      throw new Error("City not found!");
    }

    // Show weather
    document.getElementById("cityName").innerHTML = `${data.location.name}, ${data.location.country}`;
    document.getElementById("weatherIcon").src = data.current.condition.icon;
    document.getElementById("temperature").innerHTML = `${data.current.temp_c}°C`;
    document.getElementById("condition").innerHTML = data.current.condition.text;
    document.getElementById("humidity").innerHTML = data.current.humidity;
    document.getElementById("wind").innerHTML = data.current.wind_kph;

    weatherResult.classList.remove("d-none");
  } catch (err) {
    errorDiv.innerHTML = "❌ " + err.message;
  } finally {
    loader.classList.add("d-none"); // hide loader
  }
}

// Search Button Click
document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value.trim();
  if (city) {
    fetchWeather(city);
  } else {
    errorDiv.innerHTML = "⚠ Please enter a city name!";
  }
});

// Enter Key Support
document.getElementById("cityInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    document.getElementById("searchBtn").click();
  }
});

fetchWeather("Ahmedabad");