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
  renderBuildBar();
  updatePersistentUI();
  if (hudWeaponBadge) hudWeaponBadge.textContent = rndWp.shortName;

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

  // Armored mechanical forge chassis bolted to top wall
  ctx.save();
  const chX = W / 2 - 126, chY = WALL - 5, chW = 252, chH = 44;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.fillRect(chX + 3, chY + 5, chW, chH);
  const chGrad = ctx.createLinearGradient(0, chY, 0, chY + chH);
  chGrad.addColorStop(0, '#3a344c');
  chGrad.addColorStop(0.5, '#201c2d');
  chGrad.addColorStop(1, '#12101c');
  ctx.fillStyle = chGrad;
  ctx.beginPath(); ctx.roundRect(chX, chY, chW, chH, 6); ctx.fill();
  ctx.strokeStyle = col.coreOverdrive ? '#ff595e' : '#7b8aa8';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  // Caution stripes & corner rivets on chassis
  ctx.fillStyle = 'rgba(255, 209, 71, 0.22)';
  for (let sx = chX + 10; sx < chX + chW - 16; sx += 14) {
    ctx.fillRect(sx, chY + 3, 6, 3);
  }
  ctx.fillStyle = '#9aa8c4';
  for (const [rx, ry] of [[chX + 7, chY + 9], [chX + chW - 7, chY + 9], [chX + 7, chY + chH - 7], [chX + chW - 7, chY + chH - 7]]) {
    ctx.beginPath(); ctx.arc(rx, ry, 1.7, 0, Math.PI * 2); ctx.fill();
  }

  // Thick layered glowing conduits to all 3 active limbs
  for (const limb of limbs) {
    const lCol = limb.dead ? '#3f3f46' : (limb.limbColor || '#52ffea');
    if (!limb.dead) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = lCol;
      ctx.globalAlpha = 0.28;
      ctx.lineWidth = 8.5;
      ctx.beginPath(); ctx.moveTo(core.x, core.y); ctx.lineTo(limb.x, limb.y); ctx.stroke();
      ctx.restore();
    }
    ctx.strokeStyle = '#141622';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(core.x, core.y); ctx.lineTo(limb.x, limb.y); ctx.stroke();
    ctx.strokeStyle = lCol;
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(core.x, core.y); ctx.lineTo(limb.x, limb.y); ctx.stroke();
    if (!limb.dead) {
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 0.9;
      ctx.setLineDash([4, 6]);
      ctx.lineDashOffset = -state.time * 26;
      ctx.beginPath(); ctx.moveTo(core.x, core.y); ctx.lineTo(limb.x, limb.y); ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // Multi-ring Mechanical Plasma Core
  const coreColor = core.stunned ? '#64748b' : (col.coreOverdrive ? '#ff3859' : (core.phase === 1 ? '#ffd147' : core.phase === 2 ? '#d946ef' : '#ff3859'));
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  drawGlow(core.x, core.y, col.coreOverdrive ? 60 : 48, core.shieldActive ? 'rgba(82,255,234,0.4)' : (col.coreOverdrive ? 'rgba(255,56,89,0.44)' : 'rgba(255,165,60,0.32)'));
  ctx.restore();
  ctx.fillStyle = '#0c0d16';
  ctx.beginPath(); ctx.arc(core.x, core.y, core.radius + 3.5, 0, Math.PI * 2); ctx.fill();
  const cGrad = ctx.createRadialGradient(core.x - 5, core.y - 6, 3, core.x, core.y, core.radius);
  cGrad.addColorStop(0, core.hitFlash > 0 ? '#ffffff' : '#586380');
  cGrad.addColorStop(0.7, core.hitFlash > 0 ? '#fff0f0' : '#252136');
  cGrad.addColorStop(1, '#12101d');
  ctx.fillStyle = cGrad;
  ctx.beginPath(); ctx.arc(core.x, core.y, core.radius, 0, Math.PI * 2); ctx.fill();
  // Rotating armored turbine notches
  ctx.save();
  ctx.translate(core.x, core.y);
  ctx.rotate(state.time * (col.coreOverdrive ? 2.4 : 0.9));
  ctx.strokeStyle = coreColor;
  ctx.lineWidth = 2;
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI * 2 * k) / 6;
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * 14, Math.sin(a) * 14); ctx.lineTo(Math.cos(a) * (core.radius - 2), Math.sin(a) * (core.radius - 2)); ctx.stroke();
  }
  ctx.restore();
  // Inner pulsing reactor eye
  const eyeR = 10.5 + Math.sin(state.time * 7) * 1.6;
  ctx.fillStyle = coreColor;
  ctx.beginPath(); ctx.arc(core.x, core.y, eyeR, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(core.x - 2, core.y - 2, eyeR * 0.42, 0, Math.PI * 2); ctx.fill();
  if (core.shieldActive) {
    ctx.strokeStyle = '#52ffea'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.arc(core.x, core.y, core.radius + 9 + Math.sin(state.time * 10) * 1.5, 0, Math.PI * 2); ctx.stroke();
  }
  if (col.coreOverdrive) {
    ctx.font = '800 5.5px "Rubik", sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#ff595e';
    ctx.fillText('⚡ SOBRECARGA', core.x, core.y - core.radius - 6);
  }
  if (col.vulnTimer > 0) {
    ctx.font = '800 5.5px "Rubik", sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffd147';
    ctx.fillText(`+40% DAÑO ${col.vulnTimer.toFixed(1)}s`, core.x, core.y + core.radius + 10);
  }

  // Draw all 3 active limbs with beveled mechanical armor pods
  for (const limb of limbs) {
    const colHex = limb.limbColor || '#52ffea';
    if (limb.dead) {
      ctx.fillStyle = '#1b1b24';
      ctx.beginPath(); ctx.roundRect(limb.x - 11, limb.y - 9, 22, 18, 4); ctx.fill();
      ctx.strokeStyle = '#3f3f4e'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = '#ff9f1c';
      if (Math.floor(state.time * 14) % 3 === 0) ctx.fillRect(limb.x - 2, limb.y - 2, 4, 4);
      continue;
    }
    const r = limb.radius;
    const lx = limb.x - r - 2, ly = limb.y - r, lw2 = (r + 2) * 2, lh2 = r * 2;
    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
    ctx.beginPath(); ctx.roundRect(lx + 2, ly + 4, lw2, lh2, 5); ctx.fill();
    // Armor casing gradient
    const lg = ctx.createLinearGradient(lx, ly, lx, ly + lh2);
    lg.addColorStop(0, limb.hitFlash > 0 ? '#ffffff' : '#4a556f');
    lg.addColorStop(0.55, limb.hitFlash > 0 ? '#ffe6e6' : '#262d42');
    lg.addColorStop(1, '#121626');
    ctx.fillStyle = lg;
    ctx.beginPath(); ctx.roundRect(lx, ly, lw2, lh2, 5); ctx.fill();
    ctx.strokeStyle = col.empowerLv > 0 ? (col.coreOverdrive ? '#ff3859' : '#ffd147') : '#8898b8';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    // Corner rivets
    ctx.fillStyle = '#b4c2dc';
    ctx.fillRect(lx + 3, ly + 3, 2, 2);
    ctx.fillRect(lx + lw2 - 5, ly + 3, 2, 2);
    ctx.fillRect(lx + 3, ly + lh2 - 5, 2, 2);
    ctx.fillRect(lx + lw2 - 5, ly + lh2 - 5, 2, 2);
    // Glowing inner plasma lens
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    drawGlow(limb.x, limb.y, 16, colHex);
    ctx.restore();
    ctx.fillStyle = colHex;
    ctx.beginPath(); ctx.roundRect(limb.x - 8, limb.y - 6, 16, 12, 3); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.beginPath(); ctx.roundRect(limb.x - 5, limb.y - 4, 8, 3.5, 1.5); ctx.fill();
    // Sleek rounded limb HP bar
    const bw = 36;
    ctx.fillStyle = '#090a14';
    ctx.beginPath(); ctx.roundRect(limb.x - bw / 2, limb.y + r + 3, bw, 4, 2); ctx.fill();
    ctx.fillStyle = colHex;
    const fillW = Math.max(2, Math.round(bw * clamp(limb.hp / limb.maxHp, 0, 1)));
    ctx.beginPath(); ctx.roundRect(limb.x - bw / 2, limb.y + r + 3, fillW, 4, 2); ctx.fill();
    ctx.font = '800 5px "Rubik", sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#f8f6f0';
    ctx.fillText(limb.limbLabel + (col.empowerLv > 0 ? ` +${col.empowerLv}` : ''), limb.x, limb.y + r + 13);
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
if (endlessBtn) endlessBtn.addEventListener('click', () => {
  window.sound.init();
  gameoverScreen.classList.add('hidden');
  hudEl.classList.remove('hidden');
  resetGame(false, state.worldIdx, 1);
});

// Initial setup
document.querySelectorAll('.logs-btn').forEach((btn) => btn.addEventListener('click', () => diag.copy(btn)));
updatePersistentUI();
generateClutter(1);
state.player = createPlayer();
refreshGamepadFocus();
