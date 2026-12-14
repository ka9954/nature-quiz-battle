// ================= 內建單元3〈奇妙的空氣〉課本題庫（保證 100% 載入） =================
const BUILTIN_QUESTIONS = [
  { unit: "單元3｜空氣在哪裡", question: "空氣充滿在我們生活周遭，關於空氣的特徵，下列哪一項敘述正確？", options: ["沒有顏色、沒有氣味，看不到也摸不到", "有淡淡的藍色，聞起來香香的", "有固定的方形形狀", "只有吹風時才存在"], answer: 0 },
  { unit: "單元3｜空氣在哪裡", question: "打開塑膠袋在空中揮一下再抓緊袋口，袋子會變得鼓鼓的，這證明空氣具有什麼特性？", options: ["空氣占有空間", "空氣有顏色", "空氣會發光", "空氣有固定形狀"], answer: 0 },
  { unit: "單元3｜空氣在哪裡", question: "一手捏住裝滿空氣的塑膠袋袋口，另一手用力擠壓塑膠袋，會發現什麼現象？", options: ["袋口會有漏氣的聲音", "塑膠袋會結冰", "袋子裡會跑出水來", "塑膠袋會變成紅色"], answer: 0 },
  { unit: "單元3｜空氣在哪裡", question: "把粉筆、磚塊、海綿、抹布等有隙縫的物品放入水中擠壓，會看到什麼現象？", options: ["會有小氣泡往上冒出", "水會全部變成黑色", "海綿會沉到水底不動", "水溫會變得很燙"], answer: 0 },
  { unit: "單元3｜空氣在哪裡", question: "把鼓鼓的塑膠袋壓入水中後再鬆開袋口，水裡會發生什麼變化？", options: ["水位會上升，水裡會有小氣泡", "水位會下降，沒有氣泡", "塑膠袋會自動沉下去", "水會變得濁濁的"], answer: 0 },
  { unit: "單元3｜空氣在哪裡", question: "用打氣筒將空氣打入充滿水的杯子裡，杯子裡的水位會怎麼變化？", options: ["杯子裡的水位會下降", "杯子裡的水位會上升", "水位完全不會改變", "水會變成冰塊"], answer: 0 },
  { unit: "單元3｜空氣在哪裡", question: "在空杯子底部塞入乾紙團，將杯子倒過來「垂直壓入水中」，紙團會怎樣？", options: ["紙團不會溼，因為杯子裡的空氣占有了空間", "紙團會全部溼掉", "紙團會自己掉進水裡", "杯子會裂開"], answer: 0 },
  { unit: "單元3｜空氣在哪裡", question: "氣球、籃球、游泳圈充氣後會鼓起來，變成不同的形狀，這表示空氣除了占有空間外，還有什麼特性？", options: ["沒有固定形狀", "有固定圓形", "有固定甜甜圈形狀", "比石頭還要重"], answer: 0 },
  { unit: "單元3｜空氣在哪裡", question: "夏天玩水用的「水上漂浮床」充氣後變得鼓鼓的，主要是利用空氣的什麼特性？", options: ["空氣占有空間且沒有固定形狀", "空氣有香味", "空氣會吸引磁鐵", "空氣有顏色"], answer: 0 },
  { unit: "單元3｜空氣的壓縮", question: "用手壓一壓裝滿空氣的氣球，氣球會發生什麼變化？", options: ["氣球會因擠壓而變形", "氣球會變得像石頭一樣硬", "氣球會自己飛起來", "氣球會縮小不見"], answer: 0 },
  { unit: "單元3｜空氣的壓縮", question: "將注射筒出口緊緊堵住，用力壓下活塞時，活塞會怎麼移動？", options: ["活塞會向下移動（筒內空氣被壓縮了）", "活塞完全不會動", "活塞會往上彈飛", "注射筒會裝滿水"], answer: 0 },
  { unit: "單元3｜空氣的壓縮", question: "承上題，堵住注射筒出口壓下活塞後，只要「停止壓注射筒（放開活塞）」，活塞會怎樣？", options: ["活塞會回到原來的位置", "活塞會停在最下面不動", "活塞會掉出來", "空氣會全部不見"], answer: 0 },
  { unit: "單元3｜空氣的壓縮", question: "製作「簡易空氣發射器」時，把注射筒前端插在胡蘿蔔片上，用力向前推活塞，胡蘿蔔塊為什麼會發射出去？", options: ["利用空氣會流動、占有空間、可以被壓縮的特性", "胡蘿蔔自己有磁力", "活塞直接撞到胡蘿蔔", "胡蘿蔔變輕了"], answer: 0 },
  { unit: "單元3｜空氣流動形成風", question: "自然界中的「風」是怎麼形成的？", options: ["空氣流動會形成風", "大樹搖動產生風", "太陽照射產生風", "雲朵碰撞產生風"], answer: 0 },
  { unit: "單元3｜空氣流動形成風", question: "推動裝滿空氣的注射筒活塞時，注射筒前端的紙條為什麼會飄動？", options: ["筒內空氣受擠壓後從筒口流出形成風", "紙條被磁鐵吸住了", "注射筒在發熱", "紙條自己會動"], answer: 0 },
  { unit: "單元3｜空氣流動形成風", question: "我們可以觀察周圍物體隨風飄動的現象來知道什麼？", options: ["可以知道風的強弱", "可以知道現在幾點鐘", "可以知道氣溫幾度", "可以知道明天會不會下雨"], answer: 0 },
  { unit: "單元3｜空氣流動形成風", question: "下列哪一種觀察方法「不能」幫助我們判斷風的強弱？", options: ["看石頭的顏色深淺", "看頭髮飄揚的高度", "看旗子飄揚的高度", "看風車轉動的快慢"], answer: 0 },
  { unit: "單元3｜空氣流動形成風", question: "比較「風較弱」和「風較強」時旗子的樣子，下列哪一項敘述正確？", options: ["旗子飄得越高，表示空氣流動得越快，風越強", "旗子垂下來時，表示風越強", "風較弱時旗子會飄得比風較強時更高", "風的強弱不會影響旗子"], answer: 0 },
  { unit: "單元3｜空氣流動形成風", question: "拿著紙風車在操場上活動，想要讓風車轉得更快，應該怎麼做？", options: ["拿著風車快速往前跑，讓空氣流動變快", "站在原地一動也不動", "躲在沒有風的牆角", "把風車葉片折起來"], answer: 0 },
  { unit: "單元3｜乾淨空氣重要嗎", question: "哪兩種生物需要空氣才能生存？", options: ["動物和植物都需要空氣才能生存", "只有動物需要，植物不需要", "只有植物需要，動物不需要", "動物和植物都不需要空氣"], answer: 0 },
  { unit: "單元3｜乾淨空氣重要嗎", question: "游泳圈充氣後可以幫助我們浮在水面上，這是因為充氣後的游泳圈有助於什麼？", options: ["有助於浮力", "有助於磁力", "有助於保暖", "有助於發光"], answer: 0 },
  { unit: "單元3｜乾淨空氣重要嗎", question: "課本中提到的「蒲公英」，是利用什麼力量幫助它把種子傳播到遠方？", options: ["風力", "水力", "磁力", "電力"], answer: 0 },
  { unit: "單元3｜乾淨空氣重要嗎", question: "下列哪一項是人們在生活中利用「風力」的例子？", options: ["風力能推動風帆在海上航行", "用電鍋煮白飯", "用磁鐵吸起迴紋針", "用鉛筆寫字"], answer: 0 },
  { unit: "單元3｜乾淨空氣重要嗎", question: "為了維護空氣清新、乾淨，出門時採用哪一種環保低汙染的做法最好？", options: ["長程盡量搭乘大眾運輸工具，短程步行或騎腳踏車", "不管去哪裡都請家人開汽車接送", "在空地隨意燃燒垃圾和落葉", "整天開著冷氣並打開窗戶"], answer: 0 },
  { unit: "單元3｜乾淨空氣重要嗎", question: "如果空氣受到汙染、品質變差，會帶來什麼影響？", options: ["會影響動物和植物的生存與健康", "對生物完全沒有任何影響", "會讓風車轉得更快", "會讓氣球變得更有彈性"], answer: 0 }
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

// ================= 內建網頁合成器音效與背景音樂（含 iOS Safari 強制解鎖） =================
class SoundFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.unlocked = false;
    this.bgmTimer = null;
    this.bgmStep = 0;
    this.isBgmPlaying = false;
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
    if (!this.enabled || !freq) return;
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

  // 輕快學院風對戰背景旋律（16 拍循環，音量輕柔不干擾讀題）
  startBgm() {
    this.stopBgm();
    this.isBgmPlaying = true;
    if (!this.enabled) return;
    this.init();

    const melody = [
      [523.25, 130.81], [0, 0], [659.25, 130.81], [783.99, 0],
      [659.25, 174.61], [523.25, 0], [587.33, 174.61], [659.25, 0],
      [698.46, 196.00], [0, 0], [659.25, 196.00], [587.33, 0],
      [523.25, 130.81], [587.33, 0], [659.25, 196.00], [0, 0]
    ];

    this.bgmStep = 0;
    this.bgmTimer = setInterval(() => {
      if (!this.enabled || !this.isBgmPlaying) return;
      const [lead, bass] = melody[this.bgmStep % melody.length];
      if (lead > 0) this.playTone(lead, "triangle", 0.22, 0, 0.045);
      if (bass > 0) this.playTone(bass, "sine", 0.25, 0, 0.055);
      this.bgmStep += 1;
    }, 250);
  }

  stopBgm() {
    this.isBgmPlaying = false;
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  attack() {
    this.playTone(523.25, "triangle", 0.14, 0, 0.26);
    this.playTone(783.99, "sine", 0.2, 0.08, 0.26);
  }

  hit() {
    this.playTone(150, "sawtooth", 0.24, 0, 0.3);
    this.playTone(95, "square", 0.26, 0.08, 0.24);
  }

  guardBreakHit() {
    this.playTone(196, "sawtooth", 0.14, 0, 0.32);
    this.playTone(130.81, "square", 0.28, 0.06, 0.32);
    this.playTone(82.41, "sawtooth", 0.32, 0.12, 0.28);
  }

  parry() {
    this.playTone(1046.5, "sine", 0.16, 0, 0.3);
    this.playTone(1318.5, "triangle", 0.22, 0.06, 0.3);
    this.playTone(1567.98, "sine", 0.32, 0.12, 0.3);
  }

  wrong() {
    this.playTone(220, "sawtooth", 0.16, 0, 0.22);
    this.playTone(185, "sawtooth", 0.24, 0.12, 0.22);
  }

  win() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.playTone(n, "triangle", 0.28, i * 0.12, 0.28));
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
    if (sfx.enabled) {
      sfx.attack();
      if (state.isPlaying) sfx.startBgm();
    } else {
      sfx.stopBgm();
    }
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
  sfx.stopBgm();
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
    const cdEl = document.getElementById(`cd-${team}`);
    cdEl.textContent = "❄️ 猜錯破防中（無法防禦）";
    cdEl.classList.add("hidden");
    document.getElementById(`parry-alert-${team}`).classList.add("hidden");
    updateHpUI(team);
    updateComboUI(team);
    loadNextQuestion(team);
  });

  switchScreen("battle-screen");
  sfx.startBgm();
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

