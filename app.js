// ================= 元素小精靈 SVG 圖庫 =================
const SPRITES = {
  blue: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <defs>
        <radialGradient id="waterGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#bae6fd"/>
          <stop offset="55%" stop-color="#0284c7"/>
          <stop offset="100%" stop-color="#1e3a8a"/>
        </radialGradient>
      </defs>
      <!-- 磁力小角 -->
      <path d="M25 32 L18 14 L34 24 Z" fill="#ef4444"/>
      <path d="M75 32 L82 14 L66 24 Z" fill="#3b82f6"/>
      <!-- 水滴身體 -->
      <path d="M50 12 C50 12 82 46 82 66 C82 84 68 94 50 94 C32 94 18 84 18 66 C18 46 50 12 50 12 Z" fill="url(#waterGrad)" stroke="#7dd3fc" stroke-width="2.5"/>
      <!-- 可愛大眼睛 -->
      <circle cx="38" cy="62" r="7" fill="#0f172a"/>
      <circle cx="62" cy="62" r="7" fill="#0f172a"/>
      <circle cx="40" cy="60" r="2.5" fill="#fff"/>
      <circle cx="64" cy="60" r="2.5" fill="#fff"/>
      <!-- 閃電腮紅與微笑 -->
      <ellipse cx="30" cy="70" rx="4" ry="2.5" fill="#38bdf8" opacity="0.8"/>
      <ellipse cx="70" cy="70" rx="4" ry="2.5" fill="#38bdf8" opacity="0.8"/>
      <path d="M44 72 Q50 78 56 72" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>
  `,
  red: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <defs>
        <radialGradient id="fireGrad" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#f97316"/>
          <stop offset="100%" stop-color="#b91c1c"/>
        </radialGradient>
      </defs>
      <!-- 陽光火焰皇冠 -->
      <path d="M50 8 L60 26 L78 18 L72 38 L88 48 L76 62 C78 82 65 94 50 94 C35 94 22 82 24 62 L12 48 L28 38 L22 18 L40 26 Z" fill="url(#fireGrad)" stroke="#fde047" stroke-width="2.5"/>
      <!-- 可愛大眼睛 -->
      <circle cx="38" cy="62" r="7" fill="#0f172a"/>
      <circle cx="62" cy="62" r="7" fill="#0f172a"/>
      <circle cx="40" cy="60" r="2.5" fill="#fff"/>
      <circle cx="64" cy="60" r="2.5" fill="#fff"/>
      <!-- 腮紅與元氣笑臉 -->
      <ellipse cx="29" cy="70" rx="4.5" ry="2.5" fill="#fca5a5" opacity="0.85"/>
      <ellipse cx="71" cy="70" rx="4.5" ry="2.5" fill="#fca5a5" opacity="0.85"/>
      <path d="M43 72 Q50 79 57 72" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>
  `
};

// ================= 內建網頁合成器音效 =================
class SoundFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playTone(freq, type, duration, delay = 0, vol = 0.15) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);

    gain.gain.setValueAtTime(vol, this.ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(this.ctx.currentTime + delay);
    osc.stop(this.ctx.currentTime + delay + duration);
  }

  attack() {
    this.playTone(523.25, "triangle", 0.12, 0);
    this.playTone(783.99, "sine", 0.18, 0.08);
  }

  hit() {
    this.playTone(150, "sawtooth", 0.22, 0, 0.18);
    this.playTone(95, "square", 0.25, 0.08, 0.15);
  }

  parry() {
    // 叮！金屬護盾彈反高音和弦
    this.playTone(1046.5, "sine", 0.15, 0, 0.2);
    this.playTone(1318.5, "triangle", 0.2, 0.06, 0.2);
    this.playTone(1567.98, "sine", 0.3, 0.12, 0.2);
  }

  wrong() {
    this.playTone(220, "sawtooth", 0.15, 0, 0.12);
    this.playTone(185, "sawtooth", 0.22, 0.12, 0.12);
  }

  win() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, "triangle", 0.25, i * 0.12, 0.18));
  }
}

