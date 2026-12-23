const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Native 1080p HD widescreen resolution (1920x1080 native over 480x270 logical coordinates)
const W = 480;
const H = 270;
const WALL = 18;
const HD = 4;

canvas.width = W * HD;
canvas.height = H * HD;
ctx.imageSmoothingEnabled = false;

// ---- DOM ELEMENTS ----
const crtOverlay = document.getElementById('crt-overlay');
const lowHpVignette = document.getElementById('low-hp-vignette');
const hudEl = document.getElementById('hud');
const hpTrail = document.getElementById('hp-trail');
const hpFill = document.getElementById('hp-fill');
const hpText = document.getElementById('hp-text');
const dashFill = document.getElementById('dash-fill');
const dashText = document.getElementById('dash-text');
const overdriveFill = document.getElementById('overdrive-fill');
const overdriveText = document.getElementById('overdrive-text');
const overdriveCol = document.getElementById('overdrive-col');
const worldLabel = document.getElementById('world-label');
const worldNameEl = document.getElementById('world-name');
const enemiesLeftEl = document.getElementById('enemies-left');
const bossBarContainer = document.getElementById('boss-bar-container');
const bossNameEl = document.getElementById('boss-name');
const bossMetaEl = document.getElementById('boss-meta');
const bossPipsEl = document.getElementById('boss-pips');
const bossUnderfill = document.getElementById('boss-underfill');
const bossFill = document.getElementById('boss-fill');
const scoreText = document.getElementById('score-text');
const hudCoinsText = document.getElementById('hud-coins-text');
const comboBox = document.getElementById('combo-box');
const comboText = document.getElementById('combo-text');
const audioBtn = document.getElementById('audio-btn');
const speedBtn = document.getElementById('speed-btn');
const hudWeaponBadge = document.getElementById('hud-weapon-badge');
const hudAegisBadge = document.getElementById('hud-aegis-badge');
const buildBarEl = document.getElementById('build-bar');
const hudBottomCenter = document.querySelector('.hud-bottom-center');
const hudTopCenter = document.querySelector('.hud-top-center');

// Touch & PWA elements (isolated to mobile)
const isTouchMobile = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
const mobileControlsEl = document.getElementById('mobile-controls');
const touchMoveZone = document.getElementById('touch-move-zone');
const touchMoveBase = document.getElementById('touch-move-base');
const touchMoveKnob = document.getElementById('touch-move-knob');
const touchShootBtn = document.getElementById('touch-shoot-btn');
const touchDashBtn = document.getElementById('touch-dash-btn');
const fullscreenBtn = document.getElementById('fullscreen-btn');
const titleFullscreenBtn = document.getElementById('title-fullscreen-btn');
const installOverlay = document.getElementById('install-overlay');
const installAppBtn = document.getElementById('install-app-btn');
const dismissInstallBtn = document.getElementById('dismiss-install-btn');
const installHint = document.getElementById('install-hint');
const titleInstallBtn = document.getElementById('title-install-btn');

const waveBanner = document.getElementById('wave-banner');
const bannerTitle = document.getElementById('banner-title');
const bannerSub = document.getElementById('banner-sub');

// Main menu
const startScreen = document.getElementById('start-screen');
const menuCampaignBtn = document.getElementById('menu-campaign-btn');
const menuTalentsBtn = document.getElementById('menu-talents-btn');
const menuBossTestBtn = document.getElementById('menu-boss-test-btn');
const menuWardrobeBtn = document.getElementById('menu-wardrobe-btn');
const menuControlsBtn = document.getElementById('menu-controls-btn');
const startAudioBtn = document.getElementById('start-audio-btn');
const menuCheatBtn = document.getElementById('menu-cheat-btn');

// World Map
const worldMapScreen = document.getElementById('world-map-screen');
const mapCoinsText = document.getElementById('map-coins-text');
const mapWeaponText = document.getElementById('map-weapon-text');
const mapOpenTalentsBtn = document.getElementById('map-open-talents-btn');
const worldMapGrid = document.getElementById('world-map-grid');
const mapRegionDetail = document.getElementById('map-region-detail');
const mapBackBtn = document.getElementById('map-back-btn');
const mapPlayBtn = document.getElementById('map-play-btn');

// Talents & Armory
const talentsScreen = document.getElementById('talents-screen');
const talentsCoinsText = document.getElementById('talents-coins-text');
const talentsPowerText = document.getElementById('talents-power-text');
const talentsResetBtn = document.getElementById('talents-reset-btn');
const weaponGridEl = document.getElementById('weapon-grid');
const talentGridEl = document.getElementById('talent-grid');
const talentsBackBtn = document.getElementById('talents-back-btn');

// Skin selector & Wardrobe
const skinScreen = document.getElementById('skin-screen');
const skinModeTag = document.getElementById('skin-mode-tag');
const skinGridEl = document.getElementById('skin-grid');
const skinWeaponStrip = document.getElementById('skin-weapon-strip');
const skinBackBtn = document.getElementById('skin-back-btn');
const skinResetBtn = document.getElementById('skin-reset-btn');
const skinWardrobeBtn = document.getElementById('skin-wardrobe-btn');
const skinPlayBtn = document.getElementById('skin-play-btn');

