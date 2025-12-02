import React, { useEffect, useState } from "react";

const WeatherApp = () => {
  let [cityname, setUsername] = useState("");
  let [isLoading, setIsLoading] = useState(false);
  let [isSubmitted, setIsSubmitted] = useState(false);
  let [weatherData, setWeatherData] = useState("");

  const handleChange = (e) => {
    setUsername(e.target.value);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setIsSubmitted(false);

    try {
      let data = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=c65afd2a743242e4baf223551250112&q=${cityname}`
      );
      let response = await data.json();
      console.log(response);
      if (response.error) {
        alert("Failed to fetch weather data");
        setWeatherData(null);
        setIsSubmitted(false);
      } else {
        setWeatherData(response);
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to fetch weather data");
      setWeatherData(null);
      setIsSubmitted(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "5px",
        }}
      >
        <input
          placeholder="Enter city name"
          type="text"
          value={cityname}
          onChange={handleChange}
        />
        <button
          style={{ background: "green", color: "#fff" }}
          onClick={handleSubmit}
        >
          {" "}
          Search
        </button>
      </div>
      {isLoading && <p>Loading data...</p>}
      {isSubmitted && !isLoading && weatherData && (
        <div
          className="weather-cards"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            marginTop: "20px",
          }}
        >
          {/* Temperature */}
          <div
            className="weather-card"
            style={{
              padding: "15px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              width: "150px",
            }}
          >
            <h3>Temperature</h3>
            <p>{weatherData.current.temp_c} °C</p>
          </div>

          {/* Humidity */}
          <div
            className="weather-card"
            style={{
              padding: "15px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              width: "150px",
            }}
          >
            <h3>Humidity</h3>
            <p>{weatherData.current.humidity} %</p>
          </div>

          {/* Condition */}
          <div
            className="weather-card"
            style={{
              padding: "15px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              width: "150px",
            }}
          >
            <h3>Condition</h3>
            <p>{weatherData.current.condition.text}</p>
          </div>

          {/* Wind Speed */}
          <div
            className="weather-card"
            style={{
              padding: "15px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              width: "150px",
            }}
          >
            <h3>Wind Speed</h3>
            <p>{weatherData.current.wind_kph} kph</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;
