// ---- MAIN UPDATE LOOP ----
function getLocalPlayerInput(p) {
  let angle = p.angle;
  if (isTouchMobile || cheat.autoAim) {
    let best = null, bestD = Infinity;
    for (const e of state.enemies) {
      if (e.dead || (e.isBoss && e.stunned)) continue;
      const d = dist(p.x, p.y, e.x, e.y);
      if (d < bestD) { bestD = d; best = e; }
    }
    if (best) { state.mobileTarget = best; angle = Math.atan2(best.y - p.y, best.x - p.x); }
    else if (touchState.moveX !== 0 || touchState.moveY !== 0) angle = Math.atan2(touchState.moveY, touchState.moveX);
    else if (!isTouchMobile) angle = Math.atan2(mouse.y - p.y, mouse.x - p.x);
  } else {
    angle = Math.atan2(mouse.y - p.y, mouse.x - p.x);
  }

  let mx = 0, my = 0;
  if (keys['w'] || keys['arrowup']) my -= 1;
  if (keys['s'] || keys['arrowdown']) my += 1;
  if (keys['a'] || keys['arrowleft']) mx -= 1;
  if (keys['d'] || keys['arrowright']) mx += 1;
  if (gpState.moveX !== 0 || gpState.moveY !== 0) { mx = gpState.moveX; my = gpState.moveY; }
  else if (touchState.moveX !== 0 || touchState.moveY !== 0) { mx = touchState.moveX; my = touchState.moveY; }
  const l = Math.hypot(mx, my);
  if (l > 1) { mx /= l; my /= l; }
  return { mx, my, angle, shoot: !!(mouse.down || gpState.shoot || touchState.shooting), dash: !!(keys['space'] || keys['shift'] || gpState.dash || touchState.dash) };
}

