// ================= 內建康軒版三年級自然題庫（保證 100% 載入） =================
const BUILTIN_QUESTIONS = [
  { unit: "植物的身體", question: "大部分植物的哪一個部位通常長在土壤裡面，負責吸收水分和養分？", options: ["根", "莖", "葉", "花"], answer: 0 },
  { unit: "植物的身體", question: "觀察葉子時，葉片上像線條一樣的紋路稱為什麼？", options: ["葉柄", "葉脈", "葉緣", "氣孔"], answer: 1 },
  { unit: "植物的身體", question: "下列哪一種植物的莖細細軟軟的，需要攀爬在花架或牆壁上才能往上生長？", options: ["榕樹", "牽牛花", "向日葵", "咸豐草"], answer: 1 },
  { unit: "植物的身體", question: "植物開花授粉之後，哪一個部位會漸漸長大並保護裡面的種子？", options: ["葉子", "根部", "果實", "樹皮"], answer: 2 },
  { unit: "植物的身體", question: "我們平時吃的「紅蘿蔔」和「地瓜」，主要是食用植物的哪一個部位？", options: ["葉", "花", "果實", "根"], answer: 3 },
  { unit: "神奇的磁力", question: "磁鐵哪一個部位的磁力最強？", options: ["正中央", "兩端（磁極）", "只有N極", "只有S極"], answer: 1 },
  { unit: "神奇的磁力", question: "把兩塊磁鐵的「N極」和「N極」互相靠近時，會發生什麼現象？", options: ["互相吸引", "互相排斥", "沒有反應", "磁力消失"], answer: 1 },
  { unit: "神奇的磁力", question: "下列哪一種物品「無法」被磁鐵吸引？", options: ["鐵製迴紋針", "鋼釘", "鋁製易開罐", "鐵尺"], answer: 2 },
  { unit: "神奇的磁力", question: "如果把一塊長條形磁鐵從中間折斷成兩半，斷掉的兩塊磁鐵會變成怎樣？", options: ["一塊只有N極，一塊只有S極", "兩塊都同時有N極和S極", "完全失去磁力", "變成只能吸塑膠"], answer: 1 },
  { unit: "神奇的磁力", question: "在磁鐵和迴紋針之間隔著一張薄紙片，磁鐵還能吸住迴紋針嗎？", options: ["可以，磁力能穿透薄紙片", "不可以，磁力會被擋住", "只有紅色磁鐵可以", "紙片會燒起來"], answer: 0 },
  { unit: "空氣和風", question: "把裝有空氣的塑膠袋袋口綁緊用力壓，感覺鼓鼓的而且壓不扁，這證明空氣具有什麼特性？", options: ["空氣有顏色", "空氣占有空間", "空氣有味道", "空氣會發光"], answer: 1 },
  { unit: "空氣和風", question: "「風」是怎麼形成的？", options: ["雲朵互相碰撞", "空氣流動形成的", "樹葉搖動產生的", "太陽照到地面"], answer: 1 },
  { unit: "空氣和風", question: "在沒有風的教室裡點燃線香，煙會往哪一個方向飄？", options: ["筆直往上飄", "往地上沉下去", "往左邊水平吹", "完全不動"], answer: 0 },
  { unit: "空氣和風", question: "當風向標指向「東方」時，代表現在吹的是什麼風？", options: ["西風", "東風", "南風", "北風"], answer: 1 },
  { unit: "空氣和風", question: "把紙團塞進玻璃杯底，將杯子垂直倒扣壓入水中，紙團為什麼不會溼？", options: ["水進不去，因為杯子裡充滿空氣", "紙團有防水塗層", "水變成了冰塊", "杯底有破洞"], answer: 0 },
  { unit: "水與溶解", question: "把食鹽放進水裡攪拌後，食鹽顆粒不見了且整杯水都變鹹，這種現象稱為什麼？", options: ["蒸發", "凝結", "溶解", "沉澱"], answer: 2 },
  { unit: "水與溶解", question: "下列哪一種物質放進水裡攪拌後「不會」溶解？", options: ["白砂糖", "食鹽", "細沙子", "小蘇打粉"], answer: 2 },
  { unit: "水與溶解", question: "想要讓方糖在水裡溶解得更快，下列哪一種方法「沒有」效果？", options: ["用湯匙攪拌", "改用熱水", "把方糖壓碎", "把杯子放進冰箱"], answer: 3 },
  { unit: "水與溶解", question: "在同樣水量與溫度的條件下，不斷加入食鹽並攪拌，最後杯底出現無法再溶解的食鹽，代表什麼？", options: ["水壞掉了", "食鹽溶解已達到飽和（上限）", "湯匙不夠長", "水溫變太高"], answer: 1 },
  { unit: "水與溶解", question: "水在什麼溫度下會結成固態的冰？", options: ["0℃（或 0℃ 以下）", "25℃", "50℃", "100℃"], answer: 0 },
  { unit: "天氣與生活", question: "測量氣溫時，氣溫計應該放在哪裡測量最準確？", options: ["陽光直射的操場中央", "陰涼通風的地方", "密閉的書包裡面", "冷氣出風口正下方"], answer: 1 },
  { unit: "天氣與生活", question: "讀取氣溫計的刻度時，眼睛的視線應該怎麼看？", options: ["從上往下俯視", "從下往上仰視", "與液柱頂端平視", "閉一隻眼斜看"], answer: 2 },
  { unit: "天氣與生活", question: "天氣預報中常提到的「降雨機率 80%」，代表什麼意思？", options: ["今天有八成的機會會下雨", "雨量會達到 80 公分", "只有 80% 的地區看得到太陽", "晚上 8 點一定會下雨"], answer: 0 },
  { unit: "天氣與生活", question: "測量雨量時，應該使用哪一種容器來收集雨水最準確？", options: ["上寬下窄的碗公", "平底直筒的容器", "口小底大的寶特瓶", "有破洞的塑膠籃"], answer: 1 },
  { unit: "天氣與生活", question: "觀察天空中的雲量時，如果雲朵幾乎遮住了整個天空（雲量多且厚），這一天通常屬於什麼天氣？", options: ["晴天", "陰天", "下雪天", "颱風天"], answer: 1 }
];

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
      <path d="M25 32 L18 14 L34 24 Z" fill="#ef4444"/>
      <path d="M75 32 L82 14 L66 24 Z" fill="#3b82f6"/>
      <path d="M50 12 C50 12 82 46 82 66 C82 84 68 94 50 94 C32 94 18 84 18 66 C18 46 50 12 50 12 Z" fill="url(#waterGrad)" stroke="#7dd3fc" stroke-width="2.5"/>
      <circle cx="38" cy="62" r="7" fill="#0f172a"/>
      <circle cx="62" cy="62" r="7" fill="#0f172a"/>
      <circle cx="40" cy="60" r="2.5" fill="#fff"/>
      <circle cx="64" cy="60" r="2.5" fill="#fff"/>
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
      <path d="M50 8 L60 26 L78 18 L72 38 L88 48 L76 62 C78 82 65 94 50 94 C35 94 22 82 24 62 L12 48 L28 38 L22 18 L40 26 Z" fill="url(#fireGrad)" stroke="#fde047" stroke-width="2.5"/>
      <circle cx="38" cy="62" r="7" fill="#0f172a"/>
      <circle cx="62" cy="62" r="7" fill="#0f172a"/>
      <circle cx="40" cy="60" r="2.5" fill="#fff"/>
      <circle cx="64" cy="60" r="2.5" fill="#fff"/>
      <ellipse cx="29" cy="70" rx="4.5" ry="2.5" fill="#fca5a5" opacity="0.85"/>
      <ellipse cx="71" cy="70" rx="4.5" ry="2.5" fill="#fca5a5" opacity="0.85"/>
      <path d="M43 72 Q50 79 57 72" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>
  `
};

// ================= 內建網頁合成器音效（含 iOS Safari 強制解鎖） =================
class SoundFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.unlocked = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (!this.ctx) return;

    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    if (!this.unlocked) {
      const buffer = this.ctx.createBuffer(1, 1, 22050);
      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(this.ctx.destination);
      source.start(0);
      this.unlocked = true;
    }
  }

  playTone(freq, type, duration, delay = 0, vol = 0.25) {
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
    this.playTone(523.25, "triangle", 0.14, 0);
    this.playTone(783.99, "sine", 0.2, 0.08);
  }

  hit() {
    this.playTone(150, "sawtooth", 0.24, 0, 0.28);
    this.playTone(95, "square", 0.26, 0.08, 0.22);
  }

  parry() {
    this.playTone(1046.5, "sine", 0.16, 0, 0.28);
    this.playTone(1318.5, "triangle", 0.22, 0.06, 0.28);
    this.playTone(1567.98, "sine", 0.32, 0.12, 0.28);
  }

  wrong() {
    this.playTone(220, "sawtooth", 0.16, 0, 0.2);
    this.playTone(185, "sawtooth", 0.24, 0.12, 0.2);
  }

  win() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, "triangle", 0.28, i * 0.12, 0.25));
  }
}

const sfx = new SoundFX();

// ================= 取得題庫（優先讀取外部 questions.js，否則自動使用內建題庫） =================
function getQuestionBank() {
  if (typeof window.QUESTIONS !== "undefined" && Array.isArray(window.QUESTIONS) && window.QUESTIONS.length > 0) {
    return window.QUESTIONS;
  }
  return BUILTIN_QUESTIONS;
}

// ================= 遊戲狀態與核心參數 =================
const PARRY_WINDOW_MS = 2500;
const BASE_DAMAGE = 20;
const PARRY_COUNTER_DAMAGE = 10;

const state = {
  maxHp: 200,
  isIpadMode: false,
  isPlaying: false,
  players: {
    blue: { hp: 200, combo: 0, locked: false, currentQ: null },
    red: { hp: 200, combo: 0, locked: false, currentQ: null }
  },
  pendingAttack: null,
  usedIndices: { blue: [], red: [] }
};

// ================= 初始化與事件綁定 =================
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("preview-blue").innerHTML = SPRITES.blue;
  document.getElementById("preview-red").innerHTML = SPRITES.red;
  document.getElementById("sprite-blue").innerHTML = SPRITES.blue;
  document.getElementById("sprite-red").innerHTML = SPRITES.red;

  document.addEventListener("touchstart", () => sfx.init(), { once: true });
  document.addEventListener("pointerdown", () => sfx.init(), { once: true });

  document.querySelectorAll("#hp-options .pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.init();
      document.querySelectorAll("#hp-options .pill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.maxHp = parseInt(btn.dataset.hp, 10);
    });
  });

  document.getElementById("start-board-mode").addEventListener("click", () => startGame(false));
  document.getElementById("start-ipad-mode").addEventListener("click", () => startGame(true));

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
  const bank = getQuestionBank();
  if (state.usedIndices[team].length >= bank.length) {
    state.usedIndices[team] = [];
  }
  let idx;
  do {
    idx = Math.floor(Math.random() * bank.length);
  } while (state.usedIndices[team].includes(idx));

  state.usedIndices[team].push(idx);
  return bank[idx];
}

function loadNextQuestion(team) {
  if (!state.isPlaying) return;
  const rawQ = getRandomQuestion(team);

  const unitText = rawQ.unit || rawQ.category || rawQ.chapter || "康軒三年級自然";
  const questionText = rawQ.question || rawQ.q || rawQ.title || "";
  const optionsList = rawQ.options || rawQ.choices || [];
  const answerVal = rawQ.answer !== undefined ? rawQ.answer : (rawQ.ans !== undefined ? rawQ.ans : rawQ.correct);

  state.players[team].currentQ = {
    unit: unitText,
    question: questionText,
    options: optionsList,
    answer: answerVal
  };

  document.getElementById(`q-unit-${team}`).textContent = `📘 ${unitText}`;
  document.getElementById(`q-text-${team}`).textContent = questionText;

  const grid = document.getElementById(`options-${team}`);
  grid.innerHTML = "";

  optionsList.forEach((optText, index) => {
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
      : String(selectedText).trim() === String(qObj.answer).trim();

  if (!isCorrect) {
    sfx.wrong();
    btnElement.classList.add("wrong-flash");
    state.players[team].combo = 0;
    updateComboUI(team);
    triggerCooldown(team, 1500);
    return;
  }

  btnElement.classList.add("correct-flash");
  const opponent = team === "blue" ? "red" : "blue";

  if (state.pendingAttack && state.pendingAttack.defender === team) {
    executeParryCounter(team, opponent);
    setTimeout(() => loadNextQuestion(team), 250);
    return;
  }

  if (state.pendingAttack && state.pendingAttack.attacker === team) {
    resolvePendingDamage();
  }

  state.players[team].combo += 1;
  updateComboUI(team);

  const bonus = state.players[team].combo >= 3 ? 5 : 0;
  const damage = BASE_DAMAGE + bonus;

  sfx.attack();
  playFighterAnim(team, `anim-attack-${team}`);
  fireProjectile(`fire-${team}`);
  showFloatingText(team, bonus > 0 ? `連擊蓄力！(${damage})` : `出招！(2.5秒防禦窗)`);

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

function resolvePendingDamage() {
  if (!state.pendingAttack) return;
  const { defender, damage } = state.pendingAttack;
  clearPendingAttack();

  sfx.hit();
  playFighterAnim(defender, "anim-hit");
  showFloatingText(defender, `-${damage} 💥`);
  applyDamage(defender, damage);
}

function executeParryCounter(defender, attacker) {
  clearPendingAttack();

  sfx.parry();
  playFighterAnim(defender, "anim-parry");
  showFloatingText(defender, "🛡️ 完美彈反！");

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
  void el.offsetWidth;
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
