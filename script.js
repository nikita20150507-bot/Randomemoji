// ====== CONFIG ======
const INTERVAL_MS = 2000;
const LEVELS = {
  elementary:  { size: 3, label: 'Elementary',   boardSizePx: 360, facesCap: 1 },
  intermediate:{ size: 5, label: 'Intermediate', boardSizePx: 480, facesCap: 3 }
};

// ---------- EMOJI POOLS (категории) ----------
// Разбили на Faces и Other для каждого уровня. В ранде мы соблюдаем facesCap.

const EMOJI = {
  elementary: {
    faces: [
      "😀","😃","😄","😁","🙂","😉","😊","😍","😎","🤓"
    ],
    other: [
      // animals (…)
      "🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐨","🐯","🦁","🐮","🐷","🐸","🐵","🦄",
      "🐔","🐣","🐤","🐥","🐢","🐠","🐟","🐬","🦋","🐞","🐝",
      // nature/weather
      "🌸","🌼","🌻","🌷","🌵","🌲","🌳","🌴","🌈","☀️","🌙","⭐","⚡","🔥","❄️","💧","🌊","☁️","🌧️","⛄",
      // food
      "🍎","🍏","🍊","🍋","🍌","🍉","🍇","🍓","🫐","🍑","🍍","🥝",
      "🍔","🍟","🍕","🌭","🥪","🍿","🍫","🍪","🧁","🍩","🍰","🥤",
      // sports / play
      "⚽","🏀","🏈","⚾","🎾","🏐","🏓","🏸","🥅","🥇","🏆","🎯","🎳","🎲","🎮","🧩",
      // school / objects / transport
      "📚","📖","📝","✏️","🖍️","🧮","📐","📏","🔤",
      "🎨","🎵","🎤","🎧","🎈","🎁","🧸","🪁",
      "🚗","🚌","🚲","✈️","🚀","🚂","⛵","🚁","🛴","🛵"
      // ~140+ other → вместе ≈150
    ]
  },
  intermediate: {
    faces: [
      "😀","😃","😄","😁","😆","😅","😂","🙂","🙃","😉","😊","😇","🥰","😍","🤩","😘",
      "😗","😙","😚","😋","😛","😜","🤪","😝","🫠","🤓","😎","🥳","🤗","🤔","🤨","😐",
      "😑","😶","😴","🤤","🤯","😬","🤥","🫢","😵‍💫","🤠","🥺"
    ],
    other: [
      // animals
      "🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐨","🐯","🦁","🐮","🐷","🐸","🐵","🦄",
      "🐔","🐣","🐤","🐥","🦆","🦉","🦇","🐢","🐍","🦎","🐙","🦑","🦐","🦞","🐠","🐟","🐬","🦈","🐳","🐋","🦕","🦖","🦋","🐞",
      // nature & places
      "🌸","🌼","🌻","🌷","🌵","🌲","🌳","🌴","🍁","🍂","🌈","☀️","🌙","⭐","⚡","🔥",
      "❄️","💧","🌊","☁️","🌧️","🌩️","🌪️","🌫️","🌍","🌎","🌏","🏔️","🏕️","🏖️","🏙️","🏰","🗽","🗼","⛩️",
      // food & drink
      "🍎","🍏","🍊","🍋","🍌","🍉","🍇","🍓","🫐","🍒","🍑","🍍","🥭","🥝","🥑","🍅",
      "🥕","🌽","🥦","🥔","🥐","🍞","🥖","🥨","🧇","🥞","🧀","🍗","🍖","🍔","🍟","🌭","🍕",
      "🌮","🌯","🥙","🍝","🍜","🍣","🍦","🍪","🍩","🍰","🧁","🍿",
      // sports & games
      "⚽","🏀","🏈","⚾","🎾","🏐","🏓","🏸","🥍","🏒","🥊","🥋","🎽","⛳","🎯","🎳","🏆","🥇","🥈","🥉","🎮","🕹️","🎲","♟️","🧩","🛹",
      // transport & tech
      "🚗","🚕","🚌","🚎","🚓","🚑","🚒","🚚","🚜","🚲","🛴","🛵","🏍️","🚂","✈️","🛫","🛬","🚀","🛸","⛵","🛶","🚁",
      "⌚","📱","💻","🖥️","🖨️","🎧","🎤","📷","🎥","🔭","🔬","🧪",
      // objects / misc
      "📚","📖","📝","✏️","🖍️","🧮","📐","📏","🔤","🎨","🧵","🧶","🪄","🧭","🧰","⚙️","🔑","💎","📦","🧹","🪣"
      // ~200+ other → вместе ≈250
    ]
  }
};

