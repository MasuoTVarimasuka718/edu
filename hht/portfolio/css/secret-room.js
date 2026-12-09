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
const gachaSingleButton = document.querySelector("#gacha-single");
const gachaTenButton = document.querySelector("#gacha-ten");
const gachaUniqueCount = document.querySelector("#gacha-unique-count");
const gachaPullCountDisplay = document.querySelector("#gacha-pull-count");
const gachaDuplicateCountDisplay = document.querySelector("#gacha-duplicate-count");
const gachaStatus = document.querySelector("#gacha-status");
const gachaResultsGrid = document.querySelector("#gacha-results");
const gachaCollectionGrid = document.querySelector("#gacha-collection");
const photoDialog = document.querySelector("#photo-dialog");
const photoDialogImage = document.querySelector("#photo-dialog-image");
const photoDialogCaption = document.querySelector("#photo-dialog-caption");
const photoDialogCloseButton = document.querySelector("#photo-dialog-close");
const memoryPhotos = [
  { id: "portrait", name: "ポートレート", src: "../../assets/hidden-room/portrait-studio.webp" },
  { id: "sunset", name: "夕焼けスナップ", src: "../../assets/hidden-room/sunset-pair.webp" },
  { id: "cape", name: "ケープ姿", src: "../../assets/hidden-room/cape-portrait.webp" },
  { id: "costume", name: "むらさき衣装", src: "../../assets/hidden-room/purple-costume.webp", className: "memory-card--costume" },
  { id: "jersey", name: "ユニフォーム", src: "../../assets/hidden-room/jersey-photo.webp" },
  { id: "bottle", name: "ボトルチャレンジ", src: "../../assets/hidden-room/bottle-challenge.webp" },
  { id: "face", name: "顔アップ", src: "../../assets/hidden-room/face-closeup.webp", className: "memory-card--portrait" },
  { id: "blue", name: "青い背景でグッドサイン", src: "../../assets/hidden-room/blue-thumbs.webp" },
  { id: "robot", name: "ロボットTシャツ", src: "../../assets/hidden-room/robot-shirt.webp", className: "memory-card--portrait" },
  { id: "camera", name: "カメラ撮影中", src: "../../assets/hidden-room/table-camera.webp" },
  { id: "thumbnail", name: "動画サムネイル", src: "../../assets/hidden-room/video-thumbnail.webp" },
  { id: "blue-video", name: "青い背景のサムネイル", src: "../../assets/hidden-room/blue-thumbs-video.webp" },
  { id: "greeting", name: "テーブルでこんにちは", src: "../../assets/hidden-room/greeting-video.webp" },
  { id: "veil", name: "ヴェイルフェイス", src: "../../assets/hidden-room/veil-face.webp" },
  { id: "reaction", name: "全力リアクション", src: "../../assets/hidden-room/funny-face.webp" },
  { id: "masuo", name: "マスオのポートレート", src: "../../assets/hidden-room/masuo-portrait.webp", className: "memory-card--portrait" },
];
const gachaImages = [
  { id: "gacha-001", src: "../../assets/hidden-room/gacha-001.webp" },
  { id: "gacha-002", src: "../../assets/hidden-room/gacha-002.webp" },
  { id: "gacha-003", src: "../../assets/hidden-room/gacha-003.webp" },
  { id: "gacha-004", src: "../../assets/hidden-room/gacha-004.webp" },
  { id: "gacha-005", src: "../../assets/hidden-room/gacha-005.webp" },
  { id: "gacha-006", src: "../../assets/hidden-room/gacha-006.webp" },
  { id: "gacha-007", src: "../../assets/hidden-room/gacha-007.webp" },
  { id: "gacha-008", src: "../../assets/hidden-room/gacha-008.webp" },
  { id: "gacha-009", src: "../../assets/hidden-room/gacha-009.webp" },
  { id: "gacha-010", src: "../../assets/hidden-room/gacha-010.webp" },
  { id: "gacha-011", src: "../../assets/hidden-room/gacha-011.webp" },
  { id: "gacha-012", src: "../../assets/hidden-room/gacha-012.webp" },
  { id: "gacha-013", src: "../../assets/hidden-room/gacha-013.webp" },
  { id: "gacha-014", src: "../../assets/hidden-room/gacha-014.webp" },
  { id: "gacha-015", src: "../../assets/hidden-room/gacha-015.webp" },
  { id: "gacha-016", src: "../../assets/hidden-room/gacha-016.webp" },
  { id: "gacha-017", src: "../../assets/hidden-room/gacha-017.webp" },
  { id: "gacha-018", src: "../../assets/hidden-room/gacha-018.webp" },
  { id: "gacha-019", src: "../../assets/hidden-room/gacha-019.webp" },
  { id: "gacha-020", src: "../../assets/hidden-room/gacha-020.webp" },
  { id: "gacha-021", src: "../../assets/hidden-room/gacha-021.webp" },
  { id: "gacha-022", src: "../../assets/hidden-room/gacha-022.webp" },
  { id: "gacha-023", src: "../../assets/hidden-room/gacha-023.webp" },
  { id: "gacha-024", src: "../../assets/hidden-room/gacha-024.webp" },
  { id: "gacha-025", src: "../../assets/hidden-room/gacha-025.webp" },
  { id: "gacha-026", src: "../../assets/hidden-room/gacha-026.webp" },
  { id: "gacha-027", src: "../../assets/hidden-room/gacha-027.webp" },
  { id: "gacha-028", src: "../../assets/hidden-room/gacha-028.webp" },
  { id: "gacha-029", src: "../../assets/hidden-room/gacha-029.webp" },
  { id: "gacha-030", src: "../../assets/hidden-room/gacha-030.webp" },
  { id: "gacha-031", src: "../../assets/hidden-room/gacha-031.webp" },
  { id: "gacha-032", src: "../../assets/hidden-room/gacha-032.webp" },
  { id: "gacha-033", src: "../../assets/hidden-room/gacha-033.webp" },
  { id: "gacha-034", src: "../../assets/hidden-room/gacha-034.webp" },
  { id: "gacha-035", src: "../../assets/hidden-room/gacha-035.webp" },
  { id: "gacha-036", src: "../../assets/hidden-room/gacha-036.webp" },
  { id: "gacha-037", src: "../../assets/hidden-room/gacha-037.webp" },
  { id: "gacha-038", src: "../../assets/hidden-room/gacha-038.webp" },
  { id: "gacha-039", src: "../../assets/hidden-room/gacha-039.webp" },
  { id: "gacha-040", src: "../../assets/hidden-room/gacha-040.webp" },
  { id: "gacha-041", src: "../../assets/hidden-room/gacha-041.webp" },
  { id: "gacha-042", src: "../../assets/hidden-room/gacha-042.webp" },
  { id: "gacha-043", src: "../../assets/hidden-room/gacha-043.webp" },
  { id: "gacha-044", src: "../../assets/hidden-room/gacha-044.webp" },
  { id: "gacha-045", src: "../../assets/hidden-room/gacha-045.webp" },
  { id: "gacha-046", src: "../../assets/hidden-room/gacha-046.webp" },
  { id: "gacha-047", src: "../../assets/hidden-room/gacha-047.webp" },
  { id: "gacha-048", src: "../../assets/hidden-room/gacha-048.webp" },
  { id: "gacha-049", src: "../../assets/hidden-room/gacha-049.webp" },
  { id: "gacha-050", src: "../../assets/hidden-room/gacha-050.webp" },
  { id: "gacha-051", src: "../../assets/hidden-room/gacha-051.webp" },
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
const gachaCollection = new Map();
let gachaTotalPulls = 0;
let gachaDuplicates = 0;

function showPhotoZoom(src, alt) {
  photoDialogImage.src = src;
  photoDialogImage.alt = alt;
  photoDialogCaption.textContent = alt;
  photoDialog.showModal();
  photoDialogCloseButton.focus();
}

function makeImageZoomable(image) {
  const description = image.alt || "写真";
  image.classList.add("zoomable-photo");
  image.setAttribute("role", "button");
  image.tabIndex = 0;
  image.setAttribute("aria-label", `拡大して見る：${description}`);
  image.addEventListener("click", () => showPhotoZoom(image.currentSrc || image.src, description));
  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showPhotoZoom(image.currentSrc || image.src, description);
    }
  });
}

