
// const countNum = document.querySelector(".count");
// const saveEl  = document.querySelector(".previous");

// let count = 0
// function increment() {
//     count++;
//     countNum.innerText = count;
    
// }

// function save() {
//     let countSt = count + " - "
//   saveEl.textContent += countSt;
//   countNum.textContent = 0;
//   count = 0;
// }



// // 1. Select the main container and the score displays
// const mainContent = document.querySelector(".main-content");
// const homeDisplay = document.querySelector(".number1");
// const guestDisplay = document.querySelector(".number2");

// // 2. Keep track of scores in a single, clean object
// const scores = {
//   home: 12,
//   guest: 2
// };

// // 3. Handle all button clicks in one place
// mainContent.addEventListener("click", (event) => {
//   // Find the closest button that was clicked
//   const button = event.target.closest("button");
  
//   // If the user clicked somewhere else inside the container, do nothing
//   if (!button) return;

//   // Extract the data variables from the clicked button
//   const team = button.dataset.team;               // returns "home" or "guest"
//   const points = parseInt(button.dataset.points); // converts text "1", "2", "3" to numbers

//   // Update the score object dynamically
//   scores[team] += points;

//   // Update the text on the screen instantly
//   if (team === "home") {
//     homeDisplay.textContent = scores.home;
//   } else if (team === "guest") {
//     guestDisplay.textContent = scores.guest;
//   }
// });


// --- Game State Tracking State Variables ---
let state = {
  homeScore: 0,
  guestScore: 0,
  homeFouls: 0,
  guestFouls: 0,
  period: 1,
  timerSeconds: 480, // 8 minutes total duration
  timerInterval: null
};

// --- DOM Elements Setup ---
const homeScoreEl = document.getElementById("score-home");
const guestScoreEl = document.getElementById("score-guest");
const homeFoulsEl = document.getElementById("fouls-home");
const guestFoulsEl = document.getElementById("fouls-guest");
const periodEl = document.getElementById("period-display");
const timerEl = document.getElementById("timer-display");

const panelHome = document.getElementById("panel-home");
const panelGuest = document.getElementById("panel-guest");
const startStopBtn = document.getElementById("start-stop-btn");

// --- Helper Functions ---
function formatNumber(num) {
  // Pad with leading zero if single digit (e.g., 5 -> "05")
  return num < 10 ? `0${num}` : num;
}

function updateUI() {
  // 1. Update text displays
  homeScoreEl.textContent = formatNumber(state.homeScore);
  guestScoreEl.textContent = formatNumber(state.guestScore);
  homeFoulsEl.textContent = state.homeFouls;
  guestFoulsEl.textContent = state.guestFouls;
  periodEl.textContent = state.period;

  // 2. Format and render timer string
  const mins = Math.floor(state.timerSeconds / 60);
  const secs = state.timerSeconds % 60;
  timerEl.textContent = `${formatNumber(mins)}:${formatNumber(secs)}`;

  // 3. Evaluate Leader Status Highlighting
  panelHome.classList.remove("leader");
  panelGuest.classList.remove("leader");

  if (state.homeScore > state.guestScore) {
    panelHome.classList.add("leader");
  } else if (state.guestScore > state.homeScore) {
    panelGuest.classList.add("leader");
  }
  // Keeps highlighting completely off if scores are locked in a tie
}

// --- Dynamic Click Routing Engine ---
document.querySelector(".scoreboard-container").addEventListener("click", (e) => {
  const target = e.target;

  // Case A: A score alteration button was clicked
  if (target.dataset.points) {
    const points = parseInt(target.dataset.points);
    if (target.dataset.team === "home") state.homeScore += points;
    if (target.dataset.team === "guest") state.guestScore += points;
    updateUI();
  }

  // Case B: A foul alteration button was clicked
  if (target.dataset.foul) {
    if (target.dataset.foul === "home") state.homeFouls++;
    if (target.dataset.foul === "guest") state.guestFouls++;
    updateUI();
  }

  // Case C: Next Period button was clicked
  if (target.dataset.action === "next-period") {
    state.period++;
    updateUI();
  }
}); // <-- This closes your ".scoreboard-container" click routing engine

function toggleTimer() {
  if (state.timerInterval) {
    // Timer is active -> Pause it
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    startStopBtn.textContent = "Start";
  } else {
    // Timer is paused -> Start execution
    startStopBtn.textContent = "Stop";
    state.timerInterval = setInterval(() => {
      if (state.timerSeconds > 0) {
        state.timerSeconds--;
        updateUI();
      } else {
        // Clock hit zero
        clearInterval(state.timerInterval);
        state.timerInterval = null;
        startStopBtn.textContent = "Start";
        alert("Game Over! Period has ended.");
      }
    }, 1000);
  }
}

// --- Dedicated Element Action Hooks ---
startStopBtn.addEventListener("click", toggleTimer);

document.getElementById("new-game-btn").addEventListener("click", () => {
  // Clear any counting loops running in background
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
  }

  // Rewind data state back to start configurations
  state = {
    homeScore: 0,
    guestScore: 0,
    homeFouls: 0,
    guestFouls: 0,
    period: 1,
    timerSeconds: 480,
    timerInterval: null
  };
  
  startStopBtn.textContent = "Start";
  updateUI();
});

// --- Initial Boot Bootstrapping ---
updateUI();