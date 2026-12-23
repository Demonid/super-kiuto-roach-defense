// ---- PAUSE MENU, TABBED OPTIONS & THEMES (v5.34) ----
let modeBeforeAudio = 'menu';

function showPauseMain() {
  if (pauseMainView) pauseMainView.classList.remove('hidden');
  if (pauseOptionsView) pauseOptionsView.classList.add('hidden');
  if (pauseTag) pauseTag.textContent = state.mode === 'paused' ? 'PARTIDA EN PAUSA' : 'MENÚ DEL JUEGO';
  if (pauseTitle) pauseTitle.textContent = state.mode === 'paused' ? 'PAUSA' : 'OPCIONES';
}

function showPauseOptions(tabName = 'gameplay') {
  if (pauseMainView) pauseMainView.classList.add('hidden');
  if (pauseOptionsView) pauseOptionsView.classList.remove('hidden');
  if (pauseTag) pauseTag.textContent = 'AJUSTES DEL JUEGO';
  if (pauseTitle) pauseTitle.textContent = 'OPCIONES';
  switchOptionsTab(tabName);
}

function switchOptionsTab(tabName) {
  document.querySelectorAll('.opt-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.opt-pane').forEach((pane) => {
    pane.classList.toggle('hidden', pane.dataset.pane !== tabName);
  });
}

function openAudioModal(openDirectlyToOptions = false) {
  if (!audioModal.classList.contains('hidden')) return;
  modeBeforeAudio = state.mode;
  if (state.mode === 'playing') state.mode = 'paused';
  const isPaused = state.mode === 'paused';
  pauseExitBtn.classList.toggle('hidden', !isPaused);
  if (pauseRestartBtn) pauseRestartBtn.classList.toggle('hidden', !isPaused);
  if (openDirectlyToOptions) showPauseOptions('gameplay');
  else showPauseMain();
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
  if (lowHpVignette) lowHpVignette.classList.remove('active');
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

audioBtn.addEventListener('click', () => { window.sound.init(); openAudioModal(false); });
startAudioBtn.addEventListener('click', () => { window.sound.init(); openAudioModal(true); });
closeAudioBtn.addEventListener('click', closeAudioModal);
if (pauseOptionsBtn) pauseOptionsBtn.addEventListener('click', () => showPauseOptions('gameplay'));
if (optionsBackBtn) optionsBackBtn.addEventListener('click', () => {
  if (modeBeforeAudio === 'menu' && state.mode !== 'paused') closeAudioModal();
  else showPauseMain();
});
if (pauseControlsBtn) pauseControlsBtn.addEventListener('click', () => {
  audioModal.classList.add('hidden');
  controlsModal.classList.remove('hidden');
});
if (pauseRestartBtn) pauseRestartBtn.addEventListener('click', () => {
  window.sound.init();
  audioModal.classList.add('hidden');
  if (lowHpVignette) lowHpVignette.classList.remove('active');
  hudEl.classList.remove('hidden');
  if (state.bossTestMode) startBossTest();
  else resetGame(false, state.worldIdx, 1);
});
pauseExitBtn.addEventListener('click', returnToTitleMenu);
endMenuBtn.addEventListener('click', returnToTitleMenu);

// Save Export / Import (Base64 JSON)
const exportSaveBtn = document.getElementById('export-save-btn');
const importSaveBtn = document.getElementById('import-save-btn');
const saveIoStatus = document.getElementById('save-io-status');
function setSaveIoStatus(msg, ok = true) {
  if (!saveIoStatus) return;
  saveIoStatus.textContent = msg;
  saveIoStatus.style.color = ok ? '#6ee7b7' : '#ff8c94';
}
if (exportSaveBtn) exportSaveBtn.addEventListener('click', () => {
  try {
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(save))));
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(() => setSaveIoStatus('Código copiado al portapapeles.')).catch(() => {
        window.prompt('Copia tu código de guardado:', code);
        setSaveIoStatus('Código listo para copiar.');
      });
    } else {
      window.prompt('Copia tu código de guardado:', code);
      setSaveIoStatus('Código listo para copiar.');
    }
  } catch (e) {
    setSaveIoStatus('No se pudo exportar el guardado.', false);
  }
});
if (importSaveBtn) importSaveBtn.addEventListener('click', () => {
  const code = window.prompt('Pega tu código de guardado (Base64):');
  if (!code) return;
  try {
    const parsed = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
    if (!parsed || typeof parsed !== 'object') throw new Error('inválido');
    localStorage.setItem(SAVE_KEY, JSON.stringify(parsed));
    loadSave();
    persistSave();
    if (typeof renderAchievements === 'function') renderAchievements();
    setSaveIoStatus('¡Guardado importado correctamente!');
  } catch (e) {
    setSaveIoStatus('Código inválido. Verifica e intenta de nuevo.', false);
  }
});

