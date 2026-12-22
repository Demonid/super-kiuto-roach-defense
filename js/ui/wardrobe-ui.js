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

