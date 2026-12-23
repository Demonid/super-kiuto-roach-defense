function moveBossToward(b, dirX, dirY, speed, dt) {
  let mx = dirX, my = dirY;
  if (!b.slideDir) b.slideDir = (b.id % 2 === 0) ? 1 : -1;
  const avoidR = b.radius + 12;
  for (const ob of currentWorld().obstacles) {
    const ocx = clamp(b.x, ob.x, ob.x + ob.w);
    const ocy = clamp(b.y, ob.y, ob.y + ob.h);
    const odx = b.x - ocx, ody = b.y - ocy;
    const od = Math.hypot(odx, ody);
    if (od > 0.01 && od < avoidR) {
      const s = (avoidR - od) / avoidR;
      const nx = odx / od, ny = ody / od;
      mx += nx * s * 1.4 + (-ny * b.slideDir) * s * 1.8;
      my += ny * s * 1.4 + (nx * b.slideDir) * s * 1.8;
    }
  }
  const ml = Math.hypot(mx, my) || 1;
  b.x += (mx / ml) * speed * dt;
  b.y += (my / ml) * speed * dt;
  resolveObstacles(b);
}

// ---- BOSS AI (32 UNIQUE ENCOUNTERS ACROSS 8 WORLDS) ----
function updateBoss(b, dt, dx, dy, d, dirX, dirY) {
  const target = state.player;
  state.bossElapsed += dt;
  b.dpsBucket = Math.max(0, b.dpsBucket - b.maxDps * dt);
  if (b.phaseShiftTimer > 0) b.phaseShiftTimer -= dt;

  if (b.stunned) {
    b.stunTimer -= dt;
    const addsAlive = state.enemies.some((e) => !e.isBoss && !e.dead && e.type !== 'egg');
    if (b.stunTimer <= 0 || (!addsAlive && b.stunTimer < 7.2)) {
      b.stunned = false;
      b.phaseShiftTimer = 0.4;
      b.aiState = 'chase';
      b.aiTimer = 0.9;
      addShake(6);
      window.sound.playBossRoar();
      spawnShockwave(b.x, b.y, 72, '#ff3859');
    }
    return;
  }

  b.aiTimer -= dt;
  if (b.passiveTimer > 0) b.passiveTimer -= dt;
  const dmgScale = currentWorld().dmgMult * (1 + state.endlessLoop * 0.25);
  const spdMult = 1 + (b.phase - 1) * 0.1;

  // Guaranteed shield mechanic trigger at key boss phases (cannot be skipped by RNG or high DPS!)
  const shieldTriggerPhases = (b.type === 'w1_final' || b.type === 'w4_final') ? [2, 4]
    : (b.type === 'w2_final' || b.type === 'w3_final') ? [3, 4]
    : (b.type === 'w5_final' || b.type === 'w6_final' || b.type === 'w7_final' || b.type === 'w8_final') ? [3, 5]
    : [];
  if (shieldTriggerPhases.includes(b.phase) && !b.shieldActive && !state.raidZone) {
    if (!b.shieldPhases) b.shieldPhases = {};
    if (!b.shieldPhases[b.phase]) {
      b.shieldPhases[b.phase] = true;
      b.shieldActive = true;
      target.markedTimer = 6.0;
      const zx = clamp(target.x > W / 2 ? WALL + 55 : W - WALL - 55, WALL + 40, W - WALL - 40);
      const zy = clamp(target.y > H / 2 ? WALL + 48 : H - WALL - 48, WALL + 40, H - WALL - 40);
      const shieldMeta = {
        w1_final: { col: '#52ffea', label: '¡NEUTRALIZA CORAZA!', title: '¡CORAZA BIOLÓGICA!', sub: '¡INMUNE! Lleva la marca a la Runa Azul' },
        w2_final: { col: '#ff9f1c', label: '¡ROMPE ESCUDO ÍGNEO!', title: '¡ESCUDO DE CENIZA!', sub: '¡INMUNE! Lleva la marca a la Runa Naranja' },
        w3_final: { col: '#ffd147', label: '¡ROMPE EL ESCUDO!', title: '¡ESCUDO DEL TRONO!', sub: '¡Lleva la marca a la Runa Dorada!' },
        w4_final: { col: '#7dff6b', label: '¡DISUELVE ESPORAS!', title: '¡CORAZA DE ESPORAS!', sub: '¡INMUNE! Lleva la marca a la Runa Verde' },
        w5_final: { col: '#ff9f1c', label: '¡ABRE LA VÁLVULA!', title: '¡BLINDAJE DEL CRISOL!', sub: '¡INMUNE! Lleva la marca a la Runa Ígnea' },
        w6_final: { col: '#ffd166', label: '¡QUIEBRA EL ECLIPSE!', title: '¡VELO DEL ECLIPSE!', sub: '¡INMUNE! Lleva la marca a la Runa Solar' },
        w7_final: { col: '#d946ef', label: '¡ROMPE LA ÓRBITA!', title: '¡BARRERA ASTRAL!', sub: '¡INMUNE! Lleva la marca a la Runa Magenta' },
        w8_final: { col: '#ffe17d', label: '¡ROMPE EL SELLO REAL!', title: '¡ÉGIDA DEL DESTINO!', sub: '¡INMUNE! Lleva la marca a la Runa Dorada' },
      }[b.type] || { col: '#52ffea', label: '¡NEUTRALIZA CORAZA!', title: '¡CORAZA ACTIVA!', sub: '¡INMUNE! Lleva la marca a la Runa' };
      state.raidZone = {
        x: zx, y: zy, radius: 26,
        color: shieldMeta.col,
        timer: 6.0, maxTimer: 6.0,
        mode: 'break_shield',
        label: shieldMeta.label,
        soakTime: 0,
      };
      showBanner(shieldMeta.title, shieldMeta.sub, 2.6);
      window.sound.playBossRoar();
      addShake(6);
      spawnShockwave(b.x, b.y, 70, shieldMeta.col);
      b.aiTimer = 1.4;
    }
  }

  // -- WORLD 1 BOSSES --
  if (b.type === 'w1_sub1' || b.type === 'w1_sub3a') {
    if (b.aiState === 'chase') {
      b.angle = Math.atan2(dy, dx);
      b.x += dirX * b.speed * spdMult * dt;
      b.y += dirY * b.speed * spdMult * dt;
      resolveObstacles(b);
      if (b.aiTimer <= 0) {
        if (Math.random() < 0.52) {
          b.aiState = 'telegraphCharge';
          b.aiTimer = 0.85;
          b.dirX = dirX; b.dirY = dirY;
          window.sound.playBossRoar();
        } else {
          const shots = 8 + b.phase * 2;
          for (let k = 0; k < shots; k++) {
            const a = (Math.PI * 2 * k) / shots;
            state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 105, vy: Math.sin(a) * 105, radius: 3.4, damage: Math.round(14 * dmgScale), life: 2.2, color: '#a6e637' });
          }
          b.aiTimer = 1.3;
        }
      }
    } else if (b.aiState === 'telegraphCharge') {
      if (b.aiTimer > 0.32) { b.dirX = dirX; b.dirY = dirY; b.angle = Math.atan2(dy, dx); }
      if (b.aiTimer <= 0) { b.aiState = 'charging'; b.aiTimer = 0.45; addShake(4); }
    } else if (b.aiState === 'charging') {
      b.x += b.dirX * 175 * spdMult * dt;
      b.y += b.dirY * 175 * spdMult * dt;
      resolveObstacles(b);
      if (b.aiTimer <= 0) { b.aiState = 'chase'; b.aiTimer = 1.3; }
    }
    return;
  }

  if (b.type === 'w1_sub2') {
    if (b.aiState === 'chase') {
      b.angle = Math.atan2(dy, dx);
      b.x += dirX * b.speed * spdMult * dt;
      b.y += dirY * b.speed * spdMult * dt;
      resolveObstacles(b);
      if (b.aiTimer <= 0) {
        const r = Math.random();
        if (r < 0.42) {
          b.aiState = 'spinRoll'; b.aiTimer = 2.0; b.dirX = dirX; b.dirY = dirY; b.passiveTimer = 0.45;
          window.sound.playBossRoar();
        } else {
          b.aiState = 'greaseMortar';
          b.subCount = 2 + b.phase;
          b.aiTimer = 0.25;
        }
      }
    } else if (b.aiState === 'greaseMortar') {
      b.angle = Math.atan2(dy, dx);
      if (b.aiTimer <= 0) {
        spawnMortar(target.x + rand(-36, 36), target.y + rand(-28, 28), '#c8ff3b', 1.1, 8, 16);
        b.subCount -= 1;
        if (b.subCount > 0) {
          b.aiTimer = 0.45; // Delay claro entre cada charco/bomba
        } else {
          b.aiState = 'chase';
          b.aiTimer = 2.4; // Respiro tras la ronda de charcos para reposicionarse
        }
      }
    } else if (b.aiState === 'spinRoll') {
      b.spinAngle += dt * 20;
      b.x += b.dirX * 145 * spdMult * dt;
      b.y += b.dirY * 145 * spdMult * dt;
      if (b.passiveTimer <= 0) {
        b.passiveTimer = 0.52;
        spawnHazard(b.x, b.y, 13, 5.0, 0.85);
      }
      if (b.x <= WALL + b.radius || b.x >= W - WALL - b.radius) b.dirX *= -1;
      if (b.y <= WALL + b.radius || b.y >= H - WALL - b.radius) b.dirY *= -1;
      resolveObstacles(b);
      if (b.aiTimer <= 0) { b.aiState = 'chase'; b.aiTimer = 1.65; }
    }
    return;
  }

  if (b.type === 'w1_sub3b') {
    b.angle = Math.atan2(dy, dx);
    if (d < 130) { b.x -= dirX * 36 * dt; b.y -= dirY * 36 * dt; }
    else { b.x += dirX * 38 * dt; b.y += dirY * 38 * dt; }
    resolveObstacles(b);
    if (b.aiTimer <= 0) {
      if (Math.random() < 0.45) {
        state.lasers.push({ x: b.x, y: b.y, angle: Math.atan2(dy, dx), rotSpeed: 0, warnTimer: 0.75, fireTimer: 0.55, fired: false });
        b.aiTimer = 1.6;
      } else {
        const aim = Math.atan2(dy, dx);
        for (let k = -2; k <= 2; k++) {
          const a = aim + k * 0.2;
          state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 115, vy: Math.sin(a) * 115, radius: 3.2, damage: Math.round(14 * dmgScale), life: 2.3, color: '#b54cff' });
        }
        b.aiTimer = 1.25;
      }
    }
    return;
  }

  if (b.type === 'w1_final') {
    const p2 = b.phase >= 2, p3 = b.phase >= 3, p4 = b.phase >= 4;
    if (b.aiState === 'chase') {
      b.angle = Math.atan2(dy, dx);
      b.x += dirX * b.speed * spdMult * dt;
      b.y += dirY * b.speed * spdMult * dt;
      resolveObstacles(b);
      if (b.aiTimer <= 0) {
        const r = Math.random();
        if (p4 && !b.shieldActive && !state.raidZone && r < 0.28) {
          b.shieldActive = true;
          target.markedTimer = 5.5;
          const zx = clamp(target.x > W / 2 ? WALL + 55 : W - WALL - 55, WALL + 40, W - WALL - 40);
          const zy = clamp(target.y > H / 2 ? WALL + 48 : H - WALL - 48, WALL + 40, H - WALL - 40);
          state.raidZone = { x: zx, y: zy, radius: 24, color: '#52ffea', timer: 5.5, maxTimer: 5.5, mode: 'break_shield', label: '¡NEUTRALIZA CORAZA!', soakTime: 0 };
          showBanner('¡CORAZA BIOLÓGICA!', '¡Lleva la MARCA a la Runa Azul para romperla!', 2.5);
          b.aiTimer = 1.4;
        } else if (p2 && r < 0.55) {
          // Faseo justo: busca un punto seguro lejos del jugador (>= 88px) y telegráfica su llegada
          let tx = rand(WALL + 45, W - WALL - 45);
          let ty = rand(WALL + 40, H - WALL - 40);
          let bestDist = dist(tx, ty, target.x, target.y);
          for (let attempt = 0; attempt < 24; attempt++) {
            const cx = rand(WALL + 45, W - WALL - 45);
            const cy = rand(WALL + 40, H - WALL - 40);
            const cd = dist(cx, cy, target.x, target.y);
            if (cd >= 88) { tx = cx; ty = cy; bestDist = cd; break; }
            if (cd > bestDist) { tx = cx; ty = cy; bestDist = cd; }
          }
          b.aiState = 'blinkOut'; b.aiTimer = 0.78; b.blinkDuration = 0.78;
          b.teleportTarget = { x: tx, y: ty };
          spawnShockwave(b.x, b.y, 32, '#d946ef');
        } else if (r < 0.78) {
          const gap = Math.floor(rand(2, 9));
          for (let k = 0; k <= 10; k++) {
            if (k === gap || k === gap + 1) continue;
            const bx = WALL + 24 + k * ((W - WALL * 2 - 48) / 10);
            state.enemyBullets.push({ x: bx, y: WALL + 10, vx: 0, vy: 82 * spdMult, radius: 3.6, damage: Math.round(15 * dmgScale), life: 3.4, color: '#a6e637' });
          }
          b.aiTimer = 1.45;
        } else {
          if (state.enemies.filter((e) => e.type === 'egg').length < 3) {
            spawnEnemy('egg', rand(WALL + 36, W - WALL - 36), rand(WALL + 36, H - WALL - 36));
          }
          for (let k = 0; k < 10; k++) {
            const a = (Math.PI * 2 * k) / 10;
            state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 102, vy: Math.sin(a) * 102, radius: 3.3, damage: Math.round(14 * dmgScale), life: 2.3, color: '#d946ef' });
          }
          b.aiTimer = 1.25;
        }
      }
    } else if (b.aiState === 'blinkOut' && b.aiTimer <= 0) {
      b.blinkOldPos = { x: b.x, y: b.y };
      b.x = b.teleportTarget.x; b.y = b.teleportTarget.y;
      resolveObstacles(b);
      b.teleportTarget = null;
      b.aiState = 'phaseIn'; b.aiTimer = 0.45;
      spawnShockwave(b.x, b.y, 44, '#52ffea');
      spawnParticles(b.x, b.y, 14, '#52ffea', 20, 85, 1.5, 3, 0.35);
    } else if (b.aiState === 'phaseIn' && b.aiTimer <= 0) {
      const old = b.blinkOldPos || { x: b.x, y: b.y };
      if (p3) {
        state.bossClones.push({ x: old.x, y: old.y, angle: Math.atan2(target.y - old.y, target.x - old.x), life: 1.4, maxLife: 1.4, type: 'boss3' });
        state.lasers.push({ x: old.x, y: old.y, angle: Math.atan2(target.y - old.y, target.x - old.x), rotSpeed: 0, warnTimer: 0.75, fireTimer: 0.65, fired: false });
      }
      state.lasers.push({ x: b.x, y: b.y, angle: Math.atan2(target.y - b.y, target.x - b.x), rotSpeed: 0, warnTimer: 0.75, fireTimer: 0.65, fired: false });
      b.blinkOldPos = null;
      b.aiState = 'chase'; b.aiTimer = 1.5;
    }
    return;
  }

  // -- WORLD 2 & WORLD 4/5 SUB-BOSSES --
  if (b.type === 'w2_sub1' || b.type === 'w2_sub2') {
    if (b.aiState === 'chase') {
      b.angle = Math.atan2(dy, dx);
      b.x += dirX * b.speed * spdMult * dt;
      b.y += dirY * b.speed * spdMult * dt;
      resolveObstacles(b);
      if (b.aiTimer <= 0) {
        if (Math.random() < 0.45) {
          b.aiState = 'telegraphCharge'; b.aiTimer = 0.88; b.comboLeft = b.type === 'w2_sub2' ? 2 : 1;
          b.dirX = dirX; b.dirY = dirY;
          window.sound.playBossRoar();
        } else {
          const count = 5 + b.phase;
          const aim = Math.atan2(dy, dx);
          for (let k = 0; k < count; k++) {
            const a = aim + (k - (count - 1) / 2) * 0.2;
            state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 120 * spdMult, vy: Math.sin(a) * 120 * spdMult, radius: 3.6, damage: Math.round(14 * dmgScale), life: 2.2, color: '#ff9f1c' });
          }
          if (b.type === 'w2_sub1') spawnMortar(target.x, target.y, '#ff9f1c', 0.95, 8, 16);
          b.aiTimer = 1.3;
        }
      }
    } else if (b.aiState === 'telegraphCharge') {
      if (b.aiTimer > 0.35) { b.dirX = dirX; b.dirY = dirY; b.angle = Math.atan2(dy, dx); }
      if (b.aiTimer <= 0) { b.aiState = 'dashCombo'; b.aiTimer = 0.34; window.sound.playDash(); }
    } else if (b.aiState === 'dashCombo') {
      b.x += b.dirX * 185 * spdMult * dt;
      b.y += b.dirY * 185 * spdMult * dt;
      resolveObstacles(b);
      if (b.aiTimer <= 0) {
        b.comboLeft -= 1;
        if (b.comboLeft > 0) { b.aiState = 'telegraphCharge'; b.aiTimer = 0.6; }
        else { b.aiState = 'chase'; b.aiTimer = 1.25; }
      }
    }
    return;
  }

  if (b.type === 'w2_sub3' || b.type === 'w2_final') {
    const p2 = b.phase >= 2, p3 = b.phase >= 3, p4 = b.phase >= 4, p5 = b.phase >= 5;
    if (b.aiState === 'chase') {
      b.angle = Math.atan2(dy, dx);
      b.x += dirX * b.speed * spdMult * dt;
      b.y += dirY * b.speed * spdMult * dt;
      resolveObstacles(b);
      if (b.aiTimer <= 0) {
        const r = Math.random();
        if (b.type === 'w2_final' && p4 && !b.shieldActive && !state.raidZone && r < 0.28) {
          b.shieldActive = true;
          target.markedTimer = 6.0;
          const zx = clamp(target.x > W / 2 ? WALL + 55 : W - WALL - 55, WALL + 40, W - WALL - 40);
          const zy = clamp(target.y > H / 2 ? WALL + 48 : H - WALL - 48, WALL + 40, H - WALL - 40);
          state.raidZone = { x: zx, y: zy, radius: 24, color: '#52ffea', timer: 6.0, maxTimer: 6.0, mode: 'break_shield', label: '¡ROMPE ESCUDO AQUÍ!', soakTime: 0 };
          showBanner('¡ESCUDO ÍGNEO!', '¡Lleva la MARCA a la Runa Azul para romper el escudo!', 2.6);
          b.aiTimer = 1.4;
        } else if (b.type === 'w2_sub3' && p2 && !state.raidZone && r < 0.30) {
          state.raidZone = { x: clamp(rand(WALL + 60, W - WALL - 60), WALL + 45, W - WALL - 45), y: clamp(rand(WALL + 50, H - WALL - 50), WALL + 45, H - WALL - 45), radius: 24, color: '#ff9f1c', timer: 3.6, maxTimer: 3.6, mode: 'soak', label: '¡ABSORBE LA BRASA!', soakTime: 0 };
          showBanner('¡SELLO DE CENIZA!', '¡Párate en la runa naranja antes de que explote!', 2.3);
          b.aiTimer = 1.45;
        } else if (r < 0.56) {
          b.aiState = 'telegraphCharge'; b.aiTimer = 0.88; b.comboLeft = p2 ? 2 : 1;
          b.dirX = dirX; b.dirY = dirY;
        } else if (p3 && r < 0.80) {
          [[0, 0], [-42, 0], [42, 0], [0, -42], [0, 42]].forEach(([ox, oy], idx) => {
            spawnMortar(target.x + ox, target.y + oy, '#ff9f1c', 0.85 + idx * 0.14, 6, p5 ? 16 : 0);
          });
          b.aiTimer = 1.4;
        } else {
          const count = p5 ? 9 : 6;
          const aim = Math.atan2(dy, dx);
          for (let k = 0; k < count; k++) {
            const a = aim + (k - (count - 1) / 2) * 0.18;
            state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 124 * spdMult, vy: Math.sin(a) * 124 * spdMult, radius: 3.6, damage: Math.round(15 * dmgScale), life: 2.3, color: '#ff9f1c' });
          }
          b.aiTimer = 1.2;
        }
      }
    } else if (b.aiState === 'telegraphCharge') {
      if (b.aiTimer > 0.35) { b.dirX = dirX; b.dirY = dirY; b.angle = Math.atan2(dy, dx); }
      if (b.aiTimer <= 0) { b.aiState = 'dashCombo'; b.aiTimer = 0.32; window.sound.playDash(); }
    } else if (b.aiState === 'dashCombo') {
      b.x += b.dirX * 188 * spdMult * dt;
      b.y += b.dirY * 188 * spdMult * dt;
      resolveObstacles(b);
      if (b.aiTimer <= 0) {
        if (p4) spawnHazard(b.x, b.y, 18, 4.5, 0.7);
        b.comboLeft -= 1;
        if (b.comboLeft > 0) { b.aiState = 'telegraphCharge'; b.aiTimer = 0.6; }
        else { b.aiState = 'chase'; b.aiTimer = 1.25; }
      }
    }
    return;
  }

  // -- WORLD 3-8 BOSSES (THEME-DIFFERENTIATED AI & PALETTES) --
  const isW4 = b.type.startsWith('w4_');
  const isW5 = b.type.startsWith('w5_');
  const isW6 = b.type.startsWith('w6_');
  const isW7 = b.type.startsWith('w7_');
  const isW8 = b.type.startsWith('w8_');
  const priCol = isW4 ? '#7dff6b' : isW5 ? '#ff9f1c' : isW6 ? '#ffd166' : isW7 ? '#d946ef' : isW8 ? '#ffe17d' : '#72efdd';
  const secCol = isW4 ? '#c8ff3b' : isW5 ? '#ff6b35' : isW6 ? '#a855f7' : isW7 ? '#52ffea' : isW8 ? '#ff4d5a' : '#b54cff';
  const p2 = b.phase >= 2, p3 = b.phase >= 3, p4 = b.phase >= 4, p5 = b.phase >= 5;
  if (b.aiState === 'chase') {
    b.angle = Math.atan2(dy, dx);
    moveBossToward(b, dirX, dirY, b.speed * spdMult, dt);
    if (b.aiTimer <= 0) {
      const r = Math.random();
      if (isW4 && r < 0.36) {
        // Toxic mortar cluster (swamp signature)
        for (let k = 0; k < 3; k++) {
          spawnMortar(target.x + rand(-42, 42), target.y + rand(-34, 34), priCol, 1.0 + k * 0.16, 10, 18);
        }
        b.aiTimer = 1.65;
      } else if (isW5 && r < 0.36) {
        // Molten steam double-burst radial wave (forge signature)
        const count = 8 + b.phase;
        for (let k = 0; k < count; k++) {
          const a = (Math.PI * 2 * k) / count + state.time * 0.4;
          state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 112 * spdMult, vy: Math.sin(a) * 112 * spdMult, radius: 3.6, damage: Math.round(14 * dmgScale), life: 2.3, color: secCol });
        }
        b.aiTimer = 1.35;
      } else if ((isW6 || isW8) && r < 0.36) {
        // Sweeping eclipse / celestial beam
        state.lasers.push({ x: b.x, y: b.y, angle: Math.atan2(dy, dx) + 0.55, rotSpeed: isW8 ? 0.95 : 0.78, warnTimer: 0.95, fireTimer: 1.75, fired: false });
        b.aiState = 'hold'; b.aiTimer = 2.6;
      } else if (isW7 && r < 0.40) {
        // Twin orbital nebula orbs
        const a = Math.atan2(dy, dx);
        for (const off of [-0.32, 0.32]) {
          state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a + off) * 56, vy: Math.sin(a + off) * 56, radius: 7.0, damage: Math.round(15 * dmgScale), life: 3.8, color: priCol, frozenOrb: true, pulseTimer: 0.55 });
        }
        b.aiTimer = 1.6;
      } else if (b.type === 'w3_final' && p5 && !b.shieldActive && !state.raidZone && r < 0.28) {
        b.shieldActive = true;
        target.markedTimer = 5.5;
        const zx = clamp(target.x > W / 2 ? WALL + 55 : W - WALL - 55, WALL + 40, W - WALL - 40);
        const zy = clamp(target.y > H / 2 ? WALL + 48 : H - WALL - 48, WALL + 40, H - WALL - 40);
        state.raidZone = { x: zx, y: zy, radius: 24, color: '#ffd147', timer: 5.5, maxTimer: 5.5, mode: 'break_shield', label: '¡ROMPE BARRERA!', soakTime: 0 };
        showBanner('¡BARRERA DE ESCARCHA!', '¡Lleva la MARCA a la Runa Dorada para romper su escudo!', 2.6);
        b.aiTimer = 1.4;
      } else if ((b.type === 'w3_sub2' || (b.type === 'w3_final' && p4)) && !state.raidZone && r < 0.32) {
        state.raidZone = { x: clamp(rand(WALL + 60, W - WALL - 60), WALL + 45, W - WALL - 45), y: clamp(rand(WALL + 50, H - WALL - 50), WALL + 45, H - WALL - 45), radius: 24, color: priCol, timer: 3.8, maxTimer: 3.8, mode: 'soak', label: '¡ABSORBE EL SELLO!', soakTime: 0 };
        showBanner('¡SELLO INESTABLE!', '¡Párate en el círculo para absorberlo!', 2.3);
        b.aiTimer = 1.45;
      } else if (b.type === 'w3_sub3' && r < 0.40) {
        state.lasers.push({ x: b.x, y: b.y, angle: Math.atan2(dy, dx) + 0.65, rotSpeed: 0.85, warnTimer: 0.9, fireTimer: 1.9, fired: false });
        b.aiState = 'hold'; b.aiTimer = 2.8;
      } else if (p2 && r < 0.56) {
        const a = Math.atan2(dy, dx);
        state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 52, vy: Math.sin(a) * 52, radius: 7.5, damage: Math.round(15 * dmgScale), life: 4.0, color: priCol, frozenOrb: true, pulseTimer: 0.5 });
        b.aiTimer = 1.35;
      } else if (p3 && r < 0.78) {
        const gap = Math.floor(rand(2, 9));
        for (let k = 0; k <= 10; k++) {
          if (k === gap || k === gap + 1) continue;
          const bx = WALL + 24 + k * ((W - WALL * 2 - 48) / 10);
          state.enemyBullets.push({ x: bx, y: WALL + 10, vx: 0, vy: 86 * spdMult, radius: 3.8, damage: Math.round(14 * dmgScale), life: 3.4, color: priCol });
        }
        b.aiTimer = 1.45;
      } else {
        if (p2) spawnHazard(target.x, target.y, 20, 5.0, 0.85);
        const aim = Math.atan2(dy, dx);
        for (let k = -2; k <= 2; k++) {
          const a = aim + k * 0.2;
          state.enemyBullets.push({ x: b.x, y: b.y, vx: Math.cos(a) * 114 * spdMult, vy: Math.sin(a) * 114 * spdMult, radius: 3.5, damage: Math.round(14 * dmgScale), life: 2.4, color: secCol });
        }
        b.aiTimer = 1.25;
      }
    }
  } else if (b.aiState === 'hold' && b.aiTimer <= 0) {
    b.aiState = 'chase'; b.aiTimer = 1.2;
  }
}