const sfx = new SoundFX();

// ================= 遊戲狀態與核心參數 =================
const PARRY_WINDOW_MS = 2500; // 2.5 秒防禦窗口
const BASE_DAMAGE = 20;
const PARRY_COUNTER_DAMAGE = 10; // 彈反反傷 10 點

const state = {
  maxHp: 200,
  isIpadMode: false,
  isPlaying: false,
  players: {
    blue: { hp: 200, combo: 0, locked: false, currentQ: null },
    red: { hp: 200, combo: 0, locked: false, currentQ: null }
  },
  // 待結算的攻擊：{ attacker: 'blue'|'red', defender: 'blue'|'red', damage: number, timerId: number, rafId: number, startTime: number }
  pendingAttack: null,
  usedIndices: { blue: [], red: [] }
};

// ================= 初始化與事件綁定 =================
document.addEventListener("DOMContentLoaded", () => {
  // 渲染精靈預覽與舞台精靈
  document.getElementById("preview-blue").innerHTML = SPRITES.blue;
  document.getElementById("preview-red").innerHTML = SPRITES.red;
  document.getElementById("sprite-blue").innerHTML = SPRITES.blue;
  document.getElementById("sprite-red").innerHTML = SPRITES.red;

  // 血量選擇按鈕
  document.querySelectorAll("#hp-options .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.init();
      document.querySelectorAll("#hp-options .pill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.maxHp = parseInt(btn.dataset.hp, 10);
    });
  });

  // 開始模式按鈕
  document.getElementById("start-board-mode").addEventListener("click", () => startGame(false));
  document.getElementById("start-ipad-mode").addEventListener("click", () => startGame(true));

  // 頂部音效與回大廳按鈕
  const btnSound = document.getElementById("btn-sound");
  btnSound.addEventListener("click", () => {
    sfx.enabled = !sfx.enabled;
    btnSound.textContent = sfx.enabled ? "🔊 音效：開" : "🔇 音效：關";
    if (sfx.enabled) sfx.attack();
  });

  document.getElementById("btn-home").addEventListener("click", returnToLobby);
  document.getElementById("btn-back-lobby").addEventListener("click", returnToLobby);
  document.getElementById("btn-rematch").addEventListener("click", () => startGame(state.isIpadMode));
});

function switchScreen(screenId) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
  document.getElementById("btn-home").classList.toggle("hidden", screenId === "lobby-screen");
}

function returnToLobby() {
  clearPendingAttack();
  state.isPlaying = false;
  switchScreen("lobby-screen");
}

function startGame(isIpadMode) {
  sfx.init();
  clearPendingAttack();
  state.isIpadMode = isIpadMode;
  state.isPlaying = true;

  const container = document.getElementById("players-container");
  container.classList.toggle("ipad-mode", isIpadMode);

  ["blue", "red"].forEach((team) => {
    state.players[team] = { hp: state.maxHp, combo: 0, locked: false, currentQ: null };
    state.usedIndices[team] = [];
    document.getElementById(`cd-${team}`).classList.add("hidden");
    document.getElementById(`parry-alert-${team}`).classList.add("hidden");
    updateHpUI(team);
    updateComboUI(team);
    loadNextQuestion(team);
  });

  switchScreen("battle-screen");
}

// ================= 題庫抽題與渲染 =================
function getRandomQuestion(team) {
  if (typeof QUESTIONS === "undefined" || !QUESTIONS.length) {
    return { unit: "範例單元", q: "水在常溫下是什麼狀態？", options: ["固態", "液態", "氣態", "電漿態"], answer: 1 };
  }
  if (state.usedIndices[team].length >= QUESTIONS.length) {
    state.usedIndices[team] = [];
  }
  let idx;
  do {
    idx = Math.floor(Math.random() * QUESTIONS.length);
  } while (state.usedIndices[team].includes(idx));

  state.usedIndices[team].push(idx);
  return QUESTIONS[idx];
}

