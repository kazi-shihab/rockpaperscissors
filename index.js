const roboData = ["rock", "paper", "scissors"];
let characters = document.querySelectorAll(".character");
let charactersEl = document.querySelector(".characters");
const rWinnerDisplay = document.querySelector(".round-winner-display");
const gameContainer = document.querySelector(".game-container");
const restartMatchEl = document.querySelector(".reset-match");
const restartBtn = document.getElementById("restart-btn");
const matchWinnerDisEl = document.querySelector(".match-winner-display");
const userPointEl = document.querySelector(".user-point");
const robotPointEl = document.querySelector(".robot-point");

let robot;
let user;
let timeoutId;
let userPoint = 0;
let robotPoint = 0;

function addCharacterEvents() {
  characters = document.querySelectorAll(".character");
  charactersEl = document.querySelector(".characters");
  characters.forEach((e) => {
    e.addEventListener("click", () => {
      user = e.id;
      chooseRobotValue();
      roundWinner();
      userPointEl.textContent = userPoint;
      robotPointEl.textContent = robotPoint;
      checkMatchWinner();
      showEmojis();
      charactersEl.classList.add("flex-characters");
    });
  });
}

addCharacterEvents();

function chooseRobotValue() {
  let randomVal = Math.floor(Math.random() * 3);
  robot = roboData[randomVal];
}

function roundWinner() {
  let wData;
  rWinnerDisplay.classList.remove("win-green", "win-red");

  if (user === robot) {
    wData = "this round is a draw";
  } else if (user === "rock" && robot === "paper") {
    wData = "robot wins this round";
    robotPoint++;
    rWinnerDisplay.classList.add("win-red");
  } else if (user === "paper" && robot === "rock") {
    wData = "you win this round";
    userPoint++;
    rWinnerDisplay.classList.add("win-green");
  } else if (user === "rock" && robot === "scissors") {
    wData = "you win this round";
    userPoint++;
    rWinnerDisplay.classList.add("win-green");
  } else if (user === "scissors" && robot === "rock") {
    wData = "robot wins this round";
    robotPoint++;
    rWinnerDisplay.classList.add("win-red");
  } else if (user === "scissors" && robot === "paper") {
    wData = "you win this round";
    userPoint++;
    rWinnerDisplay.classList.add("win-green");
  } else if (user === "paper" && robot === "scissors") {
    wData = "robot wins this round";
    robotPoint++;
    rWinnerDisplay.classList.add("win-red");
  }

  if (wData) {
    rWinnerDisplay.innerHTML = `
      <h5>You selected ${user} ${emojiSelect(user)} & robot selected ${robot} ${emojiSelect(robot)}</h5>
      <h3>${wData[0].toUpperCase() + wData.slice(1)}</h3>
    `;
  }
  clearRoundWinner();
}

function emojiSelect(elem) {
  switch (elem) {
    case "rock":
      return "👊";
    case "paper":
      return "✋";
    case "scissors":
      return "✌️";
  }
}

function clearRoundWinner() {
  characters.forEach((e) => {
    e.disabled = true;
  });

  clearTimeout(timeoutId);

  timeoutId = setTimeout(() => {
    rWinnerDisplay.innerHTML = "";
    rWinnerDisplay.classList.remove("win-green", "win-red");
    characters.forEach((e) => {
      e.disabled = false;
    });
    removeEmojis();
  }, 4000);
}

function showEmojis() {
  const allCharacters = document.querySelector(".characters");
  allCharacters.innerHTML = `
    <div class="choice-preview">
      <span class="preview-label">You</span>
      <button class="character direct-show">${emojiSelect(user)}</button>
    </div>
    <div class="choice-preview">
      <span class="preview-label">Robot</span>
      <button class="character direct-show">${emojiSelect(robot)}</button>
    </div>
  `;
}

function removeEmojis() {
  const allCharacters = document.querySelector(".characters");
  charactersEl.classList.remove("flex-characters");
  allCharacters.innerHTML = `
    <button class="character" id="rock">👊</button>
    <button class="character" id="paper">✋</button>
    <button class="character" id="scissors">✌️</button>
  `;
  addCharacterEvents();
}

function checkMatchWinner() {
  matchWinnerDisEl.classList.remove("win-green", "win-red");
  
  if (userPoint === 3) {
    matchWinnerDisEl.innerHTML = "🎉 Congratulations! You win the match!";
    matchWinnerDisEl.classList.add("show-winner", "win-green");
    gameContainer.classList.add("remove-container");
    restartMatchEl.classList.add("restart-show");
  } else if (robotPoint === 3) {
    matchWinnerDisEl.innerHTML = "🤖 Robot wins the match! Better luck next time.";
    matchWinnerDisEl.classList.add("show-winner", "win-red");
    gameContainer.classList.add("remove-container");
    restartMatchEl.classList.add("restart-show");
  }
}

restartBtn.addEventListener("click", () => {
  gameContainer.classList.remove("remove-container");
  restartMatchEl.classList.remove("restart-show");
  matchWinnerDisEl.classList.remove("show-winner", "win-green", "win-red");
  matchWinnerDisEl.innerHTML = "";
  userPoint = 0;
  robotPoint = 0;
  userPointEl.textContent = userPoint;
  robotPointEl.textContent = robotPoint;
});