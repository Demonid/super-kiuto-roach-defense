// ---- WEAPON FIRING & PROCS (STRICTLY ADDITIVE) ----
function getPrimaryBulletDamage(p) {
  const wp = getWeapon(p.weaponId);
  const mult = 1 + (save.talents.str || 0) * 0.08 + p.bonusDmgPct;
  return wp.dmg * mult;
}

function shootWeapon(p = state.player) {
  if (!p) return;
  const wp = getWeapon(p.weaponId);
  const baseDmg = getPrimaryBulletDamage(p);
  const bSpd = wp.bulletSpeed * p.bulletSpeedMult;
  const bRad = wp.bulletSize + p.bulletSizeBonus;
  const mx = p.x + Math.cos(p.angle) * 10;
  const my = p.y + Math.sin(p.angle) * 10;

  p.shotCounter += 1;
  let triggerExplosiveFoam = false;
  if (p.explosiveLv > 0) {
    const everyN = p.explosiveLv === 1 ? 5 : p.explosiveLv === 2 ? 4 : 3;
    if (p.shotCounter % everyN === 0) triggerExplosiveFoam = true;
  }

  // Primary weapon pellets (+1 permanent bullet from Cañón Doble + in-run Cañón Adicional!)
  // Escalado decreciente justo en armas de 1 bala para evitar x4 DPS sin penalización
  const extraPellets = ((save.talents.multishot || 0) > 0 ? 1 : 0) + (p.extraFrontShots || 0);
  const totalPellets = wp.pellets + extraPellets;
  const isSingleShotWeapon = wp.pellets === 1;
  const msDmgScale = (isSingleShotWeapon && extraPellets > 0)
    ? (extraPellets === 1 ? 0.85 : extraPellets === 2 ? 0.72 : 0.62)
    : 1.0;
  const msProcScale = (isSingleShotWeapon && extraPellets > 0) ? 0.75 : 1.0;
  const effSpread = (isSingleShotWeapon && extraPellets > 0) ? Math.max(wp.spread, 0.068) : wp.spread;
  const startA = p.angle - ((totalPellets - 1) * effSpread) / 2;
  for (let i = 0; i < totalPellets; i++) {
    const a = startA + i * effSpread + rand(-0.015, 0.015);
    state.bullets.push({
      x: mx, y: my,
      vx: Math.cos(a) * bSpd, vy: Math.sin(a) * bSpd,
      radius: bRad,
      damage: baseDmg * msDmgScale,
      knockback: wp.knockback * p.knockbackMult,
      pierceLeft: p.pierce + (p.overdriveTimer > 0 ? 1 : 0),
      bounceLeft: p.ricochet,
      procCoeff: wp.procCoeff * msProcScale,
      splashR: wp.splashR,
      foamExplode: triggerExplosiveFoam && i === Math.floor(totalPellets / 2),
      color: p.overdriveTimer > 0 ? '#ffe17d' : (p.plasmaConv ? '#52ffea' : wp.color),
      hitIds: new Set(),
      life: wp.life + (p.ricochet > 0 ? 0.35 : 0),
    });
  }

  // Parallel Diffuser side shots (45% damage, 0.5x procCoeff)
  if (p.sideShots > 0) {
    for (let s = 1; s <= p.sideShots; s++) {
      const sign = s % 2 === 1 ? 1 : -1;
      const off = sign * (0.20 + Math.floor((s - 1) / 2) * 0.14);
      const a = p.angle + off;
      state.bullets.push({
        x: mx, y: my,
        vx: Math.cos(a) * bSpd, vy: Math.sin(a) * bSpd,
        radius: Math.max(1.8, bRad * 0.8),
        damage: baseDmg * 0.45,
        knockback: wp.knockback * 0.5,
        pierceLeft: 0,
        bounceLeft: p.ricochet,
        procCoeff: wp.procCoeff * 0.5,
        splashR: 0,
        foamExplode: false,
        color: '#ffd147',
        hitIds: new Set(),
        life: wp.life,
      });
    }
  }

  // Storm Core Boss Relic (every 6 weapon fires, CD 1.0s)
  if (p.stormCore && p.stormCd <= 0 && p.shotCounter % 6 === 0) {
    let best = null, bestHp = -1;
    for (const e of state.enemies) {
      if (e.dead || (e.isBoss && e.stunned) || dist(p.x, p.y, e.x, e.y) > 220) continue;
      if (e.hp > bestHp) { bestHp = e.hp; best = e; }
    }
    if (best) {
      p.stormCd = 1.0;
      state.lightningArcs.push({ x1: p.x, y1: p.y, x2: best.x, y2: best.y, life: 0.18 });
      damageEnemy(best, Math.round(baseDmg * 1.4), true, 0, 0, 0);
    }
  }

  p.recoil = 2.5;
  p.muzzleFlash = 0.05;
  window.sound.playShoot();
  addShake(0.9);
  spawnParticles(mx, my, 3, wp.color, 35, 95, 1, 2, 0.12);
}

