const socket = io();

// --- State ---
let myMark = null;
let isMyTurn = false;
let gameActive = false;

// --- DOM refs ---
const homeScreen = document.getElementById('home-screen');
const gameScreen = document.getElementById('game-screen');
const handleInput = document.getElementById('handle-input');
const handleError = document.getElementById('handle-error');
const joinBtn = document.getElementById('join-btn');
const waitingMessage = document.getElementById('waiting-message');
const grid = document.getElementById('grid');
const cells = document.querySelectorAll('.cell');
const resignBtn = document.getElementById('resign-btn');
const backHomeBtn = document.getElementById('back-home-btn');

// Score panel
const playerXHandle = document.getElementById('player-x-handle');
const playerOHandle = document.getElementById('player-o-handle');
const playerXScore = document.getElementById('player-x-score');
const playerOScore = document.getElementById('player-o-score');
const playerXTurn = document.getElementById('player-x-turn');
const playerOTurn = document.getElementById('player-o-turn');
const playerXBadge = document.getElementById('player-x-badge');
const playerOBadge = document.getElementById('player-o-badge');
const vsText = document.getElementById('vs-text');
const matchOverDisplay = document.getElementById('match-over-display');

// Dialogs
const victoryDialog = document.getElementById('victory-dialog');
const victoryText = document.getElementById('victory-text');
const victoryHeading = document.getElementById('victory-heading');
const victoryIcon = document.getElementById('victory-icon');
const playAgainBtn = document.getElementById('play-again-btn');
const exitHomeBtn = document.getElementById('exit-home-btn');
const drawDialog = document.getElementById('draw-dialog');
const drawPlayAgainBtn = document.getElementById('draw-play-again-btn');
const drawExitHomeBtn = document.getElementById('draw-exit-home-btn');

// Notification
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notification-text');

// Win line
const winLineSvg = document.getElementById('win-line-svg');
const winLine = document.getElementById('win-line');

// --- Helpers ---
function showScreen(screen) {
  homeScreen.classList.remove('active');
  gameScreen.classList.remove('active');
  screen.classList.add('active');
}

function updateTurnIndicator(xTurn) {
  if (xTurn) {
    playerXTurn.textContent = myMark === 'X' ? 'YOUR TURN' : 'THEIR TURN';
    playerXTurn.classList.add('your-turn');
    playerOTurn.textContent = myMark === 'O' ? 'YOUR TURN' : 'THEIR TURN';
    playerOTurn.classList.remove('your-turn');
    playerXBadge.classList.remove('hidden');
    playerOBadge.classList.add('hidden');
  } else {
    playerOTurn.textContent = myMark === 'O' ? 'YOUR TURN' : 'THEIR TURN';
    playerOTurn.classList.add('your-turn');
    playerXTurn.textContent = myMark === 'X' ? 'YOUR TURN' : 'THEIR TURN';
    playerXTurn.classList.remove('your-turn');
    playerOBadge.classList.remove('hidden');
    playerXBadge.classList.add('hidden');
  }
}

function updateScores(scores) {
  playerXScore.textContent = scores[0];
  playerOScore.textContent = scores[1];
}

function clearGrid() {
  cells.forEach(cell => {
    cell.innerHTML = '';
  });
  winLine.classList.remove('animate');
  winLine.setAttribute('x1', 0);
  winLine.setAttribute('y1', 0);
  winLine.setAttribute('x2', 0);
  winLine.setAttribute('y2', 0);
}

function placeToken(cellIndex, mark) {
  const cell = cells[cellIndex];
  if (cell.querySelector('.token')) return;

  const token = document.createElement('span');
  token.className = `material-symbols-outlined token ${mark === 'X' ? 'x-token' : 'o-token'}`;
  token.textContent = mark === 'X' ? 'close' : 'circle';
  cell.appendChild(token);
}

function resetGameUI() {
  clearGrid();
  backHomeBtn.classList.add('hidden');
  resignBtn.disabled = false;
  matchOverDisplay.classList.add('hidden');
  vsText.classList.remove('hidden');
  victoryDialog.classList.add('hidden');
  drawDialog.classList.add('hidden');
}

function showNotification(msg, duration = 3000) {
  notificationText.textContent = msg;
  notification.classList.remove('hidden');
  setTimeout(() => {
    notification.classList.add('hidden');
  }, duration);
}

function goHome() {
  socket.emit('exit');
  victoryDialog.classList.add('hidden');
  drawDialog.classList.add('hidden');
  showScreen(homeScreen);
  joinBtn.classList.remove('hidden');
  waitingMessage.classList.add('hidden');
  handleError.textContent = '';
  gameActive = false;
  myMark = null;
}

// --- Win line positions ---
// Cell centers in percentage of grid (for SVG viewBox 0-100)
function getCellCenter(index) {
  const col = index % 3;
  const row = Math.floor(index / 3);
  // Each cell occupies ~30.67% with ~3% gap, offset by ~1.5% padding equivalent
  const x = 16.67 + col * 33.33;
  const y = 16.67 + row * 33.33;
  return { x, y };
}