const wardrobeScreen = document.getElementById('wardrobe-screen');
const wardrobePreviewCanvas = document.getElementById('wardrobe-preview-canvas');
const wardrobeStageLabel = document.getElementById('wardrobe-stage-label');
const wardrobePresetsEl = document.getElementById('wardrobe-presets');
const wardrobeControlsEl = document.getElementById('wardrobe-controls');
const wardrobeResetBtn = document.getElementById('wardrobe-reset-btn');
const wardrobeRandomBtn = document.getElementById('wardrobe-random-btn');
const wardrobeBackBtn = document.getElementById('wardrobe-back-btn');

// Controls & Audio/Pause
const controlsModal = document.getElementById('controls-modal');
const closeControlsBtn = document.getElementById('close-controls-btn');
const audioModal = document.getElementById('audio-modal');
const masterSlider = document.getElementById('master-slider');
const musicSlider = document.getElementById('music-slider');
const sfxSlider = document.getElementById('sfx-slider');
const masterVal = document.getElementById('master-val');
const musicVal = document.getElementById('music-val');
const sfxVal = document.getElementById('sfx-val');
const cursorSlider = document.getElementById('cursor-slider');
const cursorVal = document.getElementById('cursor-val');
const pauseTag = document.getElementById('pause-tag');
const pauseTitle = document.getElementById('pause-title');
const pauseMainView = document.getElementById('pause-main-view');
const pauseOptionsView = document.getElementById('pause-options-view');
const pauseOptionsBtn = document.getElementById('pause-options-btn');
const pauseRestartBtn = document.getElementById('pause-restart-btn');
const pauseControlsBtn = document.getElementById('pause-controls-btn');
const optionsBackBtn = document.getElementById('options-back-btn');
const optFullscreenBtn = document.getElementById('opt-fullscreen-btn');
const shakeToggle = document.getElementById('shake-toggle');
const dmgtextSelect = document.getElementById('dmgtext-select');
const defaultSpeedSelect = document.getElementById('defaultspeed-select');
const themeSelect = document.getElementById('theme-select');
const lowhpToggle = document.getElementById('lowhp-toggle');
const glowsToggle = document.getElementById('glows-toggle');
const particlesToggle = document.getElementById('particles-toggle');
const crtToggle = document.getElementById('crt-toggle');
const muteAllBtn = document.getElementById('mute-all-btn');
const pauseCheatBtn = document.getElementById('pause-cheat-btn');
const pauseExitBtn = document.getElementById('pause-exit-btn');
const closeAudioBtn = document.getElementById('close-audio-btn');

// Cheat Mode
const cheatScreen = document.getElementById('cheat-screen');
const cheatLockView = document.getElementById('cheat-lock-view');
const cheatPanelView = document.getElementById('cheat-panel-view');
const cheatPassInput = document.getElementById('cheat-pass-input');
const cheatPassMsg = document.getElementById('cheat-pass-msg');
const cheatUnlockBtn = document.getElementById('cheat-unlock-btn');
const cheatLockCloseBtn = document.getElementById('cheat-lock-close-btn');
const cheatWorldSelect = document.getElementById('cheat-world-select');
const cheatStageSelect = document.getElementById('cheat-stage-select');
const cheatGodToggle = document.getElementById('cheat-god-toggle');
const cheatAutoaimToggle = document.getElementById('cheat-autoaim-toggle');
const cheatSpeed3Toggle = document.getElementById('cheat-speed3-toggle');
const cheatDmg5Toggle = document.getElementById('cheat-dmg5-toggle');
const cheatCoinsBtn = document.getElementById('cheat-coins-btn');
const cheatWarpBtn = document.getElementById('cheat-warp-btn');
const cheatClearRoomBtn = document.getElementById('cheat-clear-room-btn');
const cheatCloseBtn = document.getElementById('cheat-close-btn');

// Upgrade & Game Over
const upgradeScreen = document.getElementById('upgrade-screen');
const upgradeTag = document.getElementById('upgrade-tag');
const upgradeHeading = document.getElementById('upgrade-heading');
const upgradeCardsEl = document.getElementById('upgrade-cards');
const gameoverScreen = document.getElementById('gameover-screen');
const endBadge = document.getElementById('end-badge');
const endTitle = document.getElementById('end-title');
const endSubtitle = document.getElementById('end-subtitle');
const finalWaveEl = document.getElementById('final-wave');
const finalKillsEl = document.getElementById('final-kills');
const finalCoinsEl = document.getElementById('final-coins');
const finalScoreEl = document.getElementById('final-score');
const deathLogBox = document.getElementById('death-log-box');
const copyDeathLogBtn = document.getElementById('copy-death-log-btn');
const restartBtn = document.getElementById('restart-btn');
const endTalentsBtn = document.getElementById('end-talents-btn');
const endMapBtn = document.getElementById('end-map-btn');
const endMenuBtn = document.getElementById('end-menu-btn');

// Populate Cheat Stage selector (1-20)
if (cheatStageSelect) {
  for (let s = 1; s <= 20; s++) {
    const opt = document.createElement('option');
    opt.value = String(s);
    opt.textContent = s === 20 ? `NIVEL ${s} (JEFE FINAL)` : (s % 5 === 0 ? `NIVEL ${s} (SUB-JEFE)` : `NIVEL ${s}`);
    cheatStageSelect.appendChild(opt);
  }
}