document.querySelectorAll('.opt-tab').forEach((btn) => {
  btn.addEventListener('click', () => switchOptionsTab(btn.dataset.tab));
});

const SETTINGS_KEY = 'kiuto_settings';
let userSettings = {
  master: parseInt(masterSlider.value, 10) || 85,
  music: parseInt(musicSlider.value, 10) || 38,
  sfx: parseInt(sfxSlider.value, 10) || 85,
  crt: !!crtToggle.checked,
  muted: false,
  shake: true,
  dmgText: 'all',
  defaultSpeed: 1,
  theme: 'christmas',
  lowHpFx: true,
  glows: true,
  particles: true,
};
try {
  const rawSettings = localStorage.getItem(SETTINGS_KEY);
  if (rawSettings) userSettings = { ...userSettings, ...JSON.parse(rawSettings) };
} catch (_) {}
function persistSettings() {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(userSettings)); } catch (_) {}
}

// Apply saved settings immediately on load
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

if (shakeToggle) shakeToggle.checked = userSettings.shake !== false;
if (dmgtextSelect) dmgtextSelect.value = userSettings.dmgText || 'all';
if (defaultSpeedSelect) {
  defaultSpeedSelect.value = String(userSettings.defaultSpeed || 1);
  if (userSettings.defaultSpeed === 1.5 && state.speedMult === 1) {
    state.speedMult = 1.5;
    speedBtn.textContent = 'VEL: x1.5';
    speedBtn.classList.add('active');
  }
}
const THEME_LABELS = {
  christmas: '🎄 NAVIDAD',
  halloween: '🎃 HALLOWEEN',
  spring: '🌸 PRIMAVERA',
  neon: '⚡ NEÓN SYNTH',
  classic: '🏛 CLÁSICO',
};
const titleThemeBadge = document.getElementById('title-theme-badge');
function updateThemeBadge() {
  const th = userSettings.theme || 'christmas';
  document.documentElement.dataset.theme = th;
  if (titleThemeBadge) titleThemeBadge.textContent = THEME_LABELS[th] || THEME_LABELS.christmas;
}

if (themeSelect) themeSelect.value = userSettings.theme || 'christmas';
updateThemeBadge();
if (lowhpToggle) lowhpToggle.checked = userSettings.lowHpFx !== false;
if (glowsToggle) glowsToggle.checked = userSettings.glows !== false;
if (particlesToggle) particlesToggle.checked = userSettings.particles !== false;

window.sound.muted = !!userSettings.muted;
muteAllBtn.textContent = userSettings.muted ? 'ACTIVAR SONIDO' : 'SILENCIAR TODO';
audioBtn.textContent = userSettings.muted ? 'MUDO' : 'PAUSA';

