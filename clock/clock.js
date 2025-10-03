document.addEventListener("DOMContentLoaded", () => {
    let today = document.getElementsByClassName("today")[0];
    let hour = document.getElementsByClassName("hours")[0];
    let minute = document.getElementsByClassName("minutes")[0];
    let second = document.getElementsByClassName("seconds")[0]
  function updateTime() {
    let time = new Date();
    let hours = time.getHours();
    let minutes = time.getMinutes();
    let seconds = time.getSeconds();
    let date = time.getDate();
    const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","SAturday"]
    let day = days[time.getDay()];
    let year = time.getFullYear();
    const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    let month = months[time.getMonth()];
    
    if (hours < 10) {
      hours = "0" + hours;
    }

    if (minutes < 10) {
      minutes = "0" + minutes;
    }
    if (seconds < 10) {
      seconds = "0" + seconds;
    };
    let result = `${day} ${date} ${month} ${year}`;
    hour.textContent = hours;
    minute.textContent = minutes;
    second.textContent = seconds;
    today.textContent = result;  
    if(+seconds == 0){
        rotation_of_minutes();
    }
    if(+minutes == 0){
        rotation_of_hours();
        
    }
  }
  function rotation_of_minutes(){
    minute.classList.add("rotate"); 
    setTimeout(()=>{
        minute.classList.remove("rotate")
    },1000);
  }
  function rotation_of_hours(){
    hour.classList.add("rotate");
    setTimeout(()=>{
        hour.classList.remove("rotate")
    },1000);
  }
  setInterval(updateTime, 1000);
  updateTime();
});
