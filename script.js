/* ===== CHRISTMAS QUIZ WORLD – MAIN LOGIC ===== */

const AVATARS = ["🎅", "🎄", "❄️", "🎁", "🦌", "⭐", "🔔", "🧣"];

const DIFF_TIMES = { easy: 15, medium: 20, hard: 25, extreme: 30 };
const DIFF_BONUS = { easy: 1, medium: 1.2, hard: 1.5, extreme: 2 };

// State
let state = {
  mode: "individual",
  difficulty: "easy",
  category: "filmes",
  players: [{ name: "", avatar: "🎅", score: 0, correct: 0, wrong: 0 }],
  currentPlayerIndex: 0,
  questions: [],
  currentQ: 0,
  score: 0,
  correct: 0,
  wrong: 0,
  streak: 0,
  lives: 3,
  timer: null,
  timeLeft: 15,
  totalTimeLimit: 120, // for time mode
  timeModeRemaining: 120,
  answered: false,
  musicOn: false
};

// DOM refs
const $ = id => document.getElementById(id);
const screens = {
  home: $("screen-home"),
  howto: $("screen-howto"),
  setup: $("screen-setup"),
  game: $("screen-game"),
  results: $("screen-results"),
  ranking: $("screen-ranking")
};

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}

/* ========== SNOW ANIMATION ========== */
(function initSnow() {
  const canvas = $("snow-canvas");
  const ctx = canvas.getContext("2d");
  let flakes = [];
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < 80; i++) {
    flakes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3 + 1,
      d: Math.random() * 1 + 0.5,
      drift: Math.random() * 2 - 1
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.beginPath();
    flakes.forEach(f => {
      ctx.moveTo(f.x, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    });
    ctx.fill();
    update();
    requestAnimationFrame(draw);
  }
  function update() {
    flakes.forEach(f => {
      f.y += f.d;
      f.x += f.drift * 0.3;
      if (f.y > canvas.height) {
        f.y = -5;
        f.x = Math.random() * canvas.width;
      }
    });
  }
  draw();
})();

/* ========== MÚSICA NATALÍCIA: MELODIA DE JINGLE BELLS ========== */
let audioCtx = null;
let musicInterval = null;
let musicTimeouts = [];

function toggleMusic() {
  state.musicOn = !state.musicOn;
  $("music-toggle").textContent = state.musicOn ? "🔊" : "🔇";
  if (state.musicOn) {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    playChristmasMelody();
  } else {
    stopChristmasMelody();
  }
}

function stopChristmasMelody() {
  musicTimeouts.forEach(id => clearTimeout(id));
  musicTimeouts = [];
  if (musicInterval) clearInterval(musicInterval);
  musicInterval = null;
}

