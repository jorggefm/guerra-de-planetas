"use strict";

const pairBank = [
  ["Mercurio", "Planeta terrestre mas cercano al Sol; casi no tiene atmosfera.", "terrestre", "#8b8176"],
  ["Venus", "Planeta terrestre con atmosfera muy densa y efecto invernadero extremo.", "terrestre", "#c98742"],
  ["Tierra", "Planeta terrestre con agua liquida superficial y vida conocida.", "terrestre", "#2477a8"],
  ["Marte", "Planeta terrestre rojizo con casquetes polares y antiguos cauces.", "terrestre", "#b94d35"],
  ["Jupiter", "Gigante gaseoso de mayor masa, con Gran Mancha Roja.", "gigante-gaseoso", "#d39a55"],
  ["Saturno", "Gigante gaseoso conocido por su sistema de anillos.", "gigante-gaseoso", "#d6b46d"],
  ["Urano", "Gigante de hielo con eje de rotacion muy inclinado.", "gigante-hielo", "#71b8bd"],
  ["Neptuno", "Gigante de hielo lejano con vientos muy rapidos.", "gigante-hielo", "#3668bd"],
  ["Pluton", "Planeta enano: es casi esferico, pero no limpio su vecindad orbital.", "enano", "#a78f7a"],
  ["Ceres", "Planeta enano ubicado en el cinturon de asteroides.", "enano", "#8d8b82"],
  ["Eris", "Planeta enano del sistema solar exterior, mas alla de Neptuno.", "enano", "#b9bec8"],
  ["Haumea", "Planeta enano alargado y de rotacion muy rapida.", "enano", "#c8d6df"],
  ["Makemake", "Planeta enano helado del cinturon de Kuiper.", "enano", "#b47f68"],
  ["Luna", "Satelite natural de la Tierra.", "satelite", "#b8bab8"],
  ["Titan", "Satelite de Saturno con atmosfera densa.", "satelite", "#d2a043"],
  ["Europa", "Satelite de Jupiter con superficie helada y posible oceano interno.", "satelite", "#d9d3bb"],
  ["Ganimedes", "Satelite de Jupiter y luna mas grande del sistema solar.", "satelite", "#988b74"],
  ["Calisto", "Satelite de Jupiter con superficie muy craterizada.", "satelite", "#7d766a"],
  ["Io", "Satelite de Jupiter con volcanismo muy activo.", "satelite", "#d7b74c"],
  ["Encelado", "Satelite de Saturno que expulsa chorros de hielo.", "satelite", "#d9edf2"],
  ["Triton", "Satelite de Neptuno con orbita retrograda.", "satelite", "#b6c6c9"],
  ["Fobos", "Pequeno satelite de Marte, irregular y cercano al planeta.", "satelite", "#736a5e"],
  ["Deimos", "Pequeno satelite de Marte, irregular y mas externo que Fobos.", "satelite", "#8f877b"],
  ["Halley", "Cometa periodico que desarrolla cola al acercarse al Sol.", "menor", "#95c7d8"],
  ["67P", "Cometa visitado por Rosetta, con forma irregular y materiales volatiles.", "menor", "#6c6258"],
  ["Bennu", "Asteroide cercano a la Tierra estudiado por OSIRIS-REx.", "menor", "#5c5149"],
  ["Vesta", "Asteroide grande del cinturon principal, rocoso y diferenciado.", "menor", "#8a8174"],
  ["Pallas", "Asteroide grande del cinturon principal.", "menor", "#77716b"],
  ["Higia", "Cuerpo grande del cinturon de asteroides.", "menor", "#777d75"],
  ["Sol", "Estrella central: su gravedad domina el sistema solar.", "estrella", "#f2b632"],
  ["Cinturon de asteroides", "Region entre Marte y Jupiter con muchos cuerpos rocosos.", "menor", "#7f785e"],
  ["Cinturon de Kuiper", "Region exterior con cuerpos helados y planetas enanos.", "enano", "#8eb4d8"],
  ["Nube de Oort", "Reserva lejana hipotetica de cometas.", "menor", "#a3bed4"],
  ["Planeta terrestre", "Cuerpo planetario rocoso como Mercurio, Venus, Tierra o Marte.", "terrestre", "#b76543"],
  ["Gigante gaseoso", "Planeta exterior dominado por hidrogeno y helio.", "gigante-gaseoso", "#d39a55"],
  ["Gigante de hielo", "Planeta exterior con agua, amoniaco y metano en su composicion.", "gigante-hielo", "#4e9eb5"],
  ["Planeta enano", "Orbita al Sol y es casi esferico, pero no despejo su vecindad.", "enano", "#8f7ac4"],
  ["Satelite natural", "Cuerpo que orbita un planeta o planeta enano.", "satelite", "#a7adb2"],
  ["Asteroide", "Cuerpo pequeno principalmente rocoso o metalico.", "menor", "#756b5b"],
  ["Cometa", "Cuerpo helado que puede formar coma y cola cerca del Sol.", "menor", "#8fc6d4"],
  ["Orbita", "Trayectoria de un cuerpo por la accion de la gravedad.", "concepto", "#4d7791"],
  ["Acrecion", "Union gradual de particulas para formar cuerpos mayores.", "concepto", "#b47b42"],
  ["Gravedad solar", "Fuerza dominante que mantiene a los planetas orbitando.", "concepto", "#e0a52e"],
  ["Vecindad orbital", "Zona que un planeta debe haber limpiado para ser planeta.", "concepto", "#6d7f92"],
  ["Atmosfera", "Capa de gases alrededor de un cuerpo celeste.", "concepto", "#4a9a8f"],
  ["Anillos", "Material que orbita alrededor de algunos planetas gigantes.", "concepto", "#c5aa6a"],
  ["Rotacion", "Giro de un cuerpo sobre su propio eje.", "concepto", "#5f7aa6"],
  ["Traslacion", "Movimiento de un cuerpo alrededor de otro.", "concepto", "#447c8d"],
  ["Sistema solar interior", "Zona de planetas rocosos antes del cinturon de asteroides.", "terrestre", "#b36d46"],
  ["Sistema solar exterior", "Zona de gigantes, hielos y cuerpos mas lejanos.", "gigante-hielo", "#466eb5"],
  ["Zona habitable", "Region donde podria existir agua liquida bajo ciertas condiciones.", "concepto", "#2f8f67"],
  ["Unidad astronomica", "Distancia media entre la Tierra y el Sol.", "concepto", "#536d89"],
  ["Meteoroide", "Fragmento pequeno de roca o metal en el espacio.", "menor", "#6e6258"],
  ["Meteorito", "Fragmento espacial que llega a la superficie de un planeta.", "menor", "#514940"],
  ["Meteoro", "Brillo visible cuando un fragmento entra en la atmosfera.", "menor", "#b27632"],
  ["Proto-Sol", "Etapa temprana del Sol durante la formacion del sistema solar.", "estrella", "#e6a73a"],
  ["Disco protoplanetario", "Disco de gas y polvo donde se formaron planetesimales.", "concepto", "#c99442"],
  ["Planetesimal", "Cuerpo pequeno que puede crecer por acrecion.", "menor", "#8b745f"],
  ["Linea de nieve", "Zona donde compuestos volatiles pudieron congelarse en el disco.", "concepto", "#6faeca"],
  ["Elipse", "Forma aproximada de muchas orbitas planetarias.", "concepto", "#5e7898"],
  ["Inclinacion orbital", "Angulo de una orbita respecto a un plano de referencia.", "concepto", "#607c8a"],
  ["Masa", "Cantidad de materia relacionada con la atraccion gravitatoria.", "concepto", "#7a6260"],
  ["Densidad", "Relacion entre masa y volumen; ayuda a inferir composicion.", "concepto", "#765f4b"],
  ["Albedo", "Fraccion de luz que una superficie refleja.", "concepto", "#bbc8ce"],
  ["Campo magnetico", "Region de influencia magnetica de algunos cuerpos.", "concepto", "#596e9c"],
  ["Crateres", "Marcas de impacto que revelan historia de superficies.", "concepto", "#8d8170"],
  ["Oceano interno", "Agua liquida bajo hielo en algunas lunas.", "satelite", "#7bb6ca"],
  ["Metano", "Compuesto que influye en el color de Urano y Neptuno.", "gigante-hielo", "#58a8b5"],
  ["Hidrogeno y helio", "Gases dominantes en Jupiter y Saturno.", "gigante-gaseoso", "#cfa15f"],
  ["Roca y metal", "Composicion comun de planetas terrestres y asteroides.", "terrestre", "#8b6751"],
  ["Hielo y polvo", "Composicion frecuente de cometas.", "menor", "#a7d4df"],
  ["Gran Mancha Roja", "Tormenta gigante observada en Jupiter.", "gigante-gaseoso", "#be6244"],
  ["Monte Olimpo", "Volcan enorme ubicado en Marte.", "terrestre", "#a94d37"],
  ["Atmosfera de Venus", "Capa densa de CO2 que atrapa mucho calor.", "terrestre", "#c0773b"],
  ["Mercurio extremo", "Mundo con grandes contrastes de temperatura.", "terrestre", "#8a8176"]
].map(([name, clue, family, color], index) => ({
  id: `pair-${index}`,
  name,
  clue,
  family,
  color
}));