function loadNextQuestion(team) {
  if (!state.isPlaying) return;
  const qObj = getRandomQuestion(team);
  state.players[team].currentQ = qObj;

  document.getElementById(`q-unit-${team}`).textContent = `📘 ${qObj.unit || "自然科學"}`;
  document.getElementById(`q-text-${team}`).textContent = qObj.q;

  const grid = document.getElementById(`options-${team}`);
  grid.innerHTML = "";

  // 支援 answer 為索引數字 (0~3) 或直接為正確選項文字
  qObj.options.forEach((optText, index) => {
    const btn = document.createElement("button");
    btn.className = "opt-btn";
    btn.textContent = optText;
    btn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      handleAnswer(team, index, optText, btn);
    });
    grid.appendChild(btn);
  });
}

// ================= 答題與 2.5 秒精準防禦判定 =================
function handleAnswer(team, selectedIndex, selectedText, btnElement) {
  if (!state.isPlaying || state.players[team].locked) return;

  const qObj = state.players[team].currentQ;
  const isCorrect =
    typeof qObj.answer === "number"
      ? selectedIndex === qObj.answer
      : selectedText === qObj.answer;

  if (!isCorrect) {
    // 答錯：扣連擊、進入 1.5 秒防盲猜冷卻
    sfx.wrong();
    btnElement.classList.add("wrong-flash");
    state.players[team].combo = 0;
    updateComboUI(team);
    triggerCooldown(team, 1500);
    return;
  }

  // 答對了！
  btnElement.classList.add("correct-flash");
  const opponent = team === "blue" ? "red" : "blue";

  // 【情況 A】目前對方正在攻擊我（我在 2.5 秒防禦窗口內答對！）=> 觸發「元素護盾彈反」！
  if (state.pendingAttack && state.pendingAttack.defender === team) {
    executeParryCounter(team, opponent);
    setTimeout(() => loadNextQuestion(team), 250);
    return;
  }

  // 【情況 B】我方主動發動攻擊！
  // 若我方原本有一波未結算攻擊，先立刻結算那波傷害
  if (state.pendingAttack && state.pendingAttack.attacker === team) {
    resolvePendingDamage();
  }

  state.players[team].combo += 1;
  updateComboUI(team);

  const bonus = state.players[team].combo >= 3 ? 5 : 0;
  const damage = BASE_DAMAGE + bonus;

  // 播放攻擊動畫與音效
  sfx.attack();
  playFighterAnim(team, `anim-attack-${team}`);
  fireProjectile(`fire-${team}`);
  showFloatingText(team, bonus > 0 ? `連擊蓄力！(${damage})` : `出招！(2.5秒防禦窗)`);

  // 開啟給對手的 2.5 秒防禦窗口
  startDefenseWindow(team, opponent, damage);

  setTimeout(() => loadNextQuestion(team), 250);
}

// ================= 2.5 秒防禦窗口與彈反結算 =================
function startDefenseWindow(attacker, defender, damage) {
  clearPendingAttack();

  const alertBox = document.getElementById(`parry-alert-${defender}`);
  const barFill = document.getElementById(`parry-fill-${defender}`);
  alertBox.classList.remove("hidden");
  barFill.style.width = "100%";

  const startTime = performance.now();

  const updateBar = (now) => {
    if (!state.pendingAttack || state.pendingAttack.defender !== defender) return;
    const elapsed = now - startTime;
    const pct = Math.max(0, 100 - (elapsed / PARRY_WINDOW_MS) * 100);
    barFill.style.width = `${pct}%`;
    if (pct > 0) {
      state.pendingAttack.rafId = requestAnimationFrame(updateBar);
    }
  };

  const rafId = requestAnimationFrame(updateBar);
  const timerId = setTimeout(() => {
    resolvePendingDamage();
  }, PARRY_WINDOW_MS);

  state.pendingAttack = { attacker, defender, damage, timerId, rafId, startTime };
}

function clearPendingAttack() {
  if (!state.pendingAttack) return;
  clearTimeout(state.pendingAttack.timerId);
  cancelAnimationFrame(state.pendingAttack.rafId);
  document.getElementById("parry-alert-blue").classList.add("hidden");
  document.getElementById("parry-alert-red").classList.add("hidden");
  state.pendingAttack = null;
}