function playChristmasMelody() {
  stopChristmasMelody();
  // Jingle Bells: melodia tradicional em Mi maior.
  const E5=659.25, G5=783.99, C5=523.25, D5=587.33, F5=698.46;
  const beat = 310;
  const melody = [
    [E5,1],[E5,1],[E5,2],[E5,1],[E5,1],[E5,2],
    [E5,1],[G5,1],[C5,1],[D5,1],[E5,4],
    [F5,1],[F5,1],[F5,1],[F5,1],[F5,1],[E5,1],[E5,1],[E5,1],
    [E5,1],[D5,1],[D5,1],[E5,1],[D5,2],[G5,2]
  ];
  const total = melody.reduce((sum, n) => sum + n[1], 0) * beat + 650;

  function playNote(freq, duration) {
    if (!state.musicOn || !audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const shimmer = audioCtx.createOscillator();
    const shimmerGain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    shimmer.type = "sine";
    shimmer.frequency.setValueAtTime(freq * 2, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.025);
    gain.gain.setTargetAtTime(0.0001, now + Math.max(0.08, duration / 1000 * 0.68), 0.08);
    shimmerGain.gain.setValueAtTime(0.0001, now);
    shimmerGain.gain.exponentialRampToValueAtTime(0.025, now + 0.03);
    shimmerGain.gain.setTargetAtTime(0.0001, now + duration / 1000 * 0.55, 0.06);
    osc.connect(gain); gain.connect(audioCtx.destination);
    shimmer.connect(shimmerGain); shimmerGain.connect(audioCtx.destination);
    osc.start(now); shimmer.start(now);
    osc.stop(now + duration / 1000);
    shimmer.stop(now + duration / 1000);
  }

  function playPhrase() {
    if (!state.musicOn) return;
    let offset = 0;
    melody.forEach(([freq, beats]) => {
      const duration = beats * beat;
      const id = setTimeout(() => playNote(freq, duration), offset);
      musicTimeouts.push(id);
      offset += duration;
    });
  }

  playPhrase();
  musicInterval = setInterval(playPhrase, total);
}

$("music-toggle").addEventListener("click", toggleMusic);

/* ========== NAVIGATION ========== */
$("btn-start").addEventListener("click", () => {
  initSetup();
  showScreen("setup");
});
$("btn-howto").addEventListener("click", () => showScreen("howto"));
$("btn-howto-back").addEventListener("click", () => showScreen("home"));
$("btn-ranking").addEventListener("click", () => {
  renderRanking();
  showScreen("ranking");
});
$("btn-ranking-back").addEventListener("click", () => showScreen("home"));
$("btn-setup-back").addEventListener("click", () => showScreen("home"));

$("btn-play-again").addEventListener("click", () => {
  startGame();
});
$("btn-new-category").addEventListener("click", () => {
  showScreen("setup");
});
$("btn-view-ranking").addEventListener("click", () => {
  renderRanking();
  showScreen("ranking");
});
$("btn-home").addEventListener("click", () => showScreen("home"));

/* ========== SETUP ========== */
function initSetup() {
  // Modes
  document.querySelectorAll(".mode-card").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".mode-card").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      state.mode = btn.dataset.mode;
      updatePlayersUI();
    };
  });

  // Difficulty
  document.querySelectorAll(".diff-btn").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".diff-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      state.difficulty = btn.dataset.diff;
    };
  });

  // Categories
  const catGrid = $("cat-grid");
  catGrid.innerHTML = "";
  const cats = [
    { key: "filmes", label: "🎬 Filmes e Séries" },
    { key: "musicas", label: "🎵 Músicas" },
    { key: "tradicoes", label: "🎄 Tradições" },
    { key: "mundo", label: "🌍 Natal pelo Mundo" },
    { key: "painatal", label: "🎅 Pai Natal" },
    { key: "gastronomia", label: "🍪 Gastronomia" },
    { key: "gerais", label: "🧠 Gerais" },
    { key: "cultura", label: "🎁 Cultura Pop" },
    { key: "all", label: "🎲 Todas (Mistura)" }
  ];
  cats.forEach((c, i) => {
    const btn = document.createElement("button");
    btn.className = "cat-btn" + (i === 0 ? " selected" : "");
    btn.dataset.cat = c.key;
    btn.textContent = c.label;
    btn.onclick = () => {
      document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      state.category = c.key;
    };
    catGrid.appendChild(btn);
  });

  state.players = [{ name: "", avatar: "🎅", score: 0, correct: 0, wrong: 0 }];
  updatePlayersUI();
}

function updatePlayersUI() {
  const list = $("players-list");
  const addBtn = $("btn-add-player");
  list.innerHTML = "";

  const maxPlayers = state.mode === "multi" ? 4 : 1;
  addBtn.style.display = state.mode === "multi" && state.players.length < 4 ? "inline-block" : "none";

  state.players.forEach((p, idx) => {
    const row = document.createElement("div");
    row.className = "player-row";
    row.innerHTML = `
      <input type="text" placeholder="Nome / Nickname" value="${p.name}" maxlength="16" data-idx="${idx}">
      <div class="avatar-select" data-idx="${idx}">
        ${AVATARS.map(a => `<button type="button" class="avatar-btn ${p.avatar === a ? "selected" : ""}" data-avatar="${a}">${a}</button>`).join("")}
      </div>
    `;
    list.appendChild(row);
  });

  // Bind inputs
  list.querySelectorAll("input").forEach(inp => {
    inp.oninput = e => {
      state.players[+e.target.dataset.idx].name = e.target.value.trim();
    };
  });
  list.querySelectorAll(".avatar-btn").forEach(btn => {
    btn.onclick = () => {
      const idx = +btn.parentElement.dataset.idx;
      state.players[idx].avatar = btn.dataset.avatar;
      updatePlayersUI();
    };
  });
}

$("btn-add-player").addEventListener("click", () => {
  if (state.players.length < 4) {
    state.players.push({ name: "", avatar: AVATARS[state.players.length % AVATARS.length], score: 0, correct: 0, wrong: 0 });
    updatePlayersUI();
  }
});

$("btn-start-game").addEventListener("click", () => {
  // Validate names
  for (let p of state.players) {
    if (!p.name) {
      alert("Todos os jogadores precisam de um nome ou nickname!");
      return;
    }
  }
  startGame();
});

/* ========== GAME LOGIC ========== */
function startGame() {
  // Reset stats
  state.currentQ = 0;
  state.score = 0;
  state.correct = 0;
  state.wrong = 0;
  state.streak = 0;
  state.lives = 3;
  state.currentPlayerIndex = 0;
  state.answered = false;
  state.timeModeRemaining = 120;

  state.players.forEach(p => {
    p.score = 0;
    p.correct = 0;
    p.wrong = 0;
  });

  // Load questions
  const count = state.mode === "time" ? 20 : 10;
  state.questions = getQuestionsForGame(state.category, state.difficulty, count);

  if (state.questions.length === 0) {
    alert("Não foi possível carregar perguntas. Tenta outra categoria.");
    return;
  }

  showScreen("game");
  if (state.mode === "multi") {
    showTurnOverlay();
  } else {
    loadQuestion();
  }
}

