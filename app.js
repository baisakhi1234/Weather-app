const API_KEY = '49ab5862cc080500478bbe29a79cd812'; // You'll need to get this from openweathermap.org
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

const DEMO_DATA = {
    'london': {
        name: 'London',
        sys: { country: 'GB' },
        main: { temp: 18, feels_like: 20, humidity: 72 },
        weather: [{ description: 'partly cloudy' }],
        wind: { speed: 2.5 }
    },
    'new york': {
        name: 'New York',
        sys: { country: 'US' },
        main: { temp: 25, feels_like: 28, humidity: 65 },
        weather: [{ description: 'sunny' }],
        wind: { speed: 3.2 }
    },
    'tokyo': {
        name: 'Tokyo',
        sys: { country: 'JP' },
        main: { temp: 22, feels_like: 24, humidity: 80 },
        weather: [{ description: 'light rain' }],
        wind: { speed: 1.8 }
    },
    'paris': {
        name: 'Paris',
        sys: { country: 'FR' },
        main: { temp: 16, feels_like: 18, humidity: 68 },
        weather: [{ description: 'overcast' }],
        wind: { speed: 2.1 }
    }
};

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherDisplay = document.getElementById('weatherDisplay');
const errorMessage = document.getElementById('errorMessage');

const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const condition = document.getElementById('condition');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');

searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

async function handleSearch() {
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }
    
    if (API_KEY === 'YOUR_API_KEY_HERE') {
        const demoCity = city.toLowerCase();
        if (DEMO_DATA[demoCity]) {
            displayWeatherData(DEMO_DATA[demoCity]);
            showError('Demo mode: Showing sample data. Add your OpenWeatherMap API key for real weather data.');
            return;
        } else {
            showError('Demo mode: Try "London", "New York", "Tokyo", or "Paris". Add your OpenWeatherMap API key for any city.');
            return;
        }
    }
    
    setLoadingState(true);
    hideError();
    
    try {
        const weatherData = await fetchWeatherData(city);
        displayWeatherData(weatherData);
    } catch (error) {
        showError(error.message);
    } finally {
        setLoadingState(false);
    }
}

async function fetchWeatherData(city) {
    const url = `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
        if (response.status === 404) {
            throw new Error('City not found. Please check the spelling and try again.');
        } else if (response.status === 401) {
            throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
        } else {
            throw new Error('Failed to fetch weather data. Please try again later.');
        }
    }
    
    return await response.json();
}

function displayWeatherData(data) {
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    condition.textContent = data.weather[0].description;
    feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
}

function hideError() {
    errorMessage.classList.remove('show');
}

function setLoadingState(isLoading) {
    if (isLoading) {
        document.body.classList.add('loading');
        searchBtn.textContent = 'Loading...';
        searchBtn.disabled = true;
    } else {
        document.body.classList.remove('loading');
        searchBtn.textContent = 'Get Weather';
        searchBtn.disabled = false;
    }
}

function showDemoData() {
    const demoData = {
        name: 'London',
        sys: { country: 'GB' },
        main: {
            temp: 22,
            feels_like: 24,
            humidity: 65
        },
        weather: [{ description: 'partly cloudy' }],
        wind: { speed: 3.5 }
    };
    
    displayWeatherData(demoData);
}

document.addEventListener('DOMContentLoaded', () => {
    cityInput.focus();
    
    if (API_KEY === 'YOUR_API_KEY_HERE') {
        setTimeout(() => {
            showError('Demo mode: Add your OpenWeatherMap API key to use real weather data');
        }, 1000);
    }
});
