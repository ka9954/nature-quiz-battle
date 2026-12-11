const MAX_HP = 100;
const BASE_DAMAGE = 20;
const STORAGE_KEY = "nature_quiz_battle_leaderboard_v1";

let currentMode = "side-by-side";
let isGameOver = false;

const state = {
  p1: { name: "藍隊第1組", hp: MAX_HP, combo: 0, maxCombo: 0, locked: false, currentQ: null },
  p2: { name: "紅隊第2組", hp: MAX_HP, combo: 0, maxCombo: 0, locked: false, currentQ: null }
};

function startGame(mode) {
  currentMode = mode;
  isGameOver = false;

  const p1Input = document.getElementById("p1-name").value.trim();
  const p2Input = document.getElementById("p2-name").value.trim();

  state.p1 = {
    name: p1Input || "藍隊第1組",
    hp: MAX_HP,
    combo: 0,
    maxCombo: 0,
    locked: false,
    currentQ: null
  };

  state.p2 = {
    name: p2Input || "紅隊第2組",
    hp: MAX_HP,
    combo: 0,
    maxCombo: 0,
    locked: false,
    currentQ: null
  };

  document.getElementById("hud-p1-name").textContent = state.p1.name;
  document.getElementById("hud-p2-name").textContent = state.p2.name;

  const battleScreen = document.getElementById("screen-battle");
  battleScreen.className = `screen active ${mode}`;
  document.getElementById("screen-lobby").classList.remove("active");
  document.getElementById("modal-overlay").classList.add("hidden");

  updateHud("p1");
  updateHud("p2");
  loadNextQuestion("p1");
  loadNextQuestion("p2");
}

function getRandomQuestion() {
  const index = Math.floor(Math.random() * NATURE_QUESTIONS.length);
  return NATURE_QUESTIONS[index];
}

function loadNextQuestion(playerKey) {
  if (isGameOver) return;
  const q = getRandomQuestion();
  state[playerKey].currentQ = q;

  document.getElementById(`${playerKey}-unit`).textContent = `單元：${q.unit}`;
  document.getElementById(`${playerKey}-question`).textContent = q.question;

  const optionsGrid = document.getElementById(`${playerKey}-options`);
  optionsGrid.innerHTML = "";

  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = optText;
    btn.onclick = () => handleAnswer(playerKey, idx);
    optionsGrid.appendChild(btn);
  });
}

function handleAnswer(playerKey, selectedIdx) {
  if (isGameOver || state[playerKey].locked) return;

  const opponentKey = playerKey === "p1" ? "p2" : "p1";
  const player = state[playerKey];
  const opponent = state[opponentKey];
  const isCorrect = selectedIdx === player.currentQ.answer;

  if (isCorrect) {
    player.combo += 1;
    if (player.combo > player.maxCombo) {
      player.maxCombo = player.combo;
    }

    // 連擊加成：第2題起每連擊多扣 5 點血
    const bonus = Math.min((player.combo - 1) * 5, 15);
    const damage = BASE_DAMAGE + bonus;
    opponent.hp = Math.max(0, opponent.hp - damage);

    showFeedback(playerKey, `⚡ 答對！攻擊 -${damage}`, "#22c55e", 550);
    triggerShake(opponentKey);
    updateHud(playerKey);
    updateHud(opponentKey);

    if (opponent.hp <= 0) {
      endGame(playerKey);
    } else {
      setTimeout(() => loadNextQuestion(playerKey), 550);
    }
  } else {
    player.combo = 0;
    updateHud(playerKey);
    lockPlayer(playerKey, 1200);
  }
}

function lockPlayer(playerKey, durationMs) {
  state[playerKey].locked = true;
  const buttons = document.querySelectorAll(`#${playerKey}-options .option-btn`);
  buttons.forEach(btn => (btn.disabled = true));

  showFeedback(playerKey, "❌ 答錯冷卻中...", "#ef4444", durationMs);

  setTimeout(() => {
    if (isGameOver) return;
    state[playerKey].locked = false;
    buttons.forEach(btn => (btn.disabled = false));
    loadNextQuestion(playerKey);
  }, durationMs);
}

