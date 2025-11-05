let number;
let cron;
let running = false;

let time = document.getElementById("display");
document.querySelector("start");
document.querySelector("stop");
document.querySelector("reset")



function start(){
  if(!running){
    number = Date.now()
    -getElapsedTime();
    cron = setInterval(updateDisplay),10
    running = true;
  }
}


function stop(){
    clearInterval(cron);
    running = false;
}

function reset(){
    clearInterval(cron);
    display.textContent= "00:00.00";
    running = false;
}

function getElapsedTime(){
  const [min, sec, cent]= display.textContent.split(/[:.]/).map(Number);
  return (min * 60 + sec + cent / 100 )* 1000;
}

function updateDisplay(){
  const elapsed = Date.now() -number;
  const totalSeconds = elapsed / 1000;

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  const centiseconds = Math.floor((totalSeconds * 100)) % 100;

  display.textContent=
  `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}.${String(centiseconds).padStart(2,"0")}`;
}