function drawWinLine(winCells) {
  const start = getCellCenter(winCells[0]);
  const end = getCellCenter(winCells[2]);
  winLine.setAttribute('x1', start.x);
  winLine.setAttribute('y1', start.y);
  winLine.setAttribute('x2', end.x);
  winLine.setAttribute('y2', end.y);
  // Trigger animation
  requestAnimationFrame(() => {
    winLine.classList.add('animate');
  });
}

// --- Join ---
joinBtn.addEventListener('click', () => {
  const handle = handleInput.value.trim();
  if (!handle) {
    handleError.textContent = 'Please enter a handle to play.';
    return;
  }
  handleError.textContent = '';
  socket.emit('join', handle);
  joinBtn.classList.add('hidden');
  waitingMessage.classList.remove('hidden');
});

handleInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') joinBtn.click();
});

// --- Socket events ---

socket.on('waiting', () => {
  // Already showing waiting message
});

socket.on('game-start', (data) => {
  myMark = data.mark;
  isMyTurn = data.yourTurn;
  gameActive = true;

  // Set player handles
  if (myMark === 'X') {
    playerXHandle.textContent = handleInput.value.trim();
    playerOHandle.textContent = data.opponent;
  } else {
    playerXHandle.textContent = data.opponent;
    playerOHandle.textContent = handleInput.value.trim();
  }

  resetGameUI();
  updateScores(data.scores);
  updateTurnIndicator(true); // X always goes first

  showScreen(gameScreen);
});

socket.on('move', (data) => {
  placeToken(data.cellIndex, data.mark);
});

socket.on('turn', (data) => {
  isMyTurn = data.yourTurn;
  const xTurn = (myMark === 'X' && isMyTurn) || (myMark === 'O' && !isMyTurn);
  updateTurnIndicator(xTurn);
});

socket.on('game-over', (data) => {
  gameActive = false;
  isMyTurn = false;
  updateScores(data.scores);

  // Disable game action buttons
  resignBtn.disabled = true;
  backHomeBtn.classList.remove('hidden');

  if (data.result === 'win' || data.result === 'resignation') {
    // Show win line if there are winning cells
    if (data.cells) {
      drawWinLine(data.cells);
    }

    // Show match-over in score panel
    vsText.classList.add('hidden');
    matchOverDisplay.classList.remove('hidden');

    // Show victory or defeat dialog
    const isWinner = data.winner === myMark;
    if (isWinner) {
      victoryIcon.textContent = 'emoji_events';
      victoryIcon.classList.remove('defeat-icon');
      victoryHeading.textContent = 'VICTORY!';
      victoryText.textContent = `You conquered the electric grid! ${data.winnerHandle} claims victory.`;
    } else {
      victoryIcon.textContent = 'sentiment_dissatisfied';
      victoryIcon.classList.add('defeat-icon');
      victoryHeading.textContent = 'DEFEAT';
      victoryText.textContent = `${data.winnerHandle} has conquered the electric grid. Would you like to challenge them again?`;
    }

    setTimeout(() => {
      victoryDialog.classList.remove('hidden');
    }, data.cells ? 800 : 200);

  } else if (data.result === 'draw') {
    vsText.classList.add('hidden');
    matchOverDisplay.classList.remove('hidden');

    setTimeout(() => {
      drawDialog.classList.remove('hidden');
    }, 200);
  }
});

socket.on('new-round', (data) => {
  gameActive = true;
  isMyTurn = data.yourTurn;
  resetGameUI();
  updateScores(data.scores);
  updateTurnIndicator(true);
});

socket.on('waiting-rematch', () => {
  showNotification('Waiting for opponent to accept rematch...');
});

socket.on('opponent-left', () => {
  gameActive = false;
  victoryDialog.classList.add('hidden');
  drawDialog.classList.add('hidden');
  showNotification('Your opponent has left the game.');
  setTimeout(() => {
    showScreen(homeScreen);
    joinBtn.classList.remove('hidden');
    waitingMessage.classList.add('hidden');
    myMark = null;
  }, 2000);
});

// --- Grid click ---
cells.forEach(cell => {
  cell.addEventListener('click', () => {
    if (!gameActive || !isMyTurn) return;
    const index = parseInt(cell.dataset.index);
    if (cell.querySelector('.token')) return;
    socket.emit('move', index);
  });
});

// --- Game action buttons ---
resignBtn.addEventListener('click', () => {
  if (gameActive) socket.emit('resign');
});

backHomeBtn.addEventListener('click', goHome);

// --- Dialog buttons ---
playAgainBtn.addEventListener('click', () => {
  victoryDialog.classList.add('hidden');
  socket.emit('play-again');
});

exitHomeBtn.addEventListener('click', goHome);

drawPlayAgainBtn.addEventListener('click', () => {
  drawDialog.classList.add('hidden');
  socket.emit('play-again');
});

drawExitHomeBtn.addEventListener('click', goHome);