function triggerDash(inputDx = null, inputDy = null) {
  const p = state.player;
  if (!p || p.dashTimer > 0 || p.dashActiveTimer > 0) return;
  let dx = 0, dy = 0;
  if (inputDx !== null && inputDy !== null) { dx = inputDx; dy = inputDy; }
  else {
    if (keys['w'] || keys['arrowup']) dy -= 1;
    if (keys['s'] || keys['arrowdown']) dy += 1;
    if (keys['a'] || keys['arrowleft']) dx -= 1;
    if (keys['d'] || keys['arrowright']) dx += 1;
    if (gpState.moveX !== 0 || gpState.moveY !== 0) { dx = gpState.moveX; dy = gpState.moveY; }
    else if (touchState.moveX !== 0 || touchState.moveY !== 0) { dx = touchState.moveX; dy = touchState.moveY; }
  }
  if (dx === 0 && dy === 0) { dx = Math.cos(p.angle); dy = Math.sin(p.angle); }
  else { const l = Math.hypot(dx, dy); dx /= l; dy /= l; }

  p.dashDirX = dx; p.dashDirY = dy;
  p.dashActiveTimer = p.dashDuration;
  p.dashTimer = p.dashCooldown;
  p.perfectDodgeUsed = false;
  p.invulnTimer = Math.max(p.invulnTimer, p.dashDuration + 0.06);
  if (p.dashMineLv > 0) p.dashSpeedBoost = 1.1;

  window.sound.playDash();
  addShake(2.0);
  spawnParticles(p.x, p.y, 10, '#72efdd', 28, 80, 1, 3, 0.25);

  if (p.dashMineLv > 0 && p.dashMineCd <= 0) {
    p.dashMineCd = 2.5;
    state.mines.push({
      x: p.x, y: p.y, timer: 0.45, radius: 34,
      damage: 24 + p.dashMineLv * 14,
    });
  }
}

function triggerOverdrive() {
  const p = state.player;
  if (!p || state.mode !== 'playing' || (p.overdrive || 0) < 100 || p.overdriveTimer > 0) return;
  p.overdrive = 0;
  p.overdriveTimer = 4.5;
  state.screenFlash = 0.22;
  state.hitStop = 0.05;
  addShake(7);
  window.sound.playPhaseBreak();
  spawnShockwave(p.x, p.y, 165, '#ffe17d');
  spawnParticles(p.x, p.y, 26, '#ffe17d', 35, 130, 2, 4, 0.45);
  spawnFloatingText(p.x, p.y - 16, '¡SOBRECARGA!', '#ffe17d', true, 1.3);
  // Clutch defensive clear: erase enemy bullets within 165px!
  state.enemyBullets = state.enemyBullets.filter((eb) => dist(p.x, p.y, eb.x, eb.y) > 165);
}
if (typeof overdriveCol !== 'undefined' && overdriveCol) {
  overdriveCol.addEventListener('click', () => triggerOverdrive());
}

function spawnHazard(x, y, radius = 16, life = 5.5, armDelay = 0.75) {
  state.hazards.push({
    x: clamp(x, WALL + radius, W - WALL - radius),
    y: clamp(y, WALL + radius, H - WALL - radius),
    radius, life, maxLife: life, armDelay,
  });
}

function spawnMortar(tx, ty, color = '#c8ff3b', delay = 1.0, burstShots = 8, dropHazardRadius = 0) {
  state.mortars.push({
    x: clamp(tx, WALL + 14, W - WALL - 14),
    y: clamp(ty, WALL + 14, H - WALL - 14),
    radius: 18, timer: delay, maxTimer: delay, color, burstShots, dropHazardRadius,
  });
}

function spawnHealthPickup(x, y, healAmount = 10) {
  state.pickups.push({
    x: clamp(x, WALL + 12, W - WALL - 12),
    y: clamp(y, WALL + 12, H - WALL - 12),
    heal: healAmount, life: 13, maxLife: 13, bobPhase: rand(0, Math.PI * 2),
  });
}

function healPlayer(amount, silent = false, skipMedMult = false) {
  const p = state.player;
  if (!p || p.hp >= p.maxHp) return;
  const medMult = skipMedMult ? 1 : (1 + (save.talents.med || 0) * 0.08);
  const actual = Math.min(Math.round(amount * medMult), p.maxHp - p.hp);
  if (actual <= 0) return;
  p.hp += actual;
  if (!silent) window.sound.playHeal();
  spawnFloatingText(p.x, p.y - 12, `+${actual} HP`, '#4ade80', true);
  spawnParticles(p.x, p.y, 8, '#4ade80', 18, 60, 1, 2, 0.3);
}

