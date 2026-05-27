const cyberPairs = [
  {
    term: "Phishing",
    definition: "Faux message utilisé pour voler des informations."
  },
  {
    term: "Injection SQL",
    definition: "Code SQL malveillant envoyé dans un formulaire."
  },
  {
    term: "XSS",
    definition: "Injection de JavaScript dans une page web."
  },
  {
    term: "HTTPS",
    definition: "Protocole web sécurisé avec chiffrement."
  },
  {
    term: "Hash",
    definition: "Empreinte non réversible d'une donnée."
  },
  {
    term: "Pare-feu",
    definition: "Filtre les connexions réseau autorisées."
  },
  {
    term: "RGPD",
    definition: "Règlement de protection des données personnelles."
  },
  {
    term: "Brute force",
    definition: "Essais massifs de mots de passe."
  },
  {
    term: "Sauvegarde",
    definition: "Copie des données pour pouvoir les récupérer."
  },
  {
    term: "CSRF",
    definition: "Action forcée à l'insu d'un utilisateur connecté."
  },
  {
    term: "MFA",
    definition: "Connexion renforcée avec plusieurs facteurs."
  },
  {
    term: "Moindre privilège",
    definition: "Donner uniquement les droits nécessaires."
  }
];

const difficultySettings = {
  easy: { pairs: 6, label: "Facile", multiplier: 1 },
  medium: { pairs: 8, label: "Moyen", multiplier: 1.25 },
  hard: { pairs: 10, label: "Difficile", multiplier: 1.55 }
};

const startForm = document.querySelector("#startForm");
const pseudoInput = document.querySelector("#pseudo");
const difficultyInput = document.querySelector("#difficulty");
const board = document.querySelector("#board");
const currentPlayer = document.querySelector("#currentPlayer");
const timerElement = document.querySelector("#timer");
const movesElement = document.querySelector("#moves");
const pairsFoundElement = document.querySelector("#pairsFound");
const pairsTotalElement = document.querySelector("#pairsTotal");
const gameMessage = document.querySelector("#gameMessage");
const restartBtn = document.querySelector("#restartBtn");
const scoreList = document.querySelector("#scoreList");
const rulesBtn = document.querySelector("#rulesBtn");
const rulesDialog = document.querySelector("#rulesDialog");
const closeRulesBtn = document.querySelector("#closeRulesBtn");
const victoryDialog = document.querySelector("#victoryDialog");
const victoryText = document.querySelector("#victoryText");
const closeVictoryBtn = document.querySelector("#closeVictoryBtn");
const resetScoresBtn = document.querySelector("#resetScoresBtn");

let game = {
  player: "",
  difficulty: "medium",
  cards: [],
  firstCard: null,
  secondCard: null,
  lock: false,
  moves: 0,
  pairsFound: 0,
  pairsTotal: 0,
  startTime: null,
  timerId: null,
  seconds: 0
};

function shuffle(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[randomIndex]] = [copy[randomIndex], copy[i]];
  }

  return copy;
}

function formatTime(seconds) {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const rest = String(seconds % 60).padStart(2, "0");
  return `${minutes}:${rest}`;
}

function startTimer() {
  stopTimer();
  game.startTime = Date.now();
  game.timerId = window.setInterval(() => {
    game.seconds = Math.floor((Date.now() - game.startTime) / 1000);
    timerElement.textContent = formatTime(game.seconds);
  }, 1000);
}

function stopTimer() {
  if (game.timerId) {
    window.clearInterval(game.timerId);
    game.timerId = null;
  }
}

function createCards(difficulty) {
  const setting = difficultySettings[difficulty];
  const selectedPairs = shuffle(cyberPairs).slice(0, setting.pairs);
  const cards = [];

  selectedPairs.forEach((pair, index) => {
    cards.push({
      id: `term-${index}`,
      pairId: index,
      type: "Notion",
      content: pair.term
    });

    cards.push({
      id: `definition-${index}`,
      pairId: index,
      type: "Définition",
      content: pair.definition
    });
  });

  return shuffle(cards);
}

function renderBoard() {
  board.innerHTML = "";

  game.cards.forEach((card) => {
    const button = document.createElement("button");
    button.className = "memory-card";
    button.type = "button";
    button.dataset.id = card.id;
    button.setAttribute("aria-label", "Carte masquée");

    button.innerHTML = `
      <span class="card-inner">
        <span class="card-face card-back"><span>?</span></span>
        <span class="card-face card-front">
          <span>
            <span class="type">${card.type}</span>
            <span class="content">${card.content}</span>
          </span>
        </span>
      </span>
    `;

    button.addEventListener("click", () => handleCardClick(button, card));
    board.appendChild(button);
  });
}

function updateStats() {
  currentPlayer.textContent = game.player || "-";
  movesElement.textContent = String(game.moves);
  pairsFoundElement.textContent = String(game.pairsFound);
  pairsTotalElement.textContent = String(game.pairsTotal);
}

