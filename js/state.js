// ---- CHEAT MODE (PASSWORD: 321) ----
const cheat = {
  unlocked: false,
  startWorld: 0,
  startStage: 1,
  godMode: false,
  autoAim: false,
  speed3: false,
  dmg5: false,
};

// ---- GAME STATE ----
const state = {
  mode: 'menu', // menu | map | talents | skin | playing | paused | upgrade | gameover | victory
  selectedMapWorld: 0,
  pendingEndless: false,
  startedEndless: false,
  worldIdx: 0,
  stageInWorld: 1,
  endlessLoop: 0,
  score: 0,
  kills: 0,
  runCoins: 0,
  combo: 0,
  comboTimer: 0,
  shake: 0,
  screenFlash: 0,
  time: 0,
  hitStop: 0,
  bannerTimer: 0,
  stageClearDelay: 0,
  spawnQueue: [],
  spawnTimer: 0,
  currentUpgradeChoices: [],
  player: null,
  enemies: [],
  bullets: [],
  enemyBullets: [],
  hazards: [],
  mortars: [],
  lasers: [],
  bossClones: [],
  mines: [],
  raidZone: null,
  pickups: [],
  lightningArcs: [],
  barrels: [],
  roomEvent: '',
  roomWaveType: '',
  upgradeLevels: {},
  mobileTarget: null,
  speedMult: 1,
  bossElapsed: 0,
  particles: [],
  decals: [],
  floatingTexts: [],
  afterimages: [],
  shockwaves: [],
};

function currentWorld() {
  const w = PLAYABLE_WORLDS[state.worldIdx % PLAYABLE_WORLDS.length];
  if (state.bossTestMode) {
    return { ...w, obstacles: w.obstacles.filter((ob) => ob.y >= 100) };
  }
  return w;
}

function totalStageNumber() {
  return state.endlessLoop * (PLAYABLE_WORLDS.length * ROOMS_PER_WORLD) + state.worldIdx * ROOMS_PER_WORLD + state.stageInWorld;
}

// Keep pixel-perfect aspect ratio letterboxed inside viewport
function layoutCanvas() {
  const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
  canvas.style.width = `${Math.floor(W * scale)}px`;
  canvas.style.height = `${Math.floor(H * scale)}px`;
}
window.addEventListener('resize', layoutCanvas);
layoutCanvas();

