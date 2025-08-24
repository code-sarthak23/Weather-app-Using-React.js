import React, { useState, useEffect } from 'react';
import './App.css';

const API_KEY = 'b0132091fb0845282c6e456f7ecaf104';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [dateTime, setDateTime] = useState(new Date());

  // Sync date and time with system every second
  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Format date and time
  const formattedDateTime = dateTime.toLocaleString();

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    if (!city.trim()) {
      setError('Please enter a city name.');
      return;
    }
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city.trim()}&appid=${API_KEY}&units=metric`
      );
      if (!response.ok) {
        setError('City not found.');
        console.log(await response.text());
        setWeather(null);
        return;
      }
      const data = await response.json();
      setWeather({
        name: data.name,
        temp: Math.round(data.main.temp),
        desc: data.weather[0].main,
        icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
        humidity: data.main.humidity,
        wind: data.wind.speed,
        feels_like: Math.round(data.main.feels_like),
        min: Math.round(data.main.temp_min),
        max: Math.round(data.main.temp_max)
      });
    } catch (err) {
      setError('Error fetching weather data.');
      setWeather(null);
    }
  };

  return (
    <div className="weather-container">
      <h2 className="weather-title">Weather App</h2>
      <div className="weather-info">
        {formattedDateTime}
      </div>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={e => setCity(e.target.value)}
          className="weather-input"
        />
        <button type="submit" className="weather-btn">Search</button>
      </form>
      {error && <div className="weather-info" style={{ color: 'red' }}>{error}</div>}
      {weather && (
        <div>
          <img src={weather.icon} alt="weather icon" className="weather-icon" />
          <div className="weather-info"><strong>{weather.name}</strong></div>
          <div className="weather-info">{weather.temp}°C ({weather.desc})</div>
          <div className="weather-info">Feels like: {weather.feels_like}°C</div>
          <div className="weather-info">Min: {weather.min}°C / Max: {weather.max}°C</div>
          <div className="weather-info">Humidity: {weather.humidity}%</div>
          <div className="weather-info">Wind: {weather.wind} km/h</div>
        </div>
      )}
    </div>
  );
}

export default App;