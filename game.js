(() => {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  // 32-Bit HD widescreen resolution (960x540 native over 480x270 logical coordinates)
  const W = 480;
  const H = 270;
  const WALL = 18;
  const HD = 2;

  canvas.width = W * HD;
  canvas.height = H * HD;
  ctx.imageSmoothingEnabled = false;

  // ---- DOM ELEMENTS ----
  const crtOverlay = document.getElementById('crt-overlay');
  const hudEl = document.getElementById('hud');
  const hpFill = document.getElementById('hp-fill');
  const hpText = document.getElementById('hp-text');
  const dashFill = document.getElementById('dash-fill');
  const dashText = document.getElementById('dash-text');
  const worldLabel = document.getElementById('world-label');
  const worldNameEl = document.getElementById('world-name');
  const enemiesLeftEl = document.getElementById('enemies-left');
  const bossBarContainer = document.getElementById('boss-bar-container');
  const bossNameEl = document.getElementById('boss-name');
  const bossMetaEl = document.getElementById('boss-meta');
  const bossPipsEl = document.getElementById('boss-pips');
  const bossUnderfill = document.getElementById('boss-underfill');
  const bossFill = document.getElementById('boss-fill');
  const scoreText = document.getElementById('score-text');
  const hudCoinsText = document.getElementById('hud-coins-text');
  const comboBox = document.getElementById('combo-box');
  const comboText = document.getElementById('combo-text');
  const audioBtn = document.getElementById('audio-btn');
  const speedBtn = document.getElementById('speed-btn');
  const hudWeaponBadge = document.getElementById('hud-weapon-badge');
  const hudAegisBadge = document.getElementById('hud-aegis-badge');
  const buildBarEl = document.getElementById('build-bar');
  const hudBottomCenter = document.querySelector('.hud-bottom-center');
  const hudTopCenter = document.querySelector('.hud-top-center');

  // Touch & PWA elements (isolated to mobile)
  const isTouchMobile = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const mobileControlsEl = document.getElementById('mobile-controls');
  const touchMoveZone = document.getElementById('touch-move-zone');
  const touchMoveBase = document.getElementById('touch-move-base');
  const touchMoveKnob = document.getElementById('touch-move-knob');
  const touchShootBtn = document.getElementById('touch-shoot-btn');
  const touchDashBtn = document.getElementById('touch-dash-btn');
  const fullscreenBtn = document.getElementById('fullscreen-btn');
  const titleFullscreenBtn = document.getElementById('title-fullscreen-btn');
  const installOverlay = document.getElementById('install-overlay');
  const installAppBtn = document.getElementById('install-app-btn');
  const dismissInstallBtn = document.getElementById('dismiss-install-btn');
  const installHint = document.getElementById('install-hint');
  const titleInstallBtn = document.getElementById('title-install-btn');

  const waveBanner = document.getElementById('wave-banner');
  const bannerTitle = document.getElementById('banner-title');
  const bannerSub = document.getElementById('banner-sub');

  // Main menu
  const startScreen = document.getElementById('start-screen');
  const menuCampaignBtn = document.getElementById('menu-campaign-btn');
  const menuTalentsBtn = document.getElementById('menu-talents-btn');
  const menuBossTestBtn = document.getElementById('menu-boss-test-btn');
  const menuWardrobeBtn = document.getElementById('menu-wardrobe-btn');
  const menuEndlessBtn = document.getElementById('menu-endless-btn');
  const menuClassicBtn = document.getElementById('menu-classic-btn');
  const menuControlsBtn = document.getElementById('menu-controls-btn');
  const startAudioBtn = document.getElementById('start-audio-btn');
  const menuCheatBtn = document.getElementById('menu-cheat-btn');

  // World Map
  const worldMapScreen = document.getElementById('world-map-screen');
  const mapCoinsText = document.getElementById('map-coins-text');
  const mapWeaponText = document.getElementById('map-weapon-text');
  const mapOpenTalentsBtn = document.getElementById('map-open-talents-btn');
  const worldMapGrid = document.getElementById('world-map-grid');
  const mapRegionDetail = document.getElementById('map-region-detail');
  const mapBackBtn = document.getElementById('map-back-btn');
  const mapPlayBtn = document.getElementById('map-play-btn');

  // Talents & Armory
  const talentsScreen = document.getElementById('talents-screen');
  const talentsCoinsText = document.getElementById('talents-coins-text');
  const talentsPowerText = document.getElementById('talents-power-text');
  const talentsResetBtn = document.getElementById('talents-reset-btn');
  const weaponGridEl = document.getElementById('weapon-grid');
  const talentGridEl = document.getElementById('talent-grid');
  const talentsBackBtn = document.getElementById('talents-back-btn');

  // Skin selector & Wardrobe
  const skinScreen = document.getElementById('skin-screen');
  const skinModeTag = document.getElementById('skin-mode-tag');
  const skinGridEl = document.getElementById('skin-grid');
  const skinWeaponStrip = document.getElementById('skin-weapon-strip');
  const skinBackBtn = document.getElementById('skin-back-btn');
  const skinResetBtn = document.getElementById('skin-reset-btn');
  const skinWardrobeBtn = document.getElementById('skin-wardrobe-btn');
  const skinPlayBtn = document.getElementById('skin-play-btn');

  const wardrobeScreen = document.getElementById('wardrobe-screen');
  const wardrobePreviewCanvas = document.getElementById('wardrobe-preview-canvas');
  const wardrobeStageLabel = document.getElementById('wardrobe-stage-label');
  const wardrobePresetsEl = document.getElementById('wardrobe-presets');
  const wardrobeControlsEl = document.getElementById('wardrobe-controls');
  const wardrobeResetBtn = document.getElementById('wardrobe-reset-btn');
  const wardrobeRandomBtn = document.getElementById('wardrobe-random-btn');
  const wardrobeBackBtn = document.getElementById('wardrobe-back-btn');

  // Controls & Audio/Pause
  const controlsModal = document.getElementById('controls-modal');
  const closeControlsBtn = document.getElementById('close-controls-btn');
  const audioModal = document.getElementById('audio-modal');
  const masterSlider = document.getElementById('master-slider');
  const musicSlider = document.getElementById('music-slider');
  const sfxSlider = document.getElementById('sfx-slider');
  const masterVal = document.getElementById('master-val');
  const musicVal = document.getElementById('music-val');
  const sfxVal = document.getElementById('sfx-val');
  const cursorSlider = document.getElementById('cursor-slider');
  const cursorVal = document.getElementById('cursor-val');
  const crtToggle = document.getElementById('crt-toggle');
  const muteAllBtn = document.getElementById('mute-all-btn');
  const pauseCheatBtn = document.getElementById('pause-cheat-btn');
  const pauseExitBtn = document.getElementById('pause-exit-btn');
  const closeAudioBtn = document.getElementById('close-audio-btn');

  // Cheat Mode
  const cheatScreen = document.getElementById('cheat-screen');
  const cheatLockView = document.getElementById('cheat-lock-view');
  const cheatPanelView = document.getElementById('cheat-panel-view');
  const cheatPassInput = document.getElementById('cheat-pass-input');
  const cheatPassMsg = document.getElementById('cheat-pass-msg');
  const cheatUnlockBtn = document.getElementById('cheat-unlock-btn');
  const cheatLockCloseBtn = document.getElementById('cheat-lock-close-btn');
  const cheatWorldSelect = document.getElementById('cheat-world-select');
  const cheatStageSelect = document.getElementById('cheat-stage-select');
  const cheatGodToggle = document.getElementById('cheat-god-toggle');
  const cheatAutoaimToggle = document.getElementById('cheat-autoaim-toggle');
  const cheatSpeed3Toggle = document.getElementById('cheat-speed3-toggle');
  const cheatDmg5Toggle = document.getElementById('cheat-dmg5-toggle');
  const cheatCoinsBtn = document.getElementById('cheat-coins-btn');
  const cheatWarpBtn = document.getElementById('cheat-warp-btn');
  const cheatClearRoomBtn = document.getElementById('cheat-clear-room-btn');
  const cheatCloseBtn = document.getElementById('cheat-close-btn');

  // Upgrade & Game Over
  const upgradeScreen = document.getElementById('upgrade-screen');
  const upgradeTag = document.getElementById('upgrade-tag');
  const upgradeHeading = document.getElementById('upgrade-heading');
  const upgradeCardsEl = document.getElementById('upgrade-cards');
  const gameoverScreen = document.getElementById('gameover-screen');
  const endBadge = document.getElementById('end-badge');
  const endTitle = document.getElementById('end-title');
  const endSubtitle = document.getElementById('end-subtitle');
  const finalWaveEl = document.getElementById('final-wave');
  const finalKillsEl = document.getElementById('final-kills');
  const finalCoinsEl = document.getElementById('final-coins');
  const finalScoreEl = document.getElementById('final-score');
  const deathLogBox = document.getElementById('death-log-box');
  const copyDeathLogBtn = document.getElementById('copy-death-log-btn');
  const restartBtn = document.getElementById('restart-btn');
  const endTalentsBtn = document.getElementById('end-talents-btn');
  const endMapBtn = document.getElementById('end-map-btn');
  const endlessBtn = document.getElementById('endless-btn');
  const endMenuBtn = document.getElementById('end-menu-btn');

  // Populate Cheat Stage selector (1-20)
  if (cheatStageSelect) {
    for (let s = 1; s <= 20; s++) {
      const opt = document.createElement('option');
      opt.value = String(s);
      opt.textContent = s === 20 ? `NIVEL ${s} (JEFE FINAL)` : (s % 5 === 0 ? `NIVEL ${s} (SUB-JEFE)` : `NIVEL ${s}`);
      cheatStageSelect.appendChild(opt);
    }
  }

  // ---- DIAGNOSTICS LOGGER (F9 / COPIAR LOGS) ----
  const diag = {
    startMs: Date.now(),
    events: [],
    lastLogAt: {},
    stats: { fpsDrops: 0, maxFrameMs: 0 },
    log(tag, msg, throttleKey = null, throttleMs = 1500) {
      const now = Date.now();
      if (throttleKey) {
        if (now - (this.lastLogAt[throttleKey] || 0) < throttleMs) return;
        this.lastLogAt[throttleKey] = now;
      }
      const sec = ((now - this.startMs) / 1000).toFixed(1);
      this.events.push(`${sec}s [${tag}] ${msg}`);
      if (this.events.length > 120) this.events.shift();
    },
    exportText() {
      const verEl = document.getElementById('version-badge');
      const ver = verEl ? verEl.textContent.trim() : 'v5.0';
      const dev = isTouchMobile ? 'MOBILE' : 'PC';
      return [
        `=== SUPER KIUTO v5.0 DIAGNOSTICS ===`,
        `Ver: ${ver} | Dev: ${dev} | Mode: ${state.mode}`,
        `World: ${state.worldIdx + 1}-${state.stageInWorld} | Enemies: ${state.enemies.length} | Bullets: ${state.bullets.length}/${state.enemyBullets.length}`,
        `Stats: fpsDrops=${this.stats.fpsDrops} maxFrame=${this.stats.maxFrameMs}ms | Coins=${save.coins} Weapon=${save.selectedWeapon}`,
        `--- Events (last ${this.events.length}) ---`,
        ...this.events,
      ].join('\n');
    },
    copy(btn = null) {
      const text = this.exportText();
      const done = () => {
        if (btn) {
          const orig = btn.dataset.orig || btn.textContent;
          btn.dataset.orig = orig;
          btn.textContent = '¡LOGS COPIADOS!';
          setTimeout(() => { btn.textContent = orig; }, 1600);
        } else if (state.mode === 'playing') {
          showBanner('LOGS COPIADOS', 'Pégalos en el chat con Ctrl+V', 1.8);
        }
      };
      let ok = false;
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      ta.remove();
      if (ok) { done(); return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => {
          window.prompt('Copia estos logs (Ctrl+C):', text);
        });
      } else {
        window.prompt('Copia estos logs (Ctrl+C):', text);
      }
    },
  };
  window.addEventListener('error', (ev) => diag.log('ERR', `${ev.message} @ ${ev.filename}:${ev.lineno}`));
  window.addEventListener('unhandledrejection', (ev) => diag.log('PROMISE', String(ev.reason || 'rejected')));
  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'F9') { ev.preventDefault(); diag.copy(); }
  });

  // ---- PERSISTENT ROGUELITE SAVE SYSTEM ----
  const SAVE_KEY = 'kiuto_v5_save';
  const defaultSave = () => ({
    coins: 0,
    unlockedWorlds: 1,
    bestStage: { 1: 0, 2: 0, 3: 0 },
    clearedBosses: {},
    unlockedWeapons: ['rifle'],
    selectedWeapon: 'rifle',
    selectedSkin: 'kiuto',
    outfit: { ...(window.Sprites.outfitPresets ? window.Sprites.outfitPresets.kiuto : {}) },
    talents: {
      vit: 0, str: 0, rof: 0, crit: 0, critdmg: 0, bossdmg: 0, multishot: 0,
      agi: 0, dash: 0, dashlen: 0, arm: 0, shield: 0, med: 0, magnet: 0,
      greed: 0, luck: 0, revive: 0,
    },
    stats: {
      playerId: 'KIU-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
      totalPlaySec: 0,
      maxCoins: 0,
      runs: 0,
      deaths: 0,
      bestScore: 0,
    },
  });

  let save = defaultSave();
  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      const base = defaultSave();
      const presetFallback = (window.Sprites.outfitPresets && window.Sprites.outfitPresets[parsed.selectedSkin]) || base.outfit;
      save = {
        ...base,
        ...parsed,
        bestStage: { ...base.bestStage, ...(parsed.bestStage || {}) },
        clearedBosses: { ...(parsed.clearedBosses || {}) },
        talents: { ...base.talents, ...(parsed.talents || {}) },
        stats: { ...base.stats, ...(parsed.stats || {}) },
        outfit: { ...presetFallback, ...(parsed.outfit || {}) },
        unlockedWeapons: Array.isArray(parsed.unlockedWeapons) && parsed.unlockedWeapons.length ? parsed.unlockedWeapons : ['rifle'],
      };
    } catch (_) {
      save = defaultSave();
    }
  }
  function persistSave() {
    if (!save.stats) save.stats = defaultSave().stats;
    if (save.coins > (save.stats.maxCoins || 0)) save.stats.maxCoins = save.coins;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (_) {}
    updatePersistentUI();
  }
  loadSave();

  // ---- PERMANENT TALENTS & 4 WEAPONS ----
  const TALENTS = [
    { id: 'vit',       icon: '❤️',   name: 'VITALIDAD',           desc: '+8 Vida Máxima por nivel',                        costs: [3, 5, 7, 10, 14, 18, 23, 29, 36, 45], bonusText: (lv) => `+${lv * 8} HP Máx` },
    { id: 'str',       icon: '⚔️',   name: 'FUERZA BASE',         desc: '+6% daño base aditivo por nivel',                 costs: [3, 5, 8, 11, 15, 20, 26, 33, 41, 50], bonusText: (lv) => `+${lv * 6}% Daño` },
    { id: 'rof',       icon: '⚡',   name: 'GATILLO LIGERO',      desc: '+3% cadencia de disparo por nivel',               costs: [5, 9, 14, 20, 28],                    bonusText: (lv) => `+${lv * 3}% Cadencia` },
    { id: 'crit',      icon: '🎯',   name: 'MIRA LETAL',          desc: '+3% prob. crítico base por nivel',                costs: [4, 8, 13, 19, 26],                    bonusText: (lv) => `+${lv * 3}% Crítico` },
    { id: 'critdmg',   icon: '💥',   name: 'IMPACTO CRÍTICO',     desc: '+8% multiplicador de daño crítico/nv',            costs: [5, 9, 14, 20, 28],                    bonusText: (lv) => `+${lv * 8}% Daño Crít.` },
    { id: 'bossdmg',   icon: '👑',   name: 'CAZADOR DE JEFES',    desc: '+4% daño contra jefes y subjefes/nv',             costs: [5, 10, 16, 23, 32],                   bonusText: (lv) => `+${lv * 4}% vs Jefes` },
    { id: 'multishot', icon: '🔫',   name: 'CAÑÓN DOBLE',         desc: '+1 bala permanente (2 disparos simultáneos)',     costs: [55],                                  bonusText: (lv) => lv > 0 ? '+1 Bala (ACTIVO)' : 'Inactivo' },
    { id: 'agi',       icon: '🥾',   name: 'BOTAS TÁCTICAS',      desc: '+3% velocidad de movimiento/nv',                  costs: [4, 7, 11, 16, 22, 30],                bonusText: (lv) => `+${lv * 3}% Vel.` },
    { id: 'dash',      icon: '💨',   name: 'REFLEJOS DE DASH',    desc: '-4% enfriamiento de Dash/nv',                     costs: [5, 9, 14, 20, 28],                    bonusText: (lv) => `-${lv * 4}% CD Dash` },
    { id: 'dashlen',   icon: '🌀',   name: 'PASO SOMBRÍO',        desc: '+5% duración e invulnerabilidad de Dash/nv',      costs: [5, 9, 14, 20],                        bonusText: (lv) => `+${lv * 5}% Invuln.` },
    { id: 'arm',       icon: '🛡️',   name: 'CORAZA ANTITOXINAS',  desc: '-4% daño recibido por nivel',                     costs: [5, 9, 14, 20, 28],                    bonusText: (lv) => `-${lv * 4}% Daño Rec.` },
    { id: 'shield',    icon: '🔷',   name: 'BARRERA TÁCTICA',     desc: '+8 escudo que se recarga al iniciar cada sala',   costs: [6, 11, 17, 25],                       bonusText: (lv) => `+${lv * 8} Escudo` },
    { id: 'med',       icon: '❤️‍🩹', name: 'RECUPERACIÓN TOTAL',  desc: '+8% cura (salas/corazones) y +0.4% robo de vida real/nv', costs: [5, 10, 16, 24], bonusText: (lv) => `+${lv * 8}% Cura • +${(lv * 0.4).toFixed(1)}% Vamp.` },
    { id: 'magnet',    icon: '🧲',   name: 'ATRACCIÓN',           desc: '+15% radio de imán de corazones/nv',              costs: [4, 7, 11, 16],                        bonusText: (lv) => `+${lv * 15}% Imán` },
    { id: 'greed',     icon: '🪙',   name: 'BOTÍN EXTRA',         desc: '+6% monedas soltadas por jefes/nv',               costs: [5, 9, 14, 21, 30],                    bonusText: (lv) => `+${lv * 6}% Monedas` },
    { id: 'luck',      icon: '🍀',   name: 'FORTUNA',             desc: '+12% prob. de soltar corazones de sanación/nv',  costs: [6, 12, 19, 28],                       bonusText: (lv) => `+${lv * 12}% Drops ❤` },
    { id: 'revive',    icon: '✨',   name: 'SEGUNDA OPORTUNIDAD', desc: 'Revives 1 vez por partida con 35% de vida',       costs: [45],                                  bonusText: (lv) => lv > 0 ? '1 Revive (ACTIVO)' : 'Inactivo' },
  ];

  const WEAPONS = [
    {
      id: 'rifle', name: 'RIFLE ATOMIZADOR', shortName: 'RIFLE', cost: 0, icon: '🔫',
      desc: 'Equilibrado y preciso. Buen alcance y activación de efectos al 100%.',
      statsLabel: '18 Daño • 5.0/s • Alcance Largo',
      dmg: 18, fireRate: 5.0, pellets: 1, spread: 0.03, bulletSpeed: 290, bulletSize: 2.5,
      life: 1.25, knockback: 44, procCoeff: 1.0, splashR: 0, color: '#ff9f1c',
    },
    {
      id: 'shotgun', name: 'ESCOPETA PRESIÓN', shortName: 'ESCOPETA', cost: 12, icon: '💥',
      desc: '5 perdigones con alto empuje. Letal de cerca, alcance corto.',
      statsLabel: '5x7.5 Daño • 1.85/s • Empuje Alto',
      dmg: 7.5, fireRate: 1.85, pellets: 5, spread: 0.11, bulletSpeed: 265, bulletSize: 2.3,
      life: 0.44, knockback: 70, procCoeff: 0.35, splashR: 0, color: '#ffd147',
    },
    {
      id: 'smg', name: 'AGUJA RÁPIDA SMG', shortName: 'SMG', cost: 18, icon: '⚡',
      desc: 'Cadencia altísima para barrer hordas móviles con ligera dispersión.',
      statsLabel: '9.5 Daño • 9.5/s • Alta Cadencia',
      dmg: 9.5, fireRate: 9.5, pellets: 1, spread: 0.085, bulletSpeed: 305, bulletSize: 2.0,
      life: 0.85, knockback: 22, procCoeff: 0.55, splashR: 0, color: '#72efdd',
    },
    {
      id: 'cannon', name: 'CAÑÓN PLASMA PESADO', shortName: 'CAÑÓN', cost: 25, icon: '🟣',
      desc: 'Proyectil pesado con micro-explosión de área (55% daño) al impactar.',
      statsLabel: '46 Daño • 1.9/s • Área 22px',
      dmg: 46, fireRate: 1.9, pellets: 1, spread: 0.02, bulletSpeed: 235, bulletSize: 4.0,
      life: 1.4, knockback: 80, procCoeff: 1.0, splashR: 22, color: '#b54cff',
    },
  ];

  function getWeapon(id = save.selectedWeapon) {
    return WEAPONS.find((w) => w.id === id) || WEAPONS[0];
  }

  function getTalentPowerLevel() {
    return Object.values(save.talents).reduce((a, b) => a + b, 0);
  }

  function updatePersistentUI() {
    if (menuTalentsBtn) menuTalentsBtn.textContent = `▶ TALENTOS Y ARMAS (🪙 ${save.coins})`;
    if (hudCoinsText) hudCoinsText.textContent = `🪙 ${save.coins}`;
    if (mapCoinsText) mapCoinsText.textContent = `🪙 ${save.coins}`;
    if (mapWeaponText) mapWeaponText.textContent = `${getWeapon().icon} ${getWeapon().shortName}`;
    if (talentsCoinsText) talentsCoinsText.textContent = String(save.coins);
    if (talentsPowerText) talentsPowerText.textContent = String(getTalentPowerLevel());
    if (hudWeaponBadge) hudWeaponBadge.textContent = getWeapon().shortName;
  }

  function getActiveOutfit(skinId = save.selectedSkin) {
    if (skinId === 'custom') {
      return { ...(window.Sprites.outfitPresets ? window.Sprites.outfitPresets.kiuto : {}), ...(save.outfit || {}) };
    }
    if (window.Sprites.outfitPresets && window.Sprites.outfitPresets[skinId]) {
      return window.Sprites.outfitPresets[skinId];
    }
    return window.Sprites.outfitPresets ? window.Sprites.outfitPresets.kiuto : (save.outfit || {});
  }

  // ---- SKINS (10 presets fijos + 1 slot CUSTOM editable) ----
  const SKIN_LIST = [
    { id: 'kiuto',   name: 'KIUTO' },
    { id: 'jimenez', name: 'JIMENEZ' },
    { id: 'zoe',     name: 'ZOE' },
    { id: 'lluvia',  name: 'LLUVIA' },
    { id: 'oscar',   name: 'OSCAR' },
    { id: 'faire',   name: 'FAIRE' },
    { id: 'gaby',    name: 'GABY' },
    { id: 'edu',     name: 'EDU' },
    { id: 'pez',     name: 'PEZ' },
    { id: 'zorra',   name: 'ARI' },
    { id: 'nuack',   name: 'ÑUACK' },
    { id: 'custom',  name: 'CUSTOM', isCustom: true },
  ];

  // ---- 8 REGIONS (3 PLAYABLE x 20 LEVELS + 5 PLACEHOLDERS) ----
  const ROOMS_PER_WORLD = 20;
  const REGIONS = [
    {
      idx: 0, id: 1, playable: true, num: 'I',
      name: 'NIDO SUBTERRÁNEO',
      theme: 'Plaga Tóxica • Colmena',
      desc: 'Túneles infestados de obreras, escupidores y madres incubadoras.',
      hpMult: 1.0, dmgMult: 1.0, recPower: 'Nv. 0–4',
      musicPool: ['world1', 'world2', 'world3'],
      coinRewards: { 5: 2, 10: 3, 15: 5, 20: 10 },
      enemies: ['w1_worker', 'w1_spitter', 'w1_beetle', 'w1_bomber', 'w1_brood'],
      obstacles: [
        { x: 175, y: WALL + 2, w: 130, h: 26, type: 'desk' },
        { x: WALL + 6, y: H - WALL - 52, w: 66, h: 46, type: 'bed' },
      ],
      bosses: {
        5:  { type: 'w1_sub1',  name: 'CAPATAZ CORAZA',       bars: 3, barHp: 720,  secPerBar: 17, radius: 15, speed: 46 },
        10: { type: 'w1_sub2',  name: 'REINA DE ÁCIDO',       bars: 3, barHp: 960,  secPerBar: 18, radius: 16, speed: 44 },
        15: { type: 'w1_sub3',  name: 'GEMELOS DE LA COLMENA',bars: 2, barHp: 720,  secPerBar: 16, radius: 14, speed: 48, dual: true },
        20: { type: 'w1_final', name: 'EMPERATRIZ PUTREFACTA',bars: 4, barHp: 1550, secPerBar: 20, radius: 18, speed: 46 },
      },
      rooms: [
        'ENTRADA DEL NIDO', 'PASILLO DE LARVAS', 'CÁMARA ÁCIDA', 'GALERÍA DE BASURA', 'NIDO DEL CAPATAZ',
        'FOSA DE ÁCIDO', 'BÓVEDA HÚMEDA', 'CRUCE DE PLAGA', 'ALMACÉN CORROÍDO', 'TRONO DE LA REINA',
        'PASADIZO DE HUEVOS', 'TÚNEL GEMELO', 'COLMENA INTERIOR', 'ANTESALA DEL ENJAMBRE', 'ALTAR DE GEMELOS',
        'RAÍZ TÓXICA', 'CORAZÓN DEL NIDO', 'SANTUARIO HÚMEDO', 'UMBRAL REAL', 'TRONO PUTREFACTO',
      ],
    },
    {
      idx: 1, id: 2, playable: true, num: 'II',
      name: 'CIUDADELA DE CENIZA',
      theme: 'Soulslike • Catacumbas Ígneas',
      desc: 'Escarabajos óseos que reviven, caballeros con escudo y piromantes.',
      hpMult: 2.45, dmgMult: 1.35, recPower: 'Nv. 6–14',
      musicPool: ['world4', 'world7'],
      coinRewards: { 5: 5, 10: 8, 15: 12, 20: 25 },
      enemies: ['w2_hound', 'w2_skeleton', 'w2_knight', 'w2_pyro', 'w2_golem'],
      obstacles: [
        { x: 112, y: 82, w: 26, h: 26, type: 'cinderPillar' },
        { x: W - 138, y: 82, w: 26, h: 26, type: 'cinderPillar' },
        { x: 112, y: H - 108, w: 26, h: 26, type: 'cinderPillar' },
        { x: W - 138, y: H - 108, w: 26, h: 26, type: 'cinderPillar' },
      ],
      bosses: {
        5:  { type: 'w2_sub1',  name: 'VERDUGO DEL OSARIO',    bars: 3, barHp: 1850, secPerBar: 18, radius: 16, speed: 46 },
        10: { type: 'w2_sub2',  name: 'GUARDIÁN DEL PUENTE',   bars: 3, barHp: 2350, secPerBar: 19, radius: 16, speed: 50 },
        15: { type: 'w2_sub3',  name: 'INQUISIDOR DE LA LLAMA',bars: 3, barHp: 2900, secPerBar: 19, radius: 16, speed: 47 },
        20: { type: 'w2_final', name: 'SEÑOR DE LA CENIZA',    bars: 5, barHp: 3600, secPerBar: 20, radius: 18, speed: 50 },
      },
      rooms: [
        'UMBRAL DE CENIZA', 'OSARIO MALDITO', 'CRIPTAS ARDIENTES', 'PUENTE DEL ABISMO', 'PATÍBULO ÓSEO',
        'PATIO DE BRASAS', 'CAMPANARIO NEGRO', 'GALERÍA DE CENIZA', 'PASARELA DE FUEGO', 'PUENTE DEL GUARDIÁN',
        'CAPILLA HUMEANTE', 'CLAUSTRO INFERNAL', 'FORJA DE HIERRO', 'NAVE DE LA LLAMA', 'ATRIO INQUISIDOR',
        'HOGUERA APAGADA', 'ESCALINATA REAL', 'SALÓN DE LOS CAÍDOS', 'CÁMARA DEL ALMA', 'TRONO DE CENIZA',
      ],
    },
    {
      idx: 2, id: 3, playable: true, num: 'III',
      name: 'BASTIÓN DE ESCARCHA',
      theme: 'Raid WoW • Escarcha y Vacío',
      desc: 'Sacerdotes sanadores, centinelas láser y mecánicas letales de Raid.',
      hpMult: 5.2, dmgMult: 1.72, recPower: 'Nv. 15–28',
      musicPool: ['world5', 'world6', 'world9'],
      coinRewards: { 5: 12, 10: 18, 15: 25, 20: 50 },
      enemies: ['w3_acolyte', 'w3_stalker', 'w3_priest', 'w3_sentinel', 'w3_abom'],
      obstacles: [
        { x: 196, y: 66, w: 88, h: 20, type: 'iceAltar' },
        { x: 88, y: 128, w: 26, h: 30, type: 'icePillar' },
        { x: W - 114, y: 128, w: 26, h: 30, type: 'icePillar' },
      ],
      bosses: {
        5:  { type: 'w3_sub1',  name: 'SEÑOR DE LA CRIPTA',      bars: 3, barHp: 3900, secPerBar: 19, radius: 16, speed: 46 },
        10: { type: 'w3_sub2',  name: 'VAL\'KYR DEL ENJAMBRE',   bars: 3, barHp: 4900, secPerBar: 19, radius: 16, speed: 50 },
        15: { type: 'w3_sub3',  name: 'ARCHIMAGO DEL VACÍO',     bars: 3, barHp: 6000, secPerBar: 20, radius: 17, speed: 46 },
        20: { type: 'w3_final', name: 'REY EXÁNIME DEL ENJAMBRE',bars: 5, barHp: 7600, secPerBar: 21, radius: 18, speed: 48 },
      },
      rooms: [
        'ATRIO HELADO', 'MURALLA DE HIELO', 'CRIPTA RÚNICA', 'PUERTA DE ESCARCHA', 'ALTAR DE LA CRIPTA',
        'ALA DE LA PLAGA', 'FORJA DE RUNAS', 'SALÓN DE LOS ECOS', 'SANTUARIO HELADO', 'NIDO DE LA VAL\'KYR',
        'GRIETA DEL VACÍO', 'LABERINTO ASTRAL', 'BIBLIOTECA RÚNICA', 'OBSERVATORIO OSCURO', 'CÁMARA DEL ARCHIMAGO',
        'CORONA DE HIELO', 'TRONO CONGELADO', 'CUMBRE DE ESCARCHA', 'ÚLTIMO BASTIÓN', 'TRONO EXÁNIME',
      ],
    },
    { idx: 3, id: 4, playable: false, num: 'IV',  name: 'PANTANO DE LA PESTE',     theme: 'Próximamente', desc: 'Región en desarrollo para futuras expansiones.' },
    { idx: 4, id: 5, playable: false, num: 'V',   name: 'FORJA DEL FUEGO NEGRO',   theme: 'Próximamente', desc: 'Región en desarrollo para futuras expansiones.' },
    { idx: 5, id: 6, playable: false, num: 'VI',  name: 'CIUDADELA DE LA LEGIÓN',  theme: 'Próximamente', desc: 'Región en desarrollo para futuras expansiones.' },
    { idx: 6, id: 7, playable: false, num: 'VII', name: 'FOSA DEL DIOS ANTIGUO',   theme: 'Próximamente', desc: 'Región en desarrollo para futuras expansiones.' },
    { idx: 7, id: 8, playable: false, num: 'VIII',name: 'TRONO DEL TITÁN CAÍDO',   theme: 'Próximamente', desc: 'Región en desarrollo para futuras expansiones.' },
  ];

  const PLAYABLE_WORLDS = REGIONS.filter((r) => r.playable);

  const SPAWN_POINTS = [
    { x: WALL + 6, y: 92 }, { x: WALL + 6, y: 178 },
    { x: W - WALL - 6, y: 92 }, { x: W - WALL - 6, y: 178 },
    { x: 105, y: WALL + 6 }, { x: 375, y: WALL + 6 },
    { x: 155, y: H - WALL - 6 }, { x: 325, y: H - WALL - 6 },
  ];

  const BAR_COLORS = ['#ff3859', '#ff9f1c', '#38d968', '#b54cff', '#38c9ff'];

  // Clutter (ubicado en bordes para dar vida sin estorbar el centro)
  const clutter = [];
  function generateClutter(worldId) {
    clutter.length = 0;
    const types = worldId === 1 ? ['can', 'cup', 'pizza'] : worldId === 2 ? ['bone', 'can', 'bone'] : ['crystal', 'bone', 'crystal'];
    const spots = [
      [154, 34], [316, 36], [420, 42], [430, 224],
      [38, 42], [96, 232], [390, 236], [140, 238],
      [34, 134], [438, 132], [238, 240], [344, 240],
    ];
    for (let i = 0; i < spots.length; i++) {
      clutter.push({ x: spots[i][0], y: spots[i][1], type: types[i % types.length] });
    }
  }

  // ---- REBALANCED IN-GAME UPGRADES (18 NORMAL + 6 BOSS RELICS) ----
  const UPGRADES = [
    {
      id: 'heavy_ammo', icon: '☠️', title: 'MUNICIÓN PESADA', tag: 'ARMA', maxLevel: 3,
      desc: '+12% daño aditivo y +20% empuje por nivel (-4% cadencia).',
      apply: (p) => { p.bonusDmgPct += 0.12; p.knockbackMult += 0.2; p.bonusFireRatePct = Math.max(-0.25, p.bonusFireRatePct - 0.04); p.bulletSizeBonus += 0.25; },
    },
    {
      id: 'multishot_run', icon: '➕', title: 'CAÑÓN ADICIONAL', tag: 'ARMA', maxLevel: 2,
      desc: '+1 bala frontal extra en abanico por nivel (acumula con Cañón Doble).',
      apply: (p) => { p.extraFrontShots = (p.extraFrontShots || 0) + 1; },
    },
    {
      id: 'turbo_trigger', icon: '⚡', title: 'GATILLO TURBO', tag: 'ARMA', maxLevel: 3,
      desc: '+10% cadencia de disparo aditiva por nivel.',
      apply: (p) => { p.bonusFireRatePct += 0.10; },
    },
    {
      id: 'precision_sight', icon: '🔥', title: 'MIRA DE PRECISIÓN', tag: 'ARMA', maxLevel: 3,
      desc: '+8% probabilidad de golpe crítico (1.5x daño) por nivel.',
      apply: (p) => { p.critChance = Math.min(0.60, p.critChance + 0.08); },
    },
    {
      id: 'crit_power', icon: '💀', title: 'GOLPE BRUTAL', tag: 'ARMA', maxLevel: 3,
      desc: '+20% multiplicador de daño crítico por nivel.',
      apply: (p) => { p.critMult += 0.20; },
    },
    {
      id: 'executioner', icon: '🪓', title: 'VERDUGO', tag: 'ARMA', maxLevel: 2,
      desc: '+18% daño contra enemigos con menos del 40% de vida por nivel.',
      apply: (p) => { p.execLv = (p.execLv || 0) + 1; },
    },
    {
      id: 'giant_rounds', icon: '🔵', title: 'PROYECTIL PESADO', tag: 'ARMA', maxLevel: 2,
      desc: '+30% tamaño de bala, +8% daño y +25% empuje por nivel.',
      apply: (p) => { p.bulletSizeBonus += 0.85; p.bonusDmgPct += 0.08; p.knockbackMult += 0.25; },
    },
    {
      id: 'parallel_diffuser', icon: '🔫', title: 'DIFUSOR PARALELO', tag: 'ARMA', maxLevel: 2,
      desc: '+1 disparo lateral auxiliar (45% daño, 0.5x prob. de efectos).',
      apply: (p) => { p.sideShots += 1; },
    },
    {
      id: 'pierce_jet', icon: '🎯', title: 'CHORRO PERFORANTE', tag: 'ARMA', maxLevel: 2,
      desc: 'Atraviesa +1 enemigo (-25% daño tras cada enemigo perforado).',
      apply: (p) => { p.pierce += 1; },
    },
    {
      id: 'explosive_foam', icon: '💣', title: 'ESPUMA EXPLOSIVA', tag: 'ÁREA', maxLevel: 3,
      desc: 'Cada 5/4/3 disparos detona una explosión de área (24px, 50% daño).',
      apply: (p) => { p.explosiveLv += 1; },
    },
    {
      id: 'chain_arc', icon: '🌩️', title: 'RAYO EN CADENA', tag: 'ELEMENTO', maxLevel: 3,
      desc: '18%/26%/34% prob. de rayo en cadena (CD 0.35s, salta 2/3/4 blancos).',
      apply: (p) => { p.chainLv += 1; },
    },
    {
      id: 'cryo_spray', icon: '❄️', title: 'SPRAY CONGELANTE', tag: 'ELEMENTO', maxLevel: 3,
      desc: 'Ralentiza enemigos 15%/22%/30% (10% sub-jefes) y +5% daño/nv a helados.',
      apply: (p) => { p.frostLv += 1; },
    },
    {
      id: 'chem_curtain', icon: '🛡️', title: 'CORTINA QUÍMICA', tag: 'DEFENSA', maxLevel: 3,
      desc: 'Ralentiza enemigos cercanos 15% y bloquea 1 bala cada 4.5s/3.5s/2.5s.',
      apply: (p) => { p.chemAura += 1; },
    },
    {
      id: 'orbital_cans', icon: '🥫', title: 'LATAS ORBITALES', tag: 'DEFENSA', maxLevel: 3,
      desc: '+1 lata orbital (máx 3) que golpea enemigos cercanos cada 0.65s.',
      apply: (p) => { p.orbitals += 1; },
    },
    {
      id: 'bio_siphon', icon: '🩸', title: 'ROBO DE VIDA', tag: 'CURACIÓN', maxLevel: 3,
      desc: 'Robas +1.0% del daño real infligido como vida (+3.0% máx., con tope/s).',
      apply: (p) => { p.bioSiphon += 1; },
    },
    {
      id: 'vital_surge', icon: '💖', title: 'CORAZÓN DE ACERO', tag: 'SUPERVIVENCIA', maxLevel: 3,
      desc: '+18 Vida Máxima y cura +18 HP al elegirla.',
      apply: (p) => { p.maxHp += 18; healPlayer(18, true); },
    },
    {
      id: 'fleet_feet', icon: '👟', title: 'PASO LIGERO', tag: 'MOVIMIENTO', maxLevel: 3,
      desc: '+8% velocidad de movimiento y -6% enfriamiento de Dash/nv.',
      apply: (p) => { p.speed *= 1.08; p.dashCooldown *= 0.94; },
    },
    {
      id: 'tactical_dash', icon: '💥', title: 'DASH TÁCTICO', tag: 'HABILIDAD', maxLevel: 3,
      desc: 'Dash otorga +18% vel. (1.1s) y deja una mina química (CD 2.5s).',
      apply: (p) => { p.dashMineLv += 1; },
    },
  ];

  const BOSS_RELICS = [
    {
      id: 'drone', icon: '🤖', title: 'DRON CENTINELA', tag: 'RELIQUIA SUB-JEFE', maxLevel: 1,
      desc: '1 Dron orbital que dispara cada 0.65s al enemigo cercano (45% daño).',
      apply: (p) => { p.drones = 1; },
    },
    {
      id: 'ricochet', icon: '🔁', title: 'REBOTE CINÉTICO', tag: 'RELIQUIA SUB-JEFE', maxLevel: 1,
      desc: 'Tus balas rebotan 1 vez en paredes y obstáculos con 75% del daño.',
      apply: (p) => { p.ricochet = 1; },
    },
    {
      id: 'plasma_conv', icon: '⚡', title: 'CONVERSOR DE PLASMA', tag: 'RELIQUIA SUB-JEFE', maxLevel: 1,
      desc: '+25% velocidad de proyectil y +1 perforación (-8% cadencia).',
      apply: (p) => { p.plasmaConv = true; p.bulletSpeedMult += 0.25; p.pierce += 1; p.bonusFireRatePct -= 0.08; },
    },
    {
      id: 'unstable_charge', icon: '☢️', title: 'CARGA INESTABLE', tag: 'RELIQUIA SUB-JEFE', maxLevel: 1,
      desc: 'Los enemigos al morir estallan por 28% de su vida máx. en área cercana.',
      apply: (p) => { p.unstableCharge = true; },
    },
    {
      id: 'emergency_aegis', icon: '💠', title: 'ÉGIDA DE EMERGENCIA', tag: 'RELIQUIA SUB-JEFE', maxLevel: 1,
      desc: 'Bloquea 1 golpe completo por sala (recarga tras 25s sin recibir daño).',
      apply: (p) => { p.hasAegis = true; p.aegisReady = true; p.aegisTimer = 0; },
    },
    {
      id: 'storm_core', icon: '🔱', title: 'NÚCLEO DE TORMENTA', tag: 'RELIQUIA SUB-JEFE', maxLevel: 1,
      desc: 'Cada 6 disparos cae un rayo al enemigo más fuerte (140% daño, CD 1s).',
      apply: (p) => { p.stormCore = true; },
    },
  ];
  const ALL_UPGRADES = [...UPGRADES, ...BOSS_RELICS];

  // ---- CHEAT MODE (PASSWORD: 321) ----
  const cheat = {
    unlocked: false,
    startWorld: 0,
    startStage: 1,
    godMode: false,
    autoAim: false,
    speed3: false,
    dmg5: false,
  };

  // ---- GAME STATE ----
  const state = {
    mode: 'menu', // menu | map | talents | skin | playing | paused | upgrade | gameover | victory
    selectedMapWorld: 0,
    pendingEndless: false,
    startedEndless: false,
    worldIdx: 0,
    stageInWorld: 1,
    endlessLoop: 0,
    score: 0,
    kills: 0,
    runCoins: 0,
    combo: 0,
    comboTimer: 0,
    shake: 0,
    time: 0,
    hitStop: 0,
    bannerTimer: 0,
    stageClearDelay: 0,
    spawnQueue: [],
    spawnTimer: 0,
    currentUpgradeChoices: [],
    player: null,
    enemies: [],
    bullets: [],
    enemyBullets: [],
    hazards: [],
    mortars: [],
    lasers: [],
    bossClones: [],
    mines: [],
    raidZone: null,
    pickups: [],
    lightningArcs: [],
    upgradeLevels: {},
    mobileTarget: null,
    speedMult: 1,
    bossElapsed: 0,
    particles: [],
    decals: [],
    floatingTexts: [],
    afterimages: [],
    shockwaves: [],
  };

  function currentWorld() {
    return PLAYABLE_WORLDS[state.worldIdx % PLAYABLE_WORLDS.length];
  }

  function totalStageNumber() {
    return state.endlessLoop * (PLAYABLE_WORLDS.length * ROOMS_PER_WORLD) + state.worldIdx * ROOMS_PER_WORLD + state.stageInWorld;
  }

  // Keep pixel-perfect aspect ratio letterboxed inside viewport
  function layoutCanvas() {
    const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
    canvas.style.width = `${Math.floor(W * scale)}px`;
    canvas.style.height = `${Math.floor(H * scale)}px`;
  }
  window.addEventListener('resize', layoutCanvas);
  layoutCanvas();

  // ---- AUDIO & OPTIONS ----
  let modeBeforeAudio = 'menu';

  function openAudioModal() {
    if (!audioModal.classList.contains('hidden')) return;
    modeBeforeAudio = state.mode;
    if (state.mode === 'playing') state.mode = 'paused';
    pauseExitBtn.classList.toggle('hidden', state.mode !== 'paused');
    audioModal.classList.remove('hidden');
    gpMenu.audioIdx = 0;
    gpMenu.lockTimer = 0.22;
    refreshGamepadFocus();
  }

  function closeAudioModal() {
    audioModal.classList.add('hidden');
    if (state.mode === 'paused') state.mode = modeBeforeAudio;
    gpMenu.lockTimer = 0.2;
    refreshGamepadFocus();
  }

  function returnToTitleMenu() {
    audioModal.classList.add('hidden');
    controlsModal.classList.add('hidden');
    upgradeScreen.classList.add('hidden');
    gameoverScreen.classList.add('hidden');
    skinScreen.classList.add('hidden');
    worldMapScreen.classList.add('hidden');
    talentsScreen.classList.add('hidden');
    cheatScreen.classList.add('hidden');
    hudEl.classList.add('hidden');
    bossBarContainer.classList.add('hidden');
    waveBanner.classList.add('hidden');
    state.bossTestMode = false;
    state.colossus = null;
    window.sound.playMusic('title');
    state.mode = 'menu';
    updatePersistentUI();
    startScreen.classList.remove('hidden');
    gpMenu.startIdx = 0;
    gpMenu.lockTimer = 0.25;
    refreshGamepadFocus();
  }

  audioBtn.addEventListener('click', () => { window.sound.init(); openAudioModal(); });
  startAudioBtn.addEventListener('click', () => { window.sound.init(); openAudioModal(); });
  closeAudioBtn.addEventListener('click', closeAudioModal);
  pauseExitBtn.addEventListener('click', returnToTitleMenu);
  endMenuBtn.addEventListener('click', returnToTitleMenu);

  const SETTINGS_KEY = 'kiuto_settings';
  let userSettings = {
    master: parseInt(masterSlider.value, 10) || 85,
    music: parseInt(musicSlider.value, 10) || 38,
    sfx: parseInt(sfxSlider.value, 10) || 85,
    crt: !!crtToggle.checked,
    muted: false,
  };
  try {
    const rawSettings = localStorage.getItem(SETTINGS_KEY);
    if (rawSettings) userSettings = { ...userSettings, ...JSON.parse(rawSettings) };
  } catch (_) {}
  function persistSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(userSettings)); } catch (_) {}
  }

  // Apply saved audio, mute & CRT settings immediately on load
  masterSlider.value = String(userSettings.master);
  masterVal.textContent = `${userSettings.master}%`;
  window.sound.setMasterVolume(userSettings.master / 100);

  musicSlider.value = String(userSettings.music);
  musicVal.textContent = `${userSettings.music}%`;
  window.sound.setMusicVolume(userSettings.music / 100);

  sfxSlider.value = String(userSettings.sfx);
  sfxVal.textContent = `${userSettings.sfx}%`;
  window.sound.setSfxVolume(userSettings.sfx / 100);

  crtToggle.checked = !!userSettings.crt;
  crtOverlay.classList.toggle('hidden', !crtToggle.checked);

  window.sound.muted = !!userSettings.muted;
  muteAllBtn.textContent = userSettings.muted ? 'ACTIVAR SONIDO' : 'SILENCIAR TODO';
  audioBtn.textContent = userSettings.muted ? 'MUDO' : 'PAUSA';

  masterSlider.addEventListener('input', () => {
    const v = parseInt(masterSlider.value, 10);
    userSettings.master = v;
    masterVal.textContent = `${v}%`;
    window.sound.init();
    window.sound.setMasterVolume(v / 100);
    persistSettings();
  });
  musicSlider.addEventListener('input', () => {
    const v = parseInt(musicSlider.value, 10);
    userSettings.music = v;
    musicVal.textContent = `${v}%`;
    window.sound.init();
    window.sound.setMusicVolume(v / 100);
    persistSettings();
  });
  sfxSlider.addEventListener('input', () => {
    const v = parseInt(sfxSlider.value, 10);
    userSettings.sfx = v;
    sfxVal.textContent = `${v}%`;
    window.sound.init();
    window.sound.setSfxVolume(v / 100);
    window.sound.playHit(false);
    persistSettings();
  });
  crtToggle.addEventListener('change', () => {
    userSettings.crt = !!crtToggle.checked;
    crtOverlay.classList.toggle('hidden', !crtToggle.checked);
    persistSettings();
  });

  let cursorScale = parseFloat(localStorage.getItem('kiuto_cursor_scale') || '1') || 1;
  if (cursorSlider && cursorVal) {
    cursorSlider.value = String(Math.round(cursorScale * 100));
    cursorVal.textContent = `${cursorSlider.value}%`;
    cursorSlider.addEventListener('input', () => {
      const v = parseInt(cursorSlider.value, 10);
      cursorScale = v / 100;
      cursorVal.textContent = `${v}%`;
      localStorage.setItem('kiuto_cursor_scale', String(cursorScale));
    });
  }

  muteAllBtn.addEventListener('click', () => {
    window.sound.init();
    const muted = window.sound.toggleMute();
    userSettings.muted = muted;
    muteAllBtn.textContent = muted ? 'ACTIVAR SONIDO' : 'SILENCIAR TODO';
    audioBtn.textContent = muted ? 'MUDO' : 'PAUSA';
    persistSettings();
  });

  function toggleSpeed2x() {
    if (cheat.speed3) return;
    state.speedMult = state.speedMult === 1 ? 1.5 : 1;
    speedBtn.textContent = state.speedMult === 1.5 ? 'VEL: x1.5' : 'VEL: x1';
    speedBtn.classList.toggle('active', state.speedMult > 1);
    if (state.player && state.mode === 'playing') {
      spawnFloatingText(state.player.x, state.player.y - 14, state.speedMult === 1.5 ? '¡VELOCIDAD x1.5!' : 'VELOCIDAD x1', '#72efdd', true);
    }
  }
  speedBtn.addEventListener('click', () => { window.sound.init(); toggleSpeed2x(); });

  // ---- CHEAT MODE HANDLERS ----
  function openCheatModal() {
    cheatScreen.classList.remove('hidden');
    if (cheat.unlocked) {
      cheatLockView.classList.add('hidden');
      cheatPanelView.classList.remove('hidden');
      cheatClearRoomBtn.classList.toggle('hidden', state.mode !== 'playing' && state.mode !== 'paused');
    } else {
      cheatLockView.classList.remove('hidden');
      cheatPanelView.classList.add('hidden');
      cheatPassInput.value = '';
      cheatPassMsg.textContent = 'Ingresa la contraseña para acceder a las opciones de prueba.';
      cheatPassMsg.classList.remove('error');
      setTimeout(() => cheatPassInput.focus(), 40);
    }
  }
  function tryUnlockCheat() {
    if (cheatPassInput.value.trim() === '321') {
      cheat.unlocked = true;
      window.sound.playUpgrade();
      openCheatModal();
    } else {
      cheatPassMsg.textContent = 'Contraseña incorrecta.';
      cheatPassMsg.classList.add('error');
      cheatPassInput.value = '';
      cheatPassInput.focus();
    }
  }
  if (menuCheatBtn) menuCheatBtn.addEventListener('click', () => { window.sound.init(); openCheatModal(); });
  if (pauseCheatBtn) pauseCheatBtn.addEventListener('click', () => { window.sound.init(); openCheatModal(); });
  if (cheatUnlockBtn) cheatUnlockBtn.addEventListener('click', tryUnlockCheat);
  if (cheatPassInput) cheatPassInput.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') tryUnlockCheat(); });
  if (cheatLockCloseBtn) cheatLockCloseBtn.addEventListener('click', () => cheatScreen.classList.add('hidden'));
  if (cheatCloseBtn) cheatCloseBtn.addEventListener('click', () => cheatScreen.classList.add('hidden'));
  if (cheatWorldSelect) {
    cheatWorldSelect.addEventListener('change', () => {
      cheat.startWorld = clamp(parseInt(cheatWorldSelect.value, 10) || 0, 0, PLAYABLE_WORLDS.length - 1);
    });
  }
  if (cheatStageSelect) {
    cheatStageSelect.addEventListener('change', () => {
      cheat.startStage = clamp(parseInt(cheatStageSelect.value, 10) || 1, 1, ROOMS_PER_WORLD);
    });
  }
  if (cheatGodToggle) {
    cheatGodToggle.addEventListener('change', () => {
      cheat.godMode = cheatGodToggle.checked;
      if (cheat.godMode && state.player) state.player.hp = state.player.maxHp;
    });
  }
  if (cheatAutoaimToggle) cheatAutoaimToggle.addEventListener('change', () => { cheat.autoAim = cheatAutoaimToggle.checked; });
  if (cheatSpeed3Toggle) {
    cheatSpeed3Toggle.addEventListener('change', () => {
      cheat.speed3 = cheatSpeed3Toggle.checked;
      state.speedMult = cheat.speed3 ? 3 : 1;
      speedBtn.textContent = state.speedMult === 3 ? 'VEL: x3' : 'VEL: x1';
      speedBtn.classList.toggle('active', state.speedMult > 1);
    });
  }
  if (cheatDmg5Toggle) cheatDmg5Toggle.addEventListener('change', () => { cheat.dmg5 = cheatDmg5Toggle.checked; });
  if (cheatCoinsBtn) {
    cheatCoinsBtn.addEventListener('click', () => {
      save.coins += 50;
      save.unlockedWorlds = PLAYABLE_WORLDS.length;
      persistSave();
      window.sound.playUpgrade();
      if (!worldMapScreen.classList.contains('hidden')) renderWorldMap();
      if (!talentsScreen.classList.contains('hidden')) renderTalentsScreen();
      cheatCoinsBtn.textContent = '¡+50 🪙 AÑADIDAS!';
      setTimeout(() => { cheatCoinsBtn.textContent = '+50 🪙 & DESBLOQUEAR'; }, 1200);
    });
  }
  if (cheatWarpBtn) {
    cheatWarpBtn.addEventListener('click', () => {
      cheat.startWorld = clamp(parseInt(cheatWorldSelect.value, 10) || 0, 0, PLAYABLE_WORLDS.length - 1);
      cheat.startStage = clamp(parseInt(cheatStageSelect.value, 10) || 1, 1, ROOMS_PER_WORLD);
      cheatScreen.classList.add('hidden');
      audioModal.classList.add('hidden');
      startScreen.classList.add('hidden');
      worldMapScreen.classList.add('hidden');
      talentsScreen.classList.add('hidden');
      skinScreen.classList.add('hidden');
      gameoverScreen.classList.add('hidden');
      hudEl.classList.remove('hidden');
      window.sound.init();
      if (state.mode === 'playing' || state.mode === 'paused') {
        startStage(cheat.startWorld, cheat.startStage);
      } else {
        resetGame(false, cheat.startWorld, cheat.startStage);
      }
    });
  }
  if (cheatClearRoomBtn) {
    cheatClearRoomBtn.addEventListener('click', () => {
      state.spawnQueue = [];
      for (const e of state.enemies) {
        e.hp = 0; e.barsLeft = 1; e.stunned = false; e.shieldActive = false; e.phaseShiftTimer = 0; e.dead = true;
      }
      state.enemies = [];
      state.raidZone = null;
      cheatScreen.classList.add('hidden');
      if (!audioModal.classList.contains('hidden')) {
        audioModal.classList.add('hidden');
        state.mode = 'playing';
      }
    });
  }

  // ---- WORLD MAP & TALENTS / ARMORY UI ----
  function openWorldMap() {
    state.mode = 'map';
    startScreen.classList.add('hidden');
    gameoverScreen.classList.add('hidden');
    skinScreen.classList.add('hidden');
    talentsScreen.classList.add('hidden');
    renderWorldMap();
    worldMapScreen.classList.remove('hidden');
    updatePersistentUI();
    gpMenu.lockTimer = 0.22;
    refreshGamepadFocus();
  }

  function renderWorldMap() {
    worldMapGrid.innerHTML = '';
    if (state.selectedMapWorld >= save.unlockedWorlds) state.selectedMapWorld = 0;

    REGIONS.forEach((reg) => {
      const btn = document.createElement('button');
      const isLockedPlayable = reg.playable && (reg.idx + 1) > save.unlockedWorlds;
      const isCleared = reg.playable && (save.bestStage[reg.id] || 0) >= ROOMS_PER_WORLD;
      const isSelected = reg.playable && state.selectedMapWorld === reg.idx;

      btn.className = 'map-node' +
        (!reg.playable ? ' placeholder' : isLockedPlayable ? ' locked' : '') +
        (isCleared ? ' cleared' : '') +
        (isSelected ? ' selected' : '');

      if (!reg.playable || isLockedPlayable) btn.disabled = true;

      const best = save.bestStage[reg.id] || 0;
      const statusText = !reg.playable
        ? 'PRÓXIMAMENTE'
        : isLockedPlayable
          ? '🔒 BLOQUEADO'
          : isCleared
            ? '★ COMPLETADO (20/20)'
            : `MEJOR: NV. ${best}/20`;

      btn.innerHTML = `
        <div class="map-node-num"><span>REGIÓN ${reg.num}</span><span>${reg.playable ? `x${reg.hpMult} HP` : '---'}</span></div>
        <div class="map-node-name">${reg.name}</div>
        <div class="map-node-theme">${reg.theme}</div>
        <div class="map-node-prog">${statusText}</div>
      `;
      if (reg.playable && !isLockedPlayable) {
        btn.addEventListener('click', () => {
          window.sound.init();
          window.sound.playHit(false);
          state.selectedMapWorld = reg.idx;
          renderWorldMap();
        });
      }
      worldMapGrid.appendChild(btn);
    });

    const sel = REGIONS[state.selectedMapWorld] || REGIONS[0];
    const rCoins = sel.coinRewards;
    mapRegionDetail.innerHTML = `
      <div>
        <div class="map-detail-title">REGIÓN ${sel.num}: ${sel.name}</div>
        <div class="map-detail-desc">${sel.desc}</div>
      </div>
      <div class="map-detail-badges">
        <span class="map-badge">VIDA ENEMIGOS: x${sel.hpMult}</span>
        <span class="map-badge">PODER REC.: ${sel.recPower}</span>
        <span class="map-badge">JEFES: 🪙 ${rCoins[5]}/${rCoins[10]}/${rCoins[15]}/${rCoins[20]}</span>
      </div>
    `;
  }

  let returnFromTalentsTo = 'menu';
  function openTalentsScreen(from = 'menu') {
    returnFromTalentsTo = from;
    state.mode = 'talents';
    startScreen.classList.add('hidden');
    worldMapScreen.classList.add('hidden');
    gameoverScreen.classList.add('hidden');
    renderTalentsScreen();
    talentsScreen.classList.remove('hidden');
    updatePersistentUI();
  }

  function renderTalentsScreen() {
    updatePersistentUI();
    weaponGridEl.innerHTML = '';
    WEAPONS.forEach((wp) => {
      const unlocked = save.unlockedWeapons.includes(wp.id);
      const equipped = save.selectedWeapon === wp.id;
      const card = document.createElement('div');
      card.className = 'armory-card' + (equipped ? ' equipped' : '');
      const btnLabel = equipped ? 'EQUIPADA' : unlocked ? 'EQUIPAR' : `COMPRAR (🪙 ${wp.cost})`;
      card.innerHTML = `
        <div class="card-head"><span>${wp.icon} ${wp.shortName}</span><span>${unlocked ? 'LISTA' : `🪙 ${wp.cost}`}</span></div>
        <div class="card-sub">${wp.desc}</div>
        <div class="card-stat">${wp.statsLabel}</div>
      `;
      const btn = document.createElement('button');
      btn.className = 'snes-btn card-btn ' + (equipped ? 'primary-btn' : 'secondary-btn');
      btn.textContent = btnLabel;
      btn.disabled = equipped || (!unlocked && save.coins < wp.cost);
      btn.addEventListener('click', () => {
        window.sound.init();
        if (unlocked) {
          save.selectedWeapon = wp.id;
          window.sound.playHit(false);
        } else if (save.coins >= wp.cost) {
          save.coins -= wp.cost;
          save.unlockedWeapons.push(wp.id);
          save.selectedWeapon = wp.id;
          window.sound.playUpgrade();
        }
        persistSave();
        renderTalentsScreen();
      });
      card.appendChild(btn);
      if (unlocked && wp.cost > 0) {
        const refBtn = document.createElement('button');
        refBtn.className = 'snes-btn danger-btn card-btn-refund';
        refBtn.textContent = `REEMBOLSAR (+🪙 ${wp.cost})`;
        refBtn.addEventListener('click', () => {
          window.sound.init();
          save.coins += wp.cost;
          save.unlockedWeapons = save.unlockedWeapons.filter((id) => id !== wp.id);
          if (save.selectedWeapon === wp.id) save.selectedWeapon = 'rifle';
          window.sound.playWaveClear();
          persistSave();
          renderTalentsScreen();
        });
        card.appendChild(refBtn);
      }
      weaponGridEl.appendChild(card);
    });

    talentGridEl.innerHTML = '';
    TALENTS.forEach((tal) => {
      const lv = save.talents[tal.id] || 0;
      const maxLv = tal.costs.length;
      const isMax = lv >= maxLv;
      const cost = isMax ? 0 : tal.costs[lv];
      const card = document.createElement('div');
      card.className = 'talent-card' + (lv > 0 ? ' equipped' : '');
      card.innerHTML = `
        <div class="card-head"><span>${tal.icon} ${tal.name}</span><span>${lv}/${maxLv}</span></div>
        <div class="card-sub">${tal.desc}</div>
        <div class="card-stat">ACTUAL: ${tal.bonusText(lv)}</div>
      `;
      const btn = document.createElement('button');
      btn.className = 'snes-btn card-btn ' + (isMax ? 'secondary-btn' : 'primary-btn');
      btn.textContent = isMax ? 'MÁXIMO' : `MEJORAR (🪙 ${cost})`;
      btn.disabled = isMax || save.coins < cost;
      btn.addEventListener('click', () => {
        if (isMax || save.coins < cost) return;
        window.sound.init();
        save.coins -= cost;
        save.talents[tal.id] = lv + 1;
        window.sound.playUpgrade();
        persistSave();
        renderTalentsScreen();
      });
      card.appendChild(btn);
      talentGridEl.appendChild(card);
    });
  }

  talentsResetBtn.addEventListener('click', () => {
    let refund = 0;
    for (const tal of TALENTS) {
      const lv = save.talents[tal.id] || 0;
      for (let i = 0; i < lv; i++) refund += tal.costs[i];
      save.talents[tal.id] = 0;
    }
    if (refund > 0) {
      save.coins += refund;
      window.sound.init();
      window.sound.playWaveClear();
      persistSave();
      renderTalentsScreen();
    }
  });

  talentsBackBtn.addEventListener('click', () => {
    talentsScreen.classList.add('hidden');
    if (returnFromTalentsTo === 'map') openWorldMap();
    else {
      state.mode = 'menu';
      startScreen.classList.remove('hidden');
      refreshGamepadFocus();
    }
  });

  mapOpenTalentsBtn.addEventListener('click', () => openTalentsScreen('map'));
  mapBackBtn.addEventListener('click', () => {
    worldMapScreen.classList.add('hidden');
    state.mode = 'menu';
    startScreen.classList.remove('hidden');
    refreshGamepadFocus();
  });
  mapPlayBtn.addEventListener('click', () => openSkinSelector(false));

  menuCampaignBtn.addEventListener('click', () => { window.sound.init(); openWorldMap(); });
  menuTalentsBtn.addEventListener('click', () => { window.sound.init(); openTalentsScreen('menu'); });
  menuEndlessBtn.addEventListener('click', () => { window.sound.init(); openSkinSelector(true); });
  menuClassicBtn.addEventListener('click', () => { window.location.href = './classic/index.html'; });
  menuControlsBtn.addEventListener('click', () => {
    window.sound.init();
    controlsModal.classList.remove('hidden');
    gpMenu.lockTimer = 0.22;
    refreshGamepadFocus();
  });
  function closeControlsModal() {
    controlsModal.classList.add('hidden');
    gpMenu.lockTimer = 0.2;
    refreshGamepadFocus();
  }
  closeControlsBtn.addEventListener('click', closeControlsModal);

  // ---- SKIN & WEAPON SELECTOR ----
  function openSkinSelector(endless) {
    state.pendingEndless = endless;
    state.mode = 'skin';
    startScreen.classList.add('hidden');
    worldMapScreen.classList.add('hidden');
    const reg = PLAYABLE_WORLDS[state.selectedMapWorld] || PLAYABLE_WORLDS[0];
    skinModeTag.textContent = endless ? 'MODO INFINITO • TODAS LAS REGIONES' : `REGIÓN ${reg.num}: ${reg.name}`;
    gpMenu.skinIdx = Math.max(0, SKIN_LIST.findIndex((s) => s.id === save.selectedSkin));
    renderSkinGrid();
    renderSkinWeaponStrip();
    skinScreen.classList.remove('hidden');
    gpMenu.lockTimer = 0.25;
    refreshGamepadFocus();
  }

  function closeSkinSelector() {
    skinScreen.classList.add('hidden');
    if (state.pendingEndless) {
      state.mode = 'menu';
      startScreen.classList.remove('hidden');
    } else {
      openWorldMap();
    }
    refreshGamepadFocus();
  }

  function renderSkinWeaponStrip() {
    skinWeaponStrip.innerHTML = '';
    WEAPONS.forEach((wp) => {
      if (!save.unlockedWeapons.includes(wp.id)) return;
      const btn = document.createElement('button');
      btn.className = 'snes-btn secondary-btn weapon-pill-btn' + (save.selectedWeapon === wp.id ? ' active' : '');
      btn.textContent = `${wp.icon} ${wp.shortName}`;
      btn.addEventListener('click', () => {
        window.sound.init();
        window.sound.playHit(false);
        save.selectedWeapon = wp.id;
        persistSave();
        renderSkinWeaponStrip();
      });
      skinWeaponStrip.appendChild(btn);
    });
  }

  function renderSkinGrid() {
    skinGridEl.innerHTML = '';
    SKIN_LIST.forEach((sk, idx) => {
      const card = document.createElement('button');
      card.className = 'skin-card' + (sk.isCustom ? ' skin-card-custom' : '') + (save.selectedSkin === sk.id ? ' selected' : '');
      const preview = document.createElement('canvas');
      preview.width = 48;
      preview.height = 56;
      const pctx = preview.getContext('2d');
      pctx.imageSmoothingEnabled = false;
      const spriteFrame = sk.isCustom && window.Sprites.buildCustomHero
        ? window.Sprites.buildCustomHero(getActiveOutfit('custom')).frames[0]
        : (window.Sprites.skins[sk.id] ? window.Sprites.skins[sk.id].frames[0] : window.Sprites.skins.kiuto.frames[0]);
      pctx.drawImage(spriteFrame, 4, 2, 40, 52);
      const nameEl = document.createElement('span');
      nameEl.className = 'skin-name';
      nameEl.textContent = sk.isCustom ? '✎ CUSTOM' : sk.name;
      card.appendChild(preview);
      card.appendChild(nameEl);
      card.addEventListener('click', () => {
        window.sound.init();
        window.sound.playHit(false);
        save.selectedSkin = sk.id;
        persistSave();
        gpMenu.skinIdx = idx;
        renderSkinGrid();
        refreshGamepadFocus();
      });
      skinGridEl.appendChild(card);
    });
  }

  // ---- VESTIDOR (CUSTOMIZACIÓN MODULAR 3/4 EN VIVO) ----
  let wardrobeReturnTo = 'menu';
  function openWardrobe(returnTo = 'menu') {
    wardrobeReturnTo = returnTo;
    state.mode = 'wardrobe';
    startScreen.classList.add('hidden');
    skinScreen.classList.add('hidden');
    wardrobeScreen.classList.remove('hidden');
    renderWardrobeUI();
    renderWardrobePreview();
  }

  function closeWardrobe() {
    wardrobeScreen.classList.add('hidden');
    persistSave();
    if (wardrobeReturnTo === 'skin') {
      openSkinSelector(state.pendingEndless);
    } else {
      state.mode = 'menu';
      startScreen.classList.remove('hidden');
      refreshGamepadFocus();
    }
  }

  function renderWardrobeUI() {
    const cat = window.Sprites.customCatalog;
    if (!cat) return;

    // Copiar base de un preset al slot CUSTOM (los presets nunca se modifican)
    wardrobePresetsEl.innerHTML = '';
    SKIN_LIST.filter((s) => !s.isCustom).forEach((sk) => {
      const btn = document.createElement('button');
      btn.className = 'snes-btn secondary-btn preset-pill';
      btn.textContent = sk.name;
      btn.addEventListener('click', () => {
        window.sound.init();
        window.sound.playHit(false);
        if (window.Sprites.outfitPresets && window.Sprites.outfitPresets[sk.id]) {
          save.outfit = { ...window.Sprites.outfitPresets[sk.id] };
        }
        save.selectedSkin = 'custom';
        persistSave();
        renderWardrobeUI();
      });
      wardrobePresetsEl.appendChild(btn);
    });

    const sections = [
      { label: 'PIEL / ESPECIE', key: 'skin', items: cat.skins },
      { label: 'PEINADO / CABEZA', key: 'hair', items: cat.hairs, colorKey: 'hairColor', colors: cat.hairColors },
      { label: 'CAMISETA / TORSO', key: 'shirt', items: cat.shirts, colorKey: 'shirtColor', colors: cat.shirtColors },
      { label: 'PANTALÓN', key: 'pants', items: cat.pants, colorKey: 'pantColor', colors: cat.pantColors },
      { label: 'BOTAS / CALZADO', key: 'boots', items: cat.boots, colorKey: 'bootColor', colors: cat.bootColors },
      { label: 'ACCESORIO', key: 'accessory', items: cat.accessories },
    ];

    wardrobeControlsEl.innerHTML = '';
    sections.forEach((sec) => {
      const row = document.createElement('div');
      row.className = 'wardrobe-row';
      const curItem = sec.items.find((it) => it.id === save.outfit[sec.key]) || sec.items[0];
      const head = document.createElement('div');
      head.className = 'wardrobe-row-head';
      head.innerHTML = `<span>${sec.label}</span><span class="wardrobe-row-val">${curItem.name}</span>`;
      row.appendChild(head);

      const chips = document.createElement('div');
      chips.className = 'wardrobe-chips';
      sec.items.forEach((it) => {
        const chip = document.createElement('button');
        chip.className = 'wardrobe-chip' + (save.outfit[sec.key] === it.id ? ' active' : '');
        chip.textContent = it.name;
        chip.addEventListener('click', () => {
          window.sound.init();
          window.sound.playHit(false);
          save.outfit[sec.key] = it.id;
          save.selectedSkin = 'custom';
          persistSave();
          renderWardrobeUI();
        });
        chips.appendChild(chip);
      });
      row.appendChild(chips);

      if (sec.colors) {
        const swatches = document.createElement('div');
        swatches.className = 'wardrobe-swatches';
        sec.colors.forEach((col) => {
          const sw = document.createElement('button');
          sw.className = 'color-swatch' + (save.outfit[sec.colorKey] === col.id ? ' active' : '');
          sw.style.background = col.id;
          sw.title = col.name;
          sw.addEventListener('click', () => {
            window.sound.init();
            window.sound.playHit(false);
            save.outfit[sec.colorKey] = col.id;
            save.selectedSkin = 'custom';
            persistSave();
            renderWardrobeUI();
          });
          swatches.appendChild(sw);
        });
        row.appendChild(swatches);
      }

      wardrobeControlsEl.appendChild(row);
    });

    const wp = getWeapon();
    if (wardrobeStageLabel) wardrobeStageLabel.textContent = `SLOT CUSTOM • ${wp.shortName}`;
  }

  function renderWardrobePreview() {
    if (!wardrobePreviewCanvas) return;
    const pctx = wardrobePreviewCanvas.getContext('2d');
    pctx.imageSmoothingEnabled = false;
    const pw = wardrobePreviewCanvas.width, ph = wardrobePreviewCanvas.height;
    pctx.clearRect(0, 0, pw, ph);

    // Pedestal 32-bit
    pctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    pctx.beginPath(); pctx.ellipse(pw / 2, ph - 26, 42, 12, 0, 0, Math.PI * 2); pctx.fill();
    pctx.strokeStyle = 'rgba(114, 239, 221, 0.45)';
    pctx.lineWidth = 2;
    pctx.beginPath(); pctx.ellipse(pw / 2, ph - 26, 46, 14, 0, 0, Math.PI * 2); pctx.stroke();

    const built = window.Sprites.buildCustomHero(save.outfit);
    const walkSeq = [0, 1, 0, 2];
    const frame = built.frames[walkSeq[Math.floor(state.time * 5) % 4]];
    const facingLeft = Math.sin(state.time * 0.7) < -0.55;

    pctx.save();
    pctx.translate(pw / 2, ph - 32);
    if (facingLeft) pctx.scale(-1, 1);
    pctx.drawImage(frame, -56, -142, 112, 146);
    // Weapon preview in hand
    const wSpr = window.Sprites.weapons && window.Sprites.weapons[save.selectedWeapon || 'rifle'];
    if (wSpr) {
      const aimBob = Math.sin(state.time * 3) * 0.08;
      pctx.save();
      pctx.translate(18, -46);
      pctx.rotate(aimBob);
      pctx.drawImage(wSpr, -12, -20, 72, 36);
      pctx.restore();
    }
    pctx.restore();
  }

  if (menuWardrobeBtn) menuWardrobeBtn.addEventListener('click', () => { window.sound.init(); openWardrobe('menu'); });
  if (skinWardrobeBtn) skinWardrobeBtn.addEventListener('click', () => { window.sound.init(); openWardrobe('skin'); });
  if (skinResetBtn) {
    skinResetBtn.addEventListener('click', () => {
      window.sound.init();
      window.sound.playWaveClear();
      save.selectedSkin = 'kiuto';
      if (window.Sprites.outfitPresets && window.Sprites.outfitPresets.kiuto) {
        save.outfit = { ...window.Sprites.outfitPresets.kiuto };
      }
      gpMenu.skinIdx = 0;
      persistSave();
      renderSkinGrid();
      refreshGamepadFocus();
    });
  }
  if (wardrobeResetBtn) {
    wardrobeResetBtn.addEventListener('click', () => {
      window.sound.init();
      window.sound.playWaveClear();
      if (window.Sprites.outfitPresets && window.Sprites.outfitPresets.kiuto) {
        save.outfit = { ...window.Sprites.outfitPresets.kiuto };
      }
      save.selectedSkin = 'custom';
      persistSave();
      renderWardrobeUI();
    });
  }
  if (wardrobeBackBtn) wardrobeBackBtn.addEventListener('click', closeWardrobe);
  if (wardrobeRandomBtn) {
    wardrobeRandomBtn.addEventListener('click', () => {
      window.sound.init();
      window.sound.playUpgrade();
      const cat = window.Sprites.customCatalog;
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
      save.outfit = {
        skin: pick(cat.skins),
        hair: pick(cat.hairs),
        hairColor: pick(cat.hairColors),
        shirt: pick(cat.shirts),
        shirtColor: pick(cat.shirtColors),
        pants: pick(cat.pants),
        pantColor: pick(cat.pantColors),
        boots: pick(cat.boots),
        bootColor: pick(cat.bootColors),
        accessory: pick(cat.accessories),
      };
      save.selectedSkin = 'custom';
      persistSave();
      renderWardrobeUI();
    });
  }

  function launchGameWithSelectedSkin() {
    window.sound.init();
    window.sound.playUpgrade();
    skinScreen.classList.add('hidden');
    hudEl.classList.remove('hidden');
    const wStart = cheat.unlocked ? cheat.startWorld : (state.pendingEndless ? 0 : state.selectedMapWorld);
    const sStart = cheat.unlocked ? cheat.startStage : 1;
    resetGame(state.pendingEndless, wStart, sStart);
  }

  skinBackBtn.addEventListener('click', closeSkinSelector);
  skinPlayBtn.addEventListener('click', launchGameWithSelectedSkin);

  // ---- FULLSCREEN & PWA INSTALL (MOBILE) ----
  function toggleFullscreen() {
    window.sound.init();
    const docEl = document.documentElement;
    const isFs = document.fullscreenElement || document.webkitFullscreenElement;
    if (!isFs) {
      const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
      if (req) {
        Promise.resolve(req.call(docEl)).then(() => {
          if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {});
        }).catch(() => {});
      }
    } else {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) exit.call(document);
    }
  }
  if (fullscreenBtn) fullscreenBtn.addEventListener('click', toggleFullscreen);
  if (titleFullscreenBtn) titleFullscreenBtn.addEventListener('click', toggleFullscreen);

  let deferredInstallPrompt = null;
  const isStandalonePWA =
    window.matchMedia('(display-mode: fullscreen)').matches ||
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  if (isStandalonePWA && installOverlay) installOverlay.classList.add('dismissed');
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (titleInstallBtn && isTouchMobile && !isStandalonePWA) titleInstallBtn.classList.remove('hidden');
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (installOverlay) installOverlay.classList.add('dismissed');
    if (titleInstallBtn) titleInstallBtn.classList.add('hidden');
  });

  function triggerPWAInstall() {
    window.sound.init();
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.then((choice) => {
        if (choice && choice.outcome === 'accepted' && installOverlay) installOverlay.classList.add('dismissed');
        deferredInstallPrompt = null;
      }).catch(() => {});
    } else if (installHint) {
      const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
      installHint.textContent = isIOS
        ? 'En Safari toca Compartir (□↑) y luego "Agregar a inicio".'
        : 'Abre el menú (⋮) de tu navegador y toca "Instalar aplicación".';
      installHint.classList.remove('hidden');
    }
  }
  if (installAppBtn) installAppBtn.addEventListener('click', triggerPWAInstall);
  if (titleInstallBtn) titleInstallBtn.addEventListener('click', triggerPWAInstall);
  if (dismissInstallBtn) dismissInstallBtn.addEventListener('click', () => {
    window.sound.init();
    if (installOverlay) installOverlay.classList.add('dismissed');
  });

  // ---- INPUT STATE (KEYBOARD, MOUSE, TOUCH, XBOX GAMEPAD) ----
  const keys = {};
  const mouse = { x: W / 2, y: H / 2, down: false };
  const touchState = { moveId: null, moveX: 0, moveY: 0, shooting: false, dash: false };

  function updateMousePos(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    mouse.x = ((clientX - rect.left) / rect.width) * W;
    mouse.y = ((clientY - rect.top) / rect.height) * H;
  }

  window.addEventListener('mousemove', (e) => updateMousePos(e.clientX, e.clientY));
  canvas.addEventListener('mousedown', (e) => {
    if (e.button === 0) { window.sound.init(); mouse.down = true; updateMousePos(e.clientX, e.clientY); }
  });
  window.addEventListener('mouseup', (e) => { if (e.button === 0) mouse.down = false; });

  if (touchMoveZone) {
    const maxKnobR = 28;
    const handleStickTouch = (t) => {
      const rect = touchMoveBase.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = t.clientX - cx;
      const dy = t.clientY - cy;
      const d = Math.hypot(dx, dy);
      const clamped = Math.min(d, maxKnobR);
      const ang = Math.atan2(dy, dx);
      touchMoveKnob.style.transform = `translate(calc(-50% + ${Math.cos(ang) * clamped}px), calc(-50% + ${Math.sin(ang) * clamped}px))`;
      if (d > 6) {
        const mag = Math.min(1, d / maxKnobR);
        touchState.moveX = Math.cos(ang) * mag;
        touchState.moveY = Math.sin(ang) * mag;
      } else {
        touchState.moveX = 0; touchState.moveY = 0;
      }
    };
    const resetStick = () => {
      touchState.moveId = null; touchState.moveX = 0; touchState.moveY = 0;
      touchMoveKnob.style.transform = 'translate(-50%, -50%)';
    };
    touchMoveZone.addEventListener('touchstart', (e) => {
      e.preventDefault(); window.sound.init();
      for (const t of e.changedTouches) {
        if (touchState.moveId === null) { touchState.moveId = t.identifier; handleStickTouch(t); }
      }
    }, { passive: false });
    touchMoveZone.addEventListener('touchmove', (e) => {
      e.preventDefault();
      for (const t of e.changedTouches) { if (t.identifier === touchState.moveId) handleStickTouch(t); }
    }, { passive: false });
    touchMoveZone.addEventListener('touchend', (e) => {
      for (const t of e.changedTouches) { if (t.identifier === touchState.moveId) resetStick(); }
    });
    touchMoveZone.addEventListener('touchcancel', (e) => {
      for (const t of e.changedTouches) { if (t.identifier === touchState.moveId) resetStick(); }
    });
  }
  if (touchShootBtn) {
    touchShootBtn.addEventListener('touchstart', (e) => { e.preventDefault(); window.sound.init(); touchState.shooting = true; touchShootBtn.classList.add('active'); }, { passive: false });
    const endShoot = (e) => { e.preventDefault(); touchState.shooting = false; touchShootBtn.classList.remove('active'); };
    touchShootBtn.addEventListener('touchend', endShoot, { passive: false });
    touchShootBtn.addEventListener('touchcancel', endShoot, { passive: false });
  }
  if (touchDashBtn) {
    touchDashBtn.addEventListener('touchstart', (e) => {
      e.preventDefault(); window.sound.init(); touchState.dash = true; touchDashBtn.classList.add('active');
      if (state.mode === 'playing') triggerDash();
    }, { passive: false });
    const endDash = (e) => { e.preventDefault(); touchState.dash = false; touchDashBtn.classList.remove('active'); };
    touchDashBtn.addEventListener('touchend', endDash, { passive: false });
    touchDashBtn.addEventListener('touchcancel', endDash, { passive: false });
  }

  // Xbox Gamepad
  const gpState = {
    moveX: 0, moveY: 0, shoot: false, dash: false,
    prevLB: false, prevStart: false, prevA: false, prevB: false, prevX: false, prevY: false,
    prevUp: false, prevDown: false, prevLeft: false, prevRight: false, navRepeatTimer: 0,
  };
  const gpMenu = { startIdx: 0, audioIdx: 0, upgradeIdx: 0, skinIdx: 0, endIdx: 0, lockTimer: 0 };
  const titleMenuBtns = [menuCampaignBtn, menuTalentsBtn, menuBossTestBtn, menuWardrobeBtn, menuEndlessBtn, menuClassicBtn, menuControlsBtn, startAudioBtn, menuCheatBtn].filter(Boolean);

  function getAudioMenuEls() {
    const els = [
      masterSlider.closest('.slider-group'),
      musicSlider.closest('.slider-group'),
      sfxSlider.closest('.slider-group'),
      cursorSlider.closest('.slider-group'),
      crtToggle.closest('.toggle-row'),
      muteAllBtn,
    ];
    if (!pauseExitBtn.classList.contains('hidden')) els.push(pauseExitBtn);
    els.push(closeAudioBtn);
    return els;
  }

  function refreshGamepadFocus() {
    document.querySelectorAll('.gp-focus').forEach((el) => el.classList.remove('gp-focus'));
    if (!audioModal.classList.contains('hidden')) {
      const aEls = getAudioMenuEls();
      gpMenu.audioIdx = Math.min(gpMenu.audioIdx, aEls.length - 1);
      if (aEls[gpMenu.audioIdx]) aEls[gpMenu.audioIdx].classList.add('gp-focus');
      return;
    }
    if (!controlsModal.classList.contains('hidden')) { closeControlsBtn.classList.add('gp-focus'); return; }
    if (state.mode === 'menu' && titleMenuBtns[gpMenu.startIdx]) titleMenuBtns[gpMenu.startIdx].classList.add('gp-focus');
    else if (state.mode === 'skin') {
      const cards = skinGridEl.querySelectorAll('.skin-card');
      if (cards[gpMenu.skinIdx]) cards[gpMenu.skinIdx].classList.add('gp-focus');
    } else if (state.mode === 'upgrade') {
      const cards = upgradeCardsEl.querySelectorAll('.upgrade-card');
      if (cards[gpMenu.upgradeIdx]) cards[gpMenu.upgradeIdx].classList.add('gp-focus');
    } else if (state.mode === 'gameover' || state.mode === 'victory') {
      const btns = [restartBtn, endTalentsBtn, endMapBtn, endMenuBtn];
      gpMenu.endIdx = Math.min(gpMenu.endIdx, btns.length - 1);
      if (btns[gpMenu.endIdx]) btns[gpMenu.endIdx].classList.add('gp-focus');
    }
  }

  function adjustSlider(sliderEl, delta) {
    const min = parseInt(sliderEl.min || '0', 10);
    const max = parseInt(sliderEl.max || '100', 10);
    const next = clamp(parseInt(sliderEl.value, 10) + delta, min, max);
    sliderEl.value = String(next);
    sliderEl.dispatchEvent(new Event('input'));
  }

  function pollGamepad(dt) {
    if (gpMenu.lockTimer > 0) gpMenu.lockTimer = Math.max(0, gpMenu.lockTimer - dt);
    if (gpState.navRepeatTimer > 0) gpState.navRepeatTimer = Math.max(0, gpState.navRepeatTimer - dt);
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let gp = null;
    for (let i = 0; i < pads.length; i++) if (pads[i] && pads[i].connected) { gp = pads[i]; break; }
    if (!gp) { gpState.moveX = 0; gpState.moveY = 0; gpState.shoot = false; gpState.dash = false; return; }

    const btn = (idx) => !!(gp.buttons[idx] && (gp.buttons[idx].pressed || gp.buttons[idx].value > 0.25));
    const dz = 0.22;
    const ax0 = gp.axes[0] || 0, ax1 = gp.axes[1] || 0;
    let lx = Math.abs(ax0) > dz ? ax0 : 0, ly = Math.abs(ax1) > dz ? ax1 : 0;
    if (btn(14)) lx = -1; if (btn(15)) lx = 1; if (btn(12)) ly = -1; if (btn(13)) ly = 1;
    gpState.moveX = lx; gpState.moveY = ly;

    const rx = Math.abs(gp.axes[2] || 0) > dz ? gp.axes[2] : 0;
    const ry = Math.abs(gp.axes[3] || 0) > dz ? gp.axes[3] : 0;
    if ((rx !== 0 || ry !== 0) && state.player) {
      mouse.x = state.player.x + rx * 80;
      mouse.y = state.player.y + ry * 80;
    }

    gpState.shoot = state.mode === 'playing' && (btn(7) || btn(2));
    gpState.dash = state.mode === 'playing' && (btn(6) || btn(0));

    const curLB = btn(4), curStart = btn(9), curA = btn(0), curB = btn(1), curX = btn(2), curY = btn(3);
    const curUp = btn(12) || ax1 < -0.55, curDown = btn(13) || ax1 > 0.55;
    const curLeft = btn(14) || ax0 < -0.55, curRight = btn(15) || ax0 > 0.55;

    const navUp = curUp && (!gpState.prevUp || gpState.navRepeatTimer <= 0);
    const navDown = curDown && (!gpState.prevDown || gpState.navRepeatTimer <= 0);
    const navLeft = curLeft && (!gpState.prevLeft || gpState.navRepeatTimer <= 0);
    const navRight = curRight && (!gpState.prevRight || gpState.navRepeatTimer <= 0);
    if (navUp || navDown || navLeft || navRight) {
      gpState.navRepeatTimer = (!gpState.prevUp && !gpState.prevDown && !gpState.prevLeft && !gpState.prevRight) ? 0.28 : 0.14;
    }

    if (curLB && !gpState.prevLB && state.mode === 'playing') { window.sound.init(); toggleSpeed2x(); }
    if (curStart && !gpState.prevStart && gpMenu.lockTimer <= 0) {
      window.sound.init();
      if (!audioModal.classList.contains('hidden')) closeAudioModal();
      else if (!controlsModal.classList.contains('hidden')) closeControlsModal();
      else if (state.mode === 'menu') titleMenuBtns[gpMenu.startIdx].click();
      else if (state.mode === 'skin') launchGameWithSelectedSkin();
      else if (state.mode === 'playing') openAudioModal();
      else if (state.mode === 'gameover' || state.mode === 'victory') restartBtn.click();
    }

    if (gpMenu.lockTimer <= 0) {
      if (!audioModal.classList.contains('hidden')) {
        const aEls = getAudioMenuEls();
        if (navUp) { gpMenu.audioIdx = (gpMenu.audioIdx - 1 + aEls.length) % aEls.length; refreshGamepadFocus(); }
        else if (navDown) { gpMenu.audioIdx = (gpMenu.audioIdx + 1) % aEls.length; refreshGamepadFocus(); }
        else if (navLeft || navRight) {
          const step = navRight ? 5 : -5;
          if (gpMenu.audioIdx === 0) adjustSlider(masterSlider, step);
          else if (gpMenu.audioIdx === 1) adjustSlider(musicSlider, step);
          else if (gpMenu.audioIdx === 2) adjustSlider(sfxSlider, step);
          else if (gpMenu.audioIdx === 3) adjustSlider(cursorSlider, navRight ? 10 : -10);
        }
        if (curA && !gpState.prevA) {
          window.sound.init();
          const curEl = aEls[gpMenu.audioIdx];
          if (curEl === crtToggle.closest('.toggle-row')) { crtToggle.checked = !crtToggle.checked; crtToggle.dispatchEvent(new Event('change')); }
          else if (curEl === muteAllBtn) muteAllBtn.click();
          else if (curEl === pauseExitBtn) returnToTitleMenu();
          else if (curEl === closeAudioBtn) closeAudioModal();
        }
        if (curB && !gpState.prevB) closeAudioModal();
      } else if (!controlsModal.classList.contains('hidden')) {
        if ((curA && !gpState.prevA) || (curB && !gpState.prevB)) closeControlsModal();
      } else if (state.mode === 'menu') {
        if (navUp) { gpMenu.startIdx = (gpMenu.startIdx - 1 + titleMenuBtns.length) % titleMenuBtns.length; refreshGamepadFocus(); }
        else if (navDown) { gpMenu.startIdx = (gpMenu.startIdx + 1) % titleMenuBtns.length; refreshGamepadFocus(); }
        if (curA && !gpState.prevA) { window.sound.init(); titleMenuBtns[gpMenu.startIdx].click(); }
      } else if (state.mode === 'skin') {
        const total = SKIN_LIST.length;
        let moved = false;
        if (navLeft) { gpMenu.skinIdx = (gpMenu.skinIdx - 1 + total) % total; moved = true; }
        if (navRight) { gpMenu.skinIdx = (gpMenu.skinIdx + 1) % total; moved = true; }
        if (navUp) { gpMenu.skinIdx = (gpMenu.skinIdx - 5 + total) % total; moved = true; }
        if (navDown) { gpMenu.skinIdx = (gpMenu.skinIdx + 5) % total; moved = true; }
        if (moved) { save.selectedSkin = SKIN_LIST[gpMenu.skinIdx].id; persistSave(); renderSkinGrid(); refreshGamepadFocus(); }
        if (curA && !gpState.prevA) launchGameWithSelectedSkin();
        if (curB && !gpState.prevB) closeSkinSelector();
      } else if (state.mode === 'upgrade') {
        const cards = upgradeCardsEl.querySelectorAll('.upgrade-card');
        if (cards.length > 0) {
          if (navLeft || navUp) { gpMenu.upgradeIdx = (gpMenu.upgradeIdx - 1 + cards.length) % cards.length; refreshGamepadFocus(); }
          else if (navRight || navDown) { gpMenu.upgradeIdx = (gpMenu.upgradeIdx + 1) % cards.length; refreshGamepadFocus(); }
          if (curA && !gpState.prevA && cards[gpMenu.upgradeIdx]) cards[gpMenu.upgradeIdx].click();
          if (curX && !gpState.prevX && cards[0]) cards[0].click();
          if (curY && !gpState.prevY && cards[1]) cards[1].click();
          if (curB && !gpState.prevB && cards[2]) cards[2].click();
        }
      } else if (state.mode === 'gameover' || state.mode === 'victory') {
        const btns = [restartBtn, endTalentsBtn, endMapBtn, endMenuBtn];
        if (navLeft || navUp) { gpMenu.endIdx = (gpMenu.endIdx - 1 + btns.length) % btns.length; refreshGamepadFocus(); }
        else if (navRight || navDown) { gpMenu.endIdx = (gpMenu.endIdx + 1) % btns.length; refreshGamepadFocus(); }
        if (curA && !gpState.prevA && btns[gpMenu.endIdx]) btns[gpMenu.endIdx].click();
      }
    }

    gpState.prevLB = curLB; gpState.prevStart = curStart;
    gpState.prevA = curA; gpState.prevB = curB; gpState.prevX = curX; gpState.prevY = curY;
    gpState.prevUp = curUp; gpState.prevDown = curDown; gpState.prevLeft = curLeft; gpState.prevRight = curRight;
  }

  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    keys[k] = true;
    if (e.code === 'Space') { keys['space'] = true; if (state.mode === 'playing') e.preventDefault(); }
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys['shift'] = true;

    if (k === 't' && state.mode === 'playing') toggleSpeed2x();

    if (k === 'o' || e.code === 'Escape') {
      if (!cheatScreen.classList.contains('hidden')) cheatScreen.classList.add('hidden');
      else if (!audioModal.classList.contains('hidden')) closeAudioModal();
      else if (!controlsModal.classList.contains('hidden')) closeControlsModal();
      else if (state.mode === 'wardrobe') closeWardrobe();
      else if (state.mode === 'skin') closeSkinSelector();
      else if (state.mode === 'playing' || state.mode === 'menu') openAudioModal();
    }
    if (state.mode === 'menu' && audioModal.classList.contains('hidden') && controlsModal.classList.contains('hidden') && cheatScreen.classList.contains('hidden')) {
      if (k === 'arrowup' || k === 'w') { gpMenu.startIdx = (gpMenu.startIdx - 1 + titleMenuBtns.length) % titleMenuBtns.length; refreshGamepadFocus(); }
      else if (k === 'arrowdown' || k === 's') { gpMenu.startIdx = (gpMenu.startIdx + 1) % titleMenuBtns.length; refreshGamepadFocus(); }
      else if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); titleMenuBtns[gpMenu.startIdx].click(); }
    } else if (state.mode === 'skin') {
      const total = SKIN_LIST.length;
      if (k === 'arrowleft' || k === 'a') gpMenu.skinIdx = (gpMenu.skinIdx - 1 + total) % total;
      else if (k === 'arrowright' || k === 'd') gpMenu.skinIdx = (gpMenu.skinIdx + 1) % total;
      else if (k === 'arrowup' || k === 'w') gpMenu.skinIdx = (gpMenu.skinIdx - 5 + total) % total;
      else if (k === 'arrowdown' || k === 's') gpMenu.skinIdx = (gpMenu.skinIdx + 5) % total;
      else if (e.code === 'Enter') { launchGameWithSelectedSkin(); return; }
      else return;
      save.selectedSkin = SKIN_LIST[gpMenu.skinIdx].id;
      persistSave();
      renderSkinGrid();
      refreshGamepadFocus();
    }
    if (state.mode === 'upgrade' && ['1', '2', '3'].includes(e.key)) {
      const idx = parseInt(e.key, 10) - 1;
      if (state.currentUpgradeChoices[idx]) applyUpgrade(state.currentUpgradeChoices[idx]);
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
    if (e.code === 'Space') keys['space'] = false;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys['shift'] = false;
  });

  // ---- HELPERS ----
  const rand = (min, max) => Math.random() * (max - min) + min;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);

  function createPlayer() {
    const t = save.talents;
    const wp = getWeapon();
    const maxHp = 100 + (t.vit || 0) * 8;
    const baseSpeed = 88 * (1 + (t.agi || 0) * 0.03);
    const baseDashCd = 1.85 * (1 - (t.dash || 0) * 0.04);
    const baseCrit = 0.05 + (t.crit || 0) * 0.03;

    return {
      skin: save.selectedSkin,
      outfit: { ...getActiveOutfit(save.selectedSkin) },
      weaponId: wp.id,
      isMoving: false,
      x: W / 2,
      y: H - WALL - 42,
      radius: 7,
      angle: -Math.PI / 2,
      hp: maxHp,
      maxHp,
      speed: baseSpeed,
      dashCooldown: baseDashCd,
      dashTimer: 0,
      dashDuration: 0.15 * (1 + (t.dashlen || 0) * 0.05),
      dashActiveTimer: 0,
      dashSpeedBoost: 0,
      dashDirX: 0,
      dashDirY: 0,
      fireTimer: 0,
      shotCounter: 0,
      bonusDmgPct: 0,
      bonusFireRatePct: (t.rof || 0) * 0.03,
      bulletSpeedMult: 1.0,
      bulletSizeBonus: 0,
      knockbackMult: 1.0,
      critChance: baseCrit,
      critMult: 1.5 + (t.critdmg || 0) * 0.08,
      roomShieldMax: (t.shield || 0) * 8,
      roomShield: (t.shield || 0) * 8,
      reviveReady: (t.revive || 0) > 0,
      sideShots: 0,
      extraFrontShots: 0,
      execLv: 0,
      lifestealPool: 0,
      lsCapTimer: 0,
      lsUsedThisSec: 0,
      pierce: 0,
      explosiveLv: 0,
      chainLv: 0,
      chainCd: 0,
      frostLv: 0,
      chemAura: 0,
      auraTick: 0,
      auraBlockCd: 0,
      orbitals: 0,
      orbitalAngle: 0,
      orbitalHitCd: new Map(),
      bioSiphon: 0,
      siphonKills: 0,
      siphonOrbCd: 0,
      dashMineLv: 0,
      dashMineCd: 0,
      drones: 0,
      droneTimer: 0,
      droneAngle: 0,
      ricochet: 0,
      plasmaConv: false,
      unstableCharge: false,
      hasAegis: false,
      aegisReady: false,
      aegisTimer: 0,
      stormCore: false,
      stormCd: 0,
      invulnTimer: 0,
      markedTimer: 0,
      recoil: 0,
      muzzleFlash: 0,
      walkPhase: 0,
    };
  }

  function resetGame(isEndlessStart = false, startWorldIdx = 0, startStageNum = 1) {
    state.bossTestMode = false;
    state.colossus = null;
    state.worldIdx = clamp(startWorldIdx, 0, PLAYABLE_WORLDS.length - 1);
    state.stageInWorld = clamp(startStageNum, 1, ROOMS_PER_WORLD);
    state.endlessLoop = 0;
    state.startedEndless = isEndlessStart;
    state.score = 0;
    state.kills = 0;
    state.runCoins = 0;
    state.runTimeSec = 0;
    state.playSaveTimer = 0;
    state.damageLog = [];
    state.damageBySource = {};
    state.lastHitSource = null;
    state.combo = 0;
    if (save.stats) { save.stats.runs = (save.stats.runs || 0) + 1; persistSave(); }
    state.comboTimer = 0;
    state.shake = 0;
    state.hitStop = 0;
    state.stageClearDelay = 0;
    state.upgradeLevels = {};
    state.player = createPlayer();

    bossBarContainer.classList.add('hidden');
    renderBuildBar();
    updatePersistentUI();
    startStage(state.worldIdx, state.stageInWorld);
  }

  function showBanner(title, sub, duration = 4.2) {
    bannerTitle.textContent = title;
    bannerSub.textContent = sub;
    waveBanner.classList.remove('hidden');
    waveBanner.style.opacity = '1';
    waveBanner.style.animation = 'none';
    void waveBanner.offsetWidth;
    waveBanner.style.animation = '';
    state.bannerTimer = duration <= 1.0 ? duration : Math.max(3.8, duration + 1.6);
  }

  function buildStageQueue(wIdx, stageNum) {
    const q = [];
    const w = PLAYABLE_WORLDS[wIdx % PLAYABLE_WORLDS.length];
    const bossCfg = w.bosses[stageNum];
    if (bossCfg) {
      if (bossCfg.dual) {
        q.push(`${bossCfg.type}a`, `${bossCfg.type}b`);
      } else {
        q.push(bossCfg.type);
      }
      const escorts = 4 + Math.floor(stageNum / 5) * 2;
      for (let i = 0; i < escorts; i++) {
        q.push(w.enemies[i % 3]);
      }
      return q;
    }

    // Progressive introduction of each world's 5 exclusive enemies across stages 1..19
    const unlockCount = stageNum <= 2 ? 2 : stageNum <= 6 ? 3 : stageNum <= 11 ? 4 : 5;
    const pool = w.enemies.slice(0, unlockCount);
    const total = Math.round(22 + stageNum * 2.1 + state.endlessLoop * 14);
    for (let i = 0; i < total; i++) {
      q.push(pool[Math.floor(Math.random() * pool.length)]);
    }
    return q;
  }

  function startStage(wIdx, stageNum) {
    state.worldIdx = wIdx;
    state.stageInWorld = stageNum;
    state.enemies = [];
    state.bullets = [];
    state.enemyBullets = [];
    state.hazards = [];
    state.mortars = [];
    state.lasers = [];
    state.bossClones = [];
    state.mines = [];
    state.raidZone = null;
    state.pickups = [];
    state.lightningArcs = [];
    state.bossElapsed = 0;
    state.stageClearDelay = 0;
    bossBarContainer.classList.add('hidden');

    if (state.player) {
      if (stageNum === 1) {
        state.decals = [];
        generateClutter(currentWorld().id);
        state.player.x = W / 2;
        state.player.y = H - WALL - 42;
      }
      if (state.player.hasAegis) {
        state.player.aegisReady = true;
        state.player.aegisTimer = 0;
      }
      if (state.player.roomShieldMax > 0) {
        state.player.roomShield = state.player.roomShieldMax;
      }
    }

    state.spawnQueue = buildStageQueue(wIdx, stageNum);
    state.spawnTimer = 0.4;
    state.mode = 'playing';

    const w = currentWorld();
    const displayWorld = state.endlessLoop * PLAYABLE_WORLDS.length + wIdx + 1;
    const bossCfg = w.bosses[stageNum];
    const roomTitle = w.rooms[stageNum - 1] || w.name;

    if (bossCfg) {
      window.sound.playMusic('boss');
      window.sound.playBossRoar();
      addShake(8);
      const label = stageNum === 20 ? 'JEFE FINAL' : 'SUB-JEFE';
      showBanner(`${label}: ${bossCfg.name}`, `MUNDO ${displayWorld}-${stageNum} • ${bossCfg.bars} FASES`, 2.6);
    } else {
      const mIdx = Math.floor((stageNum - 1) / 7) % w.musicPool.length;
      window.sound.playMusic(w.musicPool[mIdx]);
      showBanner(`NIVEL ${totalStageNumber()} • MUNDO ${displayWorld}-${stageNum}`, roomTitle, 1.9);
    }
    updateHUD();
  }

  let nextEnemyId = 1;
  function spawnEnemy(type, xOverride, yOverride) {
    const sp = SPAWN_POINTS[Math.floor(Math.random() * SPAWN_POINTS.length)];
    const x = xOverride !== undefined ? xOverride : sp.x + rand(-6, 6);
    const y = yOverride !== undefined ? yOverride : sp.y + rand(-6, 6);
    const w = currentWorld();
    const stg = state.stageInWorld;
    const endlessMult = Math.pow(1.45, state.endlessLoop);

    // Steep world multiplier + smooth 5%/stage scaling within each 20-level world
    const stageHpFactor = 1 + (stg - 1) * 0.052;
    const hpScale = w.hpMult * stageHpFactor * endlessMult;
    const dmgScale = w.dmgMult * (1 + (stg - 1) * 0.02) * (1 + state.endlessLoop * 0.25);
    const spdBonus = Math.min(18, stg * 0.75) + state.worldIdx * 4;

    // ---- BOSSES (3 Sub-Bosses + 1 Final Boss per World) ----
    if (type.startsWith('w1_') && (type.includes('sub') || type.includes('final')) ||
        type.startsWith('w2_') && (type.includes('sub') || type.includes('final')) ||
        type.startsWith('w3_') && (type.includes('sub') || type.includes('final'))) {
      const baseKey = (type === 'w1_sub3a' || type === 'w1_sub3b') ? 15 : stg;
      const cfg = w.bosses[baseKey] || { name: 'JEFE', bars: 3, barHp: 1200, secPerBar: 18, radius: 16, speed: 46 };
      const isFinal = baseKey === 20;
      const hpPerBar = Math.round(cfg.barHp * endlessMult);
      const startX = type === 'w1_sub3a' ? W * 0.32 : type === 'w1_sub3b' ? W * 0.68 : W / 2;

      const boss = {
        id: nextEnemyId++,
        type,
        isBoss: true,
        isSubBoss: !isFinal,
        isFinalBoss: isFinal,
        name: type === 'w1_sub3a' ? 'GEMELO CARMESÍ' : type === 'w1_sub3b' ? 'GEMELO ÁCIDO' : cfg.name,
        x: startX,
        y: WALL + 52,
        vx: 0, vy: 0,
        radius: cfg.radius,
        barsLeft: cfg.bars + state.endlessLoop,
        totalBars: cfg.bars + state.endlessLoop,
        hpPerBar,
        hp: hpPerBar,
        maxHp: hpPerBar,
        dpsBucket: 0,
        maxDps: hpPerBar / cfg.secPerBar,
        phase: 1,
        phaseShiftTimer: 0,
        stunned: false,
        stunTimer: 0,
        shieldActive: false,
        speed: cfg.speed,
        damage: Math.round(18 * dmgScale),
        score: (isFinal ? 5000 : 2000) * (state.worldIdx + 1),
        angle: Math.PI / 2,
        animTimer: 0,
        hitFlash: 0,
        aiState: 'chase',
        aiTimer: 1.5,
        subCount: 0,
        comboLeft: 0,
        dirX: 0, dirY: 1,
        spinAngle: 0,
        teleportTarget: null,
        passiveTimer: 2.2,
      };
      state.enemies.push(boss);
      spawnShockwave(boss.x, boss.y, 64, '#ff3859');
      updateBossHUD(boss);
      return;
    }

    if (type === 'egg') {
      state.enemies.push({
        id: nextEnemyId++, type: 'egg', x, y, vx: 0, vy: 0, radius: 8,
        hp: Math.round(45 * hpScale), maxHp: Math.round(45 * hpScale),
        speed: 0, damage: Math.round(10 * dmgScale), score: 90,
        angle: 0, animTimer: 0, hitFlash: 0, hatchTimer: 5.8,
      });
      return;
    }

    if (type === 'ember_corpse') {
      state.enemies.push({
        id: nextEnemyId++, type: 'ember_corpse', x, y, vx: 0, vy: 0, radius: 7.5,
        hp: Math.round(22 * hpScale), maxHp: Math.round(22 * hpScale),
        speed: 0, damage: 0, score: 60, angle: 0, animTimer: 0, hitFlash: 0, hatchTimer: 2.5,
      });
      return;
    }

    const cfgs = {
      // World 1: Nido Subterráneo
      w1_worker:  { radius: 6.0, hp: 22, speed: 74, damage: 11, score: 50, sprite: 'runner' },
      w1_spitter: { radius: 7.0, hp: 32, speed: 46, damage: 13, score: 90, sprite: 'spitter' },
      w1_beetle:  { radius: 9.5, hp: 72, speed: 35, damage: 16, score: 130, sprite: 'tank' },
      w1_bomber:  { radius: 7.0, hp: 28, speed: 60, damage: 17, score: 120, sprite: 'bomber' },
      w1_brood:   { radius: 9.0, hp: 62, speed: 34, damage: 14, score: 160, sprite: 'broodmother' },
      // World 2: Ciudadela de Ceniza
      w2_hound:    { radius: 6.0, hp: 20, speed: 82, damage: 12, score: 95, sprite: 'cinderhound' },
      w2_skeleton: { radius: 6.5, hp: 24, speed: 58, damage: 13, score: 110, sprite: 'bonescarab' },
      w2_knight:   { radius: 8.5, hp: 48, speed: 42, damage: 16, score: 150, sprite: 'charger' },
      w2_pyro:     { radius: 7.0, hp: 30, speed: 44, damage: 14, score: 140, sprite: 'pyromancer' },
      w2_golem:    { radius: 9.5, hp: 66, speed: 36, damage: 18, score: 180, sprite: 'infernal' },
      // World 3: Bastión de Escarcha y Vacío
      w3_acolyte:  { radius: 7.0, hp: 26, speed: 45, damage: 14, score: 150, sprite: 'frostmage' },
      w3_stalker:  { radius: 6.8, hp: 25, speed: 60, damage: 15, score: 170, sprite: 'voidstalker' },
      w3_priest:   { radius: 7.0, hp: 30, speed: 42, damage: 13, score: 190, sprite: 'shadowpriest' },
      w3_sentinel: { radius: 7.5, hp: 36, speed: 38, damage: 17, score: 200, sprite: 'runesentinel' },
      w3_abom:     { radius: 9.5, hp: 64, speed: 36, damage: 18, score: 220, sprite: 'frostabom' },
      w3_mite:     { radius: 4.8, hp: 11, speed: 92, damage: 10, score: 40, sprite: 'runner' },
    };
    const cfg = cfgs[type] || cfgs.w1_worker;
    const enemy = {
      id: nextEnemyId++,
      type,
      spriteKey: cfg.sprite,
      x, y, vx: 0, vy: 0,
      radius: cfg.radius,
      hp: Math.round(cfg.hp * hpScale),
      maxHp: Math.round(cfg.hp * hpScale),
      speed: cfg.speed + spdBonus * 0.7,
      damage: Math.round(cfg.damage * dmgScale),
      score: cfg.score,
      angle: 0,
      animTimer: rand(0, 10),
      hitFlash: 0,
      shootTimer: rand(1.0, 2.0),
      zigPhase: rand(0, Math.PI * 2),
      aiState: 'chase',
      aiTimer: rand(1.5, 2.6),
      dirX: 0,
      dirY: 1,
      revivedOnce: false,
    };
    state.enemies.push(enemy);
    return enemy;
  }

  function addShake(amt) {
    state.shake = Math.min(12, Math.max(state.shake, amt));
  }
  function spawnParticles(x, y, count, color, spdMin, spdMax, sizeMin, sizeMax, life = 0.35) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const spd = rand(spdMin, spdMax);
      state.particles.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, size: Math.max(1, Math.round(rand(sizeMin, sizeMax))), color, life: rand(life * 0.5, life), maxLife: life });
    }
  }
  function spawnDecal(x, y, r, color) {
    state.decals.push({ x: Math.round(x), y: Math.round(y), r: Math.round(r), color });
    if (state.decals.length > 65) state.decals.shift();
  }
  function spawnFloatingText(x, y, text, color = '#fff', big = false, life = null) {
    const isCallout = big && typeof text === 'string' && text.length > 8;
    const dur = life !== null ? life : (isCallout ? 1.85 : 0.72);
    state.floatingTexts.push({ x: Math.round(x + rand(-4, 4)), y: Math.round(y - 6), vy: isCallout ? -14 : -24, text, color, big, life: dur, maxLife: dur });
  }
  function spawnShockwave(x, y, maxR, color = '#72efdd') {
    state.shockwaves.push({ x, y, radius: 5, maxRadius: maxR, color, life: 0.28, maxLife: 0.28 });
  }

  function resolveObstacles(ent) {
    ent.x = clamp(ent.x, WALL + ent.radius, W - WALL - ent.radius);
    ent.y = clamp(ent.y, WALL + ent.radius, H - WALL - ent.radius);
    for (const ob of currentWorld().obstacles) {
      const cx = clamp(ent.x, ob.x, ob.x + ob.w);
      const cy = clamp(ent.y, ob.y, ob.y + ob.h);
      const dx = ent.x - cx, dy = ent.y - cy;
      const dSq = dx * dx + dy * dy;
      if (dSq < ent.radius * ent.radius) {
        const d = Math.sqrt(dSq) || 0.001;
        const ov = ent.radius - d;
        ent.x += (dx / d) * ov;
        ent.y += (dy / d) * ov;
      }
    }
  }

  function pointHitsWallOrObstacle(x, y) {
    if (x < WALL || x > W - WALL || y < WALL || y > H - WALL) return true;
    for (const ob of currentWorld().obstacles) {
      if (x >= ob.x && x <= ob.x + ob.w && y >= ob.y && y <= ob.y + ob.h) return true;
    }
    return false;
  }

  // ---- WEAPON FIRING & PROCS (STRICTLY ADDITIVE) ----
  function getPrimaryBulletDamage(p) {
    const wp = getWeapon(p.weaponId);
    const mult = 1 + (save.talents.str || 0) * 0.06 + p.bonusDmgPct;
    return wp.dmg * mult;
  }

  function shootWeapon(p = state.player) {
    if (!p) return;
    const wp = getWeapon(p.weaponId);
    const baseDmg = getPrimaryBulletDamage(p);
    const bSpd = wp.bulletSpeed * p.bulletSpeedMult;
    const bRad = wp.bulletSize + p.bulletSizeBonus;
    const mx = p.x + Math.cos(p.angle) * 10;
    const my = p.y + Math.sin(p.angle) * 10;

    p.shotCounter += 1;
    let triggerExplosiveFoam = false;
    if (p.explosiveLv > 0) {
      const everyN = p.explosiveLv === 1 ? 5 : p.explosiveLv === 2 ? 4 : 3;
      if (p.shotCounter % everyN === 0) triggerExplosiveFoam = true;
    }

    // Primary weapon pellets (+1 permanent bullet from Cañón Doble + in-run Cañón Adicional!)
    // Escalado decreciente justo en armas de 1 bala para evitar x4 DPS sin penalización
    const extraPellets = ((save.talents.multishot || 0) > 0 ? 1 : 0) + (p.extraFrontShots || 0);
    const totalPellets = wp.pellets + extraPellets;
    const isSingleShotWeapon = wp.pellets === 1;
    const msDmgScale = (isSingleShotWeapon && extraPellets > 0)
      ? (extraPellets === 1 ? 0.85 : extraPellets === 2 ? 0.72 : 0.62)
      : 1.0;
    const msProcScale = (isSingleShotWeapon && extraPellets > 0) ? 0.75 : 1.0;
    const effSpread = (isSingleShotWeapon && extraPellets > 0) ? Math.max(wp.spread, 0.068) : wp.spread;
    const startA = p.angle - ((totalPellets - 1) * effSpread) / 2;
    for (let i = 0; i < totalPellets; i++) {
      const a = startA + i * effSpread + rand(-0.015, 0.015);
      state.bullets.push({
        x: mx, y: my,
        vx: Math.cos(a) * bSpd, vy: Math.sin(a) * bSpd,
        radius: bRad,
        damage: baseDmg * msDmgScale,
        knockback: wp.knockback * p.knockbackMult,
        pierceLeft: p.pierce,
        bounceLeft: p.ricochet,
        procCoeff: wp.procCoeff * msProcScale,
        splashR: wp.splashR,
        foamExplode: triggerExplosiveFoam && i === Math.floor(totalPellets / 2),
        color: p.plasmaConv ? '#52ffea' : wp.color,
        hitIds: new Set(),
        life: wp.life + (p.ricochet > 0 ? 0.35 : 0),
      });
    }

    // Parallel Diffuser side shots (45% damage, 0.5x procCoeff)
    if (p.sideShots > 0) {
      for (let s = 1; s <= p.sideShots; s++) {
        const sign = s % 2 === 1 ? 1 : -1;
        const off = sign * (0.20 + Math.floor((s - 1) / 2) * 0.14);
        const a = p.angle + off;
        state.bullets.push({
          x: mx, y: my,
          vx: Math.cos(a) * bSpd, vy: Math.sin(a) * bSpd,
          radius: Math.max(1.8, bRad * 0.8),
          damage: baseDmg * 0.45,
          knockback: wp.knockback * 0.5,
          pierceLeft: 0,
          bounceLeft: p.ricochet,
          procCoeff: wp.procCoeff * 0.5,
          splashR: 0,
          foamExplode: false,
          color: '#ffd147',
          hitIds: new Set(),
          life: wp.life,
        });
      }
    }

    // Storm Core Boss Relic (every 6 weapon fires, CD 1.0s)
    if (p.stormCore && p.stormCd <= 0 && p.shotCounter % 6 === 0) {
      let best = null, bestHp = -1;
      for (const e of state.enemies) {
        if (e.dead || (e.isBoss && e.stunned) || dist(p.x, p.y, e.x, e.y) > 220) continue;
        if (e.hp > bestHp) { bestHp = e.hp; best = e; }
      }
      if (best) {
        p.stormCd = 1.0;
        state.lightningArcs.push({ x1: p.x, y1: p.y, x2: best.x, y2: best.y, life: 0.18 });
        damageEnemy(best, Math.round(baseDmg * 1.4), true, 0, 0, 0);
      }
    }

    p.recoil = 2.5;
    p.muzzleFlash = 0.05;
    window.sound.playShoot();
    addShake(0.9);
    spawnParticles(mx, my, 3, wp.color, 35, 95, 1, 2, 0.12);
  }

  function triggerDash(inputDx = null, inputDy = null) {
    const p = state.player;
    if (!p || p.dashTimer > 0 || p.dashActiveTimer > 0) return;
    let dx = 0, dy = 0;
    if (inputDx !== null && inputDy !== null) { dx = inputDx; dy = inputDy; }
    else {
      if (keys['w'] || keys['arrowup']) dy -= 1;
      if (keys['s'] || keys['arrowdown']) dy += 1;
      if (keys['a'] || keys['arrowleft']) dx -= 1;
      if (keys['d'] || keys['arrowright']) dx += 1;
      if (gpState.moveX !== 0 || gpState.moveY !== 0) { dx = gpState.moveX; dy = gpState.moveY; }
      else if (touchState.moveX !== 0 || touchState.moveY !== 0) { dx = touchState.moveX; dy = touchState.moveY; }
    }
    if (dx === 0 && dy === 0) { dx = Math.cos(p.angle); dy = Math.sin(p.angle); }
    else { const l = Math.hypot(dx, dy); dx /= l; dy /= l; }

    p.dashDirX = dx; p.dashDirY = dy;
    p.dashActiveTimer = p.dashDuration;
    p.dashTimer = p.dashCooldown;
    p.invulnTimer = Math.max(p.invulnTimer, p.dashDuration + 0.06);
    if (p.dashMineLv > 0) p.dashSpeedBoost = 1.1;

    window.sound.playDash();
    addShake(2.0);
    spawnParticles(p.x, p.y, 10, '#72efdd', 28, 80, 1, 3, 0.25);

    if (p.dashMineLv > 0 && p.dashMineCd <= 0) {
      p.dashMineCd = 2.5;
      state.mines.push({
        x: p.x, y: p.y, timer: 0.45, radius: 34,
        damage: 24 + p.dashMineLv * 14,
      });
    }
  }

  function spawnHazard(x, y, radius = 16, life = 5.5, armDelay = 0.75) {
    state.hazards.push({
      x: clamp(x, WALL + radius, W - WALL - radius),
      y: clamp(y, WALL + radius, H - WALL - radius),
      radius, life, maxLife: life, armDelay,
    });
  }

  function spawnMortar(tx, ty, color = '#c8ff3b', delay = 1.0, burstShots = 8, dropHazardRadius = 0) {
    state.mortars.push({
      x: clamp(tx, WALL + 14, W - WALL - 14),
      y: clamp(ty, WALL + 14, H - WALL - 14),
      radius: 18, timer: delay, maxTimer: delay, color, burstShots, dropHazardRadius,
    });
  }

  function spawnHealthPickup(x, y, healAmount = 10) {
    state.pickups.push({
      x: clamp(x, WALL + 12, W - WALL - 12),
      y: clamp(y, WALL + 12, H - WALL - 12),
      heal: healAmount, life: 13, maxLife: 13, bobPhase: rand(0, Math.PI * 2),
    });
  }

  function healPlayer(amount, silent = false, skipMedMult = false) {
    const p = state.player;
    if (!p || p.hp >= p.maxHp) return;
    const medMult = skipMedMult ? 1 : (1 + (save.talents.med || 0) * 0.08);
    const actual = Math.min(Math.round(amount * medMult), p.maxHp - p.hp);
    if (actual <= 0) return;
    p.hp += actual;
    if (!silent) window.sound.playHeal();
    spawnFloatingText(p.x, p.y - 12, `+${actual} HP`, '#4ade80', true);
    spawnParticles(p.x, p.y, 8, '#4ade80', 18, 60, 1, 2, 0.3);
  }

  function awardBossCoins(stg) {
    const w = currentWorld();
    const baseCoins = w.coinRewards[stg] || 0;
    if (baseCoins <= 0) return;
    const key = `${w.id}_${stg}`;
    const firstTime = !save.clearedBosses[key];
    const baseGained = firstTime ? baseCoins : Math.ceil(baseCoins * 0.6);
    const greedMult = 1 + (save.talents.greed || 0) * 0.06;
    const gained = Math.round(baseGained * greedMult);
    save.clearedBosses[key] = true;
    save.coins += gained;
    state.runCoins += gained;
    persistSave();
    spawnFloatingText(state.player.x, state.player.y - 20, `+${gained} 🪙`, '#ffd147', true);
  }

  function getPhaseUnlockText(boss) {
    if (boss.type === 'w1_final') {
      if (boss.phase === 2) return 'FASE 2: ¡EMBOSCADA SUBTERRÁNEA!';
      if (boss.phase === 3) return 'FASE 3: ¡CLONES DE LA COLMENA!';
      return 'FASE FINAL: ¡CORAZA BIOLÓGICA — USA LA RUNA!';
    }
    if (boss.type === 'w2_final') {
      if (boss.phase === 2) return 'FASE 2: ¡COMBO DE ESPADÓN!';
      if (boss.phase === 3) return 'FASE 3: ¡PILARES DE CENIZA!';
      if (boss.phase === 4) return 'FASE 4: ¡ESCUDO ÍGNEO — LLEVA LA MARCA!';
      return 'FASE FINAL: ¡ALMA DE BRASAS!';
    }
    if (boss.type === 'w3_final') {
      if (boss.phase === 2) return 'FASE 2: ¡PROFANAR Y ORBE DE ESCARCHA!';
      if (boss.phase === 3) return 'FASE 3: ¡MURO DE ESCARCHA!';
      if (boss.phase === 4) return 'FASE 4: ¡SELLO DE LA PLAGA (SOAK)!';
      return 'FASE FINAL: ¡BARRERA DE CORONA DE HIELO!';
    }
    return `¡FASE ${boss.phase} ACTIVADA!`;
  }

  function damageEnemy(e, baseDmg, allowCrit = true, kx = 0, ky = 0, bulletAngle = null) {
    if (e.dead) return;
    if (e.isBoss && (e.phaseShiftTimer > 0 || (e.stunned && e.type !== 'colossus_core'))) return;

    const p = state.player;
    let raw = cheat.dmg5 ? baseDmg * 5 : baseDmg;
    const isCrit = allowCrit && Math.random() < p.critChance;
    let dmg = Math.round(isCrit ? raw * p.critMult : raw);

    // Cryo Spray bonus (+5% per level vs chilled)
    if (p.frostLv > 0 && e.chillTimer > 0) {
      dmg = Math.round(dmg * (1 + p.frostLv * 0.05));
    }

    // Cazador de Jefes permanent talent (+4% dmg vs bosses/sub-bosses per level)
    if (e.isBoss && (save.talents.bossdmg || 0) > 0) {
      dmg = Math.round(dmg * (1 + save.talents.bossdmg * 0.04));
    }

    // Verdugo in-run upgrade (+18% dmg/nv vs enemies below 40% HP)
    if (p.execLv > 0 && e.maxHp > 0 && (e.hp / e.maxHp) < 0.40) {
      dmg = Math.round(dmg * (1 + p.execLv * 0.18));
    }

    // World 2 Knight frontal shield (-35% damage from front arc)
    if (e.type === 'w2_knight' && bulletAngle !== null) {
      const diffA = Math.abs(Math.atan2(Math.sin(bulletAngle - (e.angle + Math.PI)), Math.cos(bulletAngle - (e.angle + Math.PI))));
      if (diffA < 0.85) {
        dmg = Math.max(2, Math.round(dmg * 0.65));
      }
    }

    // Boss Raid Shield (-85% damage until broken via zone!)
    if (e.isBoss && e.shieldActive) {
      dmg = Math.max(1, Math.round(dmg * 0.15));
    }
    if (e.type === 'colossus_core' && state.colossus) {
      const aliveLimbs = (state.colossus.limbs || []).filter((l) => !l.dead).length;
      if (aliveLimbs === 0) dmg = Math.round(dmg * 1.25);
      if (state.colossus.vulnTimer > 0) dmg = Math.round(dmg * 1.40);
    }
    if (e.type === 'w1_sub2' && e.aiState === 'spinRoll') {
      dmg = Math.max(2, Math.round(dmg * 0.55));
    }

    // Boss adaptive armor so fights stay tactical & multi-minute
    if (e.isBoss) {
      const cap = e.maxDps * 1.15;
      if (e.dpsBucket > cap) {
        const excess = e.dpsBucket / cap;
        dmg = Math.max(2, Math.round(dmg / Math.pow(excess, 1.35)));
      }
      e.dpsBucket += dmg;
    }

    e.hp -= dmg;
    e.hitFlash = 0.08;
    if (!e.isBoss && e.type !== 'egg' && e.type !== 'ember_corpse') {
      e.vx += kx;
      e.vy += ky;
    }

    window.sound.playHit(isCrit);
    spawnFloatingText(e.x, e.y - e.radius, isCrit ? `${dmg}!` : `${dmg}`, isCrit ? '#ffd147' : '#ffffff', isCrit);
    spawnParticles(e.x, e.y, isCrit ? 5 : 2, '#a6e637', 20, 65, 1, 2, 0.22);

    // Robo de vida real proporcional al daño infligido (% del daño con acumulador y tope/s)
    const lsPct = (save.talents.med || 0) * 0.004 + (p.bioSiphon || 0) * 0.010;
    const lsSecCap = Math.max(5, Math.round(p.maxHp * 0.055));
    if (lsPct > 0 && p.hp < p.maxHp && dmg > 0 && (p.lsUsedThisSec || 0) < lsSecCap) {
      p.lifestealPool = (p.lifestealPool || 0) + dmg * lsPct;
      if (p.lifestealPool >= 1) {
        const gain = Math.min(Math.floor(p.lifestealPool), lsSecCap - (p.lsUsedThisSec || 0));
        p.lifestealPool -= gain;
        if (gain > 0) {
          p.lsUsedThisSec = (p.lsUsedThisSec || 0) + gain;
          healPlayer(gain, true, true);
        }
      }
    }

    if (e.hp > 0) return;

    // Colossus Boss Test: special phase break -> rotate fresh limbs + 2-step Égida Rúnica shield!
    if (e.type === 'colossus_core' && e.barsLeft > 1 && state.colossus) {
      e.barsLeft -= 1;
      e.hp = e.hpPerBar;
      e.maxHp = e.hpPerBar;
      e.dpsBucket = 0;
      e.phase += 1;
      state.enemyBullets = [];
      state.lasers = [];
      state.mortars = [];
      window.sound.playPhaseBreak();
      addShake(9);
      state.hitStop = 0.06;
      spawnShockwave(e.x, e.y, 105, '#52ffea');
      spawnHealthPickup(clamp(e.x - 42, WALL + 20, W - WALL - 20), WALL + 86, 14);
      spawnHealthPickup(clamp(e.x + 42, WALL + 20, W - WALL - 20), WALL + 86, 14);
      rotateColossusLimbs(true);
      activateColossusShield();
      updateBossHUD(e);
      return;
    }

    // Boss Phase Transition
    if (e.isBoss && e.barsLeft > 1) {
      e.barsLeft -= 1;
      e.hp = e.hpPerBar;
      e.maxHp = e.hpPerBar;
      e.dpsBucket = 0;
      e.phase += 1;
      e.shieldActive = false;
      state.raidZone = null;
      p.markedTimer = 0;
      e.stunned = true;
      e.stunTimer = 9.0;
      e.aiState = 'chase';
      e.aiTimer = 0.9;
      state.enemyBullets = [];
      state.lasers = [];
      state.bossClones = [];
      window.sound.playPhaseBreak();
      addShake(9);
      state.hitStop = 0.07;
      spawnShockwave(e.x, e.y, 92, '#ffd147');
      spawnParticles(e.x, e.y, 26, '#ff6b35', 30, 120, 2, 4, 0.45);
      showBanner('¡JEFE ATURDIDO!', getPhaseUnlockText(e), 2.5);

      // Garantiza 2 corazones de recuperación en cada cambio de fase del jefe
      spawnHealthPickup(clamp(e.x - 24, WALL + 20, W - WALL - 20), clamp(e.y + 18, WALL + 20, H - WALL - 20), 12);
      spawnHealthPickup(clamp(e.x + 24, WALL + 20, W - WALL - 20), clamp(e.y + 18, WALL + 20, H - WALL - 20), 12);

      // Más adds en intermisión con mayor probabilidad de soltar corazones (ventana real de curación)
      const addType = currentWorld().enemies[0];
      const addCount = 5 + state.worldIdx * 2;
      for (let k = 0; k < addCount; k++) {
        const a = (Math.PI * 2 * k) / addCount;
        const add = spawnEnemy(addType, clamp(e.x + Math.cos(a) * 34, WALL + 16, W - WALL - 16), clamp(e.y + Math.sin(a) * 34, WALL + 16, H - WALL - 16));
        if (add) add.fromPhaseBreak = true;
      }
      updateBossHUD(e);
      return;
    }

    // World 2 Skeleton first-death revive mechanic
    if (e.type === 'w2_skeleton' && !e.revivedOnce) {
      e.dead = true;
      spawnParticles(e.x, e.y, 8, '#ff9f1c', 20, 65, 1, 2, 0.28);
      spawnEnemy('ember_corpse', e.x, e.y);
      return;
    }

    e.dead = true;
    state.kills += 1;
    state.combo += 1;
    state.comboTimer = 2.6;
    const mult = Math.min(5, 1 + Math.floor(state.combo / 5));
    state.score += e.score * mult;
    window.sound.playSquish(e.isBoss || e.type.includes('beetle') || e.type.includes('golem') || e.type.includes('abom'));

    // Unstable Charge Boss Relic (AOE explosion on enemy kill)
    if (p.unstableCharge && !e.isBoss && e.type !== 'egg' && e.type !== 'ember_corpse') {
      const blastDmg = Math.min(65, Math.round(e.maxHp * 0.28));
      spawnShockwave(e.x, e.y, 26, '#b54cff');
      for (const o of state.enemies) {
        if (o !== e && !o.dead && dist(e.x, e.y, o.x, o.y) < 26 + o.radius) {
          damageEnemy(o, blastDmg, false, 0, 0);
        }
      }
    }

    // World 3 Abomination splits into 2 fast frost mites on death
    if (e.type === 'w3_abom') {
      spawnEnemy('w3_mite', clamp(e.x - 8, WALL + 12, W - WALL - 12), e.y);
      spawnEnemy('w3_mite', clamp(e.x + 8, WALL + 12, W - WALL - 12), e.y);
    }
    if (e.type === 'w1_bomber' && e.aiState !== 'fuse') {
      for (let k = 0; k < 4; k++) {
        const a = (Math.PI * 2 * k) / 4;
        state.enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 95, vy: Math.sin(a) * 95, radius: 2.8, damage: e.damage, life: 1.3, color: '#ff9f1c' });
      }
    }
    if (e.type === 'w2_golem') {
      spawnHazard(e.x, e.y, 16, 4.0, 0.7);
    }

    if (e.type === 'colossus_limb' && state.colossus) {
      window.sound.playExplosion();
      addShake(9);
      spawnShockwave(e.x, e.y, 72, e.limbColor || '#ff9f1c');
      spawnParticles(e.x, e.y, 28, e.limbColor || '#ff6b35', 25, 115, 2, 4, 0.55);
      state.colossus.destroyedInPhase = (state.colossus.destroyedInPhase || 0) + 1;
      state.colossus.empowerLv = Math.min(3, (state.colossus.empowerLv || 0) + 1);
      const aliveLeft = state.colossus.limbs.filter((l) => !l.dead).length;
      if (aliveLeft === 1) {
        state.colossus.coreOverdrive = true;
        spawnFloatingText(e.x, e.y - 10, `¡${e.name} ROTO! ¡SOBRECARGA!`, '#ff595e', true);
        showBanner('¡SOBRECARGA DEL COLOSO!', 'El NÚCLEO y la extremidad restante ahora atacan POTENCIADOS.', 4.0);
      } else {
        spawnFloatingText(e.x, e.y - 10, `¡${e.name} DESTRUIDO!`, '#ffd147', true);
        showBanner('¡EXTREMIDAD DESTRUIDA!', `Las otras extremidades se POTENCIAN (+${state.colossus.empowerLv}).`, 3.6);
      }
      spawnHealthPickup(e.x, e.y + 20, 16);
      return;
    }
    if (e.type === 'raid_carrier' && state.colossus && state.colossus.core && state.colossus.core.shieldActive) {
      window.sound.playUpgrade();
      spawnShockwave(e.x, e.y, 38, '#ffd147');
      if (!state.colossus.chargeOrb && !state.colossus.hasCharge) {
        state.colossus.chargeOrb = { x: e.x, y: e.y, life: 14.0 };
        spawnFloatingText(e.x, e.y - 10, '¡CARGA DE SOBRECARGA!', '#ffd147', true);
      }
      return;
    }
    if (e.isBoss) {
      // Twin Boss special: if one twin dies, enrage remaining twin instead of clearing room!
      const otherBossAlive = state.enemies.some((o) => o !== e && o.isBoss && !o.dead);
      if (otherBossAlive) {
        addShake(8);
        spawnShockwave(e.x, e.y, 80, '#ffd147');
        spawnFloatingText(e.x, e.y - 12, '¡GEMELO CAÍDO!', '#ffd147', true);
        for (const o of state.enemies) {
          if (o !== e && o.isBoss && !o.dead) { o.speed *= 1.25; o.stunned = false; }
        }
        return;
      }

      addShake(12);
      state.hitStop = 0.14;
      bossBarContainer.classList.add('hidden');
      state.enemyBullets = [];
      state.lasers = [];
      state.bossClones = [];
      state.raidZone = null;
      p.markedTimer = 0;
      state.spawnQueue = [];
      spawnShockwave(e.x, e.y, 110, '#ffd147');
      spawnDecal(e.x, e.y, 24, 'rgba(110, 175, 42, 0.55)');
      spawnParticles(e.x, e.y, 45, '#a6e637', 30, 150, 2, 4, 0.7);
      spawnFloatingText(e.x, e.y - 12, '¡JEFE DERROTADO!', '#ffd147', true);
      if (e.type === 'colossus_core') {
        for (const other of state.enemies) {
          if (!other.isBoss) other.dead = true;
        }
        triggerEndScreen(true);
        return;
      }
      awardBossCoins(state.stageInWorld);
      showBanner('¡JEFE DERROTADO!', e.isFinalBoss ? '¡REGIÓN COMPLETADA!' : '¡RELIQUIA DE SUB-JEFE DESBLOQUEADA!', 2.2);
      for (const other of state.enemies) {
        if (!other.isBoss) other.dead = true;
      }
    } else {
      addShake(1.5);
      spawnDecal(e.x, e.y, e.radius + 1, 'rgba(95, 145, 40, 0.35)');
      spawnParticles(e.x, e.y, 8, '#a6e637', 20, 75, 1, 2.5, 0.3);

      // Probabilidad de corazones al matar enemigos (aumenta en adds de fase + talento Fortuna)
      const isHeavy = e.type === 'w1_beetle' || e.type === 'w2_golem' || e.type === 'w3_abom';
      const baseDrop = e.fromPhaseBreak ? 0.34 : (isHeavy ? 0.18 : 0.09);
      const luckMult = 1 + (save.talents.luck || 0) * 0.12;
      if (Math.random() < Math.min(0.85, baseDrop * luckMult)) {
        spawnHealthPickup(e.x, e.y, 12);
      }
    }
  }

  function formatDurationHMS(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return `${h}h ${String(m).padStart(2, '0')}m`;
    return `${m}m ${String(r).padStart(2, '0')}s`;
  }

  function buildDeathLogReport() {
    const w = currentWorld();
    const displayWorld = state.endlessLoop * PLAYABLE_WORLDS.length + state.worldIdx + 1;
    const st = save.stats || {};
    const entries = Object.entries(state.damageBySource || {}).sort((a, b) => b[1] - a[1]);
    const lines = [
      '=== SUPER KIUTO — LOG DE MUERTE ===',
      `Versión: ${document.getElementById('version-badge')?.textContent || 'v5.9'}`,
      `Jugador ID: ${st.playerId || 'LOCAL'}`,
      `Nivel: ${displayWorld}-${state.stageInWorld} (${w.name}) | Arma: ${save.selectedWeapon}`,
      `Duración partida: ${formatDurationHMS(state.runTimeSec)} | Tiempo total: ${formatDurationHMS(st.totalPlaySec)}`,
      `Monedas: ${save.coins} (Máx: ${st.maxCoins || save.coins}) | Puntos: ${state.score} (Récord: ${st.bestScore || state.score})`,
      `Golpe letal: ${state.lastHitSource || 'Desconocido'}`,
      '--- Daño total por fuente ---',
      ...(entries.length ? entries.map(([src, amt]) => `  ${src}: ${amt} HP`) : ['  (sin daño registrado)']),
      '--- Últimos golpes recibidos ---',
      ...((state.damageLog || []).slice(-40).map((h) =>
        `  [${h.t}s | ${h.stage}] ${h.source}: -${h.taken} HP${h.shield ? ` (${h.shield} esc.)` : ''} (queda ${h.hpLeft} HP)`
      )),
    ];
    return lines.join('\n');
  }

  function renderDeathLogUI(isVictory) {
    if (!deathLogBox) return;
    if (copyDeathLogBtn) copyDeathLogBtn.classList.toggle('hidden', isVictory);
    if (isVictory) { deathLogBox.classList.add('hidden'); return; }
    const st = save.stats || {};
    const entries = Object.entries(state.damageBySource || {}).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const recent = (state.damageLog || []).slice(-5).reverse();
    deathLogBox.innerHTML = `
      <div class="dl-title">💀 CAUSA DE MUERTE: ${state.lastHitSource || 'Desconocida'}</div>
      ${entries.map(([src, amt]) => `<div class="dl-row"><span>${src}</span><span>-${amt} HP total</span></div>`).join('')}
      ${recent.length ? `<div class="dl-meta">Últimos golpes: ${recent.map((h) => `${h.source} (-${h.taken})`).join(' • ')}</div>` : ''}
      <div class="dl-meta">ID: ${st.playerId || 'LOCAL'} • Tiempo total: ${formatDurationHMS(st.totalPlaySec)} • Monedas máx: ${st.maxCoins || save.coins} • Partidas: ${st.runs || 1}</div>
    `;
    deathLogBox.classList.remove('hidden');
  }

  if (copyDeathLogBtn) {
    copyDeathLogBtn.addEventListener('click', () => {
      const text = buildDeathLogReport();
      const done = () => {
        copyDeathLogBtn.textContent = '¡COPIADO!';
        setTimeout(() => { copyDeathLogBtn.textContent = 'COPIAR LOG DE MUERTE'; }, 1400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => {
          const ta = document.createElement('textarea');
          ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); } catch (_) {}
          ta.remove(); done();
        });
      } else {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        ta.remove(); done();
      }
    });
  }

  function damagePlayer(amt, source = 'Ataque enemigo') {
    const p = state.player;
    if (cheat.godMode) return;
    if (!p || p.invulnTimer > 0 || state.mode !== 'playing') return;

    // Emergency Aegis Boss Relic blocks 1 full hit!
    if (p.hasAegis && p.aegisReady) {
      p.aegisReady = false;
      p.aegisTimer = 25.0;
      p.invulnTimer = 0.7;
      window.sound.playPhaseBreak();
      spawnShockwave(p.x, p.y, 38, '#52ffea');
      spawnFloatingText(p.x, p.y - 12, '¡ÉGIDA!', '#52ffea', true);
      return;
    }

    const armMult = 1 - (save.talents.arm || 0) * 0.04;
    let finalAmt = Math.max(1, Math.round(amt * armMult));
    let absorbed = 0;

    // Barrera Táctica permanent shield absorbs damage first each room
    if (p.roomShield > 0) {
      absorbed = Math.min(p.roomShield, finalAmt);
      p.roomShield -= absorbed;
      finalAmt -= absorbed;
      spawnFloatingText(p.x, p.y - 16, `-${absorbed} 🛡️`, '#38bdf8', true);
      if (p.roomShield <= 0) spawnShockwave(p.x, p.y, 26, '#38bdf8');
      if (finalAmt <= 0) {
        p.invulnTimer = 0.55;
        window.sound.playPhaseBreak();
        return;
      }
    }

    p.hp = Math.max(0, p.hp - finalAmt);
    const displayWorld = state.endlessLoop * PLAYABLE_WORLDS.length + state.worldIdx + 1;
    state.damageLog = state.damageLog || [];
    state.damageBySource = state.damageBySource || {};
    state.damageLog.push({
      t: (state.runTimeSec || 0).toFixed(1),
      stage: `${displayWorld}-${state.stageInWorld}`,
      source,
      raw: Math.round(amt),
      taken: finalAmt,
      shield: absorbed,
      hpLeft: p.hp,
    });
    if (state.damageLog.length > 50) state.damageLog.shift();
    state.damageBySource[source] = (state.damageBySource[source] || 0) + finalAmt;
    state.lastHitSource = source;
    p.invulnTimer = 0.75;
    if (p.hasAegis) p.aegisTimer = 25.0;
    state.combo = 0;
    state.hitStop = 0.04;
    addShake(6);
    window.sound.playPlayerHurt();
    spawnParticles(p.x, p.y, 12, '#ff3859', 30, 90, 1, 3, 0.32);
    spawnFloatingText(p.x, p.y - 10, `-${finalAmt}`, '#ff595e', true);

    if (p.hp <= 0) {
      if (p.reviveReady) {
        p.reviveReady = false;
        p.hp = Math.max(1, Math.round(p.maxHp * 0.35));
        p.invulnTimer = 2.0;
        window.sound.playPhaseBreak();
        addShake(8);
        spawnShockwave(p.x, p.y, 58, '#ffd147');
        spawnParticles(p.x, p.y, 20, '#ffd147', 25, 110, 2, 4, 0.45);
        spawnFloatingText(p.x, p.y - 18, '¡RESURRECCIÓN!', '#ffd147', true);
        return;
      }
      triggerEndScreen(false);
    }
  }

  function triggerEndScreen(isVictory) {
    state.mode = isVictory ? 'victory' : 'gameover';
    window.sound.stopMusic();

    const w = currentWorld();
    if (!state.bossTestMode) {
      if (save.bestStage[w.id] === undefined || state.stageInWorld > save.bestStage[w.id]) {
        if (isVictory) save.bestStage[w.id] = ROOMS_PER_WORLD;
        else save.bestStage[w.id] = Math.max(save.bestStage[w.id] || 0, state.stageInWorld - 1);
      }
      if (isVictory && state.worldIdx + 1 >= save.unlockedWorlds && state.worldIdx + 1 < PLAYABLE_WORLDS.length) {
        save.unlockedWorlds = state.worldIdx + 2;
      }
    }
    if (save.stats) {
      if (!isVictory) save.stats.deaths = (save.stats.deaths || 0) + 1;
      if (state.score > (save.stats.bestScore || 0)) save.stats.bestScore = state.score;
    }
    persistSave();
    renderDeathLogUI(isVictory);

    const displayWorld = state.endlessLoop * PLAYABLE_WORLDS.length + state.worldIdx + 1;
    finalWaveEl.textContent = `${displayWorld}-${state.stageInWorld}`;
    finalKillsEl.textContent = String(state.kills);
    finalCoinsEl.textContent = `+${state.runCoins} 🪙`;
    finalScoreEl.textContent = state.score.toLocaleString();

    if (isVictory) {
      if (state.bossTestMode) {
        endBadge.textContent = '⚔️ BOSS TEST COMPLETADO';
        endTitle.textContent = '¡COLOSO DE LA FORJA DERROTADO!';
        endSubtitle.textContent = 'Dominaste las partes destructibles, el Escudo en 2 pasos y las mecánicas de Raid.';
        endlessBtn.classList.add('hidden');
        window.sound.playWaveClear();
      } else {
        const beatFinalWorld = state.worldIdx === PLAYABLE_WORLDS.length - 1 && !state.startedEndless;
        endBadge.textContent = '¡VICTORIA DE EXPEDICIÓN!';
        endTitle.textContent = beatFinalWorld ? '¡FELICIDADES, COMPLETASTE EL JUEGO!' : `¡${w.name} COMPLETADO!`;
        endSubtitle.textContent = beatFinalWorld
          ? 'Felicidades, completaste el juego, que chingue su madre Reiven'
          : 'Has desbloqueado la siguiente Región en el Mapa del Mundo.';
        endlessBtn.classList.toggle('hidden', !beatFinalWorld);
        window.sound.playWaveClear();
      }
    } else {
      endBadge.textContent = 'FIN DE LA EXPEDICIÓN';
      endTitle.textContent = 'EL ENJAMBRE GANÓ';
      endSubtitle.textContent = 'Invierte tus monedas en Talentos Permanentes y Armas para volver más fuerte.';
      endlessBtn.classList.add('hidden');
    }

    gameoverScreen.classList.remove('hidden');
    gpMenu.endIdx = 0;
    gpMenu.lockTimer = 0.3;
    refreshGamepadFocus();
  }

  // ---- UPGRADES & BUILD BAR ----
  function renderBuildBar() {
    buildBarEl.innerHTML = '';
    for (const upg of ALL_UPGRADES) {
      const lv = state.upgradeLevels[upg.id] || 0;
      if (lv <= 0) continue;
      const chip = document.createElement('div');
      chip.className = 'build-chip';
      chip.innerHTML = `<span>${upg.icon}</span><span class="lv">${lv >= upg.maxLevel ? 'MÁX' : 'NV.' + lv}</span>`;
      chip.title = `${upg.title} (Nv.${lv}/${upg.maxLevel})`;
      buildBarEl.appendChild(chip);
    }
  }

  function buildUpgradeChoicesFor(levelsObj, isBoss = false) {
    const source = isBoss ? BOSS_RELICS : UPGRADES;
    let pool = source.filter((u) => (levelsObj[u.id] || 0) < u.maxLevel);
    if (pool.length === 0) pool = UPGRADES.filter((u) => (levelsObj[u.id] || 0) < u.maxLevel);
    const choices = [];
    for (let i = 0; i < 3 && pool.length > 0; i++) {
      choices.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    }
    if (choices.length === 0) {
      choices.push({
        id: 'supply_pack', icon: '💊', title: 'SUMINISTROS DE CAMPAÑA', tag: 'EXTRA', maxLevel: 99,
        desc: 'Cura +25 HP y otorga +5% daño aditivo.',
        apply: (p) => { p.bonusDmgPct += 0.05; healPlayer(25); },
      });
    }
    return choices;
  }

  function openUpgradeModal(isSubBoss) {
    state.mode = 'upgrade';
    window.sound.playWaveClear();
    const displayWorld = state.endlessLoop * PLAYABLE_WORLDS.length + state.worldIdx + 1;

    if (isSubBoss) {
      const healAmt = Math.round(state.player.maxHp * 0.25);
      healPlayer(healAmt, true);
      upgradeTag.textContent = `¡SUB-JEFE DERROTADO! (+${healAmt} VIDA)`;
      upgradeHeading.textContent = '★ RELIQUIA DE SUB-JEFE ★';
    } else {
      upgradeTag.textContent = `¡NIVEL ${displayWorld}-${state.stageInWorld} COMPLETADO!`;
      upgradeHeading.textContent = 'ELIGE UNA MEJORA';
    }

    const choices = buildUpgradeChoicesFor(state.upgradeLevels, isSubBoss);
    state.currentUpgradeChoices = choices;
    const xboxKeys = ['X', 'Y', 'B'];
    upgradeCardsEl.innerHTML = '';
    choices.forEach((upg, idx) => {
      const curLv = state.upgradeLevels[upg.id] || 0;
      const nextLv = curLv + 1;
      const lvLabel = curLv === 0 ? 'NUEVA • NV.1' : (nextLv >= upg.maxLevel ? `NV.${curLv} → MÁX` : `NV.${curLv} → NV.${nextLv}`);
      const card = document.createElement('button');
      card.className = 'upgrade-card' + (isSubBoss ? ' boss-relic' : '');
      card.innerHTML = `
        <span class="upgrade-key">[${idx + 1} / ${xboxKeys[idx]}]</span>
        <div class="upgrade-icon">${upg.icon}</div>
        <div class="upgrade-title">${upg.title}</div>
        <div class="upgrade-desc">${upg.desc}</div>
        <div class="upgrade-tag"><span>${upg.tag}</span><span class="upgrade-lvl">${lvLabel}</span></div>
      `;
      card.addEventListener('click', () => applyUpgrade(upg));
      upgradeCardsEl.appendChild(card);
    });
    upgradeScreen.classList.remove('hidden');
    gpMenu.upgradeIdx = 0;
    gpMenu.lockTimer = 0.28;
    refreshGamepadFocus();
  }

  function applyUpgrade(upg) {
    upg.apply(state.player);
    state.upgradeLevels[upg.id] = (state.upgradeLevels[upg.id] || 0) + 1;
    renderBuildBar();
    window.sound.playUpgrade();
    upgradeScreen.classList.add('hidden');
    advanceToNextStage();
  }

  function advanceToNextStage() {
    save.bestStage[currentWorld().id] = Math.max(save.bestStage[currentWorld().id] || 0, state.stageInWorld);
    persistSave();

    let nextW = state.worldIdx;
    let nextS = state.stageInWorld + 1;
    if (nextS > ROOMS_PER_WORLD) {
      if (!state.startedEndless) {
        triggerEndScreen(true);
        return;
      }
      nextS = 1;
      nextW += 1;
      if (nextW >= PLAYABLE_WORLDS.length) {
        nextW = 0;
        state.endlessLoop += 1;
      }
    }
    startStage(nextW, nextS);
  }

  // ---- BOSS AI (12 UNIQUE BOSSES ACROSS 3 WORLDS) ----
  function updateBoss(b, dt, dx, dy, d, dirX, dirY) {
    const target = state.player;
    state.bossElapsed += dt;
    b.dpsBucket = Math.max(0, b.dpsBucket - b.maxDps * dt);
    if (b.phaseShiftTimer > 0) b.phaseShiftTimer -= dt;

    if (b.stunned) {
      b.stunTimer -= dt;
      const addsAlive = state.enemies.some((e) => !e.isBoss && !e.dead && e.type !== 'egg');
      if (b.stunTimer <= 0 || (!addsAlive && b.stunTimer < 7.2)) {
        b.stunned = false;
        b.phaseShiftTimer = 0.4;
        b.aiState = 'chase';
        b.aiTimer = 0.9;
        addShake(6);
        window.sound.playBossRoar();
        spawnShockwave(b.x, b.y, 72, '#ff3859');
      }
      return;
    }

    b.aiTimer -= dt;
    if (b.passiveTimer > 0) b.passiveTimer -= dt;
    const dmgScale = currentWorld().dmgMult * (1 + state.endlessLoop * 0.25);
    const spdMult = 1 + (b.phase - 1) * 0.1;

    // -- WORLD 1 BOSSES --
    if (b.type === 'w1_sub1' || b.type === 'w1_sub3a') {
      if (b.aiState === 'chase') {
        b.angle = Math.atan2(dy, dx);
        b.x += dirX * b.speed * spdMult * dt;
        b.y += dirY * b.speed * spdMult * dt;
        resolveObstacles(b);
        if (b.aiTimer <= 0) {
          if (Math.random() < 0.52) {
            b.aiState = 'telegraphCharge';
            b.aiTimer = 0.85;
            b.dirX = dirX; b.dirY = dirY;
            window.sound.playBossRoar();
          } else {
            const shots = 8 + b.phase * 2;
            for (let k = 0; k < shots; k++) {
              const a = (Math.PI * 2 * k) / shots;
              state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 105, vy: Math.sin(a) * 105, radius: 3.4, damage: Math.round(14 * dmgScale), life: 2.2, color: '#a6e637' });
            }
            b.aiTimer = 1.3;
          }
        }
      } else if (b.aiState === 'telegraphCharge') {
        if (b.aiTimer > 0.32) { b.dirX = dirX; b.dirY = dirY; b.angle = Math.atan2(dy, dx); }
        if (b.aiTimer <= 0) { b.aiState = 'charging'; b.aiTimer = 0.45; addShake(4); }
      } else if (b.aiState === 'charging') {
        b.x += b.dirX * 175 * spdMult * dt;
        b.y += b.dirY * 175 * spdMult * dt;
        resolveObstacles(b);
        if (b.aiTimer <= 0) { b.aiState = 'chase'; b.aiTimer = 1.3; }
      }
      return;
    }

    if (b.type === 'w1_sub2') {
      if (b.aiState === 'chase') {
        b.angle = Math.atan2(dy, dx);
        b.x += dirX * b.speed * spdMult * dt;
        b.y += dirY * b.speed * spdMult * dt;
        resolveObstacles(b);
        if (b.aiTimer <= 0) {
          const r = Math.random();
          if (r < 0.42) {
            b.aiState = 'spinRoll'; b.aiTimer = 2.0; b.dirX = dirX; b.dirY = dirY; b.passiveTimer = 0.45;
            window.sound.playBossRoar();
          } else {
            b.aiState = 'greaseMortar';
            b.subCount = 2 + b.phase;
            b.aiTimer = 0.25;
          }
        }
      } else if (b.aiState === 'greaseMortar') {
        b.angle = Math.atan2(dy, dx);
        if (b.aiTimer <= 0) {
          spawnMortar(target.x + rand(-36, 36), target.y + rand(-28, 28), '#c8ff3b', 1.1, 8, 16);
          b.subCount -= 1;
          if (b.subCount > 0) {
            b.aiTimer = 0.45; // Delay claro entre cada charco/bomba
          } else {
            b.aiState = 'chase';
            b.aiTimer = 2.4; // Respiro tras la ronda de charcos para reposicionarse
          }
        }
      } else if (b.aiState === 'spinRoll') {
        b.spinAngle += dt * 20;
        b.x += b.dirX * 145 * spdMult * dt;
        b.y += b.dirY * 145 * spdMult * dt;
        if (b.passiveTimer <= 0) {
          b.passiveTimer = 0.52;
          spawnHazard(b.x, b.y, 13, 5.0, 0.85);
        }
        if (b.x <= WALL + b.radius || b.x >= W - WALL - b.radius) b.dirX *= -1;
        if (b.y <= WALL + b.radius || b.y >= H - WALL - b.radius) b.dirY *= -1;
        resolveObstacles(b);
        if (b.aiTimer <= 0) { b.aiState = 'chase'; b.aiTimer = 1.65; }
      }
      return;
    }

    if (b.type === 'w1_sub3b') {
      b.angle = Math.atan2(dy, dx);
      if (d < 130) { b.x -= dirX * 36 * dt; b.y -= dirY * 36 * dt; }
      else { b.x += dirX * 38 * dt; b.y += dirY * 38 * dt; }
      resolveObstacles(b);
      if (b.aiTimer <= 0) {
        if (Math.random() < 0.45) {
          state.lasers.push({ x: b.x, y: b.y, angle: Math.atan2(dy, dx), rotSpeed: 0, warnTimer: 0.75, fireTimer: 0.55, fired: false });
          b.aiTimer = 1.6;
        } else {
          const aim = Math.atan2(dy, dx);
          for (let k = -2; k <= 2; k++) {
            const a = aim + k * 0.2;
            state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 115, vy: Math.sin(a) * 115, radius: 3.2, damage: Math.round(14 * dmgScale), life: 2.3, color: '#b54cff' });
          }
          b.aiTimer = 1.25;
        }
      }
      return;
    }

    if (b.type === 'w1_final') {
      const p2 = b.phase >= 2, p3 = b.phase >= 3, p4 = b.phase >= 4;
      if (b.aiState === 'chase') {
        b.angle = Math.atan2(dy, dx);
        b.x += dirX * b.speed * spdMult * dt;
        b.y += dirY * b.speed * spdMult * dt;
        resolveObstacles(b);
        if (b.aiTimer <= 0) {
          const r = Math.random();
          if (p4 && !b.shieldActive && !state.raidZone && r < 0.28) {
            b.shieldActive = true;
            target.markedTimer = 5.5;
            const zx = clamp(target.x > W / 2 ? WALL + 55 : W - WALL - 55, WALL + 40, W - WALL - 40);
            const zy = clamp(target.y > H / 2 ? WALL + 48 : H - WALL - 48, WALL + 40, H - WALL - 40);
            state.raidZone = { x: zx, y: zy, radius: 24, color: '#52ffea', timer: 5.5, maxTimer: 5.5, mode: 'break_shield', label: '¡NEUTRALIZA CORAZA!', soakTime: 0 };
            showBanner('¡CORAZA BIOLÓGICA!', '¡Lleva la MARCA a la Runa Azul para romperla!', 2.5);
            b.aiTimer = 1.4;
          } else if (p2 && r < 0.55) {
            // Faseo justo: busca un punto seguro lejos del jugador (>= 88px) y telegráfica su llegada
            let tx = rand(WALL + 45, W - WALL - 45);
            let ty = rand(WALL + 40, H - WALL - 40);
            let bestDist = dist(tx, ty, target.x, target.y);
            for (let attempt = 0; attempt < 24; attempt++) {
              const cx = rand(WALL + 45, W - WALL - 45);
              const cy = rand(WALL + 40, H - WALL - 40);
              const cd = dist(cx, cy, target.x, target.y);
              if (cd >= 88) { tx = cx; ty = cy; bestDist = cd; break; }
              if (cd > bestDist) { tx = cx; ty = cy; bestDist = cd; }
            }
            b.aiState = 'blinkOut'; b.aiTimer = 0.78; b.blinkDuration = 0.78;
            b.teleportTarget = { x: tx, y: ty };
            spawnShockwave(b.x, b.y, 32, '#d946ef');
          } else if (r < 0.78) {
            const gap = Math.floor(rand(2, 9));
            for (let k = 0; k <= 10; k++) {
              if (k === gap || k === gap + 1) continue;
              const bx = WALL + 24 + k * ((W - WALL * 2 - 48) / 10);
              state.enemyBullets.push({ x: bx, y: WALL + 10, vx: 0, vy: 82 * spdMult, radius: 3.6, damage: Math.round(15 * dmgScale), life: 3.4, color: '#a6e637' });
            }
            b.aiTimer = 1.45;
          } else {
            if (state.enemies.filter((e) => e.type === 'egg').length < 3) {
              spawnEnemy('egg', rand(WALL + 36, W - WALL - 36), rand(WALL + 36, H - WALL - 36));
            }
            for (let k = 0; k < 10; k++) {
              const a = (Math.PI * 2 * k) / 10;
              state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 102, vy: Math.sin(a) * 102, radius: 3.3, damage: Math.round(14 * dmgScale), life: 2.3, color: '#d946ef' });
            }
            b.aiTimer = 1.25;
          }
        }
      } else if (b.aiState === 'blinkOut' && b.aiTimer <= 0) {
        b.blinkOldPos = { x: b.x, y: b.y };
        b.x = b.teleportTarget.x; b.y = b.teleportTarget.y;
        resolveObstacles(b);
        b.teleportTarget = null;
        b.aiState = 'phaseIn'; b.aiTimer = 0.45;
        spawnShockwave(b.x, b.y, 44, '#52ffea');
        spawnParticles(b.x, b.y, 14, '#52ffea', 20, 85, 1.5, 3, 0.35);
      } else if (b.aiState === 'phaseIn' && b.aiTimer <= 0) {
        const old = b.blinkOldPos || { x: b.x, y: b.y };
        if (p3) {
          state.bossClones.push({ x: old.x, y: old.y, angle: Math.atan2(target.y - old.y, target.x - old.x), life: 1.4, maxLife: 1.4, type: 'boss3' });
          state.lasers.push({ x: old.x, y: old.y, angle: Math.atan2(target.y - old.y, target.x - old.x), rotSpeed: 0, warnTimer: 0.75, fireTimer: 0.65, fired: false });
        }
        state.lasers.push({ x: b.x, y: b.y, angle: Math.atan2(target.y - b.y, target.x - b.x), rotSpeed: 0, warnTimer: 0.75, fireTimer: 0.65, fired: false });
        b.blinkOldPos = null;
        b.aiState = 'chase'; b.aiTimer = 1.5;
      }
      return;
    }

    // -- WORLD 2 BOSSES (SOULSLIKE) --
    if (b.type === 'w2_sub1' || b.type === 'w2_sub2') {
      if (b.aiState === 'chase') {
        b.angle = Math.atan2(dy, dx);
        b.x += dirX * b.speed * spdMult * dt;
        b.y += dirY * b.speed * spdMult * dt;
        resolveObstacles(b);
        if (b.aiTimer <= 0) {
          if (Math.random() < 0.45) {
            b.aiState = 'telegraphCharge'; b.aiTimer = 0.88; b.comboLeft = b.type === 'w2_sub2' ? 2 : 1;
            b.dirX = dirX; b.dirY = dirY;
            window.sound.playBossRoar();
          } else {
            const count = 5 + b.phase;
            const aim = Math.atan2(dy, dx);
            for (let k = 0; k < count; k++) {
              const a = aim + (k - (count - 1) / 2) * 0.2;
              state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 120 * spdMult, vy: Math.sin(a) * 120 * spdMult, radius: 3.6, damage: Math.round(14 * dmgScale), life: 2.2, color: '#ff9f1c' });
            }
            if (b.type === 'w2_sub1') spawnMortar(target.x, target.y, '#ff9f1c', 0.95, 8, 16);
            b.aiTimer = 1.3;
          }
        }
      } else if (b.aiState === 'telegraphCharge') {
        if (b.aiTimer > 0.35) { b.dirX = dirX; b.dirY = dirY; b.angle = Math.atan2(dy, dx); }
        if (b.aiTimer <= 0) { b.aiState = 'dashCombo'; b.aiTimer = 0.34; window.sound.playDash(); }
      } else if (b.aiState === 'dashCombo') {
        b.x += b.dirX * 185 * spdMult * dt;
        b.y += b.dirY * 185 * spdMult * dt;
        resolveObstacles(b);
        if (b.aiTimer <= 0) {
          b.comboLeft -= 1;
          if (b.comboLeft > 0) { b.aiState = 'telegraphCharge'; b.aiTimer = 0.6; }
          else { b.aiState = 'chase'; b.aiTimer = 1.25; }
        }
      }
      return;
    }

    if (b.type === 'w2_sub3' || b.type === 'w2_final') {
      const p2 = b.phase >= 2, p3 = b.phase >= 3, p4 = b.phase >= 4, p5 = b.phase >= 5;
      if (b.aiState === 'chase') {
        b.angle = Math.atan2(dy, dx);
        b.x += dirX * b.speed * spdMult * dt;
        b.y += dirY * b.speed * spdMult * dt;
        resolveObstacles(b);
        if (b.aiTimer <= 0) {
          const r = Math.random();
          if (b.type === 'w2_final' && p4 && !b.shieldActive && !state.raidZone && r < 0.28) {
            b.shieldActive = true;
            target.markedTimer = 6.0;
            const zx = clamp(target.x > W / 2 ? WALL + 55 : W - WALL - 55, WALL + 40, W - WALL - 40);
            const zy = clamp(target.y > H / 2 ? WALL + 48 : H - WALL - 48, WALL + 40, H - WALL - 40);
            state.raidZone = { x: zx, y: zy, radius: 24, color: '#52ffea', timer: 6.0, maxTimer: 6.0, mode: 'break_shield', label: '¡ROMPE ESCUDO AQUÍ!', soakTime: 0 };
            showBanner('¡ESCUDO ÍGNEO!', '¡Lleva la MARCA a la Runa Azul para romper el escudo!', 2.6);
            b.aiTimer = 1.4;
          } else if (b.type === 'w2_sub3' && p2 && !state.raidZone && r < 0.30) {
            state.raidZone = { x: clamp(rand(WALL + 60, W - WALL - 60), WALL + 45, W - WALL - 45), y: clamp(rand(WALL + 50, H - WALL - 50), WALL + 45, H - WALL - 45), radius: 24, color: '#ff9f1c', timer: 3.6, maxTimer: 3.6, mode: 'soak', label: '¡ABSORBE LA BRASA!', soakTime: 0 };
            showBanner('¡SELLO DE CENIZA!', '¡Párate en la runa naranja antes de que explote!', 2.3);
            b.aiTimer = 1.45;
          } else if (r < 0.56) {
            b.aiState = 'telegraphCharge'; b.aiTimer = 0.88; b.comboLeft = p2 ? 2 : 1;
            b.dirX = dirX; b.dirY = dirY;
          } else if (p3 && r < 0.80) {
            [[0, 0], [-42, 0], [42, 0], [0, -42], [0, 42]].forEach(([ox, oy], idx) => {
              spawnMortar(target.x + ox, target.y + oy, '#ff9f1c', 0.85 + idx * 0.14, 6, p5 ? 16 : 0);
            });
            b.aiTimer = 1.4;
          } else {
            const count = p5 ? 9 : 6;
            const aim = Math.atan2(dy, dx);
            for (let k = 0; k < count; k++) {
              const a = aim + (k - (count - 1) / 2) * 0.18;
              state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 124 * spdMult, vy: Math.sin(a) * 124 * spdMult, radius: 3.6, damage: Math.round(15 * dmgScale), life: 2.3, color: '#ff9f1c' });
            }
            b.aiTimer = 1.2;
          }
        }
      } else if (b.aiState === 'telegraphCharge') {
        if (b.aiTimer > 0.35) { b.dirX = dirX; b.dirY = dirY; b.angle = Math.atan2(dy, dx); }
        if (b.aiTimer <= 0) { b.aiState = 'dashCombo'; b.aiTimer = 0.32; window.sound.playDash(); }
      } else if (b.aiState === 'dashCombo') {
        b.x += b.dirX * 188 * spdMult * dt;
        b.y += b.dirY * 188 * spdMult * dt;
        resolveObstacles(b);
        if (b.aiTimer <= 0) {
          if (p4) spawnHazard(b.x, b.y, 18, 4.5, 0.7);
          b.comboLeft -= 1;
          if (b.comboLeft > 0) { b.aiState = 'telegraphCharge'; b.aiTimer = 0.6; }
          else { b.aiState = 'chase'; b.aiTimer = 1.25; }
        }
      }
      return;
    }

    // -- WORLD 3 BOSSES (WOW RAID) --
    const p2 = b.phase >= 2, p3 = b.phase >= 3, p4 = b.phase >= 4, p5 = b.phase >= 5;
    if (b.aiState === 'chase') {
      b.angle = Math.atan2(dy, dx);
      b.x += dirX * b.speed * spdMult * dt;
      b.y += dirY * b.speed * spdMult * dt;
      resolveObstacles(b);
      if (b.aiTimer <= 0) {
        const r = Math.random();
        if (b.type === 'w3_final' && p5 && !b.shieldActive && !state.raidZone && r < 0.28) {
          b.shieldActive = true;
          target.markedTimer = 5.5;
          const zx = clamp(target.x > W / 2 ? WALL + 55 : W - WALL - 55, WALL + 40, W - WALL - 40);
          const zy = clamp(target.y > H / 2 ? WALL + 48 : H - WALL - 48, WALL + 40, H - WALL - 40);
          state.raidZone = { x: zx, y: zy, radius: 24, color: '#ffd147', timer: 5.5, maxTimer: 5.5, mode: 'break_shield', label: '¡ROMPE BARRERA!', soakTime: 0 };
          showBanner('¡BARRERA EXÁNIME!', '¡Lleva la MARCA a la Runa Dorada para romper su escudo!', 2.6);
          b.aiTimer = 1.4;
        } else if ((b.type === 'w3_sub2' || (b.type === 'w3_final' && p4)) && !state.raidZone && r < 0.32) {
          state.raidZone = { x: clamp(rand(WALL + 60, W - WALL - 60), WALL + 45, W - WALL - 45), y: clamp(rand(WALL + 50, H - WALL - 50), WALL + 45, H - WALL - 45), radius: 24, color: '#6ce048', timer: 3.8, maxTimer: 3.8, mode: 'soak', label: '¡ABSORBE EL SELLO!', soakTime: 0 };
          showBanner('¡SELLO DE LA PLAGA!', '¡Párate en el círculo verde para absorberlo!', 2.3);
          b.aiTimer = 1.45;
        } else if (b.type === 'w3_sub3' && r < 0.40) {
          state.lasers.push({ x: b.x, y: b.y, angle: Math.atan2(dy, dx) + 0.65, rotSpeed: 0.85, warnTimer: 0.9, fireTimer: 1.9, fired: false });
          b.aiState = 'hold'; b.aiTimer = 2.8;
        } else if (p2 && r < 0.56) {
          // Frozen Orb
          const a = Math.atan2(dy, dx);
          state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 52, vy: Math.sin(a) * 52, radius: 7.5, damage: Math.round(16 * dmgScale), life: 4.2, color: '#52ffea', frozenOrb: true, pulseTimer: 0.45 });
          b.aiTimer = 1.3;
        } else if (p3 && r < 0.78) {
          // Ice Wall with Safe Gap
          const gap = Math.floor(rand(2, 9));
          for (let k = 0; k <= 10; k++) {
            if (k === gap || k === gap + 1) continue;
            const bx = WALL + 24 + k * ((W - WALL * 2 - 48) / 10);
            state.enemyBullets.push({ x: bx, y: WALL + 10, vx: 0, vy: 86 * spdMult, radius: 3.8, damage: Math.round(15 * dmgScale), life: 3.4, color: '#72efdd' });
          }
          b.aiTimer = 1.45;
        } else {
          // Profanar (Defile) + Frost Fan
          if (p2) spawnHazard(target.x, target.y, 22, 5.5, 0.85);
          const aim = Math.atan2(dy, dx);
          for (let k = -2; k <= 2; k++) {
            const a = aim + k * 0.2;
            state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 116 * spdMult, vy: Math.sin(a) * 116 * spdMult, radius: 3.5, damage: Math.round(14 * dmgScale), life: 2.4, color: '#b54cff' });
          }
          b.aiTimer = 1.25;
        }
      }
    } else if (b.aiState === 'hold' && b.aiTimer <= 0) {
      b.aiState = 'chase'; b.aiTimer = 1.2;
    }
  }

  // ---- MAIN UPDATE LOOP ----
  function getLocalPlayerInput(p) {
    let angle = p.angle;
    if (isTouchMobile || cheat.autoAim) {
      let best = null, bestD = Infinity;
      for (const e of state.enemies) {
        if (e.dead || (e.isBoss && e.stunned)) continue;
        const d = dist(p.x, p.y, e.x, e.y);
        if (d < bestD) { bestD = d; best = e; }
      }
      if (best) { state.mobileTarget = best; angle = Math.atan2(best.y - p.y, best.x - p.x); }
      else if (touchState.moveX !== 0 || touchState.moveY !== 0) angle = Math.atan2(touchState.moveY, touchState.moveX);
      else if (!isTouchMobile) angle = Math.atan2(mouse.y - p.y, mouse.x - p.x);
    } else {
      angle = Math.atan2(mouse.y - p.y, mouse.x - p.x);
    }

    let mx = 0, my = 0;
    if (keys['w'] || keys['arrowup']) my -= 1;
    if (keys['s'] || keys['arrowdown']) my += 1;
    if (keys['a'] || keys['arrowleft']) mx -= 1;
    if (keys['d'] || keys['arrowright']) mx += 1;
    if (gpState.moveX !== 0 || gpState.moveY !== 0) { mx = gpState.moveX; my = gpState.moveY; }
    else if (touchState.moveX !== 0 || touchState.moveY !== 0) { mx = touchState.moveX; my = touchState.moveY; }
    const l = Math.hypot(mx, my);
    if (l > 1) { mx /= l; my /= l; }
    return { mx, my, angle, shoot: !!(mouse.down || gpState.shoot || touchState.shooting), dash: !!(keys['space'] || keys['shift'] || gpState.dash || touchState.dash) };
  }

  function update(dt) {
    state.time += dt;
    if (state.bannerTimer > 0) {
      state.bannerTimer -= dt;
      if (state.bannerTimer < 0.55) waveBanner.style.opacity = String(Math.max(0, state.bannerTimer / 0.55));
      if (state.bannerTimer <= 0) { waveBanner.classList.add('hidden'); waveBanner.style.opacity = '1'; }
    }
    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 24);
    if (state.mode !== 'playing') return;
    state.runTimeSec = (state.runTimeSec || 0) + dt;
    if (save.stats) {
      save.stats.totalPlaySec = (save.stats.totalPlaySec || 0) + dt;
      state.playSaveTimer = (state.playSaveTimer || 0) + dt;
      if (state.playSaveTimer >= 15) { state.playSaveTimer = 0; persistSave(); }
    }
    if (state.hitStop > 0) { state.hitStop -= dt; return; }

    const p = state.player;
    const wp = getWeapon(p.weaponId);
    if (state.comboTimer > 0) { state.comboTimer -= dt; if (state.comboTimer <= 0) state.combo = 0; }

    // Player movement, dash & shooting
    state.mobileTarget = null;
    const inp = getLocalPlayerInput(p);
    p.angle = inp.angle;
    if (inp.dash) triggerDash(inp.mx, inp.my);
    if (p.dashTimer > 0) p.dashTimer = Math.max(0, p.dashTimer - dt);
    if (p.dashSpeedBoost > 0) p.dashSpeedBoost = Math.max(0, p.dashSpeedBoost - dt);
    if (p.dashMineCd > 0) p.dashMineCd = Math.max(0, p.dashMineCd - dt);
    if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);
    if (p.chainCd > 0) p.chainCd = Math.max(0, p.chainCd - dt);
    if (p.stormCd > 0) p.stormCd = Math.max(0, p.stormCd - dt);
    if (p.siphonOrbCd > 0) p.siphonOrbCd = Math.max(0, p.siphonOrbCd - dt);
    p.lsCapTimer = (p.lsCapTimer || 0) + dt;
    if (p.lsCapTimer >= 1.0) { p.lsCapTimer -= 1.0; p.lsUsedThisSec = 0; }
    if (p.recoil > 0) p.recoil = Math.max(0, p.recoil - dt * 16);
    if (p.muzzleFlash > 0) p.muzzleFlash = Math.max(0, p.muzzleFlash - dt);
    if (p.markedTimer > 0) p.markedTimer = Math.max(0, p.markedTimer - dt);
    if (p.hasAegis && !p.aegisReady) {
      p.aegisTimer -= dt;
      if (p.aegisTimer <= 0) { p.aegisReady = true; spawnFloatingText(p.x, p.y - 14, '¡ÉGIDA LISTA!', '#52ffea', false); }
    }

    const moveSpd = p.speed * (p.dashSpeedBoost > 0 ? 1.18 : 1);
    if (p.dashActiveTimer > 0) {
      p.dashActiveTimer -= dt;
      p.x += p.dashDirX * moveSpd * 2.85 * dt;
      p.y += p.dashDirY * moveSpd * 2.85 * dt;
      state.afterimages.push({ x: p.x, y: p.y, angle: p.angle, skin: p.skin, life: 0.15, maxLife: 0.15 });
    } else {
      p.isMoving = (inp.mx !== 0 || inp.my !== 0);
      if (p.isMoving) p.walkPhase += dt * 10;
      p.x += inp.mx * moveSpd * dt;
      p.y += inp.my * moveSpd * dt;
    }
    resolveObstacles(p);

    const effFireRate = Math.max(0.8, wp.fireRate * (1 + p.bonusFireRatePct));
    if (p.fireTimer > 0) p.fireTimer -= dt;
    if (inp.shoot && p.fireTimer <= 0) {
      shootWeapon(p);
      p.fireTimer = 1 / effFireRate;
    }

    // Chemical Curtain Aura (15% slow + low tick dmg + 1 bullet block every 4.5/3.5/2.5s)
    if (p.chemAura > 0) {
      const auraR = 25 + p.chemAura * 4;
      p.auraTick -= dt;
      if (p.auraBlockCd > 0) p.auraBlockCd -= dt;
      if (p.auraTick <= 0) {
        p.auraTick = 0.45;
        const auraDmg = 5 + p.chemAura * 3;
        for (const e of state.enemies) {
          if (e.dead) continue;
          const d = dist(p.x, p.y, e.x, e.y);
          if (d < auraR + e.radius) {
            e.auraSlowTimer = 0.5;
            damageEnemy(e, auraDmg, false, 0, 0);
          }
        }
      }
      if (p.auraBlockCd <= 0) {
        const blockCd = p.chemAura === 1 ? 4.5 : p.chemAura === 2 ? 3.5 : 2.5;
        for (let i = state.enemyBullets.length - 1; i >= 0; i--) {
          const eb = state.enemyBullets[i];
          if (dist(p.x, p.y, eb.x, eb.y) < auraR + eb.radius) {
            spawnParticles(eb.x, eb.y, 5, '#72efdd', 20, 60, 1, 2, 0.22);
            state.enemyBullets.splice(i, 1);
            p.auraBlockCd = blockCd;
            break;
          }
        }
      }
    }

    // Sentinel Drone (Boss Relic)
    if (p.drones > 0) {
      p.droneAngle += dt * 2.2;
      p.droneTimer -= dt;
      if (p.droneTimer <= 0) {
        p.droneTimer = 0.65;
        const dx0 = p.x + Math.cos(p.droneAngle) * 20;
        const dy0 = p.y + Math.sin(p.droneAngle) * 20;
        let best = null, bestD = 230;
        for (const e of state.enemies) {
          if (e.dead || (e.isBoss && e.stunned)) continue;
          const ed = dist(dx0, dy0, e.x, e.y);
          if (ed < bestD) { bestD = ed; best = e; }
        }
        if (best) {
          const ba = Math.atan2(best.y - dy0, best.x - dx0);
          state.bullets.push({
            x: dx0, y: dy0, vx: Math.cos(ba) * 295, vy: Math.sin(ba) * 295,
            radius: 2.2, damage: getPrimaryBulletDamage(p) * 0.45,
            knockback: 18, pierceLeft: 0, bounceLeft: 0, procCoeff: 0.4, splashR: 0, foamExplode: false,
            color: '#52ffea', hitIds: new Set(), life: 0.9,
          });
        }
      }
    }

    // Orbital Cans (max 3, 0.65s per-target CD, gentle 25 knockback)
    if (p.orbitals > 0) {
      p.orbitalAngle += dt * 2.6;
      const orbR = 26;
      for (const [e, cd] of p.orbitalHitCd.entries()) {
        if (cd - dt <= 0 || e.dead) p.orbitalHitCd.delete(e);
        else p.orbitalHitCd.set(e, cd - dt);
      }
      for (let k = 0; k < p.orbitals; k++) {
        const a = p.orbitalAngle + (Math.PI * 2 * k) / p.orbitals;
        const ox = p.x + Math.cos(a) * orbR, oy = p.y + Math.sin(a) * orbR;
        for (const e of state.enemies) {
          if (e.dead || p.orbitalHitCd.has(e)) continue;
          if (dist(ox, oy, e.x, e.y) < e.radius + 5) {
            p.orbitalHitCd.set(e, 0.65);
            const d = dist(p.x, p.y, e.x, e.y) || 1;
            damageEnemy(e, 12 + p.orbitals * 4, false, ((e.x - p.x) / d) * 25, ((e.y - p.y) / d) * 25);
          }
        }
      }
    }

    // Dash Mines
    for (let i = state.mines.length - 1; i >= 0; i--) {
      const m = state.mines[i];
      m.timer -= dt;
      if (m.timer <= 0) {
        window.sound.playExplosion();
        spawnShockwave(m.x, m.y, m.radius, '#72efdd');
        for (const e of state.enemies) {
          if (!e.dead && dist(m.x, m.y, e.x, e.y) < m.radius + e.radius) {
            damageEnemy(e, m.damage, false, 0, 0);
          }
        }
        state.mines.splice(i, 1);
      }
    }

    // Spawning
    if (state.spawnQueue.length > 0 && state.stageClearDelay <= 0) {
      state.spawnTimer -= dt;
      if (state.spawnTimer <= 0) {
        const nextType = state.spawnQueue.shift();
        spawnEnemy(nextType);
        state.spawnTimer = (nextType.includes('sub') || nextType.includes('final')) ? 1.2 : Math.max(0.28, 0.85 - state.stageInWorld * 0.025);
      }
    }

    // Player Bullets
    for (let i = state.bullets.length - 1; i >= 0; i--) {
      const b = state.bullets[i];
      const prevX = b.x, prevY = b.y;
      b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
      if (pointHitsWallOrObstacle(b.x, b.y)) {
        if (b.bounceLeft > 0) {
          b.bounceLeft -= 1;
          const hitX = pointHitsWallOrObstacle(b.x, prevY), hitY = pointHitsWallOrObstacle(prevX, b.y);
          if (hitX) b.vx = -b.vx;
          if (hitY || !hitX) b.vy = -b.vy;
          b.damage *= 0.75;
          b.x = prevX + b.vx * dt; b.y = prevY + b.vy * dt;
          b.hitIds.clear();
          spawnParticles(prevX, prevY, 3, '#52ffea', 20, 60, 1, 2, 0.14);
        } else {
          spawnParticles(b.x, b.y, 3, b.color, 20, 60, 1, 2, 0.14);
          state.bullets.splice(i, 1);
          continue;
        }
      }
      if (b.life <= 0) { state.bullets.splice(i, 1); continue; }

      const bAng = Math.atan2(b.vy, b.vx);
      for (const e of state.enemies) {
        if (e.dead || b.hitIds.has(e)) continue;
        if (dist(b.x, b.y, e.x, e.y) < e.radius + b.radius) {
          b.hitIds.add(e);
          const l = Math.hypot(b.vx, b.vy) || 1;
          damageEnemy(e, b.damage, true, (b.vx / l) * b.knockback, (b.vy / l) * b.knockback, bAng);

          if (p.frostLv > 0) e.chillTimer = 2.0;

          // Cannon splash (55% dmg in 22px)
          if (b.splashR > 0) {
            spawnShockwave(b.x, b.y, b.splashR, '#b54cff');
            for (const o of state.enemies) {
              if (o !== e && !o.dead && dist(b.x, b.y, o.x, o.y) < b.splashR + o.radius) {
                damageEnemy(o, b.damage * 0.55, false, 0, 0);
              }
            }
          }
          // Explosive Foam (every 5/4/3 weapon fire, 24px, 50% dmg)
          if (b.foamExplode) {
            b.foamExplode = false;
            spawnShockwave(b.x, b.y, 24, '#ff9f43');
            window.sound.playExplosion();
            for (const o of state.enemies) {
              if (o !== e && !o.dead && dist(b.x, b.y, o.x, o.y) < 24 + o.radius) {
                damageEnemy(o, b.damage * 0.5, false, 0, 0);
              }
            }
          }
          // Chain Lightning (18%/26%/34% * procCoeff with 0.35s internal CD)
          if (p.chainLv > 0 && p.chainCd <= 0) {
            const chance = (0.10 + p.chainLv * 0.08) * b.procCoeff;
            if (Math.random() < chance) {
              p.chainCd = 0.35;
              const jumps = 1 + p.chainLv;
              let cur = e;
              const zapped = new Set([e]);
              for (let j = 0; j < jumps; j++) {
                let best = null, bestD = 75;
                for (const cand of state.enemies) {
                  if (cand.dead || zapped.has(cand)) continue;
                  const cd = dist(cur.x, cur.y, cand.x, cand.y);
                  if (cd < bestD) { bestD = cd; best = cand; }
                }
                if (!best) break;
                zapped.add(best);
                state.lightningArcs.push({ x1: cur.x, y1: cur.y, x2: best.x, y2: best.y, life: 0.14 });
                damageEnemy(best, b.damage * 0.45, false, 0, 0);
                cur = best;
              }
            }
          }

          if (b.pierceLeft > 0) {
            b.pierceLeft -= 1;
            b.damage *= 0.75; // 25% damage falloff per enemy pierced
          } else {
            state.bullets.splice(i, 1);
            break;
          }
        }
      }
    }

    // Enemy Bullets
    for (let i = state.enemyBullets.length - 1; i >= 0; i--) {
      const eb = state.enemyBullets[i];
      if (eb.homing) {
        const toP = Math.atan2(p.y - eb.y, p.x - eb.x);
        const curSpd = Math.hypot(eb.vx, eb.vy) || 68;
        eb.vx = eb.vx * 0.96 + Math.cos(toP) * curSpd * 0.04;
        eb.vy = eb.vy * 0.96 + Math.sin(toP) * curSpd * 0.04;
      }
      if (eb.frozenOrb) {
        eb.pulseTimer -= dt;
        if (eb.pulseTimer <= 0) {
          eb.pulseTimer = 0.45;
          for (let k = 0; k < 4; k++) {
            const a = state.time * 2 + (Math.PI / 2) * k;
            state.enemyBullets.push({ x: eb.x, y: eb.y, vx: Math.cos(a) * 95, vy: Math.sin(a) * 95, radius: 2.8, damage: eb.damage * 0.85, life: 1.8, color: '#72efdd' });
          }
        }
      }
      eb.x += eb.vx * dt; eb.y += eb.vy * dt; eb.life -= dt;
      if (eb.life <= 0 || pointHitsWallOrObstacle(eb.x, eb.y)) {
        spawnParticles(eb.x, eb.y, 3, eb.color, 18, 50, 1, 2, 0.16);
        state.enemyBullets.splice(i, 1);
        continue;
      }
      if (dist(eb.x, eb.y, p.x, p.y) < p.radius + eb.radius - 1) {
        damagePlayer(eb.damage, eb.source || (eb.frozenOrb ? 'Orbe de Escarcha' : 'Proyectil enemigo'));
        state.enemyBullets.splice(i, 1);
      }
    }

    // Hazards (with fair armDelay)
    for (let i = state.hazards.length - 1; i >= 0; i--) {
      const h = state.hazards[i];
      if (h.armDelay > 0) h.armDelay = Math.max(0, h.armDelay - dt);
      h.life -= dt;
      if (h.life <= 0) { state.hazards.splice(i, 1); continue; }
      if (h.armDelay <= 0 && dist(p.x, p.y, h.x, h.y) < h.radius + p.radius - 2) {
        damagePlayer(Math.round(11 * currentWorld().dmgMult), 'Charco / Zona tóxica');
      }
    }

    // Mortars
    for (let i = state.mortars.length - 1; i >= 0; i--) {
      const m = state.mortars[i];
      m.timer -= dt;
      if (m.timer <= 0) {
        window.sound.playExplosion();
        addShake(4);
        spawnShockwave(m.x, m.y, m.radius + 10, m.color);
        spawnParticles(m.x, m.y, 16, m.color, 25, 90, 1.5, 3.5, 0.38);
        if (dist(p.x, p.y, m.x, m.y) < m.radius + p.radius) {
          damagePlayer(Math.round(16 * currentWorld().dmgMult), 'Explosión / Mortero');
        }
        for (let k = 0; k < m.burstShots; k++) {
          const a = (Math.PI * 2 * k) / m.burstShots;
          state.enemyBullets.push({ x: m.x, y: m.y, vx: Math.cos(a) * 105, vy: Math.sin(a) * 105, radius: 3.1, damage: Math.round(13 * currentWorld().dmgMult), life: 1.9, color: m.color });
        }
        if (m.dropHazardRadius > 0) spawnHazard(m.x, m.y, m.dropHazardRadius, 5.0, 0.8);
        state.mortars.splice(i, 1);
      }
    }

    // Enemies update
    let activeBoss = null;
    for (let i = state.enemies.length - 1; i >= 0; i--) {
      const e = state.enemies[i];
      if (e.dead) { state.enemies.splice(i, 1); continue; }
      if (e.isBoss) activeBoss = e;
      if (e.hitFlash > 0) e.hitFlash -= dt;
      if (e.chillTimer > 0) e.chillTimer = Math.max(0, e.chillTimer - dt);
      if (e.auraSlowTimer > 0) e.auraSlowTimer = Math.max(0, e.auraSlowTimer - dt);

      const dx = p.x - e.x, dy = p.y - e.y;
      const d = Math.hypot(dx, dy) || 1;
      const dirX = dx / d, dirY = dy / d;

      if (e.isBoss && e.type === 'colossus_core') {
        // Rendered by drawColossus()
      } else if (e.type === 'colossus_limb') {
        // Rendered by drawColossus()
      } else if (e.isBoss) {
        updateBoss(e, dt, dx, dy, d, dirX, dirY);
      } else if (e.type === 'egg') {
        e.hatchTimer -= dt;
        if (e.hatchTimer <= 0) {
          e.dead = true;
          spawnParticles(e.x, e.y, 10, '#b54cff', 20, 70, 1, 3, 0.3);
          spawnEnemy('w1_worker', e.x - 6, e.y);
          spawnEnemy('w1_spitter', e.x + 6, e.y);
          const hatchedSpitter = state.enemies[state.enemies.length - 1];
          if (hatchedSpitter && hatchedSpitter.type === 'w1_spitter') {
            hatchedSpitter.fromEgg = true;
            hatchedSpitter.radius = 6.0;
            hatchedSpitter.maxHp = Math.max(12, Math.round(hatchedSpitter.maxHp * 0.7));
            hatchedSpitter.hp = hatchedSpitter.maxHp;
            hatchedSpitter.shootTimer = rand(1.6, 2.4);
          }
        }
      } else if (e.type === 'ember_corpse') {
        e.hatchTimer -= dt;
        if (e.hatchTimer <= 0) {
          e.dead = true;
          spawnShockwave(e.x, e.y, 20, '#ff9f1c');
          spawnEnemy('w2_skeleton', e.x, e.y);
          const revived = state.enemies[state.enemies.length - 1];
          if (revived) { revived.revivedOnce = true; revived.hp = Math.round(revived.maxHp * 0.5); }
        }
      } else {
        let mx = dirX, my = dirY;
        if (e.type === 'w1_worker' || e.type === 'w3_mite') {
          e.zigPhase += dt * 7;
          const zig = Math.sin(e.zigPhase) * 0.55;
          mx += -dirY * zig; my += dirX * zig;
        } else if (e.type === 'w1_spitter') {
          e.shootTimer -= dt;
          if (d < 110) { mx = -dirX * 0.35; my = -dirY * 0.35; }
          if (e.shootTimer <= 0 && d < 220) {
            e.shootTimer = rand(1.4, 2.2);
            const baseA = Math.atan2(dy, dx);
            const shots = (!e.fromEgg && state.stageInWorld >= 8) ? 3 : 1;
            for (let k = 0; k < shots; k++) {
              const off = shots === 3 ? (k - 1) * 0.24 : 0;
              state.enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(baseA + off) * 120, vy: Math.sin(baseA + off) * 120, radius: 2.9, damage: e.damage, life: 2.2, color: '#b6ff3b' });
            }
          }
        } else if (e.type === 'w1_bomber') {
          if (e.aiState === 'fuse') {
            e.aiTimer -= dt; mx = 0; my = 0;
            e.hitFlash = Math.floor(e.aiTimer * 20) % 2 === 0 ? 0.05 : 0;
            if (e.aiTimer <= 0) {
              e.dead = true;
              window.sound.playExplosion();
              spawnShockwave(e.x, e.y, 40, '#ff9f1c');
              for (let k = 0; k < 6; k++) {
                const a = (Math.PI * 2 * k) / 6;
                state.enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 110, vy: Math.sin(a) * 110, radius: 3.0, damage: e.damage, life: 1.5, color: '#ff9f1c' });
              }
              continue;
            }
          } else if (d < 36) { e.aiState = 'fuse'; e.aiTimer = 0.55; }
        } else if (e.type === 'w1_brood') {
          e.aiTimer -= dt;
          if (e.aiTimer <= 0 && state.enemies.length < 14) {
            e.aiTimer = 4.6;
            spawnEnemy('egg', clamp(e.x + rand(-14, 14), WALL + 14, W - WALL - 14), clamp(e.y + rand(-14, 14), WALL + 14, H - WALL - 14));
          }
        } else if (e.type === 'w2_hound') {
          e.aiTimer -= dt;
          if (e.aiState === 'leap') {
            e.x += e.dirX * 155 * dt; e.y += e.dirY * 155 * dt; resolveObstacles(e);
            if (e.aiTimer <= 0) { e.aiState = 'chase'; e.aiTimer = rand(1.6, 2.4); }
            continue;
          } else if (e.aiTimer <= 0 && d < 120) {
            e.aiState = 'leap'; e.aiTimer = 0.25; e.dirX = dirX; e.dirY = dirY;
          }
        } else if (e.type === 'w2_knight') {
          e.aiTimer -= dt;
          if (e.aiState === 'telegraph') {
            mx = 0; my = 0;
            if (e.aiTimer <= 0) { e.aiState = 'charge'; e.aiTimer = 0.42; }
          } else if (e.aiState === 'charge') {
            e.x += e.dirX * 160 * dt; e.y += e.dirY * 160 * dt; resolveObstacles(e);
            if (e.aiTimer <= 0) { e.aiState = 'chase'; e.aiTimer = rand(2.0, 2.8); }
            continue;
          } else if (e.aiTimer <= 0 && d < 185) {
            e.aiState = 'telegraph'; e.aiTimer = 0.7; e.dirX = dirX; e.dirY = dirY;
          }
        } else if (e.type === 'w2_pyro' || e.type === 'w3_acolyte') {
          e.shootTimer -= dt;
          if (d < 130) { mx = -dirX * 0.4; my = -dirY * 0.4; }
          if (e.shootTimer <= 0 && d < 250) {
            e.shootTimer = rand(2.2, 3.0);
            spawnMortar(p.x + rand(-16, 16), p.y + rand(-16, 16), e.type === 'w2_pyro' ? '#ff9f1c' : '#52ffea', 1.0, 4, 0);
          }
        } else if (e.type === 'w2_golem') {
          e.aiTimer -= dt;
          if (e.aiTimer <= 0 && d < 180) { e.aiTimer = 3.2; spawnHazard(e.x, e.y, 13, 3.8, 0.75); }
        } else if (e.type === 'w3_stalker') {
          e.aiTimer -= dt;
          if (e.aiTimer <= 0) {
            e.aiTimer = rand(2.3, 3.2);
            const ang = rand(0, Math.PI * 2);
            e.x = clamp(p.x + Math.cos(ang) * rand(75, 115), WALL + 14, W - WALL - 14);
            e.y = clamp(p.y + Math.sin(ang) * rand(65, 100), WALL + 14, H - WALL - 14);
            resolveObstacles(e);
            spawnShockwave(e.x, e.y, 18, '#b54cff');
            const aim = Math.atan2(p.y - e.y, p.x - e.x);
            for (let k = -1; k <= 1; k++) {
              const a = aim + k * 0.25;
              state.enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 122, vy: Math.sin(a) * 122, radius: 3.0, damage: e.damage, life: 2.0, color: '#d66bff' });
            }
          }
        } else if (e.type === 'w3_priest') {
          e.shootTimer -= dt;
          if (d < 135) { mx = -dirX * 0.4; my = -dirY * 0.4; }
          if (e.shootTimer <= 0) {
            e.shootTimer = 2.6;
            const wounded = state.enemies.find((o) => !o.dead && !o.isBoss && o !== e && o.hp < o.maxHp && dist(e.x, e.y, o.x, o.y) < 130);
            if (wounded) {
              wounded.hp = Math.min(wounded.maxHp, wounded.hp + Math.round(wounded.maxHp * 0.35));
              spawnParticles(wounded.x, wounded.y, 6, '#c084fc', 15, 50, 1, 2, 0.25);
            } else if (d < 240) {
              const aim = Math.atan2(dy, dx);
              state.enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(aim) * 115, vy: Math.sin(aim) * 115, radius: 3.2, damage: e.damage, life: 2.2, color: '#c084fc' });
            }
          }
        } else if (e.type === 'w3_sentinel') {
          e.shootTimer -= dt;
          if (d < 140) { mx = 0; my = 0; }
          if (e.shootTimer <= 0 && d < 230) {
            e.shootTimer = 3.2;
            state.lasers.push({ x: e.x, y: e.y, angle: Math.atan2(dy, dx), rotSpeed: 0, warnTimer: 0.8, fireTimer: 0.45, fired: false });
          }
        }

        for (let j = 0; j < state.enemies.length; j++) {
          if (i === j) continue;
          const o = state.enemies[j];
          const sx = e.x - o.x, sy = e.y - o.y;
          const sd = Math.hypot(sx, sy);
          const ms = e.radius + o.radius + 2;
          if (sd > 0 && sd < ms) { const push = (ms - sd) / ms; mx += (sx / sd) * push * 1.3; my += (sy / sd) * push * 1.3; }
        }
        const ml = Math.hypot(mx, my) || 1;
        let slowMult = 1;
        if (e.chillTimer > 0 && p.frostLv > 0) slowMult -= (p.frostLv === 1 ? 0.15 : p.frostLv === 2 ? 0.22 : 0.30);
        if (e.auraSlowTimer > 0) slowMult -= 0.15;
        slowMult = Math.max(0.55, slowMult);
        e.vx = e.vx * 0.8 + (mx / ml) * e.speed * slowMult * 0.2;
        e.vy = e.vy * 0.8 + (my / ml) * e.speed * slowMult * 0.2;
        e.x += e.vx * dt; e.y += e.vy * dt;
        e.angle = Math.atan2(dy, dx);
        e.animTimer += dt * 10;
        resolveObstacles(e);
      }

      if (e.type !== 'egg' && e.type !== 'ember_corpse' && !(e.isBoss && (e.stunned || e.aiState === 'blinkOut' || e.aiState === 'phaseIn')) && dist(p.x, p.y, e.x, e.y) < p.radius + e.radius - 1) {
        damagePlayer(e.damage, e.isBoss ? `Contacto: ${e.name}` : `Contacto: ${e.type}`);
      }
    }

    if (activeBoss) updateBossHUD(activeBoss);
    else bossBarContainer.classList.add('hidden');

    // Boss Clones
    for (let i = state.bossClones.length - 1; i >= 0; i--) {
      state.bossClones[i].life -= dt;
      if (state.bossClones[i].life <= 0) state.bossClones.splice(i, 1);
    }

    // WoW Raid Mechanic Zone
    if (state.raidZone) {
      const rz = state.raidZone;
      rz.timer -= dt;
      const boss = state.enemies.find((e) => e.isBoss);
      if (rz.mode === 'break_shield') {
        if (p.markedTimer > 0 && dist(p.x, p.y, rz.x, rz.y) <= rz.radius + 6) {
          p.markedTimer = 0; state.raidZone = null;
          window.sound.playPhaseBreak(); addShake(9); spawnShockwave(rz.x, rz.y, 85, rz.color);
          if (boss) {
            boss.shieldActive = false; boss.stunned = true; boss.stunTimer = 1.6;
            boss.hp = Math.max(1, boss.hp - Math.round(boss.maxHp * 0.12));
            spawnFloatingText(boss.x, boss.y - 16, '¡ESCUDO ROTO!', '#ffd147', true);
          }
          showBanner('¡ESCUDO DESTRUIDO!', '¡El jefe está vulnerable!', 1.6);
        } else if (rz.timer <= 0) {
          state.raidZone = null;
          if (boss) boss.shieldActive = false;
          if (p.markedTimer > 0) { p.markedTimer = 0; damagePlayer(Math.round(20 * currentWorld().dmgMult), 'Marca de Jefe (expirada)'); }
        }
      } else if (rz.mode === 'soak') {
        if (dist(p.x, p.y, rz.x, rz.y) <= rz.radius + 4) rz.soakTime = (rz.soakTime || 0) + dt;
        else rz.soakTime = Math.max(0, (rz.soakTime || 0) - dt * 0.5);
        if ((rz.soakTime || 0) >= 0.55) {
          state.raidZone = null;
          window.sound.playHeal(); spawnShockwave(rz.x, rz.y, 60, rz.color);
          if (boss) {
            boss.stunned = true; boss.stunTimer = 1.4;
            boss.hp = Math.max(1, boss.hp - Math.round(boss.maxHp * 0.08));
            spawnFloatingText(boss.x, boss.y - 16, '¡SELLO ABSORBIDO!', rz.color, true);
          }
        } else if (rz.timer <= 0) {
          state.raidZone = null;
          window.sound.playExplosion(); addShake(8); spawnShockwave(rz.x, rz.y, 90, rz.color);
          for (let k = 0; k < 14; k++) {
            const a = (Math.PI * 2 * k) / 14;
            state.enemyBullets.push({ x: rz.x, y: rz.y, vx: Math.cos(a) * 120, vy: Math.sin(a) * 120, radius: 3.6, damage: Math.round(20 * currentWorld().dmgMult), life: 2.5, color: rz.color });
          }
        }
      }
    }

    // Lasers
    for (let i = state.lasers.length - 1; i >= 0; i--) {
      const ls = state.lasers[i];
      if (ls.warnTimer > 0) {
        ls.warnTimer -= dt;
        if (ls.warnTimer <= 0) { ls.fired = true; window.sound.playLaser(); addShake(3.5); }
      } else {
        ls.fireTimer -= dt;
        ls.angle += (ls.rotSpeed || 0) * dt;
        const cosA = Math.cos(ls.angle), sinA = Math.sin(ls.angle);
        const rx = p.x - ls.x, ry = p.y - ls.y;
        const proj = rx * cosA + ry * sinA;
        const perp = Math.abs(rx * -sinA + ry * cosA);
        if (proj > 0 && perp < p.radius + 4) {
          damagePlayer(Math.round(17 * currentWorld().dmgMult), 'Láser de Jefe');
        }
        if (ls.fireTimer <= 0) state.lasers.splice(i, 1);
      }
    }

    // Pickups (corazones con imán rápido cuando te acercas + talento Atracción)
    const magnetRadius = 88 * (1 + (save.talents.magnet || 0) * 0.15);
    for (let i = state.pickups.length - 1; i >= 0; i--) {
      const pk = state.pickups[i];
      pk.life -= dt; pk.bobPhase += dt * 6;
      if (pk.life <= 0) { state.pickups.splice(i, 1); continue; }
      const pd = dist(p.x, p.y, pk.x, pk.y);
      if (pd < magnetRadius && p.hp < p.maxHp) {
        const pull = 185 + (1 - pd / magnetRadius) * 140;
        pk.x += ((p.x - pk.x) / (pd || 1)) * pull * dt;
        pk.y += ((p.y - pk.y) / (pd || 1)) * pull * dt;
      }
      if (pd < p.radius + 11) {
        if (p.hp < p.maxHp) { healPlayer(pk.heal); state.pickups.splice(i, 1); }
      }
    }

    // FX
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vx *= 0.9; pt.vy *= 0.9; pt.life -= dt;
      if (pt.life <= 0) state.particles.splice(i, 1);
    }
    for (let i = state.afterimages.length - 1; i >= 0; i--) {
      state.afterimages[i].life -= dt;
      if (state.afterimages[i].life <= 0) state.afterimages.splice(i, 1);
    }
    for (let i = state.shockwaves.length - 1; i >= 0; i--) {
      const sw = state.shockwaves[i];
      sw.life -= dt;
      sw.radius = 5 + (sw.maxRadius - 5) * (1 - sw.life / sw.maxLife);
      if (sw.life <= 0) state.shockwaves.splice(i, 1);
    }
    for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
      const ft = state.floatingTexts[i];
      ft.y += ft.vy * dt; ft.life -= dt;
      if (ft.life <= 0) state.floatingTexts.splice(i, 1);
    }
    for (let i = state.lightningArcs.length - 1; i >= 0; i--) {
      state.lightningArcs[i].life -= dt;
      if (state.lightningArcs[i].life <= 0) state.lightningArcs.splice(i, 1);
    }

    if (state.bossTestMode && state.colossus) {
      updateColossus(dt, p);
    }

    // Stage Complete Check
    if (!state.bossTestMode && state.spawnQueue.length === 0 && state.enemies.length === 0) {
      const stg = state.stageInWorld;
      const isFinal = stg === ROOMS_PER_WORLD;
      const isSubBoss = stg === 5 || stg === 10 || stg === 15;
      const isUpgradeRoom = [2, 4, 6, 8, 12, 14, 16, 18].includes(stg);

      if (isFinal) {
        if (!state.startedEndless) triggerEndScreen(true);
        else openUpgradeModal(true);
      } else if (isSubBoss || isUpgradeRoom) {
        openUpgradeModal(isSubBoss);
      } else {
        // Odd normal room: quick breather heal + auto-advance in 0.85s
        if (state.stageClearDelay <= 0) {
          state.stageClearDelay = 0.85;
          healPlayer(8, true);
          showBanner('¡SALA DESPEJADA!', 'Avanzando a la siguiente sala...', 0.8);
        } else {
          state.stageClearDelay -= dt;
          if (state.stageClearDelay <= 0) advanceToNextStage();
        }
      }
    }

    updateHUD(dt);
  }

  function updateBossHUD(boss) {
    bossBarContainer.classList.remove('hidden');
    bossNameEl.textContent = boss.name;
    const mins = Math.floor(state.bossElapsed / 60);
    const secs = Math.floor(state.bossElapsed % 60);
    const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    bossMetaEl.textContent = boss.stunned
      ? `ATURDIDO (${Math.ceil(boss.stunTimer)}S) • ¡ATACA!`
      : `FASE ${boss.phase}/${boss.totalBars} • ${timeStr}`;

    const curColor = BAR_COLORS[(boss.barsLeft - 1) % BAR_COLORS.length];
    const nextColor = boss.barsLeft > 1 ? BAR_COLORS[(boss.barsLeft - 2) % BAR_COLORS.length] : '#1c0810';
    bossFill.style.background = curColor;
    bossFill.style.width = `${Math.max(0, (boss.hp / boss.maxHp) * 100)}%`;
    bossUnderfill.style.background = nextColor;

    if (bossPipsEl.childElementCount !== boss.totalBars || bossPipsEl.dataset.left !== String(boss.barsLeft)) {
      bossPipsEl.dataset.left = String(boss.barsLeft);
      bossPipsEl.innerHTML = '';
      for (let i = 0; i < boss.totalBars; i++) {
        const pip = document.createElement('div');
        pip.className = 'boss-pip' + (i >= boss.barsLeft ? ' empty' : '');
        if (i < boss.barsLeft) pip.style.background = BAR_COLORS[i % BAR_COLORS.length];
        bossPipsEl.appendChild(pip);
      }
    }
  }

  const hudCache = {
    hpW: '', hpT: '', dashW: '', dashT: '',
    wLbl: '', wName: '', left: '', score: '',
    comboAct: false, comboT: '', fadeTimer: 0,
  };

  function updateHUD(dt = 0.016) {
    const p = state.player;
    if (!p) return;
    const hpW = `${(p.hp / p.maxHp) * 100}%`;
    const hpT = `${Math.ceil(p.hp)} / ${p.maxHp}`;
    if (hudCache.hpW !== hpW) { hudCache.hpW = hpW; hpFill.style.width = hpW; }
    if (hudCache.hpT !== hpT) { hudCache.hpT = hpT; hpText.textContent = hpT; }

    const dashPct = p.dashTimer <= 0 ? 100 : (1 - p.dashTimer / p.dashCooldown) * 100;
    const dashW = `${dashPct}%`;
    const dashT = p.dashTimer <= 0 ? 'LISTO' : `${p.dashTimer.toFixed(1)}S`;
    if (hudCache.dashW !== dashW) { hudCache.dashW = dashW; dashFill.style.width = dashW; }
    if (hudCache.dashT !== dashT) { hudCache.dashT = dashT; dashText.textContent = dashT; }

    if (hudAegisBadge) hudAegisBadge.classList.toggle('hidden', !p.hasAegis || !p.aegisReady);

    const w = currentWorld();
    const displayWorld = state.endlessLoop * PLAYABLE_WORLDS.length + state.worldIdx + 1;
    const wLbl = `NV.${totalStageNumber()} (${displayWorld}-${state.stageInWorld})`;
    const wName = w.rooms[state.stageInWorld - 1] || w.name;
    const left = `QUEDAN: ${state.enemies.length + state.spawnQueue.length}`;
    const score = String(state.score).padStart(6, '0');

    if (hudCache.wLbl !== wLbl) { hudCache.wLbl = wLbl; worldLabel.textContent = wLbl; }
    if (hudCache.wName !== wName) { hudCache.wName = wName; worldNameEl.textContent = wName; }
    if (hudCache.left !== left) { hudCache.left = left; enemiesLeftEl.textContent = left; }
    if (hudCache.score !== score) { hudCache.score = score; scoreText.textContent = score; }

    const comboAct = state.combo >= 3;
    if (hudCache.comboAct !== comboAct) { hudCache.comboAct = comboAct; comboBox.classList.toggle('active', comboAct); }
    if (comboAct) {
      const mult = Math.min(5, 1 + Math.floor(state.combo / 5));
      const cT = `${state.combo}x (M${mult})`;
      if (hudCache.comboT !== cT) { hudCache.comboT = cT; comboText.textContent = cT; }
    }

    if (state.mode === 'playing') {
      hudCache.fadeTimer -= dt;
      if (hudCache.fadeTimer <= 0) {
        hudCache.fadeTimer = 0.09;
        const cRect = canvas.getBoundingClientRect();
        const px = cRect.left + (p.x / W) * cRect.width;
        const py = cRect.top + (p.y / H) * cRect.height;
        const pad = 26;
        if (hudBottomCenter) {
          const bRect = hudBottomCenter.getBoundingClientRect();
          hudBottomCenter.classList.toggle('hud-faded', px >= bRect.left - pad && px <= bRect.right + pad && py >= bRect.top - pad && py <= bRect.bottom + pad);
        }
        if (hudTopCenter) {
          const tRect = hudTopCenter.getBoundingClientRect();
          hudTopCenter.classList.toggle('hud-faded', px >= tRect.left - pad && px <= tRect.right + pad && py >= tRect.top - pad && py <= tRect.bottom + pad);
        }
      }
    }
  }

  // ---- 32-BIT HD RENDERER ----
  const bgCache = {};
  const ambientMotes = Array.from({ length: 34 }, () => ({
    x: rand(WALL + 4, W - WALL - 4),
    y: rand(WALL + 4, H - WALL - 4),
    vx: rand(-6, 6),
    vy: rand(-12, -3),
    size: rand(0.8, 1.8),
    phase: rand(0, Math.PI * 2),
  }));

  function drawGlow(x, y, r, innerCol, outerCol = 'rgba(0,0,0,0)') {
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, innerCol);
    grad.addColorStop(1, outerCol);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function buildWorldBgCanvas(w) {
    const c = document.createElement('canvas');
    c.width = W * HD;
    c.height = H * HD;
    const g = c.getContext('2d');
    g.scale(HD, HD);

    if (w.id === 1) {
      // WORLD 1: 32-bit Detailed Hardwood Room + Perimeter Architecture + Floor Storytelling
      g.fillStyle = '#180e0a'; g.fillRect(0, 0, W, H);
      // Outer wall wood panelling & baseboard trim
      g.fillStyle = '#2a1810';
      for (let x = 0; x < W; x += 24) {
        g.fillRect(x, 0, 22, WALL - 2);
        g.fillRect(x, H - WALL + 2, 22, WALL - 2);
      }
      for (let y = WALL; y < H - WALL; y += 22) {
        g.fillRect(0, y, WALL - 2, 20);
        g.fillRect(W - WALL + 2, y, WALL - 2, 20);
      }
      // Wall posters & framed art along top wall border (non-blocking)
      g.fillStyle = '#120b09'; g.fillRect(46, 3, 28, 12); g.fillRect(398, 3, 30, 12);
      g.fillStyle = '#3c5a99'; g.fillRect(48, 5, 24, 8);
      g.fillStyle = '#d9534f'; g.fillRect(400, 5, 26, 8);
      g.fillStyle = '#ffd147'; g.fillRect(52, 7, 16, 2); g.fillRect(404, 7, 18, 2);
      // Mini-fridge / shelf edge on upper-left wall
      g.fillStyle = '#3b4252'; g.fillRect(118, 2, 24, 14);
      g.fillStyle = '#5c677d'; g.fillRect(120, 4, 20, 4);
      g.fillStyle = '#52ffea'; g.fillRect(136, 10, 3, 2);

      // Hardwood planks floor
      g.fillStyle = '#4a3122'; g.fillRect(WALL, WALL, W - WALL * 2, H - WALL * 2);
      for (let y = WALL; y < H - WALL; y += 14) {
        g.fillStyle = ((y / 14) % 2 === 0) ? '#4e3424' : '#442c1e';
        g.fillRect(WALL, y, W - WALL * 2, 14);
        g.fillStyle = 'rgba(20, 10, 5, 0.22)';
        g.fillRect(WALL, y + 13, W - WALL * 2, 1);
        g.fillStyle = 'rgba(255, 220, 180, 0.05)';
        g.fillRect(WALL, y + 1, W - WALL * 2, 1);
        // Subtle wood knots
        if (((y / 14) % 3) === 0) {
          g.fillStyle = 'rgba(30, 14, 6, 0.22)';
          g.beginPath(); g.ellipse(WALL + 44 + ((y * 7) % 320), y + 7, 5, 2, 0, 0, Math.PI * 2); g.fill();
        }
        const off = ((y / 14) % 2) * 32;
        for (let x = WALL + 28 + off; x < W - WALL; x += 64) {
          g.fillStyle = 'rgba(18, 9, 4, 0.35)';
          g.fillRect(x, y, 1, 14);
          g.fillStyle = 'rgba(15, 8, 4, 0.5)';
          g.fillRect(x - 3, y + 3, 1, 1);
          g.fillRect(x - 3, y + 10, 1, 1);
        }
      }
      // Subtle floor stains & acid drips (non-blocking)
      g.fillStyle = 'rgba(24, 12, 8, 0.22)';
      g.beginPath(); g.ellipse(98, 72, 14, 9, 0.3, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(394, 182, 16, 10, -0.2, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(120, 190, 45, 0.14)';
      g.beginPath(); g.ellipse(382, 74, 11, 7, 0.4, 0, Math.PI * 2); g.fill();

      // Floor cables & power strip from desk
      g.strokeStyle = '#151820'; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(298, 44); g.quadraticCurveTo(324, 52, 336, 36); g.lineTo(348, WALL + 2); g.stroke();
      g.beginPath(); g.moveTo(182, 44); g.quadraticCurveTo(162, 54, 152, 32); g.stroke();
      g.fillStyle = '#252936'; g.fillRect(338, 22, 16, 6);
      g.fillStyle = '#ff4d4d'; g.fillRect(340, 24, 2, 2);

      // Translucent gaming chair mat under desk
      g.fillStyle = 'rgba(30, 44, 62, 0.28)';
      g.fillRect(202, 50, 76, 30);
      g.strokeStyle = 'rgba(140, 220, 255, 0.16)'; g.lineWidth = 1;
      g.strokeRect(202, 50, 76, 30);

      // Bedside welcome mat (near bed)
      g.fillStyle = '#3b4a5e'; g.fillRect(94, 210, 28, 34);
      g.strokeStyle = '#8aa1bd'; g.lineWidth = 1; g.strokeRect(96, 212, 24, 30);

      // Ornate 32-bit woven rug with fringes, corner ornaments & inner diamond filigree
      g.fillStyle = 'rgba(0,0,0,0.32)'; g.fillRect(131, 89, 222, 116);
      g.fillStyle = '#5e2320'; g.fillRect(130, 88, 220, 114);
      g.fillStyle = '#85352e'; g.fillRect(134, 92, 212, 106);
      g.strokeStyle = '#e0a958'; g.lineWidth = 1.5; g.strokeRect(137, 95, 206, 100);
      g.strokeStyle = '#ffd17a'; g.lineWidth = 0.8; g.strokeRect(141, 99, 198, 92);
      // Corner floral squares on rug
      g.fillStyle = '#e0a958';
      for (const [rx, ry] of [[144, 102], [330, 102], [144, 182], [330, 182]]) {
        g.fillRect(rx, ry, 6, 6);
        g.fillStyle = '#5c1f1c'; g.fillRect(rx + 2, ry + 2, 2, 2);
        g.fillStyle = '#e0a958';
      }
      // Center medallion
      g.fillStyle = '#5c1f1c';
      g.beginPath(); g.moveTo(240, 118); g.lineTo(272, 145); g.lineTo(240, 172); g.lineTo(208, 145); g.closePath(); g.fill();
      g.strokeStyle = '#e0a958'; g.stroke();
      g.strokeStyle = 'rgba(255, 209, 122, 0.45)';
      g.beginPath(); g.moveTo(240, 126); g.lineTo(262, 145); g.lineTo(240, 164); g.lineTo(218, 145); g.closePath(); g.stroke();
      // Fringes
      g.fillStyle = '#e6d3b3';
      for (let fy = 91; fy < 199; fy += 4) { g.fillRect(127, fy, 3, 1.5); g.fillRect(350, fy, 3, 1.5); }

      // Subtle corner cobwebs
      g.strokeStyle = 'rgba(235, 235, 245, 0.14)'; g.lineWidth = 0.7;
      for (const [cx, cy, sx, sy] of [[WALL + 1, WALL + 1, 1, 1], [W - WALL - 1, WALL + 1, -1, 1], [W - WALL - 1, H - WALL - 1, -1, -1]]) {
        for (const r of [8, 14, 20]) {
          g.beginPath();
          g.moveTo(cx, cy + sy * r);
          g.quadraticCurveTo(cx + sx * r * 0.45, cy + sy * r * 0.45, cx + sx * r, cy);
          g.stroke();
        }
      }
    } else if (w.id === 2) {
      // WORLD 2: 32-bit Soulslike Carved Obsidian Flagstones, Lava Veins & Wall Braziers
      g.fillStyle = '#120706'; g.fillRect(0, 0, W, H);
      // Gothic crenellated outer wall masonry
      g.fillStyle = '#24100d';
      for (let x = 0; x < W; x += 20) {
        g.fillRect(x + 1, 1, 18, WALL - 3);
        g.fillRect(x + 1, H - WALL + 2, 18, WALL - 3);
      }
      for (let y = WALL; y < H - WALL; y += 20) {
        g.fillRect(1, y + 1, WALL - 3, 18);
        g.fillRect(W - WALL + 2, y + 1, WALL - 3, 18);
      }
      // Hanging iron chains on top wall trim
      g.strokeStyle = '#5a4642'; g.lineWidth = 1.2;
      for (const cx of [64, 176, 304, 416]) {
        g.beginPath(); g.moveTo(cx, 3); g.lineTo(cx, WALL - 2); g.stroke();
        g.fillStyle = '#78625d'; g.fillRect(cx - 2, 6, 4, 3); g.fillRect(cx - 2, 11, 4, 3);
      }

      const tile = 20;
      for (let y = WALL; y < H - WALL; y += tile) {
        for (let x = WALL; x < W - WALL; x += tile) {
          const hash = ((x * 37 + y * 17) % 11) - 5;
          const r = 42 + hash * 1.5, gr = 23 + hash * 0.8, b = 22 + hash * 0.8;
          g.fillStyle = `rgb(${r},${gr},${b})`;
          g.fillRect(x, y, tile, tile);
          // 32-bit stone bevel
          g.fillStyle = 'rgba(255, 190, 150, 0.08)'; g.fillRect(x + 1, y + 1, tile - 2, 1); g.fillRect(x + 1, y + 1, 1, tile - 2);
          g.fillStyle = 'rgba(0, 0, 0, 0.35)'; g.fillRect(x, y + tile - 1, tile, 1); g.fillRect(x + tile - 1, y, 1, tile);
          // Occasional cracked stone lines
          if ((x * 13 + y * 7) % 19 === 0) {
            g.strokeStyle = 'rgba(10, 4, 3, 0.45)'; g.lineWidth = 0.8;
            g.beginPath(); g.moveTo(x + 3, y + 4); g.lineTo(x + 10, y + 11); g.lineTo(x + 16, y + 9); g.stroke();
          }
        }
      }
      // Scorched ash drifts
      g.fillStyle = 'rgba(18, 12, 12, 0.35)';
      for (const [ax, ay, ar] of [[72, 66, 18], [402, 74, 20], [76, 206, 22], [406, 202, 18]]) {
        g.beginPath(); g.ellipse(ax, ay, ar, ar * 0.65, 0.2, 0, Math.PI * 2); g.fill();
      }
      // Branching glowing magma fissures (subtle so bullets stay crystal clear)
      const drawCrack = (pts) => {
        g.strokeStyle = 'rgba(255, 84, 20, 0.45)'; g.lineWidth = 3;
        g.beginPath(); pts.forEach(([px, py], i) => (i === 0 ? g.moveTo(px, py) : g.lineTo(px, py))); g.stroke();
        g.strokeStyle = 'rgba(255, 210, 95, 0.65)'; g.lineWidth = 0.9; g.stroke();
      };
      drawCrack([[WALL + 12, H / 2], [148, H / 2 - 20], [240, H / 2 + 10], [340, H / 2 - 16], [W - WALL - 12, H / 2]]);
      drawCrack([[240, H / 2 + 10], [228, 188], [246, H - WALL - 10]]);
      drawCrack([[240, H / 2 + 10], [252, 74], [234, WALL + 10]]);

      // Carved central Soulslike Ash & Sun Medallion
      g.strokeStyle = 'rgba(255, 140, 50, 0.24)'; g.lineWidth = 1.4;
      g.beginPath(); g.arc(W / 2, H / 2, 34, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.arc(W / 2, H / 2, 26, 0, Math.PI * 2); g.stroke();
      for (let k = 0; k < 8; k++) {
        const a = (Math.PI * 2 * k) / 8;
        g.beginPath();
        g.moveTo(W / 2 + Math.cos(a) * 26, H / 2 + Math.sin(a) * 26);
        g.lineTo(W / 2 + Math.cos(a) * 38, H / 2 + Math.sin(a) * 38);
        g.stroke();
      }
      // 4 Corner Wall Braziers (embedded in non-walkable wall border)
      for (const [bx, by] of [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]]) {
        g.fillStyle = '#3a1b14'; g.fillRect(bx - 5, by - 5, 10, 10);
        g.fillStyle = '#ff7b29'; g.fillRect(bx - 3, by - 3, 6, 6);
        g.fillStyle = '#fff0a8'; g.fillRect(bx - 1.5, by - 1.5, 3, 3);
      }
    } else {
      // WORLD 3: 32-bit WoW Icecrown Beveled Frost Runestone, Magic Conduits & Crystal Trim
      g.fillStyle = '#07111e'; g.fillRect(0, 0, W, H);
      // Carved ice-fortress outer border blocks
      g.fillStyle = '#11253d';
      for (let x = 0; x < W; x += 24) {
        g.fillRect(x + 1, 1, 22, WALL - 3);
        g.fillRect(x + 1, H - WALL + 2, 22, WALL - 3);
      }
      for (let y = WALL; y < H - WALL; y += 22) {
        g.fillRect(1, y + 1, WALL - 3, 20);
        g.fillRect(W - WALL + 2, y + 1, WALL - 3, 20);
      }
      // Frozen banners along top wall
      for (const bx of [56, 152, 328, 424]) {
        g.fillStyle = '#2c1b4d'; g.fillRect(bx - 6, 3, 12, 13);
        g.fillStyle = '#52ffea'; g.fillRect(bx - 4, 5, 8, 2); g.fillRect(bx - 1, 7, 2, 6);
      }

      const tile = 20;
      for (let y = WALL; y < H - WALL; y += tile) {
        for (let x = WALL; x < W - WALL; x += tile) {
          const hash = ((x * 29 + y * 13) % 9) - 4;
          g.fillStyle = `rgb(${24 + hash},${46 + hash * 1.5},${72 + hash * 2})`;
          g.fillRect(x, y, tile, tile);
          g.fillStyle = 'rgba(130, 240, 255, 0.12)'; g.fillRect(x + 1, y + 1, tile - 2, 1); g.fillRect(x + 1, y + 1, 1, tile - 2);
          g.fillStyle = 'rgba(4, 10, 22, 0.4)'; g.fillRect(x, y + tile - 1, tile, 1); g.fillRect(x + tile - 1, y, 1, tile);
          if ((x + y) % 40 === 0) {
            g.fillStyle = 'rgba(180, 250, 255, 0.06)';
            g.beginPath(); g.moveTo(x + 2, y + tile - 2); g.lineTo(x + tile - 2, y + 2); g.lineTo(x + tile - 2, y + 6); g.lineTo(x + 6, y + tile - 2); g.fill();
          }
        }
      }
      // Arcane frost conduits connecting central circle to the room quadrants
      g.strokeStyle = 'rgba(82, 255, 234, 0.2)'; g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(WALL + 14, H / 2); g.lineTo(W / 2 - 54, H / 2);
      g.moveTo(W / 2 + 54, H / 2); g.lineTo(W - WALL - 14, H / 2);
      g.moveTo(W / 2, WALL + 14); g.lineTo(W / 2, H / 2 - 54);
      g.moveTo(W / 2, H / 2 + 54); g.lineTo(W / 2, H - WALL - 14);
      g.stroke();

      // Quadrant frost crystal inlays (flat floor mosaics)
      g.strokeStyle = 'rgba(160, 120, 255, 0.22)'; g.lineWidth = 1;
      for (const [qx, qy] of [[76, 62], [404, 62], [76, 208], [404, 208]]) {
        g.beginPath(); g.moveTo(qx, qy - 11); g.lineTo(qx + 11, qy); g.lineTo(qx, qy + 11); g.lineTo(qx - 11, qy); g.closePath(); g.stroke();
        g.fillStyle = 'rgba(82, 255, 234, 0.14)'; g.fill();
      }

      // Etched central runic summoning circle
      g.strokeStyle = 'rgba(82, 255, 234, 0.34)'; g.lineWidth = 1.5;
      g.beginPath(); g.arc(W / 2, H / 2, 54, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.arc(W / 2, H / 2, 44, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = 'rgba(180, 120, 255, 0.24)'; g.lineWidth = 1;
      g.beginPath(); g.arc(W / 2, H / 2, 24, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = 'rgba(82, 255, 234, 0.32)';
      for (let k = 0; k < 8; k++) {
        const a = (Math.PI * 2 * k) / 8;
        g.beginPath(); g.moveTo(W / 2 + Math.cos(a) * 44, H / 2 + Math.sin(a) * 44); g.lineTo(W / 2 + Math.cos(a) * 54, H / 2 + Math.sin(a) * 54); g.stroke();
      }
      // 4 Corner Void/Frost Obelisks in wall border
      for (const [bx, by] of [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]]) {
        g.fillStyle = '#183654'; g.fillRect(bx - 5, by - 5, 10, 10);
        g.fillStyle = '#52ffea'; g.fillRect(bx - 2.5, by - 2.5, 5, 5);
        g.fillStyle = '#ffffff'; g.fillRect(bx - 1, by - 1, 2, 2);
      }
    }

    // 32-bit Beveled 3D Walls & Inner Wall Shadow
    g.strokeStyle = w.id === 1 ? '#8a5d40' : w.id === 2 ? '#b84220' : '#58c4e6';
    g.lineWidth = 2;
    g.strokeRect(WALL, WALL, W - WALL * 2, H - WALL * 2);
    g.fillStyle = 'rgba(0,0,0,0.38)';
    g.fillRect(WALL + 1, WALL + 1, W - WALL * 2 - 2, 5);
    g.fillRect(WALL + 1, WALL + 1, 4, H - WALL * 2 - 2);

    // Spawn grates
    for (const sp of SPAWN_POINTS) {
      g.fillStyle = '#070508'; g.fillRect(Math.round(sp.x - 6), Math.round(sp.y - 6), 12, 12);
      g.strokeStyle = '#4a3a35'; g.lineWidth = 1; g.strokeRect(Math.round(sp.x - 6), Math.round(sp.y - 6), 12, 12);
    }

    // Detailed 32-bit Obstacles
    for (const ob of w.obstacles) {
      g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(ob.x + 3, ob.y + 4, ob.w, ob.h);
      if (ob.type === 'desk') {
        const dg = g.createLinearGradient(ob.x, ob.y, ob.x, ob.y + ob.h);
        dg.addColorStop(0, '#734a2e'); dg.addColorStop(1, '#472c1a');
        g.fillStyle = dg; g.fillRect(ob.x, ob.y, ob.w, ob.h);
        g.strokeStyle = '#1a0f08'; g.lineWidth = 1; g.strokeRect(ob.x, ob.y, ob.w, ob.h);
        // Dual Monitors with glowing screens
        g.fillStyle = '#141720'; g.fillRect(ob.x + 16, ob.y + 3, 42, 8); g.fillRect(ob.x + 70, ob.y + 3, 42, 8);
        g.fillStyle = '#52c4ff'; g.fillRect(ob.x + 18, ob.y + 8, 38, 2.5);
        g.fillStyle = '#c084fc'; g.fillRect(ob.x + 72, ob.y + 8, 38, 2.5);
        // RGB Keyboard & Mousepad
        g.fillStyle = '#1c202b'; g.fillRect(ob.x + 40, ob.y + 15, 38, 8);
        const rgb = g.createLinearGradient(ob.x + 42, 0, ob.x + 76, 0);
        rgb.addColorStop(0, '#ff3859'); rgb.addColorStop(0.5, '#ffd147'); rgb.addColorStop(1, '#52ffea');
        g.fillStyle = rgb; g.fillRect(ob.x + 42, ob.y + 17, 34, 2);
      } else if (ob.type === 'bed') {
        g.fillStyle = '#4a2e1d'; g.fillRect(ob.x, ob.y, ob.w, ob.h);
        g.fillStyle = '#dfd3c3'; g.fillRect(ob.x + 3, ob.y + 3, ob.w - 6, ob.h - 6);
        const bg = g.createLinearGradient(ob.x, ob.y + 16, ob.x, ob.y + ob.h);
        bg.addColorStop(0, '#4a6785'); bg.addColorStop(1, '#2c4159');
        g.fillStyle = bg; g.fillRect(ob.x + 3, ob.y + 16, ob.w - 6, ob.h - 19);
        g.fillStyle = '#f8f3ec'; g.fillRect(ob.x + 6, ob.y + 5, 24, 9); g.fillRect(ob.x + 36, ob.y + 5, 24, 9);
        g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(ob.x + 6, ob.y + 12, 24, 2); g.fillRect(ob.x + 36, ob.y + 12, 24, 2);
      } else if (ob.type === 'cinderPillar') {
        g.fillStyle = '#260d0b'; g.fillRect(ob.x, ob.y, ob.w, ob.h);
        g.fillStyle = '#521e17'; g.fillRect(ob.x + 2, ob.y + 2, ob.w - 4, ob.h - 4);
        g.strokeStyle = '#8c3323'; g.strokeRect(ob.x + 3, ob.y + 3, ob.w - 6, ob.h - 6);
        g.fillStyle = '#ff6b35'; g.fillRect(ob.x + 8, ob.y + 8, ob.w - 16, ob.h - 16);
        g.fillStyle = '#ffe066'; g.fillRect(ob.x + 10, ob.y + 10, ob.w - 20, ob.h - 20);
      } else {
        const ig = g.createLinearGradient(ob.x, ob.y, ob.x + ob.w, ob.y + ob.h);
        ig.addColorStop(0, '#4da6d6'); ig.addColorStop(1, '#183757');
        g.fillStyle = ig; g.fillRect(ob.x, ob.y, ob.w, ob.h);
        g.strokeStyle = '#9eeeff'; g.lineWidth = 1; g.strokeRect(ob.x + 1, ob.y + 1, ob.w - 2, ob.h - 2);
        g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(ob.x + 4, ob.y + 4, ob.w - 8, 3);
      }
    }

    // Spectrum Easter Egg in all worlds
    g.font = 'bold 7px "Courier New", monospace';
    g.textAlign = 'center';
    g.fillStyle = 'rgba(255, 255, 255, 0.24)';
    g.fillText('Spectrum', 240, 145);
    g.fillText('Spectrum', 60, 232);
    g.fillText('Spectrum', 420, 48);

    return c;
  }

  function drawRotatedSprite(spr, x, y, angle, scale = 1, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(angle);
    const div = window.Sprites.is32Bit ? 2 : 1;
    const dw = (spr.width / div) * scale, dh = (spr.height / div) * scale;
    ctx.drawImage(spr, -dw / 2, -dh / 2, dw, dh);
    ctx.restore();
  }

  function drawWorldBackground() {
    const w = currentWorld();
    if (!bgCache[w.id]) bgCache[w.id] = buildWorldBgCanvas(w);
    ctx.drawImage(bgCache[w.id], 0, 0, W, H);

    // Dynamic world glow pulses (desk RGB / fire braziers / runic circle)
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    if (w.id === 1) {
      const rgbPulse = 0.12 + Math.sin(state.time * 2.5) * 0.04;
      drawGlow(240, 38, 42, `rgba(82, 196, 255, ${rgbPulse})`);
    } else if (w.id === 2) {
      const flick = 0.22 + Math.sin(state.time * 8) * 0.06;
      for (const ob of w.obstacles) {
        drawGlow(ob.x + ob.w / 2, ob.y + ob.h / 2, 34, `rgba(255, 130, 30, ${flick})`);
      }
      for (const [bx, by] of [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]]) {
        drawGlow(bx, by, 26, `rgba(255, 110, 25, ${flick * 0.85})`);
      }
    } else if (w.id === 3) {
      const pulse = 0.16 + Math.sin(state.time * 3.5) * 0.06;
      drawGlow(W / 2, H / 2, 62, `rgba(82, 255, 234, ${pulse})`);
      for (const [bx, by] of [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]]) {
        drawGlow(bx, by, 24, `rgba(110, 230, 255, ${pulse * 0.9})`);
      }
    }
    ctx.restore();

    for (const d of state.decals) {
      ctx.fillStyle = d.color;
      ctx.beginPath(); ctx.ellipse(d.x, d.y, d.r, d.r * 0.72, 0, 0, Math.PI * 2); ctx.fill();
    }
    const cDiv = window.Sprites.is32Bit ? 2 : 1;
    for (const c of clutter) {
      const spr = window.Sprites.clutter[c.type];
      if (spr) ctx.drawImage(spr, Math.round(c.x), Math.round(c.y), spr.width / cDiv, spr.height / cDiv);
    }
  }

  const coverStars = Array.from({ length: 48 }, () => ({
    x: Math.floor(rand(4, W - 4)), y: Math.floor(rand(4, 130)), phase: rand(0, Math.PI * 2), big: Math.random() < 0.25,
  }));

  function drawTitleCover() {
    ctx.setTransform(HD, 0, 0, HD, 0, 0);
    // 32-bit Twilight & Ember Sky
    const sky = ctx.createLinearGradient(0, 0, 0, 178);
    sky.addColorStop(0, '#070617');
    sky.addColorStop(0.38, '#1b1242');
    sky.addColorStop(0.72, '#4d1d54');
    sky.addColorStop(1, '#9c3648');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 178);

    // Subtle Nebula Glow Bands
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    drawGlow(110, 52, 85, 'rgba(92, 60, 190, 0.16)');
    drawGlow(396, 44, 72, 'rgba(255, 214, 130, 0.34)');
    ctx.restore();

    // Twinkling stars
    for (const s of coverStars) {
      ctx.fillStyle = Math.sin(state.time * 3 + s.phase) > -0.2 ? '#fff5c0' : '#7a75b8';
      ctx.fillRect(s.x, s.y, s.big ? 1.8 : 1, s.big ? 1.8 : 1);
    }

    // Harvest Moon (upper-right, clear of center logo)
    ctx.fillStyle = '#ffe89e'; ctx.beginPath(); ctx.arc(414, 42, 20, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e0be6e';
    ctx.beginPath(); ctx.arc(408, 37, 3.8, 0, Math.PI * 2); ctx.arc(421, 48, 4.6, 0, Math.PI * 2); ctx.arc(418, 33, 2.2, 0, Math.PI * 2); ctx.fill();

    // Far mountain & citadel silhouette layer
    ctx.fillStyle = '#1b1133';
    ctx.beginPath();
    ctx.moveTo(0, 178); ctx.lineTo(0, 136); ctx.lineTo(48, 108); ctx.lineTo(96, 134);
    ctx.lineTo(148, 118); ctx.lineTo(240, 126); ctx.lineTo(334, 112); ctx.lineTo(392, 130);
    ctx.lineTo(444, 98); ctx.lineTo(W, 128); ctx.lineTo(W, 178);
    ctx.closePath(); ctx.fill();

    // Mid-ground dark gothic towers (flanking left & right so center stays open)
    ctx.fillStyle = '#110a20';
    ctx.fillRect(0, 144, W, 36);
    ctx.fillRect(14, 92, 74, 58);
    ctx.beginPath(); ctx.moveTo(8, 92); ctx.lineTo(51, 68); ctx.lineTo(94, 92); ctx.closePath(); ctx.fill();
    ctx.fillRect(390, 96, 76, 54);
    ctx.beginPath(); ctx.moveTo(384, 96); ctx.lineTo(428, 70); ctx.lineTo(472, 96); ctx.closePath(); ctx.fill();

    // Lit gothic windows on flanking towers
    ctx.fillStyle = '#ffd147';
    for (const [wx, wy] of [[26, 106], [58, 106], [26, 126], [58, 126], [404, 108], [438, 108], [404, 128], [438, 128]]) {
      ctx.fillRect(wx, wy, 9, 11);
      ctx.fillStyle = '#fff5c0'; ctx.fillRect(wx + 2, wy + 2, 5, 3);
      ctx.fillStyle = '#ffd147';
    }

    // Neon SPECTRUM sign cleanly mounted on the LEFT tower (zero overlap with center title)
    ctx.fillStyle = '#0a0718'; ctx.fillRect(18, 82, 66, 13);
    ctx.strokeStyle = '#52ffea'; ctx.lineWidth = 1; ctx.strokeRect(18, 82, 66, 13);
    ctx.font = 'bold 8px "Courier New", monospace'; ctx.textAlign = 'center';
    ctx.fillStyle = Math.floor(state.time * 4) % 2 === 0 ? '#52ffea' : '#ffd147';
    ctx.fillText('SPECTRUM', 51, 91);

    // Perspective 32-bit stone terrace floor
    const floor = ctx.createLinearGradient(0, 174, 0, H);
    floor.addColorStop(0, '#362147'); floor.addColorStop(0.45, '#1d122d'); floor.addColorStop(1, '#0c0816');
    ctx.fillStyle = floor; ctx.fillRect(0, 174, W, H - 174);
    ctx.strokeStyle = 'rgba(255, 160, 110, 0.14)'; ctx.lineWidth = 1;
    for (let fy = 182; fy < H; fy += 16) {
      ctx.beginPath(); ctx.moveTo(0, fy); ctx.lineTo(W, fy); ctx.stroke();
    }
    for (let fx = -60; fx <= W + 60; fx += 48) {
      ctx.beginPath(); ctx.moveTo(W / 2 + (fx - W / 2) * 0.45, 174); ctx.lineTo(fx, H); ctx.stroke();
    }

    // Flanking animated 32-bit bosses & hero showcase on the sides (leaving center clean for UI)
    const bossBob = Math.sin(state.time * 2.4) * 4;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    drawGlow(58, 176 + bossBob, 38, 'rgba(255, 80, 50, 0.28)');
    drawGlow(424, 176 - bossBob, 38, 'rgba(82, 220, 255, 0.28)');
    ctx.restore();
    drawRotatedSprite(window.Sprites.boss4.enraged, 56, 176 + bossBob, 0.22, 2.0, 0.95);
    drawRotatedSprite(window.Sprites.boss5.enraged, 424, 176 - bossBob, Math.PI - 0.22, 2.0, 0.95);

    // Player's active 3/4 Hero standing on the lower-left foreground terrace!
    if (window.Sprites && window.Sprites.buildCustomHero) {
      try {
        const heroBuilt = window.Sprites.buildCustomHero(getActiveOutfit(save.selectedSkin));
        const hFrame = heroBuilt && heroBuilt.frames ? heroBuilt.frames[[0, 1, 0, 2][Math.floor(state.time * 4) % 4]] : null;
        if (hFrame) {
          ctx.fillStyle = 'rgba(0,0,0,0.45)';
          ctx.beginPath(); ctx.ellipse(98, 242, 12, 4.5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.drawImage(hFrame, 98 - 17, 242 - 42, 34, 44);
          const wSpr = window.Sprites.weapons && window.Sprites.weapons[save.selectedWeapon || 'rifle'];
          if (wSpr) {
            ctx.save();
            ctx.translate(106, 224);
            ctx.rotate(Math.sin(state.time * 2.2) * 0.08 - 0.12);
            ctx.drawImage(wSpr, -3, -6, 24, 12);
            ctx.restore();
          }
        }
      } catch (err) {
        diag.log('ERR', `Cover hero draw: ${err && err.message ? err.message : err}`, 'coverHero', 4000);
      }
    }

    // Rising atmospheric embers on cover
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 18; i++) {
      const ex = (i * 29 + Math.sin(state.time * 1.2 + i) * 14 + W) % W;
      const ey = H - ((state.time * (14 + (i % 4) * 5) + i * 23) % (H - 30));
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 180, 70, 0.55)' : 'rgba(82, 255, 234, 0.4)';
      ctx.fillRect(ex, ey, 1.5, 1.5);
    }
    ctx.restore();
  }

  function render() {
    ctx.setTransform(HD, 0, 0, HD, 0, 0);
    if (state.mode === 'menu' || state.mode === 'skin' || state.mode === 'map' || state.mode === 'talents' || state.mode === 'wardrobe') {
      drawTitleCover();
      if (state.mode === 'wardrobe') renderWardrobePreview();
      return;
    }

    ctx.save();
    if (state.shake > 0.2) ctx.translate(rand(-state.shake, state.shake), rand(-state.shake, state.shake));
    drawWorldBackground();

    // Charcos 16-bit SNES con borde oscuro, burbujas animadas y color según el mundo
    const wId = currentWorld().id;
    for (const h of state.hazards) {
      const hx = Math.round(h.x), hy = Math.round(h.y), hr = Math.round(h.radius);
      if (h.armDelay > 0) {
        ctx.save();
        ctx.strokeStyle = Math.floor(state.time * 18) % 2 === 0 ? '#ffd147' : (wId === 2 ? '#ff6b35' : wId === 3 ? '#52ffea' : '#79a83b');
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.arc(hx, hy, hr, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = wId === 2 ? 'rgba(255, 110, 30, 0.2)' : wId === 3 ? 'rgba(130, 80, 230, 0.2)' : 'rgba(145, 220, 40, 0.2)';
        ctx.fill();
        ctx.restore();
        continue;
      }
      const alpha = Math.min(0.82, (h.life / h.maxLife) * 1.45);
      // Borde oscuro pixelado
      ctx.fillStyle = `rgba(12, 10, 18, ${alpha * 0.85})`;
      ctx.beginPath(); ctx.arc(hx, hy, hr + 1.5, 0, Math.PI * 2); ctx.fill();
      // Relleno principal por temática
      ctx.fillStyle = wId === 2 ? `rgba(220, 68, 20, ${alpha})` : wId === 3 ? `rgba(72, 32, 128, ${alpha})` : `rgba(130, 205, 36, ${alpha})`;
      ctx.beginPath(); ctx.arc(hx, hy, hr, 0, Math.PI * 2); ctx.fill();
      // Núcleo brillante interior
      ctx.fillStyle = wId === 2 ? `rgba(255, 165, 40, ${alpha * 0.85})` : wId === 3 ? `rgba(82, 255, 234, ${alpha * 0.45})` : `rgba(200, 255, 75, ${alpha * 0.7})`;
      ctx.beginPath(); ctx.arc(hx, hy, Math.max(3, hr * 0.62), 0, Math.PI * 2); ctx.fill();
      // Burbujas animadas 16-bit
      const bOff = Math.sin(state.time * 6 + hx) * 2.5;
      ctx.fillStyle = wId === 2 ? `rgba(255, 240, 150, ${alpha})` : wId === 3 ? `rgba(210, 255, 255, ${alpha})` : `rgba(235, 255, 130, ${alpha})`;
      ctx.fillRect(Math.round(hx - 4), Math.round(hy - 3 + bOff * 0.5), 3, 2);
      ctx.fillRect(Math.round(hx + 3), Math.round(hy + 2 - bOff * 0.5), 2, 2);
    }

    // Morteros telegrafiados estilo clásico SNES
    for (const m of state.mortars) {
      const pct = 1 - m.timer / m.maxTimer;
      ctx.save();
      ctx.strokeStyle = Math.floor(state.time * 22) % 2 === 0 ? '#ff3859' : m.color;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(Math.round(m.x), Math.round(m.y), Math.round(m.radius), 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = `rgba(255, 56, 89, ${0.15 + pct * 0.45})`;
      ctx.beginPath(); ctx.arc(Math.round(m.x), Math.round(m.y), Math.round(m.radius * pct), 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Dash Mines
    for (const m of state.mines) {
      ctx.fillStyle = '#52ffea';
      ctx.fillRect(Math.round(m.x - 4), Math.round(m.y - 4), 8, 8);
      ctx.strokeStyle = 'rgba(82, 255, 234, 0.35)';
      ctx.beginPath(); ctx.arc(Math.round(m.x), Math.round(m.y), m.radius, 0, Math.PI * 2); ctx.stroke();
    }

    // WoW Raid Mechanic Zone
    if (state.raidZone) {
      const rz = state.raidZone;
      ctx.save();
      ctx.fillStyle = 'rgba(82, 255, 234, 0.16)';
      ctx.beginPath(); ctx.arc(Math.round(rz.x), Math.round(rz.y), rz.radius + Math.sin(state.time * 9) * 2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = rz.color; ctx.lineWidth = 2; ctx.setLineDash([5, 3]);
      ctx.beginPath(); ctx.arc(Math.round(rz.x), Math.round(rz.y), rz.radius, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = 'bold 6px "Courier New", monospace'; ctx.textAlign = 'center';
      ctx.fillStyle = rz.color;
      ctx.fillText(`${rz.label} (${rz.timer.toFixed(1)}s)`, Math.round(rz.x), Math.round(rz.y - rz.radius - 5));
      ctx.restore();
    }

    // Lasers
    for (const ls of state.lasers) {
      const ex = ls.x + Math.cos(ls.angle) * 520, ey = ls.y + Math.sin(ls.angle) * 520;
      ctx.save();
      if (!ls.fired) {
        ctx.strokeStyle = Math.floor(state.time * 18) % 2 === 0 ? 'rgba(255, 60, 120, 0.7)' : 'rgba(82, 255, 234, 0.6)';
        ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(ls.x, ls.y); ctx.lineTo(ex, ey); ctx.stroke();
      } else {
        ctx.strokeStyle = '#52ffea'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(ls.x, ls.y); ctx.lineTo(ex, ey); ctx.stroke();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(ls.x, ls.y); ctx.lineTo(ex, ey); ctx.stroke();
      }
      ctx.restore();
    }

    // Corazones 16-bit SNES (restaurados)
    for (const pk of state.pickups) {
      if (pk.life < 3 && Math.floor(state.time * 14) % 2 === 0) continue;
      const hx = Math.round(pk.x);
      const hy = Math.round(pk.y + Math.sin(pk.bobPhase) * 1.5);
      // Contorno oscuro
      ctx.fillStyle = '#14080e';
      ctx.fillRect(hx - 4, hy - 3, 9, 5);
      ctx.fillRect(hx - 3, hy - 4, 3, 2);
      ctx.fillRect(hx + 1, hy - 4, 3, 2);
      ctx.fillRect(hx - 3, hy + 2, 7, 2);
      ctx.fillRect(hx - 1, hy + 4, 3, 1);
      // Relleno rojo brillante
      ctx.fillStyle = '#ff3859';
      ctx.fillRect(hx - 3, hy - 3, 2, 2);
      ctx.fillRect(hx + 1, hy - 3, 2, 2);
      ctx.fillRect(hx - 3, hy - 2, 7, 3);
      ctx.fillRect(hx - 2, hy + 1, 5, 2);
      ctx.fillRect(hx - 1, hy + 3, 3, 1);
      // Brillo pixelado
      ctx.fillStyle = '#ffd6e0';
      ctx.fillRect(hx - 2, hy - 2, 1, 1);
    }

    // Shockwaves & Afterimages
    for (const sw of state.shockwaves) {
      ctx.strokeStyle = sw.color; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(Math.round(sw.x), Math.round(sw.y), Math.round(sw.radius), 0, Math.PI * 2); ctx.stroke();
    }
    for (const ai of state.afterimages) {
      const frames = (window.Sprites.skins[ai.skin] || window.Sprites.skins.kiuto).frames;
      drawRotatedSprite(frames[0], ai.x, ai.y, ai.angle, 1.1, (ai.life / ai.maxLife) * 0.45);
    }

    // Boss clones
    for (const c of state.bossClones) {
      drawRotatedSprite(window.Sprites.boss3.desp, c.x, c.y, c.angle, 1.1, Math.max(0.25, (c.life / c.maxLife) * 0.6));
    }

    if (state.bossTestMode && state.colossus) {
      drawColossus();
    }

    // Enemies & Bosses
    const bossSpriteMap = {
      w1_sub1: window.Sprites.boss1, w1_sub2: window.Sprites.boss2, w1_sub3a: window.Sprites.boss1, w1_sub3b: window.Sprites.boss3, w1_final: window.Sprites.boss3,
      w2_sub1: window.Sprites.boss4, w2_sub2: window.Sprites.boss4, w2_sub3: window.Sprites.boss7, w2_final: window.Sprites.boss4,
      w3_sub1: window.Sprites.boss5, w3_sub2: window.Sprites.boss6, w3_sub3: window.Sprites.boss8, w3_final: window.Sprites.boss5,
    };
    for (const e of state.enemies) {
      if (e.aiState === 'telegraphCharge' || e.aiState === 'telegraph') {
        ctx.save(); ctx.strokeStyle = '#ff3859'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.lineTo(e.x + e.dirX * 150, e.y + e.dirY * 150); ctx.stroke(); ctx.restore();
      }
      if (e.type === 'w1_bomber' && e.aiState === 'fuse') {
        ctx.strokeStyle = '#ff9f1c'; ctx.beginPath(); ctx.arc(Math.round(e.x), Math.round(e.y), 16, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(0,0,0,0.38)';
      ctx.beginPath(); ctx.ellipse(e.x, e.y + e.radius * 0.72, e.radius * 1.05, e.radius * 0.42, 0, 0, Math.PI * 2); ctx.fill();

      if (e.aiState === 'blinkOut' && e.teleportTarget) {
        const tx = e.teleportTarget.x, ty = e.teleportTarget.y;
        const pct = clamp(e.aiTimer / (e.blinkDuration || 0.78), 0, 1);
        ctx.save();
        ctx.strokeStyle = 'rgba(82, 255, 234, 0.85)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.arc(tx, ty, 20, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = 'rgba(217, 70, 239, 0.9)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(tx, ty, 6 + pct * 22, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = `rgba(82, 255, 234, ${0.14 + (1 - pct) * 0.2})`;
        ctx.beginPath(); ctx.arc(tx, ty, 20, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      if (e.isBoss && e.type === 'colossus_core') {
        // Rendered by drawColossus()
      } else if (e.type === 'colossus_limb') {
        // Rendered by drawColossus()
      } else if (e.isBoss) {
        const set = bossSpriteMap[e.type] || window.Sprites.boss1;
        const mainSpr = set.enraged || set.desp || set.normal;
        const spr = e.hitFlash > 0 ? set.flash : (e.aiState === 'spinRoll' && set.curled ? set.curled : (e.barsLeft === 1 ? mainSpr : set.normal));
        const rot = e.aiState === 'spinRoll' ? e.spinAngle : e.angle;
        let alpha = (e.phaseShiftTimer > 0 || e.stunned) && Math.floor(state.time * 18) % 2 === 0 ? 0.55 : 1;
        if (e.aiState === 'blinkOut') alpha = 0.22 + 0.55 * clamp(e.aiTimer / (e.blinkDuration || 0.78), 0, 1);
        else if (e.aiState === 'phaseIn') alpha = 0.35 + 0.65 * (1 - clamp(e.aiTimer / 0.45, 0, 1));
        drawRotatedSprite(spr, e.x, e.y, rot, 1.15, alpha);
        if (e.shieldActive) {
          ctx.strokeStyle = '#52ffea'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(Math.round(e.x), Math.round(e.y), e.radius + 9, 0, Math.PI * 2); ctx.stroke();
        }
      } else if (e.type === 'egg') {
        drawRotatedSprite(e.hitFlash > 0 ? window.Sprites.eggSac.flash : window.Sprites.eggSac.normal, e.x, e.y, 0, 1 + Math.sin(state.time * 10) * 0.08, 1);
      } else if (e.type === 'ember_corpse') {
        drawRotatedSprite(e.hitFlash > 0 ? window.Sprites.emberPile.flash : window.Sprites.emberPile.normal, e.x, e.y, 0, 1, 1);
      } else {
        const set = window.Sprites[e.spriteKey] || window.Sprites.runner;
        const frame = e.hitFlash > 0 ? set[2] : set[Math.floor(e.animTimer) % 2];
        const sprScale = e.fromEgg ? 0.85 : (e.radius >= 9 ? 1.25 : e.radius < 5.5 ? 0.8 : 1.0);
        drawRotatedSprite(frame, e.x, e.y, e.angle, sprScale, 1);
      }

      if (!e.isBoss && e.hp < e.maxHp) {
        const bw = Math.round(e.radius * 2.2);
        ctx.fillStyle = '#090a14'; ctx.fillRect(Math.round(e.x - bw / 2), Math.round(e.y - e.radius - 5), bw, 3);
        ctx.fillStyle = '#ff3859'; ctx.fillRect(Math.round(e.x - bw / 2), Math.round(e.y - e.radius - 5), Math.round(bw * Math.max(0, e.hp / e.maxHp)), 3);
      }
      if ((isTouchMobile || cheat.autoAim) && state.mobileTarget === e) {
        const rr = Math.round(e.radius + 4);
        ctx.strokeStyle = '#ffd147'; ctx.lineWidth = 1.5;
        ctx.strokeRect(Math.round(e.x) - rr, Math.round(e.y) - rr, rr * 2, rr * 2);
      }
    }

    // Player
    const p = state.player;
    if (p) {
      const pFrames = (window.Sprites.skins[p.skin] || window.Sprites.skins.kiuto).frames;
      if (p.chemAura > 0) {
        const auraR = 25 + p.chemAura * 4;
        ctx.save(); ctx.translate(Math.round(p.x), Math.round(p.y));
        ctx.fillStyle = 'rgba(114, 239, 221, 0.1)'; ctx.beginPath(); ctx.arc(0, 0, auraR, 0, Math.PI * 2); ctx.fill();
        ctx.rotate(state.time * 2.4);
        ctx.strokeStyle = p.auraBlockCd <= 0 ? '#72efdd' : '#58a86b'; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.arc(0, 0, auraR, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
      if (p.hasAegis && p.aegisReady) {
        ctx.strokeStyle = 'rgba(82, 255, 234, 0.65)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(Math.round(p.x), Math.round(p.y), 12, 0, Math.PI * 2); ctx.stroke();
      }
      if (p.drones > 0) {
        const dx0 = Math.round(p.x + Math.cos(p.droneAngle) * 20), dy0 = Math.round(p.y + Math.sin(p.droneAngle) * 20);
        ctx.fillStyle = '#090a14'; ctx.fillRect(dx0 - 4, dy0 - 4, 8, 8);
        ctx.fillStyle = '#4895ef'; ctx.fillRect(dx0 - 3, dy0 - 3, 6, 6);
        ctx.fillStyle = '#52ffea'; ctx.fillRect(dx0 - 1, dy0 - 1, 2, 2);
      }
      if (p.orbitals > 0) {
        for (let k = 0; k < p.orbitals; k++) {
          const a = p.orbitalAngle + (Math.PI * 2 * k) / p.orbitals;
          ctx.drawImage(window.Sprites.clutter.can, Math.round(p.x + Math.cos(a) * 26) - 3, Math.round(p.y + Math.sin(a) * 26) - 3);
        }
      }
      if (p.markedTimer > 0) {
        ctx.strokeStyle = '#ff9f1c'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(Math.round(p.x), Math.round(p.y), 16 + Math.sin(state.time * 12) * 2, 0, Math.PI * 2); ctx.stroke();
        ctx.font = 'bold 6px "Courier New", monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffd147';
        ctx.fillText(`¡MARCA ${p.markedTimer.toFixed(1)}s!`, Math.round(p.x), Math.round(p.y - 19));
      }
      if (p.roomShield > 0) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(p.x, p.y + 1, 11.5 + Math.sin(state.time * 7) * 0.7, 0, Math.PI * 2); ctx.stroke();
      }

      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      ctx.beginPath(); ctx.ellipse(p.x, p.y + 7.5, 7.5, 3.2, 0, 0, Math.PI * 2); ctx.fill();
      const alpha = p.invulnTimer > 0 && p.dashActiveTimer <= 0 && Math.floor(state.time * 24) % 2 === 0 ? 0.45 : 1;
      const customHero = window.Sprites.buildCustomHero ? window.Sprites.buildCustomHero(getActiveOutfit(p.skin)) : { frames: pFrames };
      const facingLeft = Math.cos(p.angle) < 0;
      const walkCycle = [1, 0, 2, 0];
      const heroFrame = p.isMoving ? customHero.frames[walkCycle[Math.floor(p.walkPhase) % 4]] : customHero.frames[0];
      const hW = 19, hH = 24.5;
      const recoilX = Math.cos(p.angle) * p.recoil * 0.65;
      const recoilY = Math.sin(p.angle) * p.recoil * 0.65;

      // 3/4 Perspective Hero (upright, flips left/right toward aim, never spins 360°)
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x - recoilX, p.y - recoilY);
      if (p.dashActiveTimer > 0) ctx.rotate(facingLeft ? -0.18 : 0.18);
      if (facingLeft) ctx.scale(-1, 1);
      ctx.drawImage(heroFrame, -hW / 2, -hH + 8.5, hW, hH);
      ctx.restore();

      // Separate 32-bit Weapon rotating 360° toward aim (flips cleanly when aiming left)
      const wSpr = window.Sprites.weapons && window.Sprites.weapons[p.weaponId || 'rifle'];
      if (wSpr) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x + (facingLeft ? -3 : 3) - recoilX * 1.4, p.y - 1 - recoilY * 1.4);
        ctx.rotate(p.angle);
        if (facingLeft) ctx.scale(1, -1);
        ctx.drawImage(wSpr, -3, -4.5, 16, 8);
        ctx.restore();
      }
      if (p.muzzleFlash > 0) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        drawGlow(p.x + Math.cos(p.angle) * 14, p.y - 1 + Math.sin(p.angle) * 14, 14, 'rgba(255, 245, 160, 0.75)');
        ctx.restore();
      }

      // Mini HP & Dash bars under player
      const bx = Math.round(p.x - 10), by = Math.round(p.y + 10);
      const hpR = Math.max(0, p.hp / p.maxHp);
      ctx.fillStyle = '#090a14'; ctx.fillRect(bx - 1, by - 1, 22, 4);
      ctx.fillStyle = hpR > 0.35 ? '#4ade80' : '#ff3859'; ctx.fillRect(bx, by, Math.round(20 * hpR), 2);
      const dR = p.dashTimer <= 0 ? 1 : (1 - p.dashTimer / p.dashCooldown);
      ctx.fillStyle = '#090a14'; ctx.fillRect(bx - 1, by + 3, 22, 3);
      ctx.fillStyle = dR >= 1 ? '#72efdd' : '#3a86ff'; ctx.fillRect(bx, by + 4, Math.round(20 * dR), 1);
    }

    // Lightning, Bullets, Particles, Text
    for (const arc of state.lightningArcs) {
      ctx.strokeStyle = '#72efdd'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(Math.round(arc.x1), Math.round(arc.y1));
      ctx.lineTo(Math.round((arc.x1 + arc.x2) / 2 + rand(-5, 5)), Math.round((arc.y1 + arc.y2) / 2 + rand(-5, 5)));
      ctx.lineTo(Math.round(arc.x2), Math.round(arc.y2)); ctx.stroke();
    }
    // 32-bit Glowing Bullets with Motion Trails
    for (const b of state.bullets) {
      const col = b.color || '#ff9f1c';
      ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, b.radius * 0.9); ctx.globalAlpha = 0.45;
      ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - b.vx * 0.028, b.y - b.vy * 0.028); ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(b.x, b.y, Math.max(1, b.radius * 0.5), 0, Math.PI * 2); ctx.fill();
    }
    for (const eb of state.enemyBullets) {
      ctx.fillStyle = '#120814'; ctx.beginPath(); ctx.arc(eb.x, eb.y, eb.radius + 1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = eb.color; ctx.beginPath(); ctx.arc(eb.x, eb.y, eb.radius, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(eb.x - 0.6, eb.y - 0.6, Math.max(1, eb.radius * 0.4), 0, Math.PI * 2); ctx.fill();
    }
    // 32-bit Atmospheric Motes (dust / rising embers / drifting frost)
    const mCol = wId === 2 ? 'rgba(255, 160, 50, 0.55)' : wId === 3 ? 'rgba(180, 245, 255, 0.5)' : 'rgba(255, 240, 200, 0.22)';
    ctx.fillStyle = mCol;
    for (const mt of ambientMotes) {
      const mx = ((mt.x + state.time * mt.vx) % (W - WALL * 2) + (W - WALL * 2)) % (W - WALL * 2) + WALL;
      const my = ((mt.y + state.time * (wId === 3 ? -mt.vy * 0.8 : mt.vy)) % (H - WALL * 2) + (H - WALL * 2)) % (H - WALL * 2) + WALL;
      ctx.fillRect(mx, my, mt.size, mt.size);
    }
    // Subtle 32-bit cinematic edge vignette
    const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.36, W / 2, H / 2, W * 0.65);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(4,4,12,0.34)');
    ctx.fillStyle = vig; ctx.fillRect(0, 0, W, H);
    for (const pt of state.particles) { ctx.fillStyle = pt.color; ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size); }
    for (const ft of state.floatingTexts) {
      ctx.font = ft.big ? 'bold 9px "Courier New", monospace' : 'bold 7px "Courier New", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#000'; ctx.fillText(ft.text, Math.round(ft.x + 1), Math.round(ft.y + 1));
      ctx.fillStyle = ft.color; ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y));
    }

    // Adjustable SNES High-Contrast Reticle
    if (!isTouchMobile && state.mode === 'playing') {
      const cx = Math.round(mouse.x), cy = Math.round(mouse.y);
      const spread = mouse.down ? 2 : 2.5, len = 2.5;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(cursorScale, cursorScale);
      ctx.fillStyle = '#090a14';
      ctx.fillRect(-spread - len - 0.6, -1.2, len + 1.2, 2.4);
      ctx.fillRect(spread - 0.6, -1.2, len + 1.2, 2.4);
      ctx.fillRect(-1.2, -spread - len - 0.6, 2.4, len + 1.2);
      ctx.fillRect(-1.2, spread - 0.6, 2.4, len + 1.2);
      ctx.fillRect(-1.2, -1.2, 2.4, 2.4);
      ctx.fillStyle = mouse.down ? '#ffffff' : '#ffd147';
      ctx.fillRect(-spread - len, -0.6, len, 1.2);
      ctx.fillRect(spread, -0.6, len, 1.2);
      ctx.fillRect(-0.6, -spread - len, 1.2, len);
      ctx.fillRect(-0.6, spread, 1.2, len);
      ctx.fillStyle = '#ff3859'; ctx.fillRect(-0.6, -0.6, 1.2, 1.2);
      ctx.restore();
    }
    ctx.restore();
  }

  let lastTime = performance.now();
  let lastCursorStyle = '';
  function loop(now) {
    requestAnimationFrame(loop);
    try {
      const rawMs = Math.round(now - lastTime);
      if (rawMs > diag.stats.maxFrameMs) diag.stats.maxFrameMs = rawMs;
      if (rawMs > 50 && state.mode === 'playing') {
        diag.stats.fpsDrops++;
        if (rawMs > 90) diag.log('FPS', `Frame spike ${rawMs}ms (en=${state.enemies.length})`, 'fps', 1500);
      }
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      if (mobileControlsEl) mobileControlsEl.classList.toggle('hidden', !isTouchMobile || state.mode !== 'playing');
      const wantCursor = (!isTouchMobile && state.mode === 'playing') ? 'none' : 'crosshair';
      if (lastCursorStyle !== wantCursor) { lastCursorStyle = wantCursor; canvas.style.cursor = wantCursor; }
      pollGamepad(dt);
      if (state.speedMult > 1 && state.mode === 'playing') {
        const steps = state.speedMult >= 3 ? 3 : 2;
        const subDt = (dt * state.speedMult) / steps;
        for (let i = 0; i < steps; i++) update(subDt);
      } else {
        update(dt);
      }
      render();
    } catch (err) {
      diag.log('ERR', `Loop error: ${err && err.message ? err.message : err}`, 'loopErr', 2000);
    }
  }
  requestAnimationFrame(loop);

  const startTitleMusicOnce = () => {
    const menuModes = ['menu', 'skin', 'map', 'talents', 'wardrobe'];
    if (!menuModes.includes(state.mode) || !window.sound) return;
    try {
      if (window.sound.ctx && window.sound.ctx.state === 'suspended') {
        window.sound.ctx.resume().catch(() => {});
      }
      if (window.sound.currentTrack !== 'title') {
        window.sound.playMusic('title');
      }
    } catch (_) {}
  };
  // Intento inmediato de autoplay (funciona si el navegador ya confía en el sitio)
  startTitleMusicOnce();
  ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => {
    window.addEventListener(ev, startTitleMusicOnce, { passive: true });
  });

  // ---- BOSS TEST: EL COLOSO DE LA FORJA (MODERN WOW RAID ENCOUNTER) ----
  function makeColossusPart(type, name, x, y, radius, hp, isBoss = false, bars = 1) {
    return {
      id: Math.random().toString(36).slice(2),
      type, name, x, y, radius,
      hp, maxHp: hp, hpPerBar: hp,
      barsLeft: bars, totalBars: bars,
      secPerBar: 25, maxDps: 9999, dpsBucket: 0,
      phase: 1,
      speed: 0, damage: 18,
      angle: Math.PI / 2,
      vx: 0, vy: 0,
      isBoss, isFinalBoss: isBoss,
      stationary: true,
      shieldActive: false,
      stunned: false, stunTimer: 0,
      phaseShiftTimer: 0,
      hitFlash: 0, animTimer: 0, chillTimer: 0,
      aiState: 'idle', aiTimer: 1,
      dead: false,
      spriteKey: 'tank',
    };
  }

  function startBossTest() {
    window.sound.init();
    startScreen.classList.add('hidden');
    worldMapScreen.classList.add('hidden');
    talentsScreen.classList.add('hidden');
    skinScreen.classList.add('hidden');
    gameoverScreen.classList.add('hidden');
    hudEl.classList.remove('hidden');

    state.bossTestMode = true;
    state.worldIdx = 1; // Ciudadela de Ceniza backdrop fits the Forge Colossus!
    state.stageInWorld = 20;
    state.endlessLoop = 0;
    state.startedEndless = false;
    state.score = 0;
    state.kills = 0;
    state.runCoins = 0;
    state.runTimeSec = 0;
    state.damageLog = [];
    state.damageBySource = {};
    state.lastHitSource = null;
    state.combo = 0;
    state.comboTimer = 0;
    state.enemies = [];
    state.spawnQueue = [];
    state.bullets = [];
    state.enemyBullets = [];
    state.hazards = [];
    state.mortars = [];
    state.lasers = [];
    state.bossClones = [];
    state.mines = [];
    state.raidZone = null;
    state.pickups = [];
    state.lightningArcs = [];
    state.bossElapsed = 0;
    state.upgradeLevels = {};
    state.player = createPlayer();
    // Randomize weapon + 4 balanced upgrades + 1 Boss Relic for every Boss Test run!
    const rndWp = WEAPONS[Math.floor(Math.random() * WEAPONS.length)];
    state.player.weaponId = rndWp.id;
    const upgPool = [...UPGRADES].sort(() => Math.random() - 0.5).slice(0, 4);
    upgPool.forEach((u, idx) => {
      const lv = (idx < 2 && u.maxLevel >= 2 && u.id !== 'multishot_run') ? (Math.random() < 0.5 ? 2 : 1) : 1;
      for (let k = 0; k < lv; k++) u.apply(state.player);
      state.upgradeLevels[u.id] = lv;
    });
    const rndRelic = BOSS_RELICS[Math.floor(Math.random() * BOSS_RELICS.length)];
    rndRelic.apply(state.player);
    state.upgradeLevels[rndRelic.id] = 1;
    state.player.x = W / 2;
    state.player.y = H - WALL - 36;
    if (hudWeaponBadge) hudWeaponBadge.textContent = rndWp.shortName;
    renderBuildBar();
    updatePersistentUI();

    const core = makeColossusPart('colossus_core', 'EL COLOSO DE LA FORJA', W / 2, WALL + 32, 24, 2900, true, 3);
    state.enemies.push(core);
    state.colossus = {
      core,
      limbs: [],
      limbPoolOrder: ['cannon', 'hammer', 'turret', 'coil', 'emitter'],
      destroyedInPhase: 0,
      empowerLv: 0,
      coreOverdrive: false,
      coreRadialTimer: 3.8,
      wallTimer: 4.5, wallQueue: 0, wallQueueTimer: 0,
      baitTimer: 6.2, soakTimer: 6.0,
      laneTimer: 5.2, laneWarn: null,
      baitCd: 0,
      chargeOrb: null,
      hasCharge: false,
      chargeTimer: 0,
      conduit: null,
      vulnTimer: 0,
      carrierRespawnTimer: 0,
    };
    rotateColossusLimbs(false);

    state.mode = 'playing';
    window.sound.playBossRoar();
    window.sound.playMusic('boss');
    updateBossHUD(core);
    bossBarContainer.classList.remove('hidden');
    showBanner(`⚔️ EL COLOSO DE LA FORJA`, `${rndWp.icon} ${rndWp.shortName} • ${rndRelic.icon} ${rndRelic.title} + 4 mejoras`, 3.2);
  }

  const COLOSSUS_LIMB_DEFS = {
    cannon:  { label: 'CAÑÓN',    name: 'CAÑÓN DE PLASMA',    color: '#52ffea', hp: 1450, cd: 2.8 },
    hammer:  { label: 'MARTILLO', name: 'MARTILLO SÍSMICO',   color: '#ff9f1c', hp: 1500, cd: 3.0 },
    turret:  { label: 'TORRETA',  name: 'TORRETA DE VACÍO',   color: '#b54cff', hp: 1400, cd: 2.9 },
    coil:    { label: 'BOBINA',   name: 'BOBINA DE TORMENTA', color: '#ffd147', hp: 1450, cd: 3.4 },
    emitter: { label: 'EMISOR',   name: 'EMISOR DE PLAGA',    color: '#a6e637', hp: 1350, cd: 3.6 },
  };
  const COLOSSUS_SLOTS = [
    { x: W / 2 - 108, y: WALL + 40, r: 16 },
    { x: W / 2 + 108, y: WALL + 40, r: 16 },
    { x: W / 2,       y: WALL + 74, r: 14 },
  ];

  function rotateColossusLimbs(isPhaseChange = false) {
    const col = state.colossus;
    if (!col) return;
    // Remove old limbs from enemies list
    state.enemies = state.enemies.filter((en) => en.type !== 'colossus_limb');
    col.limbs = [];
    col.destroyedInPhase = 0;
    if (!isPhaseChange) {
      col.empowerLv = 0;
      col.coreOverdrive = false;
    }
    const keys = [...col.limbPoolOrder].sort(() => Math.random() - 0.5).slice(0, 3);
    keys.forEach((key, slotIdx) => {
      const def = COLOSSUS_LIMB_DEFS[key];
      const slot = COLOSSUS_SLOTS[slotIdx];
      const limb = makeColossusPart('colossus_limb', def.name, slot.x, slot.y, slot.r, def.hp + (col.core.phase - 1) * 180, false, 1);
      limb.limbKey = key;
      limb.limbLabel = def.label;
      limb.limbColor = def.color;
      limb.attackTimer = 1.4 + slotIdx * 0.65;
      state.enemies.push(limb);
      col.limbs.push(limb);
    });
  }

  function fireColossusLimb(limb, col, p, empLv) {
    const core = col.core;
    const isOverdrive = empLv >= 2 || col.coreOverdrive;
    const ang = Math.atan2(p.y - limb.y, p.x - limb.x);
    if (limb.limbKey === 'cannon') {
      if (Math.random() < 0.58) {
        if (empLv >= 1 || core.phase >= 2) {
          const spread = isOverdrive ? 0.42 : 0.30;
          state.lasers.push({ x: limb.x, y: limb.y, angle: ang - spread, rotSpeed: 0.25, warnTimer: 0.85, fireTimer: 0.72, fired: false });
          state.lasers.push({ x: limb.x, y: limb.y, angle: ang + spread, rotSpeed: -0.25, warnTimer: 0.85, fireTimer: 0.72, fired: false });
          if (isOverdrive) state.lasers.push({ x: limb.x, y: limb.y, angle: ang, rotSpeed: 0, warnTimer: 0.9, fireTimer: 0.65, fired: false });
        } else {
          state.lasers.push({ x: limb.x, y: limb.y, angle: ang, rotSpeed: 0.2, warnTimer: 0.88, fireTimer: 0.68, fired: false });
        }
      } else {
        const half = isOverdrive ? 3 : (empLv >= 1 ? 2 : 1);
        for (let k = -half; k <= half; k++) {
          const a = ang + k * 0.17;
          state.enemyBullets.push({ x: limb.x, y: limb.y + 8, vx: Math.cos(a) * 126, vy: Math.sin(a) * 126, radius: 3.4, damage: 15, life: 3.1, color: '#52ffea', source: 'Cañón de Plasma' });
        }
      }
    } else if (limb.limbKey === 'hammer') {
      if (Math.random() < 0.62) {
        const count = 2 + core.phase + (empLv >= 1 ? 1 : 0);
        for (let k = 0; k < count; k++) {
          const mx = clamp(p.x + rand(-68, 68), WALL + 24, W - WALL - 24);
          const my = clamp(p.y + rand(-48, 48), WALL + 72, H - WALL - 20);
          state.mortars.push({ x: mx, y: my, radius: 22, timer: 0.96 + k * 0.19, maxTimer: 0.96 + k * 0.19, burstShots: isOverdrive ? 8 : 6, color: '#ff9f1c', dropHazardRadius: (empLv >= 1 && k === 0) ? 18 : 0 });
        }
      } else {
        const n = isOverdrive ? 14 : (empLv >= 1 ? 12 : 9);
        const off = state.time * 1.6;
        for (let k = 0; k < n; k++) {
          const a = off + (Math.PI * 2 * k) / n;
          state.enemyBullets.push({ x: limb.x, y: limb.y + 6, vx: Math.cos(a) * 108, vy: Math.sin(a) * 108, radius: 3.5, damage: 15, life: 3.2, color: '#ff9f1c', source: 'Martillo Sísmico' });
        }
      }
    } else if (limb.limbKey === 'turret') {
      const orbs = isOverdrive ? 3 : (empLv >= 1 ? 2 : 1);
      for (let k = 0; k < orbs; k++) {
        const a = ang + (k - (orbs - 1) / 2) * 0.4;
        state.enemyBullets.push({ x: limb.x, y: limb.y + 8, vx: Math.cos(a) * 76, vy: Math.sin(a) * 76, radius: 4.4, damage: 16, life: 3.6, color: '#b54cff', homing: true, source: 'Torreta de Vacío' });
      }
      if (isOverdrive) {
        for (let k = 0; k < 8; k++) {
          const a = (Math.PI * 2 * k) / 8 + state.time;
          state.enemyBullets.push({ x: limb.x, y: limb.y + 6, vx: Math.cos(a) * 96, vy: Math.sin(a) * 96, radius: 3.0, damage: 13, life: 2.8, color: '#d946ef', source: 'Torreta de Vacío' });
        }
      }
    } else if (limb.limbKey === 'coil') {
      if (!col.laneWarn) {
        col.laneWarn = { x: clamp(p.x, WALL + 32, W - WALL - 32), halfW: isOverdrive ? 26 : 20, timer: isOverdrive ? 0.9 : 1.05, maxTimer: isOverdrive ? 0.9 : 1.05 };
        spawnFloatingText(col.laneWarn.x, WALL + 62, '¡SAL DEL CARRIL!', '#ffd147', true);
      }
      const bolts = isOverdrive ? 10 : 7;
      for (let k = 0; k < bolts; k++) {
        const a = ang + (k - (bolts - 1) / 2) * 0.22;
        state.enemyBullets.push({ x: limb.x, y: limb.y + 6, vx: Math.cos(a) * 136, vy: Math.sin(a) * 136, radius: 3.1, damage: 14, life: 2.6, color: '#ffd147', source: 'Bobina de Tormenta' });
      }
    } else if (limb.limbKey === 'emitter') {
      const half = isOverdrive ? 3 : 2;
      for (let k = -half; k <= half; k++) {
        const a = ang + k * 0.2;
        state.enemyBullets.push({ x: limb.x, y: limb.y + 8, vx: Math.cos(a) * 102, vy: Math.sin(a) * 102, radius: 3.6, damage: 14, life: 3.0, color: '#a6e637', source: 'Emisor de Plaga' });
      }
      const scarabs = state.enemies.filter((e) => e.type === 'w1_worker' && !e.dead).length;
      if (scarabs < (isOverdrive ? 4 : 2)) {
        spawnEnemy('w1_worker', clamp(limb.x + rand(-18, 18), WALL + 24, W - WALL - 24), limb.y + 24);
      }
    }
  }

  function activateColossusShield() {
    const col = state.colossus;
    if (!col || !col.core) return;
    col.core.shieldActive = true;
    col.chargeOrb = null;
    col.hasCharge = false;
    col.chargeTimer = 0;
    col.conduit = { x: W / 2, y: H - WALL - 28, radius: 19 };
    // Spawn 2 Portadores de Núcleo on opposite flanks
    [WALL + 46, W - WALL - 46].forEach((cx) => {
      const add = spawnEnemy('w2_knight', cx, WALL + 115);
      if (add) {
        add.type = 'raid_carrier';
        add.maxHp = 260; add.hp = 260;
        add.speed = 34; add.radius = 10;
        add.damage = 14;
      }
    });
    showBanner('¡ÉGIDA RÚNICA ACTIVA!', 'Mata un PORTADOR → recoge el ORBE → llévalo al CONDUCTO', 3.0);
  }

  function updateColossus(dt, p) {
    const col = state.colossus;
    if (!col || !col.core || col.core.dead) return;
    const core = col.core;
    if (col.vulnTimer > 0) col.vulnTimer = Math.max(0, col.vulnTimer - dt);
    if (col.baitCd > 0) {
      col.baitCd = Math.max(0, col.baitCd - dt);
      if (col.baitCd === 0) {
        spawnHazard(p.x, p.y, 24, 9.5, 0.75);
        spawnShockwave(p.x, p.y, 28, '#d946ef');
        spawnFloatingText(p.x, p.y - 12, '¡CHARCO DE VACÍO!', '#d946ef', true);
      }
    }

    // Anti-softlock: if shield is active with no carrier, no orb, and player not holding charge, respawn a carrier!
    if (core.shieldActive && !col.chargeOrb && !col.hasCharge) {
      const aliveCarriers = state.enemies.some((en) => en.type === 'raid_carrier' && !en.dead);
      if (!aliveCarriers) {
        col.carrierRespawnTimer = (col.carrierRespawnTimer || 0) + dt;
        if (col.carrierRespawnTimer >= 1.2) {
          col.carrierRespawnTimer = 0;
          const add = spawnEnemy('w2_knight', W / 2, WALL + 108);
          if (add) {
            add.type = 'raid_carrier';
            add.maxHp = 240; add.hp = 240;
            add.speed = 36; add.radius = 10.5;
            add.damage = 14;
          }
          spawnFloatingText(W / 2, WALL + 96, '¡NUEVO PORTADOR!', '#ffd147', true);
        }
      } else {
        col.carrierRespawnTimer = 0;
      }
    }

    // Step 2: Pickup Carga de Sobrecarga orb
    if (col.chargeOrb) {
      col.chargeOrb.life -= dt;
      if (dist(p.x, p.y, col.chargeOrb.x, col.chargeOrb.y) < p.radius + 14) {
        col.chargeOrb = null;
        col.hasCharge = true;
        col.chargeTimer = 10.0;
        window.sound.playUpgrade();
        spawnFloatingText(p.x, p.y - 14, '¡LLEVA AL CONDUCTO!', '#ffd147', true);
      } else if (col.chargeOrb.life <= 0) {
        col.chargeOrb = null;
      }
    }
    // Step 3: Deliver Carga to Conduit -> Break Égida!
    if (col.hasCharge) {
      col.chargeTimer -= dt;
      if (col.conduit && dist(p.x, p.y, col.conduit.x, col.conduit.y) < col.conduit.radius + p.radius + 2) {
        col.hasCharge = false;
        col.chargeTimer = 0;
        col.conduit = null;
        core.shieldActive = false;
        core.stunned = true;
        core.stunTimer = 4.0;
        col.vulnTimer = 6.0;
        window.sound.playPhaseBreak();
        addShake(10);
        spawnShockwave(core.x, core.y, 120, '#ffd147');
        spawnFloatingText(core.x, core.y + 10, '¡ÉGIDA DESTRUIDA! +40% DAÑO', '#ffd147', true);
        spawnHealthPickup(W / 2 - 38, H / 2 + 12, 15);
        spawnHealthPickup(W / 2 + 38, H / 2 + 12, 15);
        showBanner('¡ESCUDO ROTO!', 'El Coloso está aturdido 4s y vulnerable (+40% daño).', 2.4);
      } else if (col.chargeTimer <= 0) {
        col.hasCharge = false;
      }
    }

    if (core.stunned) {
      core.stunTimer -= dt;
      if (core.stunTimer <= 0) core.stunned = false;
      return;
    }

    const aliveLimbs = col.limbs.filter((l) => !l.dead);
    const empLv = col.empowerLv || 0;
    const speedMult = Math.max(0.58, 1 - empLv * 0.12 - (col.coreOverdrive ? 0.14 : 0));

    // Furnace Lane Strike (vertical telegraphed floor lane that ignites into magma)
    if (col.laneWarn) {
      col.laneWarn.timer -= dt;
      if (col.laneWarn.timer <= 0) {
        const lw = col.laneWarn;
        col.laneWarn = null;
        window.sound.playExplosion();
        addShake(5);
        for (let y = WALL + 44; y < H - WALL - 12; y += 28) {
          spawnMortar(lw.x, y, '#ff595e', 0.22, 0, 0);
        }
        if (Math.abs(p.x - lw.x) < lw.halfW + p.radius) {
          damagePlayer(20, 'Horno de la Forja');
        }
      }
    } else if (core.phase >= 2 || col.coreOverdrive) {
      col.laneTimer -= dt;
      if (col.laneTimer <= 0) {
        col.laneTimer = (col.coreOverdrive ? 3.5 : (core.phase >= 3 ? 4.4 : 6.0)) * speedMult;
        col.laneWarn = { x: clamp(p.x, WALL + 32, W - WALL - 32), halfW: col.coreOverdrive ? 25 : 20, timer: 1.0, maxTimer: 1.0 };
        spawnFloatingText(col.laneWarn.x, WALL + 62, '¡SAL DEL CARRIL!', '#ff595e', true);
      }
    }

    // Update all active limbs from the 5-limb rotating pool!
    for (const limb of aliveLimbs) {
      limb.attackTimer -= dt;
      if (limb.attackTimer <= 0) {
        const def = COLOSSUS_LIMB_DEFS[limb.limbKey];
        limb.attackTimer = (def ? def.cd : 3.0) * speedMult;
        fireColossusLimb(limb, col, p, empLv);
      }
    }

    // Core Overdrive / Fallback radial spiral so boss is NEVER boring even with 0 limbs!
    if (col.coreOverdrive || aliveLimbs.length === 0 || core.phase >= 2) {
      col.coreRadialTimer = (col.coreRadialTimer || 3.4) - dt;
      if (col.coreRadialTimer <= 0) {
        col.coreRadialTimer = (aliveLimbs.length === 0 ? 1.55 : (col.coreOverdrive ? 2.1 : 3.6));
        const n = aliveLimbs.length === 0 ? 16 : (col.coreOverdrive ? 12 : 8);
        const off = state.time * 1.9;
        for (let k = 0; k < n; k++) {
          const a = off + (Math.PI * 2 * k) / n;
          state.enemyBullets.push({ x: core.x, y: core.y + 8, vx: Math.cos(a) * 105, vy: Math.sin(a) * 105, radius: 3.4, damage: 15, life: 3.4, color: '#ff3859', source: 'Sobrecarga del Núcleo' });
        }
      }
    }

    // Core: Double staggered Energy Wall with shifting safe gaps!
    col.wallTimer -= dt;
    if (col.wallTimer <= 0) {
      col.wallTimer = (col.coreOverdrive ? 3.9 : (core.phase >= 3 ? 4.8 : 6.0)) * speedMult;
      col.wallQueue = (core.phase >= 2 || col.coreOverdrive) ? 2 : 1;
      col.wallQueueTimer = 0;
    }
    if (col.wallQueue > 0) {
      col.wallQueueTimer -= dt;
      if (col.wallQueueTimer <= 0) {
        col.wallQueue -= 1;
        col.wallQueueTimer = 1.1;
        const gap = Math.floor(rand(1, 9));
        for (let k = 0; k <= 10; k++) {
          if (k === gap || k === gap + 1) continue;
          const bx = WALL + 24 + k * ((W - WALL * 2 - 48) / 10);
          state.enemyBullets.push({ x: bx, y: WALL + 44, vx: 0, vy: 92 + core.phase * 10 + empLv * 6, radius: 3.6, damage: 15, life: 3.6, color: '#ff595e', source: 'Muro del Coloso' });
        }
      }
    }

    // Core: Bait puddle mark (Forces edge positioning)
    if (core.phase >= 2 || col.coreOverdrive) {
      col.baitTimer -= dt;
      if (col.baitTimer <= 0) {
        col.baitTimer = 7.2 * speedMult;
        col.baitCd = 2.8;
        p.markedTimer = 2.8;
        spawnFloatingText(p.x, p.y - 16, '¡DEJA EL CHARCO EN ORILLA!', '#d946ef', true);
      }
      // Core: Soak Zone
      col.soakTimer -= dt;
      if (col.soakTimer <= 0 && !state.raidZone) {
        col.soakTimer = (core.phase >= 3 ? 7.8 : 9.8) * speedMult;
        state.raidZone = {
          x: rand(WALL + 70, W - WALL - 70),
          y: rand(WALL + 100, H - WALL - 46),
          radius: 22, color: '#52ffea', timer: 5.0, maxTimer: 5.0,
          mode: 'soak', label: '¡ABSORBE (SOAK)!', soakTime: 0,
        };
      }
    }
  }

  function drawColossus() {
    const col = state.colossus;
    if (!col || !col.core) return;
    const { core } = col;
    const limbs = col.limbs || [];

    // Furnace Lane telegraph overlay
    if (col.laneWarn) {
      const lw = col.laneWarn;
      const prog = 1 - clamp(lw.timer / lw.maxTimer, 0, 1);
      ctx.fillStyle = `rgba(255, 89, 94, ${0.14 + prog * 0.24})`;
      ctx.fillRect(lw.x - lw.halfW, WALL + 38, lw.halfW * 2, H - WALL * 2 - 38);
      ctx.strokeStyle = '#ff595e'; ctx.lineWidth = 1.6;
      ctx.strokeRect(lw.x - lw.halfW, WALL + 38, lw.halfW * 2, H - WALL * 2 - 38);
    }

    // Armored chassis bolted to top wall
    ctx.save();
    ctx.fillStyle = '#1b1824';
    ctx.fillRect(W / 2 - 122, WALL - 4, 244, 42);
    ctx.strokeStyle = col.coreOverdrive ? '#ff595e' : '#64748b';
    ctx.lineWidth = 2;
    ctx.strokeRect(W / 2 - 122, WALL - 4, 244, 42);

    // Connecting glowing conduits to all 3 active limbs
    for (const limb of limbs) {
      ctx.strokeStyle = limb.dead ? '#3f3f46' : (limb.limbColor || '#52ffea');
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(core.x, core.y); ctx.lineTo(limb.x, limb.y); ctx.stroke();
    }

    // Central Core
    const coreColor = core.stunned ? '#64748b' : (col.coreOverdrive ? '#ff3859' : (core.phase === 1 ? '#ffd147' : core.phase === 2 ? '#d946ef' : '#ff3859'));
    drawGlow(core.x, core.y, col.coreOverdrive ? 56 : 44, core.shieldActive ? 'rgba(82,255,234,0.38)' : (col.coreOverdrive ? 'rgba(255,56,89,0.42)' : 'rgba(255,140,60,0.3)'));
    ctx.fillStyle = '#0f101a';
    ctx.beginPath(); ctx.arc(core.x, core.y, core.radius + 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = core.hitFlash > 0 ? '#ffffff' : '#2d2638';
    ctx.beginPath(); ctx.arc(core.x, core.y, core.radius, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = coreColor;
    ctx.beginPath(); ctx.arc(core.x, core.y, 11 + Math.sin(state.time * 7) * 1.8, 0, Math.PI * 2); ctx.fill();
    if (core.shieldActive) {
      ctx.strokeStyle = '#52ffea'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(core.x, core.y, core.radius + 9 + Math.sin(state.time * 10) * 1.5, 0, Math.PI * 2); ctx.stroke();
    }
    if (col.coreOverdrive) {
      ctx.font = 'bold 5.5px "Courier New", monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#ff595e';
      ctx.fillText('⚡ SOBRECARGA', core.x, core.y - core.radius - 5);
    }
    if (col.vulnTimer > 0) {
      ctx.font = 'bold 6px "Courier New", monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffd147';
      ctx.fillText(`+40% DAÑO ${col.vulnTimer.toFixed(1)}s`, core.x, core.y + core.radius + 10);
    }

    // Draw all 3 active limbs from the 5-limb pool
    for (const limb of limbs) {
      const colHex = limb.limbColor || '#52ffea';
      if (limb.dead) {
        ctx.fillStyle = '#1f1f26';
        ctx.beginPath(); ctx.arc(limb.x, limb.y, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ff9f1c';
        if (Math.floor(state.time * 14) % 3 === 0) ctx.fillRect(limb.x - 2, limb.y - 2, 4, 4);
        continue;
      }
      const r = limb.radius;
      ctx.fillStyle = '#0f101a';
      ctx.fillRect(limb.x - r - 2, limb.y - r, (r + 2) * 2, r * 2);
      ctx.fillStyle = limb.hitFlash > 0 ? '#ffffff' : '#334155';
      ctx.fillRect(limb.x - r + 1, limb.y - r + 3, (r - 1) * 2, (r - 3) * 2);
      if (col.empowerLv > 0) {
        ctx.strokeStyle = col.coreOverdrive ? '#ff3859' : '#ffd147';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(limb.x - r - 2, limb.y - r, (r + 2) * 2, r * 2);
      }
      ctx.fillStyle = colHex;
      ctx.fillRect(limb.x - 7, limb.y - 5, 14, 10);
      const bw = 34;
      ctx.fillStyle = '#090a14'; ctx.fillRect(limb.x - bw / 2, limb.y + r + 2, bw, 4);
      ctx.fillStyle = colHex; ctx.fillRect(limb.x - bw / 2, limb.y + r + 2, Math.round(bw * clamp(limb.hp / limb.maxHp, 0, 1)), 4);
      ctx.font = 'bold 5px "Courier New", monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#f8f6f0';
      ctx.fillText(limb.limbLabel + (col.empowerLv > 0 ? ` +${col.empowerLv}` : ''), limb.x, limb.y + r + 12);
    }

    // Conduit pad (when Égida Rúnica active)
    if (col.conduit) {
      const cd = col.conduit;
      ctx.strokeStyle = col.hasCharge ? '#ffd147' : '#52ffea';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cd.x, cd.y, cd.radius + Math.sin(state.time * 8) * 2, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = col.hasCharge ? 'rgba(255,209,71,0.22)' : 'rgba(82,255,234,0.14)';
      ctx.beginPath(); ctx.arc(cd.x, cd.y, cd.radius, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 6px "Courier New", monospace'; ctx.textAlign = 'center'; ctx.fillStyle = col.hasCharge ? '#ffd147' : '#52ffea';
      ctx.fillText(col.hasCharge ? '¡DESCARGA AQUÍ!' : 'CONDUCTO', cd.x, cd.y + 2);
    }

    // Carga de Sobrecarga Orb
    if (col.chargeOrb) {
      const o = col.chargeOrb;
      drawGlow(o.x, o.y, 22, 'rgba(255,209,71,0.55)');
      ctx.fillStyle = '#ffd147';
      ctx.beginPath(); ctx.arc(o.x, o.y + Math.sin(state.time * 10) * 2, 7, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 5.5px "Courier New", monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffd147';
      ctx.fillText('¡RECOGE!', o.x, o.y - 10);
    }

    // Highlight all live Portadores with a pulsing golden ring & label so they are unmistakable
    for (const en of state.enemies) {
      if (en.type === 'raid_carrier' && !en.dead) {
        ctx.strokeStyle = '#ffd147'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(en.x, en.y, en.radius + 5 + Math.sin(state.time * 12) * 1.5, 0, Math.PI * 2); ctx.stroke();
        ctx.font = 'bold 5.5px "Courier New", monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffd147';
        ctx.fillText('PORTADOR', en.x, en.y - en.radius - 8);
      }
    }

    // Golden aura on player while carrying charge
    if (col.hasCharge && state.player) {
      ctx.strokeStyle = '#ffd147'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(state.player.x, state.player.y, 14 + Math.sin(state.time * 14) * 2, 0, Math.PI * 2); ctx.stroke();
      ctx.font = 'bold 6px "Courier New", monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffd147';
      ctx.fillText(`⚡ ${col.chargeTimer.toFixed(1)}s`, state.player.x, state.player.y - 18);
    }

    // Persistent live objective hint & directional guide line during Égida Rúnica!
    if (core.shieldActive && state.player) {
      let objText = 'MATA A UN PORTADOR EN LOS FLANCOS';
      let targetPt = state.enemies.find((en) => en.type === 'raid_carrier' && !en.dead) || null;
      if (col.chargeOrb) {
        objText = 'RECOGE EL ORBE DORADO';
        targetPt = col.chargeOrb;
      } else if (col.hasCharge && col.conduit) {
        objText = `LLEVA LA CARGA AL CONDUCTO (${col.chargeTimer.toFixed(1)}s)`;
        targetPt = col.conduit;
      }
      if (targetPt) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 209, 71, 0.5)';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(state.player.x, state.player.y); ctx.lineTo(targetPt.x, targetPt.y); ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = 'rgba(9, 10, 20, 0.84)';
      ctx.fillRect(W / 2 - 110, WALL + 68, 220, 12);
      ctx.strokeStyle = '#52ffea'; ctx.lineWidth = 1;
      ctx.strokeRect(W / 2 - 110, WALL + 68, 220, 12);
      ctx.font = 'bold 6px "Courier New", monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffd147';
      ctx.fillText(`OBJETIVO: ${objText}`, W / 2, WALL + 76);
    }
    ctx.restore();
  }

  if (menuBossTestBtn) menuBossTestBtn.addEventListener('click', startBossTest);

  // End screen buttons
  restartBtn.addEventListener('click', () => {
    window.sound.init();
    gameoverScreen.classList.add('hidden');
    hudEl.classList.remove('hidden');
    if (state.bossTestMode) startBossTest();
    else resetGame(state.startedEndless, state.startedEndless ? 0 : state.worldIdx, 1);
  });
  endTalentsBtn.addEventListener('click', () => { window.sound.init(); openTalentsScreen('menu'); });
  endMapBtn.addEventListener('click', () => { window.sound.init(); openWorldMap(); });
  endlessBtn.addEventListener('click', () => {
    window.sound.init();
    gameoverScreen.classList.add('hidden');
    hudEl.classList.remove('hidden');
    resetGame(true, 0, 1);
  });

  // Initial setup
  document.querySelectorAll('.logs-btn').forEach((btn) => btn.addEventListener('click', () => diag.copy(btn)));
  updatePersistentUI();
  generateClutter(1);
  state.player = createPlayer();
  refreshGamepadFocus();
})();
