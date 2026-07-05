'use strict';
const cityInput = document.querySelector('.city-input');
const searchBtn = document.querySelector('.search-btn');
const notFoundSection = document.querySelector('.not-found');
const searchCitySection = document.querySelector('.search-city');
const weatherInfoSection = document.querySelector('.weather-info');
const countryTxt = document.querySelector('.country-txt');
const currentDataTxt = document.querySelector('.current-date-txt');
const wratherSummeryImg = document.querySelector('.wrather-summery-img');
const tempTxt = document.querySelector('.temp-txt');
const conditionTxt = document.querySelector('.condition-txt');
const humidityValueTxt = document.querySelector('.humidity-value-txt');
const windValueTxt = document.querySelector('.wind-value-txt');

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


async function getFetchData(endPoint, city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(apiUrl);
    return response.json();
}

function getWeatherIcon(id) {
    if(id <= 232) return  'thunderstorm.svg';
    if(id <= 321) return  'drizzle.svg';
    if(id <= 531) return  'rain.svg';
    if(id <= 622) return  'snow.svg';
    if(id <= 781) return  'atmosphere.svg';
    if(id <= 800) return  'clear.svg';
    else return 'clouds.svg';
}

function getCurrentData() {
    const currentDate = new Date();
    const options = {
        weekday: 'short',
        day: '2-digit',
        month: 'short'
    };
    return currentDate.toLocaleDateString('en-us', options);
}

async function updateWeatherInfo(city) {
    const weatherData = await getFetchData('weather', city);
    if (weatherData.cod != 200) {
        showDisplaySection(notFoundSection);
        return;
    }
    console.log(weatherData);

    const {
        name: country,
        main:{ temp, humidity },
        wind: { speed },
        weather: [{ id, main }]
    } = weatherData;

    countryTxt.textContent = country;
    tempTxt.textContent = Math.round(temp) + '°C';
    humidityValueTxt.textContent = Math.round(humidity) + '%';
    windValueTxt.textContent = Math.round(speed) + 'M/s';
    conditionTxt.textContent = main;
    wratherSummeryImg.src = `assets/weather/${getWeatherIcon(id)}`;
    currentDataTxt.textContent = getCurrentData();
    showDisplaySection(weatherInfoSection);
}

function showDisplaySection(section) {
    [weatherInfoSection, searchCitySection, notFoundSection].forEach(section => section.style.display = 'none'); 
        section.style.display = 'flex';
}


/*
automatic search with delay 2 secs after type
text => submit => api request
text => delay => api request
*/


