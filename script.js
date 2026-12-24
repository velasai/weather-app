const form = document.getElementById("search-form");
const input = document.getElementById("city-input");
const message = document.getElementById("message");
const currentCard = document.getElementById("current");
const forecastBox = document.getElementById("forecast");
const searchButton = form.querySelector("button");

// WMO weather codes -> emoji + text
const WEATHER = {
    0: ["☀️", "Clear sky"],
    1: ["🌤️", "Mostly clear"],
    2: ["⛅", "Partly cloudy"],
    3: ["☁️", "Overcast"],
    45: ["🌫️", "Fog"],
    48: ["🌫️", "Rime fog"],
    51: ["🌦️", "Light drizzle"],
    53: ["🌦️", "Drizzle"],
    55: ["🌧️", "Heavy drizzle"],
    61: ["🌧️", "Light rain"],
    63: ["🌧️", "Rain"],
    65: ["🌧️", "Heavy rain"],
    71: ["🌨️", "Light snow"],
    73: ["🌨️", "Snow"],
    75: ["❄️", "Heavy snow"],
    80: ["🌦️", "Rain showers"],
    81: ["🌧️", "Heavy showers"],
    82: ["⛈️", "Violent showers"],
    95: ["⛈️", "Thunderstorm"],
    96: ["⛈️", "Thunderstorm with hail"],
    99: ["⛈️", "Severe thunderstorm"]
};

function describe(code) {
    return WEATHER[code] || ["🌡️", "Unknown"];
}

function showMessage(text, isError = false) {
    message.textContent = text;
    message.className = isError ? "message error" : "message";
}

async function getLocation(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Could not search for this city. Try again.");
    const data = await res.json();
    if (!data.results || data.results.length === 0) {
        throw new Error(`City "${city}" not found. Check the spelling.`);
    }
    return data.results[0];
}

async function getWeather(lat, lon) {
    const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
        `&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min` +
        `&forecast_days=5&timezone=auto`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Could not load weather data. Try again.");
    return res.json();
}

function renderCurrent(place, data) {
    const c = data.current;
    const [emoji, text] = describe(c.weather_code);

    document.getElementById("city-name").textContent =
        `${place.name}${place.admin1 ? ", " + place.admin1 : ""}, ${place.country}`;
    document.getElementById("icon").textContent = emoji;
    document.getElementById("temp").textContent = `${Math.round(c.temperature_2m)}°C`;
    document.getElementById("description").textContent = text;
    document.getElementById("feels").textContent = `${Math.round(c.apparent_temperature)}°C`;
    document.getElementById("humidity").textContent = `${c.relative_humidity_2m}%`;
    document.getElementById("wind").textContent = `${c.wind_speed_10m} km/h`;

    currentCard.classList.remove("hidden");
}

function renderForecast(data) {
    forecastBox.replaceChildren();
    const d = data.daily;

    d.time.forEach((dateStr, i) => {
        const day = new Date(dateStr + "T00:00:00").toLocaleDateString("en-IN", { weekday: "short" });
        const [emoji] = describe(d.weather_code[i]);

        const box = document.createElement("div");
        box.className = "day";

        const name = document.createElement("div");
        name.textContent = i === 0 ? "Today" : day;

        const icon = document.createElement("span");
        icon.className = "emoji";
        icon.textContent = emoji;

        const range = document.createElement("div");
        range.className = "range";
        range.textContent = `${Math.round(d.temperature_2m_max[i])}° / ${Math.round(d.temperature_2m_min[i])}°`;

        box.append(name, icon, range);
        forecastBox.appendChild(box);
    });

    forecastBox.classList.remove("hidden");
}

async function search(city) {
    searchButton.disabled = true;
    showMessage("Loading...");
    currentCard.classList.add("hidden");
    forecastBox.classList.add("hidden");

    try {
        const place = await getLocation(city);
        const data = await getWeather(place.latitude, place.longitude);
        renderCurrent(place, data);
        renderForecast(data);
        showMessage("");
    } catch (err) {
        const offline = err instanceof TypeError;
        showMessage(offline ? "No internet connection. Check your network." : err.message, true);
    } finally {
        searchButton.disabled = false;
    }
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const city = input.value.trim();
    if (city) search(city);
});

// Load a default city on first open
search("Chennai");