function resetGameState(player, difficulty) {
  game = {
    player,
    difficulty,
    cards: createCards(difficulty),
    firstCard: null,
    secondCard: null,
    lock: false,
    moves: 0,
    pairsFound: 0,
    pairsTotal: difficultySettings[difficulty].pairs,
    startTime: null,
    timerId: null,
    seconds: 0
  };

  timerElement.textContent = "00:00";
  gameMessage.textContent = "Trouve les paires notion / définition.";
  updateStats();
  renderBoard();
  startTimer();
}

function handleCardClick(button, card) {
  if (game.lock || button.classList.contains("is-open") || button.classList.contains("is-found")) {
    return;
  }

  button.classList.add("is-open");
  button.setAttribute("aria-label", `${card.type} : ${card.content}`);

  if (!game.firstCard) {
    game.firstCard = { button, card };
    return;
  }

  game.secondCard = { button, card };
  game.moves += 1;
  updateStats();

  const samePair = game.firstCard.card.pairId === game.secondCard.card.pairId;
  const differentType = game.firstCard.card.type !== game.secondCard.card.type;

  if (samePair && differentType) {
    markPairAsFound();
  } else {
    hideWrongPair();
  }
}

function markPairAsFound() {
  game.firstCard.button.classList.add("is-found");
  game.secondCard.button.classList.add("is-found");
  game.pairsFound += 1;
  gameMessage.textContent = "Bonne paire trouvée.";
  game.firstCard = null;
  game.secondCard = null;
  updateStats();

  if (game.pairsFound === game.pairsTotal) {
    finishGame();
  }
}

function hideWrongPair() {
  game.lock = true;
  gameMessage.textContent = "Mauvaise paire, réessaie.";

  window.setTimeout(() => {
    game.firstCard.button.classList.remove("is-open");
    game.secondCard.button.classList.remove("is-open");
    game.firstCard.button.setAttribute("aria-label", "Carte masquée");
    game.secondCard.button.setAttribute("aria-label", "Carte masquée");

    game.firstCard = null;
    game.secondCard = null;
    game.lock = false;
  }, 850);
}

function calculateScore() {
  const setting = difficultySettings[game.difficulty];
  const base = game.pairsTotal * 100;
  const movePenalty = game.moves * 4;
  const timePenalty = game.seconds * 2;
  const rawScore = Math.round((base - movePenalty - timePenalty) * setting.multiplier);

  return Math.max(rawScore, 10);
}

function finishGame() {
  stopTimer();
  const score = calculateScore();
  saveScore({
    player: game.player,
    difficulty: difficultySettings[game.difficulty].label,
    score,
    moves: game.moves,
    time: game.seconds,
    date: new Date().toLocaleDateString("fr-FR")
  });

  renderScores();
  victoryText.textContent = `${game.player}, tu as obtenu ${score} points en ${formatTime(game.seconds)} avec ${game.moves} coups.`;
  victoryDialog.showModal();
  gameMessage.textContent = "Partie terminée. Score enregistré dans le classement local.";
}

function getScores() {
  try {
    return JSON.parse(localStorage.getItem("cybermemory_scores")) || [];
  } catch (error) {
    return [];
  }
}

function saveScore(score) {
  const scores = getScores();
  scores.push(score);
  scores.sort((a, b) => b.score - a.score);
  localStorage.setItem("cybermemory_scores", JSON.stringify(scores.slice(0, 10)));
}

function renderScores() {
  const scores = getScores();
  scoreList.innerHTML = "";

  if (scores.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "Aucun score enregistré pour le moment.";
    scoreList.appendChild(emptyItem);
    return;
  }

  scores.forEach((score) => {
    const item = document.createElement("li");
    item.textContent = `${score.player} - ${score.score} pts - ${score.difficulty} - ${formatTime(score.time)} - ${score.moves} coups`;
    scoreList.appendChild(item);
  });
}

startForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const player = pseudoInput.value.trim();
  const difficulty = difficultyInput.value;

  if (!player) {
    gameMessage.textContent = "Tu dois entrer un pseudo.";
    return;
  }

  resetGameState(player, difficulty);
});

restartBtn.addEventListener("click", () => {
  const player = game.player || pseudoInput.value.trim();
  const difficulty = game.difficulty || difficultyInput.value;

  if (!player) {
    gameMessage.textContent = "Entre d'abord un pseudo.";
    return;
  }

  resetGameState(player, difficulty);
});

rulesBtn.addEventListener("click", () => {
  rulesDialog.showModal();
});

closeRulesBtn.addEventListener("click", () => {
  rulesDialog.close();
});

closeVictoryBtn.addEventListener("click", () => {
  victoryDialog.close();
});

resetScoresBtn.addEventListener("click", () => {
  const confirmReset = window.confirm("Supprimer tous les scores locaux ?");
  if (!confirmReset) {
    return;
  }

  localStorage.removeItem("cybermemory_scores");
  renderScores();
});

renderScores();
