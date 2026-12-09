const cells = Array.from(document.querySelectorAll(".game-cell"));
const status = document.querySelector("#game-status");
const restartButton = document.querySelector("#restart-game");
const gameTabs = Array.from(document.querySelectorAll("[data-game-tab]"));
const gamePanels = Array.from(document.querySelectorAll("[data-game-panel]"));
const rpsChoices = Array.from(document.querySelectorAll(".rps-choice"));
const rpsStatus = document.querySelector("#rps-status");
const rpsScore = document.querySelector("#rps-score");
const resetRpsButton = document.querySelector("#reset-rps");
const reactionButton = document.querySelector("#reaction-button");
const reactionStatus = document.querySelector("#reaction-status");
const reactionBest = document.querySelector("#reaction-best");
const memoryGrid = document.querySelector("#memory-grid");
const memoryMovesDisplay = document.querySelector("#memory-moves");
const memoryMatchesDisplay = document.querySelector("#memory-matches");
const memoryTimeDisplay = document.querySelector("#memory-time");
const memoryStatus = document.querySelector("#memory-status");
const restartMemoryButton = document.querySelector("#restart-memory");
const memoryPhotos = [
  { id: "portrait", name: "ポートレート", src: "../../assets/hidden-room/portrait-studio.webp" },
  { id: "sunset", name: "夕焼けスナップ", src: "../../assets/hidden-room/sunset-pair.webp" },
  { id: "cape", name: "ケープ姿", src: "../../assets/hidden-room/cape-portrait.webp" },
  { id: "costume", name: "むらさき衣装", src: "../../assets/hidden-room/purple-costume.webp", className: "memory-card--costume" },
  { id: "jersey", name: "ユニフォーム", src: "../../assets/hidden-room/jersey-photo.webp" },
  { id: "bottle", name: "ボトルチャレンジ", src: "../../assets/hidden-room/bottle-challenge.webp" },
];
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
let rpsWins = 0;
let rpsLosses = 0;
let reactionState = "idle";
let reactionTimeoutId;
let reactionStartedAt = 0;
let bestReactionTime = null;
let memoryMoves = 0;
let memoryMatchedPairs = 0;
let memoryStartedAt = null;
let memoryIntervalId;
let memoryFlipTimeoutId;
let memoryFlippedCards = [];

function showGame(gameName) {
  gameTabs.forEach((tab) => {
    const isSelected = tab.dataset.gameTab === gameName;
    tab.setAttribute("aria-selected", String(isSelected));
  });
  gamePanels.forEach((panel) => {
    panel.hidden = panel.dataset.gamePanel !== gameName;
  });

  if (gameName !== "reaction") {
    window.clearTimeout(reactionTimeoutId);
    if (reactionState === "waiting" || reactionState === "ready") {
      reactionState = "idle";
      reactionButton.className = "reaction-button";
      reactionButton.textContent = "スタート";
      reactionStatus.textContent = "準備ができたらスタート！";
    }
  }
}

function updateMemoryStats() {
  memoryMovesDisplay.textContent = String(memoryMoves);
  memoryMatchesDisplay.textContent = `${memoryMatchedPairs} / ${memoryPhotos.length}`;
}

