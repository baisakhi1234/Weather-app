# Weather App

A simple weather application built with HTML, CSS, and JavaScript that allows users to get current weather information for any city using the OpenWeatherMap API.

## Features

- Clean and responsive user interface
- Real-time weather data from OpenWeatherMap API
- Displays temperature, weather condition, feels-like temperature, humidity, and wind speed
- Error handling for invalid cities and API issues
- Mobile-friendly design

## Setup Instructions

1. **Get an API Key:**
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Generate an API key

2. **Configure the App:**
   - Open `app.js`
   - Replace `YOUR_API_KEY_HERE` with your actual API key:
     ```javascript
     const API_KEY = 'your_actual_api_key_here';
     ```

3. **Run the App:**
   - Open `index.html` in your web browser
   - Enter a city name and click "Get Weather"

## Files Structure

- `index.html` - Main HTML structure
- `style.css` - Styling and responsive design
- `app.js` - JavaScript functionality and API integration
- `README.md` - This documentation file

## Usage

1. Enter a city name in the search box
2. Click "Get Weather" or press Enter
3. View the current weather information including:
   - Current temperature
   - Weather condition
   - Feels-like temperature
   - Humidity percentage
   - Wind speed

## Error Handling

The app handles various error scenarios:
- Invalid city names
- Network connectivity issues
- Invalid API keys
- API rate limiting

## Browser Compatibility

This app works in all modern browsers that support:
- ES6+ JavaScript features
- CSS Grid and Flexbox
- Fetch API

## Demo Mode

If no API key is configured, the app will show a demo message. You can still test the UI, but real weather data won't be fetched.
