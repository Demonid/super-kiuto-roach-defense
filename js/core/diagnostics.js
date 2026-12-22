// ---- DIAGNOSTICS LOGGER (F9 / COPIAR LOGS) ----
const diag = {
  startMs: Date.now(),
  events: [],
  lastLogAt: {},
  stats: { fpsDrops: 0, maxFrameMs: 0 },
  log(tag, msg, throttleKey = null, throttleMs = 1500) {
    const now = Date.now();
    if (throttleKey) {
      if (now - (this.lastLogAt[throttleKey] || 0) < throttleMs) return;
      this.lastLogAt[throttleKey] = now;
    }
    const sec = ((now - this.startMs) / 1000).toFixed(1);
    this.events.push(`${sec}s [${tag}] ${msg}`);
    if (this.events.length > 120) this.events.shift();
  },
  exportText() {
    const verEl = document.getElementById('version-badge');
    const ver = verEl ? verEl.textContent.trim() : 'v5.0';
    const dev = isTouchMobile ? 'MOBILE' : 'PC';
    return [
      `=== SUPER KIUTO v5.0 DIAGNOSTICS ===`,
      `Ver: ${ver} | Dev: ${dev} | Mode: ${state.mode}`,
      `World: ${state.worldIdx + 1}-${state.stageInWorld} | Enemies: ${state.enemies.length} | Bullets: ${state.bullets.length}/${state.enemyBullets.length}`,
      `Stats: fpsDrops=${this.stats.fpsDrops} maxFrame=${this.stats.maxFrameMs}ms | Coins=${save.coins} Weapon=${save.selectedWeapon}`,
      `--- Events (last ${this.events.length}) ---`,
      ...this.events,
    ].join('\n');
  },
  copy(btn = null) {
    const text = this.exportText();
    const done = () => {
      if (btn) {
        const orig = btn.dataset.orig || btn.textContent;
        btn.dataset.orig = orig;
        btn.textContent = '¡LOGS COPIADOS!';
        setTimeout(() => { btn.textContent = orig; }, 1600);
      } else if (state.mode === 'playing') {
        showBanner('LOGS COPIADOS', 'Pégalos en el chat con Ctrl+V', 1.8);
      }
    };
    let ok = false;
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);
    try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
    ta.remove();
    if (ok) { done(); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {
        window.prompt('Copia estos logs (Ctrl+C):', text);
      });
    } else {
      window.prompt('Copia estos logs (Ctrl+C):', text);
    }
  },
};
window.addEventListener('error', (ev) => diag.log('ERR', `${ev.message} @ ${ev.filename}:${ev.lineno}`));
window.addEventListener('unhandledrejection', (ev) => diag.log('PROMISE', String(ev.reason || 'rejected')));
window.addEventListener('keydown', (ev) => {
  if (ev.key === 'F9') { ev.preventDefault(); diag.copy(); }
});