function awardBossCoins(stg) {
  const w = currentWorld();
  const baseCoins = w.coinRewards[stg] || 0;
  if (baseCoins <= 0) return;
  const key = `${w.id}_${stg}`;
  const firstTime = !save.clearedBosses[key];
  const baseGained = firstTime ? baseCoins : Math.ceil(baseCoins * 0.6);
  const greedMult = 1 + (save.talents.greed || 0) * 0.06;
  const gained = Math.round(baseGained * greedMult);
  save.clearedBosses[key] = true;
  save.coins += gained;
  state.runCoins += gained;
  persistSave();
  if (typeof checkAchievements === 'function') checkAchievements(true);
  spawnFloatingText(state.player.x, state.player.y - 20, `+${gained} 🪙`, '#ffd147', true);
}

function getPhaseUnlockText(boss) {
  if (boss.type === 'w1_final') {
    if (boss.phase === 2) return 'FASE 2: ¡EMBOSCADA SUBTERRÁNEA!';
    if (boss.phase === 3) return 'FASE 3: ¡CLONES DE LA COLMENA!';
    return 'FASE FINAL: ¡CORAZA BIOLÓGICA — USA LA RUNA!';
  }
  if (boss.type === 'w2_final') {
    if (boss.phase === 2) return 'FASE 2: ¡COMBO DE ESPADÓN!';
    if (boss.phase === 3) return 'FASE 3: ¡PILARES DE CENIZA!';
    if (boss.phase === 4) return 'FASE 4: ¡ESCUDO ÍGNEO — LLEVA LA MARCA!';
    return 'FASE FINAL: ¡ALMA DE BRASAS!';
  }
  if (boss.type === 'w3_final') {
    if (boss.phase === 2) return 'FASE 2: ¡PROFANAR Y ORBE DE ESCARCHA!';
    if (boss.phase === 3) return 'FASE 3: ¡MURO DE ESCARCHA!';
    if (boss.phase === 4) return 'FASE 4: ¡SELLO DE LA PLAGA (SOAK)!';
    return 'FASE FINAL: ¡BARRERA DE CORONA DE HIELO!';
  }
  if (boss.type === 'w4_final') {
    if (boss.phase === 2) return 'FASE 2: ¡CORAZA DE ESPORAS — USA LA RUNA!';
    if (boss.phase === 3) return 'FASE 3: ¡LLUVIA TÓXICA!';
    return 'FASE FINAL: ¡TORMENTA DE LA CIÉNAGA!';
  }
  if (boss.type === 'w5_final') {
    if (boss.phase === 2) return 'FASE 2: ¡VAPOR A PRESIÓN!';
    if (boss.phase === 3) return 'FASE 3: ¡BLINDAJE DEL CRISOL — USA LA RUNA!';
    if (boss.phase === 4) return 'FASE 4: ¡ONDA DE FUNDICIÓN!';
    return 'FASE FINAL: ¡SOBRECARGA DE OBSIDIANA!';
  }
  if (boss.type === 'w6_final') {
    if (boss.phase === 2) return 'FASE 2: ¡HAZ DE PENUMBRA!';
    if (boss.phase === 3) return 'FASE 3: ¡VELO DEL ECLIPSE — USA LA RUNA!';
    if (boss.phase === 4) return 'FASE 4: ¡ECLIPSE TOTAL!';
    return 'FASE FINAL: ¡JUICIO SOLAR!';
  }
  if (boss.type === 'w7_final') {
    if (boss.phase === 2) return 'FASE 2: ¡ÓRBITAS GEMELAS!';
    if (boss.phase === 3) return 'FASE 3: ¡BARRERA ASTRAL — USA LA RUNA!';
    if (boss.phase === 4) return 'FASE 4: ¡TORMENTA DE NEBULOSA!';
    return 'FASE FINAL: ¡COLAPSO SINGULAR!';
  }
  if (boss.type === 'w8_final') {
    if (boss.phase === 2) return 'FASE 2: ¡RAYO CELESTIAL!';
    if (boss.phase === 3) return 'FASE 3: ¡ÉGIDA DEL DESTINO — USA LA RUNA!';
    if (boss.phase === 4) return 'FASE 4: ¡CORO DEL ALBA!';
    return 'FASE FINAL: ¡PRUEBA DEFINITIVA!';
  }
  return `¡FASE ${boss.phase} ACTIVADA!`;
}

