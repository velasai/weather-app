# Weatherly

A simple, responsive weather app. Search any city to see the current weather and a 5-day forecast.

**Live demo:** https://weather-app-velasais-projects.vercel.app/

## Demo

[![Weather App Preview](images/preview.png)](https://weather-app-velasais-projects.vercel.app/)

*Click the image to open the live app.*

## Features

- Search weather by city name
- Current temperature, feels like, humidity and wind speed
- 5-day forecast with high and low temperatures
- Weather icons for each condition
- Error messages for unknown cities and network problems
- Loads Chennai by default
- Responsive layout for phone and desktop

## Built with

- HTML5, CSS3, JavaScript (no frameworks)
- [Open-Meteo](https://open-meteo.com/) Geocoding and Forecast APIs (free, no API key)
- Fetch API with async/await
- Deployed on Vercel

## What I learned

- Calling two REST APIs in sequence (city name to coordinates, coordinates to weather)
- Reading JSON responses and mapping weather codes to icons
- Handling loading, error and empty states
- Building DOM elements safely with `textContent`

## Run locally

```bash
git clone https://github.com/velasai/weather-app.git
cd weather-app
```

Open `index.html` in your browser. No installation needed.

## Author

Velmurugan A, [GitHub](https://github.com/velasai)