function showTurnOverlay() {
  const p = state.players[state.currentPlayerIndex];
  $("turn-name").textContent = `É a vez de ${p.avatar} ${p.name}`;
  $("turn-overlay").style.display = "flex";
}

$("btn-turn-ready").addEventListener("click", () => {
  $("turn-overlay").style.display = "none";
  loadQuestion();
});

function loadQuestion() {
  if (state.currentQ >= state.questions.length) {
    endGame();
    return;
  }

  // Time mode check
  if (state.mode === "time" && state.timeModeRemaining <= 0) {
    endGame();
    return;
  }

  state.answered = false;
  const q = state.questions[state.currentQ];
  const player = state.players[state.currentPlayerIndex];

  $("game-player-name").textContent = `${player.avatar} ${player.name}`;
  $("game-score").textContent = state.mode === "multi" ? player.score : state.score;
  $("q-category").textContent = q.categoryName || QUESTIONS[state.category]?.name || "Desafio";
  $("q-text").textContent = q.q;

  // Lives
  if (state.mode === "survival") {
    $("game-lives").textContent = "❤️".repeat(state.lives) + "🖤".repeat(3 - state.lives);
  } else {
    $("game-lives").textContent = "";
  }

  // Progress
  const total = state.questions.length;
  $("progress-text").textContent = `${state.currentQ + 1} / ${total}`;
  $("progress-fill").style.width = `${((state.currentQ) / total) * 100}%`;

  // Options
  const container = $("options-container");
  container.innerHTML = "";
  $("feedback").style.display = "none";

  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + i)}</span><span>${opt}</span>`;
    btn.onclick = () => selectAnswer(i);
    container.appendChild(btn);
  });

  // Timer
  startTimer();
}

function startTimer() {
  clearInterval(state.timer);
  const maxTime = state.mode === "time" ? Math.min(DIFF_TIMES[state.difficulty], state.timeModeRemaining) : DIFF_TIMES[state.difficulty];
  state.timeLeft = maxTime;
  $("timer-display").textContent = state.timeLeft;
  $("timer-fill").style.width = "100%";

  state.timer = setInterval(() => {
    state.timeLeft--;
    if (state.mode === "time") state.timeModeRemaining--;

    $("timer-display").textContent = Math.max(0, state.timeLeft);
    const pct = (state.timeLeft / maxTime) * 100;
    $("timer-fill").style.width = `${Math.max(0, pct)}%`;

    if (state.timeLeft <= 0) {
      clearInterval(state.timer);
      if (!state.answered) {
        selectAnswer(-1); // timeout = wrong
      }
    }
  }, 1000);
}

function selectAnswer(index) {
  if (state.answered) return;
  state.answered = true;
  clearInterval(state.timer);

  const q = state.questions[state.currentQ];
  const buttons = document.querySelectorAll(".option-btn");
  const player = state.players[state.currentPlayerIndex];

  buttons.forEach(b => b.disabled = true);

  const isCorrect = index === q.correct;

  if (isCorrect) {
    // Score calculation
    let points = 100;
    const speedBonus = Math.floor((state.timeLeft / DIFF_TIMES[state.difficulty]) * 50);
    points += speedBonus;
    points = Math.floor(points * DIFF_BONUS[state.difficulty]);

    state.streak++;
    if (state.streak >= 3) {
      points = Math.floor(points * (1 + (state.streak - 2) * 0.15));
      $("streak-indicator").style.display = "block";
      $("streak-count").textContent = state.streak;
    }

    // Special bonus questions (last 2 or random)
    if (state.currentQ === state.questions.length - 1 || Math.random() < 0.15) {
      points = Math.min(points + 100, 300);
    }

    state.score += points;
    state.correct++;
    player.score += points;
    player.correct++;

    buttons[index].classList.add("correct");
    $("feedback-icon").textContent = "✅";
    $("feedback-text").textContent = `Correto! +${points} pontos`;
    $("feedback-text").style.color = "var(--success)";
  } else {
    state.streak = 0;
    $("streak-indicator").style.display = "none";
    state.wrong++;
    player.wrong++;

    if (index >= 0) buttons[index].classList.add("wrong");
    buttons[q.correct].classList.add("reveal-correct");

    $("feedback-icon").textContent = "❌";
    $("feedback-text").textContent = index === -1 ? "Tempo esgotado!" : "Errado!";
    $("feedback-text").style.color = "var(--error)";

    if (state.mode === "survival") {
      state.lives--;
      if (state.lives <= 0) {
        $("feedback-explain").textContent = q.explain;
        $("feedback").style.display = "block";
        setTimeout(endGame, 2200);
        return;
      }
    }
  }

  $("feedback-explain").textContent = q.explain;
  $("feedback").style.display = "block";
  $("game-score").textContent = state.mode === "multi" ? player.score : state.score;

  // Next
  setTimeout(() => {
    state.currentQ++;
    if (state.mode === "multi") {
      // Next player
      state.currentPlayerIndex = (state.currentPlayerIndex + 1) % state.players.length;
      if (state.currentQ >= state.questions.length) {
        endGame();
      } else {
        showTurnOverlay();
      }
    } else {
      loadQuestion();
    }
  }, 2600);
}

function endGame() {
  clearInterval(state.timer);
  $("streak-indicator").style.display = "none";

  // Calculate final for current / best player
  let finalScore, finalCorrect, finalWrong, finalName, finalAvatar;
  if (state.mode === "multi") {
    // Find winner
    let best = state.players[0];
    state.players.forEach(p => {
      if (p.score > best.score) best = p;
    });
    finalScore = best.score;
    finalCorrect = best.correct;
    finalWrong = best.wrong;
    finalName = best.name;
    finalAvatar = best.avatar;
  } else {
    finalScore = state.score;
    finalCorrect = state.correct;
    finalWrong = state.wrong;
    finalName = state.players[0].name;
    finalAvatar = state.players[0].avatar;
  }

  const totalAnswered = finalCorrect + finalWrong;
  const percent = totalAnswered > 0 ? Math.round((finalCorrect / totalAnswered) * 100) : 0;

  // Message
  let title, medal, msg;
  if (percent >= 90) {
    title = "Lenda do Natal! 🏆";
    medal = "🏆";
    msg = "Desempenho lendário. O Pai Natal está orgulhoso!";
  } else if (percent >= 75) {
    title = "Mestre Natalício!";
    medal = "⭐";
    msg = "Excelente conhecimento natalício!";
  } else if (percent >= 50) {
    title = "Espírito de Natal!";
    medal = "🎄";
    msg = "Bom trabalho! Continua a espalhar magia.";
  } else {
    title = "Precisas de mais magia natalícia!";
    medal = "❄️";
    msg = "Não desanimes – a próxima ronda vai ser melhor!";
  }

  $("results-medal").textContent = medal;
  $("results-title").textContent = title;
  $("results-message").textContent = msg;
  $("res-score").textContent = finalScore;
  $("res-percent").textContent = percent + "%";
  $("res-correct").textContent = finalCorrect;
  $("res-wrong").textContent = finalWrong;

  // Save to ranking
  saveScore(finalName, finalAvatar, finalScore, finalCorrect, percent);

  const rank = getPlayerRank(finalName, finalScore);
  $("results-rank-info").textContent = rank
    ? `Posição no ranking: #${rank}`
    : "Entra no Top 10 para aparecer no ranking!";

  showScreen("results");
}

