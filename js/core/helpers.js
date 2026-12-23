// ---- HELPERS ----
const rand = (min, max) => Math.random() * (max - min) + min;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);

function createPlayer() {
  const t = save.talents;
  const wp = getWeapon();
  const maxHp = 100 + (t.vit || 0) * 10;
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
    overdrive: 0,
    overdriveTimer: 0,
    perfectDodgeUsed: false,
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
    state.roomWaveType = stageNum === 20 ? 'BATALLA FINAL' : 'DUELO DE JEFE';
    if (bossCfg.dual) {
      q.push(`${bossCfg.type}a`, `${bossCfg.type}b`);
    } else {
      q.push(bossCfg.type);
    }
    const escorts = 2 + Math.floor(stageNum / 10);
    for (let i = 0; i < escorts; i++) {
      q.push(w.enemies[i % 2]);
    }
    return q;
  }

  // Progressive enemy unlock + crisp, addictive room sizing (14-30 instead of 24-64)
  const unlockCount = stageNum <= 2 ? 2 : stageNum <= 6 ? 3 : stageNum <= 11 ? 4 : 5;
  const basePool = w.enemies.slice(0, unlockCount);
  const total = Math.round(13 + stageNum * 0.9 + state.endlessLoop * 8);

  // Rotate distinct room themes so consecutive stages never feel identical
  const modeRoll = (stageNum + wIdx) % 4;
  let pool = basePool;
  let count = total;
  if (modeRoll === 1 && basePool.length >= 2) {
    state.roomWaveType = 'ENJAMBRE ÁGIL';
    pool = [basePool[0], basePool[0], basePool[1]];
    count = Math.round(total * 1.15);
  } else if (modeRoll === 2 && basePool.length >= 4) {
    state.roomWaveType = 'ASEDIO BLINDADO';
    pool = [basePool[basePool.length - 1], basePool[Math.max(0, basePool.length - 2)], basePool[0]];
    count = Math.max(10, Math.round(total * 0.72));
  } else if (modeRoll === 3 && basePool.length >= 3) {
    state.roomWaveType = 'DUELO DE TIRADORES';
    pool = [basePool[1], basePool[2], basePool[0]];
    count = Math.max(12, Math.round(total * 0.85));
  } else {
    state.roomWaveType = 'OLEADA MIXTA';
  }
  for (let i = 0; i < count; i++) {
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
  state.barrels = [];
  state.roomEvent = '';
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
    // Spawn 2 destructible themed barrels / crystals in safe mid-arena spots
    const bCol = w.id === 1 || w.id === 4 ? '#7dff6b' : w.id === 2 || w.id === 5 ? '#ff6b35' : w.id === 3 || w.id === 7 ? '#52ffea' : '#ffd166';
    const bKind = w.id === 3 || w.id === 7 ? 'frost' : w.id === 6 || w.id === 8 ? 'solar' : 'blast';
    const bSpots = [[148, 136], [W - 148, 136]];
    for (const [bx, by] of bSpots) {
      if (!pointHitsWallOrObstacle(bx, by)) {
        state.barrels.push({ x: bx, y: by, radius: 7.5, hp: 18, maxHp: 18, color: bCol, kind: bKind, hitFlash: 0 });
      }
    }
    // Special room events (non-boss stages >= 2)
    let evTxt = '';
    if (stageNum >= 2 && (stageNum % 4 === 0 || Math.random() < 0.2)) {
      const gold = spawnEnemy(w.enemies[0], rand(WALL + 60, W - WALL - 60), WALL + 40);
      if (gold) {
        gold.isGold = true; gold.tint = '#ffd147'; gold.hp = Math.round(gold.maxHp * 1.45); gold.maxHp = gold.hp;
        gold.radius = Math.min(10, gold.radius + 1.5); gold.speed = Math.min(72, gold.speed * 1.08);
        evTxt = ' • ¡FIEBRE DORADA!';
      }
    } else if (stageNum >= 2 && (stageNum % 3 === 0 || Math.random() < 0.22)) {
      const elite = spawnEnemy(w.enemies[Math.min(w.enemies.length - 1, 2)], W / 2, WALL + 44);
      if (elite) {
        elite.isElite = true; elite.tint = '#ffd166'; elite.hp = Math.round(elite.maxHp * 1.9); elite.maxHp = elite.hp;
        elite.radius += 2.2;
        evTxt = ' • ¡ÉLITE CON CORONA!';
      }
    }
    state.roomEvent = evTxt;
    showBanner(`NIVEL ${totalStageNumber()} • MUNDO ${displayWorld}-${stageNum}`, `${roomTitle} — ${state.roomWaveType || 'OLEADA MIXTA'}${evTxt}`, 2.1);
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

  // Smooth world multiplier + gentle 3.2%/stage scaling within each 20-level world
  const stageHpFactor = 1 + (stg - 1) * 0.032;
  const hpScale = w.hpMult * stageHpFactor * endlessMult;
  const dmgScale = w.dmgMult * (1 + (stg - 1) * 0.008) * (1 + state.endlessLoop * 0.25);
  const spdBonus = Math.min(8, stg * 0.35) + state.worldIdx * 1.4;

  // ---- BOSSES (3 Sub-Bosses + 1 Final Boss per World, Worlds 1-8) ----
  if ((type.startsWith('w1_') || type.startsWith('w2_') || type.startsWith('w3_') || type.startsWith('w4_') ||
       type.startsWith('w5_') || type.startsWith('w6_') || type.startsWith('w7_') || type.startsWith('w8_')) &&
      (type.includes('sub') || type.includes('final'))) {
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
      hp: Math.round(18 * hpScale), maxHp: Math.round(18 * hpScale),
      speed: 0, damage: 0, score: 60, angle: 0, animTimer: 0, hitFlash: 0, hatchTimer: 4.0,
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
    w2_hound:    { radius: 6.0, hp: 20, speed: 74, damage: 12, score: 95, sprite: 'cinderhound' },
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
    // World 4: Pantano de la Peste (esporas tóxicas)
    w4_leech:    { radius: 6.0, hp: 23, speed: 78, damage: 12, score: 110, sprite: 'runner',      aiType: 'w1_worker',  tint: '#7dff6b' },
    w4_spitter:  { radius: 7.0, hp: 31, speed: 46, damage: 14, score: 135, sprite: 'spitter',     aiType: 'w1_spitter', tint: '#9eff7a' },
    w4_bomber:   { radius: 7.2, hp: 29, speed: 62, damage: 17, score: 145, sprite: 'bomber',      aiType: 'w1_bomber',  tint: '#c8ff3b' },
    w4_brood:    { radius: 9.0, hp: 58, speed: 35, damage: 15, score: 175, sprite: 'broodmother', aiType: 'w1_brood',   tint: '#6ce048' },
    w4_brute:    { radius: 9.5, hp: 68, speed: 37, damage: 18, score: 195, sprite: 'infernal',    aiType: 'w2_golem',   tint: '#7dff6b' },
    // World 5: Forja de Obsidiana (fundición y vapor)
    w5_welder:   { radius: 6.2, hp: 24, speed: 76, damage: 13, score: 125, sprite: 'cinderhound', aiType: 'w2_hound',    tint: '#ff9f1c' },
    w5_knight:   { radius: 8.6, hp: 52, speed: 43, damage: 16, score: 170, sprite: 'charger',     aiType: 'w2_knight',   tint: '#ff6b35' },
    w5_pyro:     { radius: 7.0, hp: 32, speed: 44, damage: 15, score: 165, sprite: 'pyromancer',  aiType: 'w2_pyro',     tint: '#ff9f1c' },
    w5_turret:   { radius: 7.6, hp: 38, speed: 38, damage: 17, score: 205, sprite: 'runesentinel',aiType: 'w3_sentinel', tint: '#ffb347' },
    w5_furnace:  { radius: 9.6, hp: 70, speed: 36, damage: 19, score: 225, sprite: 'infernal',    aiType: 'w2_golem',    tint: '#ff5938' },
    // World 6: Ciudadela del Eclipse (penumbra solar)
    w6_shade:    { radius: 6.8, hp: 27, speed: 62, damage: 15, score: 175, sprite: 'voidstalker', aiType: 'w3_stalker',  tint: '#ffd166' },
    w6_acolyte:  { radius: 7.0, hp: 29, speed: 46, damage: 14, score: 170, sprite: 'frostmage',   aiType: 'w3_acolyte',  tint: '#a855f7' },
    w6_lancer:   { radius: 8.4, hp: 50, speed: 45, damage: 17, score: 190, sprite: 'charger',     aiType: 'w2_knight',   tint: '#ffd166' },
    w6_oracle:   { radius: 7.0, hp: 31, speed: 43, damage: 14, score: 205, sprite: 'shadowpriest',aiType: 'w3_priest',   tint: '#ffd97d' },
    w6_warden:   { radius: 7.6, hp: 39, speed: 39, damage: 18, score: 225, sprite: 'runesentinel',aiType: 'w3_sentinel', tint: '#ffd166' },
    // World 7: Abismo Estelar (nebulosa astral)
    w7_spark:    { radius: 6.0, hp: 24, speed: 78, damage: 14, score: 155, sprite: 'cinderhound', aiType: 'w2_hound',    tint: '#52ffea' },
    w7_drifter:  { radius: 6.8, hp: 28, speed: 62, damage: 15, score: 195, sprite: 'voidstalker', aiType: 'w3_stalker',  tint: '#d946ef' },
    w7_prism:    { radius: 7.6, hp: 38, speed: 40, damage: 17, score: 215, sprite: 'runesentinel',aiType: 'w3_sentinel', tint: '#e879f9' },
    w7_pulsar:   { radius: 7.2, hp: 33, speed: 45, damage: 15, score: 205, sprite: 'frostmage',   aiType: 'w3_acolyte',  tint: '#d946ef' },
    w7_nebula:   { radius: 9.4, hp: 66, speed: 37, damage: 19, score: 240, sprite: 'frostabom',   aiType: 'w3_abom',     tint: '#d946ef' },
    // World 8: Cumbre del Destino (cima celestial)
    w8_squire:   { radius: 6.6, hp: 28, speed: 76, damage: 15, score: 185, sprite: 'bonescarab',  aiType: 'w2_hound',    tint: '#ffe17d' },
    w8_zealot:   { radius: 8.6, hp: 54, speed: 45, damage: 18, score: 220, sprite: 'charger',     aiType: 'w2_knight',   tint: '#ffe17d' },
    w8_herald:   { radius: 7.2, hp: 34, speed: 44, damage: 16, score: 230, sprite: 'shadowpriest',aiType: 'w3_priest',   tint: '#ffe17d' },
    w8_seraph:   { radius: 7.6, hp: 40, speed: 41, damage: 18, score: 250, sprite: 'runesentinel',aiType: 'w3_sentinel', tint: '#ff4d5a' },
    w8_titan:    { radius: 9.8, hp: 72, speed: 38, damage: 20, score: 280, sprite: 'frostabom',   aiType: 'w3_abom',     tint: '#ffe17d' },
  };
  const cfg = cfgs[type] || cfgs.w1_worker;
  const enemy = {
    id: nextEnemyId++,
    type,
    aiType: cfg.aiType || type,
    tint: cfg.tint || null,
    spriteKey: cfg.sprite,
    x, y, vx: 0, vy: 0,
    radius: cfg.radius,
    hp: Math.round(cfg.hp * hpScale),
    maxHp: Math.round(cfg.hp * hpScale),
    speed: Math.min(78, cfg.speed + spdBonus * 0.65),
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
  if (typeof userSettings !== 'undefined' && userSettings.shake === false) return;
  state.shake = Math.min(12, Math.max(state.shake, amt));
}
function spawnParticles(x, y, count, color, spdMin, spdMax, sizeMin, sizeMax, life = 0.35) {
  for (let i = 0; i < count; i++) {
    const a = rand(0, Math.PI * 2);
    const spd = rand(spdMin, spdMax);
    state.particles.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, size: Math.max(1, Math.round(rand(sizeMin, sizeMax))), color, life: rand(life * 0.55, life * 1.15), maxLife: life * 1.15 });
  }
}
function spawnDecal(x, y, r, color) {
  state.decals.push({ x: Math.round(x), y: Math.round(y), r: Math.round(r), color });
  if (state.decals.length > 65) state.decals.shift();
}
function spawnFloatingText(x, y, text, color = '#fff', big = false, life = null) {
  if (typeof userSettings !== 'undefined') {
    if (userSettings.dmgText === 'off') return;
    if (userSettings.dmgText === 'crits' && !big) return;
  }
  const isCallout = big && typeof text === 'string' && text.length > 8;
  const dur = life !== null ? life : (isCallout ? 1.55 : 0.62);
  state.floatingTexts.push({ x: Math.round(x + rand(-4, 4)), y: Math.round(y - 6), vy: isCallout ? -13 : -20, text, color, big, life: dur, maxLife: dur });
}
function spawnShockwave(x, y, maxR, color = '#72efdd') {
  state.shockwaves.push({ x, y, radius: 5, maxRadius: maxR, color, life: 0.28, maxLife: 0.28 });
}