const board = document.querySelector("#gameBoard");
const template = document.querySelector("#cardTemplate");
const matchesCount = document.querySelector("#matchesCount");
const totalPairs = document.querySelector("#totalPairs");
const attemptsCount = document.querySelector("#attemptsCount");
const streakCount = document.querySelector("#streakCount");
const timerText = document.querySelector("#timerText");
const statusText = document.querySelector("#statusText");
const roundTitle = document.querySelector("#roundTitle");
const roundHint = document.querySelector("#roundHint");
const newGameButton = document.querySelector("#newGameButton");
const peekButton = document.querySelector("#peekButton");
const playerName = document.querySelector("#playerName");
const clearScoresButton = document.querySelector("#clearScoresButton");
const leaderboardList = document.querySelector("#leaderboardList");
const sizeButtons = [...document.querySelectorAll("[data-size]")];

const state = {
  size: 10,
  deck: [],
  firstCard: null,
  secondCard: null,
  locked: false,
  matches: 0,
  attempts: 0,
  streak: 0,
  startedAt: null,
  timerId: null,
  completed: false
};

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function formatTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function buildDeck(size) {
  const pairCount = (size * size) / 2;
  return shuffle(pairBank)
    .slice(0, pairCount)
    .flatMap((pair) => [
      {
        id: `${pair.id}-body`,
        pairId: pair.id,
        kind: "Cuerpo",
        title: pair.name,
        text: categoryLabel(pair.family),
        family: pair.family,
        color: pair.color
      },
      {
        id: `${pair.id}-clue`,
        pairId: pair.id,
        kind: "Pista",
        title: pair.clue,
        text: `Pareja: ${pair.name}`,
        family: pair.family,
        color: pair.color
      }
    ]);
}