function damageEnemy(e, baseDmg, allowCrit = true, kx = 0, ky = 0, bulletAngle = null) {
  if (e.dead) return;
  if (e.isBoss && (e.phaseShiftTimer > 0 || (e.stunned && e.type !== 'colossus_core'))) return;

  const p = state.player;
  let raw = cheat.dmg5 ? baseDmg * 5 : baseDmg;
  const isCrit = allowCrit && Math.random() < p.critChance;
  let dmg = Math.round(isCrit ? raw * p.critMult : raw);

  // Cryo Spray bonus (+5% per level vs chilled)
  if (p.frostLv > 0 && e.chillTimer > 0) {
    dmg = Math.round(dmg * (1 + p.frostLv * 0.05));
  }

  // Cazador de Jefes permanent talent (+4% dmg vs bosses/sub-bosses per level)
  if (e.isBoss && (save.talents.bossdmg || 0) > 0) {
    dmg = Math.round(dmg * (1 + save.talents.bossdmg * 0.04));
  }

  // Verdugo in-run upgrade (+18% dmg/nv vs enemies below 40% HP)
  if (p.execLv > 0 && e.maxHp > 0 && (e.hp / e.maxHp) < 0.40) {
    dmg = Math.round(dmg * (1 + p.execLv * 0.18));
  }

  // Armored Knight frontal shield (-35% damage from front arc, includes W5/W6/W8 variants)
  const eAi = e.aiType || e.type;
  if (eAi === 'w2_knight' && bulletAngle !== null) {
    const diffA = Math.abs(Math.atan2(Math.sin(bulletAngle - (e.angle + Math.PI)), Math.cos(bulletAngle - (e.angle + Math.PI))));
    if (diffA < 0.85) {
      dmg = Math.max(2, Math.round(dmg * 0.65));
    }
  }

  // Boss Raid Shield (100% IMMUNE until broken via the Raid Zone!)
  if (e.isBoss && e.shieldActive) {
    if (Math.random() < 0.35) spawnFloatingText(e.x, e.y - e.radius - 4, 'INMUNE', '#52ffea', false, 0.45);
    return;
  }
  if (e.type === 'colossus_core' && state.colossus) {
    const aliveLimbs = (state.colossus.limbs || []).filter((l) => !l.dead).length;
    if (aliveLimbs === 0) dmg = Math.round(dmg * 1.25);
    if (state.colossus.vulnTimer > 0) dmg = Math.round(dmg * 1.40);
  }
  if (e.type === 'w1_sub2' && e.aiState === 'spinRoll') {
    dmg = Math.max(2, Math.round(dmg * 0.55));
  }

  // Boss adaptive armor so fights stay tactical & multi-minute
  if (e.isBoss) {
    const cap = e.maxDps * 1.15;
    if (e.dpsBucket > cap) {
      const excess = e.dpsBucket / cap;
      dmg = Math.max(2, Math.round(dmg / Math.pow(excess, 1.35)));
    }
    e.dpsBucket += dmg;
  }

  e.hp -= dmg;
  e.hitFlash = 0.08;
  if (!e.isBoss && e.type !== 'egg' && e.type !== 'ember_corpse') {
    e.vx += kx;
    e.vy += ky;
  }

  window.sound.playHit(isCrit);
  spawnFloatingText(e.x, e.y - e.radius, isCrit ? `${dmg}!` : `${dmg}`, isCrit ? '#ffd147' : '#ffffff', isCrit);
  spawnParticles(e.x, e.y, isCrit ? 5 : 2, '#a6e637', 20, 65, 1, 2, 0.22);

  // Robo de vida real proporcional al daño infligido (% del daño con acumulador y tope/s)
  const lsPct = (save.talents.med || 0) * 0.004 + (p.bioSiphon || 0) * 0.010;
  const lsSecCap = Math.max(5, Math.round(p.maxHp * 0.055));
  if (lsPct > 0 && p.hp < p.maxHp && dmg > 0 && (p.lsUsedThisSec || 0) < lsSecCap) {
    p.lifestealPool = (p.lifestealPool || 0) + dmg * lsPct;
    if (p.lifestealPool >= 1) {
      const gain = Math.min(Math.floor(p.lifestealPool), lsSecCap - (p.lsUsedThisSec || 0));
      p.lifestealPool -= gain;
      if (gain > 0) {
        p.lsUsedThisSec = (p.lsUsedThisSec || 0) + gain;
        healPlayer(gain, true, true);
      }
    }
  }

  if (e.hp > 0) return;

  // Colossus Boss Test: special phase break -> rotate fresh limbs + 2-step Égida Rúnica shield!
  if (e.type === 'colossus_core' && e.barsLeft > 1 && state.colossus) {
    e.barsLeft -= 1;
    e.hp = e.hpPerBar;
    e.maxHp = e.hpPerBar;
    e.dpsBucket = 0;
    e.phase += 1;
    state.enemyBullets = [];
    state.lasers = [];
    state.mortars = [];
    window.sound.playPhaseBreak();
    addShake(9);
    state.hitStop = 0.06;
    spawnShockwave(e.x, e.y, 105, '#52ffea');
    spawnHealthPickup(clamp(e.x - 42, WALL + 20, W - WALL - 20), WALL + 86, 14);
    spawnHealthPickup(clamp(e.x + 42, WALL + 20, W - WALL - 20), WALL + 86, 14);
    rotateColossusLimbs(true);
    activateColossusShield();
    updateBossHUD(e);
    return;
  }

  // Boss Phase Transition
  if (e.isBoss && e.barsLeft > 1) {
    e.barsLeft -= 1;
    e.hp = e.hpPerBar;
    e.maxHp = e.hpPerBar;
    e.dpsBucket = 0;
    e.phase += 1;
    e.shieldActive = false;
    state.raidZone = null;
    p.markedTimer = 0;
    e.stunned = true;
    e.stunTimer = 9.0;
    e.aiState = 'chase';
    e.aiTimer = 0.9;
    state.enemyBullets = [];
    state.lasers = [];
    state.bossClones = [];
    window.sound.playPhaseBreak();
    addShake(9);
    state.hitStop = 0.07;
    spawnShockwave(e.x, e.y, 92, '#ffd147');
    spawnParticles(e.x, e.y, 26, '#ff6b35', 30, 120, 2, 4, 0.45);
    showBanner('¡JEFE ATURDIDO!', getPhaseUnlockText(e), 2.5);

    // Garantiza 2 corazones de recuperación en cada cambio de fase del jefe
    spawnHealthPickup(clamp(e.x - 24, WALL + 20, W - WALL - 20), clamp(e.y + 18, WALL + 20, H - WALL - 20), 12);
    spawnHealthPickup(clamp(e.x + 24, WALL + 20, W - WALL - 20), clamp(e.y + 18, WALL + 20, H - WALL - 20), 12);

    // Más adds en intermisión con mayor probabilidad de soltar corazones (ventana real de curación)
    const addType = currentWorld().enemies[0];
    const addCount = 5 + state.worldIdx * 2;
    for (let k = 0; k < addCount; k++) {
      const a = (Math.PI * 2 * k) / addCount;
      const add = spawnEnemy(addType, clamp(e.x + Math.cos(a) * 34, WALL + 16, W - WALL - 16), clamp(e.y + Math.sin(a) * 34, WALL + 16, H - WALL - 16));
      if (add) add.fromPhaseBreak = true;
    }
    updateBossHUD(e);
    return;
  }

  // World 2 Skeleton first-death revive mechanic
  if (e.type === 'w2_skeleton' && !e.revivedOnce) {
    e.dead = true;
    spawnParticles(e.x, e.y, 8, '#ff9f1c', 20, 65, 1, 2, 0.28);
    spawnEnemy('ember_corpse', e.x, e.y);
    return;
  }

  e.dead = true;
  state.kills += 1;
  if (p.overdriveTimer <= 0) {
    const odGain = (e.isGold || e.isElite) ? 18 : e.isBoss ? 35 : 7;
    p.overdrive = Math.min(100, (p.overdrive || 0) + odGain);
  }
  if (e.isGold) {
    const goldGain = Math.round(rand(5, 12));
    save.coins += goldGain; state.runCoins += goldGain; persistSave();
    spawnShockwave(e.x, e.y, 44, '#ffd147');
    spawnFloatingText(e.x, e.y - 14, `+${goldGain} 🪙`, '#ffd147', true, 1.2);
  }
  if (e.isElite) {
    const eliteCoins = 3;
    save.coins += eliteCoins; state.runCoins += eliteCoins; persistSave();
    spawnHealthPickup(e.x, e.y, 18);
    spawnShockwave(e.x, e.y, 48, '#ffd166');
    spawnFloatingText(e.x, e.y - 14, `¡ÉLITE +${eliteCoins} 🪙!`, '#ffd166', true, 1.2);
  }
  if (save.stats) {
    if (!save.stats.killsByType) save.stats.killsByType = {};
    save.stats.killsByType[e.type] = (save.stats.killsByType[e.type] || 0) + 1;
  }
  if (e.isBoss) state.hitStop = 0.045;
  state.combo += 1;
  state.comboTimer = 2.6;
  const mult = Math.min(5, 1 + Math.floor(state.combo / 5));
  state.score += e.score * mult;
  window.sound.playSquish(e.isBoss || e.type.includes('beetle') || e.type.includes('golem') || e.type.includes('abom'));

  // Unstable Charge Boss Relic (AOE explosion on enemy kill)
  if (p.unstableCharge && !e.isBoss && e.type !== 'egg' && e.type !== 'ember_corpse') {
    const blastDmg = Math.min(65, Math.round(e.maxHp * 0.28));
    spawnShockwave(e.x, e.y, 26, '#b54cff');
    for (const o of state.enemies) {
      if (o !== e && !o.dead && dist(e.x, e.y, o.x, o.y) < 26 + o.radius) {
        damageEnemy(o, blastDmg, false, 0, 0);
      }
    }
  }

  // Abomination / Nebula / Titan split into 2 fast mites on death
  if (eAi === 'w3_abom') {
    spawnEnemy('w3_mite', clamp(e.x - 8, WALL + 12, W - WALL - 12), e.y);
    spawnEnemy('w3_mite', clamp(e.x + 8, WALL + 12, W - WALL - 12), e.y);
  }
  if (eAi === 'w1_bomber' && e.aiState !== 'fuse') {
    for (let k = 0; k < 4; k++) {
      const a = (Math.PI * 2 * k) / 4;
      state.enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 95, vy: Math.sin(a) * 95, radius: 2.8, damage: e.damage, life: 1.3, color: e.tint || '#ff9f1c' });
    }
  }
  if (eAi === 'w2_golem') {
    spawnHazard(e.x, e.y, 16, 4.0, 0.7);
  }

  if (e.type === 'colossus_limb' && state.colossus) {
    window.sound.playExplosion();
    addShake(9);
    spawnShockwave(e.x, e.y, 72, e.limbColor || '#ff9f1c');
    spawnParticles(e.x, e.y, 28, e.limbColor || '#ff6b35', 25, 115, 2, 4, 0.55);
    state.colossus.destroyedInPhase = (state.colossus.destroyedInPhase || 0) + 1;
    state.colossus.empowerLv = Math.min(3, (state.colossus.empowerLv || 0) + 1);
    const aliveLeft = state.colossus.limbs.filter((l) => !l.dead).length;
    if (aliveLeft === 1) {
      state.colossus.coreOverdrive = true;
      spawnFloatingText(e.x, e.y - 10, `¡${e.name} ROTO! ¡SOBRECARGA!`, '#ff595e', true);
      showBanner('¡SOBRECARGA DEL COLOSO!', 'El NÚCLEO y la extremidad restante ahora atacan POTENCIADOS.', 4.0);
    } else {
      spawnFloatingText(e.x, e.y - 10, `¡${e.name} DESTRUIDO!`, '#ffd147', true);
      showBanner('¡EXTREMIDAD DESTRUIDA!', `Las otras extremidades se POTENCIAN (+${state.colossus.empowerLv}).`, 3.6);
    }
    spawnHealthPickup(e.x, e.y + 20, 16);
    return;
  }
  if (e.type === 'raid_carrier' && state.colossus && state.colossus.core && state.colossus.core.shieldActive) {
    window.sound.playUpgrade();
    spawnShockwave(e.x, e.y, 38, '#ffd147');
    if (!state.colossus.chargeOrb && !state.colossus.hasCharge) {
      state.colossus.chargeOrb = { x: e.x, y: e.y, life: 14.0 };
      spawnFloatingText(e.x, e.y - 10, '¡CARGA DE SOBRECARGA!', '#ffd147', true);
    }
    return;
  }
  if (e.isBoss) {
    // Twin Boss special: if one twin dies, enrage remaining twin instead of clearing room!
    const otherBossAlive = state.enemies.some((o) => o !== e && o.isBoss && !o.dead);
    if (otherBossAlive) {
      addShake(8);
      spawnShockwave(e.x, e.y, 80, '#ffd147');
      spawnFloatingText(e.x, e.y - 12, '¡GEMELO CAÍDO!', '#ffd147', true);
      for (const o of state.enemies) {
        if (o !== e && o.isBoss && !o.dead) { o.speed *= 1.25; o.stunned = false; }
      }
      return;
    }

    addShake(12);
    state.hitStop = 0.14;
    state.screenFlash = e.isFinalBoss ? 0.28 : 0.18;
    bossBarContainer.classList.add('hidden');
    state.enemyBullets = [];
    state.lasers = [];
    state.bossClones = [];
    state.raidZone = null;
    p.markedTimer = 0;
    state.spawnQueue = [];
    spawnShockwave(e.x, e.y, 110, '#ffd147');
    spawnDecal(e.x, e.y, 24, 'rgba(110, 175, 42, 0.55)');
    spawnParticles(e.x, e.y, 45, '#a6e637', 30, 150, 2, 4, 0.7);
    spawnFloatingText(e.x, e.y - 12, '¡JEFE DERROTADO!', '#ffd147', true);
    if (e.type === 'colossus_core') {
      for (const other of state.enemies) {
        if (!other.isBoss) other.dead = true;
      }
      triggerEndScreen(true);
      return;
    }
    awardBossCoins(state.stageInWorld);
    showBanner('¡JEFE DERROTADO!', e.isFinalBoss ? '¡REGIÓN COMPLETADA!' : '¡RELIQUIA DE SUB-JEFE DESBLOQUEADA!', 2.2);
    for (const other of state.enemies) {
      if (!other.isBoss) other.dead = true;
    }
  } else {
    addShake(1.5);
    spawnDecal(e.x, e.y, e.radius + 1, 'rgba(95, 145, 40, 0.35)');
    spawnParticles(e.x, e.y, 8, '#a6e637', 20, 75, 1, 2.5, 0.3);

    // Probabilidad de corazones al matar enemigos (aumenta en adds de fase + talento Fortuna)
    const isHeavy = eAi === 'w1_beetle' || eAi === 'w2_golem' || eAi === 'w3_abom';
    const baseDrop = e.fromPhaseBreak ? 0.36 : (isHeavy ? 0.24 : 0.13);
    const luckMult = 1 + (save.talents.luck || 0) * 0.12;
    if (Math.random() < Math.min(0.85, baseDrop * luckMult)) {
      spawnHealthPickup(e.x, e.y, 12);
    }
  }
}

