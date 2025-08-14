const apiKey="d7cacb98dc013f0ed5817b1363941ab2";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox=document.querySelector(".search input");
const searchBtn=document.querySelector(".search button");
const wheatherIcon=document.querySelector(".weather-icon");
async function checkwheather(city)  {
    const response= await fetch(apiUrl+city+`&appid=${apiKey}`);
    var data= await response.json();
    console.log(data);

    document.querySelector(".city").innerHTML=data.name;
    document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+"°C";
    document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
    document.querySelector(".wind").innerHTML=data.wind.speed+ " km/h";


    if(data.weather[0].main=="Clouds") {
        document.querySelector(".weather-icon").src="./images/clouds.png";
    }
    else if(data.weather[0].main=="Clear") {
        document.querySelector(".weather-icon").src="./images/clear.png";
    }
    else if(data.weather[0].main=="Rain") {
        document.querySelector(".weather-icon").src="./images/rain.png";
    }
    else if(data.weather[0].main=="Drizzle") {
        document.querySelector(".weather-icon").src="./images/drizzle.png";
    }
    else if(data.weather[0].main=="Mist") {
        document.querySelector(".weather-icon").src="./images/mist.png";
    }
    else {
        document.querySelector(".weather-icon").src="./images/clouds.png";
    }
}
searchBtn.addEventListener("click", () => {
    checkwheather(searchBox.value);
});




