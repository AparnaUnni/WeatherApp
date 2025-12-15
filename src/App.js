
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import { Search } from 'lucide-react';
import { Oval } from "react-loader-spinner";

function SimpleWeatherApp() {
  const [input, setInput] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const API_KEY = "f00c38e0279b7bc85480c3fe775d518c"; // your API key

  // Fetch weather by coordinates (current location)
  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    setError(false);
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather`,
        { params: { lat, lon, units: "metric", appid: API_KEY } }
      );
      setWeather(res.data);
    } catch {
      setError(true);
    }
    setLoading(false);
  };


  // Fetch weather by city name
  const fetchWeatherByCity = async (city) => {
    setLoading(true);
    setError(false);
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather`,
        { params: { q: city, units: "metric", appid: API_KEY } }
      );
      setWeather(res.data);
    } catch {
      setError(true);
    }
    setLoading(false);
  };

  // Get current location on page load
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude),
        () => setError(true)
      );
    }
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && input.trim() !== "") {
      fetchWeatherByCity(input);
      setInput("");
    }
  };

  return (
    <div className="container">
      <h1>Weather App</h1>
      <div className="search-container">
        <Search className="search-icon" />
        <input
          type="text"
          placeholder="Enter city name..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>

      
      {loading && (
        <div className="centered">
          <Oval color="blue" height={50} width={50} />
        </div>
      )}

      
      {error && <p className="error-message">City not found or location error</p>}
      
      {weather&& (
        <div className="weather-card">
          <div className="weather-left"> 
            <h2>{weather.name}, {weather.sys.country}</h2>
            <p>{Math.round(weather.main.temp)}°C</p>
          </div>
          <div className="weather-right">
            <p>Wind: {weather.wind.speed} m/s</p>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Weather: {weather.weather[0].description}</p>
          </div>
        </div>
      )}

    </div>
  );
}

export default SimpleWeatherApp;

