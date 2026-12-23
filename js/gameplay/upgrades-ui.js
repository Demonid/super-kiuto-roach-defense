// ---- BUILD SYNERGIES (v5.38) ----
const BUILD_SYNERGIES = [
  { id: 'tormenta_crio', icon: '⚡❄️', title: 'TORMENTA CRIO', req: ['chain_arc', 'cryo_spray'], desc: '+15% daño total', apply: (p) => { p.bonusDmgPct = (p.bonusDmgPct || 0) + 0.15; } },
  { id: 'artilleria',    icon: '💣☠️', title: 'ARTILLERÍA',    req: ['heavy_ammo', 'explosive_foam'], desc: '+15% daño total', apply: (p) => { p.bonusDmgPct = (p.bonusDmgPct || 0) + 0.15; } },
  { id: 'baluarte',      icon: '🛡️💠', title: 'BALUARTE',      req: ['chem_curtain', 'emergency_aegis'], desc: '-15% CD Dash', apply: (p) => { p.dashCooldown = Math.max(0.45, (p.dashCooldown || 1.2) * 0.85); } },
];

function checkBuildSynergies() {
  if (!state.player) return;
  if (!state.activeSynergies) state.activeSynergies = {};
  for (const syn of BUILD_SYNERGIES) {
    if (state.activeSynergies[syn.id]) continue;
    const ok = syn.req.every((id) => (state.upgradeLevels[id] || 0) > 0);
    if (ok) {
      state.activeSynergies[syn.id] = true;
      syn.apply(state.player);
      spawnFloatingText(state.player.x, state.player.y - 18, `SINERGIA: ${syn.title}`, '#ffd147', true, 1.8);
      if (window.sound && window.sound.playWaveClear) window.sound.playWaveClear();
    }
  }
}

// ---- UPGRADES & BUILD BAR ----
function renderBuildBar() {
  checkBuildSynergies();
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
  if (state.activeSynergies) {
    for (const syn of BUILD_SYNERGIES) {
      if (!state.activeSynergies[syn.id]) continue;
      const chip = document.createElement('div');
      chip.className = 'build-chip synergy';
      chip.innerHTML = `<span>${syn.icon}</span><span class="lv">${syn.title}</span>`;
      chip.title = `Sinergia activa: ${syn.title} (${syn.desc})`;
      buildBarEl.appendChild(chip);
    }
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

