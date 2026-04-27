const boardElement = document.getElementById("board");
const statusText = document.getElementById("status");
const modeText = document.getElementById("mode");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let vsAI = true;

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function createBoard() {
  boardElement.innerHTML = "";
  board.forEach((cell, index) => {
    const div = document.createElement("div");
    div.classList.add("cell");
    div.innerText = cell;
    div.addEventListener("click", () => handleClick(index));
    boardElement.appendChild(div);
  });
}

function handleClick(index) {
  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  createBoard();

  if (checkWinner()) return;

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.innerText = `Player ${currentPlayer} Turn`;

  if (vsAI && currentPlayer === "O") {
    setTimeout(aiMove, 500);
  }
}

function checkWinner() {
  for (let pattern of winPatterns) {
    let [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      highlightWin(pattern);
      statusText.innerText = `🎉 Player ${board[a]} Wins!`;
      gameActive = false;
      return true;
    }
  }

  if (!board.includes("")) {
    statusText.innerText = "😮 Draw!";
    gameActive = false;
    return true;
  }

  return false;
}

function highlightWin(pattern) {
  const cells = document.querySelectorAll(".cell");
  pattern.forEach(i => cells[i].classList.add("win"));
}

function aiMove() {
  let bestScore = -Infinity;
  let move;

  for (let i = 0; i < 9; i++) {
    if (board[i] === "") {
      board[i] = "O";
      let score = minimax(board, 0, false);
      board[i] = "";
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }

  board[move] = "O";
  createBoard();

  if (checkWinner()) return;

  currentPlayer = "X";
  statusText.innerText = "Player X Turn";
}

function minimax(newBoard, depth, isMaximizing) {
  let result = evaluate(newBoard);
  if (result !== null) return result;

  if (isMaximizing) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (newBoard[i] === "") {
        newBoard[i] = "O";
        best = Math.max(best, minimax(newBoard, depth + 1, false));
        newBoard[i] = "";
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (newBoard[i] === "") {
        newBoard[i] = "X";
        best = Math.min(best, minimax(newBoard, depth + 1, true));
        newBoard[i] = "";
      }
    }
    return best;
  }
}

function evaluate(b) {
  for (let pattern of winPatterns) {
    let [a, b1, c] = pattern;
    if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
      return b[a] === "O" ? 10 : -10;
    }
  }

  if (!b.includes("")) return 0;
  return null;
}

function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.innerText = "Player X Turn";
  createBoard();
}

function toggleMode() {
  vsAI = !vsAI;
  modeText.innerText = vsAI ? "Mode: Player vs AI 🤖" : "Mode: 2 Player 👥";
  restartGame();
}

createBoard();