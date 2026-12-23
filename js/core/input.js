// ---- INPUT STATE (KEYBOARD, MOUSE, TOUCH, XBOX GAMEPAD) ----
const keys = {};
const mouse = { x: W / 2, y: H / 2, down: false };
const touchState = { moveId: null, moveX: 0, moveY: 0, shooting: false, dash: false };

function updateMousePos(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  mouse.x = ((clientX - rect.left) / rect.width) * W;
  mouse.y = ((clientY - rect.top) / rect.height) * H;
}

window.addEventListener('mousemove', (e) => updateMousePos(e.clientX, e.clientY));
canvas.addEventListener('mousedown', (e) => {
  if (e.button === 0) { window.sound.init(); mouse.down = true; updateMousePos(e.clientX, e.clientY); }
});
window.addEventListener('mouseup', (e) => { if (e.button === 0) mouse.down = false; });

if (touchMoveZone) {
  const maxKnobR = 28;
  const handleStickTouch = (t) => {
    const rect = touchMoveBase.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = t.clientX - cx;
    const dy = t.clientY - cy;
    const d = Math.hypot(dx, dy);
    const clamped = Math.min(d, maxKnobR);
    const ang = Math.atan2(dy, dx);
    touchMoveKnob.style.transform = `translate(calc(-50% + ${Math.cos(ang) * clamped}px), calc(-50% + ${Math.sin(ang) * clamped}px))`;
    if (d > 6) {
      const mag = Math.min(1, d / maxKnobR);
      touchState.moveX = Math.cos(ang) * mag;
      touchState.moveY = Math.sin(ang) * mag;
    } else {
      touchState.moveX = 0; touchState.moveY = 0;
    }
  };
  const resetStick = () => {
    touchState.moveId = null; touchState.moveX = 0; touchState.moveY = 0;
    touchMoveKnob.style.transform = 'translate(-50%, -50%)';
  };
  touchMoveZone.addEventListener('touchstart', (e) => {
    e.preventDefault(); window.sound.init();
    for (const t of e.changedTouches) {
      if (touchState.moveId === null) { touchState.moveId = t.identifier; handleStickTouch(t); }
    }
  }, { passive: false });
  touchMoveZone.addEventListener('touchmove', (e) => {
    e.preventDefault();
    for (const t of e.changedTouches) { if (t.identifier === touchState.moveId) handleStickTouch(t); }
  }, { passive: false });
  touchMoveZone.addEventListener('touchend', (e) => {
    for (const t of e.changedTouches) { if (t.identifier === touchState.moveId) resetStick(); }
  });
  touchMoveZone.addEventListener('touchcancel', (e) => {
    for (const t of e.changedTouches) { if (t.identifier === touchState.moveId) resetStick(); }
  });
}
if (touchShootBtn) {
  touchShootBtn.addEventListener('touchstart', (e) => { e.preventDefault(); window.sound.init(); touchState.shooting = true; touchShootBtn.classList.add('active'); }, { passive: false });
  const endShoot = (e) => { e.preventDefault(); touchState.shooting = false; touchShootBtn.classList.remove('active'); };
  touchShootBtn.addEventListener('touchend', endShoot, { passive: false });
  touchShootBtn.addEventListener('touchcancel', endShoot, { passive: false });
}
if (touchDashBtn) {
  touchDashBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); window.sound.init(); touchState.dash = true; touchDashBtn.classList.add('active');
    if (state.mode === 'playing') triggerDash();
  }, { passive: false });
  const endDash = (e) => { e.preventDefault(); touchState.dash = false; touchDashBtn.classList.remove('active'); };
  touchDashBtn.addEventListener('touchend', endDash, { passive: false });
  touchDashBtn.addEventListener('touchcancel', endDash, { passive: false });
}

// Xbox Gamepad
const gpState = {
  moveX: 0, moveY: 0, shoot: false, dash: false,
  prevLB: false, prevStart: false, prevA: false, prevB: false, prevX: false, prevY: false,
  prevUp: false, prevDown: false, prevLeft: false, prevRight: false, navRepeatTimer: 0,
};
const gpMenu = { startIdx: 0, audioIdx: 0, upgradeIdx: 0, skinIdx: 0, endIdx: 0, lockTimer: 0 };
const titleMenuBtns = [menuCampaignBtn, menuTalentsBtn, menuBossTestBtn, menuWardrobeBtn, document.getElementById('menu-achievements-btn'), document.getElementById('menu-bestiary-btn'), menuControlsBtn, startAudioBtn, menuCheatBtn].filter(Boolean);

