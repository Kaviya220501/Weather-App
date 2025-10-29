import React, { useState } from "react";
import "./App.css"; 

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  
  const getCoordinates = async (cityName) => {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`;
    const response = await fetch(geoUrl);
    const data = await response.json();

    if (data.results && data.results.length > 0) {
      return {
        latitude: data.results[0].latitude,
        longitude: data.results[0].longitude,
        name: data.results[0].name,
        country: data.results[0].country,
      };
    } else {
      throw new Error("City not found");
    }
  };


  const getWeather = async () => {
    try {
      setError("");
      setWeather(null);
      const { latitude, longitude, name, country } = await getCoordinates(city);

      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weathercode,wind_speed_10m`;
      const response = await fetch(weatherUrl);
      const data = await response.json();

      const current = data.current;

      setWeather({
        city: `${name}, ${country}`,
        temperature: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        windspeed: current.wind_speed_10m,
        condition: current.weathercode,
      });
    } catch (err) {
      setError(err.message);
    }
  };

 
  const weatherDescription = (code) => {
    const codes = {
      0: "Clear Sky ☀️",
      1: "Mainly Clear 🌤️",
      2: "Partly Cloudy ⛅",
      3: "Overcast ☁️",
      45: "Fog 🌫️",
      48: "Rime Fog 🌫️",
      51: "Light Drizzle 🌦️",
      53: "Moderate Drizzle 🌦️",
      55: "Heavy Drizzle 🌧️",
      61: "Light Rain 🌧️",
      63: "Moderate Rain 🌧️",
      65: "Heavy Rain 🌧️",
      71: "Snowfall ❄️",
      80: "Rain Showers 🌦️",
      95: "Thunderstorm ⛈️",
    };
    return codes[code] || "Unknown";
  };

  return (
    <div className="container">
      <div className="weather-box">
        <h1 className="title">Weather Now</h1>
        <p className="subtitle">Get temperature, humidity & weather condition instantly</p>

        <div className="input-container">
          <input
            type="text"
            value={city}
            placeholder="Enter city name..."
            onChange={(e) => setCity(e.target.value)}
            className="input"
          />
          <button onClick={getWeather} className="button">
            Get Weather
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="card">
            <h2>{weather.city}</h2>
            <p className="detail"><strong>Temperature:</strong> {weather.temperature}°C</p>
            <p className="detail"><strong>Humidity:</strong> {weather.humidity}%</p>
            <p className="detail"><strong>Wind Speed:</strong> {weather.windspeed} km/h</p>
            <p className="detail"><strong>Condition:</strong> {weatherDescription(weather.condition)}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
