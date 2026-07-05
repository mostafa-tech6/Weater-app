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
const feelsLikeTxt = document.querySelector('#feels-like-txt');
const pressureTxt = document.querySelector('#pressure-txt');
const visibilityTxt = document.querySelector('#visibility-txt');
const sunriseTxt = document.querySelector('#sunrise-txt');
const sunsetTxt = document.querySelector('#sunset-txt');
const forecastItemsContainer = document.querySelector('.forecast-items-container');
const citySuggestions = document.querySelector('#city-suggestions');

const apiKey = '1b1f3d679095364103e9b50b96fc443a';
let suggestionTimer;

function clearSuggestions() {
    citySuggestions.innerHTML = '';
    citySuggestions.classList.remove('show');
}

function hideSuggestions() {
    citySuggestions.classList.remove('show');
}

async function getCitySuggestions(query) {
    if (query.length < 2) {
        clearSuggestions();
        return;
    }

    try {
        const suggestionsUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=5&appid=${apiKey}`;
        const response = await fetch(suggestionsUrl);
        const suggestions = await response.json();

        citySuggestions.innerHTML = '';

        if (!suggestions.length) {
            clearSuggestions();
            return;
        }

        suggestions.forEach((place) => {
            const option = document.createElement('li');
            const label = place.state
                ? `${place.name}, ${place.state}, ${place.country}`
                : `${place.name}, ${place.country}`;

            option.textContent = label;
            option.dataset.city = place.name;
            option.className = 'suggestion-item';
            option.addEventListener('click', () => {
                cityInput.value = label;
                updateWeatherInfo(place.name);
                hideSuggestions();
                cityInput.blur();
            });
            citySuggestions.appendChild(option);
        });

        citySuggestions.classList.add('show');
    } catch (error) {
        console.error('Failed to fetch city suggestions:', error);
    }
}

searchBtn.addEventListener('click' , ()=> {
    if (cityInput.value.trim() != ""){
        updateWeatherInfo(cityInput.value);
        cityInput.value = '';
        cityInput.blur();
    }
})
cityInput.addEventListener('input', () => {
    const query = cityInput.value.trim();

    if (!query) {
        clearSuggestions();
        return;
    }

    clearTimeout(suggestionTimer);
    suggestionTimer = setTimeout(() => {
        getCitySuggestions(query);
    }, 300);
});

cityInput.addEventListener('keydown', (event)=> {
    if (event.key === "Enter" && cityInput.value.trim() != "") {
        updateWeatherInfo(cityInput.value);
        cityInput.value = '';
        cityInput.blur();
    }
    }
)

document.addEventListener('click', (event) => {
    if (!event.target.closest('.search-wrapper')) {
        hideSuggestions();
    }
});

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

function formatSunTime(timestamp, timezone) {
    const date = new Date((timestamp + timezone) * 1000);
    return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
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
        main: { temp, humidity, feels_like, pressure },
        wind: { speed },
        visibility,
        sys: { sunrise, sunset },
        timezone,
        weather: [{ id, main }]
    } = weatherData["data"];

    countryTxt.textContent = country;
    tempTxt.textContent = Math.round(temp) + '°C';
    humidityValueTxt.textContent = humidity + '%';
    windValueTxt.textContent = speed + 'M/s';
    feelsLikeTxt.textContent = Math.round(feels_like) + '°C';
    pressureTxt.textContent = pressure + ' hPa';
    visibilityTxt.textContent = (visibility / 1000).toFixed(1) + ' km';
    sunriseTxt.textContent = formatSunTime(sunrise, timezone);
    sunsetTxt.textContent = formatSunTime(sunset, timezone);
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



