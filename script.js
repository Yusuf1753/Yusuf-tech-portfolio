// Time 
function updateTime() {
  const timeElem = document.querySelector('.time');
  const date = new Date();
  let hour = date.getHours();
  let minute = date.getMinutes();
  let seconds = date.getSeconds();

  hour = hour < 10 ? "0" + hour : hour;
  minute = minute < 10 ? "0" + minute : minute;
  seconds = seconds < 10 ? "0" + seconds : seconds;
  timeElem.innerHTML = `${hour} : ${minute} : ${seconds}`;

  setInterval(updateTime, 1000)
}
updateTime();

// Header 

const nameElem = document.querySelector('.name');
const myName = "Hi! I'm Yusuf Tech";
let i = 0;

function display() {
  if (i < myName.length) {
    nameElem.innerHTML += myName.charAt(i);
    i++
  }

  setTimeout(display, 150);
}

display();

// Greetings

const greetElem = document.querySelector('.greet'); 
function greetings () {
  const getDate = new Date();
  const getHour = getDate.getHours();
  // const name = 'Yusuf';
 
  let result = '';
  if (getHour >= 5 && getHour <= 11) {
    result = `Good Morning ${name}!`;
  } else  if (getHour >= 12 && getHour <= 16) {
    result = `Good Afternoon ${name}!`;
  } else  if (getHour >= 17 && getHour <= 20) {
    result = `Good Evening ${name}!`;
  }  else {
    result = `Good Night ${name}!`;
  }
  greetElem.innerHTML = result;
}

greetings();

