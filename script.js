const city_input = document.getElementById('city-input')

const search_box = document.getElementById('search-box')

const apiKey = '8b6e70c03c6e3a872790fa0cac7adfa4'

const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?q='


async function checkWeather(city) {


    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`)



        if (!response.ok) {


            document.querySelector("#city-name").style.display = 'none'

            document.querySelector('#weather-info').style.display = 'none'


            document.querySelector('#weather-info-2').style.display = 'none'

            document.querySelector('#wind-speed').style.display = 'none'


            document.querySelector('.weather-pic').src = "assets/not_found.png"

            document.querySelector('.error-msg').style.display = 'block'
            return
        }


        document.querySelector("#city-name").style.display = 'block'

        document.querySelector('#weather-info').style.display = 'block'


        document.querySelector('#weather-info-2').style.display = 'block'

        document.querySelector('#wind-speed').style.display = 'block'

        document.querySelector('.error-msg').style.display = 'none'

        const data = await response.json()

        document.querySelector("#city-name").innerHTML = data.name

        document.querySelector('#weather-info').innerHTML = (data.main.temp - 273.15).toFixed(2) + " °C"


        document.querySelector('#weather-info-2').innerHTML = data.weather[0].description

        document.querySelector('#wind-speed').innerHTML = data.wind.speed + " m/s"

        if (data.weather[0].description == "haze") {
            document.querySelector('.weather-pic').src = "assets/cloud.png"
        }
        else if (data.weather[0].description == "clouds" || data.weather[0].description == "few clouds") {
            document.querySelector('.weather-pic').src = "assets/cloud.png"
        }
        else if (data.weather[0].description == "snow") {
            document.querySelector('.weather-pic').src = "assets/snowy.png"
        }
        else if (data.weather[0].description == "rain") {
            document.querySelector('.weather-pic').src = "assets/rain.png"
        }
        else if (data.weather[0].description == "clear sky" || data.weather[0].description == "clear") {
            document.querySelector('.weather-pic').src = "assets/sun.png"
        }
        else if (data.weather[0].description == "drizzle") {
            document.querySelector('.weather-pic').src = "assets/drizzle.png"
        }


        document.getElementById('display-box').style.display = 'block'

    }
    catch (error) {
        document.querySelector(".error-msg").style.display = "block"
    }
}

search_box.addEventListener('click', () => {
    // alert("Weather data is getting...")
    const city = city_input.value.trim()

    

    if (city !== "") {

        checkWeather(city)
    }
})


city_input.addEventListener("keydown", (event) => {
    if (event.key === 'Enter') {
        const city = city_input.value.trim()

        if (city !== "") {

            checkWeather(city)
        }

    }
})