function formatDurationHMS(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) return `${h}h ${String(m).padStart(2, '0')}m`;
  return `${m}m ${String(r).padStart(2, '0')}s`;
}

function buildDeathLogReport() {
  const w = currentWorld();
  const displayWorld = state.endlessLoop * PLAYABLE_WORLDS.length + state.worldIdx + 1;
  const st = save.stats || {};
  const entries = Object.entries(state.damageBySource || {}).sort((a, b) => b[1] - a[1]);
  const lines = [
    '=== SUPER KIUTO — LOG DE MUERTE ===',
    `Versión: ${document.getElementById('version-badge')?.textContent || 'v5.9'}`,
    `Jugador ID: ${st.playerId || 'LOCAL'}`,
    `Nivel: ${displayWorld}-${state.stageInWorld} (${w.name}) | Arma: ${save.selectedWeapon}`,
    `Duración partida: ${formatDurationHMS(state.runTimeSec)} | Tiempo total: ${formatDurationHMS(st.totalPlaySec)}`,
    `Monedas: ${save.coins} (Máx: ${st.maxCoins || save.coins}) | Puntos: ${state.score} (Récord: ${st.bestScore || state.score})`,
    `Golpe letal: ${state.lastHitSource || 'Desconocido'}`,
    '--- Daño total por fuente ---',
    ...(entries.length ? entries.map(([src, amt]) => `  ${src}: ${amt} HP`) : ['  (sin daño registrado)']),
    '--- Últimos golpes recibidos ---',
    ...((state.damageLog || []).slice(-40).map((h) =>
      `  [${h.t}s | ${h.stage}] ${h.source}: -${h.taken} HP${h.shield ? ` (${h.shield} esc.)` : ''} (queda ${h.hpLeft} HP)`
    )),
  ];
  return lines.join('\n');
}