document.querySelectorAll(".room-feature-photo img, .gallery-photo img").forEach(makeImageZoomable);
photoDialogCloseButton.addEventListener("click", () => photoDialog.close());
photoDialog.addEventListener("click", (event) => {
  if (event.target === photoDialog) {
    photoDialog.close();
  }
});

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
  if (card.classList.contains("is-revealed") || card.classList.contains("is-matched")) {
    showPhotoZoom(photo.src, photo.name);
    return;
  }
  if (card.disabled || memoryFlippedCards.length === 2) {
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
      updateMemoryTime();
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

const gachaRarityRank = { R: 1, SR: 2, SSR: 3 };

function updateGachaStats() {
  gachaUniqueCount.textContent = `${gachaCollection.size} / ${gachaImages.length}`;
  gachaPullCountDisplay.textContent = String(gachaTotalPulls);
  gachaDuplicateCountDisplay.textContent = String(gachaDuplicates);
}

function rollGachaRarity() {
  const roll = Math.random() * 100;
  if (roll < 60) {
    return "R";
  }
  if (roll < 92) {
    return "SR";
  }
  return "SSR";
}

function createGachaCard(photo, rarity, note, isCollectionCard = false) {
  const card = document.createElement("article");
  card.className = `gacha-card gacha-card--${rarity.toLowerCase()}${isCollectionCard ? " gacha-card--collection-item" : ""}`;

  const image = document.createElement("img");
  image.src = photo.src;
  image.alt = `写真コレクション ${photo.id.slice(-3)}`;
  image.loading = "lazy";
  image.decoding = "async";
  makeImageZoomable(image);

  const details = document.createElement("div");
  details.className = "gacha-card-details";
  const rarityLabel = document.createElement("span");
  rarityLabel.className = "gacha-rarity";
  rarityLabel.textContent = rarity;
  const name = document.createElement("strong");
  name.className = "gacha-card-name";
  name.textContent = `NO. ${photo.id.slice(-3)}`;
  const cardNote = document.createElement("span");
  cardNote.className = "gacha-card-note";
  cardNote.textContent = note;
  details.append(rarityLabel, name, cardNote);
  card.append(image, details);
  return card;
}

function renderGachaCollection() {
  if (gachaCollection.size === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "gacha-empty";
    emptyMessage.textContent = "写真を引くと、ここにコレクションが増えていきます。";
    gachaCollectionGrid.replaceChildren(emptyMessage);
    return;
  }

  const collectionCards = Array.from(gachaCollection.values()).reverse().map((item) =>
    createGachaCard(item.photo, item.rarity, `所持 ${item.count}枚`, true)
  );
  gachaCollectionGrid.replaceChildren(...collectionCards);
}

function drawGacha(count) {
  const results = [];

  for (let index = 0; index < count; index += 1) {
    const guaranteedSlot = count === 10
      && index === count - 1
      && !results.some((result) => gachaRarityRank[result.rarity] >= gachaRarityRank.SR);
    const photo = gachaImages[Math.floor(Math.random() * gachaImages.length)];
    let rarity = rollGachaRarity();
    if (guaranteedSlot && rarity === "R") {
      rarity = "SR";
    }

    const existingItem = gachaCollection.get(photo.id);
    const itemCount = existingItem ? existingItem.count + 1 : 1;
    if (existingItem) {
      existingItem.count = itemCount;
      gachaDuplicates += 1;
      if (gachaRarityRank[rarity] > gachaRarityRank[existingItem.rarity]) {
        existingItem.rarity = rarity;
      }
    } else {
      gachaCollection.set(photo.id, { photo, count: itemCount, rarity });
    }

    results.push({
      photo,
      rarity,
      isDuplicate: Boolean(existingItem),
      itemCount,
      guaranteedSlot,
    });
  }

  gachaTotalPulls += count;
  gachaResultsGrid.replaceChildren(
    ...results.map((result) => createGachaCard(
      result.photo,
      result.rarity,
      result.isDuplicate ? `かぶり · 所持 ${result.itemCount}枚` : "NEW!",
    ))
  );
  renderGachaCollection();
  updateGachaStats();

  if (count === 10) {
    const rareCount = results.filter((result) => gachaRarityRank[result.rarity] >= gachaRarityRank.SR).length;
    const guaranteeMessage = results[9].guaranteedSlot ? "（10回目のSR以上保証！）" : "";
    gachaStatus.textContent = `10連完了！SR以上 ${rareCount}枚。${guaranteeMessage}`;
    return;
  }

  const result = results[0];
  gachaStatus.textContent = `${result.rarity}を獲得！${result.isDuplicate ? `この写真は所持 ${result.itemCount}枚目です。` : "コレクションに追加しました。"}`;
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

gachaSingleButton.addEventListener("click", () => drawGacha(1));
gachaTenButton.addEventListener("click", () => drawGacha(10));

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
