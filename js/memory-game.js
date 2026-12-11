// EDIT YOUR PERSONAL FACTS HERE
// Put each image in assets/images/memories/. Edit image, title, and answer independently:
// the image is used for both cards; the title and answer appear in the popup.
const memoryPairs = [
  // Pair 1 - choose any matching picture and write any fact; they do not need to relate.
  {
    id: "pair-1", // Keep each id unique; the game uses it to find pairs.
    title: "My Personality Type", // Fact title shown in the popup.
    image: "assets/images/memories/pair-1.jpg", // Replace this filename/path with your first matching picture.
    answer: "INFP" // Fact answer shown below the title.
  },
  // Pair 2 - choose any matching picture and write any fact; they do not need to relate.
  {
    id: "pair-2",
    title: "My Dream Location",
    image: "assets/images/memories/pair-2.jpg", // Replace this filename/path with your second matching picture.
    answer: "Japan"
  },
  // Pair 3 - choose any matching picture and write any fact; they do not need to relate.
  {
    id: "pair-3",
    title: "A Skill I Want to Learn",
    image: "assets/images/memories/pair-3.jpg", // Replace this filename/path with your third matching picture.
    answer: "Crocheting"
  },
  // Pair 4 - choose any matching picture and write any fact; they do not need to relate.
  {
    id: "pair-4",
    title: "My Life Motto",
    image: "assets/images/memories/pair-4.jpg", // Replace this filename/path with your fourth matching picture.
    answer: "Everything happens for a reason."
  },
  // Pair 5 - choose any matching picture and write any fact; they do not need to relate.
  {
    id: "pair-5",
    title: "My Favorite Person",
    image: "assets/images/memories/pair-5.jpeg", // Replace this filename/path with your fifth matching picture.
    answer: "My sister"
  },
  // Pair 6 - choose any matching picture and write any fact; they do not need to relate.
  {
    id: "pair-6",
    title: "My DIM Entrance Exam Result",
    image: "assets/images/memories/pair-6.png", // Replace this filename/path with your sixth matching picture.
    answer: "663 points"
  }
];

const memoryGrid = document.querySelector("[data-memory-grid]");
const moveCount = document.querySelector("[data-move-count]");
const progressLabel = document.querySelector("[data-progress-label]");
const progressBar = document.querySelector("[data-progress-bar]");
const progressFill = document.querySelector("[data-progress-fill]");
const gameMessage = document.querySelector("[data-memory-message]");
const finishMessage = document.querySelector("[data-memory-finish]");
const restartButton = document.querySelector("[data-restart]");
const revealDialog = document.querySelector("[data-memory-reveal]");
const revealImage = document.querySelector("[data-memory-reveal-image]");
const revealCategory = document.querySelector("[data-memory-reveal-category]");
const revealMessage = document.querySelector("[data-memory-reveal-message]");
const revealTitle = document.querySelector("#memory-reveal-title");
const revealCloseButton = document.querySelector("[data-memory-reveal-close]");

if (!memoryGrid || !moveCount || !progressLabel || !progressBar || !progressFill || !gameMessage || !finishMessage || !restartButton || !revealDialog || !revealImage || !revealCategory || !revealMessage || !revealTitle || !revealCloseButton) {
  throw new Error("The Mini Game is missing a required element.");
}

const revealDelay = 3300;
const revealFadeDuration = 320;
let moves = 0;
let matchedPairIds = new Set();
let revealedCards = [];
let boardLocked = false;
let mismatchTimer = null;
let revealTimer = null;
let revealFadeTimer = null;
let revealReturnFocus = null;

function createMemoryCard(pair, cardNumber) {
  const card = document.createElement("button");
  card.className = "memory-card";
  card.type = "button";
  card.dataset.pairId = pair.id;
  card.setAttribute("aria-label", `Card ${cardNumber}, face down`);
  card.setAttribute("aria-pressed", "false");

  const inner = document.createElement("span");
  inner.className = "memory-card-inner";
  inner.setAttribute("aria-hidden", "true");

  const back = document.createElement("span");
  back.className = "memory-card-face memory-card-face-back";
  back.setAttribute("aria-hidden", "true");
  back.textContent = "✳";

  const front = document.createElement("span");
  front.className = "memory-card-face memory-card-face-front";
  front.setAttribute("aria-hidden", "true");

  const image = document.createElement("img");
  image.className = "memory-card-image";
  image.src = pair.image;
  image.alt = "";
  image.loading = "lazy";
  front.appendChild(image);
  inner.append(back, front);
  card.appendChild(inner);
  return card;
}

function shuffleCards() {
  const deck = [];
  memoryPairs.forEach((pair) => deck.push(pair, pair));

  for (let index = deck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]];
  }

  return deck;
}