function renderDeathLogUI(isVictory) {
  if (!deathLogBox) return;
  if (copyDeathLogBtn) copyDeathLogBtn.classList.toggle('hidden', isVictory);
  if (isVictory) { deathLogBox.classList.add('hidden'); return; }
  const st = save.stats || {};
  const entries = Object.entries(state.damageBySource || {}).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const recent = (state.damageLog || []).slice(-5).reverse();
  deathLogBox.innerHTML = `
    <div class="dl-title">💀 CAUSA DE MUERTE: ${state.lastHitSource || 'Desconocida'}</div>
    ${entries.map(([src, amt]) => `<div class="dl-row"><span>${src}</span><span>-${amt} HP total</span></div>`).join('')}
    ${recent.length ? `<div class="dl-meta">Últimos golpes: ${recent.map((h) => `${h.source} (-${h.taken})`).join(' • ')}</div>` : ''}
    <div class="dl-meta">ID: ${st.playerId || 'LOCAL'} • Tiempo total: ${formatDurationHMS(st.totalPlaySec)} • Monedas máx: ${st.maxCoins || save.coins} • Partidas: ${st.runs || 1}</div>
  `;
  deathLogBox.classList.remove('hidden');
}

if (copyDeathLogBtn) {
  copyDeathLogBtn.addEventListener('click', () => {
    const text = buildDeathLogReport();
    const done = () => {
      copyDeathLogBtn.textContent = '¡COPIADO!';
      setTimeout(() => { copyDeathLogBtn.textContent = 'COPIAR LOG DE MUERTE'; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        ta.remove(); done();
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      ta.remove(); done();
    }
  });
}

function damagePlayer(amt, source = 'Ataque enemigo') {
  const p = state.player;
  if (cheat.godMode) return;
  if (!p || p.invulnTimer > 0 || state.mode !== 'playing') return;

  // Emergency Aegis Boss Relic blocks 1 full hit!
  if (p.hasAegis && p.aegisReady) {
    p.aegisReady = false;
    p.aegisTimer = 25.0;
    p.invulnTimer = 0.7;
    window.sound.playPhaseBreak();
    spawnShockwave(p.x, p.y, 38, '#52ffea');
    spawnFloatingText(p.x, p.y - 12, '¡ÉGIDA!', '#52ffea', true);
    return;
  }

  const armMult = 1 - (save.talents.arm || 0) * 0.04;
  let finalAmt = Math.max(1, Math.round(amt * armMult));
  let absorbed = 0;

  // Barrera Táctica permanent shield absorbs damage first each room
  if (p.roomShield > 0) {
    absorbed = Math.min(p.roomShield, finalAmt);
    p.roomShield -= absorbed;
    finalAmt -= absorbed;
    spawnFloatingText(p.x, p.y - 16, `-${absorbed} 🛡️`, '#38bdf8', true);
    if (p.roomShield <= 0) spawnShockwave(p.x, p.y, 26, '#38bdf8');
    if (finalAmt <= 0) {
      p.invulnTimer = 0.55;
      window.sound.playPhaseBreak();
      return;
    }
  }

  p.hp = Math.max(0, p.hp - finalAmt);
  const displayWorld = state.endlessLoop * PLAYABLE_WORLDS.length + state.worldIdx + 1;
  state.damageLog = state.damageLog || [];
  state.damageBySource = state.damageBySource || {};
  state.damageLog.push({
    t: (state.runTimeSec || 0).toFixed(1),
    stage: `${displayWorld}-${state.stageInWorld}`,
    source,
    raw: Math.round(amt),
    taken: finalAmt,
    shield: absorbed,
    hpLeft: p.hp,
  });
  if (state.damageLog.length > 50) state.damageLog.shift();
  state.damageBySource[source] = (state.damageBySource[source] || 0) + finalAmt;
  state.lastHitSource = source;
  p.invulnTimer = 0.95;
  if (p.hasAegis) p.aegisTimer = 25.0;
  state.combo = 0;
  state.hitStop = 0.04;
  addShake(6);
  window.sound.playPlayerHurt();
  spawnParticles(p.x, p.y, 12, '#ff3859', 30, 90, 1, 3, 0.32);
  spawnFloatingText(p.x, p.y - 10, `-${finalAmt}`, '#ff595e', true);

  if (p.hp <= 0) {
    if (p.reviveReady) {
      p.reviveReady = false;
      p.hp = Math.max(1, Math.round(p.maxHp * 0.35));
      p.invulnTimer = 2.0;
      window.sound.playPhaseBreak();
      addShake(8);
      spawnShockwave(p.x, p.y, 58, '#ffd147');
      spawnParticles(p.x, p.y, 20, '#ffd147', 25, 110, 2, 4, 0.45);
      spawnFloatingText(p.x, p.y - 18, '¡RESURRECCIÓN!', '#ffd147', true);
      return;
    }
    triggerEndScreen(false);
  }
}

function triggerEndScreen(isVictory) {
  state.mode = isVictory ? 'victory' : 'gameover';
  window.sound.stopMusic();

  const w = currentWorld();
  if (!state.bossTestMode) {
    if (save.bestStage[w.id] === undefined || state.stageInWorld > save.bestStage[w.id]) {
      if (isVictory) save.bestStage[w.id] = ROOMS_PER_WORLD;
      else save.bestStage[w.id] = Math.max(save.bestStage[w.id] || 0, state.stageInWorld - 1);
    }
    if (isVictory && state.worldIdx + 1 >= save.unlockedWorlds && state.worldIdx + 1 < PLAYABLE_WORLDS.length) {
      save.unlockedWorlds = state.worldIdx + 2;
    }
  }
  if (save.stats) {
    if (!isVictory) save.stats.deaths = (save.stats.deaths || 0) + 1;
    if (state.score > (save.stats.bestScore || 0)) save.stats.bestScore = state.score;
  }
  persistSave();
  renderDeathLogUI(isVictory);

  const displayWorld = state.endlessLoop * PLAYABLE_WORLDS.length + state.worldIdx + 1;
  finalWaveEl.textContent = `${displayWorld}-${state.stageInWorld}`;
  finalKillsEl.textContent = String(state.kills);
  finalCoinsEl.textContent = `+${state.runCoins} 🪙`;
  finalScoreEl.textContent = state.score.toLocaleString();

  if (save.stats) {
    save.stats.totalKills = (save.stats.totalKills || 0) + (state.kills || 0);
    if (isVictory && state.bossTestMode) save.stats.colossusKills = (save.stats.colossusKills || 0) + 1;
    persistSave();
  }
  if (typeof checkAchievements === 'function') checkAchievements(true);

  if (isVictory) {
    if (state.bossTestMode) {
      endBadge.textContent = '⚔️ BOSS TEST COMPLETADO';
      endTitle.textContent = '¡COLOSO DE LA FORJA DERROTADO!';
      endSubtitle.textContent = 'Dominaste las partes destructibles, el Escudo en 2 pasos y las mecánicas de Raid.';
      window.sound.playWaveClear();
    } else {
      const beatFinalWorld = state.worldIdx === PLAYABLE_WORLDS.length - 1;
      endBadge.textContent = '¡VICTORIA DE EXPEDICIÓN!';
      endTitle.textContent = beatFinalWorld ? '¡FELICIDADES, COMPLETASTE EL JUEGO!' : `¡${w.name} COMPLETADO!`;
      endSubtitle.textContent = beatFinalWorld
        ? 'Has conquistado las 8 regiones y los 160 niveles.'
        : 'Has desbloqueado la siguiente Región en el Mapa del Mundo.';
      window.sound.playWaveClear();
    }
  } else {
    endBadge.textContent = 'FIN DE LA EXPEDICIÓN';
    endTitle.textContent = 'EL ENJAMBRE GANÓ';
    endSubtitle.textContent = 'Invierte tus monedas en Talentos Permanentes y Armas para volver más fuerte.';
  }

  gameoverScreen.classList.remove('hidden');
  gpMenu.endIdx = 0;
  gpMenu.lockTimer = 0.3;
  refreshGamepadFocus();
}

