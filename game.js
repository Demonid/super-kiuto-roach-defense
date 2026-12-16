(() => {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  // Authentic 16-bit SNES widescreen pixel resolution
  const W = 480;
  const H = 270;
  const WALL = 18;

  canvas.width = W;
  canvas.height = H;
  ctx.imageSmoothingEnabled = false;

  // DOM Elements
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
  const comboBox = document.getElementById('combo-box');
  const comboText = document.getElementById('combo-text');
  const audioBtn = document.getElementById('audio-btn');
  const speedBtn = document.getElementById('speed-btn');
  const buildBarEl = document.getElementById('build-bar');
  const hudBottomCenter = document.querySelector('.hud-bottom-center');
  const hudTopCenter = document.querySelector('.hud-top-center');

  // Controles táctiles (solo activos en dispositivos móviles/tablets)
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

  const startScreen = document.getElementById('start-screen');
  const menuCampaignBtn = document.getElementById('menu-campaign-btn');
  const menuEndlessBtn = document.getElementById('menu-endless-btn');
  const menuMpBtn = document.getElementById('menu-mp-btn');
  const menuControlsBtn = document.getElementById('menu-controls-btn');
  const startAudioBtn = document.getElementById('start-audio-btn');

  const mpScreen = document.getElementById('mp-screen');
  const mpConnectView = document.getElementById('mp-connect-view');
  const mpLobbyView = document.getElementById('mp-lobby-view');
  const mpNameInput = document.getElementById('mp-name-input');
  const mpServerInput = document.getElementById('mp-server-input');
  const mpCodeInput = document.getElementById('mp-code-input');
  const mpCreateBtn = document.getElementById('mp-create-btn');
  const mpJoinBtn = document.getElementById('mp-join-btn');
  const mpBackBtn = document.getElementById('mp-back-btn');
  const mpStatusMsg = document.getElementById('mp-status-msg');
  const mpServerBanner = document.getElementById('mp-server-banner');
  const mpWakeText = document.getElementById('mp-wake-text');
  const mpRoomCodeEl = document.getElementById('mp-room-code');
  const mpCopyBtn = document.getElementById('mp-copy-btn');
  const mpWaitBanner = document.getElementById('mp-wait-banner');
  const mpWaitTitle = document.getElementById('mp-wait-title');
  const mpWaitSub = document.getElementById('mp-wait-sub');
  const mpRosterEl = document.getElementById('mp-roster');
  const mpSkinPillsEl = document.getElementById('mp-skin-pills');
  const mpLobbyMsg = document.getElementById('mp-lobby-msg');
  const mpLeaveBtn = document.getElementById('mp-leave-btn');
  const mpReadyBtn = document.getElementById('mp-ready-btn');
  const mpStartCampBtn = document.getElementById('mp-start-camp-btn');
  const mpStartEndlessBtn = document.getElementById('mp-start-endless-btn');

  const skinScreen = document.getElementById('skin-screen');
  const skinModeTag = document.getElementById('skin-mode-tag');
  const skinGridEl = document.getElementById('skin-grid');
  const skinBackBtn = document.getElementById('skin-back-btn');
  const skinPlayBtn = document.getElementById('skin-play-btn');

  const controlsModal = document.getElementById('controls-modal');
  const closeControlsBtn = document.getElementById('close-controls-btn');

  const audioModal = document.getElementById('audio-modal');
  const masterSlider = document.getElementById('master-slider');
  const musicSlider = document.getElementById('music-slider');
  const sfxSlider = document.getElementById('sfx-slider');
  const masterVal = document.getElementById('master-val');
  const musicVal = document.getElementById('music-val');
  const sfxVal = document.getElementById('sfx-val');
  const crtToggle = document.getElementById('crt-toggle');
  const cursorSlider = document.getElementById('cursor-slider');
  const cursorVal = document.getElementById('cursor-val');
  const menuCheatBtn = document.getElementById('menu-cheat-btn');
  const pauseCheatBtn = document.getElementById('pause-cheat-btn');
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
  const cheatWarpBtn = document.getElementById('cheat-warp-btn');
  const cheatClearRoomBtn = document.getElementById('cheat-clear-room-btn');
  const cheatCloseBtn = document.getElementById('cheat-close-btn');

  const cheat = {
    unlocked: false,
    startWorld: 0,
    startStage: 1,
    godMode: false,
    autoAim: false,
    speed3: false,
    dmg5: false,
  };
  const muteAllBtn = document.getElementById('mute-all-btn');
  const pauseExitBtn = document.getElementById('pause-exit-btn');
  const closeAudioBtn = document.getElementById('close-audio-btn');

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
  const finalScoreEl = document.getElementById('final-score');
  const restartBtn = document.getElementById('restart-btn');
  const endlessBtn = document.getElementById('endless-btn');
  const endMenuBtn = document.getElementById('end-menu-btn');

  // Lista de las 10 skins jugables (todas menos Demo + furra zorra naranja mujer)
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
  ];

  // Keep pixel-perfect aspect ratio letterboxed inside viewport
  function layoutCanvas() {
    const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
    canvas.style.width = `${Math.floor(W * scale)}px`;
    canvas.style.height = `${Math.floor(H * scale)}px`;
  }
  window.addEventListener('resize', layoutCanvas);
  layoutCanvas();

  // ---- AUDIO OPTIONS & SLIDERS ----
  let modeBeforeAudio = 'menu';

  function openAudioModal() {
    if (!audioModal.classList.contains('hidden')) return;
    modeBeforeAudio = state.mode;
    if (state.mode === 'playing') state.mode = 'paused';
    // Mostrar botón SALIR AL MENÚ solo cuando estás pausando una partida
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

  masterSlider.addEventListener('input', () => {
    const v = parseInt(masterSlider.value, 10);
    masterVal.textContent = `${v}%`;
    window.sound.init();
    window.sound.setMasterVolume(v / 100);
  });

  musicSlider.addEventListener('input', () => {
    const v = parseInt(musicSlider.value, 10);
    musicVal.textContent = `${v}%`;
    window.sound.init();
    window.sound.setMusicVolume(v / 100);
  });

  sfxSlider.addEventListener('input', () => {
    const v = parseInt(sfxSlider.value, 10);
    sfxVal.textContent = `${v}%`;
    window.sound.init();
    window.sound.setSfxVolume(v / 100);
    window.sound.playHit(false);
  });

  crtToggle.addEventListener('change', () => {
    crtOverlay.classList.toggle('hidden', !crtToggle.checked);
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
    muteAllBtn.textContent = muted ? 'ACTIVAR SONIDO' : 'SILENCIAR TODO';
    audioBtn.textContent = muted ? 'MUDO' : 'AUDIO';
  });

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
  if (cheatPassInput) {
    cheatPassInput.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') tryUnlockCheat();
    });
  }
  if (cheatLockCloseBtn) cheatLockCloseBtn.addEventListener('click', () => cheatScreen.classList.add('hidden'));
  if (cheatCloseBtn) cheatCloseBtn.addEventListener('click', () => cheatScreen.classList.add('hidden'));

  if (cheatWorldSelect) {
    cheatWorldSelect.addEventListener('change', () => {
      cheat.startWorld = clamp(parseInt(cheatWorldSelect.value, 10) || 0, 0, WORLDS.length - 1);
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
  if (cheatAutoaimToggle) {
    cheatAutoaimToggle.addEventListener('change', () => { cheat.autoAim = cheatAutoaimToggle.checked; });
  }
  if (cheatSpeed3Toggle) {
    cheatSpeed3Toggle.addEventListener('change', () => {
      cheat.speed3 = cheatSpeed3Toggle.checked;
      state.speedMult = cheat.speed3 ? 3 : 1;
      speedBtn.textContent = state.speedMult === 3 ? 'VEL: x3' : (state.speedMult === 1.5 ? 'VEL: x1.5' : 'VEL: x1');
      speedBtn.classList.toggle('active', state.speedMult > 1);
    });
  }
  if (cheatDmg5Toggle) {
    cheatDmg5Toggle.addEventListener('change', () => { cheat.dmg5 = cheatDmg5Toggle.checked; });
  }
  if (cheatWarpBtn) {
    cheatWarpBtn.addEventListener('click', () => {
      if (mp.active && !mp.isHost) return;
      cheat.startWorld = clamp(parseInt(cheatWorldSelect.value, 10) || 0, 0, WORLDS.length - 1);
      cheat.startStage = clamp(parseInt(cheatStageSelect.value, 10) || 1, 1, ROOMS_PER_WORLD);
      cheatScreen.classList.add('hidden');
      if (audioModal) audioModal.classList.add('hidden');
      titleScreen.classList.add('hidden');
      skinScreen.classList.add('hidden');
      gameoverScreen.classList.add('hidden');
      hudEl.classList.remove('hidden');
      window.sound.init();
      if (state.mode === 'playing' || state.mode === 'paused') {
        startStage(cheat.startWorld, cheat.startStage);
      } else {
        resetGame(false);
      }
    });
  }
  if (cheatClearRoomBtn) {
    cheatClearRoomBtn.addEventListener('click', () => {
      if (mp.active && !mp.isHost) return;
      state.spawnQueue = [];
      for (const e of state.enemies) {
        e.hp = 0;
        e.barsLeft = 1;
        e.stunned = false;
        e.phaseShiftTimer = 0;
        e.dead = true;
      }
      state.enemies = [];
      cheatScreen.classList.add('hidden');
      if (audioModal && !audioModal.classList.contains('hidden')) {
        audioModal.classList.add('hidden');
        state.mode = 'playing';
      }
    });
  }

  function toggleSpeed2x() {
    state.speedMult = state.speedMult === 1 ? 1.5 : 1;
    speedBtn.textContent = state.speedMult === 1.5 ? 'VEL: x1.5' : 'VEL: x1';
    speedBtn.classList.toggle('active', state.speedMult === 1.5);
    if (state.player && state.mode === 'playing') {
      spawnFloatingText(state.player.x, state.player.y - 14, state.speedMult === 1.5 ? '¡VELOCIDAD x1.5!' : 'VELOCIDAD x1', '#72efdd', true);
    }
  }

  function openControlsModal() {
    controlsModal.classList.remove('hidden');
    gpMenu.lockTimer = 0.2;
    refreshGamepadFocus();
  }

  function closeControlsModal() {
    controlsModal.classList.add('hidden');
    gpMenu.lockTimer = 0.2;
    refreshGamepadFocus();
  }

  function openSkinSelector(isEndless) {
    state.pendingEndless = isEndless;
    state.mode = 'skin';
    skinModeTag.textContent = isEndless ? 'MODO INFINITO' : 'MODO CAMPAÑA (15 NIVELES)';
    startScreen.classList.add('hidden');
    skinScreen.classList.remove('hidden');
    gpMenu.lockTimer = 0.22;
    renderSkinGrid();
    refreshGamepadFocus();
  }

  function closeSkinSelector() {
    skinScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    state.mode = 'menu';
    gpMenu.lockTimer = 0.2;
    refreshGamepadFocus();
  }

  function renderSkinGrid() {
    skinGridEl.innerHTML = '';
    SKIN_LIST.forEach((sk, idx) => {
      const card = document.createElement('button');
      card.className = 'skin-card' + (state.selectedSkin === sk.id ? ' selected' : '');
      const mini = document.createElement('canvas');
      mini.width = 16;
      mini.height = 16;
      const mg = mini.getContext('2d');
      mg.imageSmoothingEnabled = false;
      const skinObj = window.Sprites.skins[sk.id];
      if (skinObj && skinObj.portrait) mg.drawImage(skinObj.portrait, 0, 0);
      const lbl = document.createElement('span');
      lbl.className = 'skin-name';
      lbl.textContent = sk.name;
      card.appendChild(mini);
      card.appendChild(lbl);
      card.addEventListener('click', () => {
        window.sound.init();
        window.sound.playHit(false);
        state.selectedSkin = sk.id;
        gpMenu.skinIdx = idx;
        renderSkinGrid();
        refreshGamepadFocus();
      });
      card.addEventListener('dblclick', () => {
        state.selectedSkin = sk.id;
        launchGameWithSelectedSkin();
      });
      skinGridEl.appendChild(card);
    });
  }

  function launchGameWithSelectedSkin() {
    window.sound.init();
    window.sound.playUpgrade();
    skinScreen.classList.add('hidden');
    hudEl.classList.remove('hidden');
    resetGame(state.pendingEndless);
  }

  function showMpWait(title, sub) {
    mpWaitTitle.textContent = title;
    mpWaitSub.textContent = sub;
    mpWaitBanner.classList.remove('hidden');
  }

  function hideMpWait() {
    mpWaitBanner.classList.add('hidden');
  }

  function returnToTitleMenu() {
    window.sound.stopMusic();
    hideMpWait();
    speedBtn.classList.remove('hidden');
    if (mp.ws && mp.active) {
      try { mp.ws.send(JSON.stringify({ type: 'leave_room' })); } catch (_) {}
      try { mp.ws.close(); } catch (_) {}
    }
    mp.active = false;
    mp.isHost = false;
    mp.players = [];
    audioModal.classList.add('hidden');
    controlsModal.classList.add('hidden');
    mpScreen.classList.add('hidden');
    gameoverScreen.classList.add('hidden');
    upgradeScreen.classList.add('hidden');
    skinScreen.classList.add('hidden');
    hudEl.classList.add('hidden');
    bossBarContainer.classList.add('hidden');
    startScreen.classList.remove('hidden');
    state.mode = 'menu';
    gpMenu.startIdx = 0;
    gpMenu.lockTimer = 0.25;
    refreshGamepadFocus();
  }

  // ---- MULTIJUGADOR LOCAL (WEBSOCKET) ----
  const mp = {
    active: false,
    isHost: false,
    ws: null,
    myId: null,
    hostId: null,
    code: '',
    roster: [],
    players: [],
    remoteInputs: {},
    upgradePicks: {},
    pendingChoices: {},
    syncTimer: 0,
    inputTimer: 0,
    predBullets: [],
    pendingDash: false,
    lastSentShoot: false,
    lastMoving: false,
  };

  // ---- DIAGNÓSTICO Y LOGS DE BUGS / RED ----
  const diag = {
    startMs: Date.now(),
    events: [],
    lastLogAt: {},
    lastSnapRxMs: 0,
    stats: {
      fpsDrops: 0,
      maxFrameMs: 0,
      snapCount: 0,
      snapDropped: 0,
      snapGaps: 0,
      maxSnapGapMs: 0,
      maxSnapBytes: 0,
      maxBuffered: 0,
      desyncs: 0,
      maxDrift: 0,
      wsCloses: 0,
    },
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
      const ver = verEl ? verEl.textContent.trim() : 'unknown';
      const role = mp.active ? (mp.isHost ? 'HOST' : 'GUEST') : 'SOLO';
      const dev = isTouchMobile ? 'MOBILE' : 'PC';
      const s = this.stats;
      const lines = [
        `=== SUPER KIUTO DIAGNOSTICS ===`,
        `Ver: ${ver} | Role: ${role} | Dev: ${dev} | Mode: ${state.mode}`,
        `World: ${state.worldIdx + 1}-${state.stageInWorld} | Enemies: ${state.enemies.length} | Bullets: ${state.bullets.length}/${state.enemyBullets.length}`,
        `Stats: fpsDrops=${s.fpsDrops} maxFrame=${s.maxFrameMs}ms snaps=${s.snapCount} dropped=${s.snapDropped}`,
        `Net: snapGaps=${s.snapGaps} maxGap=${s.maxSnapGapMs}ms maxSnap=${s.maxSnapBytes}B maxBuf=${s.maxBuffered}B desyncs=${s.desyncs} maxDrift=${s.maxDrift}px wsCloses=${s.wsCloses}`,
        `--- Events (last ${this.events.length}) ---`,
        ...this.events,
      ];
      return lines.join('\n');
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
      const showFallback = () => {
        window.prompt('Tu navegador bloqueó el portapapeles. Copia estos logs con Ctrl+C:', text);
      };

      // 1. Copia síncrona dentro del gesto del usuario (más confiable en navegadores)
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
      if (ok) {
        done();
        return;
      }

      // 2. Fallback moderno async + prompt si todo falla
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(showFallback);
      } else {
        showFallback();
      }
    },
  };

  window.addEventListener('error', (ev) => {
    diag.log('ERR', `${ev.message} @ ${ev.filename}:${ev.lineno}`);
  });
  window.addEventListener('unhandledrejection', (ev) => {
    diag.log('PROMISE', String(ev.reason || 'rejected'));
  });
  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'F9') {
      ev.preventDefault();
      diag.copy();
    }
  });

  function getAllPlayers() {
    if (mp.active && mp.players.length > 0) return mp.players;
    return state.player ? [state.player] : [];
  }

  function setMpStatus(msg, isError = false) {
    mpStatusMsg.textContent = msg;
    mpStatusMsg.classList.toggle('error', isError);
  }

  let mpWakeCheckTimer = null;
  let mpWakeGraceTimer = null;
  let mpServerOnline = false;

  function stopServerWakeCheck() {
    if (mpWakeCheckTimer) { clearInterval(mpWakeCheckTimer); mpWakeCheckTimer = null; }
    if (mpWakeGraceTimer) { clearTimeout(mpWakeGraceTimer); mpWakeGraceTimer = null; }
  }

  function startServerWakeCheck() {
    stopServerWakeCheck();
    mpServerOnline = false;
    const rawUrl = (mpServerInput.value || '').trim();
    const healthUrl = rawUrl.replace(/^wss:\/\//i, 'https://').replace(/^ws:\/\//i, 'http://').replace(/\/+$/, '') + '/health';

    mpServerBanner.classList.remove('online', 'offline');
    mpWakeText.textContent = 'VERIFICANDO SERVIDOR...';

    let isChecking = false;

    const markOnline = () => {
      if (mpServerOnline) return;
      mpServerOnline = true;
      stopServerWakeCheck();
      mpServerBanner.classList.remove('offline');
      mpServerBanner.classList.add('online');
      mpWakeText.textContent = 'SERVER ONLINE';
      window.sound.init();
      window.sound.playUpgrade();
    };

    const pingHealth = async () => {
      if (mpServerOnline || isChecking) return;
      isChecking = true;
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 3500);
      try {
        const res = await fetch(healthUrl, { cache: 'no-store', signal: ctrl.signal });
        clearTimeout(tid);
        if (res.ok) markOnline();
      } catch (err) {
        clearTimeout(tid);
        if (err && err.name !== 'AbortError') {
          try {
            const ctrl2 = new AbortController();
            const tid2 = setTimeout(() => ctrl2.abort(), 2500);
            const r2 = await fetch(healthUrl, { mode: 'no-cors', cache: 'no-store', signal: ctrl2.signal });
            clearTimeout(tid2);
            if (r2 && r2.type === 'opaque') markOnline();
          } catch (_) {}
        }
      } finally {
        isChecking = false;
      }
    };

    // Si en 500ms no respondió, mostrar mensaje simple de espera sin tiempos ni animaciones
    mpWakeGraceTimer = setTimeout(() => {
      if (!mpServerOnline) {
        mpWakeText.textContent = 'INICIANDO SERVIDOR, ESPERA UN MOMENTO...';
      }
    }, 500);

    pingHealth();
    mpWakeCheckTimer = setInterval(pingHealth, 1000);
  }

  mpServerInput.addEventListener('change', () => {
    if (state.mode === 'mp_lobby') startServerWakeCheck();
  });

  function openMpModal() {
    startScreen.classList.add('hidden');
    mpScreen.classList.remove('hidden');
    mpConnectView.classList.remove('hidden');
    mpLobbyView.classList.add('hidden');
    const isLocalHost = location.hostname === 'localhost' || location.hostname === '127.0.0.1' || /^192\.168\.|^10\.|^172\./.test(location.hostname);
    if (isLocalHost && location.host) {
      mpServerInput.value = `ws://${location.host}`;
      setMpStatus('Conectado al modo local. Crea una sala o únete con un código.');
    } else {
      mpServerInput.value = 'wss://super-kiuto-server.onrender.com';
      setMpStatus('Listo para jugar online. Crea una sala o únete con un código.');
    }
    state.mode = 'mp_lobby';
    startServerWakeCheck();
  }

  function closeMpModal() {
    stopServerWakeCheck();
    if (mp.ws) {
      try { mp.ws.send(JSON.stringify({ type: 'leave_room' })); } catch (_) {}
      try { mp.ws.close(); } catch (_) {}
      mp.ws = null;
    }
    mp.active = false;
    mp.isHost = false;
    mpScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    state.mode = 'menu';
    refreshGamepadFocus();
  }

  function renderMpSkinPills() {
    mpSkinPillsEl.innerHTML = '';
    SKIN_LIST.forEach((sk) => {
      const btn = document.createElement('button');
      btn.className = 'mp-skin-pill' + (state.selectedSkin === sk.id ? ' active' : '');
      btn.textContent = sk.name;
      btn.addEventListener('click', () => {
        state.selectedSkin = sk.id;
        renderMpSkinPills();
        if (mp.ws && mp.ws.readyState === 1) {
          mp.ws.send(JSON.stringify({ type: 'update_lobby_player', skin: sk.id }));
        }
      });
      mpSkinPillsEl.appendChild(btn);
    });
  }

  function renderMpRoster() {
    mpRoomCodeEl.textContent = mp.code || '----';
    mpRosterEl.innerHTML = '';
    const amHost = mp.myId === mp.hostId;
    mp.isHost = amHost;

    mp.roster.forEach((p) => {
      const slot = document.createElement('div');
      slot.className = 'mp-player-slot' + (p.ready || p.isHost ? ' ready' : '');
      const mini = document.createElement('canvas');
      mini.width = 16; mini.height = 16;
      const mg = mini.getContext('2d');
      mg.imageSmoothingEnabled = false;
      const sk = window.Sprites.skins[p.skin] || window.Sprites.skins.kiuto;
      mg.drawImage(sk.portrait, 0, 0);

      const info = document.createElement('div');
      info.className = 'mp-slot-info';
      const meTag = p.id === mp.myId ? ' (TÚ)' : '';
      const roleTag = p.isHost ? 'ANFITRIÓN' : (p.ready ? 'LISTO' : 'ESPERANDO');
      info.innerHTML = `<span>${p.name}${meTag}</span><span class="mp-slot-tag">${roleTag} • ${p.skin.toUpperCase()}</span>`;

      slot.appendChild(mini);
      slot.appendChild(info);
      mpRosterEl.appendChild(slot);
    });

    mpReadyBtn.classList.toggle('hidden', amHost);
    mpStartCampBtn.classList.toggle('hidden', !amHost);
    mpStartEndlessBtn.classList.toggle('hidden', !amHost);
    const me = mp.roster.find((p) => p.id === mp.myId);
    if (me) mpReadyBtn.textContent = me.ready ? 'NO LISTO' : 'LISTO';
    mpLobbyMsg.textContent = amHost
      ? `Comparte el código "${mp.code}" con tus amigos y pulsa INICIAR.`
      : 'Elige tu skin, pulsa LISTO y espera a que el anfitrión inicie la partida.';
  }

  function connectAndSend(actionPayload) {
    const url = mpServerInput.value.trim() || 'wss://super-kiuto-server.onrender.com';
    setMpStatus(url.includes('onrender.com')
      ? 'Conectando al servidor online... (puede tardar ~25s si estaba dormido)'
      : 'Conectando al servidor...');
    if (mp.ws) {
      try { mp.ws.close(); } catch (_) {}
    }
    const ws = new WebSocket(url);
    mp.ws = ws;
    diag.log('NET', `Connecting ${url} (${actionPayload.type})`);

    ws.onopen = () => {
      diag.log('NET', 'WS open');
      ws.send(JSON.stringify(actionPayload));
    };

    ws.onerror = () => {
      diag.log('ERR', 'WS error');
      setMpStatus('No se pudo conectar al servidor. Verifica la URL o inténtalo de nuevo.', true);
    };

    ws.onclose = (ev) => {
      diag.stats.wsCloses++;
      diag.log('NET', `WS close code=${ev.code} clean=${ev.wasClean}`);
      if (mp.active && state.mode !== 'menu' && state.mode !== 'mp_lobby') {
        showBanner('CONEXIÓN PERDIDA', 'El servidor o anfitrión se desconectó', 2.6);
      }
    };

    ws.onmessage = (ev) => {
      let msg;
      try { msg = JSON.parse(ev.data); } catch { return; }

      if (msg.type === 'error') {
        setMpStatus(msg.message || 'Error de sala.', true);
        return;
      }

      if (msg.type === 'room_joined' || msg.type === 'lobby_update') {
        stopServerWakeCheck();
        const prevHost = mp.hostId;
        mp.code = msg.code;
        if (msg.playerId) mp.myId = msg.playerId;
        mp.hostId = msg.hostId;
        mp.isHost = mp.myId === mp.hostId;
        mp.roster = msg.players || [];

        // Si ya estamos en partida y alguien salió/se desconectó:
        if (mp.active) {
          if (prevHost && prevHost !== msg.hostId) {
            returnToTitleMenu();
            showBanner('ANFITRIÓN DESCONECTADO', 'La partida finalizó porque salió el anfitrión.', 3.0);
            return;
          }
          const aliveIds = new Set(mp.roster.map((r) => r.id));
          mp.players = mp.players.filter((pl) => aliveIds.has(pl.id));
          for (const k of Object.keys(mp.remoteInputs)) {
            if (!aliveIds.has(k)) delete mp.remoteInputs[k];
          }
          for (const k of Object.keys(mp.upgradePicks)) {
            if (!aliveIds.has(k)) delete mp.upgradePicks[k];
          }
          if (mp.isHost && state.mode === 'upgrade') {
            checkAllPlayersPickedUpgrades();
          }
          return;
        }

        mpConnectView.classList.add('hidden');
        mpLobbyView.classList.remove('hidden');
        renderMpSkinPills();
        renderMpRoster();
        return;
      }

      if (msg.type === 'match_started') {
        mp.active = true;
        mp.roster = msg.players || mp.roster;
        hideMpWait();
        mpScreen.classList.add('hidden');
        gameoverScreen.classList.add('hidden');
        upgradeScreen.classList.add('hidden');
        hudEl.classList.remove('hidden');
        speedBtn.classList.toggle('hidden', !mp.isHost);
        if (mp.isHost) {
          resetGame(!!msg.endless);
        } else {
          // Cliente inicializa su estado visual y espera snapshots del host
          mp.players = mp.roster.map((r, idx) => createPlayer(r, idx));
          state.player = mp.players.find((p) => p.id === mp.myId) || mp.players[0];
          state.upgradeLevels = {};
          state.particles = [];
          state.afterimages = [];
          state.shockwaves = [];
          state.floatingTexts = [];
          state.lightningArcs = [];
          state.decals = [];
          renderBuildBar();
          state.mode = 'playing';
          window.sound.playMusic('world1');
        }
        return;
      }

      if (msg.type === 'player_input' && mp.isHost) {
        mp.remoteInputs[msg.playerId] = msg.input;
        return;
      }

      if (msg.type === 'upgrade_pick' && mp.isHost) {
        mp.upgradePicks[msg.playerId] = msg.upgradeId;
        checkAllPlayersPickedUpgrades();
        return;
      }

      if (msg.type === 'upgrade_open' && !mp.isHost) {
        const choices = (msg.choices || []).map((id) => ALL_UPGRADES.find((u) => u.id === id)).filter(Boolean);
        openClientUpgradeModal(msg.wasBoss, choices);
        return;
      }

      if (msg.type === 'game_event' && !mp.isHost) {
        handleMpClientEvent(msg);
        return;
      }

      if (msg.type === 'world_state' && !mp.isHost) {
        applyWorldSnapshot(msg);
      }
    };
  }

  if (mpCopyBtn) {
    mpCopyBtn.addEventListener('click', () => {
      if (!mp.code) return;
      const done = () => {
        mpCopyBtn.textContent = '¡COPIADO!';
        setTimeout(() => { mpCopyBtn.textContent = 'COPIAR'; }, 1400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(mp.code).then(done).catch(() => {
          const ta = document.createElement('textarea');
          ta.value = mp.code;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
          done();
        });
      } else {
        done();
      }
    });
  }

  mpCreateBtn.addEventListener('click', () => {
    window.sound.init();
    connectAndSend({
      type: 'create_room',
      name: mpNameInput.value.trim() || 'HOST',
      skin: state.selectedSkin,
    });
  });

  mpJoinBtn.addEventListener('click', () => {
    window.sound.init();
    const code = mpCodeInput.value.trim().toUpperCase();
    if (!code) { setMpStatus('Ingresa el código de 4 letras de la sala.', true); return; }
    connectAndSend({
      type: 'join_room',
      code,
      name: mpNameInput.value.trim() || 'JUGADOR',
      skin: state.selectedSkin,
    });
  });

  mpReadyBtn.addEventListener('click', () => {
    const me = mp.roster.find((p) => p.id === mp.myId);
    if (!me || !mp.ws) return;
    mp.ws.send(JSON.stringify({ type: 'update_lobby_player', ready: !me.ready }));
  });

  mpStartCampBtn.addEventListener('click', () => {
    if (mp.ws && mp.isHost) mp.ws.send(JSON.stringify({ type: 'start_match', endless: false }));
  });

  mpStartEndlessBtn.addEventListener('click', () => {
    if (mp.ws && mp.isHost) mp.ws.send(JSON.stringify({ type: 'start_match', endless: true }));
  });

  mpLeaveBtn.addEventListener('click', closeMpModal);
  mpBackBtn.addEventListener('click', closeMpModal);
  menuMpBtn.addEventListener('click', () => { window.sound.init(); openMpModal(); });

  function toggleFullscreen() {
    window.sound.init();
    const docEl = document.documentElement;
    const isFs = document.fullscreenElement || document.webkitFullscreenElement;
    if (!isFs) {
      const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
      if (req) {
        Promise.resolve(req.call(docEl)).then(() => {
          if (screen.orientation && screen.orientation.lock) {
            screen.orientation.lock('landscape').catch(() => {});
          }
        }).catch(() => {});
      }
    } else {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) exit.call(document);
    }
  }

  if (fullscreenBtn) fullscreenBtn.addEventListener('click', toggleFullscreen);
  if (titleFullscreenBtn) titleFullscreenBtn.addEventListener('click', toggleFullscreen);

  // ---- INSTALACIÓN AUTOMÁTICA PWA (SOLO MÓVIL) ----
  let deferredInstallPrompt = null;
  const isStandalonePWA =
    window.matchMedia('(display-mode: fullscreen)').matches ||
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  if (isStandalonePWA && installOverlay) {
    installOverlay.classList.add('dismissed');
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (titleInstallBtn && isTouchMobile && !isStandalonePWA) {
      titleInstallBtn.classList.remove('hidden');
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (installOverlay) installOverlay.classList.add('dismissed');
    if (titleInstallBtn) titleInstallBtn.classList.add('hidden');
  });

  async function triggerAppInstall() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const res = await deferredInstallPrompt.userChoice.catch(() => null);
      deferredInstallPrompt = null;
      if (res && res.outcome === 'accepted') {
        if (installOverlay) installOverlay.classList.add('dismissed');
        if (titleInstallBtn) titleInstallBtn.classList.add('hidden');
      }
    } else if (installHint) {
      const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
      installHint.textContent = isIOS
        ? 'En iPhone: toca Compartir (□↑) abajo y luego "Agregar a inicio".'
        : 'En Android: abre el menú (⋮) de tu navegador y toca "Instalar aplicación" o "Agregar a pantalla principal".';
      installHint.classList.remove('hidden');
    }
  }

  if (installAppBtn) installAppBtn.addEventListener('click', triggerAppInstall);
  if (titleInstallBtn) titleInstallBtn.addEventListener('click', triggerAppInstall);
  if (dismissInstallBtn) {
    dismissInstallBtn.addEventListener('click', () => {
      if (installOverlay) installOverlay.classList.add('dismissed');
    });
  }

  speedBtn.addEventListener('click', toggleSpeed2x);
  audioBtn.addEventListener('click', openAudioModal);
  startAudioBtn.addEventListener('click', openAudioModal);
  closeAudioBtn.addEventListener('click', closeAudioModal);
  pauseExitBtn.addEventListener('click', returnToTitleMenu);
  menuCampaignBtn.addEventListener('click', () => { window.sound.init(); openSkinSelector(false); });
  menuEndlessBtn.addEventListener('click', () => { window.sound.init(); openSkinSelector(true); });
  menuControlsBtn.addEventListener('click', () => { window.sound.init(); openControlsModal(); });
  closeControlsBtn.addEventListener('click', closeControlsModal);
  skinBackBtn.addEventListener('click', closeSkinSelector);
  skinPlayBtn.addEventListener('click', launchGameWithSelectedSkin);
  endMenuBtn.addEventListener('click', returnToTitleMenu);

  // ---- INPUT (TECLADO, MOUSE Y CONTROL DE XBOX COMPLETO) ----
  const keys = {};
  const mouse = { x: W / 2, y: H / 2, down: false };
  const gpState = {
    moveX: 0, moveY: 0, shoot: false, dash: false,
    prevLB: false, prevStart: false,
    prevA: false, prevB: false, prevX: false, prevY: false,
    prevUp: false, prevDown: false, prevLeft: false, prevRight: false,
    navRepeatTimer: 0,
  };

  // ---- CONTROLES TÁCTILES MULTI-TOUCH (SOLO MÓVIL, CON AUTO-AIM AUTOMÁTICO) ----
  const touchState = {
    moveX: 0, moveY: 0,
    shooting: false,
    dash: false,
  };

  if (isTouchMobile) {
    // Desbloquear Web Audio en el primer toque en iOS/Android
    window.addEventListener('touchstart', () => {
      window.sound.init();
    }, { passive: true, once: true });

    function bindTouchStick(zoneEl, baseEl, knobEl, onMove) {
      let activeId = null;
      const maxDist = 36;

      function updateFromTouch(t) {
        const rect = baseEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        let dx = t.clientX - cx;
        let dy = t.clientY - cy;
        const d = Math.hypot(dx, dy);
        if (d > maxDist) {
          dx = (dx / d) * maxDist;
          dy = (dy / d) * maxDist;
        }
        knobEl.style.transform = `translate(${dx}px, ${dy}px)`;
        onMove(dx / maxDist, dy / maxDist, d > 6);
      }

      zoneEl.addEventListener('touchstart', (e) => {
        e.preventDefault();
        window.sound.init();
        if (activeId === null && e.changedTouches.length > 0) {
          const t = e.changedTouches[0];
          activeId = t.identifier;
          updateFromTouch(t);
        }
      }, { passive: false });

      zoneEl.addEventListener('touchmove', (e) => {
        e.preventDefault();
        for (let i = 0; i < e.changedTouches.length; i++) {
          if (e.changedTouches[i].identifier === activeId) {
            updateFromTouch(e.changedTouches[i]);
            break;
          }
        }
      }, { passive: false });

      const endStick = (e) => {
        for (let i = 0; i < e.changedTouches.length; i++) {
          if (e.changedTouches[i].identifier === activeId) {
            activeId = null;
            knobEl.style.transform = 'translate(0px, 0px)';
            onMove(0, 0, false);
            break;
          }
        }
      };
      zoneEl.addEventListener('touchend', endStick, { passive: false });
      zoneEl.addEventListener('touchcancel', endStick, { passive: false });
    }

    bindTouchStick(touchMoveZone, touchMoveBase, touchMoveKnob, (nx, ny, active) => {
      touchState.moveX = active ? nx : 0;
      touchState.moveY = active ? ny : 0;
    });

    touchShootBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      window.sound.init();
      touchState.shooting = true;
    }, { passive: false });
    const endShoot = () => { touchState.shooting = false; };
    touchShootBtn.addEventListener('touchend', endShoot, { passive: true });
    touchShootBtn.addEventListener('touchcancel', endShoot, { passive: true });

    touchDashBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      window.sound.init();
      touchState.dash = true;
    }, { passive: false });

    const endDash = () => { touchState.dash = false; };
    touchDashBtn.addEventListener('touchend', endDash, { passive: true });
    touchDashBtn.addEventListener('touchcancel', endDash, { passive: true });
  }

  const gpMenu = {
    startIdx: 0,
    skinIdx: 0,
    upgradeIdx: 0,
    audioIdx: 0,
    endIdx: 0,
    lockTimer: 0,
  };

  const titleMenuBtns = [menuCampaignBtn, menuEndlessBtn, menuMpBtn, menuControlsBtn, startAudioBtn];

  function getAudioMenuEls() {
    const els = [
      masterSlider.closest('.slider-group'),
      musicSlider.closest('.slider-group'),
      sfxSlider.closest('.slider-group'),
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
    if (!controlsModal.classList.contains('hidden')) {
      closeControlsBtn.classList.add('gp-focus');
      return;
    }
    if (state.mode === 'menu') {
      if (titleMenuBtns[gpMenu.startIdx]) titleMenuBtns[gpMenu.startIdx].classList.add('gp-focus');
    } else if (state.mode === 'skin') {
      const cards = skinGridEl.querySelectorAll('.skin-card');
      if (cards[gpMenu.skinIdx]) cards[gpMenu.skinIdx].classList.add('gp-focus');
    } else if (state.mode === 'upgrade') {
      const cards = upgradeCardsEl.querySelectorAll('.upgrade-card');
      if (cards[gpMenu.upgradeIdx]) cards[gpMenu.upgradeIdx].classList.add('gp-focus');
    } else if (state.mode === 'gameover' || state.mode === 'victory') {
      const btns = endlessBtn.classList.contains('hidden') ? [restartBtn, endMenuBtn] : [restartBtn, endlessBtn, endMenuBtn];
      gpMenu.endIdx = Math.min(gpMenu.endIdx, btns.length - 1);
      if (btns[gpMenu.endIdx]) btns[gpMenu.endIdx].classList.add('gp-focus');
    }
  }

  function adjustSlider(sliderEl, delta) {
    const next = clamp(parseInt(sliderEl.value, 10) + delta, 0, 100);
    sliderEl.value = String(next);
    sliderEl.dispatchEvent(new Event('input'));
  }

  function pollGamepad(dt) {
    if (gpMenu.lockTimer > 0) gpMenu.lockTimer = Math.max(0, gpMenu.lockTimer - dt);
    if (gpState.navRepeatTimer > 0) gpState.navRepeatTimer = Math.max(0, gpState.navRepeatTimer - dt);

    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    let gp = null;
    for (let i = 0; i < pads.length; i++) {
      if (pads[i] && pads[i].connected) { gp = pads[i]; break; }
    }
    if (!gp) {
      gpState.moveX = 0; gpState.moveY = 0; gpState.shoot = false; gpState.dash = false;
      return;
    }

    const btn = (idx) => !!(gp.buttons[idx] && (gp.buttons[idx].pressed || gp.buttons[idx].value > 0.25));
    const dz = 0.22;

    // Left stick + D-pad movement
    const ax0 = gp.axes[0] || 0;
    const ax1 = gp.axes[1] || 0;
    let lx = Math.abs(ax0) > dz ? ax0 : 0;
    let ly = Math.abs(ax1) > dz ? ax1 : 0;
    if (btn(14)) lx = -1;
    if (btn(15)) lx = 1;
    if (btn(12)) ly = -1;
    if (btn(13)) ly = 1;
    gpState.moveX = lx;
    gpState.moveY = ly;

    // Right stick aiming
    const rx = Math.abs(gp.axes[2] || 0) > dz ? gp.axes[2] : 0;
    const ry = Math.abs(gp.axes[3] || 0) > dz ? gp.axes[3] : 0;
    if ((rx !== 0 || ry !== 0) && state.player) {
      mouse.x = state.player.x + rx * 80;
      mouse.y = state.player.y + ry * 80;
    }

    // Combat triggers
    gpState.shoot = state.mode === 'playing' && (btn(7) || btn(2)); // RT or X
    gpState.dash = state.mode === 'playing' && (btn(6) || btn(0));  // LT or A

    const curLB = btn(4);
    const curStart = btn(9);
    const curA = btn(0);
    const curB = btn(1);
    const curX = btn(2);
    const curY = btn(3);
    const curUp = btn(12) || ax1 < -0.55;
    const curDown = btn(13) || ax1 > 0.55;
    const curLeft = btn(14) || ax0 < -0.55;
    const curRight = btn(15) || ax0 > 0.55;

    const navUp = curUp && (!gpState.prevUp || gpState.navRepeatTimer <= 0);
    const navDown = curDown && (!gpState.prevDown || gpState.navRepeatTimer <= 0);
    const navLeft = curLeft && (!gpState.prevLeft || gpState.navRepeatTimer <= 0);
    const navRight = curRight && (!gpState.prevRight || gpState.navRepeatTimer <= 0);
    if (navUp || navDown || navLeft || navRight) {
      gpState.navRepeatTimer = (!gpState.prevUp && !gpState.prevDown && !gpState.prevLeft && !gpState.prevRight) ? 0.28 : 0.14;
    }

    // LB: 1.5x Speed Toggle (en juego)
    if (curLB && !gpState.prevLB && state.mode === 'playing') {
      window.sound.init();
      toggleSpeed2x();
    }
    // Start button: Start / Pausa & Audio
    if (curStart && !gpState.prevStart && gpMenu.lockTimer <= 0) {
      window.sound.init();
      if (!audioModal.classList.contains('hidden')) {
        closeAudioModal();
      } else if (!controlsModal.classList.contains('hidden')) {
        closeControlsModal();
      } else if (state.mode === 'menu') {
        titleMenuBtns[gpMenu.startIdx].click();
      } else if (state.mode === 'skin') {
        launchGameWithSelectedSkin();
      } else if (state.mode === 'playing') {
        openAudioModal();
      } else if (state.mode === 'gameover' || state.mode === 'victory') {
        restartBtn.click();
      }
    }

    // ---- NAVEGACIÓN DE MENÚS CON CONTROL DE XBOX ----
    if (gpMenu.lockTimer <= 0) {
      // 1. Modal de Opciones de Audio / Pausa
      if (!audioModal.classList.contains('hidden')) {
        const aEls = getAudioMenuEls();
        if (navUp) {
          gpMenu.audioIdx = (gpMenu.audioIdx - 1 + aEls.length) % aEls.length;
          refreshGamepadFocus();
        } else if (navDown) {
          gpMenu.audioIdx = (gpMenu.audioIdx + 1) % aEls.length;
          refreshGamepadFocus();
        } else if (navLeft || navRight) {
          const step = navRight ? 5 : -5;
          if (gpMenu.audioIdx === 0) adjustSlider(masterSlider, step);
          else if (gpMenu.audioIdx === 1) adjustSlider(musicSlider, step);
          else if (gpMenu.audioIdx === 2) adjustSlider(sfxSlider, step);
        }
        if (curA && !gpState.prevA) {
          window.sound.init();
          const curEl = aEls[gpMenu.audioIdx];
          if (gpMenu.audioIdx === 3) {
            crtToggle.checked = !crtToggle.checked;
            crtToggle.dispatchEvent(new Event('change'));
          } else if (curEl === muteAllBtn) {
            muteAllBtn.click();
          } else if (curEl === pauseExitBtn) {
            returnToTitleMenu();
          } else if (curEl === closeAudioBtn) {
            closeAudioModal();
          }
        }
        if (curB && !gpState.prevB) {
          closeAudioModal();
        }
      }
      // 1b. Modal de Controles
      else if (!controlsModal.classList.contains('hidden')) {
        if ((curA && !gpState.prevA) || (curB && !gpState.prevB)) {
          closeControlsModal();
        }
      }
      // 2. Pantalla de Título (Portada SNES)
      else if (state.mode === 'menu') {
        if (navUp) {
          gpMenu.startIdx = (gpMenu.startIdx - 1 + titleMenuBtns.length) % titleMenuBtns.length;
          refreshGamepadFocus();
          window.sound.playHit(false);
        } else if (navDown) {
          gpMenu.startIdx = (gpMenu.startIdx + 1) % titleMenuBtns.length;
          refreshGamepadFocus();
          window.sound.playHit(false);
        }
        if (curA && !gpState.prevA) {
          window.sound.init();
          titleMenuBtns[gpMenu.startIdx].click();
        }
      }
      // 2b. Selector de Skins (Grilla 5x2)
      else if (state.mode === 'skin') {
        const total = SKIN_LIST.length;
        let moved = false;
        if (navLeft)  { gpMenu.skinIdx = (gpMenu.skinIdx - 1 + total) % total; moved = true; }
        if (navRight) { gpMenu.skinIdx = (gpMenu.skinIdx + 1) % total; moved = true; }
        if (navUp)    { gpMenu.skinIdx = (gpMenu.skinIdx - 5 + total) % total; moved = true; }
        if (navDown)  { gpMenu.skinIdx = (gpMenu.skinIdx + 5) % total; moved = true; }
        if (moved) {
          state.selectedSkin = SKIN_LIST[gpMenu.skinIdx].id;
          renderSkinGrid();
          refreshGamepadFocus();
          window.sound.playHit(false);
        }
        if (curA && !gpState.prevA) {
          launchGameWithSelectedSkin();
        }
        if (curB && !gpState.prevB) {
          closeSkinSelector();
        }
      }
      // 3. Modal de Selección de Mejoras (D-Pad/Stick + A, o atajos X / Y / B)
      else if (state.mode === 'upgrade') {
        const count = state.currentUpgradeChoices.length;
        if (count > 0) {
          if (navLeft || navUp) {
            gpMenu.upgradeIdx = (gpMenu.upgradeIdx - 1 + count) % count;
            refreshGamepadFocus();
            window.sound.playHit(false);
          } else if (navRight || navDown) {
            gpMenu.upgradeIdx = (gpMenu.upgradeIdx + 1) % count;
            refreshGamepadFocus();
            window.sound.playHit(false);
          }
          if (curA && !gpState.prevA && state.currentUpgradeChoices[gpMenu.upgradeIdx]) {
            applyUpgrade(state.currentUpgradeChoices[gpMenu.upgradeIdx]);
          } else if (curX && !gpState.prevX && state.currentUpgradeChoices[0]) {
            applyUpgrade(state.currentUpgradeChoices[0]);
          } else if (curY && !gpState.prevY && state.currentUpgradeChoices[1]) {
            applyUpgrade(state.currentUpgradeChoices[1]);
          } else if (curB && !gpState.prevB && state.currentUpgradeChoices[2]) {
            applyUpgrade(state.currentUpgradeChoices[2]);
          }
        }
      }
      // 4. Pantalla de Fin / Victoria
      else if (state.mode === 'gameover' || state.mode === 'victory') {
        const btns = endlessBtn.classList.contains('hidden') ? [restartBtn, endMenuBtn] : [restartBtn, endlessBtn, endMenuBtn];
        if (navLeft || navUp) {
          gpMenu.endIdx = (gpMenu.endIdx - 1 + btns.length) % btns.length;
          refreshGamepadFocus();
        } else if (navRight || navDown) {
          gpMenu.endIdx = (gpMenu.endIdx + 1) % btns.length;
          refreshGamepadFocus();
        }
        if (curA && !gpState.prevA && btns[gpMenu.endIdx]) {
          window.sound.init();
          btns[gpMenu.endIdx].click();
        }
      }
    }

    gpState.prevLB = curLB;
    gpState.prevStart = curStart;
    gpState.prevA = curA;
    gpState.prevB = curB;
    gpState.prevX = curX;
    gpState.prevY = curY;
    gpState.prevUp = curUp;
    gpState.prevDown = curDown;
    gpState.prevLeft = curLeft;
    gpState.prevRight = curRight;
  }

  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    keys[k] = true;
    if (e.code === 'Space') {
      keys['space'] = true;
      if (state.mode === 'playing') e.preventDefault();
    }
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys['shift'] = true;

    if (k === 't') toggleSpeed2x();

    if (k === 'o' || e.code === 'Escape') {
      if (!audioModal.classList.contains('hidden')) {
        closeAudioModal();
      } else if (!controlsModal.classList.contains('hidden')) {
        closeControlsModal();
      } else if (state.mode === 'skin') {
        closeSkinSelector();
      } else if (state.mode === 'playing' || state.mode === 'menu') {
        openAudioModal();
      }
    }
    if (state.mode === 'menu' && audioModal.classList.contains('hidden') && controlsModal.classList.contains('hidden')) {
      if (k === 'arrowup' || k === 'w') {
        gpMenu.startIdx = (gpMenu.startIdx - 1 + titleMenuBtns.length) % titleMenuBtns.length;
        refreshGamepadFocus();
      } else if (k === 'arrowdown' || k === 's') {
        gpMenu.startIdx = (gpMenu.startIdx + 1) % titleMenuBtns.length;
        refreshGamepadFocus();
      } else if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        titleMenuBtns[gpMenu.startIdx].click();
      }
    } else if (state.mode === 'skin') {
      const total = SKIN_LIST.length;
      let moved = false;
      if (k === 'arrowleft' || k === 'a')  { gpMenu.skinIdx = (gpMenu.skinIdx - 1 + total) % total; moved = true; }
      if (k === 'arrowright' || k === 'd') { gpMenu.skinIdx = (gpMenu.skinIdx + 1) % total; moved = true; }
      if (k === 'arrowup' || k === 'w')    { gpMenu.skinIdx = (gpMenu.skinIdx - 5 + total) % total; moved = true; }
      if (k === 'arrowdown' || k === 's')  { gpMenu.skinIdx = (gpMenu.skinIdx + 5) % total; moved = true; }
      if (moved) {
        state.selectedSkin = SKIN_LIST[gpMenu.skinIdx].id;
        renderSkinGrid();
        refreshGamepadFocus();
      } else if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        launchGameWithSelectedSkin();
      }
    }
    if (k === 'm') {
      window.sound.init();
      const muted = window.sound.toggleMute();
      muteAllBtn.textContent = muted ? 'ACTIVAR SONIDO' : 'SILENCIAR TODO';
      audioBtn.textContent = muted ? 'MUDO' : 'AUDIO';
    }
    if (state.mode === 'upgrade' && (k === '1' || k === '2' || k === '3')) {
      const idx = parseInt(k, 10) - 1;
      if (state.currentUpgradeChoices[idx]) applyUpgrade(state.currentUpgradeChoices[idx]);
    }
  });

  window.addEventListener('keyup', (e) => {
    const k = e.key.toLowerCase();
    keys[k] = false;
    if (e.code === 'Space') keys['space'] = false;
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys['shift'] = false;
  });

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * W;
    mouse.y = ((e.clientY - rect.top) / rect.height) * H;
  });

  canvas.addEventListener('mousedown', (e) => {
    if (e.button === 0) {
      mouse.down = true;
      window.sound.init();
    }
  });
  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) mouse.down = false;
  });

  // ---- UTILS ----
  const rand = (min, max) => Math.random() * (max - min) + min;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);

  // ---- 6 MUNDOS x 5 HABITACIONES = 30 NIVELES ----
  const ROOMS_PER_WORLD = 5; // 4 salas normales + 1 jefe
  const WORLDS = [
    {
      id: 1,
      name: 'CASA DEL STREAM',
      rooms: ['CUARTO DE STREAM', 'PASILLO DE LATAS', 'CLÓSET MALDITO', 'BALCÓN DE BASURA', 'GUARIDA DE LA MADRE'],
      music: 'world1',
      bossType: 'boss1',
      bossName: 'MADRE CUCARACHA',
      bossBars: 3,
      obstacles: [
        { x: 175, y: WALL + 2, w: 130, h: 28, type: 'desk' },
        { x: WALL + 4, y: H - WALL - 54, w: 68, h: 50, type: 'bed' },
      ],
    },
    {
      id: 2,
      name: 'COCINA MOHOSA',
      rooms: ['ENTRADA ALACENA', 'BARRA DE GRASA', 'PANTANO DEL FREGADERO', 'CONGELADOR SUCIO', 'TRONO DE GRASA'],
      music: 'world2',
      bossType: 'boss2',
      bossName: 'REY GRASA',
      bossBars: 4,
      obstacles: [
        { x: 165, y: WALL + 2, w: 150, h: 26, type: 'sink' },
        { x: W - WALL - 44, y: WALL + 2, w: 40, h: 44, type: 'fridge' },
        { x: 195, y: 125, w: 90, h: 24, type: 'island' },
      ],
    },
    {
      id: 3,
      name: 'ÁTICO COLMENA',
      rooms: ['ESCALERA DEL ÁTICO', 'PASILLO DE TELARAÑAS', 'CÁMARA DE HUEVOS', 'ANTESALA DEL TRONO', 'CIUDADELA PRIME'],
      music: 'world3',
      bossType: 'boss3',
      bossName: 'EMPERADOR PRIME',
      bossBars: 5,
      obstacles: [
        { x: 96, y: 84, w: 28, h: 28, type: 'pillar' },
        { x: W - 124, y: 84, w: 28, h: 28, type: 'pillar' },
        { x: 96, y: H - 112, w: 28, h: 28, type: 'pillar' },
        { x: W - 124, y: H - 112, w: 28, h: 28, type: 'pillar' },
      ],
    },
    {
      id: 4,
      name: 'CIUDADELA DE CENIZA',
      rooms: ['UMBRAL DE CENIZA', 'OSARIO MALDITO', 'PUENTE DEL ABISMO', 'HOGUERA APAGADA', 'TRONO DE CENIZA'],
      music: 'world4',
      bossType: 'boss4',
      bossName: 'SEÑOR DE LA CENIZA',
      bossBars: 5,
      obstacles: [
        { x: 112, y: 82, w: 26, h: 26, type: 'cinderPillar' },
        { x: W - 138, y: 82, w: 26, h: 26, type: 'cinderPillar' },
        { x: 112, y: H - 108, w: 26, h: 26, type: 'cinderPillar' },
        { x: W - 138, y: H - 108, w: 26, h: 26, type: 'cinderPillar' },
      ],
    },
    {
      id: 5,
      name: 'CIUDADELA DE HIELO',
      rooms: ['ATRIO HELADO', 'FORJA DE ESCARCHA', 'ALTAR DE RUNAS', 'SALÓN DEL REY', 'TRONO DE ESCARCHA'],
      music: 'world5',
      bossType: 'boss5',
      bossName: 'REY EXÁNIME',
      bossBars: 5,
      obstacles: [
        { x: 196, y: 66, w: 88, h: 20, type: 'iceAltar' },
        { x: 88, y: 128, w: 26, h: 32, type: 'icePillar' },
        { x: W - 114, y: 128, w: 26, h: 32, type: 'icePillar' },
      ],
    },
    {
      id: 6,
      name: 'NÚCLEO DEL VACÍO',
      rooms: ['GRIETAS DEL VACÍO', 'ALTAR DEL OJO', 'LABERINTO ABISAL', 'CORAZÓN CORRUPTO', 'ABISMO ETERNO'],
      music: 'world6',
      bossType: 'boss6',
      bossName: 'DIOS DEL ENJAMBRE',
      bossBars: 6,
      obstacles: [
        { x: 96, y: 84, w: 26, h: 26, type: 'voidMonolith' },
        { x: W - 122, y: 84, w: 26, h: 26, type: 'voidMonolith' },
        { x: 96, y: H - 110, w: 26, h: 26, type: 'voidMonolith' },
        { x: W - 122, y: H - 110, w: 26, h: 26, type: 'voidMonolith' },
      ],
    },
    {
      id: 7,
      name: 'TEMPLO DEL FUEGO NEGRO',
      rooms: ['PUENTE DE MAGMA', 'FORJA DEL NÚCLEO', 'CRÁTER DEL SEÑOR', 'ALTAR DE BRASAS', 'NÚCLEO DE MAGMA'],
      music: 'world7',
      bossType: 'boss7',
      bossName: 'RAGNAROS CUCARACHO',
      bossBars: 5,
      obstacles: [
        { x: 112, y: 84, w: 26, h: 26, type: 'cinderPillar' },
        { x: W - 138, y: 84, w: 26, h: 26, type: 'cinderPillar' },
        { x: 112, y: H - 110, w: 26, h: 26, type: 'cinderPillar' },
        { x: W - 138, y: H - 110, w: 26, h: 26, type: 'cinderPillar' },
      ],
    },
    {
      id: 8,
      name: 'CIUDADELA DE LA LEGIÓN',
      rooms: ['PORTAL VIL', 'PASILLO DEMONÍACO', 'ALTAR DE ALMAS', 'TORRE DEL CAOS', 'CUMBRE DE ARGUS'],
      music: 'world8',
      bossType: 'boss8',
      bossName: 'ARCHIMONDE DEL ENJAMBRE',
      bossBars: 6,
      obstacles: [
        { x: 196, y: 66, w: 88, h: 20, type: 'felAltar' },
        { x: 88, y: 128, w: 26, h: 30, type: 'felPillar' },
        { x: W - 114, y: 128, w: 26, h: 30, type: 'felPillar' },
      ],
    },
    {
      id: 9,
      name: 'TRONO DEL TITÁN CAÍDO',
      rooms: ['SALÓN ESTELAR', 'FORJA CÓSMICA', 'CRUCE DEL DESTINO', 'ANTESALA DEL TITÁN', 'TRONO DEL TITÁN'],
      music: 'world9',
      bossType: 'boss9',
      bossName: 'TITÁN SARGENTO',
      bossBars: 6,
      obstacles: [
        { x: 96, y: 84, w: 26, h: 26, type: 'titanPillar' },
        { x: W - 122, y: 84, w: 26, h: 26, type: 'titanPillar' },
        { x: 96, y: H - 110, w: 26, h: 26, type: 'titanPillar' },
        { x: W - 122, y: H - 110, w: 26, h: 26, type: 'titanPillar' },
      ],
    },
  ];

  const SPAWN_POINTS = [
    { x: WALL + 6, y: 92 },
    { x: WALL + 6, y: 178 },
    { x: W - WALL - 6, y: 92 },
    { x: W - WALL - 6, y: 178 },
    { x: 105, y: WALL + 6 },
    { x: 375, y: WALL + 6 },
    { x: 155, y: H - WALL - 6 },
    { x: 325, y: H - WALL - 6 },
  ];

  const BAR_COLORS = [
    '#ff3859', // Bar 1 (Final - Crimson)
    '#ff9f1c', // Bar 2 (Amber)
    '#38d968', // Bar 3 (Emerald)
    '#b54cff', // Bar 4 (Royal Purple)
    '#38c9ff', // Bar 5+ (Endless Cyan)
  ];

  // Decorative clutter per world
  const clutter = [];
  function generateClutter(worldId) {
    clutter.length = 0;
    const types = worldId === 1 ? ['can', 'cup', 'pizza'] : worldId === 2 ? ['can', 'pizza', 'can'] : ['can', 'cup'];
    const spots = [
      [154, 34], [316, 36], [420, 42], [430, 224], [38, 42], [96, 232], [390, 236], [140, 238],
    ];
    for (let i = 0; i < spots.length; i++) {
      clutter.push({
        x: spots[i][0],
        y: spots[i][1],
        type: types[i % types.length],
      });
    }
  }

  // Catálogo de Mejoras con Niveles (13 mejoras en español)
  const UPGRADES = [
    {
      id: 'raidaura', icon: '🛡️', title: 'ESCUDO AURA RAID', tag: 'DEFENSA', maxLevel: 5,
      desc: 'Anillo de Raid a tu alrededor que daña cucarachas cercanas y bloquea proyectiles.',
      apply: (p) => { p.raidAura += 1; },
    },
    {
      id: 'orbitals', icon: '🥫', title: 'LATAS ORBITALES', tag: 'DEFENSA', maxLevel: 5,
      desc: '+1 lata de Raid girando a tu alrededor que empuja y aplasta cucarachas.',
      apply: (p) => { p.orbitals += 1; },
    },
    {
      id: 'lightning', icon: '🌩️', title: 'RAYO EN CADENA', tag: 'ELEMENTO', maxLevel: 4,
      desc: '+22% prob. de lanzar rayos 16-bit que saltan entre cucarachas cercanas.',
      apply: (p) => { p.chainLightning += 1; },
    },
    {
      id: 'frost', icon: '❄️', title: 'SPRAY CONGELANTE', tag: 'ELEMENTO', maxLevel: 4,
      desc: 'Tus tiros ralentizan cucarachas y hacen +15% daño extra por nivel.',
      apply: (p) => { p.frostLevel += 1; },
    },
    {
      id: 'multishot', icon: '🔫', title: 'DOBLE BOQUILLA', tag: 'ARMA', maxLevel: 4,
      desc: '+1 proyectil de Raid por disparo (ligero balance de daño por tiro).',
      apply: (p) => { p.multishot += 1; p.damage = Math.max(10, Math.round(p.damage * 0.85)); },
    },
    {
      id: 'firerate', icon: '⚡', title: 'GATILLO TURBO', tag: 'ARMA', maxLevel: 5,
      desc: '+15% velocidad de disparo para rociar sin parar.',
      apply: (p) => { p.fireRate *= 1.15; },
    },
    {
      id: 'damage', icon: '☠️', title: 'RAID INDUSTRIAL', tag: 'ARMA', maxLevel: 5,
      desc: '+20% daño por bala y mayor empuje contra cucarachas.',
      apply: (p) => { p.damage = Math.round(p.damage * 1.2); p.bulletSize = Math.min(5, p.bulletSize + 0.35); },
    },
    {
      id: 'pierce', icon: '🎯', title: 'CHORRO PERFORANTE', tag: 'ARMA', maxLevel: 4,
      desc: 'Los disparos atraviesan +1 cucaracha adicional.',
      apply: (p) => { p.pierce += 1; },
    },
    {
      id: 'drpepper', icon: '🥤', title: 'IMPULSO DR PEPPER', tag: 'MOVILIDAD', maxLevel: 5,
      desc: '+12% velocidad de movimiento y 16% menos enfriamiento del Dash.',
      apply: (p) => { p.speed *= 1.12; p.dashCooldown *= 0.84; },
    },
    {
      id: 'dashnova', icon: '💥', title: 'NOVA DE DASH', tag: 'HABILIDAD', maxLevel: 4,
      desc: 'Al hacer Dash liberas una onda expansiva que daña a los enemigos cercanos.',
      apply: (p) => { p.dashNova += 1; },
    },
    {
      id: 'lifesteal', icon: '🩸', title: 'RAID VAMPÍRICO', tag: 'CURACIÓN', maxLevel: 4,
      desc: 'Robo de vida: +2 HP al matar y +1 HP cada 8 impactos a jefes (acumulable).',
      apply: (p) => { p.lifeSteal += 1; p.maxHp += 10; p.hp = Math.min(p.maxHp, p.hp + 20); },
    },
    {
      id: 'crit', icon: '🔥', title: 'CRÍTICOS KIUTO', tag: 'ARMA', maxLevel: 5,
      desc: '+13% probabilidad de golpe crítico (2.0x de daño).',
      apply: (p) => { p.critChance = Math.min(0.75, p.critChance + 0.13); },
    },
    {
      id: 'explosive', icon: '💣', title: 'ESPUMA EXPLOSIVA', tag: 'ÁREA', maxLevel: 4,
      desc: '+22% prob. de que tus disparos exploten en área tóxica.',
      apply: (p) => { p.explosiveChance = Math.min(1, p.explosiveChance + 0.22); },
    },
  ];

  // Reliquias Únicas de Jefe (solo aparecen al derrotar un Jefe!)
  const BOSS_RELICS = [
    {
      id: 'drone', icon: '🤖', title: 'DRON CENTINELA', tag: 'RELIQUIA JEFE', maxLevel: 3,
      desc: '+1 Dron automático que orbita a tu lado y dispara solo al enemigo más cercano.',
      apply: (p) => { p.drones = (p.drones || 0) + 1; },
    },
    {
      id: 'ricochet', icon: '🔁', title: 'BALAS REBOTANTES', tag: 'RELIQUIA JEFE', maxLevel: 2,
      desc: 'Tus balas rebotan +2 veces en paredes y obstáculos + 15% más daño.',
      apply: (p) => { p.ricochet = (p.ricochet || 0) + 2; p.damage = Math.round(p.damage * 1.15); },
    },
    {
      id: 'laser_gun', icon: '⚡', title: 'CAÑÓN DE PLASMA', tag: 'RELIQUIA JEFE', maxLevel: 2,
      desc: 'Cambia tus tiros a plasma cian: +35% vel. de bala, +2 perforación y +25% daño.',
      apply: (p) => { p.laserWeapon = (p.laserWeapon || 0) + 1; p.bulletSpeed *= 1.35; p.pierce += 2; p.damage = Math.round(p.damage * 1.25); },
    },
    {
      id: 'nuke_rounds', icon: '☢️', title: 'MUNICIÓN NUCLEAR', tag: 'RELIQUIA JEFE', maxLevel: 2,
      desc: '+35% prob. de explosión en área masiva y +30% daño por bala.',
      apply: (p) => { p.explosiveChance = Math.min(1, p.explosiveChance + 0.35); p.damage = Math.round(p.damage * 1.3); },
    },
    {
      id: 'blood_pact', icon: '🩸', title: 'PACTO DE SANGRE', tag: 'RELIQUIA JEFE', maxLevel: 2,
      desc: '+2 Robo de Vida, +20% cadencia de disparo, +12% velocidad y +35 Vida Máx.',
      apply: (p) => { p.lifeSteal += 2; p.fireRate *= 1.2; p.speed *= 1.12; p.maxHp += 35; p.hp = Math.min(p.maxHp, p.hp + 35); },
    },
    {
      id: 'storm_core', icon: '🌩️', title: 'NÚCLEO DE TORMENTA', tag: 'RELIQUIA JEFE', maxLevel: 2,
      desc: '+2 Rayo en Cadena y cada 4 disparos lanza un rayo automático al enemigo más cercano.',
      apply: (p) => { p.chainLightning += 2; p.stormCore = (p.stormCore || 0) + 1; },
    },
  ];
  const ALL_UPGRADES = [...UPGRADES, ...BOSS_RELICS];

  // ---- GAME STATE ----
  const state = {
    mode: 'menu', // menu | skin | playing | paused | upgrade | gameover | victory
    selectedSkin: 'kiuto',
    pendingEndless: false,
    startedEndless: false,
    worldIdx: 0,  // 0, 1, 2
    stageInWorld: 1, // 1, 2, 3 (3 = Boss!)
    endlessLoop: 0,
    score: 0,
    kills: 0,
    combo: 0,
    comboTimer: 0,
    shake: 0,
    time: 0,
    hitStop: 0,
    bannerTimer: 0,
    spawnQueue: [],
    spawnTimer: 0,
    currentUpgradeChoices: [],
    player: null,
    enemies: [],
    bullets: [],
    enemyBullets: [],
    hazards: [],     // toxic grease puddles
    mortars: [],     // telegraphed falling acid/grease bombs
    lasers: [],      // Emperor Prime telegraphed plasma beams
    bossClones: [],  // Holographic / Void boss clones
    raidZone: null,  // WoW Raid mechanic zone (soak or break_shield)
    pickups: [],     // random health drops
    lightningArcs: [], // visual chain lightning bolts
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
    return WORLDS[state.worldIdx % WORLDS.length];
  }

  function totalStageNumber() {
    return state.endlessLoop * (WORLDS.length * ROOMS_PER_WORLD) + state.worldIdx * ROOMS_PER_WORLD + state.stageInWorld;
  }

  function createPlayer(rosterInfo = null, idx = 0) {
    const spreadX = mp.active ? (idx - (mp.roster.length - 1) / 2) * 28 : 0;
    return {
      id: rosterInfo ? rosterInfo.id : 'local',
      name: rosterInfo ? rosterInfo.name : 'KIUTO',
      skin: rosterInfo ? rosterInfo.skin : state.selectedSkin,
      x: W / 2 + spreadX,
      y: H / 2 + 28,
      radius: 7,
      angle: 0,
      hp: 100,
      maxHp: 100,
      downed: false,
      reviveProgress: 0,
      upgradeLevels: {},
      speed: 112,
      damage: 20,
      fireRate: 5.2,
      fireTimer: 0,
      multishot: 1,
      pierce: 0,
      bulletSpeed: 295,
      bulletSize: 2.5,
      critChance: 0.1,
      explosiveChance: 0,
      dashCooldown: 1.5,
      dashTimer: 0,
      dashDuration: 0.16,
      dashActiveTimer: 0,
      dashDirX: 0,
      dashDirY: 0,
      dashNova: 0,
      lifeSteal: 0,
      bossHitCounter: 0,
      leechCooldown: 0,
      raidAura: 0,
      auraTick: 0,
      auraBlockCd: 0,
      orbitals: 0,
      orbitalAngle: 0,
      orbitalHitCd: new Map(),
      chainLightning: 0,
      frostLevel: 0,
      drones: 0,
      droneTimer: 0,
      droneAngle: 0,
      ricochet: 0,
      laserWeapon: 0,
      stormCore: 0,
      shotCounter: 0,
      invulnTimer: 0,
      markedTimer: 0,
      recoil: 0,
      muzzleFlash: 0,
      walkPhase: 0,
    };
  }

  function resetGame(isEndlessStart = false) {
    const startW = cheat.unlocked ? clamp(parseInt(cheatWorldSelect.value, 10) || 0, 0, WORLDS.length - 1) : 0;
    const startS = cheat.unlocked ? clamp(parseInt(cheatStageSelect.value, 10) || 1, 1, ROOMS_PER_WORLD) : 1;
    state.worldIdx = startW;
    state.stageInWorld = startS;
    state.endlessLoop = 0;
    state.startedEndless = isEndlessStart;
    state.score = 0;
    state.kills = 0;
    state.combo = 0;
    state.comboTimer = 0;
    state.shake = 0;
    state.hitStop = 0;
    state.upgradeLevels = {};

    if (mp.active) {
      mp.players = mp.roster.map((r, idx) => createPlayer(r, idx));
      state.player = mp.players.find((p) => p.id === mp.myId) || mp.players[0];
    } else {
      mp.players = [];
      state.player = createPlayer();
    }

    bossBarContainer.classList.add('hidden');
    renderBuildBar();
    startStage(startW, startS);
  }

  function showBanner(title, sub, duration = 2.2) {
    bannerTitle.textContent = title;
    bannerSub.textContent = sub;
    waveBanner.classList.remove('hidden');
    waveBanner.style.animation = 'none';
    void waveBanner.offsetWidth;
    waveBanner.style.animation = '';
    state.bannerTimer = duration;
  }

  function buildStageQueue(wIdx, stageNum) {
    const q = [];
    const w = WORLDS[wIdx % WORLDS.length];
    const diff = totalStageNumber();

    if (stageNum === ROOMS_PER_WORLD) {
      q.push(w.bossType);
      const escorts = 6 + Math.min(4, wIdx) * 2 + state.endlessLoop * 3;
      const escortPool = wIdx >= 6 ? ['infernal', 'shadowpriest', 'voidstalker', 'charger']
        : wIdx >= 4 ? ['voidstalker', 'frostmage', 'charger', 'runner']
        : wIdx >= 3 ? ['frostmage', 'charger', 'bomber', 'runner']
        : wIdx >= 2 ? ['charger', 'bomber', 'spitter', 'runner']
        : ['tank', 'runner', 'scuttler'];
      for (let i = 0; i < escorts; i++) {
        q.push(escortPool[i % escortPool.length]);
      }
      return q;
    }

    // Cantidad de enemigos balanceada (sin llegar a 100+ por sala) + variedad progresiva por mundo
    const total = Math.round(13 + Math.min(18, diff) * 1.6);
    for (let i = 0; i < total; i++) {
      const r = Math.random();
      if (wIdx >= 6 && r < 0.16) q.push('shadowpriest');
      else if (wIdx >= 6 && r < 0.30) q.push('infernal');
      else if (wIdx >= 4 && r < 0.42) q.push('voidstalker');
      else if (wIdx >= 3 && r < 0.54) q.push('frostmage');
      else if (wIdx >= 2 && r < 0.66) q.push('charger');
      else if (wIdx >= 1 && r < 0.76) q.push('bomber');
      else if (diff >= 3 && r < 0.84) q.push('spitter');
      else if (diff >= 2 && r < 0.90) q.push('tank');
      else if (r < 0.95) q.push('runner');
      else q.push('scuttler');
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
    state.raidZone = null;
    state.pickups = [];
    state.lightningArcs = [];
    state.bossElapsed = 0;
    state.particles = [];
    state.afterimages = [];
    state.shockwaves = [];
    if (stageNum === 1) {
      state.decals = [];
      generateClutter(currentWorld().id);
      const pls = getAllPlayers();
      pls.forEach((pl, idx) => {
        const offX = pls.length > 1 ? (idx - (pls.length - 1) / 2) * 26 : 0;
        pl.x = W / 2 + offX;
        pl.y = H - WALL - 42;
      });
    }

    state.spawnQueue = buildStageQueue(wIdx, stageNum);
    state.spawnTimer = 0.4;
    state.mode = 'playing';

    const w = currentWorld();
    const displayWorld = state.endlessLoop * WORLDS.length + wIdx + 1;
    const isBoss = stageNum === ROOMS_PER_WORLD;
    const roomTitle = w.rooms[stageNum - 1] || w.name;

    if (isBoss) {
      window.sound.playMusic('boss');
      window.sound.playBossRoar();
      addShake(8);
      showBanner(`JEFE: ${w.bossName}`, `MUNDO ${displayWorld}-${stageNum} • ¡${w.bossBars + state.endlessLoop} FASES!`, 2.8);
    } else {
      window.sound.playMusic(w.music);
      showBanner(`NIVEL ${totalStageNumber()} • MUNDO ${displayWorld}-${stageNum}`, roomTitle, 2.0);
    }
    if (mp.active && mp.isHost && mp.ws) {
      mp.ws.send(JSON.stringify({
        type: 'game_event',
        event: 'stage_start',
        worldIdx: wIdx,
        stageInWorld: stageNum,
        endlessLoop: state.endlessLoop,
        isBoss,
        title: isBoss ? `JEFE: ${w.bossName}` : `NIVEL ${totalStageNumber()} • MUNDO ${displayWorld}-${stageNum}`,
        sub: isBoss ? `MUNDO ${displayWorld}-${stageNum} • ¡${w.bossBars + state.endlessLoop} FASES!` : roomTitle,
        music: isBoss ? 'boss' : w.music,
      }));
    }
    updateHUD();
    if (mp.active && mp.isHost) {
      mp.syncTimer = 1 / 20;
      sendWorldState();
    }
  }

  let nextEnemyId = 1;
  function spawnEnemy(type, xOverride, yOverride) {
    const sp = SPAWN_POINTS[Math.floor(Math.random() * SPAWN_POINTS.length)];
    const x = xOverride !== undefined ? xOverride : sp.x + rand(-6, 6);
    const y = yOverride !== undefined ? yOverride : sp.y + rand(-6, 6);
    const diff = totalStageNumber();
    const playerCount = getAllPlayers().length;
    const mpHpMult = 1 + (playerCount - 1) * 0.55;
    // Escalado lineal justo para 30 niveles (de 1.0x en Nv.1 a ~5.0x en Nv.30, sin esponjas de balas)
    const world3Factor = state.worldIdx === 2 ? 0.82 : 1.0;
    const hpScale = (1 + (diff - 1) * 0.14) * world3Factor * mpHpMult;
    const spdBonus = Math.min(18, diff - 1) * 1.4;

    // Boss Spawns — 9 World Bosses with multi-phase Stun/Swarm recovery intermissions
    if (type.startsWith('boss')) {
      const w = currentWorld();
      const totalBars = w.bossBars + state.endlessLoop;
      const baseHpMap = { boss1: 2040, boss2: 2680, boss3: 3315, boss4: 3800, boss5: 4300, boss6: 4850, boss7: 5200, boss8: 5600, boss9: 6100 };
      const secMap = { boss1: 22, boss2: 21, boss3: 20, boss4: 20, boss5: 19, boss6: 18, boss7: 18, boss8: 18, boss9: 17 };
      const spdMap = { boss1: 48, boss2: 44, boss3: 46, boss4: 52, boss5: 46, boss6: 48, boss7: 45, boss8: 48, boss9: 50 };
      const baseBarHp = baseHpMap[type] || 3315;
      const hpPerBar = Math.round(baseBarHp * (1 + state.endlessLoop * 0.5) * (1 + (playerCount - 1) * 0.65));
      const targetSecPerBar = secMap[type] || 20;

      const boss = {
        id: nextEnemyId++,
        type,
        isBoss: true,
        name: w.bossName,
        x: W / 2,
        y: WALL + 52,
        vx: 0,
        vy: 0,
        radius: (type === 'boss3' || type === 'boss6') ? 18 : 16,
        barsLeft: totalBars,
        totalBars,
        hpPerBar,
        hp: hpPerBar,
        maxHp: hpPerBar,
        // Smooth DPS damping budget so high-roll builds still get a full ~3 min epic battle
        dpsBucket: 0,
        maxDps: hpPerBar / targetSecPerBar,
        phase: 1,
        phaseShiftTimer: 0,
        stunned: false,
        stunTimer: 0,
        speed: spdMap[type] || 46,
        damage: 20 + state.worldIdx * 4,
        score: 3500 * (state.worldIdx + 1),
        angle: Math.PI / 2,
        animTimer: 0,
        hitFlash: 0,
        // AI state
        aiState: 'chase',
        aiTimer: 1.6,
        subCount: 0,
        comboLeft: 0,
        dirX: 0,
        dirY: 1,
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
        id: nextEnemyId++,
        type: 'egg',
        x, y, vx: 0, vy: 0,
        radius: 8,
        hp: Math.round(65 * hpScale),
        maxHp: Math.round(65 * hpScale),
        speed: 0,
        damage: 10,
        score: 140,
        angle: 0,
        animTimer: 0,
        hitFlash: 0,
        hatchTimer: 6.2,
      });
      return;
    }

    const cfgs = {
      scuttler:    { radius: 6.5, hp: 26 * hpScale, speed: 55 + spdBonus,        damage: 12 + Math.floor(diff / 3), score: 55 },
      runner:      { radius: 5.5, hp: 18 * hpScale, speed: 84 + spdBonus * 1.1,  damage: 11 + Math.floor(diff / 3), score: 80 },
      tank:        { radius: 9.5, hp: 78 * hpScale, speed: 36 + spdBonus * 0.65, damage: 18 + Math.floor(diff / 2), score: 150 },
      spitter:     { radius: 7,   hp: 34 * hpScale, speed: 48 + spdBonus * 0.75, damage: 14 + Math.floor(diff / 3), score: 125 },
      bomber:      { radius: 7,   hp: 30 * hpScale, speed: 62 + spdBonus * 0.8,  damage: 18 + Math.floor(diff / 3), score: 140 },
      charger:     { radius: 8,   hp: 52 * hpScale, speed: 42 + spdBonus * 0.7,  damage: 17 + Math.floor(diff / 3), score: 160 },
      frostmage:   { radius: 7,   hp: 38 * hpScale, speed: 44 + spdBonus * 0.6,  damage: 15 + Math.floor(diff / 3), score: 175 },
      voidstalker: { radius: 7,   hp: 42 * hpScale, speed: 58 + spdBonus * 0.8,  damage: 16 + Math.floor(diff / 3), score: 190 },
      shadowpriest:{ radius: 7,   hp: 44 * hpScale, speed: 42 + spdBonus * 0.55, damage: 16 + Math.floor(diff / 3), score: 210 },
      infernal:    { radius: 9.5, hp: 92 * hpScale, speed: 40 + spdBonus * 0.6,  damage: 20 + Math.floor(diff / 2), score: 230 },
    };
    const cfg = cfgs[type] || cfgs.scuttler;
    state.enemies.push({
      id: nextEnemyId++,
      type,
      x, y, vx: 0, vy: 0,
      radius: cfg.radius,
      hp: Math.round(cfg.hp),
      maxHp: Math.round(cfg.hp),
      speed: cfg.speed,
      damage: cfg.damage,
      score: cfg.score,
      angle: 0,
      animTimer: rand(0, 10),
      hitFlash: 0,
      shootTimer: rand(0.9, 1.9),
      zigPhase: rand(0, Math.PI * 2),
      aiState: 'chase',
      aiTimer: rand(1.4, 2.4),
      dirX: 0,
      dirY: 1,
    });
  }

  function addShake(amt) {
    state.shake = Math.min(12, Math.max(state.shake, amt));
  }

  function spawnParticles(x, y, count, color, spdMin, spdMax, sizeMin, sizeMax, life = 0.35) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const spd = rand(spdMin, spdMax);
      state.particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        size: Math.max(1, Math.round(rand(sizeMin, sizeMax))),
        color,
        life: rand(life * 0.5, life),
        maxLife: life,
      });
    }
  }

  function spawnDecal(x, y, r, color) {
    state.decals.push({ x: Math.round(x), y: Math.round(y), r: Math.round(r), color });
    if (state.decals.length > 75) state.decals.shift();
  }

  function spawnFloatingText(x, y, text, color = '#fff', big = false) {
    state.floatingTexts.push({
      x: Math.round(x + rand(-4, 4)),
      y: Math.round(y - 6),
      vy: -24,
      text,
      color,
      big,
      life: 0.65,
      maxLife: 0.65,
    });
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
      const dx = ent.x - cx;
      const dy = ent.y - cy;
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

  function shootWeapon(p = state.player) {
    if (!p) return;
    const count = p.multishot;
    const spread = 0.12;
    const startA = p.angle - ((count - 1) * spread) / 2;
    const mx = p.x + Math.cos(p.angle) * 10;
    const my = p.y + Math.sin(p.angle) * 10;

    for (let i = 0; i < count; i++) {
      const a = startA + i * spread + rand(-0.02, 0.02);
      state.bullets.push({
        x: mx, y: my,
        vx: Math.cos(a) * p.bulletSpeed,
        vy: Math.sin(a) * p.bulletSpeed,
        radius: p.bulletSize,
        damage: p.damage,
        pierceLeft: p.pierce,
        bounceLeft: p.ricochet || 0,
        isLaser: (p.laserWeapon || 0) > 0,
        hitIds: new Set(),
        owner: p,
        life: p.ricochet > 0 ? 1.8 : 1.3,
      });
    }
    if (p.stormCore > 0) {
      p.shotCounter = (p.shotCounter || 0) + 1;
      if (p.shotCounter >= 4) {
        p.shotCounter = 0;
        let best = null, bestD = 240;
        for (const e of state.enemies) {
          if (e.dead || (e.isBoss && e.stunned)) continue;
          const ed = dist(p.x, p.y, e.x, e.y);
          if (ed < bestD) { bestD = ed; best = e; }
        }
        if (best) {
          state.lightningArcs.push({ x1: p.x, y1: p.y, x2: best.x, y2: best.y, life: 0.16 });
          damageEnemy(best, Math.round(p.damage * (1.1 + p.stormCore * 0.4)), true, 0, 0, p);
        }
      }
    }
    p.recoil = 2.5;
    p.muzzleFlash = 0.05;
    if (p === state.player) {
      window.sound.playShoot();
      addShake(1.1);
    }
    spawnParticles(mx, my, 3, '#ffe066', 35, 95, 1, 2, 0.12);
  }

  function triggerDash(p = state.player, inputDx = null, inputDy = null) {
    if (!p || p.downed || p.dashTimer > 0 || p.dashActiveTimer > 0) return;

    let dx = 0, dy = 0;
    if (inputDx !== null && inputDy !== null) {
      dx = inputDx;
      dy = inputDy;
    } else {
      if (keys['w'] || keys['arrowup']) dy -= 1;
      if (keys['s'] || keys['arrowdown']) dy += 1;
      if (keys['a'] || keys['arrowleft']) dx -= 1;
      if (keys['d'] || keys['arrowright']) dx += 1;
      if (gpState.moveX !== 0 || gpState.moveY !== 0) {
        dx = gpState.moveX;
        dy = gpState.moveY;
      } else if (touchState.moveX !== 0 || touchState.moveY !== 0) {
        dx = touchState.moveX;
        dy = touchState.moveY;
      }
    }
    if (dx === 0 && dy === 0) {
      dx = Math.cos(p.angle);
      dy = Math.sin(p.angle);
    } else {
      const l = Math.hypot(dx, dy);
      dx /= l; dy /= l;
    }

    p.dashDirX = dx;
    p.dashDirY = dy;
    p.dashActiveTimer = p.dashDuration;
    p.dashTimer = p.dashCooldown;
    p.invulnTimer = Math.max(p.invulnTimer, p.dashDuration + 0.14);

    if (p === state.player) {
      window.sound.playDash();
      addShake(2.2);
    }
    spawnParticles(p.x, p.y, 10, '#72efdd', 28, 80, 1, 3, 0.25);

    if (p.dashNova > 0) {
      const nr = 46 + p.dashNova * 10;
      const nd = 36 * p.dashNova;
      spawnShockwave(p.x, p.y, nr, '#72efdd');
      window.sound.playExplosion();
      for (const e of state.enemies) {
        const d = dist(p.x, p.y, e.x, e.y);
        if (d < nr + e.radius) {
          damageEnemy(e, nd, false, ((e.x - p.x) / (d || 1)) * 120, ((e.y - p.y) / (d || 1)) * 120, p);
        }
      }
    }
  }

  function getPhaseUnlockText(boss) {
    if (boss.type === 'boss1') {
      if (boss.phase === 2) return 'FASE 2: ¡RASTROS TÓXICOS Y RÁFAGA DIRIGIDA!';
      return 'FASE 3: ¡LLUVIA DE MORTEROS Y FRENESÍ!';
    }
    if (boss.type === 'boss2') {
      if (boss.phase === 2) return 'FASE 2: ¡GOLPE SÍSMICO BLINDADO!';
      if (boss.phase === 3) return 'FASE 3: ¡CICLÓN DE GRASA ARDIENTE!';
      return 'FASE 4: ¡CAOS TOTAL EN LA COCINA!';
    }
    if (boss.type === 'boss3') {
      if (boss.phase === 2) return 'FASE 2: ¡CLONES LÁSER Y MATRIZ ESPIRAL!';
      if (boss.phase === 3) return 'FASE 3: ¡DOBLE CLON Y SACOS DE HUEVOS!';
      if (boss.phase === 4) return 'FASE 4: ¡LÁSERES ROTATORIOS Y ESPORAS!';
      return 'FASE FINAL: ¡SOBRECARGA DE CLONES DEL EMPERADOR!';
    }
    if (boss.type === 'boss4') {
      if (boss.phase === 2) return 'FASE 2: ¡COMBO DE EMBESTIDA Y METEOROS!';
      if (boss.phase === 3) return 'FASE 3: ¡NOVA DE CENIZA ARDIENTE!';
      if (boss.phase === 4) return 'FASE 4: ¡CHARCOS DE BRASA Y TRIPLE COMBO!';
      return 'FASE FINAL: ¡LLAMA DEL SEÑOR DE LA CENIZA!';
    }
    if (boss.type === 'boss5') {
      if (boss.phase === 2) return 'FASE 2: ¡INVIERNO SIN REMORDIMIENTOS!';
      if (boss.phase === 3) return 'FASE 3: ¡ALZAR A LOS CAÍDOS DE LA PLAGA!';
      if (boss.phase === 4) return 'FASE 4: ¡CRUZ RÚNICA Y PROFANAR!';
      return 'FASE FINAL: ¡FURIA DE CORONA DE HIELO!';
    }
    if (boss.type === 'boss6') {
      if (boss.phase === 2) return 'FASE 2: ¡CLONES DEL VACÍO Y RAYOS OCULARES!';
      if (boss.phase === 3) return 'FASE 3: ¡LLUVIA ABISAL Y ESPIRAL!';
      if (boss.phase === 4) return 'FASE 4: ¡ORBES DE LOCURA PERSECUTORES!';
      if (boss.phase === 5) return 'FASE 5: ¡LÁSERES ROTATORIOS DEL ABISMO!';
      return 'FASE FINAL: ¡APOCALIPSIS DEL DIOS ANTIGUO!';
    }
    if (boss.type === 'boss7') {
      if (boss.phase === 2) return 'FASE 2: ¡ESCUDO ÍGNEO — LLEVA LA MARCA A LA RUNA!';
      if (boss.phase === 3) return 'FASE 3: ¡OLEADAS DE MAGMA!';
      if (boss.phase === 4) return 'FASE 4: ¡HIJOS DE LA LLAMA!';
      return 'FASE FINAL: ¡NÚCLEO DE MAGMA ARDIENTE!';
    }
    if (boss.type === 'boss8') {
      if (boss.phase === 2) return 'FASE 2: ¡SELLOS VILES — PÁRATE PARA ABSORBER!';
      if (boss.phase === 3) return 'FASE 3: ¡SACERDOTES DE LA LEGIÓN!';
      if (boss.phase === 4) return 'FASE 4: ¡FUEGO VIL PERSECUTOR!';
      if (boss.phase === 5) return 'FASE 5: ¡LLUVIA DEL CAOS!';
      return 'FASE FINAL: ¡FURIA DE ARGUS!';
    }
    if (boss.type === 'boss9') {
      if (boss.phase === 2) return 'FASE 2: ¡BARRERA TITÁNICA — ROMPE EL ESCUDO!';
      if (boss.phase === 3) return 'FASE 3: ¡ESPIRAL DE ESTRELLAS CAÍDAS!';
      if (boss.phase === 4) return 'FASE 4: ¡RAYOS DEL TITÁN!';
      if (boss.phase === 5) return 'FASE 5: ¡ANILLO DE ANIQUILACIÓN!';
      return 'FASE FINAL: ¡COLAPSO CÓSMICO!';
    }
    return '¡FASE DESBLOQUEADA!';
  }

  function spawnHealthPickup(x, y, healAmount = 14) {
    state.pickups.push({
      x: clamp(x, WALL + 12, W - WALL - 12),
      y: clamp(y, WALL + 12, H - WALL - 12),
      heal: healAmount,
      life: 14,
      maxLife: 14,
      bobPhase: rand(0, Math.PI * 2),
    });
  }

  function healPlayer(amount, silent = false, targetPlayer = state.player) {
    const p = targetPlayer;
    if (!p || p.downed || p.hp >= p.maxHp) return;
    const actual = Math.min(amount, p.maxHp - p.hp);
    if (actual <= 0) return;
    p.hp += actual;
    if (!silent && p === state.player) window.sound.playHeal();
    spawnFloatingText(p.x, p.y - 10, `+${Math.round(actual)} HP`, '#4ade80', actual >= 10);
    spawnParticles(p.x, p.y, 6, '#4ade80', 18, 55, 1, 2, 0.28);
  }

  function spawnHazard(x, y, radius = 14, life = 6.0, armDelay = 0.75) {
    state.hazards.push({
      x: clamp(x, WALL + 14, W - WALL - 14),
      y: clamp(y, WALL + 14, H - WALL - 14),
      radius,
      life,
      maxLife: life,
      armDelay,
      maxArmDelay: armDelay,
      tick: 0,
    });
  }

  function spawnMortar(tx, ty, color = '#c8ff3b', delay = 1.05, burstShots = 8, dropHazardRadius = 0) {
    state.mortars.push({
      x: clamp(tx, WALL + 14, W - WALL - 14),
      y: clamp(ty, WALL + 14, H - WALL - 14),
      radius: 18,
      timer: delay,
      maxTimer: delay,
      color,
      burstShots,
      dropHazardRadius,
    });
  }

  function damageEnemy(e, baseDmg, allowCrit = true, kx = 0, ky = 0, attacker = state.player) {
    if (e.dead) return;
    if (e.isBoss && (e.phaseShiftTimer > 0 || e.stunned)) return;
    if (cheat.dmg5) baseDmg *= 5;

    const p = attacker || state.player;
    const isCrit = allowCrit && Math.random() < p.critChance;
    let dmg = Math.round(isCrit ? baseDmg * 2.0 : baseDmg);

    // Frost Spray bonus damage against already-chilled enemies
    if (p.frostLevel > 0 && e.chillTimer > 0) {
      dmg = Math.round(dmg * (1 + p.frostLevel * 0.15));
    }

    // Escudo de Raid (Boss 7 y Boss 9): reduce daño un 85% hasta romperlo con la mecánica!
    if (e.isBoss && e.shieldActive) {
      dmg = Math.max(1, Math.round(dmg * 0.15));
    }
    if (e.type === 'boss2' && e.aiState === 'spinRoll') {
      dmg = Math.max(2, Math.round(dmg * 0.5));
    }

    // Smooth adaptive boss armor so even god-roll DPS builds get an intense ~3 min multi-phase fight
    if (e.isBoss) {
      const cap = e.maxDps * 1.15;
      if (e.dpsBucket > cap) {
        const excess = e.dpsBucket / cap;
        dmg = Math.max(2, Math.round(dmg / Math.pow(excess, 1.35)));
      }
      e.dpsBucket += dmg;
    }

    // Balanced life-steal on boss hits (+1 HP per stack every 8 hits, small internal cooldown)
    if (e.isBoss && p.lifeSteal > 0 && p.leechCooldown <= 0) {
      p.bossHitCounter += 1;
      if (p.bossHitCounter >= 8) {
        p.bossHitCounter = 0;
        p.leechCooldown = 0.28;
        healPlayer(p.lifeSteal, true, p);
      }
    }

    e.hp -= dmg;
    e.hitFlash = 0.08;
    if (!e.isBoss && e.type !== 'egg') {
      e.vx += kx;
      e.vy += ky;
    }

    window.sound.playHit(isCrit);
    spawnFloatingText(e.x, e.y - e.radius, isCrit ? `${dmg}!` : `${dmg}`, isCrit ? '#ffd147' : '#ffffff', isCrit);
    spawnParticles(e.x, e.y, isCrit ? 6 : 3, '#a6e637', 24, 70, 1, 2, 0.24);

    if (e.hp <= 0) {
      // Multi-life-bar boss phase break -> STUN & SWARM RECOVERY INTERMISSION!
      if (e.isBoss && e.barsLeft > 1) {
        e.barsLeft -= 1;
        e.phase += 1;
        e.hp = e.hpPerBar;
        e.dpsBucket = 0;
        e.stunned = true;
        e.stunTimer = 9.5; // Stunned up to 9.5s (or ends early once swarm is cleared!)
        e.phaseShiftTimer = 0.6;
        e.aiState = 'chase';
        e.aiTimer = 1.1;
        state.hitStop = 0.1;
        addShake(10);
        window.sound.playPhaseBreak();
        spawnShockwave(e.x, e.y, 95, '#ffd147');
        spawnParticles(e.x, e.y, 28, '#ff6b35', 35, 135, 2, 4, 0.5);

        // Spawn a big swarm of small roaches so player can heal via drops & life-steal!
        const swarmCount = 10 + state.worldIdx * 2;
        for (let k = 0; k < swarmCount; k++) {
          const sp = SPAWN_POINTS[k % SPAWN_POINTS.length];
          const smallType = k % 3 === 0 ? 'runner' : 'scuttler';
          spawnEnemy(smallType, sp.x + rand(-10, 10), sp.y + rand(-10, 10));
          const last = state.enemies[state.enemies.length - 1];
          if (last && !last.isBoss) {
            // Intermission swarm roaches are lighter & drop more health hearts
            last.hp = Math.max(12, Math.round(last.hp * 0.65));
            last.maxHp = last.hp;
            last.isIntermissionAdd = true;
          }
        }
        // Plus 1 guaranteed heart drop right away
        spawnHealthPickup(e.x + rand(-24, 24), e.y + rand(-18, 18), 16);

        showBanner('¡JEFE ATURDIDO!', '¡LIMPIA EL ENJAMBRE PARA CURARTE!', 2.6);
        spawnFloatingText(e.x, e.y - 16, '¡ATURDIDO!', '#ffd147', true);
        state.enemyBullets = [];
        state.lasers = [];
        state.mortars = [];
        return;
      }

      e.dead = true;
      handleEnemyDeath(e);
    }
  }

  function handleEnemyDeath(e) {
    state.kills += 1;
    state.combo += 1;
    state.comboTimer = 2.6;
    const mult = Math.min(5, 1 + Math.floor(state.combo / 5));
    state.score += e.score * mult;

    window.sound.playSquish(e.isBoss || e.type === 'tank');

    if (e.isBoss) {
      addShake(12);
      state.hitStop = 0.14;
      bossBarContainer.classList.add('hidden');
      state.enemyBullets = [];
      state.lasers = [];
      state.bossClones = [];
      state.spawnQueue = [];
      spawnShockwave(e.x, e.y, 110, '#ffd147');
      spawnDecal(e.x, e.y, 24, 'rgba(110, 175, 42, 0.55)');
      spawnParticles(e.x, e.y, 45, '#a6e637', 30, 150, 2, 4, 0.7);
      spawnParticles(e.x, e.y, 30, '#ff6b35', 35, 130, 2, 4, 0.6);
      spawnFloatingText(e.x, e.y - 12, '¡JEFE DERROTADO!', '#ffd147', true);
      showBanner('¡JEFE DERROTADO!', '¡RELIQUIA ÚNICA DE JEFE DESBLOQUEADA!', 2.4);
      // Clear any remaining minions/eggs when boss dies so reward opens immediately
      for (const other of state.enemies) {
        if (!other.isBoss) other.dead = true;
      }
    } else {
      addShake(e.type === 'tank' ? 3.5 : 1.6);
      spawnDecal(e.x, e.y, e.radius + 1, e.type === 'egg' ? 'rgba(150, 60, 210, 0.45)' : 'rgba(95, 145, 40, 0.42)');
      spawnParticles(e.x, e.y, 10, e.type === 'egg' ? '#b54cff' : '#a6e637', 20, 85, 1, 3, 0.35);

      // Balanced life-steal on kill (for all players with lifeSteal)
      for (const pl of getAllPlayers()) {
        if (!pl.downed && pl.lifeSteal > 0) {
          healPlayer(2 * pl.lifeSteal, true, pl);
        }
      }

      // Random health pickup drop chance (boosted on tanks & boss-stun swarm adds!)
      const dropChance = e.isIntermissionAdd ? 0.30 : (e.type === 'tank' ? 0.42 : e.type === 'egg' ? 0.3 : 0.16);
      if (Math.random() < dropChance) {
        spawnHealthPickup(e.x, e.y, e.type === 'tank' ? 20 : 14);
      }
    }
  }

  function damagePlayer(amt, targetPlayer = state.player) {
    const p = targetPlayer;
    if (cheat.godMode && (!mp.active || mp.isHost)) return;
    if (!p || p.downed || p.invulnTimer > 0 || state.mode !== 'playing') return;
    p.hp = Math.max(0, p.hp - amt);
    p.invulnTimer = 0.7;
    if (p === state.player) {
      state.combo = 0;
      state.hitStop = 0.04;
      addShake(6);
      window.sound.playPlayerHurt();
    }
    spawnParticles(p.x, p.y, 12, '#ff3859', 30, 90, 1, 3, 0.32);
    spawnFloatingText(p.x, p.y - 10, `-${amt}`, '#ff595e', true);

    if (p.hp <= 0) {
      if (mp.active && getAllPlayers().length > 1) {
        p.downed = true;
        p.reviveProgress = 0;
        spawnFloatingText(p.x, p.y - 16, '¡CAÍDO!', '#ff3859', true);
        if (getAllPlayers().every((pl) => pl.downed)) {
          triggerEndScreen(false);
        }
      } else {
        triggerEndScreen(false);
      }
    }
  }

  function triggerEndScreen(isVictory) {
    state.mode = isVictory ? 'victory' : 'gameover';
    window.sound.stopMusic();
    if (mp.active && mp.isHost && mp.ws) {
      mp.ws.send(JSON.stringify({
        type: 'game_event',
        event: 'end_screen',
        isVictory,
        worldIdx: state.worldIdx,
        stageInWorld: state.stageInWorld,
        kills: state.kills,
        score: state.score,
      }));
    }
    const displayWorld = state.endlessLoop * WORLDS.length + state.worldIdx + 1;
    finalWaveEl.textContent = `${displayWorld}-${state.stageInWorld}`;
    finalKillsEl.textContent = state.kills;
    finalScoreEl.textContent = state.score.toLocaleString();

    if (isVictory) {
      endBadge.textContent = '¡VICTORIA TOTAL!';
      endTitle.textContent = '¡FELICIDADES, COMPLETASTE EL JUEGO!';
      endSubtitle.textContent = 'Felicidades, completaste el juego, que chingue su madre Reiven';
      endlessBtn.classList.toggle('hidden', mp.active && !mp.isHost);
      restartBtn.classList.toggle('hidden', mp.active && !mp.isHost);
      window.sound.playWaveClear();
    } else {
      endBadge.textContent = 'FIN DEL JUEGO';
      endTitle.textContent = 'EL ENJAMBRE GANÓ';
      endSubtitle.textContent = mp.active && !mp.isHost
        ? 'Las cucarachas ganaron. Esperando a que el anfitrión reinicie...'
        : 'Las cucarachas han tomado el control de la casa.';
      endlessBtn.classList.add('hidden');
      restartBtn.classList.toggle('hidden', mp.active && !mp.isHost);
    }
    gameoverScreen.classList.remove('hidden');
    gpMenu.endIdx = 0;
    gpMenu.lockTimer = 0.3;
    refreshGamepadFocus();
  }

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
    if (pool.length === 0 && isBoss) {
      pool = UPGRADES.filter((u) => (levelsObj[u.id] || 0) < u.maxLevel);
    }
    const choices = [];
    for (let i = 0; i < 3 && pool.length > 0; i++) {
      choices.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    }
    if (choices.length === 0) {
      choices.push({
        id: 'overcharge', icon: '⭐', title: 'SOBRECARGA KIUTO', tag: 'EXTRA', maxLevel: 99,
        desc: '+20 Vida Máxima, curación completa y +10% daño de bala extra.',
        apply: (p) => { p.maxHp += 20; p.hp = p.maxHp; p.damage = Math.round(p.damage * 1.1); },
      });
    }
    return choices;
  }

  function renderUpgradeCards(choices, levelsObj, onPick, isBoss = false) {
    state.currentUpgradeChoices = choices;
    const xboxKeys = ['X', 'Y', 'B'];
    upgradeCardsEl.innerHTML = '';
    choices.forEach((upg, idx) => {
      const curLv = levelsObj[upg.id] || 0;
      const nextLv = curLv + 1;
      const lvLabel = curLv === 0 ? 'NUEVA • NV.1' : (nextLv >= upg.maxLevel ? `NV.${curLv} → MÁX` : `NV.${curLv} → NV.${nextLv}`);
      const card = document.createElement('button');
      card.className = 'upgrade-card' + (isBoss ? ' boss-relic' : '');
      card.innerHTML = `
        <span class="upgrade-key">[${idx + 1} / ${xboxKeys[idx]}]</span>
        <div class="upgrade-icon">${upg.icon}</div>
        <div class="upgrade-title">${upg.title}</div>
        <div class="upgrade-desc">${upg.desc}</div>
        <div class="upgrade-tag"><span>${upg.tag}</span><span class="upgrade-lvl">${lvLabel}</span></div>
      `;
      card.addEventListener('click', () => onPick(upg));
      upgradeCardsEl.appendChild(card);
    });
    upgradeScreen.classList.remove('hidden');
    gpMenu.upgradeIdx = 0;
    gpMenu.lockTimer = 0.28;
    refreshGamepadFocus();
  }

  function openClientUpgradeModal(wasBoss, choices) {
    state.mode = 'upgrade';
    hideMpWait();
    window.sound.playWaveClear();
    const displayWorld = state.endlessLoop * WORLDS.length + state.worldIdx + 1;
    upgradeTag.textContent = wasBoss
      ? `¡MUNDO ${displayWorld} COMPLETADO! (+50 VIDA)`
      : `¡SALA ${displayWorld}-${state.stageInWorld} COMPLETADA!`;
    upgradeHeading.textContent = wasBoss ? '★ RELIQUIA ÚNICA DE JEFE ★' : 'ELIGE UNA MEJORA';
    renderUpgradeCards(choices, state.upgradeLevels, (upg) => {
      upg.apply(state.player);
      state.upgradeLevels[upg.id] = (state.upgradeLevels[upg.id] || 0) + 1;
      renderBuildBar();
      window.sound.playUpgrade();
      upgradeScreen.classList.add('hidden');
      if (mp.ws) {
        mp.ws.send(JSON.stringify({ type: 'upgrade_pick', upgradeId: upg.id }));
      }
      showMpWait('ESPERANDO AL ANFITRIÓN', 'Ya elegiste tu mejora. Esperando al resto del equipo...');
    });
  }

  function checkAllPlayersPickedUpgrades() {
    if (!mp.active || !mp.isHost) return;
    const pickedCount = Object.keys(mp.upgradePicks).length;
    const totalCount = mp.players.length;
    if (pickedCount < totalCount) {
      if (mp.ws) {
        mp.ws.send(JSON.stringify({
          type: 'game_event',
          event: 'upgrade_wait',
          pickedCount,
          totalCount,
        }));
      }
      if (!upgradeScreen.classList.contains('hidden')) return;
      showMpWait('ESPERANDO AL EQUIPO', `${pickedCount} / ${totalCount} jugadores han elegido mejora...`);
      return;
    }

    hideMpWait();
    for (const pl of mp.players) {
      const uid = mp.upgradePicks[pl.id];
      const upg = ALL_UPGRADES.find((u) => u.id === uid);
      if (upg) {
        upg.apply(pl);
        pl.upgradeLevels[upg.id] = (pl.upgradeLevels[upg.id] || 0) + 1;
      } else {
        pl.maxHp += 20; pl.hp = pl.maxHp; pl.damage = Math.round(pl.damage * 1.1);
      }
    }
    state.upgradeLevels = { ...state.player.upgradeLevels };
    renderBuildBar();
    mp.upgradePicks = {};

    let nextW = state.worldIdx;
    let nextS = state.stageInWorld + 1;
    if (nextS > ROOMS_PER_WORLD) {
      nextS = 1;
      nextW += 1;
      if (nextW >= WORLDS.length) {
        nextW = 0;
        state.endlessLoop += 1;
      }
    }
    startStage(nextW, nextS);
  }

  function openUpgradeModal(wasBoss) {
    state.mode = 'upgrade';
    window.sound.playWaveClear();

    for (const pl of getAllPlayers()) {
      pl.downed = false;
      pl.reviveProgress = 0;
      if (wasBoss) {
        pl.hp = Math.min(pl.maxHp, pl.hp + 50);
      } else if (pl.hp <= 0) {
        pl.hp = Math.round(pl.maxHp * 0.4);
      }
    }

    if (wasBoss) {
      upgradeTag.textContent = `¡MUNDO ${state.endlessLoop * WORLDS.length + state.worldIdx + 1} COMPLETADO! (+50 VIDA)`;
      upgradeHeading.textContent = '★ RELIQUIA ÚNICA DE JEFE ★';
    } else {
      const displayWorld = state.endlessLoop * WORLDS.length + state.worldIdx + 1;
      upgradeTag.textContent = `¡SALA ${displayWorld}-${state.stageInWorld} COMPLETADA!`;
      upgradeHeading.textContent = 'ELIGE UNA MEJORA';
    }

    if (mp.active && mp.isHost) {
      mp.upgradePicks = {};
      for (const pl of mp.players) {
        if (pl.id !== mp.myId && mp.ws) {
          const rChoices = buildUpgradeChoicesFor(pl.upgradeLevels, wasBoss);
          mp.ws.send(JSON.stringify({
            type: 'upgrade_open',
            targetId: pl.id,
            wasBoss,
            choices: rChoices.map((c) => c.id),
          }));
        }
      }
    }

    const hostChoices = buildUpgradeChoicesFor(state.upgradeLevels, wasBoss);
    renderUpgradeCards(hostChoices, state.upgradeLevels, (upg) => applyUpgrade(upg), wasBoss);
  }

  function applyUpgrade(upg) {
    if (mp.active && !mp.isHost) {
      upg.apply(state.player);
      state.upgradeLevels[upg.id] = (state.upgradeLevels[upg.id] || 0) + 1;
      renderBuildBar();
      window.sound.playUpgrade();
      upgradeScreen.classList.add('hidden');
      if (mp.ws) mp.ws.send(JSON.stringify({ type: 'upgrade_pick', upgradeId: upg.id }));
      showMpWait('ESPERANDO AL ANFITRIÓN', 'Ya elegiste tu mejora. Esperando al resto del equipo...');
      return;
    }

    if (mp.active && mp.isHost) {
      mp.upgradePicks[mp.myId] = upg.id;
      window.sound.playUpgrade();
      upgradeScreen.classList.add('hidden');
      if (Object.keys(mp.upgradePicks).length < mp.players.length) {
        showMpWait('ESPERANDO AL EQUIPO', `${Object.keys(mp.upgradePicks).length} / ${mp.players.length} jugadores listos...`);
      }
      checkAllPlayersPickedUpgrades();
      return;
    }

    upg.apply(state.player);
    state.upgradeLevels[upg.id] = (state.upgradeLevels[upg.id] || 0) + 1;
    renderBuildBar();
    window.sound.playUpgrade();
    upgradeScreen.classList.add('hidden');
    const lv = state.upgradeLevels[upg.id];
    spawnFloatingText(state.player.x, state.player.y - 12, `${upg.title} NV.${lv}!`, '#ffd147', true);

    // Advance room / world (4 normal rooms + 1 Boss room = 5 rooms per world)
    let nextW = state.worldIdx;
    let nextS = state.stageInWorld + 1;
    if (nextS > ROOMS_PER_WORLD) {
      nextS = 1;
      nextW += 1;
      if (nextW >= WORLDS.length) {
        nextW = 0;
        state.endlessLoop += 1;
      }
    }
    startStage(nextW, nextS);
  }

  // ---- BOSS AI BEHAVIORS (3 DISTINCT BOSSES, 3-5 PHASES WITH STUN INTERMISSIONS) ----
  function updateBoss(b, dt, dx, dy, d, dirX, dirY) {
    const target = nearestLivingPlayer(b.x, b.y) || state.player;
    state.bossElapsed += dt;
    b.dpsBucket = Math.max(0, b.dpsBucket - b.maxDps * dt);

    if (b.phaseShiftTimer > 0) {
      b.phaseShiftTimer -= dt;
    }

    // Stunned intermission: boss stays still while player clears the swarm to heal up!
    if (b.stunned) {
      b.stunTimer -= dt;
      const addsAlive = state.enemies.some((e) => !e.isBoss && !e.dead && e.type !== 'egg');
      if (b.stunTimer <= 0 || (!addsAlive && b.stunTimer < 8.0)) {
        b.stunned = false;
        b.phaseShiftTimer = 0.45;
        b.aiState = 'chase';
        b.aiTimer = 0.9;
        addShake(7);
        window.sound.playBossRoar();
        spawnShockwave(b.x, b.y, 76, '#ff3859');
        const phaseMsg = getPhaseUnlockText(b);
        showBanner(`FASE ${b.phase} / ${b.totalBars}`, phaseMsg, 2.3);
        spawnFloatingText(b.x, b.y - 16, `¡FASE ${b.phase}!`, '#ff3859', true);
      }
      return;
    }

    if (b.phaseShiftTimer > 0) return;

    b.aiTimer -= dt;
    b.passiveTimer -= dt;
    b.animTimer += dt * (6 + b.phase * 2.2);

    // ---- BOSS 1: LORD ROACHMOTHER (3 Phases) ----
    // P1: Telegraphed Charge Ram + Radial Acid Ring
    // P2: +Twin Dash leaving Toxic Acid Puddles + Aimed 3-way Acid Volley while chasing
    // P3: +Triple Dash Frenzy + Telegraphed Acid Mortar Rain + Tank/Runner Summons
    if (b.type === 'boss1') {
      const p2 = b.phase >= 2;
      const p3 = b.phase >= 3;
      const spdMult = 1 + (b.phase - 1) * 0.2;

      // Phase 2+ passive aimed 3-way acid volley while chasing
      if (p2 && b.aiState === 'chase' && b.passiveTimer <= 0) {
        b.passiveTimer = p3 ? 1.55 : 2.1;
        const baseA = Math.atan2(dy, dx);
        for (let k = -1; k <= 1; k++) {
          const a = baseA + k * 0.22;
          state.enemyBullets.push({
            x: b.x, y: b.y, vx: Math.cos(a) * 128, vy: Math.sin(a) * 128,
            radius: 3.2, damage: 14, life: 2.5, color: '#b6ff3b',
          });
        }
      }

      if (b.aiState === 'chase') {
        b.angle = Math.atan2(dy, dx);
        b.x += dirX * b.speed * spdMult * dt;
        b.y += dirY * b.speed * spdMult * dt;
        resolveObstacles(b);

        if (b.aiTimer <= 0) {
          const r = Math.random();
          if (r < 0.36) {
            b.aiState = 'telegraphCharge';
            b.aiTimer = p3 ? 0.85 : p2 ? 0.92 : 1.0;
            b.subCount = p3 ? 3 : p2 ? 2 : 1;
            b.dirX = dirX; b.dirY = dirY;
            window.sound.playBossRoar();
          } else if (r < 0.68) {
            b.aiState = 'acidBurst';
            b.aiTimer = 0.12;
            b.subCount = p3 ? 5 : p2 ? 4 : 3;
            b.spinAngle = Math.atan2(dy, dx);
          } else if (p3 && r < 0.88) {
            // Phase 3 NEW ABILITY: Acid Mortar Rain!
            b.aiState = 'mortarRain';
            b.aiTimer = 0.15;
            b.subCount = 5;
            window.sound.playBossRoar();
          } else {
            b.aiState = 'summon';
            b.aiTimer = 0.55;
            spawnShockwave(b.x, b.y, 48, '#a6e637');
            const n = p3 ? 4 : p2 ? 3 : 2;
            for (let k = 0; k < n; k++) {
              const a = (Math.PI * 2 * k) / n;
              spawnEnemy(p3 && k === 0 ? 'tank' : 'runner', b.x + Math.cos(a) * 24, b.y + Math.sin(a) * 24);
            }
          }
        }
      } else if (b.aiState === 'telegraphCharge') {
        if (b.aiTimer > 0.35) {
          b.dirX = dirX; b.dirY = dirY;
          b.angle = Math.atan2(dy, dx);
        }
        if (b.aiTimer <= 0) {
          b.aiState = 'charging';
          b.aiTimer = 0.48;
          addShake(4);
        }
      } else if (b.aiState === 'charging') {
        b.x += b.dirX * 180 * spdMult * dt;
        b.y += b.dirY * 180 * spdMult * dt;
        // Phase 2+ leaves toxic puddles during charges (with arm delay!)
        if (p2 && Math.random() < 0.32) {
          spawnHazard(b.x, b.y, 12, 5.5, 0.75);
        }
        const hitW = b.x <= WALL + b.radius + 1 || b.x >= W - WALL - b.radius - 1 || b.y <= WALL + b.radius + 1 || b.y >= H - WALL - b.radius - 1;
        resolveObstacles(b);
        if (b.aiTimer <= 0 || hitW) {
          if (hitW) addShake(6);
          b.subCount -= 1;
          if (b.subCount > 0) {
            b.aiState = 'telegraphCharge';
            b.aiTimer = 0.58;
            b.dirX = dirX; b.dirY = dirY;
            b.angle = Math.atan2(dy, dx);
          } else {
            b.aiState = 'chase';
            b.aiTimer = p3 ? 0.95 : 1.45;
          }
        }
      } else if (b.aiState === 'acidBurst') {
        b.angle = Math.atan2(dy, dx);
        if (b.aiTimer <= 0) {
          const shots = p3 ? 14 : p2 ? 11 : 8;
          for (let s = 0; s < shots; s++) {
            const a = b.spinAngle + (Math.PI * 2 * s) / shots;
            state.enemyBullets.push({
              x: b.x + Math.cos(a) * 14, y: b.y + Math.sin(a) * 14,
              vx: Math.cos(a) * 112 * spdMult, vy: Math.sin(a) * 112 * spdMult,
              radius: 3.2, damage: 14, life: 2.6, color: '#b6ff3b',
            });
          }
          b.spinAngle += 0.28;
          b.subCount -= 1;
          b.aiTimer = p3 ? 0.24 : 0.34;
          if (b.subCount <= 0) { b.aiState = 'chase'; b.aiTimer = 1.25; }
        }
      } else if (b.aiState === 'mortarRain') {
        if (b.aiTimer <= 0) {
          spawnMortar(state.player.x + rand(-28, 28), state.player.y + rand(-24, 24), '#a6e637', 0.95, 8);
          b.subCount -= 1;
          b.aiTimer = 0.28;
          if (b.subCount <= 0) { b.aiState = 'chase'; b.aiTimer = 1.2; }
        }
      } else if (b.aiState === 'summon' && b.aiTimer <= 0) {
        b.aiState = 'chase'; b.aiTimer = 1.3;
      }
      return;
    }

    // ---- BOSS 2: KING GREASE-ROACH (4 Phases) ----
    // P1: Armored Ricochet Spin-Roll + Toxic Grease Mortars
    // P2: +Seismic Armor Slam (Dual expanding bullet rings!)
    // P3: +Oil Slick Cyclone (Leaves grease trails + fires spiral grease mid-roll!)
    // P4: +Kitchen Meltdown (Double wall-bursts, rapid mortar barrages & Acid Spitter summons!)
    if (b.type === 'boss2') {
      const p2 = b.phase >= 2;
      const p3 = b.phase >= 3;
      const p4 = b.phase >= 4;
      const spdMult = 1 + (b.phase - 1) * 0.16;

      if (b.aiState === 'chase') {
        b.angle = Math.atan2(dy, dx);
        b.x += dirX * b.speed * spdMult * dt;
        b.y += dirY * b.speed * spdMult * dt;
        resolveObstacles(b);

        if (b.aiTimer <= 0) {
          const r = Math.random();
          if (r < 0.38) {
            b.aiState = 'spinRoll';
            b.aiTimer = 2.2 + b.phase * 0.45;
            b.dirX = dirX; b.dirY = dirY;
            b.passiveTimer = 0.25;
            window.sound.playBossRoar();
            addShake(5);
          } else if (r < 0.66) {
            b.aiState = 'greaseMortar';
            b.aiTimer = 0.2;
            b.subCount = 2 + b.phase;
          } else if (p2 && r < 0.88) {
            // Phase 2+ NEW ABILITY: Seismic Armor Slam
            b.aiState = 'armorSlam';
            b.aiTimer = 0.5;
            spawnShockwave(b.x, b.y, 48, '#ffd147');
          } else if (p4) {
            // Phase 4 NEW ABILITY: Summon Acid Spitters
            b.aiState = 'summon';
            b.aiTimer = 0.5;
            spawnShockwave(b.x, b.y, 56, '#c8ff3b');
            spawnEnemy('spitter', b.x - 24, b.y);
            spawnEnemy('spitter', b.x + 24, b.y);
          } else {
            b.aiState = 'spinRoll';
            b.aiTimer = 2.2;
            b.dirX = dirX; b.dirY = dirY;
          }
        }
      } else if (b.aiState === 'spinRoll') {
        b.spinAngle += dt * 22;
        const rollSpd = 152 * spdMult;
        b.x += b.dirX * rollSpd * dt;
        b.y += b.dirY * rollSpd * dt;

        // Phase 3+ NEW ABILITY: Oil Slick Cyclone (grease trails with arm delay + spiral bullets mid-roll)
        if (p3 && b.passiveTimer <= 0) {
          b.passiveTimer = p4 ? 0.22 : 0.3;
          spawnHazard(b.x, b.y, 13, 5.5, 0.75);
          const a = b.spinAngle;
          for (let s = 0; s < 2; s++) {
            const ang = a + s * Math.PI;
            state.enemyBullets.push({
              x: b.x, y: b.y, vx: Math.cos(ang) * 105, vy: Math.sin(ang) * 105,
              radius: 3.2, damage: 15, life: 2.3, color: '#e8ff59',
            });
          }
        }

        let bounced = false;
        if (b.x <= WALL + b.radius) { b.x = WALL + b.radius; b.dirX = Math.abs(b.dirX); bounced = true; }
        if (b.x >= W - WALL - b.radius) { b.x = W - WALL - b.radius; b.dirX = -Math.abs(b.dirX); bounced = true; }
        if (b.y <= WALL + b.radius) { b.y = WALL + b.radius; b.dirY = Math.abs(b.dirY); bounced = true; }
        if (b.y >= H - WALL - b.radius) { b.y = H - WALL - b.radius; b.dirY = -Math.abs(b.dirY); bounced = true; }

        if (bounced) {
          addShake(6);
          window.sound.playExplosion();
          const burst = p4 ? 10 : 6;
          for (let s = 0; s < burst; s++) {
            const a = (Math.PI * 2 * s) / burst + rand(-0.15, 0.15);
            state.enemyBullets.push({
              x: b.x, y: b.y, vx: Math.cos(a) * 102, vy: Math.sin(a) * 102,
              radius: 3.2, damage: 15, life: 2.4, color: '#e8ff59',
            });
          }
        }

        if (b.aiTimer <= 0) {
          b.aiState = 'chase';
          b.aiTimer = p4 ? 0.95 : 1.3;
        }
      } else if (b.aiState === 'greaseMortar') {
        b.angle = Math.atan2(dy, dx);
        if (b.aiTimer <= 0) {
          const tx = state.player.x + rand(-34, 34);
          const ty = state.player.y + rand(-26, 26);
          // Puddle spawns ONLY after the telegraphed mortar lands!
          spawnMortar(tx, ty, '#e8ff59', 0.95, p4 ? 8 : 6, 18 + b.phase);
          b.subCount -= 1;
          b.aiTimer = p4 ? 0.26 : 0.36;
          if (b.subCount <= 0) { b.aiState = 'chase'; b.aiTimer = 1.3; }
        }
      } else if (b.aiState === 'armorSlam') {
        if (b.aiTimer <= 0) {
          addShake(9);
          window.sound.playExplosion();
          spawnShockwave(b.x, b.y, 100, '#ffd147');
          // Dual staggered rings!
          const n = 10 + b.phase * 2;
          for (let ring = 0; ring < 2; ring++) {
            const spd = ring === 0 ? 122 : 84;
            for (let s = 0; s < n; s++) {
              const a = (Math.PI * 2 * s) / n + ring * 0.16;
              state.enemyBullets.push({
                x: b.x, y: b.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
                radius: 3.4, damage: 16, life: 2.6, color: ring === 0 ? '#ffd147' : '#e8ff59',
              });
            }
          }
          b.aiState = 'chase';
          b.aiTimer = 1.3;
        }
      } else if (b.aiState === 'summon' && b.aiTimer <= 0) {
        b.aiState = 'chase'; b.aiTimer = 1.2;
      }
      return;
    }

    // ---- BOSS 3: EMPEROR COCKROACH PRIME (5 Phases) ----
    // P1: Shadow Blink Teleport + 4-Way Cross Plasma Lasers
    // P2: +Bullet-Hell Spiral Matrix
    // P3: +Destructible Hive Egg Sacs
    // P4: +Rotating Sweep Lasers & Homing Toxic Spore Orbs
    // P5: +Emperor Overdrive (8-Way Star Lasers, Dual Spirals & Mortar Strikes!)
    if (b.type === 'boss3') {
      const p2 = b.phase >= 2;
      const p3 = b.phase >= 3;
      const p4 = b.phase >= 4;
      const p5 = b.phase >= 5;
      const spdMult = 1 + (b.phase - 1) * 0.14;

      // Phase 4+ passive Homing Spore Orbs
      if (p4 && b.aiState === 'chase' && b.passiveTimer <= 0) {
        b.passiveTimer = p5 ? 1.8 : 2.5;
        for (let k = -1; k <= 1; k += 2) {
          const a = Math.atan2(dy, dx) + k * 0.8;
          state.enemyBullets.push({
            x: b.x, y: b.y, vx: Math.cos(a) * 68, vy: Math.sin(a) * 68,
            radius: 3.8, damage: 17, life: 4.0, color: '#ff3b9a', homing: true,
          });
        }
      }

      if (b.aiState === 'chase') {
        b.angle = Math.atan2(dy, dx);
        b.x += dirX * b.speed * spdMult * dt;
        b.y += dirY * b.speed * spdMult * dt;
        resolveObstacles(b);

        if (b.aiTimer <= 0) {
          const r = Math.random();
          if (r < 0.34) {
            b.aiState = 'blinkOut';
            b.aiTimer = p5 ? 0.34 : 0.45;
            b.teleportTarget = {
              x: clamp(rand(WALL + 45, W - WALL - 45), WALL + 35, W - WALL - 35),
              y: clamp(rand(WALL + 40, H - WALL - 40), WALL + 35, H - WALL - 35),
            };
            spawnParticles(b.x, b.y, 18, '#b54cff', 20, 90, 2, 3, 0.35);
          } else if (p2 && r < 0.68) {
            b.aiState = 'bulletSpiral';
            b.aiTimer = 0.08;
            b.subCount = p5 ? 16 : p4 ? 12 : 9;
            b.spinAngle = Math.atan2(dy, dx);
          } else if (p3 && r < 0.88) {
            b.aiState = 'spawnEggs';
            b.aiTimer = 0.55;
            const existingEggs = state.enemies.filter((e) => e.type === 'egg').length;
            if (existingEggs < 4) {
              const eggCount = p5 ? 3 : 2;
              for (let k = 0; k < eggCount; k++) {
                spawnEnemy('egg', rand(WALL + 40, W - WALL - 40), rand(WALL + 40, H - WALL - 40));
              }
              spawnShockwave(b.x, b.y, 56, '#b54cff');
              window.sound.playBossRoar();
            }
          } else if (p5) {
            // Phase 5 NEW ABILITY: Overdrive Mortar Barrage
            b.aiState = 'mortarRain';
            b.aiTimer = 0.14;
            b.subCount = 6;
          } else {
            // Fallback to blink in Phase 1
            b.aiState = 'blinkOut';
            b.aiTimer = 0.45;
            b.teleportTarget = { x: rand(WALL + 45, W - WALL - 45), y: rand(WALL + 40, H - WALL - 40) };
          }
        }
      } else if (b.aiState === 'blinkOut') {
        if (b.aiTimer <= 0) {
          const oldX = b.x;
          const oldY = b.y;
          b.x = b.teleportTarget.x;
          b.y = b.teleportTarget.y;
          resolveObstacles(b);
          spawnShockwave(b.x, b.y, 44, '#52ffea');

          // Clones espectrales al teletransportarse: dejan láseres cruzados más peligrosos!
          const clonePositions = [{ x: oldX, y: oldY }];
          if (p3) {
            clonePositions.push({
              x: clamp(W - oldX, WALL + 36, W - WALL - 36),
              y: clamp(H - oldY, WALL + 36, H - WALL - 36),
            });
          }
          if (p5) {
            clonePositions.push({
              x: clamp(W - b.x, WALL + 36, W - WALL - 36),
              y: clamp(H - b.y, WALL + 36, H - WALL - 36),
            });
          }
          const cloneDur = p4 ? 1.7 : 1.25;
          for (const cp of clonePositions) {
            state.bossClones.push({
              x: cp.x, y: cp.y,
              angle: Math.atan2(target.y - cp.y, target.x - cp.x),
              life: cloneDur, maxLife: cloneDur, type: 'boss3',
            });
            spawnShockwave(cp.x, cp.y, 26, '#b54cff');
            const ca = Math.atan2(target.y - cp.y, target.x - cp.x);
            const cloneAngles = p4 ? [ca, ca + Math.PI / 2] : [ca];
            for (const la of cloneAngles) {
              state.lasers.push({
                x: cp.x, y: cp.y,
                angle: la,
                rotSpeed: p5 ? 0.35 : 0,
                warnTimer: p5 ? 0.6 : 0.78,
                fireTimer: p4 ? 1.0 : 0.45,
                fired: false,
              });
            }
          }

          const angles = p5 ? [0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4] : [0, Math.PI / 2];
          const baseRot = rand(0, Math.PI / 4);
          const rotSpeed = p4 ? (Math.random() < 0.5 ? 0.55 : -0.55) : 0; // Rotating lasers in Phase 4+!
          for (const a of angles) {
            state.lasers.push({
              x: b.x, y: b.y,
              angle: a + baseRot,
              rotSpeed,
              warnTimer: p5 ? 0.52 : 0.72,
              fireTimer: p4 ? 1.15 : 0.48,
              fired: false,
            });
          }
          b.aiState = 'laserHold';
          b.aiTimer = p4 ? 1.65 : 1.2;
        }
      } else if (b.aiState === 'laserHold') {
        if (b.aiTimer <= 0) {
          b.aiState = 'chase';
          b.aiTimer = p5 ? 0.75 : 1.25;
        }
      } else if (b.aiState === 'bulletSpiral') {
        b.angle = b.spinAngle;
        if (b.aiTimer <= 0) {
          const arms = p5 ? 6 : p4 ? 5 : 4;
          for (let aIdx = 0; aIdx < arms; aIdx++) {
            const a = b.spinAngle + (Math.PI * 2 * aIdx) / arms;
            state.enemyBullets.push({
              x: b.x + Math.cos(a) * 14, y: b.y + Math.sin(a) * 14,
              vx: Math.cos(a) * 106 * spdMult, vy: Math.sin(a) * 106 * spdMult,
              radius: 3.1, damage: 16, life: 2.9, color: p5 ? '#ff3b9a' : '#52ffea',
            });
          }
          b.spinAngle += 0.32;
          b.subCount -= 1;
          b.aiTimer = p5 ? 0.12 : 0.16;
          if (b.subCount <= 0) { b.aiState = 'chase'; b.aiTimer = 1.1; }
        }
      } else if (b.aiState === 'mortarRain') {
        if (b.aiTimer <= 0) {
          spawnMortar(state.player.x + rand(-34, 34), state.player.y + rand(-28, 28), '#ff3b9a', 0.85, 10);
          b.subCount -= 1;
          b.aiTimer = 0.24;
          if (b.subCount <= 0) { b.aiState = 'chase'; b.aiTimer = 0.9; }
        }
      } else if (b.aiState === 'spawnEggs' && b.aiTimer <= 0) {
        b.aiState = 'chase'; b.aiTimer = 1.2;
      }
    }

    // ---- BOSS 4: SEÑOR DE LA CENIZA (Soulslike 5 Phases) ----
    if (b.type === 'boss4') {
      const p2 = b.phase >= 2, p3 = b.phase >= 3, p4 = b.phase >= 4, p5 = b.phase >= 5;
      const spdMult = 1 + (b.phase - 1) * 0.12;

      if (b.aiState === 'chase') {
        b.angle = Math.atan2(dy, dx);
        b.x += dirX * b.speed * spdMult * dt;
        b.y += dirY * b.speed * spdMult * dt;
        resolveObstacles(b);

        if (b.aiTimer <= 0) {
          const r = Math.random();
          if (r < 0.36) {
            b.aiState = 'telegraphCharge';
            b.aiTimer = p4 ? 0.85 : 1.0;
            b.comboLeft = p4 ? 3 : p2 ? 2 : 1;
            b.dirX = dirX; b.dirY = dirY;
            b.angle = Math.atan2(dy, dx);
          } else if (r < 0.68) {
            // Cinder Greatsword Sweeping Arc
            const count = p5 ? 9 : p3 ? 7 : 5;
            const aim = Math.atan2(dy, dx);
            for (let k = 0; k < count; k++) {
              const a = aim + (k - (count - 1) / 2) * 0.18;
              state.enemyBullets.push({
                x: b.x + Math.cos(a) * 14, y: b.y + Math.sin(a) * 14,
                vx: Math.cos(a) * 128 * spdMult, vy: Math.sin(a) * 128 * spdMult,
                radius: 3.6, damage: 19, life: 2.3, color: '#ff9f1c',
              });
            }
            window.sound.playShoot();
            b.aiTimer = p4 ? 0.9 : 1.25;
          } else if (p3 && r < 0.86) {
            // Ember Nova Ring
            const ring = p5 ? 18 : 14;
            for (let k = 0; k < ring; k++) {
              const a = (Math.PI * 2 * k) / ring;
              state.enemyBullets.push({
                x: b.x, y: b.y,
                vx: Math.cos(a) * 105 * spdMult, vy: Math.sin(a) * 105 * spdMult,
                radius: 3.4, damage: 17, life: 2.6, color: '#ff595e',
              });
            }
            spawnShockwave(b.x, b.y, 65, '#ff9f1c');
            window.sound.playBossRoar();
            b.aiTimer = 1.2;
          } else if (p2) {
            // Soulslike Chain Fire Pillars (+ or X pattern across the arena!)
            const cx = target.x, cy = target.y;
            const offsets = [[0, 0], [-42, 0], [42, 0], [0, -42], [0, 42]];
            offsets.forEach(([ox, oy], idx) => {
              spawnMortar(cx + ox, cy + oy, '#ff9f1c', 0.85 + idx * 0.14, p5 ? 8 : 6, p4 ? 18 : 0);
            });
            b.aiTimer = 1.35;
          } else {
            b.aiTimer = 1.0;
          }
        }
      } else if (b.aiState === 'telegraphCharge') {
        if (b.aiTimer <= 0) {
          b.aiState = 'dashCombo';
          b.aiTimer = 0.28;
          window.sound.playDash();
        }
      } else if (b.aiState === 'dashCombo') {
        b.x += b.dirX * 190 * spdMult * dt;
        b.y += b.dirY * 190 * spdMult * dt;
        resolveObstacles(b);
        if (Math.random() < 0.35) {
          state.enemyBullets.push({
            x: b.x, y: b.y, vx: rand(-35, 35), vy: rand(-35, 35),
            radius: 3, damage: 15, life: 1.8, color: '#ffd147',
          });
        }
        if (b.aiTimer <= 0) {
          if (p4) spawnHazard(b.x, b.y, 20, 4.5, 0.65);
          b.comboLeft = (b.comboLeft || 1) - 1;
          if (b.comboLeft > 0) {
            const ndx = target.x - b.x;
            const ndy = target.y - b.y;
            const nl = Math.hypot(ndx, ndy) || 1;
            b.dirX = ndx / nl; b.dirY = ndy / nl;
            b.angle = Math.atan2(ndy, ndx);
            b.aiState = 'telegraphCharge';
            b.aiTimer = 0.6;
          } else {
            b.aiState = 'chase';
            b.aiTimer = p4 ? 0.85 : 1.25;
          }
        }
      }
    }

    // ---- BOSS 5: REY EXÁNIME (WoW Icecrown Raid Boss, 5 Phases) ----
    if (b.type === 'boss5') {
      const p2 = b.phase >= 2, p3 = b.phase >= 3, p4 = b.phase >= 4, p5 = b.phase >= 5;
      const spdMult = 1 + (b.phase - 1) * 0.11;

      if (b.aiState === 'chase') {
        b.angle = Math.atan2(dy, dx);
        b.x += dirX * b.speed * spdMult * dt;
        b.y += dirY * b.speed * spdMult * dt;
        resolveObstacles(b);

        if (b.aiTimer <= 0) {
          const r = Math.random();
          if (r < 0.30) {
            // Profanar (Defile): shadow-frost pool under players with fair 0.85s arm delay
            for (const pl of getAllPlayers()) {
              if (!pl.downed) spawnHazard(pl.x, pl.y, p5 ? 28 : 22, 6.0, 0.85);
            }
            spawnShockwave(b.x, b.y, 48, '#52ffea');
            b.aiTimer = p4 ? 1.15 : 1.45;
          } else if (p2 && r < 0.56) {
            // Orbe de Escarcha (Frozen Orb): slow giant orb pulsing radial bolts as it travels!
            const a = Math.atan2(dy, dx);
            state.enemyBullets.push({
              x: b.x + Math.cos(a) * 14, y: b.y + Math.sin(a) * 14,
              vx: Math.cos(a) * 52, vy: Math.sin(a) * 52,
              radius: 7.5, damage: 20, life: 4.5, color: '#52ffea',
              frozenOrb: true, pulseTimer: 0.45,
            });
            window.sound.playShoot();
            b.aiTimer = 1.25;
          } else if (p4 && r < 0.80) {
            // Muro de Escarcha (WoW Raid Ice Wall with a clear Safe Gap!)
            const horiz = Math.random() < 0.5;
            const gapIdx = Math.floor(rand(2, 9));
            if (horiz) {
              const fromTop = b.y < H / 2;
              const startY = fromTop ? WALL + 10 : H - WALL - 10;
              const vy = fromTop ? 86 * spdMult : -86 * spdMult;
              for (let k = 0; k <= 11; k++) {
                if (k === gapIdx || k === gapIdx + 1) continue;
                const bx = WALL + 24 + k * ((W - WALL * 2 - 48) / 11);
                state.enemyBullets.push({ x: bx, y: startY, vx: 0, vy, radius: 4.0, damage: 18, life: 3.6, color: '#72efdd' });
              }
            } else {
              const fromLeft = b.x < W / 2;
              const startX = fromLeft ? WALL + 10 : W - WALL - 10;
              const vx = fromLeft ? 95 * spdMult : -95 * spdMult;
              for (let k = 0; k <= 8; k++) {
                if (k === Math.min(6, gapIdx) || k === Math.min(7, gapIdx + 1)) continue;
                const by = WALL + 20 + k * ((H - WALL * 2 - 40) / 8);
                state.enemyBullets.push({ x: startX, y: by, vx, vy: 0, radius: 4.0, damage: 18, life: 4.6, color: '#72efdd' });
              }
            }
            window.sound.playBossRoar();
            b.aiTimer = p5 ? 1.25 : 1.55;
          } else if (p3 && r < 0.93 && state.enemies.length < 9) {
            // Alzar a los Caídos (Scourge adds)
            spawnEnemy('charger', rand(WALL + 30, W - WALL - 30), rand(WALL + 30, H - WALL - 30));
            spawnEnemy('frostmage', rand(WALL + 30, W - WALL - 30), rand(WALL + 30, H - WALL - 30));
            window.sound.playBossRoar();
            b.aiTimer = 1.4;
          } else {
            // Frostmourne Fan
            const aim = Math.atan2(dy, dx);
            for (let k = -2; k <= 2; k++) {
              const a = aim + k * 0.2;
              state.enemyBullets.push({
                x: b.x, y: b.y, vx: Math.cos(a) * 118 * spdMult, vy: Math.sin(a) * 118 * spdMult,
                radius: 3.6, damage: 18, life: 2.5, color: '#52ffea',
              });
            }
            b.aiTimer = 1.1;
          }
        }
      }
    }

    // ---- BOSS 6: DIOS ANTIGUO DEL ENJAMBRE (Old God Raid Boss, 6 Phases) ----
    if (b.type === 'boss6') {
      const p2 = b.phase >= 2, p3 = b.phase >= 3, p4 = b.phase >= 4, p5 = b.phase >= 5, p6 = b.phase >= 6;
      const spdMult = 1 + (b.phase - 1) * 0.11;

      if (p4 && b.aiState === 'chase' && b.passiveTimer <= 0) {
        b.passiveTimer = p6 ? 2.0 : 2.8;
        const a = Math.atan2(dy, dx);
        state.enemyBullets.push({
          x: b.x, y: b.y, vx: Math.cos(a) * 74, vy: Math.sin(a) * 74,
          radius: 4.0, damage: 20, life: 4.2, color: '#ff3859', homing: true,
        });
      }

      if (b.aiState === 'chase') {
        b.angle = Math.atan2(dy, dx);
        b.x += dirX * b.speed * spdMult * dt;
        b.y += dirY * b.speed * spdMult * dt;
        resolveObstacles(b);

        if (b.aiTimer <= 0) {
          const r = Math.random();
          if (r < 0.32) {
            // Mirada de C'thun: Rayo Ocular Barrido (1 rayo masivo giratorio, obliga a rotar!)
            const startA = Math.atan2(dy, dx) + 0.65;
            const beams = p5 ? 2 : 1;
            for (let k = 0; k < beams; k++) {
              state.lasers.push({
                x: b.x, y: b.y,
                angle: startA + k * Math.PI,
                rotSpeed: (Math.random() < 0.5 ? 1 : -1) * (p6 ? 1.05 : 0.82),
                warnTimer: 0.95,
                fireTimer: p5 ? 2.1 : 1.8,
                fired: false,
              });
            }
            window.sound.playBossRoar();
            b.aiState = 'eyeBeamHold';
            b.aiTimer = p5 ? 3.05 : 2.75;
          } else if (p2 && r < 0.58) {
            // Prisión del Vacío: anillo que se cierra alrededor del jugador con un hueco para escapar
            const ring = p6 ? 14 : 11;
            const gap = Math.floor(rand(0, ring));
            for (let k = 0; k < ring; k++) {
              if (k === gap || k === (gap + 1) % ring) continue;
              const a = (Math.PI * 2 * k) / ring;
              const sx = clamp(target.x + Math.cos(a) * 86, WALL + 12, W - WALL - 12);
              const sy = clamp(target.y + Math.sin(a) * 86, WALL + 12, H - WALL - 12);
              const inA = Math.atan2(target.y - sy, target.x - sx);
              state.enemyBullets.push({
                x: sx, y: sy, vx: Math.cos(inA) * 58, vy: Math.sin(inA) * 58,
                radius: 3.4, damage: 17, life: 1.9, color: '#b54cff',
              });
            }
            spawnShockwave(target.x, target.y, 86, '#b54cff');
            b.aiTimer = 1.4;
          } else if (p3 && r < 0.80) {
            // Tentáculos y Acechadores del Abismo
            if (state.enemies.length < 9) {
              spawnEnemy('voidstalker', rand(WALL + 35, W - WALL - 35), rand(WALL + 35, H - WALL - 35));
              if (p5) spawnEnemy('frostmage', rand(WALL + 35, W - WALL - 35), rand(WALL + 35, H - WALL - 35));
            } else {
              for (let k = 0; k < 4; k++) {
                spawnMortar(target.x + rand(-65, 65), target.y + rand(-50, 50), '#b54cff', 0.9, 8, 0);
              }
            }
            b.aiTimer = 1.3;
          } else {
            const ring = p6 ? 16 : 12;
            for (let k = 0; k < ring; k++) {
              const a = (Math.PI * 2 * k) / ring;
              state.enemyBullets.push({
                x: b.x, y: b.y, vx: Math.cos(a) * 112 * spdMult, vy: Math.sin(a) * 112 * spdMult,
                radius: 3.5, damage: 18, life: 2.7, color: '#d66bff',
              });
            }
            b.aiTimer = 1.05;
          }
        }
      } else if (b.aiState === 'eyeBeamHold' && b.aiTimer <= 0) {
        b.aiState = 'chase'; b.aiTimer = p6 ? 0.85 : 1.2;
      }
    }

    // ---- BOSS 7: RAGNAROS CUCARACHO (WoW Molten Core / Firelands, 5 Phases) ----
    if (b.type === 'boss7') {
      const p2 = b.phase >= 2, p3 = b.phase >= 3, p4 = b.phase >= 4, p5 = b.phase >= 5;
      const spdMult = 1 + (b.phase - 1) * 0.1;

      if (b.aiState === 'chase') {
        b.angle = Math.atan2(dy, dx);
        b.x += dirX * b.speed * spdMult * dt;
        b.y += dirY * b.speed * spdMult * dt;
        resolveObstacles(b);

        if (b.aiTimer <= 0) {
          const r = Math.random();
          if (p2 && !b.shieldActive && !state.raidZone && r < 0.30) {
            // Mecánica WoW: Escudo Ígneo + Marca + Runa de Agua para romper escudo!
            b.shieldActive = true;
            target.markedTimer = 6.0;
            const zx = clamp(target.x > W / 2 ? WALL + 55 : W - WALL - 55, WALL + 40, W - WALL - 40);
            const zy = clamp(target.y > H / 2 ? WALL + 48 : H - WALL - 48, WALL + 40, H - WALL - 40);
            state.raidZone = {
              x: zx, y: zy, radius: 24, color: '#52ffea',
              timer: 6.0, maxTimer: 6.0, mode: 'break_shield',
              label: '¡LLEVA LA MARCA AQUÍ!', soakTime: 0,
            };
            showBanner('¡ESCUDO ÍGNEO!', '¡Lleva la MARCA a la Runa Azul para romper el escudo!', 2.6);
            window.sound.playBossRoar();
            b.aiTimer = 1.4;
          } else if (p3 && r < 0.56) {
            // Oleada de Magma (línea de fuego que cruza la sala)
            const fromTop = Math.random() < 0.5;
            const gap = Math.floor(rand(2, 9));
            const startY = fromTop ? WALL + 10 : H - WALL - 10;
            const vy = fromTop ? 88 * spdMult : -88 * spdMult;
            for (let k = 0; k <= 10; k++) {
              if (k === gap || k === gap + 1) continue;
              const bx = WALL + 24 + k * ((W - WALL * 2 - 48) / 10);
              state.enemyBullets.push({ x: bx, y: startY, vx: 0, vy, radius: 4.2, damage: 19, life: 3.4, color: '#ff9f1c' });
            }
            b.aiTimer = 1.4;
          } else if (p4 && r < 0.78 && state.enemies.length < 8) {
            // Hijos de la Llama
            spawnEnemy('infernal', rand(WALL + 35, W - WALL - 35), rand(WALL + 35, H - WALL - 35));
            spawnEnemy('bomber', rand(WALL + 35, W - WALL - 35), rand(WALL + 35, H - WALL - 35));
            window.sound.playBossRoar();
            b.aiTimer = 1.4;
          } else {
            // Martillo de Sulfuras (martillazo + morteros en cruz)
            const ring = p5 ? 14 : 10;
            for (let k = 0; k < ring; k++) {
              const a = (Math.PI * 2 * k) / ring;
              state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 112 * spdMult, vy: Math.sin(a) * 112 * spdMult, radius: 3.6, damage: 18, life: 2.4, color: '#ff6b35' });
            }
            spawnMortar(target.x, target.y, '#ff9f1c', 0.9, 8, 16);
            b.aiTimer = 1.25;
          }
        }
      }
    }

    // ---- BOSS 8: ARCHIMONDE DEL ENJAMBRE (WoW Legion Raid Boss, 6 Phases) ----
    if (b.type === 'boss8') {
      const p2 = b.phase >= 2, p3 = b.phase >= 3, p4 = b.phase >= 4, p5 = b.phase >= 5, p6 = b.phase >= 6;
      const spdMult = 1 + (b.phase - 1) * 0.1;

      if (b.aiState === 'chase') {
        b.angle = Math.atan2(dy, dx);
        b.x += dirX * b.speed * spdMult * dt;
        b.y += dirY * b.speed * spdMult * dt;
        resolveObstacles(b);

        if (b.aiTimer <= 0) {
          const r = Math.random();
          if (p2 && !state.raidZone && r < 0.30) {
            // Mecánica WoW Soak: Sello Vil (párate dentro 0.6s para absorberlo y aturdir al jefe!)
            const zx = clamp(rand(WALL + 60, W - WALL - 60), WALL + 45, W - WALL - 45);
            const zy = clamp(rand(WALL + 50, H - WALL - 50), WALL + 45, H - WALL - 45);
            state.raidZone = {
              x: zx, y: zy, radius: 24, color: '#6ce048',
              timer: 3.8, maxTimer: 3.8, mode: 'soak',
              label: '¡ABSORBE EL SELLO!', soakTime: 0,
            };
            showBanner('¡SELLO DE LA LEGIÓN!', '¡Párate en el círculo verde antes de que explote!', 2.4);
            window.sound.playBossRoar();
            b.aiTimer = 1.45;
          } else if (p4 && r < 0.56) {
            // Fuego Vil Persecutor (orbes lentos que dejan charcos)
            const a = Math.atan2(dy, dx);
            state.enemyBullets.push({
              x: b.x, y: b.y, vx: Math.cos(a) * 76, vy: Math.sin(a) * 76,
              radius: 4.5, damage: 19, life: 4.0, color: '#6ce048', homing: true,
            });
            b.aiTimer = 1.2;
          } else if (p3 && r < 0.78 && state.enemies.length < 8) {
            spawnEnemy('shadowpriest', rand(WALL + 35, W - WALL - 35), rand(WALL + 35, H - WALL - 35));
            spawnEnemy('voidstalker', rand(WALL + 35, W - WALL - 35), rand(WALL + 35, H - WALL - 35));
            b.aiTimer = 1.4;
          } else {
            // Lluvia del Caos
            const mCount = p5 ? 5 : 3;
            for (let k = 0; k < mCount; k++) {
              spawnMortar(target.x + rand(-65, 65), target.y + rand(-50, 50), '#6ce048', 0.95, 8, p5 ? 18 : 0);
            }
            const aim = Math.atan2(dy, dx);
            for (let k = -2; k <= 2; k++) {
              const a = aim + k * 0.22;
              state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 118 * spdMult, vy: Math.sin(a) * 118 * spdMult, radius: 3.5, damage: 18, life: 2.3, color: '#6ce048' });
            }
            b.aiTimer = 1.25;
          }
        }
      }
    }

    // ---- BOSS 9: TITÁN SARGENTO (WoW Cosmic Final Raid Boss, 6 Phases) ----
    if (b.type === 'boss9') {
      const p2 = b.phase >= 2, p3 = b.phase >= 3, p4 = b.phase >= 4, p5 = b.phase >= 5, p6 = b.phase >= 6;
      const spdMult = 1 + (b.phase - 1) * 0.1;

      if (b.aiState === 'chase') {
        b.angle = Math.atan2(dy, dx);
        b.x += dirX * b.speed * spdMult * dt;
        b.y += dirY * b.speed * spdMult * dt;
        resolveObstacles(b);

        if (b.aiTimer <= 0) {
          const r = Math.random();
          if (p2 && !b.shieldActive && !state.raidZone && r < 0.28) {
            // Barrera Titánica: lleva la Marca Cósmica a la Runa de Sobrecarga para romper su escudo!
            b.shieldActive = true;
            target.markedTimer = 5.5;
            const zx = clamp(target.x > W / 2 ? WALL + 58 : W - WALL - 58, WALL + 42, W - WALL - 42);
            const zy = clamp(target.y > H / 2 ? WALL + 48 : H - WALL - 48, WALL + 42, H - WALL - 42);
            state.raidZone = {
              x: zx, y: zy, radius: 24, color: '#ffd147',
              timer: 5.5, maxTimer: 5.5, mode: 'break_shield',
              label: '¡ROMPE SU ESCUDO AQUÍ!', soakTime: 0,
            };
            showBanner('¡BARRERA TITÁNICA!', '¡Lleva la MARCA a la Runa Dorada para destruir su escudo!', 2.6);
            window.sound.playBossRoar();
            b.aiTimer = 1.35;
          } else if (p4 && r < 0.54) {
            // Rayos del Titán (cruz rotatoria)
            const base = rand(0, Math.PI / 4);
            for (let k = 0; k < 4; k++) {
              state.lasers.push({
                x: b.x, y: b.y, angle: base + (Math.PI / 2) * k,
                rotSpeed: p5 ? 0.55 : 0.35, warnTimer: 0.72, fireTimer: 1.15, fired: false,
              });
            }
            b.aiState = 'laserHold';
            b.aiTimer = 1.7;
          } else if (p3 && r < 0.78) {
            // Espiral de Estrellas Caídas
            const arms = p6 ? 6 : 5;
            const base = state.time * 2.5;
            for (let k = 0; k < arms; k++) {
              const a = base + (Math.PI * 2 * k) / arms;
              state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 116 * spdMult, vy: Math.sin(a) * 116 * spdMult, radius: 3.6, damage: 19, life: 2.6, color: '#74c0fc' });
            }
            if (p5) spawnMortar(target.x + rand(-40, 40), target.y + rand(-35, 35), '#ffd147', 0.9, 10, 0);
            b.aiTimer = 0.85;
          } else {
            // Anillo de Aniquilación (con salida)
            const ring = p6 ? 18 : 14;
            const gap = Math.floor(rand(0, ring));
            for (let k = 0; k < ring; k++) {
              if (k === gap || k === (gap + 1) % ring) continue;
              const a = (Math.PI * 2 * k) / ring;
              state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 108 * spdMult, vy: Math.sin(a) * 108 * spdMult, radius: 3.6, damage: 19, life: 2.8, color: '#ffd147' });
            }
            b.aiTimer = 1.1;
          }
        }
      } else if (b.aiState === 'laserHold' && b.aiTimer <= 0) {
        b.aiState = 'chase'; b.aiTimer = 1.1;
      }
    }
  }

  // ---- MULTIPLAYER SNAPSHOT & CLIENT SYNC ----
  function getLocalPlayerInput(p) {
    let angle = p.angle;
    if (isTouchMobile || cheat.autoAim) {
      let best = null, bestD = Infinity;
      for (const e of state.enemies) {
        if (e.dead || (e.isBoss && e.stunned)) continue;
        const d = dist(p.x, p.y, e.x, e.y);
        if (d < bestD) { bestD = d; best = e; }
      }
      if (best) {
        state.mobileTarget = best;
        angle = Math.atan2(best.y - p.y, best.x - p.x);
      } else if (touchState.moveX !== 0 || touchState.moveY !== 0) {
        angle = Math.atan2(touchState.moveY, touchState.moveX);
      } else if (!isTouchMobile) {
        angle = Math.atan2(mouse.y - p.y, mouse.x - p.x);
      }
    } else {
      angle = Math.atan2(mouse.y - p.y, mouse.x - p.x);
    }

    let mx = 0, my = 0;
    if (keys['w'] || keys['arrowup']) my -= 1;
    if (keys['s'] || keys['arrowdown']) my += 1;
    if (keys['a'] || keys['arrowleft']) mx -= 1;
    if (keys['d'] || keys['arrowright']) mx += 1;
    if (gpState.moveX !== 0 || gpState.moveY !== 0) {
      mx = gpState.moveX;
      my = gpState.moveY;
    } else if (touchState.moveX !== 0 || touchState.moveY !== 0) {
      mx = touchState.moveX;
      my = touchState.moveY;
    }
    const l = Math.hypot(mx, my);
    if (l > 1) { mx /= l; my /= l; }

    return {
      mx,
      my,
      angle,
      shoot: !!(mouse.down || gpState.shoot || touchState.shooting),
      dash: !!(keys['space'] || keys['shift'] || gpState.dash || touchState.dash),
    };
  }

  function sendWorldState() {
    if (!mp.active || !mp.isHost || !mp.ws || mp.ws.readyState !== 1) return;
    if (mp.ws.bufferedAmount > diag.stats.maxBuffered) diag.stats.maxBuffered = mp.ws.bufferedAmount;
    if (mp.ws.bufferedAmount > 32768) {
      diag.stats.snapDropped++;
      diag.log('NET', `Host drop snap buf=${mp.ws.bufferedAmount}`, 'hdrop', 2000);
      return;
    }

    const r1 = (n) => Math.round(n * 10) / 10;
    const r2 = (n) => Math.round(n * 100) / 100;

    const payload = JSON.stringify({
      type: 'world_state',
      w: state.worldIdx,
      s: state.stageInWorld,
      el: state.endlessLoop,
      sm: state.speedMult,
      sc: state.score,
      kl: state.kills,
      cb: state.combo,
      sq: state.spawnQueue.length,
      be: Math.round(state.bossElapsed),
      pl: mp.players.map((pl) => ({
        id: pl.id, name: pl.name, skin: pl.skin,
        x: r1(pl.x), y: r1(pl.y),
        vx: Math.round(pl.vx || 0), vy: Math.round(pl.vy || 0),
        a: r2(pl.angle),
        hp: Math.round(pl.hp), mhp: pl.maxHp,
        dt: r1(pl.dashTimer), dc: pl.dashCooldown, dd: r2(pl.dashDuration || 0.16),
        spd: Math.round(pl.speed || 105), fr: r2(pl.fireRate || 6.5),
        ms: pl.multiShot || 1, sp: r2(pl.spread || 0.12),
        bs: Math.round(pl.bulletSpeed || 320), br: r1(pl.bulletRadius || 2.8),
        dn: pl.downed ? 1 : 0, rp: r2(pl.reviveProgress),
        rc: r1(pl.recoil), mf: pl.muzzleFlash > 0 ? 1 : 0,
        wp: r1(pl.walkPhase), iv: r1(pl.invulnTimer),
        ra: pl.raidAura, ob: pl.orbitals, oa: r2(pl.orbitalAngle),
        dr: pl.drones || 0, da: r2(pl.droneAngle || 0),
        mk: r1(pl.markedTimer || 0),
        ab: r1(pl.auraBlockCd),
      })),
      en: state.enemies.map((e) => {
        const arr = [
          e.id, e.type, r1(e.x), r1(e.y),
          Math.round(e.vx || 0), Math.round(e.vy || 0),
          e.radius, Math.round(e.hp), e.maxHp,
          r2(e.angle), r1(e.animTimer), e.hitFlash > 0 ? 1 : 0,
        ];
        if (e.isBoss) {
          arr.push(
            1, e.name, e.barsLeft, e.totalBars,
            e.phase, e.stunned ? 1 : 0, r1(e.stunTimer || 0),
            e.aiState, r2(e.spinAngle || 0),
            r2(e.dirX || 0), r2(e.dirY || 0),
            r1(e.phaseShiftTimer || 0),
            e.teleportTarget ? [Math.round(e.teleportTarget.x), Math.round(e.teleportTarget.y)] : null,
            e.shieldActive ? 1 : 0
          );
        }
        return arr;
      }),
      bu: state.bullets.map((b) => [r1(b.x), r1(b.y), Math.round(b.vx), Math.round(b.vy), b.radius]),
      eb: state.enemyBullets.map((eb) => [r1(eb.x), r1(eb.y), Math.round(eb.vx), Math.round(eb.vy), eb.radius, eb.color]),
      hz: state.hazards.map((h) => [Math.round(h.x), Math.round(h.y), h.radius, r1(h.life), h.maxLife, r1(h.armDelay)]),
      mt: state.mortars.map((m) => [Math.round(m.x), Math.round(m.y), m.radius, r2(m.timer), m.maxTimer, m.color]),
      ls: state.lasers.map((ls) => [Math.round(ls.x), Math.round(ls.y), r2(ls.angle), r2(ls.warnTimer)]),
      bc: state.bossClones.map((c) => [Math.round(c.x), Math.round(c.y), r2(c.angle), r2(c.life), c.maxLife, c.type]),
      rz: state.raidZone ? [Math.round(state.raidZone.x), Math.round(state.raidZone.y), state.raidZone.radius, state.raidZone.color, r1(state.raidZone.timer), state.raidZone.maxTimer, state.raidZone.label] : null,
      pk: state.pickups.map((pk) => [Math.round(pk.x), Math.round(pk.y), r1(pk.life), r1(pk.bobPhase)]),
    });
    diag.stats.snapCount++;
    if (payload.length > diag.stats.maxSnapBytes) diag.stats.maxSnapBytes = payload.length;
    mp.ws.send(payload);
  }

  function applyWorldSnapshot(snap) {
    const nowMs = performance.now();
    diag.stats.snapCount++;
    if (diag.lastSnapRxMs > 0) {
      const gap = Math.round(nowMs - diag.lastSnapRxMs);
      if (gap > diag.stats.maxSnapGapMs) diag.stats.maxSnapGapMs = gap;
      if (gap > 140) {
        diag.stats.snapGaps++;
        diag.log('LAG', `Snap gap ${gap}ms (en=${(snap.en || []).length} eb=${(snap.eb || []).length})`, 'sgap', 1200);
      }
    }
    diag.lastSnapRxMs = nowMs;

    state.worldIdx = snap.w;
    state.stageInWorld = snap.s;
    state.endlessLoop = snap.el;
    if (snap.sm) state.speedMult = snap.sm;
    state.score = snap.sc;
    state.kills = snap.kl;
    state.combo = snap.cb;
    state.bossElapsed = snap.be || 0;
    state.spawnQueue = new Array(snap.sq || 0);

    if (snap.pl) {
      const oldMap = new Map(mp.players.map((p) => [p.id, p]));
      mp.players = snap.pl.map((sp) => {
        const mapped = {
          id: sp.id, name: sp.name, skin: sp.skin,
          x: sp.x, y: sp.y, vx: sp.vx, vy: sp.vy, angle: sp.a,
          hp: sp.hp, maxHp: sp.mhp, dashTimer: sp.dt, dashCooldown: sp.dc,
          dashDuration: sp.dd || 0.16,
          speed: sp.spd || 105, fireRate: sp.fr || 6.5,
          multiShot: sp.ms || 1, spread: sp.sp || 0.12,
          bulletSpeed: sp.bs || 320, bulletRadius: sp.br || 2.8,
          downed: !!sp.dn, reviveProgress: sp.rp, recoil: sp.rc, muzzleFlash: sp.mf,
          walkPhase: sp.wp, invulnTimer: sp.iv, raidAura: sp.ra, orbitals: sp.ob,
          orbitalAngle: sp.oa, drones: sp.dr || 0, droneAngle: sp.da || 0, markedTimer: sp.mk || 0, auraBlockCd: sp.ab,
        };
        const old = oldMap.get(sp.id);
        if (old) {
          const curX = old.x;
          const curY = old.y;
          const curAngle = old.angle;
          const prevHp = old.hp;
          const isMe = sp.id === mp.myId;

          if (sp.hp < prevHp) {
            spawnParticles(curX, curY, 10, '#ff3859', 25, 80, 1, 3, 0.3);
            spawnFloatingText(curX, curY - 10, `-${Math.round(prevHp - sp.hp)}`, '#ff595e', true);
            if (isMe) { window.sound.playPlayerHurt(); addShake(6); }
          } else if (sp.hp > prevHp) {
            spawnParticles(curX, curY, 6, '#4ade80', 18, 55, 1, 2, 0.28);
            if (isMe) window.sound.playHeal();
          }

          if (isMe) {
            const drift = Math.hypot(sp.x - curX, sp.y - curY);
            const savedWalk = old.walkPhase;
            const savedRecoil = old.recoil;
            const savedFlash = old.muzzleFlash;
            const savedFireT = old.fireTimer || 0;
            const savedDashAct = old.dashActiveTimer || 0;
            const savedDashDirX = old.dashDirX || 0;
            const savedDashDirY = old.dashDirY || 0;
            const savedDashT = old.dashTimer;
            Object.assign(old, mapped);
            old.angle = curAngle;
            old.walkPhase = savedWalk;
            old.fireTimer = savedFireT;
            if (savedRecoil > old.recoil) old.recoil = savedRecoil;
            if (savedFlash > 0) old.muzzleFlash = savedFlash;
            if (savedDashAct > 0) {
              old.dashActiveTimer = savedDashAct;
              old.dashDirX = savedDashDirX;
              old.dashDirY = savedDashDirY;
              old.dashTimer = Math.max(old.dashTimer, savedDashT);
            }
            if (drift > diag.stats.maxDrift) diag.stats.maxDrift = Math.round(drift);
            if (drift > 110) {
              diag.stats.desyncs++;
              diag.log('DESYNC', `Hard snap drift=${Math.round(drift)}px`, 'desync', 1200);
              old.x = sp.x; old.y = sp.y;
            } else if (drift > 55) {
              diag.stats.desyncs++;
              diag.log('DESYNC', `Soft pull drift=${Math.round(drift)}px`, 'desync', 1200);
              old.x = curX + (sp.x - curX) * 0.18;
              old.y = curY + (sp.y - curY) * 0.18;
            } else if (!mp.lastMoving && !(old.dashActiveTimer > 0) && drift > 3) {
              old.x = curX + (sp.x - curX) * 0.2;
              old.y = curY + (sp.y - curY) * 0.2;
            } else {
              old.x = curX; old.y = curY;
            }
          } else {
            Object.assign(old, mapped);
            old.targetX = sp.x;
            old.targetY = sp.y;
            old.extrapTime = 0;
            if (Math.hypot(sp.x - curX, sp.y - curY) > 65) {
              old.x = sp.x; old.y = sp.y;
            } else {
              old.x = curX; old.y = curY;
            }
          }
          return old;
        }
        mapped.targetX = sp.x;
        mapped.targetY = sp.y;
        mapped.extrapTime = 0;
        return mapped;
      });
      state.player = mp.players.find((p) => p.id === mp.myId) || mp.players[0];
    }

    const oldEnemies = new Map(state.enemies.map((e) => [e.id, e]));
    const nextIds = new Set();
    state.enemies = (snap.en || []).map((se) => {
      const isArr = Array.isArray(se);
      const mapped = isArr ? {
        id: se[0], type: se[1], x: se[2], y: se[3],
        vx: se[4], vy: se[5], radius: se[6], hp: se[7], maxHp: se[8],
        angle: se[9], animTimer: se[10], hitFlash: se[11] ? 0.06 : 0,
        isBoss: !!se[12], name: se[13],
        barsLeft: se[14], totalBars: se[15], phase: se[16],
        stunned: !!se[17], stunTimer: se[18] || 0,
        aiState: se[19], spinAngle: se[20] || 0,
        dirX: se[21] || 0, dirY: se[22] || 0,
        phaseShiftTimer: se[23] || 0,
        teleportTarget: se[24] ? { x: se[24][0], y: se[24][1] } : null,
        shieldActive: !!se[25],
      } : {
        id: se.id, type: se.t, isBoss: !!se.b, name: se.nm,
        x: se.x, y: se.y, vx: se.vx, vy: se.vy,
        radius: se.r, hp: se.hp, maxHp: se.mhp,
        angle: se.a, animTimer: se.at, hitFlash: se.hf ? 0.06 : 0,
        barsLeft: se.bl, totalBars: se.tb, phase: se.ph,
        stunned: !!se.st, stunTimer: se.stm || 0,
        aiState: se.ai, spinAngle: se.sa || 0,
        dirX: se.dx || 0, dirY: se.dy || 0,
        phaseShiftTimer: se.ps || 0,
        teleportTarget: se.tt ? { x: se.tt[0], y: se.tt[1] } : null,
      };
      if (mapped.id) nextIds.add(mapped.id);
      const old = mapped.id ? oldEnemies.get(mapped.id) : null;
      if (old) {
        const curX = old.x;
        const curY = old.y;
        const prevHp = old.hp;
        const prevPhase = old.phase;
        Object.assign(old, mapped);
        old.targetX = mapped.x;
        old.targetY = mapped.y;
        old.extrapTime = 0;

        if (mapped.isBoss && mapped.phase > prevPhase) {
          window.sound.playPhaseBreak();
          addShake(9);
          spawnShockwave(curX, curY, 90, '#ffd147');
          spawnParticles(curX, curY, 24, '#ff6b35', 30, 120, 2, 4, 0.45);
          showBanner('¡JEFE ATURDIDO!', '¡LIMPIA EL ENJAMBRE PARA CURARTE!', 2.4);
        } else if (mapped.hp < prevHp) {
          spawnParticles(curX, curY, 3, '#a6e637', 20, 65, 1, 2, 0.22);
          spawnFloatingText(curX, curY - mapped.radius, `${Math.round(prevHp - mapped.hp)}`, '#ffffff', false);
        }

        if (Math.hypot(mapped.x - curX, mapped.y - curY) > 75) {
          old.x = mapped.x; old.y = mapped.y;
        } else {
          old.x = curX; old.y = curY;
        }
        return old;
      }
      mapped.targetX = mapped.x;
      mapped.targetY = mapped.y;
      mapped.extrapTime = 0;
      return mapped;
    });

    for (const [id, oldE] of oldEnemies.entries()) {
      if (!nextIds.has(id)) {
        window.sound.playSquish(oldE.isBoss || oldE.type === 'tank');
        spawnDecal(oldE.x, oldE.y, oldE.radius + 1, 'rgba(95, 145, 40, 0.42)');
        spawnParticles(oldE.x, oldE.y, oldE.isBoss ? 36 : 9, '#a6e637', 20, 85, 1, 3, 0.35);
        if (oldE.isBoss) {
          addShake(11);
          spawnShockwave(oldE.x, oldE.y, 110, '#ffd147');
          showBanner('¡JEFE DERROTADO!', '¡RELIQUIA ÚNICA DE JEFE DESBLOQUEADA!', 2.4);
          spawnFloatingText(oldE.x, oldE.y - 12, '¡JEFE DERROTADO!', '#ffd147', true);
        }
      }
    }

    if (state.mortars.length > (snap.mt || []).length) {
      window.sound.playExplosion();
      addShake(3.5);
    }

    state.bullets = (snap.bu || []).map((b) => ({ x: b[0], y: b[1], vx: b[2], vy: b[3], radius: b[4] }));
    state.enemyBullets = (snap.eb || []).map((eb) => ({ x: eb[0], y: eb[1], vx: eb[2], vy: eb[3], radius: eb[4], color: eb[5] }));
    state.hazards = (snap.hz || []).map((h) => ({ x: h[0], y: h[1], radius: h[2], life: h[3], maxLife: h[4], armDelay: h[5] }));
    state.mortars = (snap.mt || []).map((m) => ({ x: m[0], y: m[1], radius: m[2], timer: m[3], maxTimer: m[4], color: m[5] }));
    state.lasers = (snap.ls || []).map((ls) => ({ x: ls[0], y: ls[1], angle: ls[2], warnTimer: ls[3] }));
    state.bossClones = (snap.bc || []).map((c) => ({ x: c[0], y: c[1], angle: c[2], life: c[3], maxLife: c[4], type: c[5] }));
    state.raidZone = snap.rz ? { x: snap.rz[0], y: snap.rz[1], radius: snap.rz[2], color: snap.rz[3], timer: snap.rz[4], maxTimer: snap.rz[5], label: snap.rz[6] } : null;
    state.pickups = (snap.pk || []).map((pk) => ({ x: pk[0], y: pk[1], life: pk[2], bobPhase: pk[3] }));

    const boss = state.enemies.find((e) => e.isBoss);
    if (boss) updateBossHUD(boss);
    else bossBarContainer.classList.add('hidden');
    updateHUD();
  }

  function handleMpClientEvent(msg) {
    if (msg.event === 'stage_start') {
      mp.predBullets = [];
      mp.pendingDash = false;
      hideMpWait();
      upgradeScreen.classList.add('hidden');
      state.worldIdx = msg.worldIdx;
      state.stageInWorld = msg.stageInWorld;
      state.endlessLoop = msg.endlessLoop;
      state.mode = 'playing';
      if (msg.stageInWorld === 1) {
        state.decals = [];
        generateClutter(currentWorld().id);
      }
      window.sound.playMusic(msg.music);
      if (msg.isBoss) {
        window.sound.playBossRoar();
        addShake(8);
      }
      showBanner(msg.title, msg.sub, msg.isBoss ? 2.8 : 2.0);
    } else if (msg.event === 'upgrade_wait') {
      if (upgradeScreen.classList.contains('hidden')) {
        showMpWait('ESPERANDO AL EQUIPO', `${msg.pickedCount} / ${msg.totalCount} jugadores han elegido mejora...`);
      }
    } else if (msg.event === 'end_screen') {
      mp.predBullets = [];
      mp.pendingDash = false;
      hideMpWait();
      state.worldIdx = msg.worldIdx;
      state.stageInWorld = msg.stageInWorld;
      state.kills = msg.kills;
      state.score = msg.score;
      triggerEndScreen(!!msg.isVictory);
    }
  }

  function nearestLivingPlayer(x, y) {
    const pls = getAllPlayers();
    let best = pls[0] || state.player;
    let bestD = Infinity;
    for (const pl of pls) {
      if (pl.downed) continue;
      const d = dist(x, y, pl.x, pl.y);
      if (d < bestD) { bestD = d; best = pl; }
    }
    return best;
  }

  // ---- UPDATE LOOP ----
  function update(dt) {
    state.time += dt;

    if (state.bannerTimer > 0) {
      state.bannerTimer -= dt;
      if (state.bannerTimer <= 0) waveBanner.classList.add('hidden');
    }
    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 24);

    // Cliente MP: Predicción local 0ms para el jugador + interpolación 60+ FPS + envío a 30 Hz
    if (mp.active && !mp.isHost) {
      if (state.mode === 'playing' && state.player) {
        const me = state.player;
        const inp = getLocalPlayerInput(me);
        me.angle = inp.angle;
        mp.lastMoving = (inp.mx !== 0 || inp.my !== 0);
        if (inp.dash) mp.pendingDash = true;

        mp.inputTimer -= dt;
        const urgentInput = mp.pendingDash || (inp.shoot !== mp.lastSentShoot);
        if ((mp.inputTimer <= 0 || urgentInput) && mp.ws && mp.ws.readyState === 1 && mp.ws.bufferedAmount < 4096) {
          mp.inputTimer = 1 / 30;
          mp.lastSentShoot = inp.shoot;
          const sendDash = mp.pendingDash;
          mp.pendingDash = false;
          mp.ws.send(JSON.stringify({
            type: 'player_input',
            input: {
              mx: Math.round(inp.mx * 100) / 100,
              my: Math.round(inp.my * 100) / 100,
              angle: Math.round(inp.angle * 100) / 100,
              shoot: inp.shoot,
              dash: sendDash,
            },
          }));
        }

        // Predicción local inmediata (0ms latencia en movimiento, dash y disparo)
        if (!me.downed) {
          if (me.recoil > 0) me.recoil = Math.max(0, me.recoil - dt * 16);
          if (me.muzzleFlash > 0) me.muzzleFlash = Math.max(0, me.muzzleFlash - dt);
          if (me.dashTimer > 0) me.dashTimer = Math.max(0, me.dashTimer - dt);

          if (inp.dash && me.dashTimer <= 0 && !(me.dashActiveTimer > 0)) {
            me.dashDirX = inp.mx !== 0 || inp.my !== 0 ? inp.mx : Math.cos(me.angle);
            me.dashDirY = inp.mx !== 0 || inp.my !== 0 ? inp.my : Math.sin(me.angle);
            const dl = Math.hypot(me.dashDirX, me.dashDirY) || 1;
            me.dashDirX /= dl; me.dashDirY /= dl;
            me.dashActiveTimer = me.dashDuration || 0.16;
            me.dashTimer = me.dashCooldown || 1.5;
            window.sound.playDash();
            addShake(2.0);
          }

          if (me.dashActiveTimer > 0) {
            me.dashActiveTimer -= dt;
            me.x += me.dashDirX * me.speed * 3.0 * dt;
            me.y += me.dashDirY * me.speed * 3.0 * dt;
            state.afterimages.push({ x: me.x, y: me.y, angle: me.angle, skin: me.skin, life: 0.15, maxLife: 0.15 });
          } else {
            if (inp.mx !== 0 || inp.my !== 0) me.walkPhase += dt * 10;
            me.x += inp.mx * me.speed * dt;
            me.y += inp.my * me.speed * dt;
          }
          resolveObstacles(me);

          if (me.fireTimer > 0) me.fireTimer -= dt;
          if (inp.shoot && me.fireTimer <= 0) {
            me.recoil = 2.5;
            me.muzzleFlash = 0.05;
            window.sound.playShoot();
            me.fireTimer = 1 / (me.fireRate || 6.5);
            const count = me.multiShot || 1;
            const spr = me.spread || 0.12;
            const bSpd = me.bulletSpeed || 320;
            const bRad = me.bulletRadius || 2.8;
            for (let i = 0; i < count; i++) {
              const offset = count === 1 ? 0 : (i - (count - 1) / 2) * spr;
              const a = me.angle + offset;
              mp.predBullets.push({
                x: me.x + Math.cos(a) * 10,
                y: me.y + Math.sin(a) * 10,
                vx: Math.cos(a) * bSpd,
                vy: Math.sin(a) * bSpd,
                radius: bRad,
                life: 0.14,
              });
            }
          }
        }

        const lerpAlpha = Math.min(1, dt * 16);
        for (const pl of mp.players) {
          if (pl.id !== mp.myId && pl.targetX !== undefined) {
            if ((pl.extrapTime || 0) < 0.07) {
              const step = Math.min(dt, 0.07 - (pl.extrapTime || 0));
              pl.extrapTime = (pl.extrapTime || 0) + step;
              pl.targetX += (pl.vx || 0) * step;
              pl.targetY += (pl.vy || 0) * step;
            }
            pl.x += (pl.targetX - pl.x) * lerpAlpha;
            pl.y += (pl.targetY - pl.y) * lerpAlpha;
          }
          if (pl.orbitals > 0) pl.orbitalAngle += dt * (2.6 + pl.orbitals * 0.25);
          if (pl.drones > 0) pl.droneAngle = (pl.droneAngle || 0) + dt * 2.2;
        }
        for (const e of state.enemies) {
          if (e.targetX !== undefined) {
            if ((e.extrapTime || 0) < 0.07) {
              const step = Math.min(dt, 0.07 - (e.extrapTime || 0));
              e.extrapTime = (e.extrapTime || 0) + step;
              e.targetX += (e.vx || 0) * step;
              e.targetY += (e.vy || 0) * step;
            }
            e.x += (e.targetX - e.x) * lerpAlpha;
            e.y += (e.targetY - e.y) * lerpAlpha;
          }
          e.animTimer += dt * 10;
        }
        for (let i = mp.predBullets.length - 1; i >= 0; i--) {
          const pb = mp.predBullets[i];
          pb.x += pb.vx * dt;
          pb.y += pb.vy * dt;
          pb.life -= dt;
          if (pb.life <= 0 || pb.x < WALL || pb.x > W - WALL || pb.y < WALL || pb.y > H - WALL) {
            mp.predBullets.splice(i, 1);
          }
        }
        for (const b of state.bullets) {
          if (b.vx !== undefined) { b.x += b.vx * dt; b.y += b.vy * dt; }
        }
        for (const eb of state.enemyBullets) {
          if (eb.vx !== undefined) { eb.x += eb.vx * dt; eb.y += eb.vy * dt; }
        }
        for (const m of state.mortars) { m.timer = Math.max(0, m.timer - dt); }
        for (const pk of state.pickups) { pk.bobPhase += dt * 6; }
        for (let i = state.bossClones.length - 1; i >= 0; i--) {
          state.bossClones[i].life -= dt;
          if (state.bossClones[i].life <= 0) state.bossClones.splice(i, 1);
        }

        // Animar partículas, ondas, textos y estelas de dash en cliente a 60+ FPS
        for (let i = state.particles.length - 1; i >= 0; i--) {
          const pt = state.particles[i];
          pt.x += pt.vx * dt; pt.y += pt.vy * dt;
          pt.vx *= 0.9; pt.vy *= 0.9;
          pt.life -= dt;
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
          ft.y += ft.vy * dt;
          ft.life -= dt;
          if (ft.life <= 0) state.floatingTexts.splice(i, 1);
        }

        updateHUD(dt);
      }
      return;
    }

    if (state.mode !== 'playing') return;

    if (state.hitStop > 0) {
      state.hitStop -= dt;
      return;
    }

    const p = state.player;
    if (state.comboTimer > 0) {
      state.comboTimer -= dt;
      if (state.comboTimer <= 0) state.combo = 0;
    }

    // Actualizar a TODOS los jugadores (1 en Singleplayer, 2-4 en Multijugador)
    const allPlayers = getAllPlayers();
    state.mobileTarget = null;

    for (const pl of allPlayers) {
      if (pl.downed) {
        // Comprobar si algún compañero vivo está cerca para revivirlo (2.5s sobre su cuerpo)
        const healer = allPlayers.find((o) => !o.downed && o !== pl && dist(o.x, o.y, pl.x, pl.y) < 30);
        if (healer) {
          pl.reviveProgress += dt / 2.5;
          if (pl.reviveProgress >= 1) {
            pl.downed = false;
            pl.reviveProgress = 0;
            pl.hp = Math.round(pl.maxHp * 0.45);
            pl.invulnTimer = 1.5;
            window.sound.playHeal();
            spawnFloatingText(pl.x, pl.y - 12, '¡REVIVIDO!', '#4ade80', true);
          }
        } else {
          pl.reviveProgress = Math.max(0, pl.reviveProgress - dt * 0.35);
        }
        continue;
      }

      const inp = (!mp.active || pl.id === mp.myId)
        ? getLocalPlayerInput(pl)
        : (mp.remoteInputs[pl.id] || { mx: 0, my: 0, angle: pl.angle, shoot: false, dash: false });

      pl.angle = inp.angle;
      if (inp.dash) triggerDash(pl, inp.mx, inp.my);
      if (pl.dashTimer > 0) pl.dashTimer = Math.max(0, pl.dashTimer - dt);
      if (pl.invulnTimer > 0) pl.invulnTimer = Math.max(0, pl.invulnTimer - dt);
      if (pl.leechCooldown > 0) pl.leechCooldown = Math.max(0, pl.leechCooldown - dt);
      if (pl.recoil > 0) pl.recoil = Math.max(0, pl.recoil - dt * 16);
      if (pl.muzzleFlash > 0) pl.muzzleFlash = Math.max(0, pl.muzzleFlash - dt);

      if (pl.dashActiveTimer > 0) {
        pl.dashActiveTimer -= dt;
        pl.vx = pl.dashDirX * pl.speed * 3.0;
        pl.vy = pl.dashDirY * pl.speed * 3.0;
        pl.x += pl.vx * dt;
        pl.y += pl.vy * dt;
        state.afterimages.push({ x: pl.x, y: pl.y, angle: pl.angle, skin: pl.skin, life: 0.15, maxLife: 0.15 });
      } else {
        if (inp.mx !== 0 || inp.my !== 0) {
          pl.walkPhase += dt * 10;
        }
        pl.vx = inp.mx * pl.speed;
        pl.vy = inp.my * pl.speed;
        pl.x += pl.vx * dt;
        pl.y += pl.vy * dt;
      }
      resolveObstacles(pl);

      if (pl.fireTimer > 0) pl.fireTimer -= dt;
      if (inp.shoot && pl.fireTimer <= 0) {
        shootWeapon(pl);
        pl.fireTimer = 1 / pl.fireRate;
      }

      // Raid Aura Shield
      if (pl.raidAura > 0) {
        const auraR = 24 + pl.raidAura * 5;
        pl.auraTick -= dt;
        if (pl.auraBlockCd > 0) pl.auraBlockCd -= dt;
        if (pl.auraTick <= 0) {
          pl.auraTick = Math.max(0.18, 0.4 - pl.raidAura * 0.04);
          const auraDmg = Math.round(7 + pl.raidAura * 5);
          for (const e of state.enemies) {
            if (e.dead) continue;
            const d = dist(pl.x, pl.y, e.x, e.y);
            if (d < auraR + e.radius) {
              damageEnemy(e, auraDmg, false, ((e.x - pl.x) / (d || 1)) * 42, ((e.y - pl.y) / (d || 1)) * 42, pl);
            }
          }
        }
        if (pl.auraBlockCd <= 0) {
          for (let i = state.enemyBullets.length - 1; i >= 0; i--) {
            const eb = state.enemyBullets[i];
            if (dist(pl.x, pl.y, eb.x, eb.y) < auraR + eb.radius) {
              spawnParticles(eb.x, eb.y, 5, '#72efdd', 20, 65, 1, 2, 0.22);
              state.enemyBullets.splice(i, 1);
              pl.auraBlockCd = Math.max(0.28, 1.15 - pl.raidAura * 0.18);
              break;
            }
          }
        }
      }

      // Sentinel Drones (Boss Relic: auto-aim & auto-fire!)
      if (pl.drones > 0) {
        pl.droneAngle = (pl.droneAngle || 0) + dt * 2.2;
        pl.droneTimer = (pl.droneTimer || 0) - dt;
        if (pl.droneTimer <= 0) {
          pl.droneTimer = Math.max(0.22, 0.42 - pl.drones * 0.05);
          for (let k = 0; k < pl.drones; k++) {
            const a = pl.droneAngle + (Math.PI * 2 * k) / pl.drones;
            const dx0 = pl.x + Math.cos(a) * 20;
            const dy0 = pl.y + Math.sin(a) * 20;
            let best = null, bestD = 240;
            for (const e of state.enemies) {
              if (e.dead || (e.isBoss && e.stunned)) continue;
              const ed = dist(dx0, dy0, e.x, e.y);
              if (ed < bestD) { bestD = ed; best = e; }
            }
            if (best) {
              const ba = Math.atan2(best.y - dy0, best.x - dx0);
              state.bullets.push({
                x: dx0, y: dy0,
                vx: Math.cos(ba) * 310, vy: Math.sin(ba) * 310,
                radius: 2.4, damage: Math.max(12, Math.round(pl.damage * 0.6)),
                pierceLeft: 0, bounceLeft: 0, isLaser: true, hitIds: new Set(), owner: pl, life: 1.0,
              });
            }
          }
        }
      }

      // Orbital Canisters
      if (pl.orbitals > 0) {
        pl.orbitalAngle += dt * (2.6 + pl.orbitals * 0.25);
        const orbR = 22 + Math.min(8, pl.raidAura * 2);
        for (const [e, cd] of pl.orbitalHitCd.entries()) {
          if (cd - dt <= 0 || e.dead) pl.orbitalHitCd.delete(e);
          else pl.orbitalHitCd.set(e, cd - dt);
        }
        for (let k = 0; k < pl.orbitals; k++) {
          const a = pl.orbitalAngle + (Math.PI * 2 * k) / pl.orbitals;
          const ox = pl.x + Math.cos(a) * orbR;
          const oy = pl.y + Math.sin(a) * orbR;
          for (const e of state.enemies) {
            if (e.dead || pl.orbitalHitCd.has(e)) continue;
            if (dist(ox, oy, e.x, e.y) < e.radius + 5.5) {
              pl.orbitalHitCd.set(e, 0.38);
              const d = dist(pl.x, pl.y, e.x, e.y) || 1;
              damageEnemy(e, Math.round(14 + pl.orbitals * 6), false, ((e.x - pl.x) / d) * 85, ((e.y - pl.y) / d) * 85, pl);
            }
          }
        }
      }
    }

    // Spawning
    if (state.spawnQueue.length > 0) {
      state.spawnTimer -= dt;
      if (state.spawnTimer <= 0) {
        const nextType = state.spawnQueue.shift();
        spawnEnemy(nextType);
        state.spawnTimer = nextType.startsWith('boss') ? 1.5 : Math.max(0.26, 0.85 - totalStageNumber() * 0.05);
      }
    }

    // Player Bullets
    for (let i = state.bullets.length - 1; i >= 0; i--) {
      const b = state.bullets[i];
      const prevX = b.x, prevY = b.y;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.life -= dt;
      if (pointHitsWallOrObstacle(b.x, b.y)) {
        if (b.bounceLeft > 0) {
          b.bounceLeft -= 1;
          const hitX = pointHitsWallOrObstacle(b.x, prevY);
          const hitY = pointHitsWallOrObstacle(prevX, b.y);
          if (hitX) b.vx = -b.vx;
          if (hitY || !hitX) b.vy = -b.vy;
          b.x = prevX + b.vx * dt;
          b.y = prevY + b.vy * dt;
          b.hitIds.clear();
          spawnParticles(prevX, prevY, 3, '#52ffea', 20, 60, 1, 2, 0.14);
        } else {
          spawnParticles(b.x, b.y, 3, '#ffd147', 20, 60, 1, 2, 0.14);
          state.bullets.splice(i, 1);
          continue;
        }
      }
      if (b.life <= 0) {
        state.bullets.splice(i, 1);
        continue;
      }
      for (const e of state.enemies) {
        if (e.dead || b.hitIds.has(e)) continue;
        if (dist(b.x, b.y, e.x, e.y) < e.radius + b.radius) {
          b.hitIds.add(e);
          const owner = b.owner || state.player;
          const l = Math.hypot(b.vx, b.vy) || 1;
          damageEnemy(e, b.damage, true, (b.vx / l) * 58, (b.vy / l) * 58, owner);

          // Frost Spray chill effect
          if (owner.frostLevel > 0) {
            e.chillTimer = 2.0 + owner.frostLevel * 0.4;
          }

          // Chain Lightning arc!
          if (owner.chainLightning > 0 && Math.random() < owner.chainLightning * 0.22) {
            const maxJumps = 1 + owner.chainLightning;
            let cur = e;
            const zapped = new Set([e]);
            for (let j = 0; j < maxJumps; j++) {
              let best = null, bestD = 75;
              for (const cand of state.enemies) {
                if (cand.dead || zapped.has(cand)) continue;
                const cd = dist(cur.x, cur.y, cand.x, cand.y);
                if (cd < bestD) { bestD = cd; best = cand; }
              }
              if (!best) break;
              zapped.add(best);
              state.lightningArcs.push({ x1: cur.x, y1: cur.y, x2: best.x, y2: best.y, life: 0.14 });
              damageEnemy(best, Math.round(b.damage * 0.65), false, 0, 0, owner);
              cur = best;
            }
          }

          if (owner.explosiveChance > 0 && Math.random() < owner.explosiveChance) {
            spawnShockwave(b.x, b.y, 30, '#ff9f43');
            window.sound.playExplosion();
            addShake(2.5);
            for (const o of state.enemies) {
              if (o !== e && !o.dead && dist(b.x, b.y, o.x, o.y) < 30 + o.radius) {
                damageEnemy(o, Math.round(b.damage * 0.65), false, 0, 0, owner);
              }
            }
          }

          if (b.pierceLeft > 0) {
            b.pierceLeft -= 1;
          } else {
            state.bullets.splice(i, 1);
            break;
          }
        }
      }
    }

    // Enemy Bullets (including slow homing spore orbs!)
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
            state.enemyBullets.push({
              x: eb.x, y: eb.y, vx: Math.cos(a) * 95, vy: Math.sin(a) * 95,
              radius: 2.8, damage: 15, life: 1.8, color: '#72efdd',
            });
          }
        }
      }
      eb.x += eb.vx * dt;
      eb.y += eb.vy * dt;
      eb.life -= dt;
      if (eb.life <= 0 || pointHitsWallOrObstacle(eb.x, eb.y)) {
        spawnParticles(eb.x, eb.y, 3, eb.color, 18, 50, 1, 2, 0.16);
        state.enemyBullets.splice(i, 1);
        continue;
      }
      for (const pl of allPlayers) {
        if (!pl.downed && dist(eb.x, eb.y, pl.x, pl.y) < pl.radius + eb.radius - 1) {
          damagePlayer(eb.damage, pl);
          state.enemyBullets.splice(i, 1);
          break;
        }
      }
    }

    // Telegraphed Falling Mortar Bombs
    for (let i = state.mortars.length - 1; i >= 0; i--) {
      const m = state.mortars[i];
      m.timer -= dt;
      if (m.timer <= 0) {
        window.sound.playExplosion();
        addShake(4);
        spawnShockwave(m.x, m.y, m.radius + 10, m.color);
        spawnParticles(m.x, m.y, 12, m.color, 20, 80, 1, 3, 0.3);
        for (const pl of allPlayers) {
          if (!pl.downed && dist(pl.x, pl.y, m.x, m.y) < m.radius + pl.radius) {
            damagePlayer(18, pl);
          }
        }
        for (let s = 0; s < m.burstShots; s++) {
          const a = (Math.PI * 2 * s) / m.burstShots;
          state.enemyBullets.push({
            x: m.x, y: m.y, vx: Math.cos(a) * 95, vy: Math.sin(a) * 95,
            radius: 3, damage: 14, life: 2.0, color: m.color,
          });
        }
        if (m.dropHazardRadius > 0) {
          spawnHazard(m.x, m.y, m.dropHazardRadius, 7.0, 0.55);
        }
        state.mortars.splice(i, 1);
      }
    }

    // Floor Hazards (Toxic Grease Puddles — arming telegraph before dealing damage!)
    for (let i = state.hazards.length - 1; i >= 0; i--) {
      const h = state.hazards[i];
      if (h.armDelay > 0) {
        h.armDelay -= dt;
        continue;
      }
      h.life -= dt;
      h.tick -= dt;
      if (h.tick <= 0) {
        let hitAny = false;
        for (const pl of allPlayers) {
          if (!pl.downed && dist(pl.x, pl.y, h.x, h.y) < h.radius + pl.radius - 2) {
            damagePlayer(10, pl);
            hitAny = true;
          }
        }
        if (hitAny) h.tick = 0.55;
      }
      if (h.life <= 0) state.hazards.splice(i, 1);
    }

    // Emperor Prime Cross / Rotating Lasers
    for (let i = state.bossClones.length - 1; i >= 0; i--) {
      state.bossClones[i].life -= dt;
      if (state.bossClones[i].life <= 0) state.bossClones.splice(i, 1);
    }

    // WoW Raid Mechanic Zone & Player Marks
    for (const pl of allPlayers) {
      if (pl.markedTimer > 0) {
        pl.markedTimer = Math.max(0, pl.markedTimer - dt);
      }
    }
    if (state.raidZone) {
      const rz = state.raidZone;
      rz.timer -= dt;
      const boss = state.enemies.find((e) => e.isBoss);
      if (rz.mode === 'break_shield') {
        const carrier = allPlayers.find((pl) => !pl.downed && pl.markedTimer > 0 && dist(pl.x, pl.y, rz.x, rz.y) <= rz.radius + 6);
        if (carrier) {
          carrier.markedTimer = 0;
          state.raidZone = null;
          window.sound.playPhaseBreak();
          addShake(9);
          spawnShockwave(rz.x, rz.y, 85, rz.color);
          if (boss) {
            boss.shieldActive = false;
            boss.stunned = true;
            boss.stunTimer = 1.6;
            boss.hp = Math.max(1, boss.hp - Math.round(boss.maxHp * 0.12));
            spawnFloatingText(boss.x, boss.y - 16, '¡ESCUDO ROTO!', '#ffd147', true);
          }
          showBanner('¡ESCUDO DESTRUIDO!', '¡El jefe está vulnerable y aturdido!', 1.8);
        } else if (rz.timer <= 0) {
          state.raidZone = null;
          if (boss) boss.shieldActive = false;
          for (const pl of allPlayers) {
            if (!pl.downed && pl.markedTimer > 0) {
              pl.markedTimer = 0;
              damagePlayer(20, pl);
            }
          }
        }
      } else if (rz.mode === 'soak') {
        const soaker = allPlayers.find((pl) => !pl.downed && dist(pl.x, pl.y, rz.x, rz.y) <= rz.radius + 4);
        if (soaker) rz.soakTime = (rz.soakTime || 0) + dt;
        else rz.soakTime = Math.max(0, (rz.soakTime || 0) - dt * 0.5);
        if ((rz.soakTime || 0) >= 0.55) {
          state.raidZone = null;
          window.sound.playHeal();
          spawnShockwave(rz.x, rz.y, 60, '#6ce048');
          if (boss) {
            boss.stunned = true;
            boss.stunTimer = 1.4;
            boss.hp = Math.max(1, boss.hp - Math.round(boss.maxHp * 0.08));
            spawnFloatingText(boss.x, boss.y - 16, '¡SELLO ABSORBIDO!', '#6ce048', true);
          }
        } else if (rz.timer <= 0) {
          state.raidZone = null;
          window.sound.playExplosion();
          addShake(8);
          spawnShockwave(rz.x, rz.y, 90, '#6ce048');
          for (let k = 0; k < 14; k++) {
            const a = (Math.PI * 2 * k) / 14;
            state.enemyBullets.push({ x: rz.x, y: rz.y, vx: Math.cos(a) * 120, vy: Math.sin(a) * 120, radius: 3.6, damage: 20, life: 2.5, color: '#6ce048' });
          }
        }
      }
    }

    for (let i = state.lasers.length - 1; i >= 0; i--) {
      const ls = state.lasers[i];
      if (ls.warnTimer > 0) {
        ls.warnTimer -= dt;
        if (ls.warnTimer <= 0 && !ls.fired) {
          ls.fired = true;
          window.sound.playLaser();
          addShake(6);
        }
      } else {
        ls.fireTimer -= dt;
        if (ls.rotSpeed) ls.angle += ls.rotSpeed * dt;
        const ux = Math.cos(ls.angle);
        const uy = Math.sin(ls.angle);
        for (const pl of allPlayers) {
          if (pl.downed) continue;
          const px = pl.x - ls.x;
          const py = pl.y - ls.y;
          const perpDist = Math.abs(px * uy - py * ux);
          if (perpDist < pl.radius + 5) {
            damagePlayer(20, pl);
          }
        }
        if (ls.fireTimer <= 0) state.lasers.splice(i, 1);
      }
    }

    // Enemies
    let activeBoss = null;
    for (let i = state.enemies.length - 1; i >= 0; i--) {
      const e = state.enemies[i];
      if (e.dead) { state.enemies.splice(i, 1); continue; }
      if (e.hitFlash > 0) e.hitFlash -= dt;
      if (e.chillTimer > 0) e.chillTimer -= dt;

      const targetPl = nearestLivingPlayer(e.x, e.y);
      const dx = targetPl.x - e.x;
      const dy = targetPl.y - e.y;
      const d = Math.hypot(dx, dy) || 1;
      const dirX = dx / d;
      const dirY = dy / d;

      if (e.isBoss) {
        activeBoss = e;
        updateBoss(e, dt, dx, dy, d, dirX, dirY);
      } else if (e.type === 'egg') {
        e.hatchTimer -= dt;
        if (e.hatchTimer <= 0) {
          e.dead = true;
          spawnParticles(e.x, e.y, 12, '#b54cff', 20, 75, 1, 3, 0.35);
          spawnEnemy('runner', e.x - 6, e.y);
          spawnEnemy('spitter', e.x + 6, e.y);
        }
      } else {
        let mx = dirX, my = dirY;
        if (e.type === 'runner') {
          e.zigPhase += dt * 7;
          const zig = Math.sin(e.zigPhase) * 0.55;
          mx += -dirY * zig; my += dirX * zig;
        } else if (e.type === 'spitter') {
          e.shootTimer -= dt;
          if (d < 110) { mx = -dirX * 0.35; my = -dirY * 0.35; }
          if (e.shootTimer <= 0 && d < 220) {
            const diff = totalStageNumber();
            e.shootTimer = Math.max(1.15, rand(1.6, 2.3) - diff * 0.06);
            const baseA = Math.atan2(dy, dx);
            const shots = diff >= 4 ? 3 : 1; // 3-way spread starting in World 2!
            const bSpd = 120 + diff * 6;
            for (let k = 0; k < shots; k++) {
              const offset = shots === 3 ? (k - 1) * 0.24 : 0;
              state.enemyBullets.push({
                x: e.x, y: e.y,
                vx: Math.cos(baseA + offset) * bSpd,
                vy: Math.sin(baseA + offset) * bSpd,
                radius: 2.9, damage: 12 + Math.floor(diff / 2), life: 2.3, color: '#b6ff3b',
              });
            }
          }
        } else if (e.type === 'bomber') {
          if (e.aiState === 'fuse') {
            e.aiTimer -= dt;
            mx = 0; my = 0;
            e.hitFlash = Math.floor(e.aiTimer * 20) % 2 === 0 ? 0.05 : 0;
            if (e.aiTimer <= 0) {
              e.dead = true;
              window.sound.playExplosion();
              spawnShockwave(e.x, e.y, 44, '#ff9f1c');
              spawnParticles(e.x, e.y, 14, '#ff9f1c', 30, 100, 1, 3, 0.35);
              for (let k = 0; k < 6; k++) {
                const a = (Math.PI * 2 * k) / 6;
                state.enemyBullets.push({
                  x: e.x, y: e.y, vx: Math.cos(a) * 115, vy: Math.sin(a) * 115,
                  radius: 3.1, damage: 15, life: 1.6, color: '#ff9f1c',
                });
              }
              continue;
            }
          } else if (d < 38) {
            e.aiState = 'fuse';
            e.aiTimer = 0.52;
          }
        } else if (e.type === 'charger') {
          e.aiTimer -= dt;
          if (e.aiState === 'telegraph') {
            mx = 0; my = 0;
            if (e.aiTimer <= 0) {
              e.aiState = 'charge';
              e.aiTimer = 0.42;
            }
          } else if (e.aiState === 'charge') {
            e.x += e.dirX * 165 * dt;
            e.y += e.dirY * 165 * dt;
            resolveObstacles(e);
            if (e.aiTimer <= 0) {
              e.aiState = 'chase';
              e.aiTimer = rand(1.8, 2.6);
            }
            continue;
          } else if (e.aiTimer <= 0 && d < 200) {
            e.aiState = 'telegraph';
            e.aiTimer = 0.65;
            e.dirX = dirX; e.dirY = dirY;
          }
        } else if (e.type === 'frostmage') {
          e.shootTimer -= dt;
          if (d < 130) { mx = -dirX * 0.4; my = -dirY * 0.4; }
          if (e.shootTimer <= 0 && d < 260) {
            e.shootTimer = rand(2.2, 3.0);
            const col = state.worldIdx === 3 ? '#ff9f1c' : '#52ffea';
            spawnMortar(p.x + rand(-18, 18), p.y + rand(-18, 18), col, 1.0, 6, 0);
          }
        } else if (e.type === 'voidstalker') {
          e.aiTimer -= dt;
          if (e.aiTimer <= 0) {
            e.aiTimer = rand(2.2, 3.2);
            spawnParticles(e.x, e.y, 8, '#b54cff', 20, 65, 1, 2, 0.25);
            const ang = rand(0, Math.PI * 2);
            e.x = clamp(p.x + Math.cos(ang) * rand(75, 115), WALL + 14, W - WALL - 14);
            e.y = clamp(p.y + Math.sin(ang) * rand(65, 100), WALL + 14, H - WALL - 14);
            resolveObstacles(e);
            spawnShockwave(e.x, e.y, 20, '#b54cff');
            const aim = Math.atan2(p.y - e.y, p.x - e.x);
            for (let k = -1; k <= 1; k++) {
              const a = aim + k * 0.26;
              state.enemyBullets.push({
                x: e.x, y: e.y, vx: Math.cos(a) * 125, vy: Math.sin(a) * 125,
                radius: 3.0, damage: 15, life: 2.0, color: '#d66bff',
              });
            }
          }
        } else if (e.type === 'shadowpriest') {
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
              state.enemyBullets.push({
                x: e.x, y: e.y, vx: Math.cos(aim) * 115, vy: Math.sin(aim) * 115,
                radius: 3.2, damage: 16, life: 2.2, color: '#c084fc',
              });
            }
          }
        } else if (e.type === 'infernal') {
          e.aiTimer -= dt;
          if (e.aiTimer <= 0 && d < 180) {
            e.aiTimer = 3.2;
            spawnHazard(e.x, e.y, 14, 4.0, 0.75);
          }
        }
        // Separation
        for (let j = 0; j < state.enemies.length; j++) {
          if (i === j) continue;
          const o = state.enemies[j];
          const sx = e.x - o.x, sy = e.y - o.y;
          const sd = Math.hypot(sx, sy);
          const ms = e.radius + o.radius + 2;
          if (sd > 0 && sd < ms) {
            const push = (ms - sd) / ms;
            mx += (sx / sd) * push * 1.4;
            my += (sy / sd) * push * 1.4;
          }
        }
        const ml = Math.hypot(mx, my) || 1;
        const chillMult = e.chillTimer > 0 ? Math.max(0.55, 1 - state.player.frostLevel * 0.11) : 1;
        e.vx = e.vx * 0.8 + (mx / ml) * e.speed * chillMult * 0.2;
        e.vy = e.vy * 0.8 + (my / ml) * e.speed * chillMult * 0.2;
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.angle = Math.atan2(dy, dx);
        e.animTimer += dt * 10;
        resolveObstacles(e);
      }

      if (e.type !== 'egg' && !(e.isBoss && e.stunned)) {
        for (const pl of allPlayers) {
          if (!pl.downed && dist(e.x, e.y, pl.x, pl.y) < e.radius + pl.radius - 1) {
            damagePlayer(e.damage, pl);
          }
        }
      }
    }

    if (activeBoss) {
      updateBossHUD(activeBoss);
    } else {
      bossBarContainer.classList.add('hidden');
    }

    // Health Pickups (gentle magnet when close to any living player)
    for (let i = state.pickups.length - 1; i >= 0; i--) {
      const pk = state.pickups[i];
      pk.life -= dt;
      pk.bobPhase += dt * 6;
      const nearPl = nearestLivingPlayer(pk.x, pk.y);
      const dToP = dist(pk.x, pk.y, nearPl.x, nearPl.y);
      if (dToP < 38) {
        pk.x += ((nearPl.x - pk.x) / (dToP || 1)) * 95 * dt;
        pk.y += ((nearPl.y - pk.y) / (dToP || 1)) * 95 * dt;
      }
      if (dToP < nearPl.radius + 7 && !nearPl.downed && nearPl.hp < nearPl.maxHp) {
        healPlayer(pk.heal, false, nearPl);
        state.pickups.splice(i, 1);
        continue;
      }
      if (pk.life <= 0) state.pickups.splice(i, 1);
    }

    // Particles, afterimages, shockwaves, floating texts
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.x += pt.vx * dt; pt.y += pt.vy * dt;
      pt.vx *= 0.9; pt.vy *= 0.9;
      pt.life -= dt;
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
      ft.y += ft.vy * dt;
      ft.life -= dt;
      if (ft.life <= 0) state.floatingTexts.splice(i, 1);
    }
    for (let i = state.lightningArcs.length - 1; i >= 0; i--) {
      state.lightningArcs[i].life -= dt;
      if (state.lightningArcs[i].life <= 0) state.lightningArcs.splice(i, 1);
    }

    // Stage Complete Check
    if (state.spawnQueue.length === 0 && state.enemies.length === 0) {
      const wasBoss = state.stageInWorld === ROOMS_PER_WORLD;
      const beatCampaign = wasBoss && state.worldIdx === WORLDS.length - 1 && state.endlessLoop === 0 && !state.startedEndless;
      if (beatCampaign) {
        triggerEndScreen(true);
      } else {
        openUpgradeModal(wasBoss);
      }
    }

    updateHUD();
    if (mp.active && mp.isHost) {
      mp.syncTimer = 1 / 20;
      sendWorldState();
    }
  }

  function updateBossHUD(boss) {
    bossBarContainer.classList.remove('hidden');
    bossNameEl.textContent = boss.name;
    const mins = Math.floor(state.bossElapsed / 60);
    const secs = Math.floor(state.bossElapsed % 60);
    const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    bossMetaEl.textContent = boss.stunned
      ? `ATURDIDO (${Math.ceil(boss.stunTimer)}S) • ¡CÚRATE!`
      : `FASE ${boss.phase}/${boss.totalBars} • ${timeStr}`;

    const curColor = BAR_COLORS[(boss.barsLeft - 1) % BAR_COLORS.length];
    const nextColor = boss.barsLeft > 1 ? BAR_COLORS[(boss.barsLeft - 2) % BAR_COLORS.length] : '#1c0810';
    bossFill.style.background = curColor;
    bossFill.style.width = `${Math.max(0, (boss.hp / boss.maxHp) * 100)}%`;
    bossUnderfill.style.background = nextColor;

    // Render life pips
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

    const w = currentWorld();
    const displayWorld = state.endlessLoop * WORLDS.length + state.worldIdx + 1;
    const wLbl = `NV.${totalStageNumber()} (${displayWorld}-${state.stageInWorld})`;
    const wName = w.rooms[state.stageInWorld - 1] || w.name;
    const left = `QUEDAN: ${state.enemies.length + state.spawnQueue.length}`;
    const score = String(state.score).padStart(6, '0');

    if (hudCache.wLbl !== wLbl) { hudCache.wLbl = wLbl; worldLabel.textContent = wLbl; }
    if (hudCache.wName !== wName) { hudCache.wName = wName; worldNameEl.textContent = wName; }
    if (hudCache.left !== left) { hudCache.left = left; enemiesLeftEl.textContent = left; }
    if (hudCache.score !== score) { hudCache.score = score; scoreText.textContent = score; }

    const comboAct = state.combo >= 3;
    if (hudCache.comboAct !== comboAct) {
      hudCache.comboAct = comboAct;
      comboBox.classList.toggle('active', comboAct);
    }
    if (comboAct) {
      const mult = Math.min(5, 1 + Math.floor(state.combo / 5));
      const cT = `${state.combo}x (M${mult})`;
      if (hudCache.comboT !== cT) { hudCache.comboT = cT; comboText.textContent = cT; }
    }

    // Desvanecer temporalmente la barra inferior (y superior) si el jugador pasa encima (~10 Hz check)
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
          const overBottom = px >= bRect.left - pad && px <= bRect.right + pad && py >= bRect.top - pad && py <= bRect.bottom + pad;
          hudBottomCenter.classList.toggle('hud-faded', overBottom);
        }
        if (hudTopCenter) {
          const tRect = hudTopCenter.getBoundingClientRect();
          const overTop = px >= tRect.left - pad && px <= tRect.right + pad && py >= tRect.top - pad && py <= tRect.bottom + pad;
          hudTopCenter.classList.toggle('hud-faded', overTop);
        }
      }
    }
  }

  // ---- 16-BIT SNES PIXEL ART RENDERER ----
  function drawWorldBackground() {
    const w = currentWorld();

    if (w.id === 1) {
      // WORLD 1: Streaming Room (16-bit hardwood planks + rug)
      ctx.fillStyle = '#241812';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#472f21';
      ctx.fillRect(WALL, WALL, W - WALL * 2, H - WALL * 2);

      // Pixel planks
      ctx.fillStyle = '#362116';
      for (let y = WALL + 16; y < H - WALL; y += 16) {
        ctx.fillRect(WALL, y, W - WALL * 2, 1);
        const off = ((y / 16) % 2) * 32;
        for (let x = WALL + 32 + off; x < W - WALL; x += 64) {
          ctx.fillRect(x, y - 16, 1, 16);
        }
      }
      // 16-bit Rug
      ctx.fillStyle = '#6e2d29';
      ctx.fillRect(130, 88, 220, 114);
      ctx.fillStyle = '#8c3d35';
      ctx.fillRect(134, 92, 212, 106);
      ctx.fillStyle = '#d49a55';
      ctx.fillRect(136, 94, 208, 2);
      ctx.fillRect(136, 194, 208, 2);
      ctx.fillRect(136, 94, 2, 102);
      ctx.fillRect(342, 94, 2, 102);
    } else if (w.id === 2) {
      // WORLD 2: Moldy Kitchen (16-bit retro checkered linoleum tiles)
      ctx.fillStyle = '#1b2620';
      ctx.fillRect(0, 0, W, H);
      const tile = 16;
      for (let y = WALL; y < H - WALL; y += tile) {
        for (let x = WALL; x < W - WALL; x += tile) {
          const even = (((x - WALL) / tile) + ((y - WALL) / tile)) % 2 === 0;
          ctx.fillStyle = even ? '#6b7a62' : '#434f42';
          ctx.fillRect(x, y, tile, tile);
          ctx.fillStyle = 'rgba(0,0,0,0.14)';
          ctx.fillRect(x, y + tile - 1, tile, 1);
        }
      }
    } else if (w.id === 3) {
      // WORLD 3: The Attic Hive (Dark purple-wood rafters + pulsing hive veins)
      ctx.fillStyle = '#140c1c';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#241733';
      ctx.fillRect(WALL, WALL, W - WALL * 2, H - WALL * 2);

      // Dark planks
      ctx.fillStyle = '#180e24';
      for (let y = WALL + 18; y < H - WALL; y += 18) {
        ctx.fillRect(WALL, y, W - WALL * 2, 2);
      }
      // Pulsing bio-luminescent hive veins
      const pulse = 0.22 + Math.sin(state.time * 4) * 0.1;
      ctx.strokeStyle = `rgba(170, 70, 255, ${pulse})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(WALL, WALL); ctx.lineTo(W / 2, H / 2); ctx.lineTo(W - WALL, WALL);
      ctx.moveTo(WALL, H - WALL); ctx.lineTo(W / 2, H / 2); ctx.lineTo(W - WALL, H - WALL);
      ctx.stroke();
    } else if (w.id === 4) {
      // WORLD 4: Ciudadela de Ceniza (Soulslike obsidian tiles + glowing ember cracks)
      ctx.fillStyle = '#170a09';
      ctx.fillRect(0, 0, W, H);
      const tile = 20;
      for (let y = WALL; y < H - WALL; y += tile) {
        for (let x = WALL; x < W - WALL; x += tile) {
          const even = (((x - WALL) / tile) + ((y - WALL) / tile)) % 2 === 0;
          ctx.fillStyle = even ? '#2b1817' : '#211211';
          ctx.fillRect(x, y, tile, tile);
          ctx.fillStyle = 'rgba(0,0,0,0.22)';
          ctx.fillRect(x, y + tile - 1, tile, 1);
        }
      }
      const ember = 0.25 + Math.sin(state.time * 3.5) * 0.12;
      ctx.strokeStyle = `rgba(255, 130, 30, ${ember})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(WALL + 20, H / 2); ctx.lineTo(W / 2, H / 2 - 30); ctx.lineTo(W - WALL - 20, H / 2);
      ctx.moveTo(W / 2, WALL + 16); ctx.lineTo(W / 2, H - WALL - 16);
      ctx.stroke();
    } else if (w.id === 5) {
      // WORLD 5: Ciudadela de Hielo (WoW Icecrown runic frost stone)
      ctx.fillStyle = '#091524';
      ctx.fillRect(0, 0, W, H);
      const tile = 20;
      for (let y = WALL; y < H - WALL; y += tile) {
        for (let x = WALL; x < W - WALL; x += tile) {
          const even = (((x - WALL) / tile) + ((y - WALL) / tile)) % 2 === 0;
          ctx.fillStyle = even ? '#1c344d' : '#15283d';
          ctx.fillRect(x, y, tile, tile);
          ctx.fillStyle = 'rgba(82, 255, 234, 0.08)';
          ctx.fillRect(x + 2, y + 2, tile - 4, 1);
        }
      }
      const rune = 0.22 + Math.sin(state.time * 3) * 0.1;
      ctx.strokeStyle = `rgba(82, 255, 234, ${rune})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 46, 0, Math.PI * 2);
      ctx.stroke();
    } else if (w.id === 6) {
      // WORLD 6: Núcleo del Vacío (Old God cosmic corruption + eldritch eye sigil)
      ctx.fillStyle = '#0b0414';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#170829';
      ctx.fillRect(WALL, WALL, W - WALL * 2, H - WALL * 2);
      const pulse = 0.25 + Math.sin(state.time * 5) * 0.12;
      ctx.strokeStyle = `rgba(214, 107, 255, ${pulse})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 54, 0, Math.PI * 2);
      ctx.moveTo(WALL, WALL); ctx.lineTo(W - WALL, H - WALL);
      ctx.moveTo(W - WALL, WALL); ctx.lineTo(WALL, H - WALL);
      ctx.stroke();
    } else if (w.id === 7) {
      // WORLD 7: Templo del Fuego Negro (Molten Core magma & obsidian)
      ctx.fillStyle = '#1f0604';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#330c08';
      ctx.fillRect(WALL, WALL, W - WALL * 2, H - WALL * 2);
      const magma = 0.28 + Math.sin(state.time * 4) * 0.12;
      ctx.strokeStyle = `rgba(255, 140, 20, ${magma})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 48, 0, Math.PI * 2);
      ctx.moveTo(WALL, H / 2); ctx.lineTo(W - WALL, H / 2);
      ctx.stroke();
    } else if (w.id === 8) {
      // WORLD 8: Ciudadela de la Legión (Fel green stone & demonic runes)
      ctx.fillStyle = '#061409';
      ctx.fillRect(0, 0, W, H);
      const tile = 20;
      for (let y = WALL; y < H - WALL; y += tile) {
        for (let x = WALL; x < W - WALL; x += tile) {
          const even = (((x - WALL) / tile) + ((y - WALL) / tile)) % 2 === 0;
          ctx.fillStyle = even ? '#132a19' : '#0d1f12';
          ctx.fillRect(x, y, tile, tile);
        }
      }
      const fel = 0.24 + Math.sin(state.time * 4) * 0.1;
      ctx.strokeStyle = `rgba(108, 224, 72, ${fel})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 52, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      // WORLD 9: Trono del Titán Caído (Cosmic astral floor & golden starlight grid)
      ctx.fillStyle = '#070c1a';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#0f1b36';
      ctx.fillRect(WALL, WALL, W - WALL * 2, H - WALL * 2);
      ctx.strokeStyle = 'rgba(116, 192, 252, 0.14)';
      ctx.lineWidth = 1;
      for (let x = WALL + 32; x < W - WALL; x += 32) {
        ctx.beginPath(); ctx.moveTo(x, WALL); ctx.lineTo(x, H - WALL); ctx.stroke();
      }
      const star = 0.25 + Math.sin(state.time * 3.5) * 0.1;
      ctx.strokeStyle = `rgba(255, 209, 71, ${star})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 56, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Crisp 16-bit beveled wall border
    const borderColors = { 1: '#734d36', 2: '#8ca181', 3: '#5c3185', 4: '#a63a1e', 5: '#52b8d9', 6: '#9d38bd', 7: '#ff6b35', 8: '#6ce048', 9: '#ffd147' };
    ctx.strokeStyle = borderColors[w.id] || '#734d36';
    ctx.lineWidth = 2;
    ctx.strokeRect(WALL, WALL, W - WALL * 2, H - WALL * 2);

    // Spawn holes along walls
    for (const sp of SPAWN_POINTS) {
      ctx.fillStyle = '#0c080b';
      ctx.fillRect(Math.round(sp.x - 5), Math.round(sp.y - 5), 10, 10);
      ctx.fillStyle = '#382520';
      ctx.fillRect(Math.round(sp.x - 4), Math.round(sp.y - 4), 8, 2);
    }

    // Floor splat decals
    for (const d of state.decals) {
      ctx.fillStyle = d.color;
      ctx.fillRect(d.x - d.r, d.y - d.r, d.r * 2, d.r * 2);
      ctx.fillRect(d.x - d.r - 2, d.y - 2, d.r * 2 + 4, 4);
    }

    // Clutter sprites
    for (const c of clutter) {
      const spr = window.Sprites.clutter[c.type];
      if (spr) ctx.drawImage(spr, Math.round(c.x), Math.round(c.y));
    }

    // World Obstacles (SNES pixel art props)
    for (const ob of w.obstacles) {
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.fillRect(ob.x + 2, ob.y + 3, ob.w, ob.h);

      if (ob.type === 'desk') {
        ctx.fillStyle = '#5c3b24'; ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
        ctx.fillStyle = '#331f12'; ctx.strokeStyle = '#140c08'; ctx.strokeRect(ob.x, ob.y, ob.w, ob.h);
        // Dual Monitors
        ctx.fillStyle = '#181b24'; ctx.fillRect(ob.x + 18, ob.y + 3, 40, 7); ctx.fillRect(ob.x + 70, ob.y + 3, 40, 7);
        ctx.fillStyle = '#52c4ff'; ctx.fillRect(ob.x + 20, ob.y + 8, 36, 2);
        ctx.fillStyle = '#b56bff'; ctx.fillRect(ob.x + 72, ob.y + 8, 36, 2);
        // Keyboard
        ctx.fillStyle = '#202430'; ctx.fillRect(ob.x + 42, ob.y + 15, 36, 8);
        ctx.fillStyle = '#ff6b35'; ctx.fillRect(ob.x + 44, ob.y + 17, 32, 2);
      } else if (ob.type === 'bed') {
        ctx.fillStyle = '#4a2e1d'; ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
        ctx.fillStyle = '#d9ccb8'; ctx.fillRect(ob.x + 3, ob.y + 3, ob.w - 6, ob.h - 6);
        ctx.fillStyle = '#3b526b'; ctx.fillRect(ob.x + 3, ob.y + 18, ob.w - 6, ob.h - 21);
        ctx.fillStyle = '#f2eae0'; ctx.fillRect(ob.x + 6, ob.y + 6, 24, 10); ctx.fillRect(ob.x + 36, ob.y + 6, 24, 10);
      } else if (ob.type === 'sink' || ob.type === 'island') {
        ctx.fillStyle = '#7d8a82'; ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
        ctx.fillStyle = '#a3b3a8'; ctx.fillRect(ob.x + 2, ob.y + 2, ob.w - 4, ob.h - 6);
        if (ob.type === 'sink') {
          ctx.fillStyle = '#2d3b38'; ctx.fillRect(ob.x + 55, ob.y + 5, 40, 14);
          ctx.fillStyle = '#79a83b'; ctx.fillRect(ob.x + 60, ob.y + 8, 30, 8); // moldy water
        }
      } else if (ob.type === 'fridge') {
        ctx.fillStyle = '#cfd9d4'; ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
        ctx.fillStyle = '#8fa199'; ctx.fillRect(ob.x + 2, ob.y + ob.h - 5, ob.w - 4, 3);
        ctx.fillStyle = '#6e8078'; ctx.fillRect(ob.x + 4, ob.y + 6, 3, 18);
      } else if (ob.type === 'pillar') {
        ctx.fillStyle = '#3b1d54'; ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
        ctx.fillStyle = '#6d359c'; ctx.fillRect(ob.x + 3, ob.y + 3, ob.w - 6, ob.h - 6);
        ctx.fillStyle = '#52ffea'; ctx.fillRect(ob.x + 11, ob.y + 11, 6, 6);
      } else if (ob.type === 'cinderPillar') {
        ctx.fillStyle = '#381512'; ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
        ctx.fillStyle = '#63241c'; ctx.fillRect(ob.x + 3, ob.y + 3, ob.w - 6, ob.h - 6);
        ctx.fillStyle = '#ff9f1c'; ctx.fillRect(ob.x + 9, ob.y + 9, 8, 8);
      } else if (ob.type === 'icePillar' || ob.type === 'iceAltar') {
        ctx.fillStyle = '#1e4266'; ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
        ctx.fillStyle = '#3a7ca5'; ctx.fillRect(ob.x + 3, ob.y + 3, ob.w - 6, ob.h - 6);
        ctx.fillStyle = '#52ffea'; ctx.fillRect(ob.x + 6, ob.y + 6, ob.w - 12, 4);
      } else if (ob.type === 'voidMonolith') {
        ctx.fillStyle = '#240b3b'; ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
        ctx.fillStyle = '#4f1b78'; ctx.fillRect(ob.x + 3, ob.y + 3, ob.w - 6, ob.h - 6);
        ctx.fillStyle = '#ff3859'; ctx.fillRect(ob.x + 10, ob.y + 10, 6, 6);
      } else if (ob.type === 'felPillar' || ob.type === 'felAltar') {
        ctx.fillStyle = '#132a19'; ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
        ctx.fillStyle = '#2d6a3e'; ctx.fillRect(ob.x + 3, ob.y + 3, ob.w - 6, ob.h - 6);
        ctx.fillStyle = '#6ce048'; ctx.fillRect(ob.x + 6, ob.y + 6, ob.w - 12, 4);
      } else if (ob.type === 'titanPillar') {
        ctx.fillStyle = '#152238'; ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
        ctx.fillStyle = '#228be6'; ctx.fillRect(ob.x + 3, ob.y + 3, ob.w - 6, ob.h - 6);
        ctx.fillStyle = '#ffd147'; ctx.fillRect(ob.x + 9, ob.y + 9, 8, 8);
      }
    }

    // Easter Egg: "Spectrum" escondido en varios lugares en todos los mundos
    ctx.save();
    ctx.font = 'bold 6px "Courier New", monospace';
    ctx.textAlign = 'center';
    if (w.id === 1) {
      ctx.fillStyle = 'rgba(255, 224, 150, 0.32)';
      ctx.fillText('Spectrum', 240, 190); // Borde inferior de la alfombra
      ctx.fillStyle = 'rgba(130, 220, 255, 0.65)';
      ctx.fillText('Spectrum', 213, 30);  // Escritorio / monitor
      ctx.fillStyle = 'rgba(240, 225, 200, 0.35)';
      ctx.fillText('Spectrum', 56, 222);  // Cerca de la cama
      ctx.fillStyle = 'rgba(255, 210, 160, 0.22)';
      ctx.fillText('Spectrum', 415, 72);  // Esquina superior derecha
    } else if (w.id === 2) {
      ctx.fillStyle = 'rgba(40, 65, 55, 0.55)';
      ctx.fillText('Spectrum', 438, 42);  // Puerta del refrigerador
      ctx.fillStyle = 'rgba(240, 255, 220, 0.42)';
      ctx.fillText('Spectrum', 240, 139); // Isla central
      ctx.fillStyle = 'rgba(25, 40, 30, 0.32)';
      ctx.fillText('Spectrum', 84, 218);  // Loseta inferior izquierda
      ctx.fillStyle = 'rgba(25, 40, 30, 0.30)';
      ctx.fillText('Spectrum', 380, 232); // Loseta inferior derecha
    } else {
      ctx.fillStyle = 'rgba(180, 120, 255, 0.35)';
      ctx.fillText('Spectrum', 240, 62);  // Tablas superiores del ático
      ctx.fillStyle = 'rgba(82, 255, 234, 0.42)';
      ctx.fillText('Spectrum', 110, 108); // Pilar izquierdo
      ctx.fillStyle = 'rgba(82, 255, 234, 0.42)';
      ctx.fillText('Spectrum', 370, 182); // Pilar derecho inferior
      ctx.fillStyle = 'rgba(210, 160, 255, 0.28)';
      ctx.fillText('Spectrum', 240, 240); // Fondo del ático
    }
    ctx.restore();
  }

  function drawRotatedSprite(spr, x, y, angle, scale = 1, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(Math.round(x), Math.round(y));
    ctx.rotate(angle);
    const dw = spr.width * scale;
    const dh = spr.height * scale;
    ctx.drawImage(spr, -dw / 2, -dh / 2, dw, dh);
    ctx.restore();
  }

  // ---- COVER PIXEL-ART 16-BIT SNES ANIMADO (FONDO DE PORTADA) ----
  const coverStars = Array.from({ length: 48 }, () => ({
    x: Math.floor(rand(4, W - 4)),
    y: Math.floor(rand(4, 130)),
    phase: rand(0, Math.PI * 2),
    big: Math.random() < 0.25,
  }));

  function drawTitleCover() {
    // Cielo nocturno SNES en bandas de color 16-bit
    const bands = ['#0c0a24', '#141138', '#1f1852', '#311f66', '#4a256b', '#6b2c5c', '#993d4a'];
    const bh = Math.ceil(168 / bands.length);
    for (let i = 0; i < bands.length; i++) {
      ctx.fillStyle = bands[i];
      ctx.fillRect(0, i * bh, W, bh + 1);
    }

    // Estrellas pixeladas parpadeantes
    for (const s of coverStars) {
      const bright = Math.sin(state.time * 3 + s.phase) > -0.2;
      ctx.fillStyle = bright ? '#fff5c0' : '#7a75b8';
      ctx.fillRect(s.x, s.y, s.big ? 2 : 1, s.big ? 2 : 1);
    }

    // Luna pixelada gigante estilo SNES
    ctx.fillStyle = '#ffe89e';
    ctx.beginPath();
    ctx.arc(392, 48, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e0be6e';
    ctx.fillRect(382, 38, 6, 5);
    ctx.fillRect(398, 52, 7, 6);
    ctx.fillRect(388, 56, 4, 3);

    // Silueta de la Casa del Stream / Ciudadela Infestada al fondo
    ctx.fillStyle = '#181029';
    ctx.fillRect(0, 128, W, 42);
    ctx.fillRect(34, 96, 86, 44);
    ctx.fillRect(156, 84, 168, 56);
    ctx.fillRect(360, 102, 92, 38);
    // Tejado triangular central
    ctx.beginPath();
    ctx.moveTo(146, 86); ctx.lineTo(240, 48); ctx.lineTo(334, 86);
    ctx.closePath();
    ctx.fill();

    // Ventanas iluminadas pixeladas
    ctx.fillStyle = '#ffd147';
    for (const [wx, wy] of [[50, 108], [86, 108], [182, 102], [284, 102], [386, 114], [420, 114]]) {
      ctx.fillRect(wx, wy, 10, 12);
    }

    // Letrero neón 16-bit "SPECTRUM" sobre el tejado
    ctx.fillStyle = '#0e0a1f';
    ctx.fillRect(204, 76, 72, 14);
    ctx.strokeStyle = '#52ffea';
    ctx.lineWidth = 1;
    ctx.strokeRect(204, 76, 72, 14);
    ctx.font = 'bold 9px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = Math.floor(state.time * 4) % 2 === 0 ? '#52ffea' : '#ffd147';
    ctx.fillText('SPECTRUM', 240, 86);

    // Jefes gigantes acechando a izquierda y derecha del cover
    const bossBob = Math.round(Math.sin(state.time * 2.5) * 4);
    drawRotatedSprite(window.Sprites.boss1.enraged, 78, 122 + bossBob, 0.25, 2.2, 0.92);
    drawRotatedSprite(window.Sprites.boss3.desp, 404, 126 - bossBob, Math.PI - 0.25, 2.2, 0.92);

    // Suelo / azotea en perspectiva 16-bit
    ctx.fillStyle = '#291c33';
    ctx.fillRect(0, 168, W, H - 168);
    ctx.fillStyle = '#3d294d';
    ctx.fillRect(0, 168, W, 6);
    // Líneas de cuadrícula retro en perspectiva
    ctx.strokeStyle = 'rgba(130, 82, 190, 0.32)';
    ctx.lineWidth = 1;
    for (let y = 182; y < H; y += 16) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    for (let x = -60; x <= W + 60; x += 48) {
      ctx.beginPath(); ctx.moveTo(W / 2 + (x - W / 2) * 0.45, 174); ctx.lineTo(x, H); ctx.stroke();
    }

    // Escuadrón pixel-art de personajes en primer plano (animados!)
    const roster = ['gaby', 'edu', 'zoe', 'jimenez', 'kiuto', 'zorra', 'lluvia', 'oscar', 'faire', 'pez'];
    roster.forEach((id, i) => {
      const sk = window.Sprites.skins[id];
      if (!sk) return;
      const sx = 42 + i * 44;
      const bounce = Math.round(Math.abs(Math.sin(state.time * 4.5 + i * 0.65)) * 4);
      const sy = 236 - bounce;
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(sx - 9, 246, 18, 5);
      ctx.drawImage(sk.portrait, sx - 12, sy - 12, 24, 24);
    });
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
    if (state.mode === 'menu' || state.mode === 'skin' || state.mode === 'mp_lobby') {
      drawTitleCover();
      return;
    }

    ctx.save();
    if (state.shake > 0) {
      ctx.translate(Math.round((Math.random() - 0.5) * state.shake * 2), Math.round((Math.random() - 0.5) * state.shake * 2));
    }

    drawWorldBackground();

    // Toxic Grease Puddles (dim telegraph while arming, bright toxic once active)
    for (const h of state.hazards) {
      if (h.armDelay > 0) {
        ctx.save();
        ctx.strokeStyle = Math.floor(state.time * 18) % 2 === 0 ? '#e8ff59' : '#79a83b';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(Math.round(h.x), Math.round(h.y), Math.round(h.radius), 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(145, 220, 40, 0.2)';
        ctx.fill();
        ctx.restore();
        continue;
      }
      const alpha = Math.min(0.75, (h.life / h.maxLife) * 1.4);
      ctx.fillStyle = `rgba(145, 220, 40, ${alpha})`;
      ctx.beginPath();
      ctx.arc(Math.round(h.x), Math.round(h.y), Math.round(h.radius), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(235, 255, 110, ${alpha * 0.8})`;
      ctx.fillRect(Math.round(h.x - 4), Math.round(h.y - 3), 4, 2);
    }

    // Telegraphed Falling Mortar Bombs
    for (const m of state.mortars) {
      const pct = 1 - m.timer / m.maxTimer;
      ctx.save();
      ctx.strokeStyle = Math.floor(state.time * 22) % 2 === 0 ? '#ff3859' : m.color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(Math.round(m.x), Math.round(m.y), Math.round(m.radius), 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = `rgba(255, 56, 89, ${0.15 + pct * 0.45})`;
      ctx.beginPath();
      ctx.arc(Math.round(m.x), Math.round(m.y), Math.round(m.radius * pct), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // WoW Raid Mechanic Zone (Soak / Break Shield)
    if (state.raidZone) {
      const rz = state.raidZone;
      const pulseR = rz.radius + Math.sin(state.time * 9) * 3;
      ctx.save();
      ctx.fillStyle = rz.color === '#6ce048' ? 'rgba(108, 224, 72, 0.16)' : (rz.color === '#ffd147' ? 'rgba(255, 209, 71, 0.16)' : 'rgba(82, 255, 234, 0.16)');
      ctx.beginPath();
      ctx.arc(Math.round(rz.x), Math.round(rz.y), pulseR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = rz.color;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 3]);
      ctx.beginPath();
      ctx.arc(Math.round(rz.x), Math.round(rz.y), rz.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = 'bold 6px "Courier New", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#090a14';
      ctx.fillText(rz.label, Math.round(rz.x + 1), Math.round(rz.y - rz.radius - 4));
      ctx.fillStyle = rz.color;
      ctx.fillText(`${rz.label} (${rz.timer.toFixed(1)}s)`, Math.round(rz.x), Math.round(rz.y - rz.radius - 5));
      ctx.restore();
    }

    // Emperor Prime Cross Lasers
    for (const ls of state.lasers) {
      ctx.save();
      ctx.translate(Math.round(ls.x), Math.round(ls.y));
      ctx.rotate(ls.angle);
      if (ls.warnTimer > 0) {
        ctx.fillStyle = Math.floor(state.time * 24) % 2 === 0 ? 'rgba(255, 60, 120, 0.7)' : 'rgba(255, 230, 100, 0.7)';
        ctx.fillRect(-600, -1, 1200, 2);
      } else {
        ctx.fillStyle = '#ff3b9a';
        ctx.fillRect(-600, -6, 1200, 12);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-600, -2, 1200, 4);
      }
      ctx.restore();
    }

    // Shockwaves
    for (const sw of state.shockwaves) {
      ctx.save();
      ctx.strokeStyle = sw.color;
      ctx.globalAlpha = Math.max(0, sw.life / sw.maxLife);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(Math.round(sw.x), Math.round(sw.y), Math.round(sw.radius), 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Health Heart Pickups (16-bit SNES pixel heart)
    for (const pk of state.pickups) {
      if (pk.life < 3 && Math.floor(state.time * 14) % 2 === 0) continue;
      const hx = Math.round(pk.x);
      const hy = Math.round(pk.y + Math.sin(pk.bobPhase) * 1.5);
      // Dark outline
      ctx.fillStyle = '#14080e';
      ctx.fillRect(hx - 4, hy - 3, 9, 5);
      ctx.fillRect(hx - 3, hy - 4, 3, 2);
      ctx.fillRect(hx + 1, hy - 4, 3, 2);
      ctx.fillRect(hx - 3, hy + 2, 7, 2);
      ctx.fillRect(hx - 1, hy + 4, 3, 1);
      // Bright red fill
      ctx.fillStyle = '#ff3859';
      ctx.fillRect(hx - 3, hy - 3, 2, 2);
      ctx.fillRect(hx + 1, hy - 3, 2, 2);
      ctx.fillRect(hx - 3, hy - 2, 7, 3);
      ctx.fillRect(hx - 2, hy + 1, 5, 2);
      ctx.fillRect(hx - 1, hy + 3, 3, 1);
      // Pixel shine
      ctx.fillStyle = '#ffd6e0';
      ctx.fillRect(hx - 2, hy - 2, 1, 1);
    }

    // Dash Afterimages (usa la skin de cada jugador)
    for (const ai of state.afterimages) {
      const aiFrames = (window.Sprites.skins[ai.skin || state.selectedSkin] || window.Sprites.skins.kiuto).frames;
      drawRotatedSprite(aiFrames[0], ai.x, ai.y, ai.angle, 1, (ai.life / ai.maxLife) * 0.45);
    }

    // Clones espectrales de jefes (Boss 3 y Boss 6)
    for (const c of state.bossClones) {
      const sprSet = c.type === 'boss6' ? window.Sprites.boss6 : window.Sprites.boss3;
      const spr = c.type === 'boss6' ? sprSet.enraged : sprSet.desp;
      const alpha = Math.max(0.2, Math.min(0.6, (c.life / (c.maxLife || 1)) * 0.65));
      drawRotatedSprite(spr, c.x, c.y, c.angle, 1.1, alpha);
    }

    // Enemies & Bosses
    for (const e of state.enemies) {
      // Telegraph lines for Boss 1 / Boss 4 charge or Boss 3 / Boss 6 teleport target
      if ((e.type === 'boss1' || e.type === 'boss4') && e.aiState === 'telegraphCharge') {
        ctx.save();
        ctx.strokeStyle = e.type === 'boss4' ? '#ff9f1c' : '#ff3859';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(e.x, e.y);
        ctx.lineTo(e.x + e.dirX * 220, e.y + e.dirY * 220);
        ctx.stroke();
        ctx.restore();
      }
      if (e.type === 'charger' && e.aiState === 'telegraph') {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 56, 89, 0.75)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(e.x, e.y);
        ctx.lineTo(e.x + e.dirX * 110, e.y + e.dirY * 110);
        ctx.stroke();
        ctx.restore();
      }
      if (e.type === 'bomber' && e.aiState === 'fuse') {
        ctx.strokeStyle = '#ff9f1c';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(Math.round(e.x), Math.round(e.y), 16, 0, Math.PI * 2);
        ctx.stroke();
      }
      if ((e.type === 'boss3' || e.type === 'boss6') && e.aiState === 'blinkOut' && e.teleportTarget) {
        ctx.strokeStyle = e.type === 'boss6' ? '#b54cff' : '#52ffea';
        ctx.lineWidth = 2;
        ctx.strokeRect(Math.round(e.teleportTarget.x - 12), Math.round(e.teleportTarget.y - 12), 24, 24);
      }

      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(Math.round(e.x - e.radius), Math.round(e.y + e.radius * 0.45), Math.round(e.radius * 2), Math.round(e.radius * 0.7));

      if (e.isBoss) {
        let spr;
        let rot = e.angle;
        if (e.type === 'boss1') {
          spr = e.hitFlash > 0 ? window.Sprites.boss1.flash : (e.barsLeft === 1 ? window.Sprites.boss1.enraged : window.Sprites.boss1.normal);
        } else if (e.type === 'boss2') {
          if (e.aiState === 'spinRoll') {
            spr = e.hitFlash > 0 ? window.Sprites.boss2.flash : window.Sprites.boss2.curled;
            rot = e.spinAngle;
          } else {
            spr = e.hitFlash > 0 ? window.Sprites.boss2.flash : window.Sprites.boss2.normal;
          }
        } else if (e.type === 'boss3') {
          spr = e.hitFlash > 0 ? window.Sprites.boss3.flash : (e.barsLeft === 1 ? window.Sprites.boss3.desp : window.Sprites.boss3.normal);
        } else if (e.type === 'boss4') {
          spr = e.hitFlash > 0 ? window.Sprites.boss4.flash : (e.barsLeft === 1 ? window.Sprites.boss4.enraged : window.Sprites.boss4.normal);
        } else if (e.type === 'boss5') {
          spr = e.hitFlash > 0 ? window.Sprites.boss5.flash : (e.barsLeft === 1 ? window.Sprites.boss5.enraged : window.Sprites.boss5.normal);
        } else if (e.type === 'boss6') {
          spr = e.hitFlash > 0 ? window.Sprites.boss6.flash : (e.barsLeft === 1 ? window.Sprites.boss6.enraged : window.Sprites.boss6.normal);
        } else if (e.type === 'boss7') {
          spr = e.hitFlash > 0 ? window.Sprites.boss7.flash : (e.barsLeft === 1 ? window.Sprites.boss7.enraged : window.Sprites.boss7.normal);
        } else if (e.type === 'boss8') {
          spr = e.hitFlash > 0 ? window.Sprites.boss8.flash : (e.barsLeft === 1 ? window.Sprites.boss8.enraged : window.Sprites.boss8.normal);
        } else {
          spr = e.hitFlash > 0 ? window.Sprites.boss9.flash : (e.barsLeft === 1 ? window.Sprites.boss9.enraged : window.Sprites.boss9.normal);
        }
        const phaseBlink = (e.phaseShiftTimer > 0 || e.stunned) && Math.floor(state.time * 18) % 2 === 0 ? 0.55 : 1;
        drawRotatedSprite(spr, e.x, e.y, rot, 1.15, phaseBlink);

        if (e.shieldActive) {
          ctx.save();
          ctx.strokeStyle = '#52ffea';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(Math.round(e.x), Math.round(e.y), e.radius + 9, 0, Math.PI * 2);
          ctx.stroke();
          ctx.font = 'bold 6px "Courier New", monospace';
          ctx.textAlign = 'center';
          ctx.fillStyle = '#52ffea';
          ctx.fillText('ESCUDO ACTIVO', Math.round(e.x), Math.round(e.y - e.radius - 11));
          ctx.restore();
        }

        // Stunned visual: golden recovery barrier + orbiting 16-bit stun stars!
        if (e.stunned) {
          ctx.save();
          ctx.strokeStyle = '#ffd147';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.arc(Math.round(e.x), Math.round(e.y), e.radius + 7, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          for (let s = 0; s < 3; s++) {
            const sa = state.time * 5 + (Math.PI * 2 * s) / 3;
            const sx = Math.round(e.x + Math.cos(sa) * 14);
            const sy = Math.round(e.y - e.radius - 5 + Math.sin(sa) * 4);
            ctx.fillStyle = '#ffd147';
            ctx.fillRect(sx - 1, sy - 1, 3, 3);
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(sx, sy, 1, 1);
          }
          ctx.restore();
        }
      } else if (e.type === 'egg') {
        const spr = e.hitFlash > 0 ? window.Sprites.eggSac.flash : window.Sprites.eggSac.normal;
        const pulseScale = 1 + Math.sin(state.time * 10) * 0.08;
        drawRotatedSprite(spr, e.x, e.y, 0, pulseScale, 1);
      } else {
        const set = window.Sprites[e.type] || window.Sprites.scuttler;
        const frame = e.hitFlash > 0 ? set[2] : set[Math.floor(e.animTimer) % 2];
        const sc = e.type === 'tank' ? 1.3 : e.type === 'runner' ? 0.85 : 1.0;
        drawRotatedSprite(frame, e.x, e.y, e.angle, sc, 1);
      }

      // Non-boss HP bar
      if (!e.isBoss && e.hp < e.maxHp) {
        const bw = Math.round(e.radius * 2.2);
        ctx.fillStyle = '#090a14';
        ctx.fillRect(Math.round(e.x - bw / 2), Math.round(e.y - e.radius - 5), bw, 3);
        ctx.fillStyle = '#ff3859';
        ctx.fillRect(Math.round(e.x - bw / 2), Math.round(e.y - e.radius - 5), Math.round(bw * Math.max(0, e.hp / e.maxHp)), 3);
      }

      // Retícula de auto-aim automático (móvil o Cheat Mode)
      if ((isTouchMobile || cheat.autoAim) && state.mobileTarget === e) {
        const rr = Math.round(e.radius + 4);
        ctx.strokeStyle = '#ffd147';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(Math.round(e.x) - rr, Math.round(e.y) - rr, rr * 2, rr * 2);
      }
    }

    // Players + Raid Aura Shield + Orbital Canisters (1 en Singleplayer, 2-4 en Multijugador)
    for (const p of getAllPlayers()) {
      const pFrames = (window.Sprites.skins[p.skin || state.selectedSkin] || window.Sprites.skins.kiuto).frames;

      // Raid Aura Shield Ring
      if (!p.downed && p.raidAura > 0) {
        const auraR = 24 + p.raidAura * 5;
        ctx.save();
        ctx.translate(Math.round(p.x), Math.round(p.y));
        ctx.fillStyle = 'rgba(114, 239, 221, 0.12)';
        ctx.beginPath();
        ctx.arc(0, 0, auraR, 0, Math.PI * 2);
        ctx.fill();
        ctx.rotate(state.time * 2.5);
        ctx.strokeStyle = p.auraBlockCd <= 0 ? '#72efdd' : '#58a86b';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, auraR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Sentinel Drones (Boss Relic)
      if (!p.downed && p.drones > 0) {
        for (let k = 0; k < p.drones; k++) {
          const a = (p.droneAngle || 0) + (Math.PI * 2 * k) / p.drones;
          const dx0 = Math.round(p.x + Math.cos(a) * 20);
          const dy0 = Math.round(p.y + Math.sin(a) * 20);
          ctx.fillStyle = '#090a14';
          ctx.fillRect(dx0 - 4, dy0 - 4, 8, 8);
          ctx.fillStyle = '#4895ef';
          ctx.fillRect(dx0 - 3, dy0 - 3, 6, 6);
          ctx.fillStyle = '#52ffea';
          ctx.fillRect(dx0 - 1, dy0 - 1, 2, 2);
        }
      }

      // Orbital Raid Canisters
      if (!p.downed && p.orbitals > 0) {
        const orbR = 22 + Math.min(8, p.raidAura * 2);
        for (let k = 0; k < p.orbitals; k++) {
          const a = p.orbitalAngle + (Math.PI * 2 * k) / p.orbitals;
          const ox = Math.round(p.x + Math.cos(a) * orbR);
          const oy = Math.round(p.y + Math.sin(a) * orbR);
          ctx.drawImage(window.Sprites.clutter.can, ox - 3, oy - 3);
        }
      }

      ctx.fillStyle = 'rgba(0,0,0,0.38)';
      ctx.fillRect(Math.round(p.x - 6), Math.round(p.y + 4), 12, 4);
      const alpha = p.downed ? 0.45 : (p.invulnTimer > 0 && p.dashActiveTimer <= 0 && Math.floor(state.time * 24) % 2 === 0 ? 0.4 : 1);
      const frame = pFrames[Math.floor(p.walkPhase) % 2];
      drawRotatedSprite(frame, p.x - Math.cos(p.angle) * p.recoil, p.y - Math.sin(p.angle) * p.recoil, p.angle, 1.15, alpha);

      if (!p.downed && p.muzzleFlash > 0) {
        ctx.fillStyle = '#fff59d';
        ctx.fillRect(Math.round(p.x + Math.cos(p.angle) * 11 - 2), Math.round(p.y + Math.sin(p.angle) * 11 - 2), 5, 5);
      }

      // WoW Raid Mark on Player (carry to zone to break boss shield!)
      if (!p.downed && p.markedTimer > 0) {
        ctx.save();
        ctx.strokeStyle = '#ff9f1c';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(Math.round(p.x), Math.round(p.y), 16 + Math.sin(state.time * 12) * 2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.font = 'bold 6px "Courier New", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffd147';
        ctx.fillText(`¡MARCA ${p.markedTimer.toFixed(1)}s!`, Math.round(p.x), Math.round(p.y - 19));
        ctx.restore();
      }

      // Nombre en Multijugador o indicador de Caído / Revivir
      if (mp.active) {
        ctx.font = 'bold 6px "Courier New", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#090a14';
        ctx.fillText(p.name, Math.round(p.x + 1), Math.round(p.y - 11));
        ctx.fillStyle = p.downed ? '#ff3859' : (p.id === mp.myId ? '#ffd147' : '#8ce8ff');
        const revPct = Math.round((p.reviveProgress || 0) * 100);
        const labelTxt = p.downed ? (revPct > 0 ? `REVIVIENDO ${revPct}%` : '¡CAÍDO! (PÁRATE AQUÍ)') : p.name;
        ctx.fillText(labelTxt, Math.round(p.x), Math.round(p.y - 12));

        if (p.downed) {
          ctx.save();
          ctx.strokeStyle = 'rgba(74, 222, 128, 0.45)';
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.arc(Math.round(p.x), Math.round(p.y), 22, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.strokeStyle = '#4ade80';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(Math.round(p.x), Math.round(p.y), 14, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (p.reviveProgress || 0));
          ctx.stroke();
          ctx.restore();
        }
      }

      // Mini barras nítidas de VIDA y DASH pegadas debajo del jugador
      const bx = Math.round(p.x - 10);
      const by = Math.round(p.y + 10);
      const hpRatio = Math.max(0, p.hp / p.maxHp);
      ctx.fillStyle = '#090a14';
      ctx.fillRect(bx - 1, by - 1, 22, 4);
      ctx.fillStyle = hpRatio > 0.35 ? '#4ade80' : '#ff3859';
      ctx.fillRect(bx, by, Math.round(20 * hpRatio), 2);

      const dashRatio = p.dashTimer <= 0 ? 1 : (1 - p.dashTimer / p.dashCooldown);
      ctx.fillStyle = '#090a14';
      ctx.fillRect(bx - 1, by + 3, 22, 3);
      ctx.fillStyle = dashRatio >= 1 ? '#72efdd' : '#3a86ff';
      ctx.fillRect(bx, by + 4, Math.round(20 * dashRatio), 1);
    }

    // Chain Lightning 16-bit Bolts
    for (const arc of state.lightningArcs) {
      ctx.strokeStyle = '#72efdd';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(Math.round(arc.x1), Math.round(arc.y1));
      const mx = (arc.x1 + arc.x2) / 2 + rand(-6, 6);
      const my = (arc.y1 + arc.y2) / 2 + rand(-6, 6);
      ctx.lineTo(Math.round(mx), Math.round(my));
      ctx.lineTo(Math.round(arc.x2), Math.round(arc.y2));
      ctx.stroke();
    }

    // Player Bullets (crisp pixel squares)
    for (const b of state.bullets) {
      const s = Math.max(3, Math.round(b.radius * 1.6));
      ctx.fillStyle = '#ff9f1c';
      ctx.fillRect(Math.round(b.x - s / 2), Math.round(b.y - s / 2), s, s);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(Math.round(b.x - 1), Math.round(b.y - 1), 2, 2);
    }
    for (const b of mp.predBullets) {
      const s = Math.max(3, Math.round(b.radius * 1.6));
      ctx.fillStyle = '#ff9f1c';
      ctx.fillRect(Math.round(b.x - s / 2), Math.round(b.y - s / 2), s, s);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(Math.round(b.x - 1), Math.round(b.y - 1), 2, 2);
    }

    // Enemy Bullets
    for (const eb of state.enemyBullets) {
      const s = Math.max(4, Math.round(eb.radius * 1.8));
      ctx.fillStyle = '#120814';
      ctx.fillRect(Math.round(eb.x - s / 2 - 1), Math.round(eb.y - s / 2 - 1), s + 2, s + 2);
      ctx.fillStyle = eb.color;
      ctx.fillRect(Math.round(eb.x - s / 2), Math.round(eb.y - s / 2), s, s);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(Math.round(eb.x - 1), Math.round(eb.y - 1), 2, 2);
    }

    // Particles
    for (const pt of state.particles) {
      ctx.fillStyle = pt.color;
      ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
    }

    // Floating Damage / Phase Text
    for (const ft of state.floatingTexts) {
      ctx.font = ft.big ? 'bold 9px "Courier New", monospace' : 'bold 7px "Courier New", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#000';
      ctx.fillText(ft.text, Math.round(ft.x + 1), Math.round(ft.y + 1));
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y));
    }

    // Mira SNES de alto contraste (mitad de tamaño por defecto + escalable en Opciones)
    if (!isTouchMobile && state.mode === 'playing') {
      const cx = Math.round(mouse.x);
      const cy = Math.round(mouse.y);
      const spread = (mouse.down ? 2 : 2.5);
      const len = 2.5;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(cursorScale, cursorScale);
      // Contorno negro
      ctx.fillStyle = '#090a14';
      ctx.fillRect(-spread - len - 0.6, -1.2, len + 1.2, 2.4);
      ctx.fillRect(spread - 0.6, -1.2, len + 1.2, 2.4);
      ctx.fillRect(-1.2, -spread - len - 0.6, 2.4, len + 1.2);
      ctx.fillRect(-1.2, spread - 0.6, 2.4, len + 1.2);
      ctx.fillRect(-1.2, -1.2, 2.4, 2.4);
      // Cruz brillante dorada / blanca al disparar
      ctx.fillStyle = mouse.down ? '#ffffff' : '#ffd147';
      ctx.fillRect(-spread - len, -0.6, len, 1.2);
      ctx.fillRect(spread, -0.6, len, 1.2);
      ctx.fillRect(-0.6, -spread - len, 1.2, len);
      ctx.fillRect(-0.6, spread, 1.2, len);
      // Punto central rojo intenso
      ctx.fillStyle = '#ff3859';
      ctx.fillRect(-0.6, -0.6, 1.2, 1.2);
      ctx.restore();
    }

    ctx.restore();
  }

  let lastTime = performance.now();
  let lastCursorStyle = '';
  function loop(now) {
    const rawMs = Math.round(now - lastTime);
    if (rawMs > diag.stats.maxFrameMs) diag.stats.maxFrameMs = rawMs;
    if (rawMs > 50 && state.mode === 'playing') {
      diag.stats.fpsDrops++;
      if (rawMs > 90) diag.log('FPS', `Frame spike ${rawMs}ms (en=${state.enemies.length})`, 'fps', 1500);
    }
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    if (mobileControlsEl) {
      mobileControlsEl.classList.toggle('hidden', !isTouchMobile || state.mode !== 'playing');
    }
    const wantCursor = (!isTouchMobile && state.mode === 'playing') ? 'none' : 'crosshair';
    if (lastCursorStyle !== wantCursor) {
      lastCursorStyle = wantCursor;
      canvas.style.cursor = wantCursor;
    }
    pollGamepad(dt);
    if (state.speedMult > 1 && state.mode === 'playing') {
      const steps = state.speedMult >= 3 ? 3 : 2;
      const subDt = (dt * state.speedMult) / steps;
      for (let i = 0; i < steps; i++) update(subDt);
    } else {
      update(dt);
    }
    render();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // Restart / Endless Handlers
  restartBtn.addEventListener('click', () => {
    window.sound.init();
    if (mp.active && mp.isHost && mp.ws) {
      mp.ws.send(JSON.stringify({ type: 'start_match', endless: state.startedEndless }));
      return;
    }
    if (mp.active && !mp.isHost) return;
    gameoverScreen.classList.add('hidden');
    hudEl.classList.remove('hidden');
    resetGame(state.startedEndless);
  });

  endlessBtn.addEventListener('click', () => {
    window.sound.init();
    if (mp.active && mp.isHost && mp.ws) {
      mp.ws.send(JSON.stringify({ type: 'start_match', endless: true }));
      return;
    }
    if (mp.active && !mp.isHost) return;
    gameoverScreen.classList.add('hidden');
    state.startedEndless = true;
    openUpgradeModal(true);
  });

  // Initial setup
  document.querySelectorAll('.logs-btn').forEach((btn) => {
    btn.addEventListener('click', () => diag.copy(btn));
  });
  generateClutter(1);
  state.player = createPlayer();
  refreshGamepadFocus();
})();
