const apiKey = "aebb800795d1d1245398bf7c363a74b7"
const apiURL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q="

const searchBox = document.querySelector(".search input")
const searchBtn = document.querySelector(".search button")
const weatherIcon = document.querySelector(".weather-icon")

async function checkWeather(city){
    const response = await fetch(apiURL + city + `&appid=${apiKey}`)

    if(response.status == 404){
        document.querySelector(".error").style.display = "block"
        document.querySelector(".weather").style.display = "none"
        document.querySelector(".heading").style.display = "block"
    }else{
         let data = await response.json()

    console.log(data);
    
    document.querySelector(".city").innerHTML = data.name
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c"
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%"
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h"

    if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "img/clouds.png"
    }
     else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "img/clear.png"
    }
     if(data.weather[0].main == "Rain"){
        weatherIcon.src = "img/rain.png"
    }
     if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "img/drizzle.png"
    }
     if(data.weather[0].main == "Mist"){
        weatherIcon.src = "img/mist.png"
    }

    document.querySelector(".weather").style.display = "block"
    document.querySelector(".error").style.display = "none"
     document.querySelector(".heading").style.display = "none"
    }  
}

searchBtn.addEventListener("click", ()=>{
    checkWeather(searchBox.value)
})


