function updateClock() {
  const now = new Date();


  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  const timeString = `${hours}:${minutes}:${seconds}`;
  document.getElementById("clock").textContent = timeString;

  
  const day = now.getDate();
  const monthIndex = now.getMonth(); 
  const year = now.getFullYear();

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const dateString = `${day < 10 ? "0" + day : day} ${months[monthIndex]} ${year}`;
  document.getElementById("date").textContent = dateString;
}

setInterval(updateClock, 1000);
updateClock();