// 2.5 秒內沒防禦住 -> 正式扣血
function resolvePendingDamage() {
  if (!state.pendingAttack) return;
  const { defender, damage } = state.pendingAttack;
  clearPendingAttack();

  sfx.hit();
  playFighterAnim(defender, "anim-hit");
  showFloatingText(defender, `-${damage} 💥`);
  applyDamage(defender, damage);
}

// 2.5 秒內答對 -> 護盾彈反！抵銷傷害並反彈 10 點給原攻擊方
function executeParryCounter(defender, attacker) {
  clearPendingAttack();

  sfx.parry();
  playFighterAnim(defender, "anim-parry");
  showFloatingText(defender, "🛡️ 完美彈反！");

  // 發射金色反彈光束打向原攻擊者
  fireProjectile(defender === "blue" ? "parry-to-red" : "parry-to-blue");

  setTimeout(() => {
    if (!state.isPlaying) return;
    sfx.hit();
    playFighterAnim(attacker, "anim-hit");
    showFloatingText(attacker, `遭彈反 -${PARRY_COUNTER_DAMAGE} ⚡`);
    applyDamage(attacker, PARRY_COUNTER_DAMAGE);
  }, 260);
}

// ================= 血量、冷卻與視覺特效輔助 =================
function applyDamage(targetTeam, amount) {
  if (!state.isPlaying) return;
  state.players[targetTeam].hp = Math.max(0, state.players[targetTeam].hp - amount);
  updateHpUI(targetTeam);

  if (state.players[targetTeam].hp <= 0) {
    const winner = targetTeam === "blue" ? "red" : "blue";
    endGame(winner);
  }
}

function updateHpUI(team) {
  const hp = state.players[team].hp;
  const pct = (hp / state.maxHp) * 100;
  document.getElementById(`hp-fill-${team}`).style.width = `${pct}%`;
  document.getElementById(`hp-text-${team}`).textContent = `${hp} / ${state.maxHp}`;
}

function updateComboUI(team) {
  const combo = state.players[team].combo;
  const el = document.getElementById(`combo-${team}`);
  el.textContent = combo >= 2 ? `🔥 ${combo} 連擊` : "";
}

function triggerCooldown(team, ms) {
  state.players[team].locked = true;
  const overlay = document.getElementById(`cd-${team}`);
  overlay.classList.remove("hidden");

  setTimeout(() => {
    state.players[team].locked = false;
    overlay.classList.add("hidden");
    if (state.isPlaying) loadNextQuestion(team);
  }, ms);
}

function playFighterAnim(team, animClass) {
  const el = document.getElementById(`fighter-${team}`);
  el.classList.remove("anim-attack-blue", "anim-attack-red", "anim-hit", "anim-parry");
  void el.offsetWidth; // 強制重繪以重新觸發動畫
  el.classList.add(animClass);
}

function fireProjectile(projClass) {
  const proj = document.getElementById("projectile");
  proj.className = "projectile";
  void proj.offsetWidth;
  proj.classList.add(projClass);
}

function showFloatingText(team, msg) {
  const el = document.getElementById(`float-${team}`);
  el.textContent = msg;
  el.classList.remove("anim-float");
  void el.offsetWidth;
  el.classList.add("anim-float");
}

function endGame(winnerTeam) {
  clearPendingAttack();
  state.isPlaying = false;
  sfx.win();

  const titleEl = document.getElementById("winner-title");
  if (winnerTeam === "blue") {
    titleEl.textContent = "🔵 磁力水精靈 獲勝！";
    titleEl.style.color = "#38bdf8";
  } else {
    titleEl.textContent = "🔴 陽光火精靈 獲勝！";
    titleEl.style.color = "#fb923c";
  }

  document.getElementById("winner-stats").textContent =
    `對戰規模：${state.maxHp} HP｜冷靜讀題與護盾彈反發揮了關鍵作用！`;

  setTimeout(() => switchScreen("result-screen"), 600);
}