// ====== STATE ======
let currentLevel = 'elementary';
let gridSize = LEVELS[currentLevel].size;
let intervalId = null;
let countdownId = null;
let mode = 'auto'; // 'auto' | 'manual'
let emptyCells = [];
let roundPool = []; // предсобранный набор эмодзи для текущего раунда (без повторов)

// ====== ELEMENTS ======
const menuView = document.getElementById('menuView');
const gameView = document.getElementById('gameView');
const board = document.getElementById('board');
const countdownEl = document.getElementById('countdown');
const startBtn = document.getElementById('startBtn');
const manualBtn = document.getElementById('manualBtn');
const bwBtn = document.getElementById('bwBtn');
const modeHint = document.getElementById('modeHint');
const levelBadge = document.getElementById('levelBadge');
const backBtn = document.getElementById('backBtn');
const guideBtn = document.getElementById('guideBtn');
const guideModal = document.getElementById('guideModal');
const guideClose = document.getElementById('guideClose');

// ====== HELPERS ======
const shuffle = (arr) => arr.sort(()=>Math.random()-0.5);

function setBoardVars(){
  const bs = LEVELS[currentLevel].boardSizePx;
  const gs = LEVELS[currentLevel].size;
  document.documentElement.style.setProperty('--boardSize', bs + 'px');
  document.documentElement.style.setProperty('--gridSize', gs);
}

function showMenu(){
  stopAll();
  document.body.classList.remove('bw','manual');
  menuView.classList.add('active');
  gameView.classList.remove('active');
}

function startGame(level){
  currentLevel = level;
  gridSize = LEVELS[currentLevel].size;
  levelBadge.textContent = `Level: ${LEVELS[currentLevel].label}`;
  setBoardVars();
  menuView.classList.remove('active');
  gameView.classList.add('active');
  buildGrid();
}

// Собираем пул эмодзи на весь раунд: без повторов, с лимитом Faces
function prepareRoundPool(){
  const total = gridSize * gridSize;
  const cap = LEVELS[currentLevel].facesCap;

  const facesSrc = [...EMOJI[currentLevel].faces];
  const otherSrc  = [...EMOJI[currentLevel].other];

  shuffle(facesSrc);
  shuffle(otherSrc);

  const facesPick = facesSrc.slice(0, Math.min(cap, facesSrc.length, total));
  const remain = total - facesPick.length;
  const otherPick = otherSrc.slice(0, Math.min(remain, otherSrc.length));

  const combined = [...facesPick, ...otherPick];
  // если вдруг other не хватило — подстрахуемся остатком из лиц (почти нереально при наших объёмах)
  if (combined.length < total) {
    const need = total - combined.length;
    combined.push(...facesSrc.slice(facesPick.length, facesPick.length + need));
  }
  roundPool = shuffle(combined);
}

function buildGrid(){
  stopAll();
  document.body.classList.remove('manual');
  board.innerHTML = '';
  emptyCells = [];
  const total = gridSize * gridSize;

  for (let i=0;i<total;i++){
    const cell = document.createElement('button');
    cell.className = 'cell';
    cell.setAttribute('role','gridcell');
    cell.dataset.index = i;

    cell.addEventListener('click', ()=>onCellClick(cell));

    const check = document.createElement('div');
    check.className = 'check';
    check.textContent = '✓';
    cell.appendChild(check);

    board.appendChild(cell);
    emptyCells.push(i);
  }

  prepareRoundPool();              // <- собираем набор на этот раунд
  updateCountdownDisplay('—');
}

