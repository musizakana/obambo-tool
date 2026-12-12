const minuteInput = document.querySelector('#minute');
const obamboCard = document.querySelector('#obambo-card');
const obamboResult = document.querySelector('#obambo-result');

// Render each embedded sheet at a desktop-sized viewport, then scale it down to
// the available panel width. This keeps the source site's three-card columns.
const SHEET_VIEWPORT_WIDTH = 1800;

function fitEmbeddedSheets() {
  document.querySelectorAll('.scaled-sheet').forEach((viewport) => {
    const frame = viewport.querySelector('iframe');
    const scale = viewport.clientWidth / SHEET_VIEWPORT_WIDTH;
    frame.style.width = `${SHEET_VIEWPORT_WIDTH}px`;
    frame.style.height = `${viewport.clientHeight / scale}px`;
    frame.style.transform = `scale(${scale})`;
  });
}

const sheetResizeObserver = new ResizeObserver(fitEmbeddedSheets);
document.querySelectorAll('.scaled-sheet').forEach((viewport) => sheetResizeObserver.observe(viewport));
window.addEventListener('load', fitEmbeddedSheets);

const mapExplorer = document.querySelector('#map-explorer');
const mapButtons = document.querySelectorAll('[data-map]');

function openMap(button) {
  const map = button.dataset.map;
  mapExplorer.src = `https://zero-network.net/phasmo-cheat-sheet/map-explorer/?share=${encodeURIComponent(map)}`;
  mapButtons.forEach((item) => item.classList.toggle('active', item === button));
}

mapButtons.forEach((button) => button.addEventListener('click', () => openMap(button)));
document.querySelector('[data-map="willow"]').classList.add('active');

function judgeMinute(rawMinute) {
  const minute = Number(rawMinute);
  if (!Number.isInteger(minute) || minute < 0) return null;
  const remainder = minute % 4;
  return { minute, remainder, state: remainder === 0 || remainder === 3 ? '穏やか' : '攻撃的' };
}

function renderObamboJudgement() {
  const judgement = judgeMinute(minuteInput.value);
  if (!judgement) {
    obamboCard.classList.remove('calm', 'aggressive');
    obamboResult.textContent = minuteInput.value === '' ? '未判定' : '入力エラー';
    return;
  }
  const calm = judgement.state === '穏やか';
  obamboCard.classList.toggle('calm', calm);
  obamboCard.classList.toggle('aggressive', !calm);
  obamboResult.textContent = judgement.state;
}

minuteInput.addEventListener('input', renderObamboJudgement);

let onryoCount = 0;
const onryoOutput = document.querySelector('#onryo-count');

function setOnryoCount(value) {
  onryoCount = Math.min(99, Math.max(0, value));
  onryoOutput.textContent = onryoCount;
}

document.querySelector('#onryo-minus').addEventListener('click', () => setOnryoCount(onryoCount - 1));
document.querySelector('#onryo-plus').addEventListener('click', () => setOnryoCount(onryoCount + 1));

const sanityForm = document.querySelector('#sanity-form');
const sanityResult = document.querySelector('#sanity-result');

function nonNegativeNumber(id) {
  const value = Number(document.querySelector(id).value);
  return Number.isFinite(value) && value >= 0 ? value : 0;
}

function selectedNumber(name) {
  return Number(document.querySelector(`input[name="${name}"]:checked`).value);
}

function calculateSanity() {
  const dark = nonNegativeNumber('#dark-time');
  const dim = nonNegativeNumber('#dim-time');
  const fireDark = nonNegativeNumber('#fire-dark-time');
  const fireDim = nonNegativeNumber('#fire-dim-time');
  const ghostEvents = Math.min(99, Math.floor(nonNegativeNumber('#ghost-events')));
  const mapRate = selectedNumber('map-size');
  const playerRate = selectedNumber('players');
  const fireRate = selectedNumber('fire-tier');

  const drain = dark * mapRate * playerRate
    + dim * mapRate * playerRate * 0.8
    + fireDark * mapRate * playerRate * fireRate
    + fireDim * mapRate * playerRate * fireRate * 0.8
    + 10 * ghostEvents;
  const result = Math.min(100, Math.max(0, 100 - drain));
  sanityResult.textContent = `${result.toFixed(1)}%`;
}

sanityForm.addEventListener('submit', (event) => {
  event.preventDefault();
  calculateSanity();
});
sanityForm.addEventListener('input', calculateSanity);