// ================= 答題、破防直擊與 2.5 秒精準防禦判定 =================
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

  // 若正被對手攻擊（且自己未在冷卻中），答對觸發完美彈反
  if (state.pendingAttack && state.pendingAttack.defender === team) {
    executeParryCounter(team, opponent);
    setTimeout(() => loadNextQuestion(team), 250);
    return;
  }

  // 若自己上一發攻擊還在飛行中又再次答對，先結算上一發傷害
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

  // 【新規則】若對手目前正處於答錯冷卻中（破防狀態），無法防禦，直接命中並結算全額傷害！
  if (state.players[opponent].locked) {
    showFloatingText(team, `⚡ 破防直擊！(${damage})`);
    setTimeout(() => {
      if (!state.isPlaying) return;
      sfx.guardBreakHit();
      playFighterAnim(opponent, "anim-hit");
      showFloatingText(opponent, `💥 破防無法防禦！-${damage}`);
      applyDamage(opponent, damage);
    }, 240);

    setTimeout(() => loadNextQuestion(team), 250);
    return;
  }

  // 常態狀態：開啟 2.5 秒防禦窗口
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
  overlay.textContent = "❄️ 猜錯破防中（無法防禦）";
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
  sfx.stopBgm();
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
    `對戰規模：${state.maxHp} HP｜冷靜讀題、避免破防是致勝關鍵！`;

  setTimeout(() => switchScreen("result-screen"), 600);
}
