// ================= 內建康軒版三年級自然題庫（單元3：25題 ＋ 單元4：24題） =================
const BUILTIN_QUESTIONS = [
  // ---------- 單元3〈奇妙的空氣〉 ----------
  { group: "單元3 U3-活動一", unit: "單元3｜活動一：空氣在哪裡", question: "空氣充滿在我們生活周遭，關於空氣的特徵，下列哪一項敘述正確？", options: ["沒有顏色、沒有氣味，看不到也摸不到", "有淡淡的藍色，聞起來香香的", "有固定的方形形狀", "只有吹風時才存在"], answer: 0 },
  { group: "單元3 U3-活動一", unit: "單元3｜活動一：空氣在哪裡", question: "打開塑膠袋在空中揮一下再抓緊袋口，袋子會變得鼓鼓的，這證明空氣具有什麼特性？", options: ["空氣占有空間", "空氣有顏色", "空氣會發光", "空氣有固定形狀"], answer: 0 },
  { group: "單元3 U3-活動一", unit: "單元3｜活動一：空氣在哪裡", question: "一手捏住裝滿空氣的塑膠袋袋口，另一手用力擠壓塑膠袋，會發現什麼現象？", options: ["袋口會有漏氣的聲音", "塑膠袋會結冰", "袋子裡會跑出水來", "塑膠袋會變成紅色"], answer: 0 },
  { group: "單元3 U3-活動一", unit: "單元3｜活動一：空氣在哪裡", question: "把粉筆、磚塊、海綿、抹布等有隙縫的物品放入水中擠壓，會看到什麼現象？", options: ["會有小氣泡往上冒出", "水會全部變成黑色", "海綿會沉到水底不動", "水溫會變得很燙"], answer: 0 },
  { group: "單元3 U3-活動一", unit: "單元3｜活動一：空氣在哪裡", question: "把鼓鼓的塑膠袋壓入水中後再鬆開袋口，水裡會發生什麼變化？", options: ["水位會上升，水裡會有小氣泡", "水位會下降，沒有氣泡", "塑膠袋會自動沉下去", "水會變得濁濁的"], answer: 0 },
  { group: "單元3 U3-活動一", unit: "單元3｜活動一：空氣在哪裡", question: "用打氣筒將空氣打入充滿水的杯子裡，杯子裡的水位會怎麼變化？", options: ["杯子裡的水位會下降", "杯子裡的水位會上升", "水位完全不會改變", "水會變成冰塊"], answer: 0 },
  { group: "單元3 U3-活動一", unit: "單元3｜活動一：空氣在哪裡", question: "在空杯子底部塞入乾紙團，將杯子倒過來「垂直壓入水中」，紙團會怎樣？", options: ["紙團不會溼，因為杯子裡的空氣占有了空間", "紙團會全部溼掉", "紙團會自己掉進水裡", "杯子會裂開"], answer: 0 },
  { group: "單元3 U3-活動一", unit: "單元3｜活動一：空氣在哪裡", question: "氣球、籃球、游泳圈充氣後會鼓起來，變成不同的形狀，這表示空氣除了占有空間外，還有什麼特性？", options: ["沒有固定形狀", "有固定圓形", "有固定甜甜圈形狀", "比石頭還要重"], answer: 0 },
  { group: "單元3 U3-活動一", unit: "單元3｜活動一：空氣在哪裡", question: "夏天玩水用的「水上漂浮床」充氣後變得鼓鼓的，主要是利用空氣的什麼特性？", options: ["空氣占有空間且沒有固定形狀", "空氣有香味", "空氣會吸引磁鐵", "空氣有顏色"], answer: 0 },
  { group: "單元3 U3-活動二", unit: "單元3｜活動二：空氣的壓縮", question: "用手壓一壓裝滿空氣的氣球，氣球會發生什麼變化？", options: ["氣球會因擠壓而變形", "氣球會變得像石頭一樣硬", "氣球會自己飛起來", "氣球會縮小不見"], answer: 0 },
  { group: "單元3 U3-活動二", unit: "單元3｜活動二：空氣的壓縮", question: "將注射筒出口緊緊堵住，用力壓下活塞時，活塞會怎麼移動？", options: ["活塞會向下移動（筒內空氣被壓縮了）", "活塞完全不會動", "活塞會往上彈飛", "注射筒會裝滿水"], answer: 0 },
  { group: "單元3 U3-活動二", unit: "單元3｜活動二：空氣的壓縮", question: "承上題，堵住注射筒出口壓下活塞後，只要「停止壓注射筒（放開活塞）」，活塞會怎樣？", options: ["活塞會回到原來的位置", "活塞會停在最下面不動", "活塞會掉出來", "空氣會全部不見"], answer: 0 },
  { group: "單元3 U3-活動二", unit: "單元3｜活動二：空氣的壓縮", question: "製作「簡易空氣發射器」時，把注射筒前端插在胡蘿蔔片上，用力向前推活塞，胡蘿蔔塊為什麼會發射出去？", options: ["利用空氣會流動、占有空間、可以被壓縮的特性", "胡蘿蔔自己有磁力", "活塞直接撞到胡蘿蔔", "胡蘿蔔變輕了"], answer: 0 },
  { group: "單元3 U3-活動二", unit: "單元3｜活動二：空氣流動形成風", question: "自然界中的「風」是怎麼形成的？", options: ["空氣流動會形成風", "大樹搖動產生風", "太陽照射產生風", "雲朵碰撞產生風"], answer: 0 },
  { group: "單元3 U3-活動二", unit: "單元3｜活動二：空氣流動形成風", question: "推動裝滿空氣的注射筒活塞時，注射筒前端的紙條為什麼會飄動？", options: ["筒內空氣受擠壓後從筒口流出形成風", "紙條被磁鐵吸住了", "注射筒在發熱", "紙條自己會動"], answer: 0 },
  { group: "單元3 U3-活動二", unit: "單元3｜活動二：空氣流動形成風", question: "我們可以觀察周圍物體隨風飄動的現象來知道什麼？", options: ["可以知道風的強弱", "可以知道現在幾點鐘", "可以知道氣溫幾度", "可以知道明天會不會下雨"], answer: 0 },
  { group: "單元3 U3-活動二", unit: "單元3｜活動二：空氣流動形成風", question: "下列哪一種觀察方法「不能」幫助我們判斷風的強弱？", options: ["看石頭的顏色深淺", "看頭髮飄揚的高度", "看旗子飄揚的高度", "看風車轉動的快慢"], answer: 0 },
  { group: "單元3 U3-活動二", unit: "單元3｜活動二：空氣流動形成風", question: "比較「風較弱」和「風較強」時旗子的樣子，下列哪一項敘述正確？", options: ["旗子飄得越高，表示空氣流動得越快，風越強", "旗子垂下來時，表示風越強", "風較弱時旗子會飄得比風較強時更高", "風的強弱不會影響旗子"], answer: 0 },
  { group: "單元3 U3-活動二", unit: "單元3｜活動二：空氣流動形成風", question: "拿著紙風車在操場上活動，想要讓風車轉得更快，應該怎麼做？", options: ["拿著風車快速往前跑，讓空氣流動變快", "站在原地一動也不動", "躲在沒有風的牆角", "把風車葉片折起來"], answer: 0 },
  { group: "單元3 U3-活動三", unit: "單元3｜活動三：乾淨空氣重要嗎", question: "哪兩種生物需要空氣才能生存？", options: ["動物和植物都需要空氣才能生存", "只有動物需要，植物不需要", "只有植物需要，動物不需要", "動物和植物都不需要空氣"], answer: 0 },
  { group: "單元3 U3-活動三", unit: "單元3｜活動三：乾淨空氣重要嗎", question: "游泳圈充氣後可以幫助我們浮在水面上，這是因為充氣後的游泳圈有助於什麼？", options: ["有助於浮力", "有助於磁力", "有助於保暖", "有助於發光"], answer: 0 },
  { group: "單元3 U3-活動三", unit: "單元3｜活動三：乾淨空氣重要嗎", question: "課本中提到的「蒲公英」，是利用什麼力量幫助它把種子傳播到遠方？", options: ["風力", "水力", "磁力", "電力"], answer: 0 },
  { group: "單元3 U3-活動三", unit: "單元3｜活動三：乾淨空氣重要嗎", question: "下列哪一項是人們在生活中利用「風力」的例子？", options: ["風力能推動風帆在海上航行", "用電鍋煮白飯", "用磁鐵吸起迴紋針", "用鉛筆寫字"], answer: 0 },
  { group: "單元3 U3-活動三", unit: "單元3｜活動三：乾淨空氣重要嗎", question: "為了維護空氣清新、乾淨，出門時採用哪一種環保低汙染的做法最好？", options: ["長程盡量搭乘大眾運輸工具，短程步行或騎腳踏車", "不管去哪裡都請家人開汽車接送", "在空地隨意燃燒垃圾和落葉", "整天開著冷氣並打開窗戶"], answer: 0 },
  { group: "單元3 U3-活動三", unit: "單元3｜活動三：乾淨空氣重要嗎", question: "如果空氣受到汙染、品質變差，會帶來什麼影響？", options: ["會影響動物和植物的生存與健康", "對生物完全沒有任何影響", "會讓風車轉得更快", "會讓氣球變得更有彈性"], answer: 0 },

  // ---------- 單元4〈廚房裡的科學〉 ----------
  { group: "單元4 U4-活動一", unit: "單元4｜活動一：辨認與溶解", question: "辨認廚房裡不確定的調味料或粉末材料時，哪一種做法最危險、「絕對不能」做？", options: ["直接用嘴巴嘗嘗看味道", "用眼睛觀察外觀形狀", "用手觸摸感覺粗細", "用正確方法搓聞氣味"], answer: 0 },
  { group: "單元4 U4-活動一", unit: "單元4｜活動一：辨認與溶解", question: "用眼睛看和用手觸摸廚房材料，下列哪一種是「粉末狀、摸起來細細的、無氣味」？", options: ["小蘇打粉", "砂糖", "食鹽", "黑胡椒粒"], answer: 0 },
  { group: "單元4 U4-活動一", unit: "單元4｜活動一：辨認與溶解", question: "比較食鹽、砂糖、檸檬酸、黑胡椒粒的特徵，哪一組在「搓聞氣味」時「有氣味」？", options: ["砂糖和黑胡椒粒", "食鹽和檸檬酸", "小蘇打粉和食鹽", "檸檬酸和砂糖"], answer: 0 },
  { group: "單元4 U4-活動一", unit: "單元4｜活動一：辨認與溶解", question: "把砂糖顆粒放入水中（或檸檬汁中），砂糖顆粒慢慢看不見、與水均勻混合的現象稱為什麼？", options: ["溶解現象", "蒸發現象", "壓縮現象", "過濾現象"], answer: 0 },
  { group: "單元4 U4-活動一", unit: "單元4｜活動一：辨認與溶解", question: "將裝有砂糖的紗布放入水中，一段時間後不會看到哪一種現象？", options: ["砂糖顆粒變大、變多", "紗布裡有黃色游絲狀的東西跑出來", "水變得黃黃的，嘗起來甜甜的", "紗布裡的砂糖顆粒慢慢變少了"], answer: 0 },
  { group: "單元4 U4-活動一", unit: "單元4｜活動一：辨認與溶解", question: "各取 1 平匙放入 100 毫升的水中攪拌，下列哪一種物質「不能」完全溶解？", options: ["黑胡椒粒", "砂糖", "食鹽", "小蘇打粉"], answer: 0 },
  { group: "單元4 U4-活動一", unit: "單元4｜活動一：辨認與溶解", question: "下列哪一組廚房材料放入水中後，都「能完全溶解」？", options: ["砂糖、食鹽、小蘇打粉、檸檬酸", "砂糖、食鹽、黑胡椒粒", "黑胡椒粒、沙子、食鹽", "檸檬酸、黑胡椒粒、小蘇打粉"], answer: 0 },
  { group: "單元4 U4-活動一", unit: "單元4｜活動一：辨認與溶解", question: "下列哪一項「不是」生活中應用溶解的例子？", options: ["用磁鐵吸起掉落的迴紋針", "煮湯加入食鹽讓湯變鹹", "在紅茶中加入砂糖讓紅茶變甜", "將洗衣粉溶解在水中清洗衣物"], answer: 0 },
  { group: "單元4 U4-活動一", unit: "單元4｜活動一：辨認與溶解", question: "如果想把混在一起的「食鹽和沙子」分離開來，利用溶解特性應該怎麼做？", options: ["先加水讓食鹽溶解，再用過濾法把沙子濾出來", "先用眼睛看顏色慢慢挑", "直接放到陽光下吹風", "用磁鐵去吸食鹽"], answer: 0 },
  { group: "單元4 U4-活動二", unit: "單元4｜活動二：增加溶解的量", question: "在「固定水量」下一直加入食鹽攪拌，食鹽的溶解量會怎樣？", options: ["溶解量是有限的，達到上限後就無法再溶解更多", "只要一直攪拌就能無限溶解下去", "加入的食鹽會自己蒸發不見", "水會變得越來越少"], answer: 0 },
  { group: "單元4 U4-活動二", unit: "單元4｜活動二：增加溶解的量", question: "當杯子裡的食鹽已經「無法再溶解」、杯底有食鹽沉澱時，下列哪個方法「能」讓更多食鹽溶解？", options: ["增加水量或提高水溫", "一直把杯子拿起來搖晃但都不加水", "把水放進冰箱降溫", "再多加一匙砂糖進去"], answer: 0 },
  { group: "單元4 U4-活動二", unit: "單元4｜活動二：增加溶解的量", question: "「水溫」會怎麼影響大多數物質在水中溶解的量？", options: ["水溫越高，物質在水中溶解的量越多", "水溫越低，物質在水中溶解的量越多", "水溫完全不會影響溶解的量", "熱水不能溶解任何物質"], answer: 0 },
  { group: "單元4 U4-活動二", unit: "單元4｜活動二：增加溶解的量", question: "想要比較「溫度和水量」誰能溶解較多食鹽，做實驗時如果只改變「水溫」，要保持什麼條件相同？", options: ["水量要一樣多（固定水量）", "水量要一杯多一杯少", "兩杯水必須不同顏色", "一杯用食鹽一杯用砂糖"], answer: 0 },
  { group: "單元4 U4-活動二", unit: "單元4｜活動二：增加溶解的量", question: "在兩杯「一樣多」的水中，分別用冷水與熱水溶解食鹽，哪一杯通常能溶解較多的食鹽？", options: ["熱水", "冷水", "兩杯溶解的量永遠完全一樣", "兩杯都無法溶解"], answer: 0 },
  { group: "單元4 U4-活動二", unit: "單元4｜活動二：增加溶解的量", question: "如果不想加熱提高水溫，還有什麼方法可以增加食鹽在水中的溶解量？", options: ["增加水量", "減少水量", "改用比較大的湯匙", "換一個比較高的杯子但水量不變"], answer: 0 },
  { group: "單元4 U4-活動三", unit: "單元4｜活動三：水溶液的酸鹼", question: "只利用五官感官（看顏色、聞氣味），「能不能」準確辨別所有水溶液的酸鹼性？", options: ["無法準確辨別，需要利用指示劑測試", "可以，看透明的就是酸性", "可以，無色的一定是中性", "可以，直接用嘴巴嘗最準確"], answer: 0 },
  { group: "單元4 U4-活動三", unit: "單元4｜活動三：水溶液的酸鹼", question: "課本實驗中，我們使用哪一種天然植物汁液來分辨水溶液的酸鹼？", options: ["紫色高麗菜汁", "柳橙汁", "西瓜汁", "檸檬汁"], answer: 0 },
  { group: "單元4 U4-活動三", unit: "單元4｜活動三：水溶液的酸鹼", question: "將「紫色高麗菜汁」加入「酸性水溶液」後，顏色會變成什麼顏色？", options: ["偏紅色", "偏藍綠色", "維持原本的紫色不變", "變成黑色"], answer: 0 },
  { group: "單元4 U4-活動三", unit: "單元4｜活動三：水溶液的酸鹼", question: "將「紫色高麗菜汁」加入「中性水溶液」後，顏色會怎麼變化？", options: ["顏色不變（呈紫色）", "變成偏紅色", "變成偏藍綠色", "變成無色透明"], answer: 0 },
  { group: "單元4 U4-活動三", unit: "單元4｜活動三：水溶液的酸鹼", question: "將「紫色高麗菜汁」加入「鹼性水溶液」後，顏色會變成什麼顏色？", options: ["偏藍綠色", "偏紅色", "維持原本的紫色不變", "變成亮黃色"], answer: 0 },
  { group: "單元4 U4-活動三", unit: "單元4｜活動三：水溶液的酸鹼", question: "下列哪一組水溶液都屬於「酸性水溶液」（加入紫色高麗菜汁後偏紅色）？", options: ["醋、檸檬酸水", "食鹽水、砂糖水", "小蘇打水、食鹽水", "醋、小蘇打水"], answer: 0 },
  { group: "單元4 U4-活動三", unit: "單元4｜活動三：水溶液的酸鹼", question: "下列哪一組水溶液都屬於「中性水溶液」（加入紫色高麗菜汁後呈紫色不變）？", options: ["食鹽水、砂糖水", "醋、檸檬酸水", "小蘇打水、醋", "檸檬酸水、砂糖水"], answer: 0 },
  { group: "單元4 U4-活動三", unit: "單元4｜活動三：水溶液的酸鹼", question: "將紫色高麗菜汁滴入「小蘇打水」中，顏色變成偏藍綠色，代表小蘇打水是什麼性質？", options: ["鹼性水溶液", "酸性水溶液", "中性水溶液", "無法判斷"], answer: 0 },
  { group: "單元4 U4-活動三", unit: "單元4｜活動三：水溶液的酸鹼", question: "小明把紫色高麗菜汁加入一杯未知的透明液體後，液體變成「偏紅色」，這杯液體可能是下列哪一種？", options: ["醋或檸檬酸水", "食鹽水", "砂糖水", "小蘇打水"], answer: 0 }
];

