const form = document.querySelector('#minute-form');
const minuteInput = document.querySelector('#minute');
const result = document.querySelector('#result');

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

function renderJudgement() {
  const judgement = judgeMinute(minuteInput.value);
  if (!judgement) {
    result.className = 'result waiting';
    result.innerHTML = '<span class="result-label">入力エラー</span><strong>0以上の整数を入力</strong><small>ゲーム内経過時間の「分」に対応しています</small>';
    return;
  }
  const calm = judgement.state === '穏やか';
  result.className = `result ${calm ? 'calm' : 'aggressive'}`;
  result.innerHTML = `<span class="result-label">判定結果</span><strong>${judgement.state}</strong><small>${judgement.minute} mod 4 = ${judgement.remainder}</small>`;
}

form.addEventListener('submit', (event) => { event.preventDefault(); renderJudgement(); });
minuteInput.addEventListener('input', () => { if (minuteInput.value !== '') renderJudgement(); });
