// 'use strict';
const cityInput = document.querySelector('.city-input');
const searchBtn = document.querySelector('.search-btn');
const notFoundSection = document.querySelector('.not-found');
const searchCitySection = document.querySelector('.search-city');
const WeatherInfoSection = document.querySelector('.weather-info');

const apiKey = '1b1f3d679095364103e9b50b96fc443a'

searchBtn.addEventListener('click' , ()=> {
    if (cityInput.value.trim() != ""){
        updateWeatherInfo(cityInput.value);
        cityInput.value = '';
        cityInput.blur();
    }
})
cityInput.addEventListener('keydown', (event)=> {
    if (event.key === "Enter" && cityInput.value.trim() != "") {
        updateWeatherInfo(cityInput.value);
        cityInput.value = '';
        cityInput.blur();
    }
    }
)

//   https://api.openweathermap.org/data/2.5/weather?q={city name} &appid={API key}

async function getFetchData(endPoint, city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(apiUrl);
    return response;
}

async function updateWeatherInfo(city) {
    const weatherData = await getFetchData('weather', city);
    if (weatherData.status != 200) {
        showDisplaySection(notFoundSection);
        return;
    }
    console.log(weatherData.json());
}

function showDisplaySection(section) {
    [WeatherInfoSection, searchCitySection, notFoundSection].forEach(section => section.style.display = 'none'); 
        section.style.display = 'flex';
}


/*
automatic search with delay 2 secs after type
text => submit => api request
text => delay => api request
*/


