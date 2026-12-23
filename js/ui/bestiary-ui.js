// ---- BESTIARY / ENCYCLOPEDIA (v5.38) ----
const BESTIARY_ENTRIES = [
  { type: 'w1_worker',   name: 'Obrera del Nido',       region: 'I',   icon: '🪳', boss: false },
  { type: 'w1_spitter',  name: 'Escupidor Ácido',       region: 'I',   icon: '🧪', boss: false },
  { type: 'w1_beetle',   name: 'Escarabajo Blindado',   region: 'I',   icon: '🪲', boss: false },
  { type: 'w1_bomber',   name: 'Bomba Viviente',        region: 'I',   icon: '💣', boss: false },
  { type: 'w1_brood',    name: 'Madre Incubadora',      region: 'I',   icon: '🥚', boss: false },
  { type: 'w1_sub1',     name: 'Capataz Coraza',        region: 'I',   icon: '👑', boss: true },
  { type: 'w1_sub2',     name: 'Reina de Ácido',        region: 'I',   icon: '☠️', boss: true },
  { type: 'w1_final',    name: 'Emperatriz Putrefacta', region: 'I',   icon: '🦠', boss: true },
  { type: 'w2_hound',    name: 'Sabueso de Ceniza',     region: 'II',  icon: '🔥', boss: false },
  { type: 'w2_skeleton', name: 'Escarabajo Óseo',       region: 'II',  icon: '💀', boss: false },
  { type: 'w2_knight',   name: 'Caballero Ceniza',      region: 'II',  icon: '🛡️', boss: false },
  { type: 'w2_pyro',     name: 'Piromante',             region: 'II',  icon: '☄️', boss: false },
  { type: 'w2_golem',    name: 'Gólem de Basalto',      region: 'II',  icon: '🪨', boss: false },
  { type: 'w2_sub1',     name: 'Verdugo del Osario',    region: 'II',  icon: '🪓', boss: true },
  { type: 'w2_sub2',     name: 'Guardián del Puente',   region: 'II',  icon: '⚔️', boss: true },
  { type: 'w2_sub3',     name: 'Inquisidor de la Llama',region: 'II',  icon: '🔱', boss: true },
  { type: 'w2_final',    name: 'Señor de la Ceniza',    region: 'II',  icon: '🌋', boss: true },
  { type: 'w3_acolyte',  name: 'Acólito Helado',        region: 'III', icon: '❄️', boss: false },
  { type: 'w3_stalker',  name: 'Acechador del Vacío',   region: 'III', icon: '👁️', boss: false },
  { type: 'w3_priest',   name: 'Sacerdote Sanador',     region: 'III', icon: '✨', boss: false },
  { type: 'w3_sentinel', name: 'Centinela Láser',       region: 'III', icon: '💠', boss: false },
  { type: 'w3_abom',     name: 'Abominación',           region: 'III', icon: '🧊', boss: false },
  { type: 'w3_final',    name: 'Soberano de Escarcha',  region: 'III', icon: '👑', boss: true },
  { type: 'w4_sub1',     name: 'Sapo de Esporas',       region: 'IV',  icon: '🐸', boss: true },
  { type: 'w4_sub2',     name: 'Tejedora del Fango',    region: 'IV',  icon: '🕸️', boss: true },
  { type: 'w4_sub3',     name: 'Verdugo Putrefacto',    region: 'IV',  icon: '🪓', boss: true },
  { type: 'w4_final',    name: 'Leviatán de la Ciénaga',region: 'IV',  icon: '☣️', boss: true },
  { type: 'w5_sub1',     name: 'Autómata de Bronce',    region: 'V',   icon: '🤖', boss: true },
  { type: 'w5_sub2',     name: 'Capataz de Vapor',      region: 'V',   icon: '🔥', boss: true },
  { type: 'w5_sub3',     name: 'Ingeniero del Crisol',  region: 'V',   icon: '🛠️', boss: true },
  { type: 'w5_final',    name: 'Emperador de Obsidiana',region: 'V',   icon: '⚙️', boss: true },
  { type: 'w6_sub1',     name: 'Centinela del Eclipse', region: 'VI',  icon: '🌘', boss: true },
  { type: 'w6_sub2',     name: 'Oráculo de Penumbra',   region: 'VI',  icon: '🔮', boss: true },
  { type: 'w6_sub3',     name: 'Heraldo del Ocaso',     region: 'VI',  icon: '🌓', boss: true },
  { type: 'w6_final',    name: 'Arconte del Eclipse',   region: 'VI',  icon: '☀️', boss: true },
  { type: 'w7_sub1',     name: 'Tejedor de Órbitas',    region: 'VII', icon: '🌀', boss: true },
  { type: 'w7_sub2',     name: 'Espectro de Nebulosa',  region: 'VII', icon: '👾', boss: true },
  { type: 'w7_sub3',     name: 'Devorador de Astros',   region: 'VII', icon: '☄️', boss: true },
  { type: 'w7_final',    name: 'Núcleo Singular',       region: 'VII', icon: '🌌', boss: true },
  { type: 'w8_sub1',     name: 'Paladín del Alba',      region: 'VIII',icon: '🛡️', boss: true },
  { type: 'w8_sub2',     name: 'Serafín de Ceniza',     region: 'VIII',icon: '🪽', boss: true },
  { type: 'w8_sub3',     name: 'Juez de la Cumbre',     region: 'VIII',icon: '⚖️', boss: true },
  { type: 'w8_final',    name: 'Soberano del Destino',  region: 'VIII',icon: '🏆', boss: true },
  { type: 'colossus_core', name: 'Coloso de la Forja',  region: 'RAID',icon: '⚙️', boss: true },
];

function renderBestiary() {
  const grid = document.getElementById('bestiary-grid');
  const summary = document.getElementById('bestiary-summary');
  if (!grid) return;
  const kMap = (save.stats && save.stats.killsByType) || {};
  const found = BESTIARY_ENTRIES.filter((b) => (kMap[b.type] || 0) > 0).length;
  if (summary) {
    summary.innerHTML = `<span class="snes-box map-stat-pill">📖 ${found}/${BESTIARY_ENTRIES.length}</span>`;
  }
  grid.innerHTML = BESTIARY_ENTRIES.map((b) => {
    const count = kMap[b.type] || 0;
    const seen = count > 0;
    return `
      <div class="bestiary-card ${seen ? 'seen' : 'unseen'} ${b.boss ? 'is-boss' : ''}">
        <div class="bestiary-icon">${seen ? b.icon : '❓'}</div>
        <div class="bestiary-info">
          <div class="bestiary-name">${seen ? b.name : '???'}</div>
          <div class="bestiary-meta">${b.boss ? 'JEFE' : 'ENEMIGO'} • REG. ${b.region}</div>
        </div>
        <div class="bestiary-count">${seen ? `×${count}` : '—'}</div>
      </div>
    `;
  }).join('');
}

const bestiaryScreen = document.getElementById('bestiary-screen');
const menuBestiaryBtn = document.getElementById('menu-bestiary-btn');
const bestiaryBackBtn = document.getElementById('bestiary-back-btn');
if (menuBestiaryBtn) {
  menuBestiaryBtn.addEventListener('click', () => {
    if (window.sound) window.sound.init();
    renderBestiary();
    if (bestiaryScreen) bestiaryScreen.classList.remove('hidden');
  });
}
if (bestiaryBackBtn) {
  bestiaryBackBtn.addEventListener('click', () => {
    if (bestiaryScreen) bestiaryScreen.classList.add('hidden');
  });
}
