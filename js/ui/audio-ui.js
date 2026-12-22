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