// ================= 元素小精靈 SVG 圖庫（含一般火精靈與戴皇冠火精靈王） =================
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
  `,
  redBoss: `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <defs>
        <radialGradient id="fireBossGrad" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="45%" stop-color="#ef4444"/>
          <stop offset="100%" stop-color="#7f1d1d"/>
        </radialGradient>
      </defs>
      <path d="M50 16 L60 32 L78 24 L72 42 L88 52 L76 66 C78 84 65 95 50 95 C35 95 22 84 24 66 L12 52 L28 42 L22 24 L40 32 Z" fill="url(#fireBossGrad)" stroke="#facc15" stroke-width="2.5"/>
      <path d="M32 22 L36 8 L44 17 L50 5 L56 17 L64 8 L68 22 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.5" stroke-linejoin="round"/>
      <circle cx="50" cy="14" r="2" fill="#ef4444"/>
      <circle cx="38" cy="64" r="7" fill="#0f172a"/>
      <circle cx="62" cy="64" r="7" fill="#0f172a"/>
      <circle cx="40" cy="62" r="2.5" fill="#fde047"/>
      <circle cx="64" cy="62" r="2.5" fill="#fde047"/>
      <path d="M31 55 L45 59" stroke="#7f1d1d" stroke-width="3" stroke-linecap="round"/>
      <path d="M69 55 L55 59" stroke="#7f1d1d" stroke-width="3" stroke-linecap="round"/>
      <path d="M42 76 Q50 71 58 76" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>
  `
};

// ================= 內建網頁合成器音效與背景音樂 =================
class SoundFX {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.unlocked = false;
    this.bgmTimer = null;
    this.bgmStep = 0;
    this.isBgmPlaying = false;
    this.currentTempo = 250;
  }

  init() {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (!this.ctx) return;
      if (this.ctx.state === "suspended") this.ctx.resume();
      if (!this.unlocked) {
        const buffer = this.ctx.createBuffer(1, 1, 22050);
        const source = this.ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(this.ctx.destination);
        source.start(0);
        this.unlocked = true;
      }
    } catch (e) {}
  }

  playTone(freq, type, duration, delay = 0, vol = 0.25) {
    if (!this.enabled || !freq) return;
    this.init();
    if (!this.ctx) return;
    try {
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
    } catch (e) {}
  }

  startBgm(tempo = 250) {
    this.stopBgm();
    this.isBgmPlaying = true;
    this.currentTempo = tempo;
    if (!this.enabled) return;
    this.init();

    const melody = [
      [523.25, 130.81], [0, 0], [659.25, 130.81], [783.99, 0],
      [659.25, 174.61], [523.25, 0], [587.33, 174.61], [659.25, 0],
      [698.46, 196.00], [0, 0], [659.25, 196.00], [587.33, 0],
      [523.25, 130.81], [587.33, 0], [659.25, 196.00], [0, 0]
    ];

    this.bgmTimer = setInterval(() => {
      if (!this.enabled || !this.isBgmPlaying || state.isPaused) return;
      const [lead, bass] = melody[this.bgmStep % melody.length];
      if (lead > 0) this.playTone(lead, "triangle", 0.2, 0, 0.042);
      if (bass > 0) this.playTone(bass, "sine", 0.22, 0, 0.052);
      this.bgmStep += 1;
    }, tempo);
  }

  setBgmFast(isFast) {
    const targetTempo = isFast ? 185 : 250;
    if (this.isBgmPlaying && this.currentTempo !== targetTempo) {
      this.startBgm(targetTempo);
    }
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

// ================= 遊戲狀態與核心參數 =================
const PARRY_WINDOW_MS = 2500;
const BASE_DAMAGE = 20;
const PARRY_COUNTER_DAMAGE = 10;

const state = {
  maxHp: 200,
  selectedUnit: "ALL",
  gameMode: "board",
  isPlaying: false,
  isPaused: false,
  homeConfirmTimer: null,
  botTimer: null,
  botChargeRaf: null,
  botIntervalMs: 10000,
  botChargeElapsed: 0,
  botLastTick: 0,
  wrongLogs: [],
  players: {
    blue: { hp: 200, combo: 0, locked: false, currentQ: null },
    red: { hp: 200, combo: 0, locked: false, currentQ: null }
  },
  pendingAttack: null,
  usedIndices: { blue: [], red: [] }
};

function isSoloMode() {
  return state.gameMode === "solo-easy" || state.gameMode === "solo-boss";
}

function bindTap(el, handler) {
  if (!el) return;
  let lastTap = 0;
  const trigger = (e) => {
    const now = Date.now();
    if (now - lastTap < 250) return;
    lastTap = now;
    handler(e);
  };
  el.addEventListener("click", trigger);
  el.addEventListener("touchend", (e) => {
    e.preventDefault();
    trigger(e);
  }, { passive: false });
}

function getFilteredQuestionBank() {
  if (state.selectedUnit === "ALL") return BUILTIN_QUESTIONS;
  const filtered = BUILTIN_QUESTIONS.filter((q) => `${q.group} ${q.unit}`.includes(state.selectedUnit));
  return filtered.length > 0 ? filtered : BUILTIN_QUESTIONS;
}

function initApp() {
  document.getElementById("preview-blue").innerHTML = SPRITES.blue;
  document.getElementById("preview-red").innerHTML = SPRITES.red;
  document.getElementById("sprite-blue").innerHTML = SPRITES.blue;
  document.getElementById("sprite-red").innerHTML = SPRITES.red;

  document.addEventListener("touchstart", () => sfx.init(), { once: true });
  document.addEventListener("pointerdown", () => sfx.init(), { once: true });

  document.querySelectorAll("#unit-filters .filter-btn").forEach((btn) => {
    bindTap(btn, () => {
      sfx.init();
      document.querySelectorAll("#unit-filters .filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.selectedUnit = btn.dataset.unit;
    });
  });

  document.querySelectorAll("#hp-options .pill-btn").forEach((btn) => {
    bindTap(btn, () => {
      sfx.init();
      document.querySelectorAll("#hp-options .pill-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.maxHp = parseInt(btn.dataset.hp, 10);
    });
  });

  bindTap(document.getElementById("start-board-mode"), () => startGame("board"));
  bindTap(document.getElementById("start-ipad-mode"), () => startGame("ipad"));
  bindTap(document.getElementById("start-solo-easy"), () => startGame("solo-easy"));
  bindTap(document.getElementById("start-solo-boss"), () => startGame("solo-boss"));

  const btnSound = document.getElementById("btn-sound");
  bindTap(btnSound, () => {
    sfx.enabled = !sfx.enabled;
    btnSound.textContent = sfx.enabled ? "🔊 音效：開" : "🔇 音效：關";
    if (sfx.enabled) {
      sfx.attack();
      if (state.isPlaying && !state.isPaused) sfx.startBgm(sfx.currentTempo);
    } else {
      sfx.stopBgm();
    }
  });

  bindTap(document.getElementById("btn-pause"), () => togglePause(true));
  bindTap(document.getElementById("btn-resume"), () => togglePause(false));

  const btnHome = document.getElementById("btn-home");
  bindTap(btnHome, () => {
    if (btnHome.dataset.confirm === "1") {
      resetHomeBtn();
      returnToLobby();
    } else {
      btnHome.dataset.confirm = "1";
      btnHome.textContent = "⚠️ 再按一次回大廳";
      btnHome.style.borderColor = "#f59e0b";
      btnHome.style.color = "#fde047";
      state.homeConfirmTimer = setTimeout(resetHomeBtn, 3000);
    }
  });

  bindTap(document.getElementById("btn-back-lobby"), returnToLobby);
  bindTap(document.getElementById("btn-rematch"), () => startGame(state.gameMode));
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

function resetHomeBtn() {
  const btnHome = document.getElementById("btn-home");
  clearTimeout(state.homeConfirmTimer);
  btnHome.dataset.confirm = "0";
  btnHome.textContent = "🏠 回大廳";
  btnHome.style.borderColor = "";
  btnHome.style.color = "";
}

function togglePause(pauseState) {
  if (!state.isPlaying) return;
  state.isPaused = pauseState;
  document.getElementById("pause-overlay").classList.toggle("hidden", !pauseState);

  if (pauseState) {
    if (state.pendingAttack) {
      clearTimeout(state.pendingAttack.timerId);
      cancelAnimationFrame(state.pendingAttack.rafId);
      state.pendingAttack.pausedRemaining = Math.max(
        300,
        PARRY_WINDOW_MS - (performance.now() - state.pendingAttack.startTime)
      );
    }
  } else {
    state.botLastTick = performance.now();
    if (state.pendingAttack && state.pendingAttack.pausedRemaining) {
      const { defender, pausedRemaining } = state.pendingAttack;
      state.pendingAttack.startTime = performance.now() - (PARRY_WINDOW_MS - pausedRemaining);
      const barFill = document.getElementById(`parry-fill-${defender}`);

      const updateBar = (now) => {
        if (!state.pendingAttack || state.pendingAttack.defender !== defender || state.isPaused) return;
        const elapsed = now - state.pendingAttack.startTime;
        const pct = Math.max(0, 100 - (elapsed / PARRY_WINDOW_MS) * 100);
        barFill.style.width = `${pct}%`;
        if (pct > 0) state.pendingAttack.rafId = requestAnimationFrame(updateBar);
      };

      state.pendingAttack.rafId = requestAnimationFrame(updateBar);
      state.pendingAttack.timerId = setTimeout(() => resolvePendingDamage(), pausedRemaining);
    }
  }
}

function switchScreen(screenId) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
  const isBattle = screenId === "battle-screen";
  document.getElementById("btn-home").classList.toggle("hidden", !isBattle);
  document.getElementById("btn-pause").classList.toggle("hidden", !isBattle);
}

function returnToLobby() {
  clearPendingAttack();
  stopBotLoop();
  sfx.stopBgm();
  state.isPlaying = false;
  state.isPaused = false;
  document.getElementById("pause-overlay").classList.add("hidden");
  resetHomeBtn();
  switchScreen("lobby-screen");
}

function stopBotLoop() {
  if (state.botTimer) clearInterval(state.botTimer);
  if (state.botChargeRaf) cancelAnimationFrame(state.botChargeRaf);
  state.botTimer = null;
  state.botChargeRaf = null;
}

function startBotLoop() {
  stopBotLoop();
  state.botIntervalMs = state.gameMode === "solo-boss" ? 6000 : 10000;
  state.botChargeElapsed = 0;
  state.botLastTick = performance.now();
  const accuracy = state.gameMode === "solo-boss" ? 0.95 : 0.80;
  const chargeFill = document.getElementById("bot-charge-fill");
  const msgEl = document.getElementById("bot-status-msg");

  const tick = (now) => {
    if (!state.isPlaying || !isSoloMode()) return;
    if (!state.isPaused && !state.players.red.locked) {
      const dt = now - state.botLastTick;
      state.botChargeElapsed += dt;
      const pct = Math.min(100, (state.botChargeElapsed / state.botIntervalMs) * 100);
      if (chargeFill) chargeFill.style.width = `${pct}%`;

      if (msgEl) {
        if (pct > 75) {
          msgEl.textContent = state.gameMode === "solo-boss" ? "⚠️ 警告！火精靈王即將狂攻！" : "⚠️ 小火精靈準備出招了！";
        } else {
          msgEl.textContent = state.gameMode === "solo-boss" ? "👑 火精靈王正在高速蓄力..." : "🔥 小火精靈正在慢慢讀題...";
        }
      }

      if (state.botChargeElapsed >= state.botIntervalMs) {
        state.botChargeElapsed = 0;
        if (chargeFill) chargeFill.style.width = "0%";
        triggerBotAction(accuracy);
      }
    }
    state.botLastTick = now;
    state.botChargeRaf = requestAnimationFrame(tick);
  };

  state.botChargeRaf = requestAnimationFrame(tick);
}

function startGame(mode) {
  sfx.init();
  clearPendingAttack();
  stopBotLoop();
  resetHomeBtn();

  state.gameMode = mode;
  state.isPlaying = true;
  state.isPaused = false;
  state.wrongLogs = [];
  document.getElementById("pause-overlay").classList.add("hidden");

  const container = document.getElementById("players-container");
  container.classList.toggle("ipad-mode", mode === "ipad");

  const solo = isSoloMode();
  document.getElementById("q-box-red").classList.toggle("hidden", solo);
  document.getElementById("options-red").classList.toggle("hidden", solo);
  document.getElementById("bot-status-panel").classList.toggle("hidden", !solo);

  const redTitle = document.getElementById("red-team-title");
  const redSpriteEl = document.getElementById("sprite-red");
  const botIcon = document.getElementById("bot-status-icon");

  if (mode === "solo-easy") {
    redTitle.innerHTML = `🔥 小火精靈 (10秒) <span class="combo-tag" id="combo-red"></span>`;
    redSpriteEl.innerHTML = SPRITES.red;
    botIcon.textContent = "🔥";
  } else if (mode === "solo-boss") {
    redTitle.innerHTML = `👑 火精靈王 (6秒) <span class="combo-tag" id="combo-red"></span>`;
    redSpriteEl.innerHTML = SPRITES.redBoss;
    botIcon.textContent = "👑";
  } else {
    redTitle.innerHTML = `🔴 陽光火精靈 <span class="combo-tag" id="combo-red"></span>`;
    redSpriteEl.innerHTML = SPRITES.red;
  }

  ["blue", "red"].forEach((team) => {
    state.players[team] = { hp: state.maxHp, combo: 0, locked: false, currentQ: null };
    state.usedIndices[team] = [];
    const cdEl = document.getElementById(`cd-${team}`);
    cdEl.classList.add("hidden");
    document.getElementById(`parry-alert-${team}`).classList.add("hidden");
    document.getElementById(`sweat-${team}`).classList.add("hidden");
    updateHpUI(team);
    updateComboUI(team);
    loadNextQuestion(team);
  });

  if (solo) startBotLoop();

  switchScreen("battle-screen");
  sfx.startBgm(mode === "solo-boss" ? 210 : 250);
}

function triggerBotAction(accuracy) {
  const qObj = state.players.red.currentQ;
  if (!qObj) return;
  const isBotCorrect = Math.random() < accuracy;

  const targetIdx = isBotCorrect
    ? qObj.shuffledOptions.findIndex((o) => o.isCorrect)
    : qObj.shuffledOptions.findIndex((o) => !o.isCorrect);

  if (targetIdx !== -1) {
    const fakeBtn = document.createElement("button");
    handleAnswer("red", targetIdx, qObj.shuffledOptions[targetIdx].text, fakeBtn);
  }
}

function formatQuestionWithHighlights(text) {
  const keywords = [
    "不會", "無法", "不能", "沒有", "不是", "絕對不能",
    "垂直壓入", "停止壓", "錯誤", "正確", "下降", "上升",
    "完全溶解", "偏紅色", "偏藍綠色", "紫色", "有限", "越高", "有氣味"
  ];
  let escaped = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  keywords.forEach((kw) => {
    const regex = new RegExp(kw, "g");
    escaped = escaped.replace(regex, `<span class="kw-highlight">${kw}</span>`);
  });
  return escaped;
}

function getRandomQuestion(team) {
  const bank = getFilteredQuestionBank();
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

  const pairedOptions = rawQ.options.map((opt, idx) => ({
    text: opt,
    isCorrect: idx === rawQ.answer
  }));

  for (let i = pairedOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairedOptions[i], pairedOptions[j]] = [pairedOptions[j], pairedOptions[i]];
  }

  const correctOptionObj = pairedOptions.find((o) => o.isCorrect);

  state.players[team].currentQ = {
    unit: rawQ.unit,
    question: rawQ.question,
    shuffledOptions: pairedOptions,
    correctText: correctOptionObj ? correctOptionObj.text : ""
  };

  document.getElementById(`q-unit-${team}`).textContent = `📘 ${rawQ.unit}`;
  document.getElementById(`q-text-${team}`).innerHTML = formatQuestionWithHighlights(rawQ.question);

  const grid = document.getElementById(`options-${team}`);
  grid.innerHTML = "";

  pairedOptions.forEach((optObj, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "opt-btn";
    btn.textContent = optObj.text;
    bindTap(btn, () => {
      if (isSoloMode() && team === "red") return;
      handleAnswer(team, index, optObj.text, btn);
    });
    grid.appendChild(btn);
  });
}

function handleAnswer(team, selectedIndex, selectedText, btnElement) {
  if (!state.isPlaying || state.isPaused || state.players[team].locked) return;

  const qObj = state.players[team].currentQ;
  const chosen = qObj.shuffledOptions[selectedIndex];
  const isCorrect = chosen ? chosen.isCorrect : false;

  if (!isCorrect) {
    sfx.wrong();
    if (btnElement) btnElement.classList.add("wrong-flash");
    state.players[team].combo = 0;
    updateComboUI(team);

    if (!state.wrongLogs.some((item) => item.question === qObj.question)) {
      const botName = state.gameMode === "solo-boss" ? "👑火精靈王" : "🔥小火精靈";
      state.wrongLogs.push({
        teamLabel: team === "blue" ? "🔵藍隊" : (isSoloMode() ? botName : "🔴紅隊"),
        question: qObj.question,
        correctAnswer: qObj.correctText
      });
    }

    triggerCooldown(team, 1800, qObj.correctText);
    return;
  }

  if (btnElement) btnElement.classList.add("correct-flash");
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

  showFloatingText(team, bonus > 0 ? `連擊蓄力！(${damage})` : `出招！(2.5秒防禦窗)`);
  startDefenseWindow(team, opponent, damage);

  setTimeout(() => loadNextQuestion(team), 250);
}

function startDefenseWindow(attacker, defender, damage) {
  clearPendingAttack();

  const alertBox = document.getElementById(`parry-alert-${defender}`);
  const barFill = document.getElementById(`parry-fill-${defender}`);
  alertBox.classList.remove("hidden");
  barFill.style.width = "100%";

  const startTime = performance.now();

  const updateBar = (now) => {
    if (!state.pendingAttack || state.pendingAttack.defender !== defender || state.isPaused) return;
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

function applyDamage(targetTeam, amount) {
  if (!state.isPlaying) return;
  state.players[targetTeam].hp = Math.max(0, state.players[targetTeam].hp - amount);
  updateHpUI(targetTeam);

  const isLowHp =
    state.players.blue.hp <= state.maxHp * 0.35 ||
    state.players.red.hp <= state.maxHp * 0.35;

  document.getElementById("sweat-blue").classList.toggle("hidden", state.players.blue.hp > state.maxHp * 0.35);
  document.getElementById("sweat-red").classList.toggle("hidden", state.players.red.hp > state.maxHp * 0.35);
  sfx.setBgmFast(isLowHp);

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

function triggerCooldown(team, ms, correctText) {
  state.players[team].locked = true;
  const overlay = document.getElementById(`cd-${team}`);

  if (isSoloMode() && team === "red") {
    overlay.innerHTML = `<div>💫 魔王算錯破防中！</div><div style="font-size:0.9rem; color:#fde047;">快趁現在攻擊！</div>`;
  } else {
    overlay.innerHTML = `<div>❄️ 猜錯破防中（無法防禦）</div><div style="font-size:0.9rem; color:#4ade80; margin-top:4px;">💡 正解：${correctText}</div>`;
  }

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
  stopBotLoop();
  sfx.stopBgm();
  state.isPlaying = false;
  sfx.win();

  const titleEl = document.getElementById("winner-title");
  if (winnerTeam === "blue") {
    titleEl.textContent = state.gameMode === "solo-boss"
      ? "🏆 傳說誕生！擊敗了火精靈王！"
      : "🔵 磁力水精靈 獲勝！";
    titleEl.style.color = "#38bdf8";
  } else {
    if (state.gameMode === "solo-boss") {
      titleEl.textContent = "👑 火精靈王 獲勝！";
    } else if (state.gameMode === "solo-easy") {
      titleEl.textContent = "🔥 小火精靈 獲勝！";
    } else {
      titleEl.textContent = "🔴 陽光火精靈 獲勝！";
    }
    titleEl.style.color = "#fb923c";
  }

  document.getElementById("winner-stats").textContent =
    `對戰規模：${state.maxHp} HP｜冷靜讀題、避免破防是致勝關鍵！`;

  const reviewListEl = document.getElementById("wrong-review-list");
  if (state.wrongLogs.length === 0) {
    reviewListEl.innerHTML = `<div class="wrong-item" style="color: #4ade80; text-align: center;">🎉 太厲害了！本局雙方零答錯，全數精準命中！</div>`;
  } else {
    reviewListEl.innerHTML = state.wrongLogs
      .map(
        (log, i) => `
        <div class="wrong-item">
          <div><strong>${i + 1}. [${log.teamLabel}曾答錯]</strong> ${log.question}</div>
          <div>👉 正確答案：<span class="wrong-ans-tag">${log.correctAnswer}</span></div>
        </div>`
      )
      .join("");
  }

  setTimeout(() => switchScreen("result-screen"), 600);
}
