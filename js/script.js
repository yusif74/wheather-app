// جبت بيها اليوم اي 
function getDate(date){
    day=new Date(date) // بترجع ناريخ اليوم رقم 
    let days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];
    return  days[day.getDay()]// الرقم اللي هيرجع من جوا ابحث بيه ف الاراي
}

// دي اللي بتجيب api بس في باراميتر هنا عشان يحدد هجيب اي مكان بالظبط بستدعي الفانكشن تحت واحدد يبحث علي اي بالظبط 
async function getWeather(query) {
    try {
        let response = await fetch(
            `https://api.weatherapi.com/v1/forecast.json?key=1b9c38825c204744a9f103200260403&q=${query}&days=3`
        );

        let data = await response.json();
        console.log(data)
        console.log(data.location.name)

        document.querySelector("#day1").innerHTML = getDate(data.forecast.forecastday[0].date);
        document.querySelector("#temp1").innerHTML = data.forecast.forecastday[0].day.avgtemp_c + "°C";
        document.querySelector("#icon1").src = "https:"+data.forecast.forecastday[0].day.condition.icon;
        document.querySelector("#name-city").innerHTML = data.location.name


        document.querySelector("#day2").innerHTML = getDate(data.forecast.forecastday[1].date);
        document.querySelector("#temp2").innerHTML = data.forecast.forecastday[1].day.avgtemp_c + "°C";
        document.querySelector("#icon2").src = "https:"+data.forecast.forecastday[1].day.condition.icon;

        document.querySelector("#day3").innerHTML = getDate(data.forecast.forecastday[2].date);
        document.querySelector("#temp3").innerHTML = data.forecast.forecastday[2].day.avgtemp_c + "°C";
        document.querySelector("#icon3").src = "https:"+data.forecast.forecastday[2].day.condition.icon;

    } catch (error) {
        console.log("Error:", error);
        alert("location missed");
    }
};
 //البحث من خلال الكلام اللي ف الانبت 
let cityInput = document.querySelector("#city");

cityInput.addEventListener("input", function(){
    if(cityInput.value.length <3) return
    getWeather(cityInput.value);

});

//البحث التلقائي بالموقع بيجيب خطوط الطول والعرص ويحدد موقعك هنا
navigator.geolocation.getCurrentPosition(function(position){

    let lat = position.coords.latitude;
    let lon = position.coords.longitude;

    getWeather(`${lat},${lon}`);

});