// Listeners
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
if (shakeToggle) shakeToggle.addEventListener('change', () => {
  userSettings.shake = !!shakeToggle.checked;
  if (!userSettings.shake) state.shake = 0;
  persistSettings();
});
if (dmgtextSelect) dmgtextSelect.addEventListener('change', () => {
  userSettings.dmgText = dmgtextSelect.value;
  persistSettings();
});
if (defaultSpeedSelect) defaultSpeedSelect.addEventListener('change', () => {
  userSettings.defaultSpeed = parseFloat(defaultSpeedSelect.value) || 1;
  if (!cheat.speed3) {
    state.speedMult = userSettings.defaultSpeed;
    speedBtn.textContent = state.speedMult === 1.5 ? 'VEL: x1.5' : 'VEL: x1';
    speedBtn.classList.toggle('active', state.speedMult > 1);
  }
  persistSettings();
});
if (themeSelect) themeSelect.addEventListener('change', () => {
  userSettings.theme = themeSelect.value;
  updateThemeBadge();
  persistSettings();
});
if (lowhpToggle) lowhpToggle.addEventListener('change', () => {
  userSettings.lowHpFx = !!lowhpToggle.checked;
  if (!userSettings.lowHpFx && lowHpVignette) lowHpVignette.classList.remove('active');
  persistSettings();
});
if (glowsToggle) glowsToggle.addEventListener('change', () => {
  userSettings.glows = !!glowsToggle.checked;
  persistSettings();
});
if (particlesToggle) particlesToggle.addEventListener('change', () => {
  userSettings.particles = !!particlesToggle.checked;
  persistSettings();
});
if (optFullscreenBtn) optFullscreenBtn.addEventListener('click', () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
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

// Reset Options to Defaults (v5.38)
const resetOptionsBtn = document.getElementById('reset-options-btn');
if (resetOptionsBtn) {
  resetOptionsBtn.addEventListener('click', () => {
    userSettings = {
      master: 85, music: 70, sfx: 85, crt: true, muted: false,
      shake: true, dmgText: 'all', defaultSpeed: 1, theme: 'christmas',
      lowHpFx: true, glows: true, particles: true,
    };
    persistSettings();
    cursorScale = 1;
    localStorage.setItem('kiuto_cursor_scale', '1');
    masterSlider.value = '85'; masterVal.textContent = '85%'; window.sound.setMasterVolume(0.85);
    musicSlider.value = '70'; musicVal.textContent = '70%'; window.sound.setMusicVolume(0.70);
    sfxSlider.value = '85'; sfxVal.textContent = '85%'; window.sound.setSfxVolume(0.85);
    window.sound.muted = false;
    muteAllBtn.textContent = 'SILENCIAR TODO';
    audioBtn.textContent = 'PAUSA';
    crtToggle.checked = true; crtOverlay.classList.remove('hidden');
    if (shakeToggle) shakeToggle.checked = true;
    if (dmgtextSelect) dmgtextSelect.value = 'all';
    if (defaultSpeedSelect) defaultSpeedSelect.value = '1';
    if (themeSelect) themeSelect.value = 'christmas';
    updateThemeBadge();
    if (lowhpToggle) lowhpToggle.checked = true;
    if (glowsToggle) glowsToggle.checked = true;
    if (particlesToggle) particlesToggle.checked = true;
    if (cursorSlider && cursorVal) { cursorSlider.value = '100'; cursorVal.textContent = '100%'; }
    setSaveIoStatus('Opciones restauradas a valores por defecto.');
  });
}

// Subtle festive Christmas chime on first menu interaction
let xmasChimePlayed = false;
function playXmasChimeOnce() {
  if (xmasChimePlayed || state.mode !== 'menu' || userSettings.theme !== 'christmas' || userSettings.muted) return;
  xmasChimePlayed = true;
  try {
    if (!window.sound || !window.sound.ctx) return;
    const ac = window.sound.ctx;
    const notes = [659.25, 659.25, 659.25, 783.99, 523.25, 587.33, 659.25];
    const times = [0, 0.14, 0.28, 0.48, 0.62, 0.74, 0.88];
    notes.forEach((freq, idx) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const t = ac.currentTime + times[idx];
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.045 * (userSettings.master / 100), t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain); gain.connect(ac.destination);
      osc.start(t); osc.stop(t + 0.24);
    });
  } catch (_) {}
}
window.addEventListener('pointerdown', playXmasChimeOnce, { once: true, passive: true });

function toggleSpeed2x() {
  if (cheat.speed3) return;
  state.speedMult = state.speedMult === 1 ? 1.5 : 1;
  speedBtn.textContent = state.speedMult === 1.5 ? 'VEL: x1.5' : 'VEL: x1';
  speedBtn.classList.toggle('active', state.speedMult > 1);
  if (state.player && state.mode === 'playing') {
    spawnFloatingText(state.player.x, state.player.y - 14, state.speedMult === 1.5 ? 'VEL x1.5' : 'VEL x1', '#72efdd', true);
  }
}
speedBtn.addEventListener('click', () => { window.sound.init(); toggleSpeed2x(); });