function categoryLabel(family) {
  const labels = {
    estrella: "estrella",
    terrestre: "planeta rocoso",
    "gigante-gaseoso": "gigante gaseoso",
    "gigante-hielo": "gigante de hielo",
    enano: "planeta enano",
    satelite: "satelite",
    menor: "cuerpo menor",
    concepto: "concepto clave"
  };
  return labels[family] || "sistema solar";
}

function startTimer() {
  if (state.timerId) return;
  state.startedAt = Date.now();
  state.timerId = window.setInterval(() => {
    timerText.textContent = formatTime(Math.floor((Date.now() - state.startedAt) / 1000));
  }, 500);
}

function stopTimer() {
  window.clearInterval(state.timerId);
  state.timerId = null;
}

function resetState(size = state.size) {
  stopTimer();
  state.size = size;
  state.deck = shuffle(buildDeck(size));
  state.firstCard = null;
  state.secondCard = null;
  state.locked = false;
  state.matches = 0;
  state.attempts = 0;
  state.streak = 0;
  state.startedAt = null;
  state.completed = false;

  matchesCount.textContent = "0";
  totalPairs.textContent = String((size * size) / 2);
  attemptsCount.textContent = "0";
  streakCount.textContent = "0";
  timerText.textContent = "00:00";
  statusText.textContent = "Listo";
  roundTitle.textContent = `Modo ${size}x${size}`;
  roundHint.textContent =
    size === 12
      ? "Reto largo: conviene memorizar zonas del tablero."
      : "Toca dos cartas. Si son pareja, las ganas.";

  sizeButtons.forEach((button) => {
    button.classList.toggle("is-active", Number(button.dataset.size) === size);
  });

  renderBoard();
}

function renderBoard() {
  board.className = `game-board size-${state.size}`;
  board.innerHTML = "";

  const fragment = document.createDocumentFragment();
  state.deck.forEach((card, index) => {
    const node = template.content.firstElementChild.cloneNode(true);
    node.dataset.cardId = card.id;
    node.dataset.pairId = card.pairId;
    node.dataset.family = card.family;
    node.style.setProperty("--chip", card.color);
    node.setAttribute("aria-label", `Carta ${index + 1}, oculta`);
    node.querySelector(".card-kind").textContent = card.kind;
    node.querySelector(".card-title").textContent = card.title;
    node.querySelector(".card-text").textContent = card.text;
    node.addEventListener("click", () => selectCard(node));
    fragment.appendChild(node);
  });

  board.appendChild(fragment);
}

