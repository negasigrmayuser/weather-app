const apikey="ba9dcaa2ff10aeb5851c953debcf8a07"
const cityInputEl =document.getElementById("city-input");
const wetherDataEl =document.getElementById("wether-data")
const formEl=document.querySelector("form");
    
formEl.addEventListener("submit",(event)=>{
    event.preventDefault();
  const cityValue = cityInputEl.value;
    getWeatherData(cityValue);
})
  
async function getWeatherData(cityValue){
   try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apikey}&units=metric`);

    if(!response.ok){
      throw new Error("Network response is not ok")
    }

    const data=await response.json();

    const temperature=Math.round(data.main.temperature);
    const discripition=data.weather[0].discripition
    const icon =data.weather[0].icon;
    const ditailes=[
  `Feels like:${Math.round(data.main.Feels_like)}`,
  `Humidtiy:${data.main.humidtiy}%`,
  `wind speed:${data.wind.speed} m/s`,
 ]
    wetherDataEl.querySelector(".temperature").textContent=`${temperature}°C`
    wetherDataEl.querySelector(".discripition").textContent=discripition;
    wetherDataEl.querySelector(".icon").innerHTML=`<img src="http://openweathermap.org/img/wn/${icon}.png" alt="weatherIcon">`;
    wetherDataEl.querySelector(".ditailes").innerHTML= ditailes.map((ditail)=>`<div>${ditail}</div>`).join("");

   } catch (error) {
    wetherDataEl.querySelector(".temperature").textContent="";
    wetherDataEl.querySelector(".discripition").textContent="Error happend, Please try again";
    wetherDataEl.querySelector(".icon").innerHTML="";
    wetherDataEl.querySelector(".ditailes").innerHTML= "";
   }
}