function update(dt) {
  state.time += dt;
  if (state.bannerTimer > 0) {
    state.bannerTimer -= dt;
    if (state.bannerTimer < 0.55) waveBanner.style.opacity = String(Math.max(0, state.bannerTimer / 0.55));
    if (state.bannerTimer <= 0) { waveBanner.classList.add('hidden'); waveBanner.style.opacity = '1'; }
  }
  if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 24);
  if (state.screenFlash > 0) state.screenFlash = Math.max(0, state.screenFlash - dt * 1.4);
  if (state.mode !== 'playing') return;
  state.runTimeSec = (state.runTimeSec || 0) + dt;
  if (save.stats) {
    save.stats.totalPlaySec = (save.stats.totalPlaySec || 0) + dt;
    state.playSaveTimer = (state.playSaveTimer || 0) + dt;
    if (state.playSaveTimer >= 15) { state.playSaveTimer = 0; persistSave(); }
  }
  if (state.hitStop > 0) { state.hitStop -= dt; return; }

  const p = state.player;
  const wp = getWeapon(p.weaponId);
  if (state.comboTimer > 0) { state.comboTimer -= dt; if (state.comboTimer <= 0) state.combo = 0; }

  // Player movement, dash & shooting
  state.mobileTarget = null;
  const inp = getLocalPlayerInput(p);
  p.angle = inp.angle;
  if (inp.dash) triggerDash(inp.mx, inp.my);
  const dashWasReady = p.dashTimer <= 0;
  if (p.dashTimer > 0) p.dashTimer = Math.max(0, p.dashTimer - dt);
  if (!dashWasReady && p.dashTimer <= 0) {
    state.dashReadyFlash = 0.35;
    spawnShockwave(p.x, p.y, 18, '#72efdd');
    spawnParticles(p.x, p.y, 6, '#72efdd', 18, 48, 0.8, 1.8, 0.22);
  }
  if (state.dashReadyFlash > 0) state.dashReadyFlash = Math.max(0, state.dashReadyFlash - dt);
  if (p.dashSpeedBoost > 0) p.dashSpeedBoost = Math.max(0, p.dashSpeedBoost - dt);
  if (p.dashMineCd > 0) p.dashMineCd = Math.max(0, p.dashMineCd - dt);
  if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);
  if (p.chainCd > 0) p.chainCd = Math.max(0, p.chainCd - dt);
  if (p.stormCd > 0) p.stormCd = Math.max(0, p.stormCd - dt);
  if (p.siphonOrbCd > 0) p.siphonOrbCd = Math.max(0, p.siphonOrbCd - dt);
  p.lsCapTimer = (p.lsCapTimer || 0) + dt;
  if (p.lsCapTimer >= 1.0) { p.lsCapTimer -= 1.0; p.lsUsedThisSec = 0; }
  if (p.recoil > 0) p.recoil = Math.max(0, p.recoil - dt * 16);
  if (p.muzzleFlash > 0) p.muzzleFlash = Math.max(0, p.muzzleFlash - dt);
  if (p.markedTimer > 0) p.markedTimer = Math.max(0, p.markedTimer - dt);
  if (p.hasAegis && !p.aegisReady) {
    p.aegisTimer -= dt;
    if (p.aegisTimer <= 0) { p.aegisReady = true; spawnFloatingText(p.x, p.y - 14, '¡ÉGIDA LISTA!', '#52ffea', false); }
  }

  const moveSpd = p.speed * (p.dashSpeedBoost > 0 ? 1.18 : 1);
  if (p.dashActiveTimer > 0) {
    p.dashActiveTimer -= dt;
    p.x += p.dashDirX * moveSpd * 2.85 * dt;
    p.y += p.dashDirY * moveSpd * 2.85 * dt;
    state.afterimages.push({ x: p.x, y: p.y, angle: p.angle, skin: p.skin, life: 0.15, maxLife: 0.15 });
  } else {
    p.isMoving = (inp.mx !== 0 || inp.my !== 0);
    if (p.isMoving) p.walkPhase += dt * 10;
    p.x += inp.mx * moveSpd * dt;
    p.y += inp.my * moveSpd * dt;
  }
  resolveObstacles(p);

  const effFireRate = Math.max(0.8, wp.fireRate * (1 + p.bonusFireRatePct) * (p.frenzyActive ? 1.12 : 1));
  if (p.fireTimer > 0) p.fireTimer -= dt;
  if (inp.shoot && p.fireTimer <= 0) {
    shootWeapon(p);
    p.fireTimer = 1 / effFireRate;
  }

  // Chemical Curtain Aura (15% slow + low tick dmg + 1 bullet block every 4.5/3.5/2.5s)
  if (p.chemAura > 0) {
    const auraR = 25 + p.chemAura * 4;
    p.auraTick -= dt;
    if (p.auraBlockCd > 0) p.auraBlockCd -= dt;
    if (p.auraTick <= 0) {
      p.auraTick = 0.45;
      const auraDmg = 5 + p.chemAura * 3;
      for (const e of state.enemies) {
        if (e.dead) continue;
        const d = dist(p.x, p.y, e.x, e.y);
        if (d < auraR + e.radius) {
          e.auraSlowTimer = 0.5;
          damageEnemy(e, auraDmg, false, 0, 0);
        }
      }
    }
    if (p.auraBlockCd <= 0) {
      const blockCd = p.chemAura === 1 ? 4.5 : p.chemAura === 2 ? 3.5 : 2.5;
      for (let i = state.enemyBullets.length - 1; i >= 0; i--) {
        const eb = state.enemyBullets[i];
        if (dist(p.x, p.y, eb.x, eb.y) < auraR + eb.radius) {
          spawnParticles(eb.x, eb.y, 5, '#72efdd', 20, 60, 1, 2, 0.22);
          state.enemyBullets.splice(i, 1);
          p.auraBlockCd = blockCd;
          break;
        }
      }
    }
  }

  // Sentinel Drone (Boss Relic)
  if (p.drones > 0) {
    p.droneAngle += dt * 2.2;
    p.droneTimer -= dt;
    if (p.droneTimer <= 0) {
      p.droneTimer = 0.65;
      const dx0 = p.x + Math.cos(p.droneAngle) * 20;
      const dy0 = p.y + Math.sin(p.droneAngle) * 20;
      let best = null, bestD = 230;
      for (const e of state.enemies) {
        if (e.dead || (e.isBoss && e.stunned)) continue;
        const ed = dist(dx0, dy0, e.x, e.y);
        if (ed < bestD) { bestD = ed; best = e; }
      }
      if (best) {
        const ba = Math.atan2(best.y - dy0, best.x - dx0);
        state.bullets.push({
          x: dx0, y: dy0, vx: Math.cos(ba) * 295, vy: Math.sin(ba) * 295,
          radius: 2.2, damage: getPrimaryBulletDamage(p) * 0.45,
          knockback: 18, pierceLeft: 0, bounceLeft: 0, procCoeff: 0.4, splashR: 0, foamExplode: false,
          color: '#52ffea', hitIds: new Set(), life: 0.9,
        });
      }
    }
  }

  // Orbital Cans (max 3, 0.65s per-target CD, gentle 25 knockback)
  if (p.orbitals > 0) {
    p.orbitalAngle += dt * 2.6;
    const orbR = 26;
    for (const [e, cd] of p.orbitalHitCd.entries()) {
      if (cd - dt <= 0 || e.dead) p.orbitalHitCd.delete(e);
      else p.orbitalHitCd.set(e, cd - dt);
    }
    for (let k = 0; k < p.orbitals; k++) {
      const a = p.orbitalAngle + (Math.PI * 2 * k) / p.orbitals;
      const ox = p.x + Math.cos(a) * orbR, oy = p.y + Math.sin(a) * orbR;
      for (const e of state.enemies) {
        if (e.dead || p.orbitalHitCd.has(e)) continue;
        if (dist(ox, oy, e.x, e.y) < e.radius + 5) {
          p.orbitalHitCd.set(e, 0.65);
          const d = dist(p.x, p.y, e.x, e.y) || 1;
          damageEnemy(e, 12 + p.orbitals * 4, false, ((e.x - p.x) / d) * 25, ((e.y - p.y) / d) * 25);
        }
      }
    }
  }

  // Dash Mines
  for (let i = state.mines.length - 1; i >= 0; i--) {
    const m = state.mines[i];
    m.timer -= dt;
    if (m.timer <= 0) {
      window.sound.playExplosion();
      spawnShockwave(m.x, m.y, m.radius, '#72efdd');
      for (const e of state.enemies) {
        if (!e.dead && dist(m.x, m.y, e.x, e.y) < m.radius + e.radius) {
          damageEnemy(e, m.damage, false, 0, 0);
        }
      }
      state.mines.splice(i, 1);
    }
  }

  // Spawning
  if (state.spawnQueue.length > 0 && state.stageClearDelay <= 0) {
    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0) {
      const nextType = state.spawnQueue.shift();
      spawnEnemy(nextType);
      state.spawnTimer = (nextType.includes('sub') || nextType.includes('final')) ? 1.25 : Math.max(0.40, 0.88 - state.stageInWorld * 0.024);
    }
  }

  // Player Bullets
  for (let i = state.bullets.length - 1; i >= 0; i--) {
    const b = state.bullets[i];
    const prevX = b.x, prevY = b.y;
    b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
    if (pointHitsWallOrObstacle(b.x, b.y)) {
      if (b.bounceLeft > 0) {
        b.bounceLeft -= 1;
        const hitX = pointHitsWallOrObstacle(b.x, prevY), hitY = pointHitsWallOrObstacle(prevX, b.y);
        if (hitX) b.vx = -b.vx;
        if (hitY || !hitX) b.vy = -b.vy;
        b.damage *= 0.75;
        b.x = prevX + b.vx * dt; b.y = prevY + b.vy * dt;
        b.hitIds.clear();
        spawnParticles(prevX, prevY, 3, '#52ffea', 20, 60, 1, 2, 0.14);
      } else {
        spawnParticles(b.x, b.y, 3, b.color, 20, 60, 1, 2, 0.14);
        state.bullets.splice(i, 1);
        continue;
      }
    }
    if (b.life <= 0) { state.bullets.splice(i, 1); continue; }

    const bAng = Math.atan2(b.vy, b.vx);
    // Hit destructible arena barrels / crystals
    let hitBarrel = false;
    for (let bi = state.barrels.length - 1; bi >= 0; bi--) {
      const br = state.barrels[bi];
      if (dist(b.x, b.y, br.x, br.y) < br.radius + b.radius) {
        br.hp -= b.damage; br.hitFlash = 0.08;
        hitBarrel = true;
        if (br.hp <= 0) {
          state.barrels.splice(bi, 1);
          window.sound.playExplosion(); addShake(6);
          spawnShockwave(br.x, br.y, 68, br.color);
          spawnParticles(br.x, br.y, 18, br.color, 25, 110, 1.5, 3.5, 0.38);
          for (const o of state.enemies) {
            if (!o.dead && dist(br.x, br.y, o.x, o.y) < 68 + o.radius) {
              const bd = dist(br.x, br.y, o.x, o.y) || 1;
              damageEnemy(o, Math.round(55 * currentWorld().dmgMult), false, ((o.x - br.x) / bd) * 60, ((o.y - br.y) / bd) * 60);
              if (br.kind === 'frost') o.chillTimer = 3.0;
            }
          }
          if (br.kind === 'frost' || br.kind === 'solar') {
            state.enemyBullets = state.enemyBullets.filter((eb) => dist(br.x, br.y, eb.x, eb.y) > 76);
          }
        }
        if (b.pierceLeft > 0) b.pierceLeft -= 1;
        else { state.bullets.splice(i, 1); break; }
      }
    }
    if (hitBarrel && !state.bullets[i]) continue;
    for (const e of state.enemies) {
      if (e.dead || b.hitIds.has(e)) continue;
      if (dist(b.x, b.y, e.x, e.y) < e.radius + b.radius) {
        b.hitIds.add(e);
        const l = Math.hypot(b.vx, b.vy) || 1;
        damageEnemy(e, b.damage, true, (b.vx / l) * b.knockback, (b.vy / l) * b.knockback, bAng);

        if (p.frostLv > 0) e.chillTimer = 2.0;

        // Cannon splash (55% dmg in 22px)
        if (b.splashR > 0) {
          spawnShockwave(b.x, b.y, b.splashR, '#b54cff');
          for (const o of state.enemies) {
            if (o !== e && !o.dead && dist(b.x, b.y, o.x, o.y) < b.splashR + o.radius) {
              damageEnemy(o, b.damage * 0.55, false, 0, 0);
            }
          }
        }
        // Explosive Foam (every 5/4/3 weapon fire, 24px, 50% dmg)
        if (b.foamExplode) {
          b.foamExplode = false;
          spawnShockwave(b.x, b.y, 24, '#ff9f43');
          window.sound.playExplosion();
          for (const o of state.enemies) {
            if (o !== e && !o.dead && dist(b.x, b.y, o.x, o.y) < 24 + o.radius) {
              damageEnemy(o, b.damage * 0.5, false, 0, 0);
            }
          }
        }
        // Chain Lightning (18%/26%/34% * procCoeff with 0.35s internal CD)
        if (p.chainLv > 0 && p.chainCd <= 0) {
          const chance = (0.10 + p.chainLv * 0.08) * b.procCoeff;
          if (Math.random() < chance) {
            p.chainCd = 0.35;
            const jumps = 1 + p.chainLv;
            let cur = e;
            const zapped = new Set([e]);
            for (let j = 0; j < jumps; j++) {
              let best = null, bestD = 75;
              for (const cand of state.enemies) {
                if (cand.dead || zapped.has(cand)) continue;
                const cd = dist(cur.x, cur.y, cand.x, cand.y);
                if (cd < bestD) { bestD = cd; best = cand; }
              }
              if (!best) break;
              zapped.add(best);
              state.lightningArcs.push({ x1: cur.x, y1: cur.y, x2: best.x, y2: best.y, life: 0.14 });
              damageEnemy(best, b.damage * 0.45, false, 0, 0);
              cur = best;
            }
          }
        }

        if (b.pierceLeft > 0) {
          b.pierceLeft -= 1;
          b.damage *= 0.75; // 25% damage falloff per enemy pierced
        } else {
          state.bullets.splice(i, 1);
          break;
        }
      }
    }
  }

  // Hard readability cap: lively bullet intensity without screen-flooding spam
  const MAX_ENEMY_BULLETS = 52;
  while (state.enemyBullets.length > MAX_ENEMY_BULLETS) {
    const idx = state.enemyBullets.findIndex((b) => !b.frozenOrb);
    state.enemyBullets.splice(idx >= 0 ? idx : 0, 1);
  }

  // Enemy Bullets
  for (let i = state.enemyBullets.length - 1; i >= 0; i--) {
    const eb = state.enemyBullets[i];
    if (eb.homing) {
      const toP = Math.atan2(p.y - eb.y, p.x - eb.x);
      const curSpd = Math.hypot(eb.vx, eb.vy) || 68;
      eb.vx = eb.vx * 0.96 + Math.cos(toP) * curSpd * 0.04;
      eb.vy = eb.vy * 0.96 + Math.sin(toP) * curSpd * 0.04;
    }
    if (eb.frozenOrb) {
      eb.pulseTimer -= dt;
      if (eb.pulseTimer <= 0) {
        eb.pulseTimer = 0.62;
        if (state.enemyBullets.length < MAX_ENEMY_BULLETS - 3) {
          for (let k = 0; k < 4; k++) {
            const a = state.time * 2 + (Math.PI / 2) * k;
            state.enemyBullets.push({ x: eb.x, y: eb.y, vx: Math.cos(a) * 90, vy: Math.sin(a) * 90, radius: 2.8, damage: eb.damage * 0.85, life: 1.75, color: eb.color || '#72efdd' });
          }
        }
      }
    }
    eb.x += eb.vx * dt; eb.y += eb.vy * dt; eb.life -= dt;
    // Perfect Dodge: dashing cleanly near an enemy bullet refunds 50% dash CD + bonus streak hits!
    if (p.dashActiveTimer > 0 && !p.perfectDodgeUsed && dist(p.x, p.y, eb.x, eb.y) < p.radius + eb.radius + 9) {
      p.perfectDodgeUsed = true;
      p.dashTimer = Math.max(0, p.dashTimer * 0.5);
      p.noHitStreak = (p.noHitStreak || 0) + 5;
      if (!p.frenzyActive && p.noHitStreak >= 50) {
        p.frenzyActive = true;
        window.sound.playUpgrade();
        spawnShockwave(p.x, p.y, 52, '#ff3859');
        spawnFloatingText(p.x, p.y - 22, '¡FRENESÍ!', '#ff4d5a', true, 1.25);
      }
      state.hitStop = 0.035;
      spawnShockwave(p.x, p.y, 38, '#ffe17d');
      spawnFloatingText(p.x, p.y - 16, '¡ESQUIVA!', '#ffe17d', true, 0.9);
    }
    if (eb.life <= 0 || pointHitsWallOrObstacle(eb.x, eb.y)) {
      spawnParticles(eb.x, eb.y, 3, eb.color, 18, 50, 1, 2, 0.16);
      state.enemyBullets.splice(i, 1);
      continue;
    }
    if (dist(eb.x, eb.y, p.x, p.y) < p.radius + eb.radius - 1) {
      damagePlayer(eb.damage, eb.source || (eb.frozenOrb ? 'Orbe de Escarcha' : 'Proyectil enemigo'));
      state.enemyBullets.splice(i, 1);
    }
  }

  // Hazards (with fair armDelay)
  for (let i = state.hazards.length - 1; i >= 0; i--) {
    const h = state.hazards[i];
    if (h.armDelay > 0) h.armDelay = Math.max(0, h.armDelay - dt);
    h.life -= dt;
    if (h.life <= 0) { state.hazards.splice(i, 1); continue; }
    if (h.armDelay <= 0 && dist(p.x, p.y, h.x, h.y) < h.radius + p.radius - 2) {
      damagePlayer(Math.round(11 * currentWorld().dmgMult), 'Charco / Zona tóxica');
    }
  }

  // Mortars
  for (let i = state.mortars.length - 1; i >= 0; i--) {
    const m = state.mortars[i];
    m.timer -= dt;
    if (m.timer <= 0) {
      window.sound.playExplosion();
      addShake(4);
      spawnShockwave(m.x, m.y, m.radius + 10, m.color);
      spawnParticles(m.x, m.y, 16, m.color, 25, 90, 1.5, 3.5, 0.38);
      if (dist(p.x, p.y, m.x, m.y) < m.radius + p.radius) {
        damagePlayer(Math.round(16 * currentWorld().dmgMult), 'Explosión / Mortero');
      }
      for (let k = 0; k < m.burstShots; k++) {
        const a = (Math.PI * 2 * k) / m.burstShots;
        state.enemyBullets.push({ x: m.x, y: m.y, vx: Math.cos(a) * 105, vy: Math.sin(a) * 105, radius: 3.1, damage: Math.round(13 * currentWorld().dmgMult), life: 1.9, color: m.color });
      }
      if (m.dropHazardRadius > 0) spawnHazard(m.x, m.y, m.dropHazardRadius, 5.0, 0.8);
      state.mortars.splice(i, 1);
    }
  }

  // Constant themed arena hazards across all 8 worlds (disabled in Boss Test)
  if (!state.bossTestMode && state.enemies.length > 0) {
    if (state.mapHazardTimer === undefined) state.mapHazardTimer = rand(3.5, 4.8);
    state.mapHazardTimer -= dt;
    if (state.mapHazardTimer <= 0) {
      const wIdx = clamp(state.worldIdx || 0, 0, 7);
      const colors = ['#9eff3b', '#ff6b35', '#52ffea', '#7dff6b', '#ff9f1c', '#ffd166', '#d946ef', '#ffe17d'];
      const col = colors[wIdx];
      const baseCd = Math.max(3.8, 6.8 - wIdx * 0.35);
      state.mapHazardTimer = baseCd + rand(0, 1.8);
      const dmg = Math.round(11 * currentWorld().dmgMult);
      if (Math.random() < 0.5) {
        // Área que cae del cielo y deja charco temporal
        const tx = clamp(p.x + rand(-48, 48), WALL + 22, W - WALL - 22);
        const ty = clamp(p.y + rand(-36, 36), WALL + 22, H - WALL - 22);
        spawnMortar(tx, ty, col, 1.45, 0, 12);
      } else {
        // Salva de proyectiles desde una pared de la arena
        const wall = Math.floor(rand(0, 3)); // 0=top, 1=left, 2=right
        const count = wIdx >= 4 ? 3 : 2;
        const spd = 84 + wIdx * 3;
        for (let k = 0; k < count; k++) {
          let sx, sy, vx, vy;
          if (wall === 0) {
            sx = clamp(p.x + (k - (count - 1) / 2) * 44, WALL + 20, W - WALL - 20);
            sy = WALL + 8; vx = 0; vy = spd;
          } else if (wall === 1) {
            sx = WALL + 8;
            sy = clamp(p.y + (k - (count - 1) / 2) * 34, WALL + 20, H - WALL - 20);
            vx = spd; vy = 0;
          } else {
            sx = W - WALL - 8;
            sy = clamp(p.y + (k - (count - 1) / 2) * 34, WALL + 20, H - WALL - 20);
            vx = -spd; vy = 0;
          }
          spawnShockwave(sx, sy, 12, col);
          state.enemyBullets.push({ x: sx, y: sy, vx, vy, radius: 3.1, damage: dmg, life: 4.6, color: col });
        }
      }
    }
  }

  // Enemies update
  let activeBoss = null;
  for (let i = state.enemies.length - 1; i >= 0; i--) {
    const e = state.enemies[i];
    if (e.dead) { state.enemies.splice(i, 1); continue; }
    if (e.isBoss) activeBoss = e;
    if (e.hitFlash > 0) e.hitFlash -= dt;
    if (e.chillTimer > 0) e.chillTimer = Math.max(0, e.chillTimer - dt);
    if (e.auraSlowTimer > 0) e.auraSlowTimer = Math.max(0, e.auraSlowTimer - dt);

    const dx = p.x - e.x, dy = p.y - e.y;
    const d = Math.hypot(dx, dy) || 1;
    const dirX = dx / d, dirY = dy / d;

    if (e.isBoss && e.type === 'colossus_core') {
      // Rendered by drawColossus()
    } else if (e.type === 'colossus_limb') {
      // Rendered by drawColossus()
    } else if (e.isBoss) {
      updateBoss(e, dt, dx, dy, d, dirX, dirY);
    } else if (e.type === 'egg') {
      e.hatchTimer -= dt;
      if (e.hatchTimer <= 0) {
        e.dead = true;
        spawnParticles(e.x, e.y, 10, '#b54cff', 20, 70, 1, 3, 0.3);
        spawnEnemy('w1_worker', e.x - 6, e.y);
        spawnEnemy('w1_spitter', e.x + 6, e.y);
        const hatchedSpitter = state.enemies[state.enemies.length - 1];
        if (hatchedSpitter && hatchedSpitter.type === 'w1_spitter') {
          hatchedSpitter.fromEgg = true;
          hatchedSpitter.radius = 6.0;
          hatchedSpitter.maxHp = Math.max(12, Math.round(hatchedSpitter.maxHp * 0.7));
          hatchedSpitter.hp = hatchedSpitter.maxHp;
          hatchedSpitter.shootTimer = rand(1.6, 2.4);
        }
      }
    } else if (e.type === 'ember_corpse') {
      e.hatchTimer -= dt;
      if (e.hatchTimer <= 0) {
        e.dead = true;
        spawnShockwave(e.x, e.y, 20, '#ff9f1c');
        spawnEnemy('w2_skeleton', e.x, e.y);
        const revived = state.enemies[state.enemies.length - 1];
        if (revived) { revived.revivedOnce = true; revived.hp = Math.round(revived.maxHp * 0.35); }
      }
    } else {
      let mx = dirX, my = dirY;
      const ai = e.aiType || e.type;
      if (ai === 'w1_worker' || ai === 'w3_mite') {
        e.zigPhase += dt * 7;
        const zig = Math.sin(e.zigPhase) * 0.55;
        mx += -dirY * zig; my += dirX * zig;
      } else if (ai === 'w1_spitter') {
        e.shootTimer -= dt;
        if (d < 110) { mx = -dirX * 0.35; my = -dirY * 0.35; }
        if (e.shootTimer <= 0 && d < 225) {
          e.shootTimer = rand(1.55, 2.25);
          const baseA = Math.atan2(dy, dx);
          const shots = (!e.fromEgg && state.stageInWorld >= 10) ? 3 : 1;
          for (let k = 0; k < shots; k++) {
            const off = shots === 3 ? (k - 1) * 0.22 : 0;
            state.enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(baseA + off) * 112, vy: Math.sin(baseA + off) * 112, radius: 2.9, damage: e.damage, life: 2.2, color: e.tint || '#b6ff3b' });
          }
        }
      } else if (ai === 'w1_bomber') {
        if (e.aiState === 'fuse') {
          e.aiTimer -= dt; mx = 0; my = 0;
          e.hitFlash = Math.floor(e.aiTimer * 20) % 2 === 0 ? 0.05 : 0;
          if (e.aiTimer <= 0) {
            e.dead = true;
            window.sound.playExplosion();
            spawnShockwave(e.x, e.y, 40, e.tint || '#ff9f1c');
            for (let k = 0; k < 6; k++) {
              const a = (Math.PI * 2 * k) / 6;
              state.enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 102, vy: Math.sin(a) * 102, radius: 3.0, damage: e.damage, life: 1.5, color: e.tint || '#ff9f1c' });
            }
            continue;
          }
        } else if (d < 36) { e.aiState = 'fuse'; e.aiTimer = 0.58; }
      } else if (ai === 'w1_brood') {
        e.aiTimer -= dt;
        if (e.aiTimer <= 0 && state.enemies.length < 14) {
          e.aiTimer = 4.6;
          spawnEnemy('egg', clamp(e.x + rand(-14, 14), WALL + 14, W - WALL - 14), clamp(e.y + rand(-14, 14), WALL + 14, H - WALL - 14));
        }
      } else if (ai === 'w2_hound') {
        e.aiTimer -= dt;
        if (e.aiState === 'telegraph') {
          mx = 0; my = 0;
          if (e.aiTimer <= 0) { e.aiState = 'leap'; e.aiTimer = 0.26; }
        } else if (e.aiState === 'leap') {
          e.x += e.dirX * 130 * dt; e.y += e.dirY * 130 * dt; resolveObstacles(e);
          if (e.aiTimer <= 0) { e.aiState = 'chase'; e.aiTimer = rand(2.1, 2.9); }
          continue;
        } else if (e.aiTimer <= 0 && d < 120) {
          e.aiState = 'telegraph'; e.aiTimer = 0.28; e.dirX = dirX; e.dirY = dirY;
        }
      } else if (ai === 'w2_knight') {
        e.aiTimer -= dt;
        if (e.aiState === 'telegraph') {
          mx = 0; my = 0;
          if (e.aiTimer <= 0) { e.aiState = 'charge'; e.aiTimer = 0.42; }
        } else if (e.aiState === 'charge') {
          e.x += e.dirX * 132 * dt; e.y += e.dirY * 132 * dt; resolveObstacles(e);
          if (e.aiTimer <= 0) { e.aiState = 'chase'; e.aiTimer = rand(2.8, 3.6); }
          continue;
        } else if (e.aiTimer <= 0 && d < 175) {
          e.aiState = 'telegraph'; e.aiTimer = 0.85; e.dirX = dirX; e.dirY = dirY;
        }
      } else if (ai === 'w2_pyro' || ai === 'w3_acolyte') {
        e.shootTimer -= dt;
        e.aiTimer -= dt;
        if (d < 130) { mx = -dirX * 0.4; my = -dirY * 0.4; }
        if (e.aiTimer <= 0 && d < 235) {
          e.aiTimer = rand(2.1, 2.9);
          const aim = Math.atan2(dy, dx);
          const shots = state.stageInWorld >= 10 ? 2 : 1;
          const col = e.tint || (ai === 'w2_pyro' ? '#ff9f1c' : '#52ffea');
          for (let k = 0; k < shots; k++) {
            const off = shots === 2 ? (k === 0 ? -0.14 : 0.14) : 0;
            state.enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(aim + off) * 108, vy: Math.sin(aim + off) * 108, radius: 2.9, damage: e.damage, life: 2.2, color: col });
          }
        }
        if (e.shootTimer <= 0 && d < 250) {
          e.shootTimer = rand(3.6, 4.8);
          spawnMortar(p.x + rand(-16, 16), p.y + rand(-16, 16), e.tint || (ai === 'w2_pyro' ? '#ff9f1c' : '#52ffea'), 1.25, 4, 0);
        }
      } else if (ai === 'w2_golem') {
        e.aiTimer -= dt;
        if (e.aiTimer <= 0 && d < 180) { e.aiTimer = 3.8; spawnHazard(e.x, e.y, 13, 3.6, 0.85); }
      } else if (ai === 'w3_stalker') {
        e.aiTimer -= dt;
        if (e.aiTimer <= 0) {
          e.aiTimer = rand(3.2, 4.2);
          const ang = rand(0, Math.PI * 2);
          e.x = clamp(p.x + Math.cos(ang) * rand(90, 125), WALL + 14, W - WALL - 14);
          e.y = clamp(p.y + Math.sin(ang) * rand(75, 110), WALL + 14, H - WALL - 14);
          resolveObstacles(e);
          spawnShockwave(e.x, e.y, 18, e.tint || '#b54cff');
          const aim = Math.atan2(p.y - e.y, p.x - e.x);
          for (let k = -1; k <= 1; k++) {
            const a = aim + k * 0.25;
            state.enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(a) * 108, vy: Math.sin(a) * 108, radius: 3.0, damage: e.damage, life: 2.0, color: e.tint || '#d66bff' });
          }
        }
      } else if (ai === 'w3_priest') {
        e.shootTimer -= dt;
        if (d < 135) { mx = -dirX * 0.4; my = -dirY * 0.4; }
        if (e.shootTimer <= 0) {
          e.shootTimer = 3.0;
          const wounded = state.enemies.find((o) => !o.dead && !o.isBoss && o !== e && o.hp < o.maxHp && dist(e.x, e.y, o.x, o.y) < 130);
          if (wounded) {
            wounded.hp = Math.min(wounded.maxHp, wounded.hp + Math.round(wounded.maxHp * 0.22));
            spawnParticles(wounded.x, wounded.y, 6, e.tint || '#c084fc', 15, 50, 1, 2, 0.25);
          }
          if (d < 240) {
            const aim = Math.atan2(dy, dx);
            state.enemyBullets.push({ x: e.x, y: e.y, vx: Math.cos(aim) * 106, vy: Math.sin(aim) * 106, radius: 3.1, damage: e.damage, life: 2.2, color: e.tint || '#c084fc' });
          }
        }
      } else if (ai === 'w3_sentinel') {
        e.shootTimer -= dt;
        if (d < 140) { mx = 0; my = 0; }
        if (e.shootTimer <= 0 && d < 230) {
          e.shootTimer = 4.2;
          state.lasers.push({ x: e.x, y: e.y, angle: Math.atan2(dy, dx), rotSpeed: 0, warnTimer: 1.05, fireTimer: 0.45, fired: false });
        }
      }

      for (let j = 0; j < state.enemies.length; j++) {
        if (i === j) continue;
        const o = state.enemies[j];
        const sx = e.x - o.x, sy = e.y - o.y;
        const sd = Math.hypot(sx, sy);
        const ms = e.radius + o.radius + 2;
        if (sd > 0 && sd < ms) { const push = (ms - sd) / ms; mx += (sx / sd) * push * 1.3; my += (sy / sd) * push * 1.3; }
      }
      // Smooth obstacle avoidance & tangent sliding (stable per-enemy slideDir prevents jitter)
      if (!e.slideDir) e.slideDir = (e.id % 2 === 0) ? 1 : -1;
      const avoidR = e.radius + 9;
      for (const ob of currentWorld().obstacles) {
        const ocx = clamp(e.x, ob.x, ob.x + ob.w);
        const ocy = clamp(e.y, ob.y, ob.y + ob.h);
        const odx = e.x - ocx, ody = e.y - ocy;
        const od = Math.hypot(odx, ody);
        if (od > 0.01 && od < avoidR) {
          const strength = (avoidR - od) / avoidR;
          const nx = odx / od, ny = ody / od;
          // Push outward from obstacle surface
          mx += nx * strength * 1.35;
          my += ny * strength * 1.35;
          // Slide tangentially around the obstacle with a persistent side per enemy
          const tx = -ny * e.slideDir, ty = nx * e.slideDir;
          mx += tx * strength * 1.75;
          my += ty * strength * 1.75;
        }
      }
      // Anti-stuck detector: if chasing and barely moving, pick a side slide briefly
      if (e.prevX === undefined) { e.prevX = e.x; e.prevY = e.y; e.stuckTimer = 0; }
      const moved = Math.hypot(e.x - e.prevX, e.y - e.prevY);
      e.prevX = e.x; e.prevY = e.y;
      if (moved < e.speed * dt * 0.2 && d > 28) {
        e.stuckTimer = (e.stuckTimer || 0) + dt;
        if (e.stuckTimer > 0.18) {
          if (!e.slideDir) e.slideDir = Math.random() < 0.5 ? 1 : -1;
          mx += -dirY * e.slideDir * 2.2;
          my += dirX * e.slideDir * 2.2;
          if (e.stuckTimer > 0.9) { e.slideDir *= -1; e.stuckTimer = 0; }
        }
      } else {
        e.stuckTimer = Math.max(0, (e.stuckTimer || 0) - dt * 2);
      }
      const ml = Math.hypot(mx, my) || 1;
      let slowMult = 1;
      if (e.chillTimer > 0 && p.frostLv > 0) slowMult -= (p.frostLv === 1 ? 0.15 : p.frostLv === 2 ? 0.22 : 0.30);
      if (e.auraSlowTimer > 0) slowMult -= 0.15;
      slowMult = Math.max(0.55, slowMult);
      e.vx = e.vx * 0.8 + (mx / ml) * e.speed * slowMult * 0.2;
      e.vy = e.vy * 0.8 + (my / ml) * e.speed * slowMult * 0.2;
      e.x += e.vx * dt; e.y += e.vy * dt;
      e.angle = Math.atan2(dy, dx);
      e.animTimer += dt * 10;
      resolveObstacles(e);
    }

    if (e.type !== 'egg' && e.type !== 'ember_corpse' && !(e.isBoss && (e.stunned || e.aiState === 'blinkOut' || e.aiState === 'phaseIn')) && dist(p.x, p.y, e.x, e.y) < p.radius + e.radius - 1) {
      damagePlayer(e.damage, e.isBoss ? `Contacto: ${e.name}` : `Contacto: ${e.type}`);
    }
  }

  if (activeBoss) updateBossHUD(activeBoss);
  else bossBarContainer.classList.add('hidden');

  // Boss Clones
  for (let i = state.bossClones.length - 1; i >= 0; i--) {
    state.bossClones[i].life -= dt;
    if (state.bossClones[i].life <= 0) state.bossClones.splice(i, 1);
  }

  // WoW Raid Mechanic Zone
  if (state.raidZone) {
    const rz = state.raidZone;
    rz.timer -= dt;
    const boss = state.enemies.find((e) => e.isBoss);
    if (rz.mode === 'break_shield') {
      if (p.markedTimer > 0 && dist(p.x, p.y, rz.x, rz.y) <= rz.radius + 6) {
        p.markedTimer = 0; state.raidZone = null;
        window.sound.playPhaseBreak(); addShake(9); state.screenFlash = 0.18; spawnShockwave(rz.x, rz.y, 90, rz.color);
        if (boss) {
          boss.shieldActive = false; boss.stunned = true; boss.stunTimer = 2.0;
          boss.hp = Math.max(1, boss.hp - Math.round(boss.maxHp * 0.15));
          spawnFloatingText(boss.x, boss.y - 16, '¡ESCUDO ROTO!', '#ffd147', true);
        }
        showBanner('¡ESCUDO DESTRUIDO!', '¡Jefe aturdido y vulnerable!', 1.8);
      } else if (rz.timer <= 0) {
        state.raidZone = null;
        window.sound.playExplosion(); addShake(10);
        if (boss) {
          boss.shieldActive = false;
          // Real penalty for ignoring the mechanic: boss heals +18% of bar & fires radial nova!
          boss.hp = Math.min(boss.maxHp, boss.hp + Math.round(boss.maxHp * 0.18));
          spawnShockwave(boss.x, boss.y, 100, '#ff3859');
          spawnFloatingText(boss.x, boss.y - 16, '¡+18% CURACIÓN!', '#ff595e', true, 1.3);
          for (let k = 0; k < 12; k++) {
            const a = (Math.PI * 2 * k) / 12;
            state.enemyBullets.push({ x: boss.x, y: boss.y, vx: Math.cos(a) * 125, vy: Math.sin(a) * 125, radius: 3.8, damage: Math.round(22 * currentWorld().dmgMult), life: 2.6, color: '#ff3859' });
          }
        }
        if (p.markedTimer > 0) { p.markedTimer = 0; damagePlayer(Math.round(28 * currentWorld().dmgMult), 'Coraza no neutralizada'); }
        showBanner('¡CORAZA DETONADA!', 'El jefe se curó y lanzó una nova', 1.8);
      }
    } else if (rz.mode === 'soak') {
      if (dist(p.x, p.y, rz.x, rz.y) <= rz.radius + 4) rz.soakTime = (rz.soakTime || 0) + dt;
      else rz.soakTime = Math.max(0, (rz.soakTime || 0) - dt * 0.5);
      if ((rz.soakTime || 0) >= 0.55) {
        state.raidZone = null;
        window.sound.playHeal(); spawnShockwave(rz.x, rz.y, 60, rz.color);
        if (boss) {
          boss.stunned = true; boss.stunTimer = 1.4;
          boss.hp = Math.max(1, boss.hp - Math.round(boss.maxHp * 0.08));
          spawnFloatingText(boss.x, boss.y - 16, '¡SELLO ABSORBIDO!', rz.color, true);
        }
      } else if (rz.timer <= 0) {
        state.raidZone = null;
        window.sound.playExplosion(); addShake(8); spawnShockwave(rz.x, rz.y, 90, rz.color);
        for (let k = 0; k < 14; k++) {
          const a = (Math.PI * 2 * k) / 14;
          state.enemyBullets.push({ x: rz.x, y: rz.y, vx: Math.cos(a) * 120, vy: Math.sin(a) * 120, radius: 3.6, damage: Math.round(20 * currentWorld().dmgMult), life: 2.5, color: rz.color });
        }
      }
    }
  }

  // Lasers
  for (let i = state.lasers.length - 1; i >= 0; i--) {
    const ls = state.lasers[i];
    if (ls.warnTimer > 0) {
      ls.warnTimer -= dt;
      if (ls.warnTimer <= 0) { ls.fired = true; window.sound.playLaser(); addShake(3.5); }
    } else {
      ls.fireTimer -= dt;
      ls.angle += (ls.rotSpeed || 0) * dt;
      const cosA = Math.cos(ls.angle), sinA = Math.sin(ls.angle);
      const rx = p.x - ls.x, ry = p.y - ls.y;
      const proj = rx * cosA + ry * sinA;
      const perp = Math.abs(rx * -sinA + ry * cosA);
      if (proj > 0 && perp < p.radius + 4) {
        damagePlayer(Math.round(17 * currentWorld().dmgMult), 'Láser de Jefe');
      }
      if (ls.fireTimer <= 0) state.lasers.splice(i, 1);
    }
  }

  // Pickups (corazones con imán rápido cuando te acercas + talento Atracción)
  const magnetRadius = 88 * (1 + (save.talents.magnet || 0) * 0.15);
  for (let i = state.pickups.length - 1; i >= 0; i--) {
    const pk = state.pickups[i];
    pk.life -= dt; pk.bobPhase += dt * 6;
    if (pk.life <= 0) { state.pickups.splice(i, 1); continue; }
    const pd = dist(p.x, p.y, pk.x, pk.y);
    if (pd < magnetRadius && p.hp < p.maxHp) {
      const norm = clamp(1 - pd / magnetRadius, 0, 1);
      const pull = 175 + norm * norm * 190;
      const step = Math.min(pd, pull * dt);
      pk.x += ((p.x - pk.x) / (pd || 1)) * step;
      pk.y += ((p.y - pk.y) / (pd || 1)) * step;
    }
    if (pd < p.radius + 11) {
      if (p.hp < p.maxHp) {
        spawnShockwave(pk.x, pk.y, 16, '#4ade80');
        healPlayer(pk.heal);
        state.pickups.splice(i, 1);
      }
    }
  }

  // FX
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vx *= 0.9; pt.vy *= 0.9; pt.life -= dt;
    if (pt.life <= 0) state.particles.splice(i, 1);
  }
  for (let i = state.afterimages.length - 1; i >= 0; i--) {
    state.afterimages[i].life -= dt;
    if (state.afterimages[i].life <= 0) state.afterimages.splice(i, 1);
  }
  for (let i = state.shockwaves.length - 1; i >= 0; i--) {
    const sw = state.shockwaves[i];
    sw.life -= dt;
    sw.radius = 5 + (sw.maxRadius - 5) * (1 - sw.life / sw.maxLife);
    if (sw.life <= 0) state.shockwaves.splice(i, 1);
  }
  for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
    const ft = state.floatingTexts[i];
    ft.y += ft.vy * dt; ft.life -= dt;
    if (ft.life <= 0) state.floatingTexts.splice(i, 1);
  }
  for (let i = state.lightningArcs.length - 1; i >= 0; i--) {
    state.lightningArcs[i].life -= dt;
    if (state.lightningArcs[i].life <= 0) state.lightningArcs.splice(i, 1);
  }

  if (state.bossTestMode && state.colossus) {
    updateColossus(dt, p);
  }

  // Stage Complete Check
  if (!state.bossTestMode && state.spawnQueue.length === 0 && state.enemies.length === 0) {
    const stg = state.stageInWorld;
    const isFinal = stg === ROOMS_PER_WORLD;
    const isSubBoss = stg === 5 || stg === 10 || stg === 15;
    const isUpgradeRoom = [2, 4, 6, 8, 12, 14, 16, 18].includes(stg);

    if (isFinal) {
      if (!state.startedEndless) triggerEndScreen(true);
      else openUpgradeModal(true);
    } else if (isSubBoss || isUpgradeRoom) {
      openUpgradeModal(isSubBoss);
    } else {
      // Odd normal room: quick breather heal + auto-advance in 0.85s
      if (state.stageClearDelay <= 0) {
        state.stageClearDelay = 0.85;
        healPlayer(8, true);
        showBanner('¡SALA DESPEJADA!', 'Avanzando a la siguiente sala...', 0.8);
      } else {
        state.stageClearDelay -= dt;
        if (state.stageClearDelay <= 0) advanceToNextStage();
      }
    }
  }

  updateHUD(dt);
}