function selectCard(cardNode) {
  if (state.locked || state.completed) return;
  if (cardNode.classList.contains("is-flipped") || cardNode.classList.contains("is-matched")) return;

  startTimer();
  cardNode.classList.add("is-flipped");
  cardNode.setAttribute("aria-label", `Carta revelada: ${cardNode.querySelector(".card-title").textContent}`);

  if (!state.firstCard) {
    state.firstCard = cardNode;
    statusText.textContent = "Busca pareja";
    return;
  }

  state.secondCard = cardNode;
  state.locked = true;
  state.attempts += 1;
  attemptsCount.textContent = String(state.attempts);
  evaluatePair();
}

function evaluatePair() {
  const isMatch = state.firstCard.dataset.pairId === state.secondCard.dataset.pairId;

  if (isMatch) {
    state.firstCard.classList.add("is-matched");
    state.secondCard.classList.add("is-matched");
    state.matches += 1;
    state.streak += 1;
    matchesCount.textContent = String(state.matches);
    streakCount.textContent = String(state.streak);
    statusText.textContent = "Pareja ganada";
    clearSelection();
    checkCompletion();
    return;
  }

  state.firstCard.classList.add("is-wrong");
  state.secondCard.classList.add("is-wrong");
  state.streak = 0;
  streakCount.textContent = "0";
  statusText.textContent = "No coincide";

  window.setTimeout(() => {
    state.firstCard.classList.remove("is-flipped", "is-wrong");
    state.secondCard.classList.remove("is-flipped", "is-wrong");
    clearSelection();
  }, 760);
}

function clearSelection() {
  state.firstCard = null;
  state.secondCard = null;
  state.locked = false;
}

function checkCompletion() {
  const total = (state.size * state.size) / 2;
  if (state.matches !== total) return;

  state.completed = true;
  stopTimer();
  const seconds = Math.floor((Date.now() - state.startedAt) / 1000);
  statusText.textContent = "Juego completo";
  saveScore(seconds);
  renderLeaderboard();
}

function saveScore(seconds) {
  const score = {
    name: playerName.value.trim() || "Jugador",
    size: state.size,
    attempts: state.attempts,
    seconds,
    date: new Date().toISOString()
  };
  const scores = getScores();
  scores.push(score);
  scores.sort((a, b) => a.size - b.size || a.attempts - b.attempts || a.seconds - b.seconds);
  window.localStorage.setItem("planet-war-scores", JSON.stringify(scores.slice(0, 12)));
}

function getScores() {
  try {
    return JSON.parse(window.localStorage.getItem("planet-war-scores")) || [];
  } catch {
    return [];
  }
}

function renderLeaderboard() {
  const scores = getScores();
  leaderboardList.innerHTML = "";

  if (!scores.length) {
    const item = document.createElement("li");
    item.textContent = "Sin partidas guardadas";
    leaderboardList.appendChild(item);
    return;
  }

  scores.slice(0, 5).forEach((score) => {
    const item = document.createElement("li");
    const label = document.createElement("span");
    const value = document.createElement("strong");
    label.textContent = `${score.name} (${score.size}x${score.size})`;
    value.textContent = `${score.attempts} int. ${formatTime(score.seconds)}`;
    item.append(label, value);
    leaderboardList.appendChild(item);
  });
}

function peekCards() {
  if (state.locked || state.completed) return;
  startTimer();
  const hiddenCards = [...board.querySelectorAll(".memory-card:not(.is-matched)")];
  hiddenCards.forEach((card) => card.classList.add("is-peeking"));
  statusText.textContent = "Memoriza";
  peekButton.disabled = true;

  window.setTimeout(() => {
    hiddenCards.forEach((card) => card.classList.remove("is-peeking"));
    statusText.textContent = "Sigue";
    peekButton.disabled = false;
  }, 3000);
}

sizeButtons.forEach((button) => {
  button.addEventListener("click", () => resetState(Number(button.dataset.size)));
});

newGameButton.addEventListener("click", () => resetState());
peekButton.addEventListener("click", peekCards);
clearScoresButton.addEventListener("click", () => {
  window.localStorage.removeItem("planet-war-scores");
  renderLeaderboard();
});

const requestedSize = Number(new URLSearchParams(window.location.search).get("size"));
resetState([8, 10, 12].includes(requestedSize) ? requestedSize : 10);
renderLeaderboard();
