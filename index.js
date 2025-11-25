

const InputValue = document.querySelector('.city-input')
const SearchBtn = document.querySelector('.search-btn')
const CityName = document.querySelector('.country-txt')
const sectionMessage = document.querySelector('.section-message')
const weatherInfo = document.querySelector('.weather-info')
const reularyTxt = document.querySelector('.reulary-txt')
const tempTxt = document.querySelector('.temp-txt')
const conditionTxt = document.querySelector('.condition-txt')
const weatherSummaryImg = document.querySelector('.weather-summary-img')
const Humidity = document.querySelector('.humidity-value-txt')
const WindSpeed = document.querySelector('.wind-value-txt')
const notFoundMessage = document.querySelector('.not-found')








const Temperature = document.querySelector('.temperature')
const WeatherDescription = document.querySelector('.weather-description')
const WeatherContainer = document.querySelector('.weather-container')
const ErrorMessage = document.querySelector('.error-message')

SearchBtn.addEventListener('click', () => {
    if (InputValue.value.trim() != '') {
        updateWeatherInfo(InputValue.value)
        InputValue.value = ''
    }
})

InputValue.addEventListener('keydown', (event) => {
    if (event.key == "Enter" && InputValue.value.trim() != '') {
        updateWeatherInfo(InputValue.value)
        InputValue.value = ''
    }
})

const KEY = '66cd1db67c87f09bbd0f273faf320431'

async function updateWeatherInfo(city) {
    try {
        const API = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${KEY}&units=metric`
        const response = await fetch(API)
        const data = await response.json()
        console.log(data);
        // SHAHAR TOPILMAGANDA
        if (data.cod === "404") {
            ShowNotFound()
            return
        }


        ShowWeatherInfo(data)

    } catch (error) {



    }
}

function ShowNotFound() {
    notFoundMessage.style.display = 'block'
    weatherInfo.style.display = 'none'
    sectionMessage.style.display = 'none'
    
}

function ShowWeatherInfo(data) {
    notFoundMessage.style.display = 'none'
    sectionMessage.style.display = 'none'
    weatherInfo.style.display = 'block'

    const yil = new Date().getFullYear()
    const oy = new Date().getMonth() + 1
    const kun = new Date().getDate()

    CityName.innerHTML = data.name
    reularyTxt.innerHTML = `${yil} : ${oy} : ${kun}`
    tempTxt.innerHTML = `${Math.floor(data.main.temp)} &deg;C`
    conditionTxt.textContent = `${data.weather[0].main}`
    Humidity.innerHTML = `${data.main.humidity} %`
    WindSpeed.innerHTML = `${data.wind.speed} m/s`
    weatherSummaryImg.src = `./assets/weather/${getWeatherIcon(data.weather[0].id)}`
}

function getWeatherIcon(id) {
    if (id >= 200 && id <= 232) return 'thunderstorm.svg'
    if (id >= 300 && id <= 321) return 'drizzle.svg'
    if (id >= 500 && id <= 531) return 'rain.svg'
    if (id >= 600 && id <= 622) return 'snow.svg'
    if (id >= 701 && id <= 781) return 'atmosphere.svg'
    if (id === 800) return 'clear.svg'
    if (id >= 801 && id <= 804) return 'clouds.svg'
    return 'clouds.svg'
}



// const { weather malumotlarini destructuring qilish oqali ham olish mimkin
//             main: { temp, humidity },
//             weather: [{ id, main, icon }],
//             wind: { speed },
//             name: cityName
//         } = data