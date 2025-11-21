// const Cityinput = document.querySelector('.city-input')
// const searchBtn = document.querySelector('.search-btn')
// const NotFoundSetion = document.querySelector('.not-found')
// const SearchCitySection = document.querySelector('.search-city')
// const weatherInfoSection = document.querySelector('.weather-info')
// const countryTxt = document.querySelector('.country-txt')
// const tempTxt = document.querySelector('.temp-txt')
// const conditionTxt = document.querySelector('.condition-txt')
// const windValueTxt = document.querySelector('.wind-value-txt')
// const humidityValueTxt = document.querySelector('.humidity-value-txt')
// const weatherSummaryImg = document.querySelector('.weather-summary-img')
// const currentTateTxt = document.querySelector('.current-date-txt')


// const forecastItemsContainer = document.querySelector('.forecast-items-container')

// // console.log(NotFoundSetion, SearchCitySection, weatherInfoSection);



// //  my key
// const KEY = '66cd1db67c87f09bbd0f273faf320431'


// // bu holat esa search btn bosilganda ishlaydiga qism buladi 

// searchBtn.addEventListener('click', () => {
//     if (Cityinput.value.trim() != "") {
//         console.log(Cityinput.value);
//         UpdateWeatherIfon(Cityinput.value)
//         Cityinput.value = ""
//         Cityinput.blur()
//     }
// })

// // bu holat key bosilganda ishlaydigan qisim 
// Cityinput.addEventListener('keydown', (event) => {
//     if (event.key == "Enter" && Cityinput.value.trim() != "") {
//         console.log(Cityinput.value);
//         UpdateWeatherIfon(Cityinput.value)
//         Cityinput.value = ""
//         Cityinput.blur()
//     }


// })

// async function getFetchData(endPoint, city) {
//     const API = `https://api.openweathermap.org/data/2.5/?q=${city}&units=metric&appid=${KEY}&units=metric`
//     const KEY = '66cd1db67c87f09bbd0f273faf320431'
//     const response = await fetch(API)
//     return response.json()
// }

// function getWeatherIcon(id) {
//     if (id <= 232) return 'thunderstorm.svg'
//     if (id <= 321) return 'drizzle.svg'
//     if (id <= 531) return 'rain.svg'
//     if (id <= 622) return 'snow.svg'
//     if (id <= 781) return 'atmosphere.svg'
//     if (id <= 800) return 'clear.svg'
//     else return 'clouds.svg'

// }

// function getCurrentDate() {
//     const currentDate = new Date()
//     const opstion = {
//         weekday: 'short',
//         day: '2-digit',
//         month: 'short'

//     }
//     return currentDate.toLocaleDateString('en-GB', opstion)
// }
// console.log(id);



// async function UpdateWeatherIfon(City) {
//     const WeatherData = await getFetchData('weather', City)

//     if (WeatherData.cod != 200) {
//         showDisplaySetion(NotFoundSetion)
//         return
//     }

//     console.log(WeatherData);
//     const {
//         name: country,
//         main: { temp, humidity },
//         weather: [{ id, main }],
//         wind: { speed }
//     } = WeatherData



//     forecastItemsContainer.textContent = ''
//     countryTxt.textContent = country
//     tempTxt.innerHTML = Math.round(temp) + "&deg;C"
//     conditionTxt.textContent = main
//     humidityValueTxt.textContent = humidity + "%"
//     windValueTxt.textContent = speed + "M/s"
//     currentTateTxt.textContent = getCurrentDate()
//     weatherSummaryImg.src = `assets/weather/${getWeatherIcon(id)}`
//     await updateForcestInfo(City)
//     showDisplaySetion(weatherInfoSection)
// }

// async function updateForcestInfo(City) {
//     const forecastDate = await getFetchData('forecast', City)

//     const TimeTaken = '12:00:00'
//     const DayDate = new Date().toISOString().split('T')[0]


//     forecastDate.list.forEach(forcestWeather => {
//         if (forcestWeather.dt_txt.includes(TimeTaken) && !forcestWeather.dt_txt.includes(DayDate)) {
//             UpdateForcestItem(forcestWeather)
//         }

//     })

// }

// function UpdateForcestItem(forcestWeather) {

//     const {
//         dt_txt: date,
//         weather: [{ id }],
//         main: { temp }
//     } = forcestWeather

//     const dateToken = new Date(date)

//     const dateOption = {
//         day: '2-digit',
//         month: 'short'
//     }

//     const dateResalt = dateToken.toLocaleDateString('en-US', dateOption)

//     const forecestItem = `
//     <div class="forecast-item">
//         <h5 class="forecast-item-date reulary-txt">${dateResalt} </h5>
//         <img src="./assets/weather/${getWeatherIcon(id)}" class="forecast-item-img">
//         <h5 class="forecast-item-temp">${Math.round(temp)} &deg;C</h5>
//     </div>
//     `
//     forecastItemsContainer.insertAdjacentHTML("beforeend", forecestItem)
// }

