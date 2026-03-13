// Your OpenWeatherMap API Key
const API_KEY = '4c202fd87013d70a8fda349a3e02faf3';  // Replace with your actual API key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather?q=London&appid=4c202fd87013d70a8fda349a3e02faf3&units=metric';

// Function to fetch weather data
function getWeather(city) {
    // Build the complete URL
    const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;
    
    // Make API call using Axios
    axios.get(url)
        .then(function(response) {
            // Success! We got the data
            console.log('Weather Data:', response.data);
            displayWeather(response.data);
        })
        .catch(function(error) {
            // Something went wrong
            console.error('Error fetching weather:', error);
            document.getElementById('weather-display').innerHTML = 
                '<p class="loading">Could not fetch weather data. Please try again.</p>';
        });
}

// Function to display weather data
function displayWeather(data) {
    // Extract the data we need
    const cityName = data.name;
    const temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    
    // Create HTML to display
    const weatherHTML = `
        <div class="weather-info">
            <h2 class="city-name">${cityName}</h2>
            <img src="${iconUrl}" alt="${description}" class="weather-icon">
            <div class="temperature">${temperature}°C</div>
            <p class="description">${description}</p>
        </div>
    `;
    
    // Put it on the page
    document.getElementById('weather-display').innerHTML = weatherHTML;
}

// Call the function when page loads
window.addEventListener('DOMContentLoaded', () => {
    getWeather('london');
});
// Get Current Weather Logic
WeatherApp.prototype.getWeather = async function(city) {
    this.showLoading();
    try {
        const currentWeather = await axios.get(
            `${this.apiUrl}?q=${city}&appid=${this.apiKey}&units=metric`
        );
        this.displayWeather(currentWeather.data);
    } catch (error) {
        if (error.response && error.response.status === 404) {
            this.showError("City not found.");
        } else {
            this.showError("Something went wrong.");
        }
    }
};

// Display Current Weather UI
WeatherApp.prototype.displayWeather = function(data) {
    const city = data.name;
    const temp = Math.round(data.main.temp);
    const desc = data.weather[0].description;
    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    this.weatherDisplay.innerHTML = `
        <div class="weather-info">
            <h2>${city}</h2>
            <img src="${iconUrl}">
            <h3>${temp}°C</h3>
            <p>${desc}</p>
        </div>
    `;
};