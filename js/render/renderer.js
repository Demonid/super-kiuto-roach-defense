// ---- 32-BIT HD RENDERER ----
const bgCache = {};
const ambientMotes = Array.from({ length: 56 }, () => ({
  x: rand(WALL + 4, W - WALL - 4),
  y: rand(WALL + 4, H - WALL - 4),
  vx: rand(-9, 9),
  vy: rand(-16, -4),
  size: rand(0.9, 2.3),
  phase: rand(0, Math.PI * 2),
  sway: rand(2, 7),
}));

function activeTheme() {
  return (typeof userSettings !== 'undefined' && userSettings.theme) ? userSettings.theme : 'christmas';
}

function drawSeasonalHat(x, y, scale = 1, time = 0) {
  const th = activeTheme();
  if (th === 'classic') return;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  if (th === 'christmas') {
    // Santa Hat with white fur trim & pom-pom
    ctx.fillStyle = '#d91e36';
    ctx.beginPath();
    ctx.moveTo(-7, 2);
    ctx.lineTo(7, 2);
    ctx.lineTo(3, -8);
    ctx.lineTo(-4, -3);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ff4257';
    ctx.beginPath();
    ctx.moveTo(-5, 1);
    ctx.lineTo(2, 1);
    ctx.lineTo(2, -7);
    ctx.closePath();
    ctx.fill();
    // White fur trim
    ctx.fillStyle = '#f8f9ff';
    ctx.fillRect(-8, 0.5, 16, 3.2);
    // Floppy tail & pom-pom
    const bob = Math.sin(time * 4) * 0.8;
    ctx.fillStyle = '#c81930';
    ctx.fillRect(2, -8, 5, 3);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(8, -5.5 + bob, 2.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (th === 'halloween') {
    // Purple Witch Hat with gold buckle
    ctx.fillStyle = '#2d154a';
    ctx.fillRect(-9, 1, 18, 2.6);
    ctx.fillStyle = '#4b1f82';
    ctx.beginPath();
    ctx.moveTo(-6, 1.5);
    ctx.lineTo(6, 1.5);
    ctx.lineTo(1, -10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd147';
    ctx.fillRect(-5.5, -1.5, 11, 2);
    ctx.fillStyle = '#fff5b0';
    ctx.fillRect(-1.5, -1.8, 3, 2.6);
  } else if (th === 'spring') {
    // Flower Crown
    ctx.fillStyle = '#4ea855';
    ctx.fillRect(-7, 0, 14, 2.2);
    const cols = ['#ff85be', '#ffd147', '#ffffff', '#ff85be'];
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = cols[i];
      ctx.beginPath();
      ctx.arc(-5 + i * 3.4, -0.5, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (th === 'neon') {
    // Glowing Cyber Crown
    ctx.strokeStyle = '#52ffea';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-7, 1.5);
    ctx.lineTo(-5, -4);
    ctx.lineTo(0, -1);
    ctx.lineTo(5, -4);
    ctx.lineTo(7, 1.5);
    ctx.stroke();
    ctx.fillStyle = '#ff52d9';
    ctx.fillRect(-1.2, -3.2, 2.4, 2.4);
  }
  ctx.restore();
}

function drawXmasTree(x, y, s, time, glowsOn) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 10, 9, 3, 0, 0, Math.PI * 2); ctx.fill();
  // Trunk
  ctx.fillStyle = '#5e3720';
  ctx.fillRect(-2, 4, 4, 6);
  // Layers
  ctx.fillStyle = '#195e36';
  ctx.beginPath(); ctx.moveTo(-10, 5); ctx.lineTo(10, 5); ctx.lineTo(0, -6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#237a46';
  ctx.beginPath(); ctx.moveTo(-8, -1); ctx.lineTo(8, -1); ctx.lineTo(0, -11); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2e9658';
  ctx.beginPath(); ctx.moveTo(-6, -6); ctx.lineTo(6, -6); ctx.lineTo(0, -15); ctx.closePath(); ctx.fill();
  // Twinkling ornaments
  const orn = [[-4, 2, '#ff4d5a'], [4, 2, '#ffd147'], [0, -2, '#60d5ff'], [-3, -6, '#ffd147'], [3, -6, '#ff4d5a']];
  for (let i = 0; i < orn.length; i++) {
    const [ox, oy, oc] = orn[i];
    const p = 0.55 + Math.sin(time * 4 + i * 1.4) * 0.45;
    ctx.globalAlpha = 0.65 + p * 0.35;
    ctx.fillStyle = oc;
    ctx.fillRect(ox - 1, oy - 1, 2, 2);
  }
  ctx.globalAlpha = 1;
  // Glowing Star topper
  if (glowsOn) {
    ctx.globalCompositeOperation = 'lighter';
    drawGlow(0, -16, 7, 'rgba(255, 224, 96, 0.48)');
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.fillStyle = '#ffe159';
  ctx.fillRect(-2, -17, 4, 3);
  ctx.fillRect(-1, -18, 2, 5);
  ctx.restore();
}

function drawGiftBox(x, y, bodyCol, ribbonCol, s = 1) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.fillRect(-4, 3, 9, 2.2);
  ctx.fillStyle = bodyCol;
  ctx.fillRect(-4, -3, 8, 7);
  ctx.fillStyle = ribbonCol;
  ctx.fillRect(-1, -3, 2, 7);
  ctx.fillRect(-4, -0.5, 8, 1.6);
  ctx.fillRect(-2.5, -5, 2, 2);
  ctx.fillRect(0.5, -5, 2, 2);
  ctx.restore();
}

function drawPumpkin(x, y, s, time, glowsOn) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  const f = 0.72 + Math.sin(time * 7 + x) * 0.28;
  if (glowsOn) {
    ctx.globalCompositeOperation = 'lighter';
    drawGlow(0, 0, 12, `rgba(255, 140, 30, ${0.28 * f})`);
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 5, 7, 2.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3e6e2d'; ctx.fillRect(-1, -7, 2, 3);
  ctx.fillStyle = '#e86a17';
  ctx.beginPath(); ctx.ellipse(0, 0, 6.5, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = `rgba(255, 232, 96, ${0.7 + f * 0.3})`;
  ctx.fillRect(-3.2, -2, 2, 2);
  ctx.fillRect(1.2, -2, 2, 2);
  ctx.fillRect(-2.5, 1.5, 5, 1.5);
  ctx.restore();
}

function drawSakuraBush(x, y, s) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.ellipse(0, 5, 9, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5e3726'; ctx.fillRect(-2, 0, 4, 5);
  ctx.fillStyle = '#f48fb1';
  ctx.beginPath(); ctx.arc(-4, -3, 5, 0, Math.PI * 2); ctx.arc(4, -3, 5, 0, Math.PI * 2); ctx.arc(0, -6, 5.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffd6e7';
  ctx.beginPath(); ctx.arc(-2, -6, 2.5, 0, Math.PI * 2); ctx.arc(3, -4, 2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawNeonPylon(x, y, s, time, glowsOn, alt = false) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  const col = alt ? '#ff52d9' : '#52ffea';
  const pulse = 0.65 + Math.sin(time * 4 + (alt ? 2 : 0)) * 0.35;
  if (glowsOn) {
    ctx.globalCompositeOperation = 'lighter';
    drawGlow(0, -3, 14, alt ? `rgba(255,82,217,${0.28 * pulse})` : `rgba(82,255,234,${0.28 * pulse})`);
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.fillStyle = '#1b1d36';
  ctx.beginPath(); ctx.moveTo(-4, 6); ctx.lineTo(4, 6); ctx.lineTo(2, -9); ctx.lineTo(0, -12); ctx.lineTo(-2, -9); ctx.closePath(); ctx.fill();
  ctx.fillStyle = col;
  ctx.globalAlpha = 0.75 + pulse * 0.25;
  ctx.fillRect(-1, -8, 2, 12);
  ctx.restore();
}

function drawSnowman(x, y, s, time) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(s, s);
  const bob = Math.sin(time * 2.5 + x) * 0.4;
  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.beginPath(); ctx.ellipse(0, 7, 7, 2.5, 0, 0, Math.PI * 2); ctx.fill();
  // Bottom, middle, head snowballs
  ctx.fillStyle = '#e8f4ff';
  ctx.beginPath(); ctx.arc(0, 3, 5.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f4f9ff';
  ctx.beginPath(); ctx.arc(0, -2.5 + bob * 0.5, 3.8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(0, -7 + bob, 2.9, 0, Math.PI * 2); ctx.fill();
  // Red scarf
  ctx.fillStyle = '#e63946';
  ctx.fillRect(-3.5, -5.2 + bob * 0.7, 7, 1.8);
  ctx.fillRect(1.5, -5.2 + bob * 0.7, 1.8, 4.2);
  // Eyes & carrot nose
  ctx.fillStyle = '#182036';
  ctx.fillRect(-1.5, -8.2 + bob, 1, 1);
  ctx.fillRect(0.6, -8.2 + bob, 1, 1);
  ctx.fillStyle = '#ff8c24';
  ctx.fillRect(0, -7.2 + bob, 2.8, 1);
  // Tiny coal buttons
  ctx.fillStyle = '#182036';
  ctx.fillRect(-0.5, -2.8, 1, 1);
  ctx.fillRect(-0.5, -0.6, 1, 1);
  ctx.restore();
}

function drawMiniGhost(x, y, s, time, phase) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y + Math.sin(time * 2.2 + phase) * 5));
  ctx.scale(s, s);
  ctx.globalAlpha = 0.72 + Math.sin(time * 3 + phase) * 0.14;
  ctx.fillStyle = '#e8f0ff';
  ctx.beginPath();
  ctx.arc(0, -2, 5, Math.PI, 0);
  ctx.lineTo(5, 4); ctx.lineTo(2, 2); ctx.lineTo(0, 4); ctx.lineTo(-2, 2); ctx.lineTo(-5, 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1a1030';
  ctx.fillRect(-2.2, -3, 1.5, 2);
  ctx.fillRect(0.8, -3, 1.5, 2);
  ctx.restore();
}

function drawSeasonalProps(time, isTitle = false) {
  const th = activeTheme();
  if (th === 'classic') return;
  const glowsOn = typeof userSettings === 'undefined' || userSettings.glows !== false;

  if (isTitle) {
    if (th === 'christmas') {
      drawXmasTree(34, 232, 1.45, time, glowsOn);
      drawGiftBox(56, 240, '#d91e36', '#ffd147', 1.15);
      drawGiftBox(16, 242, '#1f7a44', '#ff4d5a', 1.0);
      drawSnowman(138, 237, 1.28, time);
      drawXmasTree(446, 232, 1.45, time, glowsOn);
      drawGiftBox(424, 240, '#1f7a44', '#ffd147', 1.15);
      drawGiftBox(462, 242, '#d91e36', '#ffffff', 0.95);
      drawSnowman(368, 237, 1.28, time + 1.5);
    } else if (th === 'halloween') {
      drawPumpkin(32, 236, 1.5, time, glowsOn);
      drawPumpkin(58, 242, 1.05, time + 1, glowsOn);
      drawPumpkin(448, 236, 1.5, time + 2, glowsOn);
      drawMiniGhost(140, 128, 1.2, time, 0);
      drawMiniGhost(350, 118, 1.1, time, 2.2);
    } else if (th === 'spring') {
      drawSakuraBush(34, 236, 1.5);
      drawSakuraBush(446, 236, 1.5);
    } else if (th === 'neon') {
      drawNeonPylon(30, 238, 1.45, time, glowsOn, false);
      drawNeonPylon(450, 238, 1.45, time, glowsOn, true);
    }
    return;
  }

  // In-game perimeter / corner props (purely decorative, non-blocking)
  if (th === 'christmas') {
    drawXmasTree(32, 34, 1.0, time, glowsOn);
    drawGiftBox(47, 40, '#d91e36', '#ffd147', 0.85);
    drawXmasTree(W - 32, 34, 1.0, time, glowsOn);
    drawGiftBox(W - 47, 40, '#1f7a44', '#ffd147', 0.85);
    drawGiftBox(30, H - 30, '#d91e36', '#ffffff', 0.85);
    drawGiftBox(W - 30, H - 30, '#1f7a44', '#ff4d5a', 0.85);
  } else if (th === 'halloween') {
    drawPumpkin(32, 32, 1.0, time, glowsOn);
    drawPumpkin(W - 32, 32, 1.0, time + 1.5, glowsOn);
    drawPumpkin(32, H - 28, 0.9, time + 3, glowsOn);
    drawPumpkin(W - 32, H - 28, 0.9, time + 4.5, glowsOn);
  } else if (th === 'spring') {
    drawSakuraBush(32, 32, 1.0);
    drawSakuraBush(W - 32, 32, 1.0);
    drawSakuraBush(32, H - 30, 0.9);
    drawSakuraBush(W - 32, H - 30, 0.9);
  } else if (th === 'neon') {
    drawNeonPylon(30, 34, 1.0, time, glowsOn, false);
    drawNeonPylon(W - 30, 34, 1.0, time, glowsOn, true);
    drawNeonPylon(30, H - 30, 0.9, time, glowsOn, true);
    drawNeonPylon(W - 30, H - 30, 0.9, time, glowsOn, false);
  }
}

function drawThemeOverlays(time, isTitle = false) {
  const th = activeTheme();
  const glowsOn = typeof userSettings === 'undefined' || userSettings.glows !== false;
  const partsOn = typeof userSettings === 'undefined' || userSettings.particles !== false;

  // Festive top lights garland (Christmas theme)
  if (th === 'christmas') {
    const colors = ['#ff4d5a', '#4ade80', '#ffd147', '#60d5ff'];
    const yBase = isTitle ? 7 : 6;
    ctx.save();
    ctx.strokeStyle = 'rgba(20, 48, 28, 0.72)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 24) {
      const sag = Math.sin((x / 24) * Math.PI) * 0;
      const y = yBase + Math.abs(Math.sin(x * 0.06)) * 4 + sag;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    for (let i = 0; i < 20; i++) {
      const lx = 12 + i * 24;
      const ly = yBase + Math.abs(Math.sin(lx * 0.06)) * 4;
      const col = colors[i % colors.length];
      const pulse = 0.65 + Math.sin(time * 3.5 + i * 0.9) * 0.35;
      if (glowsOn) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = pulse * 0.34;
        drawGlow(lx, ly, 9, col);
        ctx.globalCompositeOperation = 'source-over';
      }
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(lx, ly, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Seasonal ambient particles (falling snow / sakura / spooky embers / neon sparks)
  if (!partsOn) return;
  const spanX = isTitle ? W : (W - WALL * 2);
  const spanY = isTitle ? H : (H - WALL * 2);
  const offX = isTitle ? 0 : WALL;
  const offY = isTitle ? 0 : WALL;

  ctx.save();
  for (let i = 0; i < ambientMotes.length; i++) {
    const mt = ambientMotes[i];
    const dirY = (th === 'christmas' || th === 'spring') ? Math.abs(mt.vy) * 0.95 : mt.vy;
    const mx = ((mt.x + time * mt.vx + Math.sin(time * 1.4 + mt.phase) * mt.sway) % spanX + spanX) % spanX + offX;
    const my = ((mt.y + time * dirY) % spanY + spanY) % spanY + offY;
    const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(time * 2.8 + mt.phase));

    if (th === 'christmas') {
      ctx.globalAlpha = 0.45 + tw * 0.45;
      ctx.fillStyle = i % 7 === 0 ? '#d8f3ff' : '#ffffff';
      ctx.beginPath();
      ctx.arc(mx, my, mt.size * 0.58, 0, Math.PI * 2);
      ctx.fill();
    } else if (th === 'halloween') {
      ctx.globalAlpha = 0.35 + tw * 0.45;
      ctx.fillStyle = i % 3 === 0 ? '#b77aff' : (i % 2 === 0 ? '#ff8826' : '#ffd147');
      ctx.fillRect(mx, my, mt.size * 0.9, mt.size * 0.9);
    } else if (th === 'spring') {
      ctx.globalAlpha = 0.45 + tw * 0.4;
      ctx.fillStyle = i % 3 === 0 ? '#ffe0ee' : '#ff9bc7';
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(time * 1.6 + mt.phase);
      ctx.fillRect(-mt.size * 0.7, -mt.size * 0.35, mt.size * 1.4, mt.size * 0.7);
      ctx.restore();
    } else if (th === 'neon') {
      ctx.globalAlpha = 0.35 + tw * 0.5;
      ctx.fillStyle = i % 2 === 0 ? '#52ffea' : '#ff52d9';
      ctx.fillRect(mx, my, mt.size * 0.85, mt.size * 0.85);
    } else {
      const wId = currentWorld().id;
      const moteColors = { 1: '#fff0c8', 2: '#ffa032', 3: '#b4f5ff', 4: '#9eff7a', 5: '#ffb347', 6: '#ffd97d', 7: '#e879f9', 8: '#fff1b8' };
      ctx.globalAlpha = (wId === 1 ? 0.25 : 0.45) * (0.6 + tw * 0.4);
      ctx.fillStyle = moteColors[wId] || '#fff0c8';
      ctx.fillRect(mx, my, mt.size * 0.85, mt.size * 0.85);
    }
  }
  ctx.restore();
}

function drawGlow(x, y, r, innerCol, outerCol = 'rgba(0,0,0,0)') {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
  grad.addColorStop(0, innerCol);
  grad.addColorStop(1, outerCol);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function buildWorldBgCanvas(w) {
  const c = document.createElement('canvas');
  c.width = W * HD;
  c.height = H * HD;
  const g = c.getContext('2d');
  g.scale(HD, HD);

  if (w.id === 1) {
    // WORLD 1: 32-bit Detailed Hardwood Room + Perimeter Architecture + Floor Storytelling
    g.fillStyle = '#180e0a'; g.fillRect(0, 0, W, H);
    // Outer wall wood panelling & baseboard trim
    g.fillStyle = '#2a1810';
    for (let x = 0; x < W; x += 24) {
      g.fillRect(x, 0, 22, WALL - 2);
      g.fillRect(x, H - WALL + 2, 22, WALL - 2);
    }
    for (let y = WALL; y < H - WALL; y += 22) {
      g.fillRect(0, y, WALL - 2, 20);
      g.fillRect(W - WALL + 2, y, WALL - 2, 20);
    }
    // Wall posters & framed art along top wall border (non-blocking)
    g.fillStyle = '#120b09'; g.fillRect(46, 3, 28, 12); g.fillRect(398, 3, 30, 12);
    g.fillStyle = '#3c5a99'; g.fillRect(48, 5, 24, 8);
    g.fillStyle = '#d9534f'; g.fillRect(400, 5, 26, 8);
    g.fillStyle = '#ffd147'; g.fillRect(52, 7, 16, 2); g.fillRect(404, 7, 18, 2);
    // Mini-fridge / shelf edge on upper-left wall
    g.fillStyle = '#3b4252'; g.fillRect(118, 2, 24, 14);
    g.fillStyle = '#5c677d'; g.fillRect(120, 4, 20, 4);
    g.fillStyle = '#52ffea'; g.fillRect(136, 10, 3, 2);

    // Hardwood planks floor
    g.fillStyle = '#4a3122'; g.fillRect(WALL, WALL, W - WALL * 2, H - WALL * 2);
    for (let y = WALL; y < H - WALL; y += 14) {
      g.fillStyle = ((y / 14) % 2 === 0) ? '#4e3424' : '#442c1e';
      g.fillRect(WALL, y, W - WALL * 2, 14);
      g.fillStyle = 'rgba(20, 10, 5, 0.22)';
      g.fillRect(WALL, y + 13, W - WALL * 2, 1);
      g.fillStyle = 'rgba(255, 220, 180, 0.05)';
      g.fillRect(WALL, y + 1, W - WALL * 2, 1);
      // Subtle wood knots
      if (((y / 14) % 3) === 0) {
        g.fillStyle = 'rgba(30, 14, 6, 0.22)';
        g.beginPath(); g.ellipse(WALL + 44 + ((y * 7) % 320), y + 7, 5, 2, 0, 0, Math.PI * 2); g.fill();
      }
      const off = ((y / 14) % 2) * 32;
      for (let x = WALL + 28 + off; x < W - WALL; x += 64) {
        g.fillStyle = 'rgba(18, 9, 4, 0.35)';
        g.fillRect(x, y, 1, 14);
        g.fillStyle = 'rgba(15, 8, 4, 0.5)';
        g.fillRect(x - 3, y + 3, 1, 1);
        g.fillRect(x - 3, y + 10, 1, 1);
      }
    }
    // Subtle floor stains & acid drips (non-blocking)
    g.fillStyle = 'rgba(24, 12, 8, 0.22)';
    g.beginPath(); g.ellipse(98, 72, 14, 9, 0.3, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(394, 182, 16, 10, -0.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(120, 190, 45, 0.14)';
    g.beginPath(); g.ellipse(382, 74, 11, 7, 0.4, 0, Math.PI * 2); g.fill();

    // Floor cables & power strip from desk
    g.strokeStyle = '#151820'; g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(298, 44); g.quadraticCurveTo(324, 52, 336, 36); g.lineTo(348, WALL + 2); g.stroke();
    g.beginPath(); g.moveTo(182, 44); g.quadraticCurveTo(162, 54, 152, 32); g.stroke();
    g.fillStyle = '#252936'; g.fillRect(338, 22, 16, 6);
    g.fillStyle = '#ff4d4d'; g.fillRect(340, 24, 2, 2);

    // Translucent gaming chair mat under desk
    g.fillStyle = 'rgba(30, 44, 62, 0.28)';
    g.fillRect(202, 50, 76, 30);
    g.strokeStyle = 'rgba(140, 220, 255, 0.16)'; g.lineWidth = 1;
    g.strokeRect(202, 50, 76, 30);

    // Bedside welcome mat (near bed)
    g.fillStyle = '#3b4a5e'; g.fillRect(94, 210, 28, 34);
    g.strokeStyle = '#8aa1bd'; g.lineWidth = 1; g.strokeRect(96, 212, 24, 30);

    // Ornate 32-bit woven rug with fringes, corner ornaments & inner diamond filigree
    g.fillStyle = 'rgba(0,0,0,0.32)'; g.fillRect(131, 89, 222, 116);
    g.fillStyle = '#5e2320'; g.fillRect(130, 88, 220, 114);
    g.fillStyle = '#85352e'; g.fillRect(134, 92, 212, 106);
    g.strokeStyle = '#e0a958'; g.lineWidth = 1.5; g.strokeRect(137, 95, 206, 100);
    g.strokeStyle = '#ffd17a'; g.lineWidth = 0.8; g.strokeRect(141, 99, 198, 92);
    // Corner floral squares on rug
    g.fillStyle = '#e0a958';
    for (const [rx, ry] of [[144, 102], [330, 102], [144, 182], [330, 182]]) {
      g.fillRect(rx, ry, 6, 6);
      g.fillStyle = '#5c1f1c'; g.fillRect(rx + 2, ry + 2, 2, 2);
      g.fillStyle = '#e0a958';
    }
    // Center medallion
    g.fillStyle = '#5c1f1c';
    g.beginPath(); g.moveTo(240, 118); g.lineTo(272, 145); g.lineTo(240, 172); g.lineTo(208, 145); g.closePath(); g.fill();
    g.strokeStyle = '#e0a958'; g.stroke();
    g.strokeStyle = 'rgba(255, 209, 122, 0.45)';
    g.beginPath(); g.moveTo(240, 126); g.lineTo(262, 145); g.lineTo(240, 164); g.lineTo(218, 145); g.closePath(); g.stroke();
    // Fringes
    g.fillStyle = '#e6d3b3';
    for (let fy = 91; fy < 199; fy += 4) { g.fillRect(127, fy, 3, 1.5); g.fillRect(350, fy, 3, 1.5); }

    // Subtle corner cobwebs
    g.strokeStyle = 'rgba(235, 235, 245, 0.14)'; g.lineWidth = 0.7;
    for (const [cx, cy, sx, sy] of [[WALL + 1, WALL + 1, 1, 1], [W - WALL - 1, WALL + 1, -1, 1], [W - WALL - 1, H - WALL - 1, -1, -1]]) {
      for (const r of [8, 14, 20]) {
        g.beginPath();
        g.moveTo(cx, cy + sy * r);
        g.quadraticCurveTo(cx + sx * r * 0.45, cy + sy * r * 0.45, cx + sx * r, cy);
        g.stroke();
      }
    }
  } else if (w.id === 2) {
    // WORLD 2: 32-bit Soulslike Carved Obsidian Flagstones, Lava Veins & Wall Braziers
    g.fillStyle = '#120706'; g.fillRect(0, 0, W, H);
    // Gothic crenellated outer wall masonry
    g.fillStyle = '#24100d';
    for (let x = 0; x < W; x += 20) {
      g.fillRect(x + 1, 1, 18, WALL - 3);
      g.fillRect(x + 1, H - WALL + 2, 18, WALL - 3);
    }
    for (let y = WALL; y < H - WALL; y += 20) {
      g.fillRect(1, y + 1, WALL - 3, 18);
      g.fillRect(W - WALL + 2, y + 1, WALL - 3, 18);
    }
    // Hanging iron chains on top wall trim
    g.strokeStyle = '#5a4642'; g.lineWidth = 1.2;
    for (const cx of [64, 176, 304, 416]) {
      g.beginPath(); g.moveTo(cx, 3); g.lineTo(cx, WALL - 2); g.stroke();
      g.fillStyle = '#78625d'; g.fillRect(cx - 2, 6, 4, 3); g.fillRect(cx - 2, 11, 4, 3);
    }

    const tile = 20;
    for (let y = WALL; y < H - WALL; y += tile) {
      for (let x = WALL; x < W - WALL; x += tile) {
        const hash = ((x * 37 + y * 17) % 11) - 5;
        const r = 42 + hash * 1.5, gr = 23 + hash * 0.8, b = 22 + hash * 0.8;
        g.fillStyle = `rgb(${r},${gr},${b})`;
        g.fillRect(x, y, tile, tile);
        // 32-bit stone bevel
        g.fillStyle = 'rgba(255, 190, 150, 0.08)'; g.fillRect(x + 1, y + 1, tile - 2, 1); g.fillRect(x + 1, y + 1, 1, tile - 2);
        g.fillStyle = 'rgba(0, 0, 0, 0.35)'; g.fillRect(x, y + tile - 1, tile, 1); g.fillRect(x + tile - 1, y, 1, tile);
        // Occasional cracked stone lines
        if ((x * 13 + y * 7) % 19 === 0) {
          g.strokeStyle = 'rgba(10, 4, 3, 0.45)'; g.lineWidth = 0.8;
          g.beginPath(); g.moveTo(x + 3, y + 4); g.lineTo(x + 10, y + 11); g.lineTo(x + 16, y + 9); g.stroke();
        }
      }
    }
    // Scorched ash drifts
    g.fillStyle = 'rgba(18, 12, 12, 0.35)';
    for (const [ax, ay, ar] of [[72, 66, 18], [402, 74, 20], [76, 206, 22], [406, 202, 18]]) {
      g.beginPath(); g.ellipse(ax, ay, ar, ar * 0.65, 0.2, 0, Math.PI * 2); g.fill();
    }
    // Branching glowing magma fissures (subtle so bullets stay crystal clear)
    const drawCrack = (pts) => {
      g.strokeStyle = 'rgba(255, 84, 20, 0.45)'; g.lineWidth = 3;
      g.beginPath(); pts.forEach(([px, py], i) => (i === 0 ? g.moveTo(px, py) : g.lineTo(px, py))); g.stroke();
      g.strokeStyle = 'rgba(255, 210, 95, 0.65)'; g.lineWidth = 0.9; g.stroke();
    };
    drawCrack([[WALL + 12, H / 2], [148, H / 2 - 20], [240, H / 2 + 10], [340, H / 2 - 16], [W - WALL - 12, H / 2]]);
    drawCrack([[240, H / 2 + 10], [228, 188], [246, H - WALL - 10]]);
    drawCrack([[240, H / 2 + 10], [252, 74], [234, WALL + 10]]);

    // Carved central Soulslike Ash & Sun Medallion
    g.strokeStyle = 'rgba(255, 140, 50, 0.24)'; g.lineWidth = 1.4;
    g.beginPath(); g.arc(W / 2, H / 2, 34, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(W / 2, H / 2, 26, 0, Math.PI * 2); g.stroke();
    for (let k = 0; k < 8; k++) {
      const a = (Math.PI * 2 * k) / 8;
      g.beginPath();
      g.moveTo(W / 2 + Math.cos(a) * 26, H / 2 + Math.sin(a) * 26);
      g.lineTo(W / 2 + Math.cos(a) * 38, H / 2 + Math.sin(a) * 38);
      g.stroke();
    }
    // 4 Corner Wall Braziers (embedded in non-walkable wall border)
    for (const [bx, by] of [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]]) {
      g.fillStyle = '#3a1b14'; g.fillRect(bx - 5, by - 5, 10, 10);
      g.fillStyle = '#ff7b29'; g.fillRect(bx - 3, by - 3, 6, 6);
      g.fillStyle = '#fff0a8'; g.fillRect(bx - 1.5, by - 1.5, 3, 3);
    }
  } else if (w.id === 4) {
    // WORLD 4: Swamp & Spore Bog (mossy flagstones, emerald acid veins, glowing spore mounds)
    g.fillStyle = '#07120c'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#142a1e';
    for (let x = 0; x < W; x += 24) { g.fillRect(x + 1, 1, 22, WALL - 3); g.fillRect(x + 1, H - WALL + 2, 22, WALL - 3); }
    for (let y = WALL; y < H - WALL; y += 22) { g.fillRect(1, y + 1, WALL - 3, 20); g.fillRect(W - WALL + 2, y + 1, WALL - 3, 20); }
    const tile = 20;
    for (let y = WALL; y < H - WALL; y += tile) {
      for (let x = WALL; x < W - WALL; x += tile) {
        const hash = ((x * 31 + y * 19) % 9) - 4;
        g.fillStyle = `rgb(${22 + hash},${42 + hash * 1.6},${29 + hash})`;
        g.fillRect(x, y, tile, tile);
        g.fillStyle = 'rgba(130, 235, 110, 0.08)'; g.fillRect(x + 1, y + 1, tile - 2, 1); g.fillRect(x + 1, y + 1, 1, tile - 2);
        g.fillStyle = 'rgba(4, 12, 8, 0.38)'; g.fillRect(x, y + tile - 1, tile, 1); g.fillRect(x + tile - 1, y, 1, tile);
      }
    }
    // Glowing toxic bog pools (decorative)
    g.fillStyle = 'rgba(92, 214, 72, 0.16)';
    for (const [bx, by, br] of [[92, 148, 28], [W - 94, 144, 26], [240, 128, 36]]) {
      g.beginPath(); g.ellipse(bx, by, br, br * 0.58, 0, 0, Math.PI * 2); g.fill();
    }
    for (const [bx, by] of [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]]) {
      g.fillStyle = '#183824'; g.fillRect(bx - 5, by - 5, 10, 10);
      g.fillStyle = '#7dff6b'; g.fillRect(bx - 2.5, by - 2.5, 5, 5);
    }
  } else if (w.id === 5) {
    // WORLD 5: Obsidian Forge (riveted industrial steel plates & molten bronze channels)
    g.fillStyle = '#0d090a'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#241b1e';
    for (let x = 0; x < W; x += 24) { g.fillRect(x + 1, 1, 22, WALL - 3); g.fillRect(x + 1, H - WALL + 2, 22, WALL - 3); }
    for (let y = WALL; y < H - WALL; y += 22) { g.fillRect(1, y + 1, WALL - 3, 20); g.fillRect(W - WALL + 2, y + 1, WALL - 3, 20); }
    const tile = 24;
    for (let y = WALL; y < H - WALL; y += tile) {
      for (let x = WALL; x < W - WALL; x += tile) {
        const hash = ((x * 17 + y * 23) % 7) - 3;
        g.fillStyle = `rgb(${38 + hash},${31 + hash},${36 + hash})`;
        g.fillRect(x, y, tile, tile);
        g.fillStyle = 'rgba(255, 185, 110, 0.08)'; g.fillRect(x + 1, y + 1, tile - 2, 1);
        g.fillStyle = 'rgba(0, 0, 0, 0.42)'; g.fillRect(x, y + tile - 1, tile, 1); g.fillRect(x + tile - 1, y, 1, tile);
        g.fillStyle = '#5c4b52'; g.fillRect(x + 3, y + 3, 1.5, 1.5); g.fillRect(x + tile - 4.5, y + tile - 4.5, 1.5, 1.5);
      }
    }
    // Molten brass channels
    g.strokeStyle = 'rgba(255, 140, 42, 0.34)'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(WALL + 10, H / 2); g.lineTo(W - WALL - 10, H / 2); g.stroke();
    g.beginPath(); g.moveTo(W / 2, WALL + 10); g.lineTo(W / 2, H - WALL - 10); g.stroke();
    for (const [bx, by] of [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]]) {
      g.fillStyle = '#3d241c'; g.fillRect(bx - 5, by - 5, 10, 10);
      g.fillStyle = '#ff9f1c'; g.fillRect(bx - 2.5, by - 2.5, 5, 5);
    }
  } else if (w.id === 6) {
    // WORLD 6: Eclipse Citadel (deep twilight marble & golden solar rings)
    g.fillStyle = '#090814'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#1b1630';
    for (let x = 0; x < W; x += 24) { g.fillRect(x + 1, 1, 22, WALL - 3); g.fillRect(x + 1, H - WALL + 2, 22, WALL - 3); }
    for (let y = WALL; y < H - WALL; y += 22) { g.fillRect(1, y + 1, WALL - 3, 20); g.fillRect(W - WALL + 2, y + 1, WALL - 3, 20); }
    const tile = 20;
    for (let y = WALL; y < H - WALL; y += tile) {
      for (let x = WALL; x < W - WALL; x += tile) {
        const hash = ((x * 23 + y * 17) % 9) - 4;
        g.fillStyle = `rgb(${26 + hash},${22 + hash},${42 + hash * 1.4})`;
        g.fillRect(x, y, tile, tile);
        g.fillStyle = 'rgba(255, 210, 110, 0.08)'; g.fillRect(x + 1, y + 1, tile - 2, 1); g.fillRect(x + 1, y + 1, 1, tile - 2);
        g.fillStyle = 'rgba(6, 4, 16, 0.42)'; g.fillRect(x, y + tile - 1, tile, 1); g.fillRect(x + tile - 1, y, 1, tile);
      }
    }
    // Solar eclipse floor ring
    g.strokeStyle = 'rgba(255, 204, 92, 0.34)'; g.lineWidth = 2;
    g.beginPath(); g.arc(W / 2, H / 2, 48, 0, Math.PI * 2); g.stroke();
    g.fillStyle = 'rgba(10, 8, 22, 0.55)';
    g.beginPath(); g.arc(W / 2, H / 2, 34, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(255, 178, 64, 0.25)'; g.lineWidth = 1;
    g.beginPath(); g.arc(W / 2, H / 2, 36, 0, Math.PI * 2); g.stroke();
    for (const [bx, by] of [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]]) {
      g.fillStyle = '#2d2045'; g.fillRect(bx - 5, by - 5, 10, 10);
      g.fillStyle = '#ffd166'; g.fillRect(bx - 2.5, by - 2.5, 5, 5);
    }
  } else if (w.id === 7) {
    // WORLD 7: Stellar Abyss (cosmic slate, star flecks & magenta-cyan nebula veins)
    g.fillStyle = '#050614'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#141236';
    for (let x = 0; x < W; x += 24) { g.fillRect(x + 1, 1, 22, WALL - 3); g.fillRect(x + 1, H - WALL + 2, 22, WALL - 3); }
    for (let y = WALL; y < H - WALL; y += 22) { g.fillRect(1, y + 1, WALL - 3, 20); g.fillRect(W - WALL + 2, y + 1, WALL - 3, 20); }
    const tile = 20;
    for (let y = WALL; y < H - WALL; y += tile) {
      for (let x = WALL; x < W - WALL; x += tile) {
        const hash = ((x * 31 + y * 13) % 9) - 4;
        g.fillStyle = `rgb(${15 + hash},${17 + hash},${40 + hash * 1.6})`;
        g.fillRect(x, y, tile, tile);
        g.fillStyle = 'rgba(180, 110, 255, 0.08)'; g.fillRect(x + 1, y + 1, tile - 2, 1);
        g.fillStyle = 'rgba(2, 4, 14, 0.45)'; g.fillRect(x, y + tile - 1, tile, 1);
        if ((x * 7 + y * 11) % 13 === 0) {
          g.fillStyle = (x + y) % 2 === 0 ? 'rgba(255, 110, 220, 0.55)' : 'rgba(90, 240, 255, 0.55)';
          g.fillRect(x + 8, y + 8, 1.5, 1.5);
        }
      }
    }
    // Nebula swirl ribbons
    g.strokeStyle = 'rgba(217, 70, 239, 0.24)'; g.lineWidth = 4;
    g.beginPath(); g.arc(W / 2, H / 2, 62, 0.2, 2.2); g.stroke();
    g.strokeStyle = 'rgba(82, 255, 234, 0.22)'; g.lineWidth = 3;
    g.beginPath(); g.arc(W / 2, H / 2, 48, 3.2, 5.4); g.stroke();
    for (const [bx, by] of [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]]) {
      g.fillStyle = '#20184a'; g.fillRect(bx - 5, by - 5, 10, 10);
      g.fillStyle = '#d946ef'; g.fillRect(bx - 2.5, by - 2.5, 5, 5);
    }
  } else if (w.id === 8) {
    // WORLD 8: Destiny Summit (ivory-crimson-gold sanctum flagstones & radiant mandala)
    g.fillStyle = '#140c16'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#33202a';
    for (let x = 0; x < W; x += 24) { g.fillRect(x + 1, 1, 22, WALL - 3); g.fillRect(x + 1, H - WALL + 2, 22, WALL - 3); }
    for (let y = WALL; y < H - WALL; y += 22) { g.fillRect(1, y + 1, WALL - 3, 20); g.fillRect(W - WALL + 2, y + 1, WALL - 3, 20); }
    const tile = 20;
    for (let y = WALL; y < H - WALL; y += tile) {
      for (let x = WALL; x < W - WALL; x += tile) {
        const hash = ((x * 19 + y * 29) % 9) - 4;
        g.fillStyle = `rgb(${54 + hash},${42 + hash},${50 + hash})`;
        g.fillRect(x, y, tile, tile);
        g.fillStyle = 'rgba(255, 228, 165, 0.12)'; g.fillRect(x + 1, y + 1, tile - 2, 1); g.fillRect(x + 1, y + 1, 1, tile - 2);
        g.fillStyle = 'rgba(18, 8, 18, 0.36)'; g.fillRect(x, y + tile - 1, tile, 1); g.fillRect(x + tile - 1, y, 1, tile);
      }
    }
    // Radiant gold mandala
    g.strokeStyle = 'rgba(255, 214, 102, 0.36)'; g.lineWidth = 1.6;
    g.beginPath(); g.arc(W / 2, H / 2, 52, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(W / 2, H / 2, 32, 0, Math.PI * 2); g.stroke();
    for (let k = 0; k < 12; k++) {
      const a = (Math.PI * 2 * k) / 12;
      g.beginPath(); g.moveTo(W / 2 + Math.cos(a) * 32, H / 2 + Math.sin(a) * 32); g.lineTo(W / 2 + Math.cos(a) * 52, H / 2 + Math.sin(a) * 52); g.stroke();
    }
    for (const [bx, by] of [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]]) {
      g.fillStyle = '#4a2b1c'; g.fillRect(bx - 5, by - 5, 10, 10);
      g.fillStyle = '#ffe17d'; g.fillRect(bx - 2.5, by - 2.5, 5, 5);
    }
  } else {
    // WORLD 3: Frost Runestone, Magic Conduits & Crystal Trim
    g.fillStyle = '#07111e'; g.fillRect(0, 0, W, H);
    // Carved ice-fortress outer border blocks
    g.fillStyle = '#11253d';
    for (let x = 0; x < W; x += 24) {
      g.fillRect(x + 1, 1, 22, WALL - 3);
      g.fillRect(x + 1, H - WALL + 2, 22, WALL - 3);
    }
    for (let y = WALL; y < H - WALL; y += 22) {
      g.fillRect(1, y + 1, WALL - 3, 20);
      g.fillRect(W - WALL + 2, y + 1, WALL - 3, 20);
    }
    // Frozen banners along top wall
    for (const bx of [56, 152, 328, 424]) {
      g.fillStyle = '#2c1b4d'; g.fillRect(bx - 6, 3, 12, 13);
      g.fillStyle = '#52ffea'; g.fillRect(bx - 4, 5, 8, 2); g.fillRect(bx - 1, 7, 2, 6);
    }

    const tile = 20;
    for (let y = WALL; y < H - WALL; y += tile) {
      for (let x = WALL; x < W - WALL; x += tile) {
        const hash = ((x * 29 + y * 13) % 9) - 4;
        g.fillStyle = `rgb(${24 + hash},${46 + hash * 1.5},${72 + hash * 2})`;
        g.fillRect(x, y, tile, tile);
        g.fillStyle = 'rgba(130, 240, 255, 0.12)'; g.fillRect(x + 1, y + 1, tile - 2, 1); g.fillRect(x + 1, y + 1, 1, tile - 2);
        g.fillStyle = 'rgba(4, 10, 22, 0.4)'; g.fillRect(x, y + tile - 1, tile, 1); g.fillRect(x + tile - 1, y, 1, tile);
        if ((x + y) % 40 === 0) {
          g.fillStyle = 'rgba(180, 250, 255, 0.06)';
          g.beginPath(); g.moveTo(x + 2, y + tile - 2); g.lineTo(x + tile - 2, y + 2); g.lineTo(x + tile - 2, y + 6); g.lineTo(x + 6, y + tile - 2); g.fill();
        }
      }
    }
    // Arcane frost conduits connecting central circle to the room quadrants
    g.strokeStyle = 'rgba(82, 255, 234, 0.2)'; g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(WALL + 14, H / 2); g.lineTo(W / 2 - 54, H / 2);
    g.moveTo(W / 2 + 54, H / 2); g.lineTo(W - WALL - 14, H / 2);
    g.moveTo(W / 2, WALL + 14); g.lineTo(W / 2, H / 2 - 54);
    g.moveTo(W / 2, H / 2 + 54); g.lineTo(W / 2, H - WALL - 14);
    g.stroke();

    // Quadrant frost crystal inlays (flat floor mosaics)
    g.strokeStyle = 'rgba(160, 120, 255, 0.22)'; g.lineWidth = 1;
    for (const [qx, qy] of [[76, 62], [404, 62], [76, 208], [404, 208]]) {
      g.beginPath(); g.moveTo(qx, qy - 11); g.lineTo(qx + 11, qy); g.lineTo(qx, qy + 11); g.lineTo(qx - 11, qy); g.closePath(); g.stroke();
      g.fillStyle = 'rgba(82, 255, 234, 0.14)'; g.fill();
    }

    // Etched central runic summoning circle
    g.strokeStyle = 'rgba(82, 255, 234, 0.34)'; g.lineWidth = 1.5;
    g.beginPath(); g.arc(W / 2, H / 2, 54, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(W / 2, H / 2, 44, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = 'rgba(180, 120, 255, 0.24)'; g.lineWidth = 1;
    g.beginPath(); g.arc(W / 2, H / 2, 24, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = 'rgba(82, 255, 234, 0.32)';
    for (let k = 0; k < 8; k++) {
      const a = (Math.PI * 2 * k) / 8;
      g.beginPath(); g.moveTo(W / 2 + Math.cos(a) * 44, H / 2 + Math.sin(a) * 44); g.lineTo(W / 2 + Math.cos(a) * 54, H / 2 + Math.sin(a) * 54); g.stroke();
    }
    // 4 Corner Void/Frost Obelisks in wall border
    for (const [bx, by] of [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]]) {
      g.fillStyle = '#183654'; g.fillRect(bx - 5, by - 5, 10, 10);
      g.fillStyle = '#52ffea'; g.fillRect(bx - 2.5, by - 2.5, 5, 5);
      g.fillStyle = '#ffffff'; g.fillRect(bx - 1, by - 1, 2, 2);
    }
  }

  // 32-bit Beveled 3D Walls & Inner Wall Shadow
  g.strokeStyle = w.id === 1 ? '#8a5d40'
    : w.id === 2 ? '#b84220'
    : w.id === 4 ? '#5fb84d'
    : w.id === 5 ? '#d9822b'
    : w.id === 6 ? '#f0c05a'
    : w.id === 7 ? '#b84dff'
    : w.id === 8 ? '#ffd97d'
    : '#58c4e6';
  g.lineWidth = 2;
  g.strokeRect(WALL, WALL, W - WALL * 2, H - WALL * 2);
  g.fillStyle = 'rgba(0,0,0,0.38)';
  g.fillRect(WALL + 1, WALL + 1, W - WALL * 2 - 2, 5);
  g.fillRect(WALL + 1, WALL + 1, 4, H - WALL * 2 - 2);

  // Spawn grates
  for (const sp of SPAWN_POINTS) {
    g.fillStyle = '#070508'; g.fillRect(Math.round(sp.x - 6), Math.round(sp.y - 6), 12, 12);
    g.strokeStyle = '#4a3a35'; g.lineWidth = 1; g.strokeRect(Math.round(sp.x - 6), Math.round(sp.y - 6), 12, 12);
  }

  // Detailed 32-bit HD Obstacles (beveled depth, highlights, rivets, glow)
  for (const ob of w.obstacles) {
    g.fillStyle = 'rgba(0,0,0,0.48)';
    g.beginPath(); g.roundRect(ob.x + 3, ob.y + 5, ob.w, ob.h, 3); g.fill();
    if (ob.type === 'desk') {
      const dg = g.createLinearGradient(ob.x, ob.y, ob.x, ob.y + ob.h);
      dg.addColorStop(0, '#855736'); dg.addColorStop(0.65, '#593621'); dg.addColorStop(1, '#3b2213');
      g.fillStyle = dg; g.beginPath(); g.roundRect(ob.x, ob.y, ob.w, ob.h, 3); g.fill();
      g.strokeStyle = '#241309'; g.lineWidth = 1; g.stroke();
      // Top bevel highlight
      g.fillStyle = 'rgba(255, 224, 184, 0.16)'; g.fillRect(ob.x + 2, ob.y + 1, ob.w - 4, 1.5);
      // Dual Monitors with crisp UI glow screens
      for (const [mx, mc] of [[ob.x + 14, '#52c4ff'], [ob.x + 70, '#c084fc']]) {
        g.fillStyle = '#12151f'; g.beginPath(); g.roundRect(mx, ob.y + 2.5, 44, 9, 1.5); g.fill();
        g.fillStyle = mc; g.fillRect(mx + 2, ob.y + 4.5, 40, 5);
        g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(mx + 4, ob.y + 5.5, 16, 1.2);
      }
      // Desk mat, RGB Keyboard & glowing mouse
      g.fillStyle = '#191d28'; g.beginPath(); g.roundRect(ob.x + 36, ob.y + 14, 52, 9.5, 1.5); g.fill();
      const rgb = g.createLinearGradient(ob.x + 40, 0, ob.x + 74, 0);
      rgb.addColorStop(0, '#ff3859'); rgb.addColorStop(0.5, '#ffd147'); rgb.addColorStop(1, '#52ffea');
      g.fillStyle = rgb; g.fillRect(ob.x + 40, ob.y + 16.5, 34, 3);
      g.fillStyle = '#52ffea'; g.beginPath(); g.arc(ob.x + 81, ob.y + 18.5, 2.2, 0, Math.PI * 2); g.fill();
    } else if (ob.type === 'bed') {
      g.fillStyle = '#4f301e'; g.beginPath(); g.roundRect(ob.x, ob.y, ob.w, ob.h, 3); g.fill();
      g.strokeStyle = '#24140b'; g.lineWidth = 1; g.stroke();
      g.fillStyle = '#ece2d5'; g.beginPath(); g.roundRect(ob.x + 3, ob.y + 3, ob.w - 6, ob.h - 6, 2); g.fill();
      const bg = g.createLinearGradient(ob.x, ob.y + 15, ob.x, ob.y + ob.h);
      bg.addColorStop(0, '#5a7ea0'); bg.addColorStop(0.5, '#3b5878'); bg.addColorStop(1, '#263a52');
      g.fillStyle = bg; g.beginPath(); g.roundRect(ob.x + 3, ob.y + 15, ob.w - 6, ob.h - 18, 2); g.fill();
      // Blanket fold highlight & creases
      g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(ob.x + 4, ob.y + 15, ob.w - 8, 2.5);
      g.fillStyle = 'rgba(0,0,0,0.16)'; g.fillRect(ob.x + 12, ob.y + 24, ob.w - 24, 1.5); g.fillRect(ob.x + 18, ob.y + 33, ob.w - 30, 1.5);
      // Dual fluffy pillows
      for (const px of [ob.x + 6, ob.x + 36]) {
        g.fillStyle = 'rgba(0,0,0,0.14)'; g.beginPath(); g.roundRect(px + 1, ob.y + 6.5, 24, 8.5, 3); g.fill();
        g.fillStyle = '#fffaf4'; g.beginPath(); g.roundRect(px, ob.y + 4.5, 24, 8.5, 3); g.fill();
      }
    } else if (ob.type === 'cinderPillar') {
      const pg = g.createLinearGradient(ob.x, ob.y, ob.x + ob.w, ob.y + ob.h);
      pg.addColorStop(0, '#4d221c'); pg.addColorStop(0.55, '#2b100d'); pg.addColorStop(1, '#160706');
      g.fillStyle = pg; g.beginPath(); g.roundRect(ob.x, ob.y, ob.w, ob.h, 4); g.fill();
      g.strokeStyle = '#a0402a'; g.lineWidth = 1.2; g.stroke();
      g.fillStyle = 'rgba(255, 200, 150, 0.14)'; g.fillRect(ob.x + 3, ob.y + 1.5, ob.w - 6, 2);
      // Molten brazier core
      const cg = g.createRadialGradient(ob.x + ob.w / 2, ob.y + ob.h / 2, 1, ob.x + ob.w / 2, ob.y + ob.h / 2, ob.w * 0.36);
      cg.addColorStop(0, '#fff5b0'); cg.addColorStop(0.55, '#ff6b35'); cg.addColorStop(1, '#8c1f14');
      g.fillStyle = cg; g.beginPath(); g.roundRect(ob.x + 6, ob.y + 6, ob.w - 12, ob.h - 12, 3); g.fill();
      // Iron crossbars over magma
      g.strokeStyle = '#240c0a'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(ob.x + ob.w / 2, ob.y + 6); g.lineTo(ob.x + ob.w / 2, ob.y + ob.h - 6); g.stroke();
      g.beginPath(); g.moveTo(ob.x + 6, ob.y + ob.h / 2); g.lineTo(ob.x + ob.w - 6, ob.y + ob.h / 2); g.stroke();
    } else if (ob.type === 'bogLog') {
      const lg = g.createLinearGradient(ob.x, ob.y, ob.x, ob.y + ob.h);
      lg.addColorStop(0, '#4f3a26'); lg.addColorStop(0.65, '#332418'); lg.addColorStop(1, '#1e140d');
      g.fillStyle = lg; g.beginPath(); g.roundRect(ob.x, ob.y, ob.w, ob.h, 5); g.fill();
      g.strokeStyle = '#6ec25a'; g.lineWidth = 1.1; g.stroke();
      g.fillStyle = 'rgba(130, 235, 110, 0.35)'; g.fillRect(ob.x + 4, ob.y + 2, ob.w - 8, 3);
    } else if (ob.type === 'sporePod') {
      const sg = g.createRadialGradient(ob.x + ob.w / 2, ob.y + ob.h / 2, 2, ob.x + ob.w / 2, ob.y + ob.h / 2, ob.w * 0.52);
      sg.addColorStop(0, '#c8ff80'); sg.addColorStop(0.55, '#59b83c'); sg.addColorStop(1, '#1c421a');
      g.fillStyle = sg; g.beginPath(); g.roundRect(ob.x, ob.y, ob.w, ob.h, 6); g.fill();
      g.strokeStyle = '#d4ff96'; g.lineWidth = 1; g.stroke();
    } else if (ob.type === 'anvilBlock') {
      const ag = g.createLinearGradient(ob.x, ob.y, ob.x + ob.w, ob.y + ob.h);
      ag.addColorStop(0, '#5a4d54'); ag.addColorStop(0.5, '#33292e'); ag.addColorStop(1, '#1a1317');
      g.fillStyle = ag; g.beginPath(); g.roundRect(ob.x, ob.y, ob.w, ob.h, 3); g.fill();
      g.strokeStyle = '#ff9f1c'; g.lineWidth = 1.2; g.stroke();
      g.fillStyle = '#ff9f1c'; g.fillRect(ob.x + 7, ob.y + 7, ob.w - 14, ob.h - 14);
      g.fillStyle = '#ffe599'; g.fillRect(ob.x + 10, ob.y + 10, ob.w - 20, ob.h - 20);
    } else if (ob.type === 'eclipseAltar' || ob.type === 'eclipsePillar') {
      const eg = g.createLinearGradient(ob.x, ob.y, ob.x + ob.w, ob.y + ob.h);
      eg.addColorStop(0, '#3b2d59'); eg.addColorStop(0.6, '#1e1633'); eg.addColorStop(1, '#0e0a1a');
      g.fillStyle = eg; g.beginPath(); g.roundRect(ob.x, ob.y, ob.w, ob.h, 4); g.fill();
      g.strokeStyle = '#ffd166'; g.lineWidth = 1.2; g.stroke();
      g.fillStyle = 'rgba(255, 209, 102, 0.38)'; g.fillRect(ob.x + 5, ob.y + ob.h / 2 - 2, ob.w - 10, 4);
    } else if (ob.type === 'starMonolith') {
      const mg = g.createLinearGradient(ob.x, ob.y, ob.x + ob.w, ob.y + ob.h);
      mg.addColorStop(0, '#4d2b80'); mg.addColorStop(0.55, '#22154a'); mg.addColorStop(1, '#0c0824');
      g.fillStyle = mg; g.beginPath(); g.roundRect(ob.x, ob.y, ob.w, ob.h, 4); g.fill();
      g.strokeStyle = '#d946ef'; g.lineWidth = 1.2; g.stroke();
      g.fillStyle = '#52ffea'; g.beginPath(); g.arc(ob.x + ob.w / 2, ob.y + ob.h / 2, 4.5, 0, Math.PI * 2); g.fill();
    } else if (ob.type === 'dawnAltar' || ob.type === 'dawnPillar') {
      const wg = g.createLinearGradient(ob.x, ob.y, ob.x + ob.w, ob.y + ob.h);
      wg.addColorStop(0, '#785a4a'); wg.addColorStop(0.55, '#47302e'); wg.addColorStop(1, '#26181a');
      g.fillStyle = wg; g.beginPath(); g.roundRect(ob.x, ob.y, ob.w, ob.h, 4); g.fill();
      g.strokeStyle = '#ffe17d'; g.lineWidth = 1.3; g.stroke();
      g.fillStyle = 'rgba(255, 235, 160, 0.45)'; g.fillRect(ob.x + 4, ob.y + 3, ob.w - 8, 2.5);
    } else {
      const ig = g.createLinearGradient(ob.x, ob.y, ob.x + ob.w, ob.y + ob.h);
      ig.addColorStop(0, '#72cef5'); ig.addColorStop(0.5, '#2b6b9e'); ig.addColorStop(1, '#102845');
      g.fillStyle = ig; g.beginPath(); g.roundRect(ob.x, ob.y, ob.w, ob.h, 3); g.fill();
      g.strokeStyle = '#b4f4ff'; g.lineWidth = 1.2; g.stroke();
      // Faceted crystalline specular planes
      g.fillStyle = 'rgba(255,255,255,0.38)';
      g.beginPath(); g.moveTo(ob.x + 2, ob.y + 2); g.lineTo(ob.x + ob.w * 0.55, ob.y + 2); g.lineTo(ob.x + 2, ob.y + ob.h * 0.65); g.closePath(); g.fill();
      g.fillStyle = 'rgba(82, 255, 234, 0.25)'; g.fillRect(ob.x + 5, ob.y + ob.h - 5, ob.w - 10, 2);
    }
  }

  // Spectrum Easter Egg in all worlds
  g.font = 'bold 7px "Courier New", monospace';
  g.textAlign = 'center';
  g.fillStyle = 'rgba(255, 255, 255, 0.24)';
  g.fillText('Spectrum', 240, 145);
  g.fillText('Spectrum', 60, 232);
  g.fillText('Spectrum', 420, 48);

  return c;
}

function drawRotatedSprite(spr, x, y, angle, scale = 1, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(angle);
  const div = window.Sprites.is32Bit ? 2 : 1;
  const dw = (spr.width / div) * scale, dh = (spr.height / div) * scale;
  ctx.drawImage(spr, -dw / 2, -dh / 2, dw, dh);
  ctx.restore();
}

function drawWorldBackground() {
  const w = currentWorld();
  if (!bgCache[w.id]) bgCache[w.id] = buildWorldBgCanvas(w);
  ctx.drawImage(bgCache[w.id], 0, 0, W, H);

  // Dynamic world glow pulses (desk RGB / fire braziers / runic circle)
  if (typeof userSettings === 'undefined' || userSettings.glows !== false) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    if (w.id === 1) {
      const rgbPulse = 0.14 + Math.sin(state.time * 2.5) * 0.05;
      drawGlow(240, 38, 52, `rgba(82, 196, 255, ${rgbPulse})`);
      drawGlow(138, 12, 22, `rgba(82, 255, 234, ${rgbPulse * 0.7})`);
      drawGlow(240, 145, 76, `rgba(255, 200, 130, 0.06)`);
    } else if (w.id === 2) {
      const flick = 0.22 + Math.sin(state.time * 8) * 0.06;
      for (const ob of w.obstacles) {
        drawGlow(ob.x + ob.w / 2, ob.y + ob.h / 2, 34, `rgba(255, 130, 30, ${flick})`);
      }
      for (const [bx, by] of [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]]) {
        drawGlow(bx, by, 26, `rgba(255, 110, 25, ${flick * 0.85})`);
      }
    } else if (w.id === 3) {
      const pulse = 0.16 + Math.sin(state.time * 3.5) * 0.06;
      drawGlow(W / 2, H / 2, 62, `rgba(82, 255, 234, ${pulse})`);
      for (const [bx, by] of [[10, 10], [W - 10, 10], [10, H - 10], [W - 10, H - 10]]) {
        drawGlow(bx, by, 24, `rgba(110, 230, 255, ${pulse * 0.9})`);
      }
    } else if (w.id === 6) {
      const pulse = 0.18 + Math.sin(state.time * 3.0) * 0.06;
      drawGlow(W / 2, H / 2, 66, `rgba(255, 204, 92, ${pulse})`);
    } else if (w.id === 7) {
      const pulse = 0.18 + Math.sin(state.time * 4.0) * 0.06;
      drawGlow(W / 2, H / 2, 68, `rgba(217, 70, 239, ${pulse})`);
    } else if (w.id === 8) {
      const pulse = 0.2 + Math.sin(state.time * 2.8) * 0.06;
      drawGlow(W / 2, H / 2, 72, `rgba(255, 224, 128, ${pulse})`);
    }
    ctx.restore();
  }

  // Soft directional drop shadows beneath arena obstacles (depth & grounding)
  const wObs = currentWorld().obstacles;
  if (wObs && wObs.length) {
    ctx.save();
    for (const ob of wObs) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
      ctx.fillRect(ob.x + 3, ob.y + ob.h - 2, ob.w + 2, 7);
      ctx.fillRect(ob.x + ob.w - 1, ob.y + 3, 5, ob.h);
    }
    ctx.restore();
  }

  for (const d of state.decals) {
    ctx.fillStyle = d.color;
    ctx.beginPath(); ctx.ellipse(d.x, d.y, d.r, d.r * 0.72, 0, 0, Math.PI * 2); ctx.fill();
  }
  const cDiv = window.Sprites.is32Bit ? 2 : 1;
  for (const c of clutter) {
    const spr = window.Sprites.clutter[c.type];
    if (spr) ctx.drawImage(spr, Math.round(c.x), Math.round(c.y), spr.width / cDiv, spr.height / cDiv);
  }
  // Lightweight deterministic world-themed ambient atmosphere (zero allocations)
  if (typeof userSettings === 'undefined' || userSettings.particles !== false) {
    const t = state.time || 0;
    const atmoCol = w.id === 1 ? 'rgba(255, 224, 150, 0.22)'
      : w.id === 2 ? 'rgba(255, 132, 48, 0.34)'
      : w.id === 3 ? 'rgba(130, 240, 255, 0.3)'
      : w.id === 4 ? 'rgba(148, 255, 118, 0.28)'
      : w.id === 5 ? 'rgba(255, 168, 62, 0.34)'
      : w.id === 6 ? 'rgba(255, 214, 102, 0.28)'
      : w.id === 7 ? 'rgba(222, 112, 255, 0.3)'
      : 'rgba(255, 232, 148, 0.3)';
    const rise = (w.id === 2 || w.id === 5) ? -14 : (w.id === 3 ? 10 : -7);
    ctx.fillStyle = atmoCol;
    for (let i = 0; i < 14; i++) {
      const sx = WALL + 12 + (((i * 73.1 + t * (6 + (i % 5) * 2.2) + Math.sin(t * 1.1 + i * 1.7) * 9) % (W - WALL * 2 - 24) + (W - WALL * 2 - 24)) % (W - WALL * 2 - 24));
      const sy = WALL + 12 + (((i * 41.7 + t * rise * (0.7 + (i % 4) * 0.18)) % (H - WALL * 2 - 24) + (H - WALL * 2 - 24)) % (H - WALL * 2 - 24));
      const sz = (i % 3 === 0) ? 2 : 1;
      ctx.fillRect(Math.round(sx), Math.round(sy), sz, sz);
    }
  }
}

const coverStars = Array.from({ length: 48 }, () => ({
  x: Math.floor(rand(4, W - 4)), y: Math.floor(rand(4, 130)), phase: rand(0, Math.PI * 2), big: Math.random() < 0.25,
}));

function drawTitleCover() {
  const th = activeTheme();
  ctx.setTransform(HD, 0, 0, HD, 0, 0);
  // Theme-driven Sky Gradient
  const sky = ctx.createLinearGradient(0, 0, 0, 178);
  if (th === 'christmas') {
    sky.addColorStop(0, '#041224');
    sky.addColorStop(0.38, '#0b2d47');
    sky.addColorStop(0.74, '#184b63');
    sky.addColorStop(1, '#2b6b78');
  } else if (th === 'halloween') {
    sky.addColorStop(0, '#090314');
    sky.addColorStop(0.4, '#240b38');
    sky.addColorStop(0.75, '#591a44');
    sky.addColorStop(1, '#b8471e');
  } else if (th === 'spring') {
    sky.addColorStop(0, '#2a183f');
    sky.addColorStop(0.42, '#6e3468');
    sky.addColorStop(0.78, '#c86896');
    sky.addColorStop(1, '#f7b2c4');
  } else if (th === 'neon') {
    sky.addColorStop(0, '#060318');
    sky.addColorStop(0.45, '#1b083f');
    sky.addColorStop(0.8, '#66126e');
    sky.addColorStop(1, '#d92696');
  } else {
    sky.addColorStop(0, '#070617');
    sky.addColorStop(0.38, '#1b1242');
    sky.addColorStop(0.72, '#4d1d54');
    sky.addColorStop(1, '#9c3648');
  }
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 178);

  // Subtle Theme Glow Bands / Aurora Borealis / Synthwave Sun
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  if (th === 'christmas') {
    const aShift = Math.sin(state.time * 0.7) * 18;
    drawGlow(130 + aShift, 48, 95, 'rgba(56, 232, 168, 0.22)');
    drawGlow(290 - aShift, 42, 105, 'rgba(82, 224, 255, 0.18)');
    drawGlow(414, 42, 68, 'rgba(220, 245, 255, 0.28)');
  } else if (th === 'halloween') {
    drawGlow(414, 42, 85, 'rgba(255, 138, 30, 0.42)');
    drawGlow(110, 56, 90, 'rgba(154, 62, 230, 0.22)');
  } else if (th === 'spring') {
    drawGlow(240, 148, 120, 'rgba(255, 188, 212, 0.32)');
    drawGlow(414, 42, 65, 'rgba(255, 240, 215, 0.28)');
  } else if (th === 'neon') {
    drawGlow(240, 160, 120, 'rgba(255, 58, 200, 0.38)');
    drawGlow(90, 52, 90, 'rgba(82, 255, 234, 0.22)');
  } else {
    drawGlow(110, 52, 85, 'rgba(92, 60, 190, 0.16)');
    drawGlow(396, 44, 72, 'rgba(255, 214, 130, 0.34)');
  }
  ctx.restore();

  // Twinkling stars
  for (const s of coverStars) {
    ctx.fillStyle = Math.sin(state.time * 3 + s.phase) > -0.2 ? (th === 'christmas' ? '#e8f9ff' : '#fff5c0') : '#7a75b8';
    ctx.fillRect(s.x, s.y, s.big ? 1.8 : 1, s.big ? 1.8 : 1);
  }

  // Synthwave Horizon Sun (Neon theme, positioned clearly visible above the side horizon) OR Moon
  if (th === 'neon') {
    const sunG = ctx.createLinearGradient(0, 22, 0, 88);
    sunG.addColorStop(0, '#ffe45e');
    sunG.addColorStop(0.55, '#ff5f8a');
    sunG.addColorStop(1, '#c81fd8');
    ctx.fillStyle = sunG;
    ctx.beginPath(); ctx.arc(412, 52, 28, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2d0b4e';
    for (const sy of [52, 59, 65, 71, 76]) ctx.fillRect(382, sy, 60, 2.2);
  } else {
    ctx.fillStyle = th === 'halloween' ? '#ff9d3b' : th === 'christmas' ? '#eef8ff' : '#ffe89e';
    ctx.beginPath(); ctx.arc(414, 42, th === 'halloween' ? 23 : 20, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = th === 'halloween' ? '#cc6618' : th === 'christmas' ? '#bcd6ea' : '#e0be6e';
    ctx.beginPath(); ctx.arc(408, 37, 3.8, 0, Math.PI * 2); ctx.arc(421, 48, 4.6, 0, Math.PI * 2); ctx.arc(418, 33, 2.2, 0, Math.PI * 2); ctx.fill();
  }

  // Far mountain & citadel silhouette layer
  ctx.fillStyle = th === 'christmas' ? '#0e283b' : th === 'spring' ? '#3a2248' : '#1b1133';
  ctx.beginPath();
  ctx.moveTo(0, 178); ctx.lineTo(0, 136); ctx.lineTo(48, 108); ctx.lineTo(96, 134);
  ctx.lineTo(148, 118); ctx.lineTo(240, 126); ctx.lineTo(334, 112); ctx.lineTo(392, 130);
  ctx.lineTo(444, 98); ctx.lineTo(W, 128); ctx.lineTo(W, 178);
  ctx.closePath(); ctx.fill();

  // Mid-ground dark gothic towers (flanking left & right so center stays open)
  ctx.fillStyle = th === 'christmas' ? '#091c2a' : '#110a20';
  ctx.fillRect(0, 144, W, 36);
  ctx.fillRect(14, 92, 74, 58);
  ctx.beginPath(); ctx.moveTo(8, 92); ctx.lineTo(51, 68); ctx.lineTo(94, 92); ctx.closePath(); ctx.fill();
  ctx.fillRect(390, 96, 76, 54);
  ctx.beginPath(); ctx.moveTo(384, 96); ctx.lineTo(428, 70); ctx.lineTo(472, 96); ctx.closePath(); ctx.fill();

  // Snow caps on tower roofs in Christmas theme!
  if (th === 'christmas') {
    ctx.fillStyle = '#e8f5ff';
    ctx.beginPath(); ctx.moveTo(8, 92); ctx.lineTo(51, 68); ctx.lineTo(94, 92); ctx.lineTo(80, 92); ctx.lineTo(51, 75); ctx.lineTo(22, 92); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(384, 96); ctx.lineTo(428, 70); ctx.lineTo(472, 96); ctx.lineTo(458, 96); ctx.lineTo(428, 77); ctx.lineTo(398, 96); ctx.closePath(); ctx.fill();
  }

  // Lit gothic windows on flanking towers
  const winCol = th === 'halloween' ? '#ff881a' : th === 'neon' ? '#ff52d9' : th === 'spring' ? '#ffb3d4' : '#ffd147';
  ctx.fillStyle = winCol;
  for (const [wx, wy] of [[26, 106], [58, 106], [26, 126], [58, 126], [404, 108], [438, 108], [404, 128], [438, 128]]) {
    ctx.fillRect(wx, wy, 9, 11);
    ctx.fillStyle = '#fff5c0'; ctx.fillRect(wx + 2, wy + 2, 5, 3);
    ctx.fillStyle = winCol;
  }

  // Neon SPECTRUM sign cleanly mounted on the LEFT tower
  ctx.fillStyle = '#0a0718'; ctx.fillRect(18, 82, 66, 13);
  ctx.strokeStyle = th === 'christmas' ? '#ff4f64' : th === 'halloween' ? '#ff8c24' : th === 'spring' ? '#ff8dc4' : '#52ffea';
  ctx.lineWidth = 1; ctx.strokeRect(18, 82, 66, 13);
  ctx.font = 'bold 8px "Courier New", monospace'; ctx.textAlign = 'center';
  ctx.fillStyle = Math.floor(state.time * 4) % 2 === 0 ? '#52ffea' : '#ffd147';
  ctx.fillText('SPECTRUM', 51, 91);

  // Perspective 32-bit stone terrace floor (theme-tinted!)
  const floor = ctx.createLinearGradient(0, 174, 0, H);
  if (th === 'christmas') {
    floor.addColorStop(0, '#18364a'); floor.addColorStop(0.45, '#0e2230'); floor.addColorStop(1, '#07121c');
  } else if (th === 'halloween') {
    floor.addColorStop(0, '#33163b'); floor.addColorStop(0.45, '#1d0c24'); floor.addColorStop(1, '#0d0612');
  } else if (th === 'spring') {
    floor.addColorStop(0, '#4a2448'); floor.addColorStop(0.45, '#2b152c'); floor.addColorStop(1, '#140a18');
  } else if (th === 'neon') {
    floor.addColorStop(0, '#2a0d47'); floor.addColorStop(0.45, '#140728'); floor.addColorStop(1, '#080316');
  } else {
    floor.addColorStop(0, '#362147'); floor.addColorStop(0.45, '#1d122d'); floor.addColorStop(1, '#0c0816');
  }
  ctx.fillStyle = floor; ctx.fillRect(0, 174, W, H - 174);
  ctx.strokeStyle = th === 'neon' ? 'rgba(255, 62, 200, 0.32)' : th === 'christmas' ? 'rgba(154, 224, 255, 0.16)' : th === 'halloween' ? 'rgba(255, 140, 38, 0.18)' : th === 'spring' ? 'rgba(255, 174, 212, 0.2)' : 'rgba(255, 160, 110, 0.14)';
  ctx.lineWidth = 1;
  for (let fy = 182; fy < H; fy += 16) {
    ctx.beginPath(); ctx.moveTo(0, fy); ctx.lineTo(W, fy); ctx.stroke();
  }
  for (let fx = -60; fx <= W + 60; fx += 48) {
    ctx.beginPath(); ctx.moveTo(W / 2 + (fx - W / 2) * 0.45, 174); ctx.lineTo(fx, H); ctx.stroke();
  }
  // Soft snowdrifts along the bottom edge in Christmas theme
  if (th === 'christmas') {
    ctx.fillStyle = 'rgba(220, 240, 255, 0.85)';
    ctx.beginPath();
    ctx.moveTo(0, H); ctx.lineTo(0, H - 18);
    ctx.quadraticCurveTo(60, H - 28, 130, H - 16);
    ctx.quadraticCurveTo(220, H - 10, 320, H - 18);
    ctx.quadraticCurveTo(400, H - 28, W, H - 16);
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  }

  // Flanking animated 32-bit bosses & hero showcase on the sides (leaving center clean for UI)
  const bossBob = Math.sin(state.time * 2.4) * 4;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  drawGlow(58, 176 + bossBob, 38, 'rgba(255, 80, 50, 0.28)');
  drawGlow(424, 176 - bossBob, 38, 'rgba(82, 220, 255, 0.28)');
  ctx.restore();
  drawRotatedSprite(window.Sprites.boss4.enraged, 56, 176 + bossBob, 0.22, 2.0, 0.95);
  drawRotatedSprite(window.Sprites.boss5.enraged, 424, 176 - bossBob, Math.PI - 0.22, 2.0, 0.95);
  drawSeasonalHat(56, 149 + bossBob, 1.35, state.time);
  drawSeasonalHat(424, 155 - bossBob, 1.35, state.time + 1);
  drawSeasonalProps(state.time, true);

  // Player's active 3/4 Hero standing on the lower-left foreground terrace!
  if (window.Sprites && window.Sprites.buildCustomHero) {
    try {
      const heroBuilt = window.Sprites.buildCustomHero(getActiveOutfit(save.selectedSkin));
      const hFrame = heroBuilt && heroBuilt.frames ? heroBuilt.frames[[0, 1, 0, 2][Math.floor(state.time * 4) % 4]] : null;
      if (hFrame) {
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath(); ctx.ellipse(98, 242, 12, 4.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.drawImage(hFrame, 98 - 17, 242 - 42, 34, 44);
        drawSeasonalHat(98, 204, 1.05, state.time + 0.5);
        const wSpr = window.Sprites.weapons && window.Sprites.weapons[save.selectedWeapon || 'rifle'];
        if (wSpr) {
          ctx.save();
          ctx.translate(106, 224);
          ctx.rotate(Math.sin(state.time * 2.2) * 0.08 - 0.12);
          ctx.drawImage(wSpr, -3, -6, 24, 12);
          ctx.restore();
        }
      }
    } catch (err) {
      diag.log('ERR', `Cover hero draw: ${err && err.message ? err.message : err}`, 'coverHero', 4000);
    }
  }

  // Seasonal theme overlays & particles on cover (Navidad / Halloween / Primavera / Neón / Clásico)
  drawThemeOverlays(state.time, true);
}

function render() {
  ctx.setTransform(HD, 0, 0, HD, 0, 0);
  if (state.mode === 'menu' || state.mode === 'skin' || state.mode === 'map' || state.mode === 'talents' || state.mode === 'wardrobe') {
    drawTitleCover();
    if (state.mode === 'wardrobe') renderWardrobePreview();
    return;
  }

  ctx.save();
  if (state.shake > 0.2) ctx.translate(rand(-state.shake, state.shake), rand(-state.shake, state.shake));
  drawWorldBackground();

  // Charcos 16-bit SNES con borde oscuro, burbujas animadas y paleta propia para los 8 mundos
  const wId = currentWorld().id;
  const hazPal = {
    1: { edge: '#79a83b', warn: 'rgba(145, 220, 40, 0.2)',  body: '130, 205, 36',  core: '200, 255, 75',  bub: '235, 255, 130' },
    2: { edge: '#ff6b35', warn: 'rgba(255, 110, 30, 0.2)',  body: '220, 68, 20',   core: '255, 165, 40',  bub: '255, 240, 150' },
    3: { edge: '#52ffea', warn: 'rgba(130, 80, 230, 0.2)',  body: '72, 32, 128',   core: '82, 255, 234',  bub: '210, 255, 255' },
    4: { edge: '#7dff6b', warn: 'rgba(125, 255, 107, 0.2)', body: '48, 138, 42',   core: '165, 255, 92',  bub: '220, 255, 170' },
    5: { edge: '#ff9f1c', warn: 'rgba(255, 159, 28, 0.22)', body: '194, 72, 24',   core: '255, 198, 72',  bub: '255, 242, 180' },
    6: { edge: '#ffd166', warn: 'rgba(255, 209, 102, 0.2)', body: '76, 48, 112',   core: '255, 209, 102', bub: '255, 240, 190' },
    7: { edge: '#d946ef', warn: 'rgba(217, 70, 239, 0.22)', body: '86, 26, 126',   core: '217, 70, 239',  bub: '140, 255, 245' },
    8: { edge: '#ffe17d', warn: 'rgba(255, 225, 125, 0.22)',body: '168, 52, 52',   core: '255, 225, 125', bub: '255, 250, 210' },
  }[wId] || { edge: '#79a83b', warn: 'rgba(145, 220, 40, 0.2)', body: '130, 205, 36', core: '200, 255, 75', bub: '235, 255, 130' };
  for (const h of state.hazards) {
    const hx = Math.round(h.x), hy = Math.round(h.y), hr = Math.round(h.radius);
    if (h.armDelay > 0) {
      ctx.save();
      ctx.strokeStyle = Math.floor(state.time * 18) % 2 === 0 ? '#ffd147' : hazPal.edge;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.arc(hx, hy, hr, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = hazPal.warn;
      ctx.fill();
      ctx.restore();
      continue;
    }
    const alpha = Math.min(0.82, (h.life / h.maxLife) * 1.45);
    ctx.fillStyle = `rgba(12, 10, 18, ${alpha * 0.85})`;
    ctx.beginPath(); ctx.arc(hx, hy, hr + 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `rgba(${hazPal.body}, ${alpha})`;
    ctx.beginPath(); ctx.arc(hx, hy, hr, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = `rgba(${hazPal.core}, ${alpha * 0.82})`;
    ctx.beginPath(); ctx.arc(hx, hy, Math.max(3, hr * 0.62), 0, Math.PI * 2); ctx.fill();
    const bOff = Math.sin(state.time * 6 + hx) * 2.5;
    ctx.fillStyle = `rgba(${hazPal.bub}, ${alpha})`;
    ctx.fillRect(Math.round(hx - 4), Math.round(hy - 3 + bOff * 0.5), 3, 2);
    ctx.fillRect(Math.round(hx + 3), Math.round(hy + 2 - bOff * 0.5), 2, 2);
  }

  // Morteros telegrafiados estilo clásico SNES
  for (const m of state.mortars) {
    const pct = 1 - m.timer / m.maxTimer;
    ctx.save();
    ctx.strokeStyle = Math.floor(state.time * 22) % 2 === 0 ? '#ff3859' : m.color;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(Math.round(m.x), Math.round(m.y), Math.round(m.radius), 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = `rgba(255, 56, 89, ${0.15 + pct * 0.45})`;
    ctx.beginPath(); ctx.arc(Math.round(m.x), Math.round(m.y), Math.round(m.radius * pct), 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Dash Mines
  for (const m of state.mines) {
    ctx.fillStyle = '#52ffea';
    ctx.fillRect(Math.round(m.x - 4), Math.round(m.y - 4), 8, 8);
    ctx.strokeStyle = 'rgba(82, 255, 234, 0.35)';
    ctx.beginPath(); ctx.arc(Math.round(m.x), Math.round(m.y), m.radius, 0, Math.PI * 2); ctx.stroke();
  }

  // WoW Raid Mechanic Zone
  if (state.raidZone) {
    const rz = state.raidZone;
    ctx.save();
    ctx.fillStyle = 'rgba(82, 255, 234, 0.16)';
    ctx.beginPath(); ctx.arc(Math.round(rz.x), Math.round(rz.y), rz.radius + Math.sin(state.time * 9) * 2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = rz.color; ctx.lineWidth = 2; ctx.setLineDash([5, 3]);
    ctx.beginPath(); ctx.arc(Math.round(rz.x), Math.round(rz.y), rz.radius, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = 'bold 6px "Courier New", monospace'; ctx.textAlign = 'center';
    ctx.fillStyle = rz.color;
    ctx.fillText(`${rz.label} (${rz.timer.toFixed(1)}s)`, Math.round(rz.x), Math.round(rz.y - rz.radius - 5));
    ctx.restore();
  }

  // Lasers (multi-layer additive bloom + hot white core)
  const glowsEnabled = typeof userSettings === 'undefined' || userSettings.glows !== false;
  for (const ls of state.lasers) {
    const ex = ls.x + Math.cos(ls.angle) * 520, ey = ls.y + Math.sin(ls.angle) * 520;
    ctx.save();
    if (!ls.fired) {
      ctx.strokeStyle = Math.floor(state.time * 18) % 2 === 0 ? 'rgba(255, 60, 120, 0.78)' : 'rgba(82, 255, 234, 0.68)';
      ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(ls.x, ls.y); ctx.lineTo(ex, ey); ctx.stroke();
    } else {
      if (glowsEnabled) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = 'rgba(82, 255, 234, 0.28)'; ctx.lineWidth = 15;
        ctx.beginPath(); ctx.moveTo(ls.x, ls.y); ctx.lineTo(ex, ey); ctx.stroke();
      }
      ctx.strokeStyle = '#52ffea'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(ls.x, ls.y); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(ls.x, ls.y); ctx.lineTo(ex, ey); ctx.stroke();
    }
    ctx.restore();
  }

  // Corazones 16-bit SNES con halo pulsante y sombra de contacto
  for (const pk of state.pickups) {
    if (pk.life < 3 && Math.floor(state.time * 14) % 2 === 0) continue;
    const hx = Math.round(pk.x);
    const hy = Math.round(pk.y + Math.sin(pk.bobPhase) * 1.5);
    // Sombra en el suelo
    ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
    ctx.beginPath(); ctx.ellipse(hx, pk.y + 6, 4.5, 1.8, 0, 0, Math.PI * 2); ctx.fill();
    if (glowsEnabled) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      drawGlow(hx, hy, 12, 'rgba(255, 64, 108, 0.32)');
      ctx.restore();
    }
    // Contorno oscuro
    ctx.fillStyle = '#14080e';
    ctx.fillRect(hx - 4, hy - 3, 9, 5);
    ctx.fillRect(hx - 3, hy - 4, 3, 2);
    ctx.fillRect(hx + 1, hy - 4, 3, 2);
    ctx.fillRect(hx - 3, hy + 2, 7, 2);
    ctx.fillRect(hx - 1, hy + 4, 3, 1);
    // Relleno rojo brillante
    ctx.fillStyle = '#ff3859';
    ctx.fillRect(hx - 3, hy - 3, 2, 2);
    ctx.fillRect(hx + 1, hy - 3, 2, 2);
    ctx.fillRect(hx - 3, hy - 2, 7, 3);
    ctx.fillRect(hx - 2, hy + 1, 5, 2);
    ctx.fillRect(hx - 1, hy + 3, 3, 1);
    // Brillo pixelado
    ctx.fillStyle = '#ffd6e0';
    ctx.fillRect(hx - 2, hy - 2, 1, 1);
  }

  // Triple-layer cinematic Shockwaves & glowing Dash Afterimages
  for (const sw of state.shockwaves) {
    const a = clamp(sw.life / (sw.maxLife || 0.28), 0, 1);
    ctx.save();
    ctx.globalAlpha = a;
    if (glowsEnabled) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = sw.color; ctx.lineWidth = 5 * a;
      ctx.globalAlpha = a * 0.42;
      ctx.beginPath(); ctx.arc(Math.round(sw.x), Math.round(sw.y), Math.round(sw.radius), 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = a;
    }
    ctx.strokeStyle = sw.color; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(Math.round(sw.x), Math.round(sw.y), Math.round(sw.radius), 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.arc(Math.round(sw.x), Math.round(sw.y), Math.max(1, Math.round(sw.radius - 1.5)), 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  for (const ai of state.afterimages) {
    const a = ai.life / ai.maxLife;
    if (glowsEnabled) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      drawGlow(ai.x, ai.y, 14, `rgba(114, 239, 221, ${a * 0.26})`);
      ctx.restore();
    }
    const frames = (window.Sprites.skins[ai.skin] || window.Sprites.skins.kiuto).frames;
    drawRotatedSprite(frames[0], ai.x, ai.y, ai.angle, 1.1, a * 0.48);
  }

  // In-game seasonal props (trees, gifts, pumpkins, sakura, neon pylons)
  drawSeasonalProps(state.time, false);

  // Destructible interactive arena barrels / crystals
  for (const br of (state.barrels || [])) {
    if (br.hitFlash > 0) br.hitFlash = Math.max(0, br.hitFlash - 0.016);
    ctx.fillStyle = 'rgba(0,0,0,0.36)';
    ctx.beginPath(); ctx.ellipse(br.x, br.y + 6, 7, 2.8, 0, 0, Math.PI * 2); ctx.fill();
    if (glowsEnabled) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.28;
      drawGlow(br.x, br.y, 16, br.color);
      ctx.restore();
    }
    ctx.fillStyle = br.hitFlash > 0 ? '#ffffff' : '#181826';
    ctx.beginPath(); ctx.roundRect(br.x - 6, br.y - 7, 12, 14, 3); ctx.fill();
    ctx.strokeStyle = br.color; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = br.color;
    ctx.fillRect(br.x - 3, br.y - 2, 6, 4);
  }

  // Boss clones
  for (const c of state.bossClones) {
    drawRotatedSprite(window.Sprites.boss3.desp, c.x, c.y, c.angle, 1.1, Math.max(0.25, (c.life / c.maxLife) * 0.6));
  }

  if (state.bossTestMode && state.colossus) {
    drawColossus();
  }

  // Enemies & Bosses
  const bossSpriteMap = {
    w1_sub1: window.Sprites.boss1, w1_sub2: window.Sprites.boss2, w1_sub3a: window.Sprites.boss1, w1_sub3b: window.Sprites.boss3, w1_final: window.Sprites.boss3,
    w2_sub1: window.Sprites.boss4, w2_sub2: window.Sprites.boss4, w2_sub3: window.Sprites.boss7, w2_final: window.Sprites.boss4,
    w3_sub1: window.Sprites.boss5, w3_sub2: window.Sprites.boss6, w3_sub3: window.Sprites.boss8, w3_final: window.Sprites.boss5,
    w4_sub1: window.Sprites.boss2, w4_sub2: window.Sprites.boss1, w4_sub3: window.Sprites.boss7, w4_final: window.Sprites.boss3,
    w5_sub1: window.Sprites.boss4, w5_sub2: window.Sprites.boss6, w5_sub3: window.Sprites.boss8, w5_final: window.Sprites.boss4,
    w6_sub1: window.Sprites.boss7, w6_sub2: window.Sprites.boss8, w6_sub3: window.Sprites.boss5, w6_final: window.Sprites.boss8,
    w7_sub1: window.Sprites.boss6, w7_sub2: window.Sprites.boss3, w7_sub3: window.Sprites.boss8, w7_final: window.Sprites.boss5,
    w8_sub1: window.Sprites.boss4, w8_sub2: window.Sprites.boss6, w8_sub3: window.Sprites.boss7, w8_final: window.Sprites.boss5,
  };
  for (const e of state.enemies) {
    if (e.aiState === 'telegraphCharge' || e.aiState === 'telegraph') {
      ctx.save(); ctx.strokeStyle = '#ff3859'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.lineTo(e.x + e.dirX * 150, e.y + e.dirY * 150); ctx.stroke(); ctx.restore();
    }
    if (e.type === 'w1_bomber' && e.aiState === 'fuse') {
      ctx.strokeStyle = '#ff9f1c'; ctx.beginPath(); ctx.arc(Math.round(e.x), Math.round(e.y), 16, 0, Math.PI * 2); ctx.stroke();
    }
    // Layered grounded contact shadow (soft outer + crisp inner core)
    ctx.fillStyle = 'rgba(0,0,0,0.24)';
    ctx.beginPath(); ctx.ellipse(e.x, e.y + e.radius * 0.76, e.radius * 1.24, e.radius * 0.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.38)';
    ctx.beginPath(); ctx.ellipse(e.x, e.y + e.radius * 0.72, e.radius * 0.96, e.radius * 0.36, 0, 0, Math.PI * 2); ctx.fill();
    if (e.isBoss && glowsEnabled) {
      const bPulse = Math.sin(state.time * 4 + (e.x || 0) * 0.02) * 0.5 + 0.5;
      ctx.save();
      ctx.strokeStyle = e.shieldActive ? `rgba(82,255,234,${0.26 + bPulse * 0.22})` : `rgba(255,90,60,${0.2 + bPulse * 0.18})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(e.x, e.y + e.radius * 0.72, e.radius * (1.28 + bPulse * 0.12), e.radius * 0.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalCompositeOperation = 'lighter';
      drawGlow(e.x, e.y, e.radius * 2.1, e.shieldActive ? 'rgba(82,255,234,0.22)' : 'rgba(255,90,60,0.16)');
      ctx.restore();
    }

    if (e.aiState === 'blinkOut' && e.teleportTarget) {
      const tx = e.teleportTarget.x, ty = e.teleportTarget.y;
      const pct = clamp(e.aiTimer / (e.blinkDuration || 0.78), 0, 1);
      ctx.save();
      ctx.strokeStyle = 'rgba(82, 255, 234, 0.85)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.arc(tx, ty, 20, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(217, 70, 239, 0.9)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(tx, ty, 6 + pct * 22, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = `rgba(82, 255, 234, ${0.14 + (1 - pct) * 0.2})`;
      ctx.beginPath(); ctx.arc(tx, ty, 20, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    if (e.isBoss && e.type === 'colossus_core') {
      // Rendered by drawColossus() + festive boss hat!
      drawSeasonalHat(e.x, e.y - e.radius - 1, 1.65, state.time);
    } else if (e.type === 'colossus_limb') {
      // Rendered by drawColossus()
    } else if (e.isBoss) {
      const set = bossSpriteMap[e.type] || window.Sprites.boss1;
      const mainSpr = set.enraged || set.desp || set.normal;
      const spr = e.hitFlash > 0 ? set.flash : (e.aiState === 'spinRoll' && set.curled ? set.curled : (e.barsLeft === 1 ? mainSpr : set.normal));
      const rot = e.aiState === 'spinRoll' ? e.spinAngle : e.angle;
      let alpha = (e.phaseShiftTimer > 0 || e.stunned) && Math.floor(state.time * 18) % 2 === 0 ? 0.55 : 1;
      if (e.aiState === 'blinkOut') alpha = 0.22 + 0.55 * clamp(e.aiTimer / (e.blinkDuration || 0.78), 0, 1);
      else if (e.aiState === 'phaseIn') alpha = 0.35 + 0.65 * (1 - clamp(e.aiTimer / 0.45, 0, 1));
      drawRotatedSprite(spr, e.x, e.y, rot, 1.15, alpha);
      drawSeasonalHat(e.x, e.y - e.radius - 1, 1.1, state.time + e.x * 0.05);
      if (e.shieldActive) {
        ctx.strokeStyle = '#52ffea'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(Math.round(e.x), Math.round(e.y), e.radius + 9, 0, Math.PI * 2); ctx.stroke();
      }
    } else if (e.type === 'egg') {
      drawRotatedSprite(e.hitFlash > 0 ? window.Sprites.eggSac.flash : window.Sprites.eggSac.normal, e.x, e.y, 0, 1 + Math.sin(state.time * 10) * 0.08, 1);
    } else if (e.type === 'ember_corpse') {
      drawRotatedSprite(e.hitFlash > 0 ? window.Sprites.emberPile.flash : window.Sprites.emberPile.normal, e.x, e.y, 0, 1, 1);
    } else {
      if (e.tint && glowsEnabled) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.22;
        drawGlow(e.x, e.y, e.radius * 1.9, e.tint);
        ctx.restore();
      }
      const set = window.Sprites[e.spriteKey] || window.Sprites.runner;
      const frame = e.hitFlash > 0 ? set[2] : set[Math.floor(e.animTimer) % 2];
      const sprScale = e.fromEgg ? 0.85 : (e.radius >= 9 ? 1.25 : e.radius < 5.5 ? 0.8 : 1.0);
      drawRotatedSprite(frame, e.x, e.y, e.angle, sprScale, 1);
    }

    if (!e.isBoss && e.hp < e.maxHp) {
      const bw = Math.round(e.radius * 2.2);
      ctx.fillStyle = '#090a14'; ctx.fillRect(Math.round(e.x - bw / 2), Math.round(e.y - e.radius - 5), bw, 3);
      ctx.fillStyle = '#ff3859'; ctx.fillRect(Math.round(e.x - bw / 2), Math.round(e.y - e.radius - 5), Math.round(bw * Math.max(0, e.hp / e.maxHp)), 3);
    }
    if ((isTouchMobile || cheat.autoAim) && state.mobileTarget === e) {
      const rr = Math.round(e.radius + 4);
      ctx.strokeStyle = '#ffd147'; ctx.lineWidth = 1.5;
      ctx.strokeRect(Math.round(e.x) - rr, Math.round(e.y) - rr, rr * 2, rr * 2);
    }
  }

  // Player
  const p = state.player;
  if (p) {
    const pFrames = (window.Sprites.skins[p.skin] || window.Sprites.skins.kiuto).frames;
    if (p.frenzyActive) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      drawGlow(p.x, p.y, 23 + Math.sin(state.time * 12) * 2.5, 'rgba(255, 56, 89, 0.36)');
      ctx.restore();
      ctx.strokeStyle = '#ff3859'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(Math.round(p.x), Math.round(p.y), 13.5 + Math.sin(state.time * 10) * 1.2, 0, Math.PI * 2); ctx.stroke();
    }
    if (p.chemAura > 0) {
      const auraR = 25 + p.chemAura * 4;
      ctx.save(); ctx.translate(Math.round(p.x), Math.round(p.y));
      ctx.fillStyle = 'rgba(114, 239, 221, 0.1)'; ctx.beginPath(); ctx.arc(0, 0, auraR, 0, Math.PI * 2); ctx.fill();
      ctx.rotate(state.time * 2.4);
      ctx.strokeStyle = p.auraBlockCd <= 0 ? '#72efdd' : '#58a86b'; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.arc(0, 0, auraR, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
    if (p.hasAegis && p.aegisReady) {
      ctx.strokeStyle = 'rgba(82, 255, 234, 0.65)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(Math.round(p.x), Math.round(p.y), 12, 0, Math.PI * 2); ctx.stroke();
    }
    if (p.drones > 0) {
      const dx0 = Math.round(p.x + Math.cos(p.droneAngle) * 20), dy0 = Math.round(p.y + Math.sin(p.droneAngle) * 20);
      ctx.fillStyle = '#090a14'; ctx.fillRect(dx0 - 4, dy0 - 4, 8, 8);
      ctx.fillStyle = '#4895ef'; ctx.fillRect(dx0 - 3, dy0 - 3, 6, 6);
      ctx.fillStyle = '#52ffea'; ctx.fillRect(dx0 - 1, dy0 - 1, 2, 2);
    }
    if (p.orbitals > 0) {
      for (let k = 0; k < p.orbitals; k++) {
        const a = p.orbitalAngle + (Math.PI * 2 * k) / p.orbitals;
        ctx.drawImage(window.Sprites.clutter.can, Math.round(p.x + Math.cos(a) * 26) - 3, Math.round(p.y + Math.sin(a) * 26) - 3);
      }
    }
    if (p.markedTimer > 0) {
      ctx.strokeStyle = '#ff9f1c'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(Math.round(p.x), Math.round(p.y), 16 + Math.sin(state.time * 12) * 2, 0, Math.PI * 2); ctx.stroke();
      ctx.font = 'bold 6px "Courier New", monospace'; ctx.textAlign = 'center'; ctx.fillStyle = '#ffd147';
      ctx.fillText(`¡MARCA ${p.markedTimer.toFixed(1)}s!`, Math.round(p.x), Math.round(p.y - 19));
    }
    if (p.roomShield > 0) {
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(p.x, p.y + 1, 11.5 + Math.sin(state.time * 7) * 0.7, 0, Math.PI * 2); ctx.stroke();
    }

    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath(); ctx.ellipse(p.x, p.y + 7.5, 7.5, 3.2, 0, 0, Math.PI * 2); ctx.fill();
    const alpha = p.invulnTimer > 0 && p.dashActiveTimer <= 0 && Math.floor(state.time * 24) % 2 === 0 ? 0.45 : 1;
    const customHero = window.Sprites.buildCustomHero ? window.Sprites.buildCustomHero(getActiveOutfit(p.skin)) : { frames: pFrames };
    const facingLeft = Math.cos(p.angle) < 0;
    const walkCycle = [1, 0, 2, 0];
    const heroFrame = p.isMoving ? customHero.frames[walkCycle[Math.floor(p.walkPhase) % 4]] : customHero.frames[0];
    const hW = 19, hH = 24.5;
    const recoilX = Math.cos(p.angle) * p.recoil * 0.65;
    const recoilY = Math.sin(p.angle) * p.recoil * 0.65;

    // 3/4 Perspective Hero (upright, flips left/right toward aim, never spins 360°)
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(p.x - recoilX, p.y - recoilY);
    if (p.dashActiveTimer > 0) ctx.rotate(facingLeft ? -0.18 : 0.18);
    if (facingLeft) ctx.scale(-1, 1);
    ctx.drawImage(heroFrame, -hW / 2, -hH + 8.5, hW, hH);
    drawSeasonalHat(0, -15.5, 0.72, state.time);
    ctx.restore();

    // Separate 32-bit Weapon rotating 360° toward aim (flips cleanly when aiming left)
    const wSpr = window.Sprites.weapons && window.Sprites.weapons[p.weaponId || 'rifle'];
    if (wSpr) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x + (facingLeft ? -3 : 3) - recoilX * 1.4, p.y - 1 - recoilY * 1.4);
      ctx.rotate(p.angle);
      if (facingLeft) ctx.scale(1, -1);
      ctx.drawImage(wSpr, -3, -4.5, 16, 8);
      ctx.restore();
    }
    if (p.muzzleFlash > 0) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      drawGlow(p.x + Math.cos(p.angle) * 14, p.y - 1 + Math.sin(p.angle) * 14, 14, 'rgba(255, 245, 160, 0.75)');
      ctx.restore();
    }

    // Subtle diegetic dash-ready ground ring under player
    if (p.dashTimer <= 0 && p.dashActiveTimer <= 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(114, 239, 221, 0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y + 7.5, 9.5 + Math.sin(state.time * 5) * 0.6, 4.1, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    // Dash ready flash ring (subtle crisp feedback when dash finishes recharging)
    if (state.dashReadyFlash > 0) {
      const f = state.dashReadyFlash / 0.35;
      ctx.save();
      ctx.globalAlpha = f * 0.7;
      ctx.strokeStyle = '#72efdd';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius + 3 + (1 - f) * 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    // Mini HP & Dash bars under player
    const bx = Math.round(p.x - 10), by = Math.round(p.y + 10);
    const hpR = Math.max(0, p.hp / p.maxHp);
    ctx.fillStyle = '#090a14'; ctx.fillRect(bx - 1, by - 1, 22, 4);
    ctx.fillStyle = hpR > 0.35 ? '#4ade80' : '#ff3859'; ctx.fillRect(bx, by, Math.round(20 * hpR), 2);
    const dR = p.dashTimer <= 0 ? 1 : (1 - p.dashTimer / p.dashCooldown);
    ctx.fillStyle = '#090a14'; ctx.fillRect(bx - 1, by + 3, 22, 3);
    ctx.fillStyle = dR >= 1 ? '#72efdd' : '#3a86ff'; ctx.fillRect(bx, by + 4, Math.round(20 * dR), 1);
  }

  // Multi-segment jagged glowing Lightning Arcs
  for (const arc of state.lightningArcs) {
    const mx1 = arc.x1 + (arc.x2 - arc.x1) * 0.33 + rand(-5, 5);
    const my1 = arc.y1 + (arc.y2 - arc.y1) * 0.33 + rand(-5, 5);
    const mx2 = arc.x1 + (arc.x2 - arc.x1) * 0.67 + rand(-5, 5);
    const my2 = arc.y1 + (arc.y2 - arc.y1) * 0.67 + rand(-5, 5);
    ctx.save();
    if (glowsEnabled) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = 'rgba(82, 255, 234, 0.45)'; ctx.lineWidth = 4.6;
      ctx.beginPath(); ctx.moveTo(arc.x1, arc.y1); ctx.lineTo(mx1, my1); ctx.lineTo(mx2, my2); ctx.lineTo(arc.x2, arc.y2); ctx.stroke();
    }
    ctx.strokeStyle = '#72efdd'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(arc.x1, arc.y1); ctx.lineTo(mx1, my1); ctx.lineTo(mx2, my2); ctx.lineTo(arc.x2, arc.y2); ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.restore();
  }
  // 32-bit Glowing Bullets with Motion Trails
  for (const b of state.bullets) {
    const col = b.color || '#ff9f1c';
    if (b.radius >= 3) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      drawGlow(b.x, b.y, b.radius * 3.1, 'rgba(255, 205, 110, 0.34)');
      ctx.restore();
    }
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, b.radius * 0.9); ctx.globalAlpha = 0.5;
    ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - b.vx * 0.032, b.y - b.vy * 0.032); ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(b.x, b.y, Math.max(1, b.radius * 0.52), 0, Math.PI * 2); ctx.fill();
  }
  for (const eb of state.enemyBullets) {
    if (glowsEnabled) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.38;
      drawGlow(eb.x, eb.y, eb.radius * 3.1, eb.color);
      ctx.restore();
    }
    ctx.fillStyle = '#0d0610'; ctx.beginPath(); ctx.arc(eb.x, eb.y, eb.radius + 1.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = eb.color; ctx.beginPath(); ctx.arc(eb.x, eb.y, eb.radius, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(eb.x - 0.5, eb.y - 0.5, Math.max(1.1, eb.radius * 0.45), 0, Math.PI * 2); ctx.fill();
  }
  // Seasonal theme particles & lights (Christmas snow/garland, Halloween, Spring, Neon, Classic)
  const thNow = activeTheme();
  if (thNow !== 'classic') {
    ctx.save();
    ctx.fillStyle = thNow === 'christmas' ? 'rgba(90, 185, 255, 0.06)'
      : thNow === 'halloween' ? 'rgba(140, 48, 220, 0.08)'
      : thNow === 'spring' ? 'rgba(255, 140, 198, 0.07)'
      : 'rgba(82, 255, 234, 0.06)';
    ctx.fillRect(WALL, WALL, W - WALL * 2, H - WALL * 2);
    ctx.restore();
  }
  drawThemeOverlays(state.time, false);
  // Subtle 32-bit cinematic edge vignette
  const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.36, W / 2, H / 2, W * 0.65);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, activeTheme() === 'halloween' ? 'rgba(28,8,40,0.44)' : activeTheme() === 'neon' ? 'rgba(16,6,34,0.4)' : 'rgba(4,4,12,0.34)');
  ctx.fillStyle = vig; ctx.fillRect(0, 0, W, H);
  // Subtle red screen-edge damage vignette when player was recently hit
  if (p && p.invulnTimer > 0 && p.dashActiveTimer <= 0) {
    const hitA = Math.min(1, p.invulnTimer / 0.55) * 0.38;
    const hitVig = ctx.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, W * 0.62);
    hitVig.addColorStop(0, 'rgba(255, 40, 65, 0)');
    hitVig.addColorStop(1, `rgba(255, 32, 60, ${hitA})`);
    ctx.fillStyle = hitVig;
    ctx.fillRect(0, 0, W, H);
  }
  // Brief bright flash on boss kill / shield break
  if (state.screenFlash > 0.01) {
    ctx.save();
    ctx.globalAlpha = Math.min(0.45, state.screenFlash * 1.5);
    ctx.fillStyle = '#fff3c4';
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }
  // Upgraded fading combat particles
  for (const pt of state.particles) {
    const a = clamp(pt.life / (pt.maxLife || 0.35), 0, 1);
    ctx.globalAlpha = a;
    ctx.fillStyle = pt.color;
    ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
  }
  ctx.globalAlpha = 1;
  // Compact floating damage / heal / status texts (~50% smaller, crisp outline & smooth fade)
  for (const ft of state.floatingTexts) {
    const fade = clamp(ft.life / Math.max(0.18, (ft.maxLife || 0.6) * 0.45), 0, 1);
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.font = ft.big ? '900 6.2px "Rubik", "Segoe UI", sans-serif' : '800 4.5px "Rubik", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.lineJoin = 'round';
    ctx.lineWidth = ft.big ? 1.6 : 1.2;
    ctx.strokeStyle = 'rgba(8, 10, 20, 0.92)';
    ctx.strokeText(ft.text, Math.round(ft.x), Math.round(ft.y));
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y));
    ctx.restore();
  }

  // Adjustable SNES High-Contrast Reticle
  if (!isTouchMobile && state.mode === 'playing') {
    const cx = Math.round(mouse.x), cy = Math.round(mouse.y);
    const spread = mouse.down ? 2 : 2.5, len = 2.5;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(cursorScale, cursorScale);
    ctx.fillStyle = '#090a14';
    ctx.fillRect(-spread - len - 0.6, -1.2, len + 1.2, 2.4);
    ctx.fillRect(spread - 0.6, -1.2, len + 1.2, 2.4);
    ctx.fillRect(-1.2, -spread - len - 0.6, 2.4, len + 1.2);
    ctx.fillRect(-1.2, spread - 0.6, 2.4, len + 1.2);
    ctx.fillRect(-1.2, -1.2, 2.4, 2.4);
    ctx.fillStyle = mouse.down ? '#ffffff' : '#ffd147';
    ctx.fillRect(-spread - len, -0.6, len, 1.2);
    ctx.fillRect(spread, -0.6, len, 1.2);
    ctx.fillRect(-0.6, -spread - len, 1.2, len);
    ctx.fillRect(-0.6, spread, 1.2, len);
    ctx.fillStyle = '#ff3859'; ctx.fillRect(-0.6, -0.6, 1.2, 1.2);
    ctx.restore();
  }
  ctx.restore();
}

let lastTime = performance.now();
let lastCursorStyle = '';
function loop(now) {
  requestAnimationFrame(loop);
  try {
    const rawMs = Math.round(now - lastTime);
    if (rawMs > diag.stats.maxFrameMs) diag.stats.maxFrameMs = rawMs;
    if (rawMs > 50 && state.mode === 'playing') {
      diag.stats.fpsDrops++;
      if (rawMs > 90) diag.log('FPS', `Frame spike ${rawMs}ms (en=${state.enemies.length})`, 'fps', 1500);
    }
    const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;
    if (mobileControlsEl) mobileControlsEl.classList.toggle('hidden', !isTouchMobile || state.mode !== 'playing');
    const wantCursor = (!isTouchMobile && state.mode === 'playing') ? 'none' : 'crosshair';
    if (lastCursorStyle !== wantCursor) { lastCursorStyle = wantCursor; canvas.style.cursor = wantCursor; }
    pollGamepad(dt);
    if (state.speedMult > 1 && state.mode === 'playing') {
      const steps = state.speedMult >= 3 ? 3 : 2;
      const subDt = (dt * state.speedMult) / steps;
      for (let i = 0; i < steps; i++) update(subDt);
    } else {
      update(dt);
    }
    render();
  } catch (err) {
    diag.log('ERR', `Loop error: ${err && err.message ? err.message : err}`, 'loopErr', 2000);
  }
}
requestAnimationFrame(loop);

const startTitleMusicOnce = () => {
  const menuModes = ['menu', 'skin', 'map', 'talents', 'wardrobe'];
  if (!menuModes.includes(state.mode) || !window.sound) return;
  try {
    if (window.sound.ctx && window.sound.ctx.state === 'suspended') {
      window.sound.ctx.resume().catch(() => {});
    }
    if (window.sound.currentTrack !== 'title') {
      window.sound.playMusic('title');
    }
  } catch (_) {}
};
// Intento inmediato de autoplay (funciona si el navegador ya confía en el sitio)
startTitleMusicOnce();
['pointerdown', 'keydown', 'touchstart'].forEach((ev) => {
  window.addEventListener(ev, startTitleMusicOnce, { passive: true });
});

