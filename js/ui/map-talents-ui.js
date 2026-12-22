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