function showFeedback(playerKey, text, color, durationMs) {
  const overlay = document.getElementById(`${playerKey}-feedback`);
  overlay.textContent = text;
  overlay.style.color = color;
  overlay.classList.remove("hidden");

  setTimeout(() => {
    overlay.classList.add("hidden");
  }, durationMs);
}

function triggerShake(playerKey) {
  const zone = document.getElementById(`zone-${playerKey}`);
  zone.classList.remove("shake");
  void zone.offsetWidth;
  zone.classList.add("shake");
}

function updateHud(playerKey) {
  const player = state[playerKey];
  const percent = (player.hp / MAX_HP) * 100;
  document.getElementById(`${playerKey}-hp-fill`).style.width = `${percent}%`;
  document.getElementById(`${playerKey}-hp-text`).textContent = `${player.hp} / ${MAX_HP}`;

  const comboBadge = document.getElementById(`${playerKey}-combo`);
  if (player.combo >= 2) {
    comboBadge.textContent = `🔥 連擊 x${player.combo}`;
    comboBadge.classList.remove("hidden");
  } else {
    comboBadge.classList.add("hidden");
  }
}

function endGame(winnerKey) {
  isGameOver = true;
  const winner = state[winnerKey];
  const score = winner.hp + winner.maxCombo * 10;

  saveScore(winner.name, score, winner.hp);

  document.getElementById("result-section").classList.remove("hidden");
  document.getElementById("winner-title").textContent = `🎉 ${winner.name} 獲勝！`;
  document.getElementById("winner-stats").textContent =
    `剩餘血量 ${winner.hp} ｜ 最高連擊 ${winner.maxCombo} 題 ｜ 總積分 ${score}`;

  renderLeaderboard();
  document.getElementById("modal-overlay").classList.remove("hidden");
}

function saveScore(name, score, hpLeft) {
  const records = getLeaderboard();
  records.push({
    name,
    score,
    hpLeft,
    date: new Date().toLocaleDateString("zh-TW", { month: "numeric", day: "numeric" })
  });
  records.sort((a, b) => b.score - a.score);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records.slice(0, 8)));
}

function getLeaderboard() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function renderLeaderboard() {
  const listEl = document.getElementById("leaderboard-list");
  const records = getLeaderboard();

  if (records.length === 0) {
    listEl.innerHTML = `<li style="justify-content:center; color:#94a3b8;">目前還沒有對戰紀錄，快來搶下第一名！</li>`;
    return;
  }

  listEl.innerHTML = records
    .map(
      (item, idx) => `
      <li>
        <span><strong>#${idx + 1}</strong> ${escapeHtml(item.name)} <small style="color:#94a3b8;">(${item.date})</small></span>
        <span style="color:#fde047; font-weight:bold;">${item.score} 分 (剩${item.hpLeft}血)</span>
      </li>`
    )
    .join("");
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, m => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

function openLeaderboard() {
  document.getElementById("result-section").classList.add("hidden");
  renderLeaderboard();
  document.getElementById("modal-overlay").classList.remove("hidden");
}

function clearLeaderboard() {
  if (confirm("確定要清空這台裝置上的所有排行榜紀錄嗎？")) {
    localStorage.removeItem(STORAGE_KEY);
    renderLeaderboard();
  }
}

function restartSameMode() {
  startGame(currentMode);
}

function backToLobby() {
  isGameOver = true;
  document.getElementById("modal-overlay").classList.add("hidden");
  document.getElementById("screen-battle").classList.remove("active");
  document.getElementById("screen-lobby").classList.add("active");
}

function confirmExit() {
  if (confirm("對戰還在進行中，確定要結束並返回大廳嗎？")) {
    backToLobby();
  }
}