const cells = Array.from(document.querySelectorAll(".game-cell"));
const status = document.querySelector("#game-status");
const restartButton = document.querySelector("#restart-game");
const moveOrder = [4, 0, 2, 6, 8, 1, 3, 5, 7];
const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let board = Array(9).fill("");
let gameOver = false;
let aiThinking = false;
let aiTimeoutId;

function getWinningLine() {
  return winningLines.find(([first, second, third]) =>
    board[first] && board[first] === board[second] && board[first] === board[third]
  );
}

function setCell(index, mark) {
  board[index] = mark;
  cells[index].textContent = mark;
  cells[index].dataset.mark = mark;
  cells[index].setAttribute("aria-pressed", "true");
}

function finishGame(line) {
  gameOver = true;
  aiThinking = false;
  const winner = board[line[0]];
  status.textContent = winner === "〇" ? "あなたの勝ち！" : "私の勝ち！（×）";
  status.classList.add("is-result");
  cells.forEach((cell) => {
    cell.disabled = true;
  });
  line.forEach((cellIndex) => {
    cells[cellIndex].classList.add("is-winning-cell");
  });
}

function minimax(turn, depth) {
  const winningLine = getWinningLine();
  if (winningLine) {
    return board[winningLine[0]] === "×" ? 10 - depth : depth - 10;
  }
  if (board.every(Boolean)) {
    return 0;
  }

  const maximizing = turn === "×";
  let bestScore = maximizing ? -Infinity : Infinity;
  for (const index of moveOrder) {
    if (board[index]) {
      continue;
    }

    board[index] = turn;
    const score = minimax(maximizing ? "〇" : "×", depth + 1);
    board[index] = "";
    bestScore = maximizing ? Math.max(bestScore, score) : Math.min(bestScore, score);
  }
  return bestScore;
}

function findComputerMove() {
  let bestMove = -1;
  let bestScore = -Infinity;
  for (const index of moveOrder) {
    if (board[index]) {
      continue;
    }

    board[index] = "×";
    const score = minimax("〇", 0);
    board[index] = "";
    if (score > bestScore) {
      bestScore = score;
      bestMove = index;
    }
  }
  return bestMove;
}

function updateAvailableCells() {
  cells.forEach((cell, index) => {
    cell.disabled = gameOver || aiThinking || Boolean(board[index]);
  });
}

function playCell(index) {
  if (gameOver || aiThinking || board[index]) {
    return;
  }

  setCell(index, "〇");
  const winnerLine = getWinningLine();
  if (winnerLine) {
    finishGame(winnerLine);
    return;
  }
  if (board.every(Boolean)) {
    gameOver = true;
    status.textContent = "引き分け！";
    status.classList.add("is-result");
    return;
  }

  aiThinking = true;
  status.textContent = "×が考え中…";
  updateAvailableCells();
  aiTimeoutId = window.setTimeout(() => {
    const computerMove = findComputerMove();
    if (computerMove !== -1) {
      setCell(computerMove, "×");
    }

    const computerWinningLine = getWinningLine();
    if (computerWinningLine) {
      finishGame(computerWinningLine);
      return;
    }
    if (board.every(Boolean)) {
      gameOver = true;
      aiThinking = false;
      status.textContent = "引き分け！";
      status.classList.add("is-result");
      updateAvailableCells();
      return;
    }

    aiThinking = false;
    status.textContent = "あなたの番です（〇）";
    updateAvailableCells();
  }, 350);
}

function restartGame() {
  window.clearTimeout(aiTimeoutId);
  board = Array(9).fill("");
  gameOver = false;
  aiThinking = false;
  status.textContent = "あなたの番です（〇）";
  status.classList.remove("is-result");

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("is-winning-cell");
    cell.removeAttribute("data-mark");
    cell.setAttribute("aria-pressed", "false");
  });
  updateAvailableCells();

  cells[0].focus();
}

cells.forEach((cell, index) => {
  cell.setAttribute("aria-pressed", "false");
  cell.disabled = false;
  cell.addEventListener("click", () => playCell(index));
});

restartButton.addEventListener("click", restartGame);