function getAudioMenuEls() {
  const els = [
    masterSlider.closest('.slider-group'),
    musicSlider.closest('.slider-group'),
    sfxSlider.closest('.slider-group'),
    cursorSlider.closest('.slider-group'),
    crtToggle.closest('.toggle-row'),
    muteAllBtn,
  ];
  if (!pauseExitBtn.classList.contains('hidden')) els.push(pauseExitBtn);
  els.push(closeAudioBtn);
  return els;
}

function refreshGamepadFocus() {
  document.querySelectorAll('.gp-focus').forEach((el) => el.classList.remove('gp-focus'));
  if (!audioModal.classList.contains('hidden')) {
    const aEls = getAudioMenuEls();
    gpMenu.audioIdx = Math.min(gpMenu.audioIdx, aEls.length - 1);
    if (aEls[gpMenu.audioIdx]) aEls[gpMenu.audioIdx].classList.add('gp-focus');
    return;
  }
  if (!controlsModal.classList.contains('hidden')) { closeControlsBtn.classList.add('gp-focus'); return; }
  if (state.mode === 'menu' && titleMenuBtns[gpMenu.startIdx]) titleMenuBtns[gpMenu.startIdx].classList.add('gp-focus');
  else if (state.mode === 'skin') {
    const cards = skinGridEl.querySelectorAll('.skin-card');
    if (cards[gpMenu.skinIdx]) cards[gpMenu.skinIdx].classList.add('gp-focus');
  } else if (state.mode === 'upgrade') {
    const cards = upgradeCardsEl.querySelectorAll('.upgrade-card');
    if (cards[gpMenu.upgradeIdx]) cards[gpMenu.upgradeIdx].classList.add('gp-focus');
  } else if (state.mode === 'gameover' || state.mode === 'victory') {
    const btns = [restartBtn, endTalentsBtn, endMapBtn, endMenuBtn];
    gpMenu.endIdx = Math.min(gpMenu.endIdx, btns.length - 1);
    if (btns[gpMenu.endIdx]) btns[gpMenu.endIdx].classList.add('gp-focus');
  }
}

function adjustSlider(sliderEl, delta) {
  const min = parseInt(sliderEl.min || '0', 10);
  const max = parseInt(sliderEl.max || '100', 10);
  const next = clamp(parseInt(sliderEl.value, 10) + delta, min, max);
  sliderEl.value = String(next);
  sliderEl.dispatchEvent(new Event('input'));
}

