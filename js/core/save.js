// ---- PERSISTENT ROGUELITE SAVE SYSTEM ----
const SAVE_KEY = 'kiuto_v5_save';
const defaultSave = () => ({
  coins: 0,
  unlockedWorlds: 1,
  bestStage: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 },
  clearedBosses: {},
  unlockedWeapons: ['rifle'],
  selectedWeapon: 'rifle',
  selectedSkin: 'kiuto',
  outfit: { ...(window.Sprites.outfitPresets ? window.Sprites.outfitPresets.kiuto : {}) },
  talents: {
    vit: 0, str: 0, rof: 0, crit: 0, critdmg: 0, bossdmg: 0, multishot: 0,
    agi: 0, dash: 0, dashlen: 0, arm: 0, shield: 0, med: 0, magnet: 0,
    greed: 0, luck: 0, revive: 0,
  },
  achievements: {},
  stats: {
    playerId: 'KIU-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
    totalPlaySec: 0,
    maxCoins: 0,
    totalKills: 0,
    colossusKills: 0,
    killsByType: {},
    runs: 0,
    deaths: 0,
    bestScore: 0,
  },
});

let save = defaultSave();
function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    const base = defaultSave();
    const presetFallback = (window.Sprites.outfitPresets && window.Sprites.outfitPresets[parsed.selectedSkin]) || base.outfit;
    save = {
      ...base,
      ...parsed,
      bestStage: { ...base.bestStage, ...(parsed.bestStage || {}) },
      clearedBosses: { ...(parsed.clearedBosses || {}) },
      achievements: { ...(parsed.achievements || {}) },
      talents: { ...base.talents, ...(parsed.talents || {}) },
      stats: {
        ...base.stats,
        ...(parsed.stats || {}),
        killsByType: { ...((parsed.stats && parsed.stats.killsByType) || {}) },
      },
      outfit: { ...presetFallback, ...(parsed.outfit || {}) },
      unlockedWeapons: Array.isArray(parsed.unlockedWeapons) && parsed.unlockedWeapons.length ? parsed.unlockedWeapons : ['rifle'],
    };
  } catch (_) {
    save = defaultSave();
  }
}
function persistSave() {
  if (!save.stats) save.stats = defaultSave().stats;
  if (save.coins > (save.stats.maxCoins || 0)) save.stats.maxCoins = save.coins;
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (_) {}
  updatePersistentUI();
}
loadSave();

