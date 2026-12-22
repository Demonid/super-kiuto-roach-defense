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

