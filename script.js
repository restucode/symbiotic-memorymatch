const IMAGES = [
  "img/1.png", "img/2.png", "img/3.png", "img/4.png",
  "img/5.png", "img/6.png", "img/7.png", "img/8.png",
  "img/9.png", "img/10.png", "img/11.png", "img/12.png", 
  "img/13.png", "img/14.png",  "img/15.png"
];

const PAIRS = Math.min(20, IMAGES.length); // default 6 pasang (12 kartu, 4x3 grid)
const BOARD_COLS = 8;

let moves = 0, matches = 0, timer = 0, interval = null;
let firstCard = null, lockBoard = false;

const movesSpan = document.getElementById("moves");
const matchesSpan = document.getElementById("matches");
const timerSpan = document.getElementById("timer");
const gameBoard = document.getElementById("gameBoard");
const newGameBtn = document.getElementById("newGame");

// Helper fungsi
function shuffle(array) {
  for (let i = array.length-1; i > 0; i--) {
    let j = Math.floor(Math.random()*(i+1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}
function pad(n) { return n<10 ? '0'+n : n; }

// Timer
function startTimer() {
  clearInterval(interval);
  timer = 0;
  timerSpan.textContent = "00:00";
  interval = setInterval(() => {
    ++timer;
    let min = Math.floor(timer/60);
    let sec = timer%60;
    timerSpan.textContent = `${pad(min)}:${pad(sec)}`;
  }, 1000);
}

// Render Board
function renderBoard() {
  let imgPairs = IMAGES.slice(0, PAIRS);
  let cardSet = [...imgPairs, ...imgPairs]; // duplicate
  shuffle(cardSet);

  // Grid otomatis
  let cols = Math.ceil(Math.sqrt(cardSet.length));
  let rows = Math.round(cardSet.length/cols);
  gameBoard.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

  // Render
  gameBoard.innerHTML = '';
  cardSet.forEach((src, i) => {
    let card = document.createElement("div");
    card.className = "card";
    card.dataset.value = src;
    card.innerHTML = `
      <div class="front"><img src="${src}" /></div>
      <div class="back">?</div>
    `;
    card.addEventListener("click", onCardClick);
    gameBoard.appendChild(card);
  });
}

// Card Handler
function onCardClick(e) {
  if (lockBoard) return;
  const card = e.currentTarget;
  if (card.classList.contains("flipped") || card.classList.contains("matched")) return;

  card.classList.add("flipped");

  // Start timer on first move
  if (moves === 0 && matches === 0 && !interval) startTimer();

  // Jika ini kartu pertama yang dipilih
  if (!firstCard) {
    firstCard = card;
    return;
  }

  moves++;
  movesSpan.textContent = moves;

  // Cek apakah match
  if (firstCard.dataset.value === card.dataset.value) {
    firstCard.classList.add("matched");
    card.classList.add("matched");
    matches++;
    matchesSpan.textContent = matches;

    firstCard = null;

    // Game selesai
    if (matches === PAIRS) {
      clearInterval(interval);
      setTimeout(()=>alert("Congratulations! All pairs have been found."), 500);
    }
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      card.classList.remove("flipped");
      firstCard = null;
      lockBoard = false;
    }, 900);
  }
}

// New Game handler
function newGame() {
  moves = 0;
  matches = 0;
  firstCard = null;
  lockBoard = false;

  movesSpan.textContent = moves;
  matchesSpan.textContent = matches;
  clearInterval(interval);
  timerSpan.textContent = "00:00";
  interval = null;

  renderBoard();
}

newGameBtn.onclick = newGame;

// Render saat page load
window.onload = newGame;