function pollGamepad(dt) {
  if (gpMenu.lockTimer > 0) gpMenu.lockTimer = Math.max(0, gpMenu.lockTimer - dt);
  if (gpState.navRepeatTimer > 0) gpState.navRepeatTimer = Math.max(0, gpState.navRepeatTimer - dt);
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  let gp = null;
  for (let i = 0; i < pads.length; i++) if (pads[i] && pads[i].connected) { gp = pads[i]; break; }
  if (!gp) { gpState.moveX = 0; gpState.moveY = 0; gpState.shoot = false; gpState.dash = false; return; }

  const btn = (idx) => !!(gp.buttons[idx] && (gp.buttons[idx].pressed || gp.buttons[idx].value > 0.25));
  const dz = 0.22;
  const ax0 = gp.axes[0] || 0, ax1 = gp.axes[1] || 0;
  let lx = Math.abs(ax0) > dz ? ax0 : 0, ly = Math.abs(ax1) > dz ? ax1 : 0;
  if (btn(14)) lx = -1; if (btn(15)) lx = 1; if (btn(12)) ly = -1; if (btn(13)) ly = 1;
  gpState.moveX = lx; gpState.moveY = ly;

  const rx = Math.abs(gp.axes[2] || 0) > dz ? gp.axes[2] : 0;
  const ry = Math.abs(gp.axes[3] || 0) > dz ? gp.axes[3] : 0;
  if ((rx !== 0 || ry !== 0) && state.player) {
    mouse.x = state.player.x + rx * 80;
    mouse.y = state.player.y + ry * 80;
  }

  gpState.shoot = state.mode === 'playing' && (btn(7) || btn(2));
  gpState.dash = state.mode === 'playing' && (btn(6) || btn(0));

  const curLB = btn(4), curStart = btn(9), curA = btn(0), curB = btn(1), curX = btn(2), curY = btn(3);
  const curUp = btn(12) || ax1 < -0.55, curDown = btn(13) || ax1 > 0.55;
  const curLeft = btn(14) || ax0 < -0.55, curRight = btn(15) || ax0 > 0.55;

  const navUp = curUp && (!gpState.prevUp || gpState.navRepeatTimer <= 0);
  const navDown = curDown && (!gpState.prevDown || gpState.navRepeatTimer <= 0);
  const navLeft = curLeft && (!gpState.prevLeft || gpState.navRepeatTimer <= 0);
  const navRight = curRight && (!gpState.prevRight || gpState.navRepeatTimer <= 0);
  if (navUp || navDown || navLeft || navRight) {
    gpState.navRepeatTimer = (!gpState.prevUp && !gpState.prevDown && !gpState.prevLeft && !gpState.prevRight) ? 0.28 : 0.14;
  }

  if (curLB && !gpState.prevLB && state.mode === 'playing') { window.sound.init(); toggleSpeed2x(); }
  if (curStart && !gpState.prevStart && gpMenu.lockTimer <= 0) {
    window.sound.init();
    if (!audioModal.classList.contains('hidden')) closeAudioModal();
    else if (!controlsModal.classList.contains('hidden')) closeControlsModal();
    else if (state.mode === 'menu') titleMenuBtns[gpMenu.startIdx].click();
    else if (state.mode === 'skin') launchGameWithSelectedSkin();
    else if (state.mode === 'playing') openAudioModal();
    else if (state.mode === 'gameover' || state.mode === 'victory') restartBtn.click();
  }

  if (gpMenu.lockTimer <= 0) {
    if (!audioModal.classList.contains('hidden')) {
      const aEls = getAudioMenuEls();
      if (navUp) { gpMenu.audioIdx = (gpMenu.audioIdx - 1 + aEls.length) % aEls.length; refreshGamepadFocus(); }
      else if (navDown) { gpMenu.audioIdx = (gpMenu.audioIdx + 1) % aEls.length; refreshGamepadFocus(); }
      else if (navLeft || navRight) {
        const step = navRight ? 5 : -5;
        if (gpMenu.audioIdx === 0) adjustSlider(masterSlider, step);
        else if (gpMenu.audioIdx === 1) adjustSlider(musicSlider, step);
        else if (gpMenu.audioIdx === 2) adjustSlider(sfxSlider, step);
        else if (gpMenu.audioIdx === 3) adjustSlider(cursorSlider, navRight ? 10 : -10);
      }
      if (curA && !gpState.prevA) {
        window.sound.init();
        const curEl = aEls[gpMenu.audioIdx];
        if (curEl === crtToggle.closest('.toggle-row')) { crtToggle.checked = !crtToggle.checked; crtToggle.dispatchEvent(new Event('change')); }
        else if (curEl === muteAllBtn) muteAllBtn.click();
        else if (curEl === pauseExitBtn) returnToTitleMenu();
        else if (curEl === closeAudioBtn) closeAudioModal();
      }
      if (curB && !gpState.prevB) closeAudioModal();
    } else if (!controlsModal.classList.contains('hidden')) {
      if ((curA && !gpState.prevA) || (curB && !gpState.prevB)) closeControlsModal();
    } else if (state.mode === 'menu') {
      if (navUp) { gpMenu.startIdx = (gpMenu.startIdx - 1 + titleMenuBtns.length) % titleMenuBtns.length; refreshGamepadFocus(); }
      else if (navDown) { gpMenu.startIdx = (gpMenu.startIdx + 1) % titleMenuBtns.length; refreshGamepadFocus(); }
      if (curA && !gpState.prevA) { window.sound.init(); titleMenuBtns[gpMenu.startIdx].click(); }
    } else if (state.mode === 'skin') {
      const total = SKIN_LIST.length;
      let moved = false;
      if (navLeft) { gpMenu.skinIdx = (gpMenu.skinIdx - 1 + total) % total; moved = true; }
      if (navRight) { gpMenu.skinIdx = (gpMenu.skinIdx + 1) % total; moved = true; }
      if (navUp) { gpMenu.skinIdx = (gpMenu.skinIdx - 5 + total) % total; moved = true; }
      if (navDown) { gpMenu.skinIdx = (gpMenu.skinIdx + 5) % total; moved = true; }
      if (moved) { save.selectedSkin = SKIN_LIST[gpMenu.skinIdx].id; persistSave(); renderSkinGrid(); refreshGamepadFocus(); }
      if (curA && !gpState.prevA) launchGameWithSelectedSkin();
      if (curB && !gpState.prevB) closeSkinSelector();
    } else if (state.mode === 'upgrade') {
      const cards = upgradeCardsEl.querySelectorAll('.upgrade-card');
      if (cards.length > 0) {
        if (navLeft || navUp) { gpMenu.upgradeIdx = (gpMenu.upgradeIdx - 1 + cards.length) % cards.length; refreshGamepadFocus(); }
        else if (navRight || navDown) { gpMenu.upgradeIdx = (gpMenu.upgradeIdx + 1) % cards.length; refreshGamepadFocus(); }
        if (curA && !gpState.prevA && cards[gpMenu.upgradeIdx]) cards[gpMenu.upgradeIdx].click();
        if (curX && !gpState.prevX && cards[0]) cards[0].click();
        if (curY && !gpState.prevY && cards[1]) cards[1].click();
        if (curB && !gpState.prevB && cards[2]) cards[2].click();
      }
    } else if (state.mode === 'gameover' || state.mode === 'victory') {
      const btns = [restartBtn, endTalentsBtn, endMapBtn, endMenuBtn];
      if (navLeft || navUp) { gpMenu.endIdx = (gpMenu.endIdx - 1 + btns.length) % btns.length; refreshGamepadFocus(); }
      else if (navRight || navDown) { gpMenu.endIdx = (gpMenu.endIdx + 1) % btns.length; refreshGamepadFocus(); }
      if (curA && !gpState.prevA && btns[gpMenu.endIdx]) btns[gpMenu.endIdx].click();
    }
  }

  gpState.prevLB = curLB; gpState.prevStart = curStart;
  gpState.prevA = curA; gpState.prevB = curB; gpState.prevX = curX; gpState.prevY = curY;
  gpState.prevUp = curUp; gpState.prevDown = curDown; gpState.prevLeft = curLeft; gpState.prevRight = curRight;
}

