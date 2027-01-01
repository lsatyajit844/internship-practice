const apiKey = "8b03476387d9f252f740f9e69688a04a";

function getWeather(){

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(showWeather);


}
else{
alert("Geolocation not supported");
}

}

function showWeather(position){

let lat = position.coords.latitude;
let lon = position.coords.longitude;

let url =
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

fetch(url)
.then(response => response.json())
.then(data => {

document.getElementById("location").innerHTML =
"🌍 " + data.name + ", " + data.sys.country;

document.getElementById("temperature").innerHTML =
"🌡 Temperature: " + data.main.temp + " °C";

document.getElementById("description").innerHTML =
"☁ Weather: " + data.weather[0].description;


document.getElementById("wind").innerHTML =
"🌬 Wind Speed: " + data.wind.speed + " m/s";

let sunrise = new Date(data.sys.sunrise * 1000);
let sunset = new Date(data.sys.sunset * 1000);

document.getElementById("sunrise").innerHTML =
"🌅 Sunrise: " + sunrise.toLocaleTimeString();

document.getElementById("sunset").innerHTML =
"🌇 Sunset: " + sunset.toLocaleTimeString();

let icon = data.weather[0].icon;

document.getElementById("icon").src =
`https://openweathermap.org/img/wn/${icon}@2x.png`;

})
.catch(error => console.log(error));

}

getWeather();