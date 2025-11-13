var dateInput = document.getElementById("dateInput");
var daySpan = document.getElementById("day");
var yearSpan = document.getElementById("year");
var monthSpan = document.getElementById("month");
dateInput.addEventListener("input",()=>{
    if(dateInput.value){
        var dobObj = new Date(dateInput.value)
        var currObj = new  Date();
        var milliDif = currObj-dobObj;
        var diffInDays = (milliDif/(1*24*60*60*1000)).toFixed(0);
        var diffInYears = (milliDif/(1*365*24*60*60*1000)).toFixed(0);
        var diffInMonths = (milliDif/(1*30*24*60*60*1000)).toFixed(0);
        daySpan.innerText = `Day(s): ${diffInDays}`
        yearSpan.innerText = `Year(s): ${diffInYears}`
        monthSpan.innerText = `Month(s): ${diffInMonths}`
    }
})