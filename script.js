// =========================================================================
// 1. CONFIGURATION & CONSTANTS
// =========================================================================
const API_KEY = "72ae7d65bbb6639298f8cad610b39c3e"; 
const ALLOWED_CITIES = ["islamabad", "lahore", "karachi", "multan"];

// =========================================================================
// 2. DOM ELEMENT SELECTIONS
// =========================================================================
const cityInput = document.getElementById("city-input");

const displayCity = document.getElementById("display-city");
const displayTemp = document.getElementById("display-temp");
const displayCondition = document.getElementById("display-condition");
const displayDate = document.getElementById("display-date");

const valFeelsLike = document.getElementById("val-feels-like");
const valHumidity = document.getElementById("val-humidity");
const valWind = document.getElementById("val-wind");
const valVisibility = document.getElementById("val-visibility");
const valPressure = document.getElementById("val-pressure");

// =========================================================================
// 3. EVENT LISTENERS
// =========================================================================
const weatherForm = document.getElementById("weather-form");

if (weatherForm) {
    weatherForm.addEventListener("submit", (event) => {
        // Blocks form submission from putting a '?' in the URL and reloading
        event.preventDefault(); 

        const cityName = cityInput.value.trim().toLowerCase();

        // 1. Whitelist Validation Check
        if (!ALLOWED_CITIES.includes(cityName)) {
            alert("invalid name, please enter valid name of city");
            return;
        }

        // 2. Fetch Weather Data from OpenWeather API if validation passes
        fetchWeather(cityName);
    });
} else {
    console.error("Could not find the element #weather-form in your HTML!");
}

// =========================================================================
// 4. API FETCH LOGIC (ASYNC/AWAIT)
// =========================================================================
async function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},PK&appid=${API_KEY}&units=metric`;

    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error("City data not found from weather service.");
        }
        
        const data = await response.json();
        updateUI(data);
        
    } catch (error) {
        console.error("Error fetching data:", error);
        alert("Failed to retrieve real-time data. Your API key might still be activating, or there is a connection issue.");
    }
}

// =========================================================================
// 5. DOM UI UPDATE MUTATION
// =========================================================================
function updateUI(data) {
    // 1. Update Core Hero Header Metadata
    displayCity.textContent = data.name;
    displayTemp.textContent = `${Math.round(data.main.temp)}°C`;
    displayCondition.textContent = data.weather[0].main;
    
    // Formats date dynamically to display current time stamp
    const options = { 
        weekday: 'long', 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
    };
    displayDate.textContent = new Date().toLocaleDateString('en-US', options).replace(',', ' |');

    // 2. Update Grid Statistics (Converting technical metrics where needed)
    valFeelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
    valHumidity.textContent = `${data.main.humidity}%`;
    valWind.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`; // Converts meters/second to km/h
    valVisibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`; // Converts meters to kilometers
    valPressure.textContent = `${data.main.pressure} hPa`;
}

// =========================================================================
// 6. INITIALIZATION
// =========================================================================
// Automatically runs a search for Lahore when the page first loads up
fetchWeather("lahore");