function clearGridToEmpty(){
  emptyCells = [];
  const cells = board.querySelectorAll('.cell');
  cells.forEach((cell, idx)=>{
    cell.classList.remove('filled','marked');
    const emoji = cell.querySelector('.emoji');
    if (emoji) emoji.remove();
    emptyCells.push(idx);
  });
  prepareRoundPool();              // новый раундовый пул и порядок
  updateCountdownDisplay('—');
}

function onCellClick(cell){
  const isFilled = cell.classList.contains('filled');

  if (mode === 'manual' && !isFilled) {
    placeEmojiInCell(cell);
    return;
  }
  if (isFilled) cell.classList.toggle('marked');
}

function nextEmojiFromPool(){
  return roundPool.length ? roundPool.pop() : null;
}

function placeEmojiInCell(cell){
  if (cell.classList.contains('filled')) return;
  const next = nextEmojiFromPool();
  if (!next) return; // пул исчерпан
  const span = document.createElement('span');
  span.className = 'emoji';
  span.textContent = next;
  cell.appendChild(span);
  cell.classList.add('filled');

  const idx = Number(cell.dataset.index);
  emptyCells = emptyCells.filter(i => i !== idx);
}

function autoFillTick(){
  if (emptyCells.length === 0) { stopAll(); return; }
  const randomIndex = emptyCells[Math.floor(Math.random()*emptyCells.length)];
  const cell = board.querySelector(`.cell[data-index="${randomIndex}"]`);
  placeEmojiInCell(cell);
  if (emptyCells.length === 0) { stopAll(); }
}

// ====== MODES ======
function startAutoMode(){
  mode = 'auto';
  startBtn.classList.add('primary');
  manualBtn.classList.remove('primary');
  modeHint.textContent = 'Auto: adds an emoji every 2s';

  // Всегда перезапуск с нуля
  stopAll();
  document.body.classList.remove('manual');
  buildGrid();
  startCountdown();
  intervalId = setInterval(autoFillTick, INTERVAL_MS);
}

function startManualMode(){
  mode = 'manual';
  manualBtn.classList.add('primary');
  startBtn.classList.remove('primary');
  modeHint.textContent = 'Manual: tap empty cells to add emojis';

  stopAll();
  document.body.classList.add('manual'); // скрыть таймер
  clearGridToEmpty();
}

function stopAll(){
  if (intervalId){ clearInterval(intervalId); intervalId = null; }
  if (countdownId){ clearInterval(countdownId); countdownId = null; }
}

function startCountdown(){
  let secondsLeft = Math.ceil(emptyCells.length * (INTERVAL_MS/1000));
  updateCountdownDisplay(formatSeconds(secondsLeft));
  countdownId = setInterval(()=>{
    secondsLeft--;
    if (secondsLeft <= 0 || emptyCells.length===0){
      updateCountdownDisplay('0:00');
      clearInterval(countdownId);
      countdownId = null;
      return;
    }
    updateCountdownDisplay(formatSeconds(secondsLeft));
  }, 1000);
}

function updateCountdownDisplay(text){ countdownEl.textContent = text; }
function formatSeconds(total){
  const m = Math.floor(total/60);
  const s = total%60;
  return `${m}:${s.toString().padStart(2,'0')}`;
}

// ====== UI WIRING ======
document.querySelectorAll('.menu-card').forEach(btn=>{
  btn.addEventListener('click', ()=> startGame(btn.dataset.level));
});
startBtn.addEventListener('click', startAutoMode);
manualBtn.addEventListener('click', startManualMode);
bwBtn.addEventListener('click', ()=>{
  const isOn = document.body.classList.toggle('bw');
  bwBtn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
});
backBtn.addEventListener('click', showMenu);

// Guide modal
function openGuide(){ guideModal.classList.add('show'); guideModal.setAttribute('aria-hidden','false'); }
function closeGuide(){ guideModal.classList.remove('show'); guideModal.setAttribute('aria-hidden','true'); }
guideBtn.addEventListener('click', openGuide);
guideClose.addEventListener('click', closeGuide);
guideModal.addEventListener('click', (e)=>{ if(e.target === guideModal) closeGuide(); });

// ====== INIT ======
showMenu();
setBoardVars();