// function showDisplaySetion(section) {
//     [SearchCitySection, NotFoundSetion, weatherInfoSection]
//         .forEach(section => section.style.display = 'none')
//     section.style.display = 'flex'
// }


const Cityinput = document.querySelector('.city-input')
const searchBtn = document.querySelector('.search-btn')
const NotFoundSetion = document.querySelector('.not-found')
const SearchCitySection = document.querySelector('.search-city')
const weatherInfoSection = document.querySelector('.weather-info')
const countryTxt = document.querySelector('.country-txt')
const tempTxt = document.querySelector('.temp-txt')
const conditionTxt = document.querySelector('.condition-txt')
const windValueTxt = document.querySelector('.wind-value-txt')
const humidityValueTxt = document.querySelector('.humidity-value-txt')
const weatherSummaryImg = document.querySelector('.weather-summary-img')
const currentDateTxt = document.querySelector('.current-date-txt') // currentTateTxt → currentDateTxt

const forecastItemsContainer = document.querySelector('.forecast-items-container')

// my key
const KEY = '66cd1db67c87f09bbd0f273faf320431'

// search button
searchBtn.addEventListener('click', () => {
    if (Cityinput.value.trim() != "") {
        console.log(Cityinput.value);
        UpdateWeatherInfo(Cityinput.value)
        Cityinput.value = ""
        Cityinput.blur()
    }
})

// enter key
Cityinput.addEventListener('keydown', (event) => {
    if (event.key == "Enter" && Cityinput.value.trim() != "") {
        console.log(Cityinput.value);
        UpdateWeatherInfo(Cityinput.value)
        Cityinput.value = ""
        Cityinput.blur()
    }
})

// fetch data
async function getFetchData(endPoint, city) {
    const API = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&units=metric&appid=${KEY}` // URL tuzatildi
    const response = await fetch(API)
    return response.json()
}

// weather icons
function getWeatherIcon(id) {
    if (id <= 232) return 'thunderstorm.svg'
    if (id <= 321) return 'drizzle.svg'
    if (id <= 531) return 'rain.svg'
    if (id <= 622) return 'snow.svg'
    if (id <= 781) return 'atmosphere.svg'
    if (id === 800) return 'clear.svg'
    return 'clouds.svg'
}

// current date
function getCurrentDate() {
    const currentDate = new Date()
    const option = { // 'opstion' → 'option'
        weekday: 'short',
        day: '2-digit',
        month: 'short'
    }
    return currentDate.toLocaleDateString('en-GB', option)
}

// update main weather
async function UpdateWeatherInfo(City) { // nomi UpdateWeatherIfon → UpdateWeatherInfo
    const WeatherData = await getFetchData('weather', City)

    if (WeatherData.cod != 200) {
        showDisplaySetion(NotFoundSetion)
        return
    }

    console.log(WeatherData);

    const {
        name: country,
        main: { temp, humidity },
        weather: [{ id, main }],
        wind: { speed }
    } = WeatherData

    forecastItemsContainer.textContent = ''
    countryTxt.textContent = country
    tempTxt.innerHTML = Math.round(temp) + "&deg;C"
    conditionTxt.textContent = main
    humidityValueTxt.textContent = humidity + "%"
    windValueTxt.textContent = speed + " M/s"
    currentDateTxt.textContent = getCurrentDate() // currentTateTxt → currentDateTxt
    weatherSummaryImg.src = `assets/weather/${getWeatherIcon(id)}`

    await updateForecastInfo(City)
    showDisplaySetion(weatherInfoSection)
}

// update forecast
async function updateForecastInfo(City) { // nomi updateForcestInfo → updateForecastInfo
    const forecastData = await getFetchData('forecast', City)

    const TimeTaken = '12:00:00'
    const DayDate = new Date().toISOString().split('T')[0]

    forecastData.list.forEach(forecastWeather => { // 'forcestWeather' → 'forecastWeather'
        if (forecastWeather.dt_txt.includes(TimeTaken) && !forecastWeather.dt_txt.includes(DayDate)) {
            updateForecastItem(forecastWeather) // nomi UpdateForcestItem → updateForecastItem
        }
    })
}

// update each forecast item
function updateForecastItem(forecastWeather) {
    const {
        dt_txt: date,
        weather: [{ id }],
        main: { temp }
    } = forecastWeather

    const dateToken = new Date(date)

    const dateOption = {
        day: '2-digit',
        month: 'short'
    }

    const dateResult = dateToken.toLocaleDateString('en-US', dateOption) // dateResalt → dateResult

    const forecastItem = `
    <div class="forecast-item">
        <h5 class="forecast-item-date reulary-txt">${dateResult}</h5>
        <img src="./assets/weather/${getWeatherIcon(id)}" class="forecast-item-img">
        <h5 class="forecast-item-temp">${Math.round(temp)} &deg;C</h5>
    </div>
    `
    forecastItemsContainer.insertAdjacentHTML("beforeend", forecastItem)
}

// display section
function showDisplaySetion(section) {
    [SearchCitySection, NotFoundSetion, weatherInfoSection]
        .forEach(sec => sec.style.display = 'none')
    section.style.display = 'flex'
}