function updateMemoryTime() {
  const totalSeconds = Math.floor((performance.now() - memoryStartedAt) / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  memoryTimeDisplay.textContent = `${minutes}:${seconds}`;
}

function startMemoryTimer() {
  memoryStartedAt = performance.now();
  memoryIntervalId = window.setInterval(updateMemoryTime, 1000);
}

function revealMemoryCard(card, photo, cardNumber) {
  if (card.disabled || card.classList.contains("is-revealed") || memoryFlippedCards.length === 2) {
    return;
  }

  if (memoryStartedAt === null) {
    startMemoryTimer();
  }

  card.classList.add("is-revealed");
  card.setAttribute("aria-pressed", "true");
  card.setAttribute("aria-label", `カード ${cardNumber}、${photo.name}`);
  memoryFlippedCards.push(card);

  if (memoryFlippedCards.length < 2) {
    memoryStatus.textContent = `${photo.name}をめくったよ。もう1枚選んでね。`;
    return;
  }

  memoryMoves += 1;
  updateMemoryStats();
  const [firstCard, secondCard] = memoryFlippedCards;

  if (firstCard.dataset.pair === secondCard.dataset.pair) {
    memoryMatchedPairs += 1;
    memoryFlippedCards.forEach((matchedCard) => {
      matchedCard.classList.add("is-matched");
      matchedCard.disabled = true;
    });
    memoryFlippedCards = [];
    updateMemoryStats();

    if (memoryMatchedPairs === memoryPhotos.length) {
      window.clearInterval(memoryIntervalId);
      memoryStatus.textContent = `全ペア発見！${memoryTimeDisplay.textContent}でクリア！`;
      return;
    }

    memoryStatus.textContent = "ペアがそろった！次の2枚を探そう。";
    return;
  }

  memoryStatus.textContent = "ちがう写真だったね。もう一度覚えて挑戦！";
  memoryFlipTimeoutId = window.setTimeout(() => {
    memoryFlippedCards.forEach((flippedCard) => {
      flippedCard.classList.remove("is-revealed");
      flippedCard.setAttribute("aria-pressed", "false");
      flippedCard.setAttribute("aria-label", `カード ${flippedCard.dataset.cardNumber}、裏向き`);
    });
    memoryFlippedCards = [];
    memoryFlipTimeoutId = undefined;
  }, 750);
}

function resetMemoryGame() {
  window.clearInterval(memoryIntervalId);
  window.clearTimeout(memoryFlipTimeoutId);
  memoryMoves = 0;
  memoryMatchedPairs = 0;
  memoryStartedAt = null;
  memoryIntervalId = undefined;
  memoryFlipTimeoutId = undefined;
  memoryFlippedCards = [];
  memoryTimeDisplay.textContent = "00:00";
  memoryStatus.textContent = "カードをめくってゲームスタート！";
  updateMemoryStats();

  const deck = memoryPhotos.flatMap((photo) => [photo, photo]);
  for (let index = deck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]];
  }

  memoryGrid.replaceChildren();
  deck.forEach((photo, index) => {
    const cardNumber = index + 1;
    const card = document.createElement("button");
    card.type = "button";
    card.className = `memory-card${photo.className ? ` ${photo.className}` : ""}`;
    card.dataset.pair = photo.id;
    card.dataset.cardNumber = String(cardNumber);
    card.setAttribute("aria-label", `カード ${cardNumber}、裏向き`);
    card.setAttribute("aria-pressed", "false");

    const inner = document.createElement("span");
    inner.className = "memory-card-inner";
    const back = document.createElement("span");
    back.className = "memory-card-back";
    back.setAttribute("aria-hidden", "true");
    back.textContent = "✦";
    const front = document.createElement("span");
    front.className = "memory-card-front";
    front.setAttribute("aria-hidden", "true");
    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = "";
    image.decoding = "async";
    front.append(image);
    inner.append(front, back);
    card.append(inner);
    card.addEventListener("click", () => revealMemoryCard(card, photo, cardNumber));
    memoryGrid.append(card);
  });
}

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
restartMemoryButton.addEventListener("click", resetMemoryGame);
resetMemoryGame();

gameTabs.forEach((tab) => {
  tab.addEventListener("click", () => showGame(tab.dataset.gameTab));
});

const rpsHands = ["グー", "チョキ", "パー"];

rpsChoices.forEach((button) => {
  button.addEventListener("click", () => {
    const playerHand = button.dataset.choice;
    const computerHand = rpsHands[Math.floor(Math.random() * rpsHands.length)];
    const difference = (rpsHands.indexOf(playerHand) - rpsHands.indexOf(computerHand) + 3) % 3;

    if (difference === 0) {
      rpsStatus.textContent = `あなたは${playerHand}、私は${computerHand}。あいこ！`;
    } else if (difference === 1) {
      rpsWins += 1;
      rpsStatus.textContent = `あなたは${playerHand}、私は${computerHand}。あなたの勝ち！`;
    } else {
      rpsLosses += 1;
      rpsStatus.textContent = `あなたは${playerHand}、私は${computerHand}。私の勝ち！`;
    }

    rpsScore.textContent = `あなた ${rpsWins}勝 — ${rpsLosses}勝 私`;
  });
});

resetRpsButton.addEventListener("click", () => {
  rpsWins = 0;
  rpsLosses = 0;
  rpsStatus.textContent = "好きな手を選んでね。";
  rpsScore.textContent = "あなた 0勝 — 0勝 私";
});

reactionButton.addEventListener("click", () => {
  if (reactionState === "ready") {
    const elapsed = Math.round(performance.now() - reactionStartedAt);
    reactionState = "idle";
    reactionButton.className = "reaction-button";
    reactionButton.textContent = "もう一度挑戦";
    reactionStatus.textContent = `反応タイムは${elapsed}ミリ秒！`;

    if (bestReactionTime === null || elapsed < bestReactionTime) {
      bestReactionTime = elapsed;
      reactionBest.textContent = `ベストタイム：${bestReactionTime}ミリ秒`;
    }
    return;
  }

  if (reactionState === "waiting") {
    window.clearTimeout(reactionTimeoutId);
    reactionState = "early";
    reactionButton.className = "reaction-button is-early";
    reactionButton.textContent = "早すぎ！もう一度";
    reactionStatus.textContent = "色が変わる前に押しちゃった。もう一度挑戦してね。";
    return;
  }

  reactionState = "waiting";
  reactionButton.className = "reaction-button is-waiting";
  reactionButton.textContent = "まだ押さないで…";
  reactionStatus.textContent = "緑に変わるまで待って！";
  reactionTimeoutId = window.setTimeout(() => {
    reactionState = "ready";
    reactionStartedAt = performance.now();
    reactionButton.className = "reaction-button is-ready";
    reactionButton.textContent = "今すぐ押して！";
    reactionStatus.textContent = "今！";
  }, 1000 + Math.random() * 2000);
});
