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
// Hidden dev/sandbox access: tap version badge 5 times to open Cheat Mode
const _verBadge = document.getElementById('version-badge');
if (_verBadge) {
  let _vbClicks = 0, _vbTimer = null;
  _verBadge.style.cursor = 'pointer';
  _verBadge.addEventListener('click', () => {
    _vbClicks += 1;
    clearTimeout(_vbTimer);
    _vbTimer = setTimeout(() => { _vbClicks = 0; }, 1600);
    if (_vbClicks >= 5) {
      _vbClicks = 0;
      if (window.sound) window.sound.init();
      openCheatModal();
    }
  });
}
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