function updateProgress() {
  const pairsFound = matchedPairIds.size;
  const progressPercent = (pairsFound / memoryPairs.length) * 100;
  progressLabel.textContent = `${pairsFound} / ${memoryPairs.length}`;
  progressBar.setAttribute("aria-valuemax", String(memoryPairs.length));
  progressBar.setAttribute("aria-valuenow", String(pairsFound));
  progressFill.style.width = `${progressPercent}%`;
}

function finishReveal() {
  revealDialog.close();
  revealDialog.classList.remove("is-closing");
  boardLocked = false;
  revealFadeTimer = null;

  if (revealReturnFocus && revealReturnFocus.isConnected) {
    revealReturnFocus.focus({ preventScroll: true });
  }
  revealReturnFocus = null;
}

function dismissReveal() {
  if (!revealDialog.open || revealDialog.classList.contains("is-closing")) {
    return;
  }

  window.clearTimeout(revealTimer);
  revealTimer = null;
  revealDialog.classList.add("is-closing");
  revealFadeTimer = window.setTimeout(finishReveal, revealFadeDuration);
}

function showReveal(pair) {
  revealImage.src = pair.image;
  revealImage.alt = `${pair.title} matching picture`;
  revealCategory.textContent = pair.title;
  revealMessage.textContent = pair.answer;
  revealReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  revealDialog.classList.remove("is-closing");
  revealDialog.showModal();
  revealTitle.focus({ preventScroll: true });
  boardLocked = true;
  revealTimer = window.setTimeout(dismissReveal, revealDelay);
}

function showCard(card) {
  const pair = memoryPairs.find((item) => item.id === card.dataset.pairId);
  if (!pair) {
    throw new Error(`No memory pair was found for card ${card.dataset.pairId}.`);
  }

  card.classList.add("is-revealed");
  card.setAttribute("aria-pressed", "true");
  card.setAttribute("aria-label", `${pair.title}, revealed`);
  return pair;
}

function hideCard(card, cardNumber) {
  card.classList.remove("is-revealed");
  card.setAttribute("aria-pressed", "false");
  card.setAttribute("aria-label", `Card ${cardNumber}, face down`);
}

function handleCardClick(event) {
  const card = event.target.closest(".memory-card");
  if (!card || !memoryGrid.contains(card) || boardLocked || card.getAttribute("aria-disabled") === "true" || card.classList.contains("is-revealed")) {
    return;
  }

  const pair = showCard(card);
  revealedCards.push({ card, pair });

  if (revealedCards.length < 2) {
    return;
  }

  moves += 1;
  moveCount.textContent = String(moves);

  const [first, second] = revealedCards;
  if (first.pair.id === second.pair.id) {
    if (matchedPairIds.has(pair.id)) {
      revealedCards = [];
      return;
    }

    matchedPairIds.add(pair.id);
    [first, second].forEach(({ card: matchedCard }) => {
      matchedCard.classList.add("is-matched");
      matchedCard.setAttribute("aria-disabled", "true");
      matchedCard.setAttribute("aria-label", `${pair.title}, matched pair`);
    });

    gameMessage.textContent = `${pair.title}: ${pair.answer}`;
    revealedCards = [];
    updateProgress();

    if (matchedPairIds.size === memoryPairs.length) {
      finishMessage.textContent = `Congratulations! You found all ${memoryPairs.length} pairs in ${moves} ${moves === 1 ? "move" : "moves"}.`;
      finishMessage.hidden = false;
    }
    showReveal(pair);
    return;
  }

  boardLocked = true;
  gameMessage.textContent = "Not a match yet. Try another pair!";
  mismatchTimer = window.setTimeout(() => {
    revealedCards.forEach(({ card: unmatchedCard }) => {
      const cardNumber = Number(unmatchedCard.dataset.cardNumber);
      hideCard(unmatchedCard, cardNumber);
    });
    revealedCards = [];
    boardLocked = false;
    mismatchTimer = null;
  }, 850);
}

function startGame() {
  window.clearTimeout(mismatchTimer);
  window.clearTimeout(revealTimer);
  window.clearTimeout(revealFadeTimer);
  if (revealDialog.open) {
    revealDialog.close();
  }
  revealDialog.classList.remove("is-closing");
  revealReturnFocus = null;
  moves = 0;
  matchedPairIds = new Set();
  revealedCards = [];
  boardLocked = false;
  mismatchTimer = null;
  moveCount.textContent = "0";
  gameMessage.textContent = "Find a matching pair to reveal a note.";
  finishMessage.textContent = "";
  finishMessage.hidden = true;
  updateProgress();

  memoryGrid.replaceChildren();
  shuffleCards().forEach((pair, index) => {
    const card = createMemoryCard(pair, index + 1);
    card.dataset.cardNumber = String(index + 1);
    memoryGrid.appendChild(card);
  });
}

memoryGrid.addEventListener("click", handleCardClick);
restartButton.addEventListener("click", startGame);
revealCloseButton.addEventListener("click", dismissReveal);
revealDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  dismissReveal();
});
startGame();
