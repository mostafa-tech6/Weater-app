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
const forecastItemsContainer = document.querySelector('.forecast-items-container');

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


async function getFetchData(type, city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/${type}?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(apiUrl);
    const data = await response.json();
    return {"status": response.status,"data": data};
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
    if (weatherData["status"] != 200) {
        showDisplaySection(notFoundSection);
        return;
    }
    console.log(weatherData);

    const {
        name: country,
        main:{ temp, humidity },
        wind: { speed },
        weather: [{ id, main }]
    } = weatherData["data"];

    countryTxt.textContent = country;
    tempTxt.textContent = Math.round(temp) + '°C';
    humidityValueTxt.textContent = humidity + '%';
    windValueTxt.textContent = speed + 'M/s';
    conditionTxt.textContent = main;
    wratherSummeryImg.src = `assets/weather/${getWeatherIcon(id)}`;
    currentDataTxt.textContent = getCurrentData();
    await updateaForecastsInfo(city)
    showDisplaySection(weatherInfoSection);
}

async function updateaForecastsInfo(city) {
    const forecastsData = await getFetchData('forecast', city);
    forecastItemsContainer.innerHTML = '';
    const timeTaken = '12:00:00';
    const todayDate = new Date().toISOString().split("T")[0];
    forecastsData['data'].list.forEach(forecastWeather => {
        if (forecastWeather.dt_txt.includes(timeTaken) && !forecastWeather.dt_txt.includes(todayDate)){
            updateForecastsItem(forecastWeather);
            console.log(forecastWeather);
        }
    } )
}

function updateForecastsItem(weatherData) {
    console.log(weatherData);
    const {
        dt_txt: date,
        weather: [{id}],
        main: {temp}
    } = weatherData;
    
    const datetaken = new Date(date);
    const dateOptions = {
        day: '2-digit',
        month: 'short'
    };
    const dateResult = datetaken.toLocaleDateString('en-us', dateOptions);

    const forecastsItem = `
            <div class="forecast-item">
                <h5 class="forecast-item-data regular-txt">${dateResult}</h5>
                <img src="assets/weather/${getWeatherIcon(id)}" class="forecast-item-img">
                <h5 class="forecast-item-temp">${Math.round(temp)} °C</h5>
            </div>
    `
    forecastItemsContainer.insertAdjacentHTML("beforeend", forecastsItem);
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