window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  keys[k] = true;
  if (e.code === 'Space') { keys['space'] = true; if (state.mode === 'playing') e.preventDefault(); }
  if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys['shift'] = true;

  if (k === 't' && state.mode === 'playing') toggleSpeed2x();

  if (k === 'o' || e.code === 'Escape') {
    if (!cheatScreen.classList.contains('hidden')) cheatScreen.classList.add('hidden');
    else if (!audioModal.classList.contains('hidden')) closeAudioModal();
    else if (!controlsModal.classList.contains('hidden')) closeControlsModal();
    else if (state.mode === 'wardrobe') closeWardrobe();
    else if (state.mode === 'skin') closeSkinSelector();
    else if (state.mode === 'playing' || state.mode === 'menu') openAudioModal();
  }
  if (state.mode === 'menu' && audioModal.classList.contains('hidden') && controlsModal.classList.contains('hidden') && cheatScreen.classList.contains('hidden')) {
    if (k === 'arrowup' || k === 'w') { gpMenu.startIdx = (gpMenu.startIdx - 1 + titleMenuBtns.length) % titleMenuBtns.length; refreshGamepadFocus(); }
    else if (k === 'arrowdown' || k === 's') { gpMenu.startIdx = (gpMenu.startIdx + 1) % titleMenuBtns.length; refreshGamepadFocus(); }
    else if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); titleMenuBtns[gpMenu.startIdx].click(); }
  } else if (state.mode === 'skin') {
    const total = SKIN_LIST.length;
    if (k === 'arrowleft' || k === 'a') gpMenu.skinIdx = (gpMenu.skinIdx - 1 + total) % total;
    else if (k === 'arrowright' || k === 'd') gpMenu.skinIdx = (gpMenu.skinIdx + 1) % total;
    else if (k === 'arrowup' || k === 'w') gpMenu.skinIdx = (gpMenu.skinIdx - 5 + total) % total;
    else if (k === 'arrowdown' || k === 's') gpMenu.skinIdx = (gpMenu.skinIdx + 5) % total;
    else if (e.code === 'Enter') { launchGameWithSelectedSkin(); return; }
    else return;
    save.selectedSkin = SKIN_LIST[gpMenu.skinIdx].id;
    persistSave();
    renderSkinGrid();
    refreshGamepadFocus();
  }
  if (state.mode === 'upgrade' && ['1', '2', '3'].includes(e.key)) {
    const idx = parseInt(e.key, 10) - 1;
    if (state.currentUpgradeChoices[idx]) applyUpgrade(state.currentUpgradeChoices[idx]);
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.key.toLowerCase()] = false;
  if (e.code === 'Space') keys['space'] = false;
  if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') keys['shift'] = false;
});