/* ========== RANKING (LocalStorage) ========== */
function getRanking() {
  try {
    return JSON.parse(localStorage.getItem("cqw_ranking") || "[]");
  } catch {
    return [];
  }
}

function saveScore(name, avatar, score, correct, percent) {
  const ranking = getRanking();
  ranking.push({
    name,
    avatar,
    score,
    correct,
    percent,
    date: new Date().toISOString()
  });
  ranking.sort((a, b) => b.score - a.score);
  const top = ranking.slice(0, 10);
  localStorage.setItem("cqw_ranking", JSON.stringify(top));
}

function getPlayerRank(name, score) {
  const ranking = getRanking();
  const idx = ranking.findIndex(r => r.name === name && r.score === score);
  return idx >= 0 ? idx + 1 : null;
}

function renderRanking() {
  const list = $("ranking-list");
  const ranking = getRanking();
  list.innerHTML = "";

  if (ranking.length === 0) {
    list.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:2rem 0">Ainda não há classificações. Sê o primeiro!</p>`;
    return;
  }

  ranking.forEach((r, i) => {
    const row = document.createElement("div");
    row.className = "rank-row" + (i === 0 ? " top1" : i === 1 ? " top2" : i === 2 ? " top3" : "");
    const medal = i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}`;
    row.innerHTML = `
      <span class="rank-pos">${medal}</span>
      <span class="rank-avatar">${r.avatar}</span>
      <div class="rank-info">
        <div class="rank-name">${r.name}</div>
        <div class="rank-meta">${r.correct} certas · ${r.percent}%</div>
      </div>
      <span class="rank-score">${r.score}</span>
    `;
    list.appendChild(row);
  });
}

/* Init */
document.addEventListener("DOMContentLoaded", () => {
  // Pre-select first mode etc already in HTML
});
