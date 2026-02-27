// --------fields to change---------------
let scoreHome = document.getElementById('score-home')
let flScoreHome = document.getElementById('fl-score-home')


let showTimer = document.getElementById('show-timer')
let showPeriod = document.getElementById('show-period')


let scoreGuest = document.getElementById('score-guest')
let flScoreGuest = document.getElementById('fl-score-guest')






// ------------------buttons----------------------
// let onePointHome = document.getElementById('one-point-home')
// let twoPointHome = document.getElementById('two-point-home')
// let threePointHome = document.getElementById('three-point-home')


// let onePointGuest= document.getElementById('one-point-guest')
// let twoPointGuest = document.getElementById('two-point-guest')
// let threePointGuest = document.getElementById('three-point-guest')

let timer =document.getElementById('timer')
// let period =document.getElementById('period')
// let reset =document.getElementById('reset')

function onePointHome() {
    scoreHome.textContent = parseInt(scoreHome.textContent, 10) + 1
}

function twoPointHome() {
    scoreHome.textContent = parseInt(scoreHome.textContent, 10) + 2
}

function threePointHome() {
    scoreHome.textContent = parseInt(scoreHome.textContent, 10) + 3
}

function onePointGuest() {
    scoreGuest.textContent = parseInt(scoreGuest.textContent, 10) + 1
}

function twoPointGuest() {
    scoreGuest.textContent = parseInt(scoreGuest.textContent, 10) + 2
}

function threePointGuest() {
    scoreGuest.textContent = parseInt(scoreGuest.textContent, 10) + 3
}


function flScoreHomeUpdate () {
    flScoreHome.textContent = parseInt(flScoreHome.textContent, 10) + 1
}

function flScoreGuestUpdate () {
    flScoreGuest.textContent = parseInt(flScoreGuest.textContent, 10) + 1
}

function period() {
    if(showPeriod.textContent<4) {
        showPeriod.textContent = parseInt(showPeriod.textContent, 10) + 1
    } else {
        showPeriod.textContent = 0
    }
}

function reset() {
    scoreHome.textContent = 0
    scoreGuest.textContent = 0
    showPeriod.textContent = 0
    flScoreHome.textContent = 0
    flScoreGuest.textContent = 0
    clearInterval(timerID);
    timerID = null;
    showTimer.textContent = 0
    timer.textContent = "Start";
}

let timerID = null;
let totalSeconds = 0;
function timerSet() {
    if (!timerID) {
    // START
    timerID = setInterval(() => {
      totalSeconds++;
      
      // Calculate minutes and seconds
      const minutes = Math.floor(totalSeconds / 60);
      const seconds = totalSeconds % 60;

      // Format with leading zeros
      const mDisplay = String(minutes).padStart(2, '0');
      const sDisplay = String(seconds).padStart(2, '0');

      showTimer.textContent = `${mDisplay}:${sDisplay}`;
    }, 1000);
    
    timer.textContent = "Stop";
  } else {
    // STOP
    clearInterval(timerID);
    timerID = null;
    timer.textContent = "Start";
  }
}