function updateBossHUD(boss) {
  bossBarContainer.classList.remove('hidden');
  bossNameEl.textContent = boss.name;
  const mins = Math.floor(state.bossElapsed / 60);
  const secs = Math.floor(state.bossElapsed % 60);
  const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  bossMetaEl.textContent = boss.stunned
    ? `ATURDIDO (${Math.ceil(boss.stunTimer)}S) • ¡ATACA!`
    : `FASE ${boss.phase}/${boss.totalBars} • ${timeStr}`;

  const curColor = BAR_COLORS[(boss.barsLeft - 1) % BAR_COLORS.length];
  const nextColor = boss.barsLeft > 1 ? BAR_COLORS[(boss.barsLeft - 2) % BAR_COLORS.length] : '#1c0810';
  bossFill.style.background = curColor;
  bossFill.style.width = `${Math.max(0, (boss.hp / boss.maxHp) * 100)}%`;
  bossUnderfill.style.background = nextColor;

  if (bossPipsEl.childElementCount !== boss.totalBars || bossPipsEl.dataset.left !== String(boss.barsLeft)) {
    bossPipsEl.dataset.left = String(boss.barsLeft);
    bossPipsEl.innerHTML = '';
    for (let i = 0; i < boss.totalBars; i++) {
      const pip = document.createElement('div');
      pip.className = 'boss-pip' + (i >= boss.barsLeft ? ' empty' : '');
      if (i < boss.barsLeft) pip.style.background = BAR_COLORS[i % BAR_COLORS.length];
      bossPipsEl.appendChild(pip);
    }
  }
}

