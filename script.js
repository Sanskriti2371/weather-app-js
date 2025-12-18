document.addEventListener("DOMContentLoaded",()=>{
 const cityInput=  document.getElementById("city-input");
 const getweatherbtn =  document.getElementById("get-weather-btn");
 const weatherInfo = document.getElementById("weather-info");
 const cityNameDisplay = document.getElementById("city-name");
 const temperature = document.getElementById("temperature");
 const descriptiondisplay = document.getElementById("description");
 const errorMessage = document.getElementById("error-message");

 const API_KEY = "aa27cad56befda9be705dcb0a1b3ad5f";

 getweatherbtn.addEventListener("click", async()=>{
   const city =  cityInput.value.trim()
   if(!city) return;
//it may throw an error 
//server/database is always in another continent

try {
   const weatherdata = await fetchweatherdata(city)
   displayweatherdata(weatherdata);
} catch (error) {
    showerror()
}
    

 })

async function fetchweatherdata(city){
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

const response = await fetch(url);
console.log(typeof response);
console.log("RESPONSE" , response);

if(!response.ok){
    throw new Error("city not found");
}

 const data = await response.json()
 return data

 }

 function displayweatherdata(data) {
 console.log(data);
 const {name, main , weather} = data;
 cityNameDisplay.textContent = name;
temperature.textContent = `Temperature : ${main.temp}°C`;
descriptiondisplay.textContent = `Weather : ${weather[0].description}`;

weatherInfo.classList.remove("hidden");
errorMessage.classList.add("hidden");

 }
 function showerror(msg = "City not found!") {
   weatherInfo.classList.add("hidden");
   errorMessage.textContent = msg;
   errorMessage.classList.remove("hidden");
 }

   
});