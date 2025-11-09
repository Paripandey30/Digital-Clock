const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const ampm = document.getElementById("ampm");

function updateClock() {
  const now = new Date();

  let hour = now.getHours();
  let minute = now.getMinutes();
  let second = now.getSeconds();
  let ampmText = "AM";

  if (hour >= 12) {
    ampmText = "PM";
  }
  if (hour > 12) {
    hour -= 12;
  }
  if (hour === 0) {
    hour = 12;
  }

  if (hour < 10) hour = "0" + hour;
  if (minute < 10) minute = "0" + minute;
  if (second < 10) second = "0" + second;

  hours.textContent = hour;
  minutes.textContent = minute;
  seconds.textContent = second;
  ampm.textContent = ampmText;
}

setInterval(updateClock, 1000);
updateClock();