const hudCache = {
  hpW: '', hpT: '', dashW: '', dashT: '',
  wLbl: '', wName: '', left: '', score: '',
  comboAct: false, comboT: '', fadeTimer: 0,
};

function updateHUD(dt = 0.016) {
  const p = state.player;
  if (!p) return;
  const hpW = `${(p.hp / p.maxHp) * 100}%`;
  const hpT = `${Math.ceil(p.hp)} / ${p.maxHp}`;
  if (hudCache.hpW !== hpW) {
    hudCache.hpW = hpW;
    hpFill.style.width = hpW;
    if (hpTrail) hpTrail.style.width = hpW;
  }
  if (hudCache.hpT !== hpT) { hudCache.hpT = hpT; hpText.textContent = hpT; }
  const lowHpEnabled = typeof userSettings === 'undefined' || userSettings.lowHpFx !== false;
  if (lowHpVignette) lowHpVignette.classList.toggle('active', lowHpEnabled && state.mode === 'playing' && (p.hp / p.maxHp) <= 0.30);

  const dashPct = p.dashTimer <= 0 ? 100 : (1 - p.dashTimer / p.dashCooldown) * 100;
  const dashW = `${dashPct}%`;
  const dashT = p.dashTimer <= 0 ? 'LISTO' : `${p.dashTimer.toFixed(1)}S`;
  if (hudCache.dashW !== dashW) { hudCache.dashW = dashW; dashFill.style.width = dashW; }
  if (hudCache.dashT !== dashT) { hudCache.dashT = dashT; dashText.textContent = dashT; }

  if (overdriveFill && overdriveText && overdriveCol) {
    const streak = p.noHitStreak || 0;
    const pct = p.frenzyActive ? 100 : Math.min(100, Math.round((streak / 50) * 100));
    const odW = `${pct}%`;
    const odT = p.frenzyActive ? '¡FRENESÍ!' : `${streak}/50`;
    if (hudCache.odW !== odW) { hudCache.odW = odW; overdriveFill.style.width = odW; }
    if (hudCache.odT !== odT) { hudCache.odT = odT; overdriveText.textContent = odT; }
    overdriveCol.classList.toggle('ready', false);
    overdriveCol.classList.toggle('active', !!p.frenzyActive);
  }

  if (hudAegisBadge) hudAegisBadge.classList.toggle('hidden', !p.hasAegis || !p.aegisReady);

  const w = currentWorld();
  const displayWorld = state.endlessLoop * PLAYABLE_WORLDS.length + state.worldIdx + 1;
  const wLbl = `NV.${totalStageNumber()} (${displayWorld}-${state.stageInWorld})`;
  const wName = w.rooms[state.stageInWorld - 1] || w.name;
  const left = `QUEDAN: ${state.enemies.length + state.spawnQueue.length}`;
  const score = String(state.score).padStart(6, '0');

  if (hudCache.wLbl !== wLbl) { hudCache.wLbl = wLbl; worldLabel.textContent = wLbl; }
  if (hudCache.wName !== wName) { hudCache.wName = wName; worldNameEl.textContent = wName; }
  if (hudCache.left !== left) { hudCache.left = left; enemiesLeftEl.textContent = left; }
  if (hudCache.score !== score) { hudCache.score = score; scoreText.textContent = score; }

  const comboAct = state.combo >= 3;
  if (hudCache.comboAct !== comboAct) { hudCache.comboAct = comboAct; comboBox.classList.toggle('active', comboAct); }
  if (comboAct) {
    const mult = Math.min(5, 1 + Math.floor(state.combo / 5));
    const cT = `${state.combo}x (M${mult})`;
    if (hudCache.comboT !== cT) { hudCache.comboT = cT; comboText.textContent = cT; }
  }

  if (state.mode === 'playing') {
    hudCache.fadeTimer -= dt;
    if (hudCache.fadeTimer <= 0) {
      hudCache.fadeTimer = 0.09;
      const cRect = canvas.getBoundingClientRect();
      const px = cRect.left + (p.x / W) * cRect.width;
      const py = cRect.top + (p.y / H) * cRect.height;
      const pad = 26;
      if (hudBottomCenter) {
        const bRect = hudBottomCenter.getBoundingClientRect();
        hudBottomCenter.classList.toggle('hud-faded', px >= bRect.left - pad && px <= bRect.right + pad && py >= bRect.top - pad && py <= bRect.bottom + pad);
      }
      if (hudTopCenter) {
        const tRect = hudTopCenter.getBoundingClientRect();
        hudTopCenter.classList.toggle('hud-faded', px >= tRect.left - pad && px <= tRect.right + pad && py >= tRect.top - pad && py <= tRect.bottom + pad);
      }
    }
  }
}

