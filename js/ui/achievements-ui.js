// ---- ACHIEVEMENTS / CHALLENGES & TOASTS (v5.36) ----
const ACHIEVEMENTS = [
  { id: 'first_run',       icon: '🎮', name: 'Primera Expedición',   desc: 'Juega tu primera partida.',                  reward: 2,  check: (s) => (s.stats.runs || 0) >= 1 },
  { id: 'kills_100',       icon: '🪳', name: 'Exterminador',         desc: 'Aplasta 100 cucarachas en total.',           reward: 5,  check: (s) => (s.stats.totalKills || 0) >= 100 },
  { id: 'kills_500',       icon: '🔥', name: 'Plaga Controlada',     desc: 'Aplasta 500 cucarachas en total.',           reward: 12, check: (s) => (s.stats.totalKills || 0) >= 500 },
  { id: 'w1_clear',        icon: '🏆', name: 'Amo del Nido',         desc: 'Completa la Región I (20 niveles).',         reward: 10, check: (s) => (s.bestStage[1] || 0) >= 20 },
  { id: 'w2_clear',        icon: '🌋', name: 'Señor de la Ceniza',   desc: 'Completa la Región II (20 niveles).',        reward: 20, check: (s) => (s.bestStage[2] || 0) >= 20 },
  { id: 'w3_clear',        icon: '❄️', name: 'Campeón de Escarcha',  desc: 'Completa la Región III (20 niveles).',       reward: 35, check: (s) => (s.bestStage[3] || 0) >= 20 },
  { id: 'w4_clear',        icon: '☣️', name: 'Señor de la Ciénaga',  desc: 'Completa la Región IV (20 niveles).',        reward: 45, check: (s) => (s.bestStage[4] || 0) >= 20 },
  { id: 'w5_clear',        icon: '⚙️', name: 'Maestro de la Forja',  desc: 'Completa la Región V (20 niveles).',         reward: 60, check: (s) => (s.bestStage[5] || 0) >= 20 },
  { id: 'w6_clear',        icon: '🌘', name: 'Soberano del Eclipse', desc: 'Completa la Región VI (20 niveles).',        reward: 75, check: (s) => (s.bestStage[6] || 0) >= 20 },
  { id: 'w7_clear',        icon: '🌌', name: 'Viajero Estelar',      desc: 'Completa la Región VII (20 niveles).',       reward: 95, check: (s) => (s.bestStage[7] || 0) >= 20 },
  { id: 'w8_clear',        icon: '👑', name: 'Cima del Destino',     desc: 'Completa la Región VIII (20 niveles).',      reward: 130,check: (s) => (s.bestStage[8] || 0) >= 20 },
  { id: 'master_160',      icon: '🌟', name: 'Conquistador Total',   desc: 'Completa las 8 regiones (160 niveles).',     reward: 200,check: (s) => [1,2,3,4,5,6,7,8].every((i) => (s.bestStage[i] || 0) >= 20) },
  { id: 'bestiary_full',   icon: '📖', name: 'Enciclopedia Viva',    desc: 'Descubre las 44 entradas del Bestiario.',    reward: 100,check: (s) => typeof BESTIARY_ENTRIES !== 'undefined' && BESTIARY_ENTRIES.every((b) => ((s.stats.killsByType || {})[b.type] || 0) > 0) },
  { id: 'colossus_slayer', icon: '⚔️', name: 'Destructor del Coloso',desc: 'Derrota al Coloso de la Forja (Boss Test).', reward: 15, check: (s) => (s.stats.colossusKills || 0) >= 1 },
  { id: 'score_50k',       icon: '⭐', name: 'Leyenda Arcade',       desc: 'Alcanza 50,000 puntos en una partida.',      reward: 8,  check: (s) => (s.stats.bestScore || 0) >= 50000 },
  { id: 'rich_100',        icon: '🪙', name: 'Coleccionista',        desc: 'Llega a tener 100 monedas a la vez.',        reward: 10, check: (s) => (s.stats.maxCoins || 0) >= 100 },
];

let achToastTimer = null;
function showAchToast(title, sub) {
  const toast = document.getElementById('ach-toast');
  if (!toast) return;
  const tEl = document.getElementById('ach-toast-title');
  const sEl = document.getElementById('ach-toast-sub');
  if (tEl) tEl.textContent = title;
  if (sEl) sEl.textContent = sub;
  toast.classList.remove('hidden');
  toast.classList.add('show');
  clearTimeout(achToastTimer);
  achToastTimer = setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.classList.add('hidden'), 260);
  }, 3400);
}

function checkAchievements(notify = true) {
  if (!save.achievements) save.achievements = {};
  if (!save.stats) save.stats = defaultSave().stats;
  let unlockedAny = false;
  for (const a of ACHIEVEMENTS) {
    if (save.achievements[a.id]) continue;
    if (a.check(save)) {
      save.achievements[a.id] = true;
      save.coins = (save.coins || 0) + a.reward;
      if (save.coins > (save.stats.maxCoins || 0)) save.stats.maxCoins = save.coins;
      unlockedAny = true;
      if (notify) showAchToast(`${a.icon} LOGRO: ${a.name}`, `+${a.reward} 🪙 de recompensa`);
    }
  }
  if (unlockedAny) {
    persistSave();
    renderAchievements();
  }
}

function renderAchievements() {
  const grid = document.getElementById('ach-grid');
  const summary = document.getElementById('ach-summary');
  if (!grid) return;
  const unlockedCount = ACHIEVEMENTS.filter((a) => save.achievements && save.achievements[a.id]).length;
  if (summary) {
    summary.innerHTML = `
      <span class="snes-box map-stat-pill">🏆 ${unlockedCount}/${ACHIEVEMENTS.length}</span>
      <span class="snes-box map-stat-pill">🪳 ${save.stats?.totalKills || 0}</span>
      <span class="snes-box map-stat-pill">⭐ ${(save.stats?.bestScore || 0).toLocaleString()}</span>
      <span class="snes-box map-stat-pill">🎮 ${save.stats?.runs || 0}</span>
    `;
  }
  grid.innerHTML = ACHIEVEMENTS.map((a) => {
    const done = !!(save.achievements && save.achievements[a.id]);
    return `
      <div class="ach-card ${done ? 'unlocked' : 'locked'}">
        <div class="ach-icon">${a.icon}</div>
        <div class="ach-info">
          <div class="ach-name">${a.name}</div>
          <div class="ach-desc">${a.desc}</div>
        </div>
        <div class="ach-reward">${done ? '✓' : `+${a.reward} 🪙`}</div>
      </div>
    `;
  }).join('');
}

const achievementsScreen = document.getElementById('achievements-screen');
const menuAchievementsBtn = document.getElementById('menu-achievements-btn');
const achBackBtn = document.getElementById('ach-back-btn');

if (menuAchievementsBtn) {
  menuAchievementsBtn.addEventListener('click', () => {
    if (window.sound) window.sound.init();
    checkAchievements(false);
    renderAchievements();
    if (achievementsScreen) achievementsScreen.classList.remove('hidden');
  });
}
if (achBackBtn) {
  achBackBtn.addEventListener('click', () => {
    if (achievementsScreen) achievementsScreen.classList.add('hidden');
  });
}