function resolveObstacles(ent) {
  ent.x = clamp(ent.x, WALL + ent.radius, W - WALL - ent.radius);
  ent.y = clamp(ent.y, WALL + ent.radius, H - WALL - ent.radius);
  const inset = 2; // Slightly forgiving hitbox so corners never snag entities
  for (const ob of currentWorld().obstacles) {
    const ox = ob.x + inset;
    const oy = ob.y + inset;
    const ow = Math.max(4, ob.w - inset * 2);
    const oh = Math.max(4, ob.h - inset * 2);
    const cx = clamp(ent.x, ox, ox + ow);
    const cy = clamp(ent.y, oy, oy + oh);
    const dx = ent.x - cx, dy = ent.y - cy;
    const dSq = dx * dx + dy * dy;
    if (dSq === 0) {
      const leftDist = ent.x - ox;
      const rightDist = (ox + ow) - ent.x;
      const topDist = ent.y - oy;
      const bottomDist = (oy + oh) - ent.y;
      const m = Math.min(leftDist, rightDist, topDist, bottomDist);
      if (m === leftDist) ent.x = ox - ent.radius;
      else if (m === rightDist) ent.x = ox + ow + ent.radius;
      else if (m === topDist) ent.y = oy - ent.radius;
      else ent.y = oy + oh + ent.radius;
    } else if (dSq < ent.radius * ent.radius) {
      const d = Math.sqrt(dSq);
      const ov = ent.radius - d;
      ent.x += (dx / d) * ov;
      ent.y += (dy / d) * ov;
    }
  }
  ent.x = clamp(ent.x, WALL + ent.radius, W - WALL - ent.radius);
  ent.y = clamp(ent.y, WALL + ent.radius, H - WALL - ent.radius);
}

function pointHitsWallOrObstacle(x, y) {
  if (x < WALL || x > W - WALL || y < WALL || y > H - WALL) return true;
  for (const ob of currentWorld().obstacles) {
    if (x >= ob.x && x <= ob.x + ob.w && y >= ob.y && y <= ob.y + ob.h) return true;
  }
  return false;
}

