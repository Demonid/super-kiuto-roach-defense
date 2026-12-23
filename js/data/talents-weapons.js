// ---- PERMANENT TALENTS & 4 WEAPONS ----
const TALENTS = [
  { id: 'vit',       icon: '❤️',   name: 'VITALIDAD',           desc: '+10 Vida Máxima por nivel',                       costs: [3, 5, 7, 10, 14, 18, 23, 29, 36, 45, 56, 70, 86, 105, 130], bonusText: (lv) => `+${lv * 10} HP Máx` },
  { id: 'str',       icon: '⚔️',   name: 'FUERZA BASE',         desc: '+8% daño base aditivo por nivel',                 costs: [3, 5, 8, 11, 15, 20, 26, 33, 41, 50, 62, 76, 94, 115, 140], bonusText: (lv) => `+${lv * 8}% Daño` },
  { id: 'rof',       icon: '⚡',   name: 'GATILLO LIGERO',      desc: '+3% cadencia de disparo por nivel',               costs: [5, 9, 14, 20, 28],                    bonusText: (lv) => `+${lv * 3}% Cadencia` },
  { id: 'crit',      icon: '🎯',   name: 'MIRA LETAL',          desc: '+3% prob. crítico base por nivel',                costs: [4, 8, 13, 19, 26],                    bonusText: (lv) => `+${lv * 3}% Crítico` },
  { id: 'critdmg',   icon: '💥',   name: 'IMPACTO CRÍTICO',     desc: '+8% multiplicador de daño crítico/nv',            costs: [5, 9, 14, 20, 28],                    bonusText: (lv) => `+${lv * 8}% Daño Crít.` },
  { id: 'bossdmg',   icon: '👑',   name: 'CAZADOR DE JEFES',    desc: '+4% daño contra jefes y subjefes/nv',             costs: [5, 10, 16, 23, 32],                   bonusText: (lv) => `+${lv * 4}% vs Jefes` },
  { id: 'multishot', icon: '🔫',   name: 'CAÑÓN DOBLE',         desc: '+1 bala permanente (2 disparos simultáneos)',     costs: [38],                                  bonusText: (lv) => lv > 0 ? '+1 Bala (ACTIVO)' : 'Inactivo' },
  { id: 'agi',       icon: '🥾',   name: 'BOTAS TÁCTICAS',      desc: '+3% velocidad de movimiento/nv',                  costs: [4, 7, 11, 16, 22, 30],                bonusText: (lv) => `+${lv * 3}% Vel.` },
  { id: 'dash',      icon: '💨',   name: 'REFLEJOS DE DASH',    desc: '-4% enfriamiento de Dash/nv',                     costs: [5, 9, 14, 20, 28],                    bonusText: (lv) => `-${lv * 4}% CD Dash` },
  { id: 'dashlen',   icon: '🌀',   name: 'PASO SOMBRÍO',        desc: '+5% duración e invulnerabilidad de Dash/nv',      costs: [5, 9, 14, 20],                        bonusText: (lv) => `+${lv * 5}% Invuln.` },
  { id: 'arm',       icon: '🛡️',   name: 'CORAZA ANTITOXINAS',  desc: '-4% daño recibido por nivel',                     costs: [5, 9, 14, 20, 28, 38, 52],            bonusText: (lv) => `-${lv * 4}% Daño Rec.` },
  { id: 'shield',    icon: '🔷',   name: 'BARRERA TÁCTICA',     desc: '+8 escudo que se recarga al iniciar cada sala',   costs: [6, 11, 17, 25, 36, 50],               bonusText: (lv) => `+${lv * 8} Escudo` },
  { id: 'med',       icon: '❤️‍🩹', name: 'RECUPERACIÓN TOTAL',  desc: '+8% cura (salas/corazones) y +0.4% robo de vida real/nv', costs: [5, 10, 16, 24], bonusText: (lv) => `+${lv * 8}% Cura • +${(lv * 0.4).toFixed(1)}% Vamp.` },
  { id: 'magnet',    icon: '🧲',   name: 'ATRACCIÓN',           desc: '+15% radio de imán de corazones/nv',              costs: [4, 7, 11, 16],                        bonusText: (lv) => `+${lv * 15}% Imán` },
  { id: 'greed',     icon: '🪙',   name: 'BOTÍN EXTRA',         desc: '+6% monedas soltadas por jefes/nv',               costs: [5, 9, 14, 21, 30],                    bonusText: (lv) => `+${lv * 6}% Monedas` },
  { id: 'luck',      icon: '🍀',   name: 'FORTUNA',             desc: '+12% prob. de soltar corazones de sanación/nv',  costs: [6, 12, 19, 28],                       bonusText: (lv) => `+${lv * 12}% Drops ❤` },
  { id: 'revive',    icon: '✨',   name: 'SEGUNDA OPORTUNIDAD', desc: 'Revives 1 vez por partida con 35% de vida',       costs: [32],                                  bonusText: (lv) => lv > 0 ? '1 Revive (ACTIVO)' : 'Inactivo' },
];

const WEAPONS = [
  {
    id: 'rifle', name: 'RIFLE ATOMIZADOR', shortName: 'RIFLE', cost: 0, icon: '🔫',
    desc: 'Equilibrado y preciso. Buen alcance y activación de efectos al 100%.',
    statsLabel: '18 Daño • 5.0/s • Alcance Largo',
    dmg: 18, fireRate: 5.0, pellets: 1, spread: 0.03, bulletSpeed: 290, bulletSize: 2.5,
    life: 1.25, knockback: 44, procCoeff: 1.0, splashR: 0, color: '#ff9f1c',
  },
  {
    id: 'shotgun', name: 'ESCOPETA PRESIÓN', shortName: 'ESCOPETA', cost: 12, icon: '💥',
    desc: '5 perdigones con alto empuje. Letal de cerca, alcance corto.',
    statsLabel: '5x7.5 Daño • 1.85/s • Empuje Alto',
    dmg: 7.5, fireRate: 1.85, pellets: 5, spread: 0.11, bulletSpeed: 265, bulletSize: 2.3,
    life: 0.44, knockback: 70, procCoeff: 0.35, splashR: 0, color: '#ffd147',
  },
  {
    id: 'smg', name: 'AGUJA RÁPIDA SMG', shortName: 'SMG', cost: 18, icon: '⚡',
    desc: 'Cadencia altísima para barrer hordas móviles con ligera dispersión.',
    statsLabel: '9.5 Daño • 9.5/s • Alta Cadencia',
    dmg: 9.5, fireRate: 9.5, pellets: 1, spread: 0.085, bulletSpeed: 305, bulletSize: 2.0,
    life: 0.85, knockback: 22, procCoeff: 0.55, splashR: 0, color: '#72efdd',
  },
  {
    id: 'cannon', name: 'CAÑÓN PLASMA PESADO', shortName: 'CAÑÓN', cost: 25, icon: '🟣',
    desc: 'Proyectil pesado con micro-explosión de área (55% daño) al impactar.',
    statsLabel: '46 Daño • 1.9/s • Área 22px',
    dmg: 46, fireRate: 1.9, pellets: 1, spread: 0.02, bulletSpeed: 235, bulletSize: 4.0,
    life: 1.4, knockback: 80, procCoeff: 1.0, splashR: 22, color: '#b54cff',
  },
  {
    id: 'prism', name: 'LÁSER PRISMÁTICO', shortName: 'PRISMA', cost: 80, icon: '💎',
    desc: 'Haces veloces de precisión quirúrgica con máxima activación de efectos.',
    statsLabel: '28 Daño • 6.2/s • Alcance Largo',
    dmg: 28, fireRate: 6.2, pellets: 1, spread: 0.015, bulletSpeed: 390, bulletSize: 2.6,
    life: 1.05, knockback: 40, procCoeff: 1.0, splashR: 0, color: '#52ffea',
  },
  {
    id: 'astral', name: 'LANZADOR ASTRAL', shortName: 'ASTRAL', cost: 140, icon: '🌌',
    desc: 'Dispara 2 orbes cósmicos explosivos con gran área de impacto.',
    statsLabel: '2x74 Daño • 1.75/s • Área 28px',
    dmg: 74, fireRate: 1.75, pellets: 2, spread: 0.09, bulletSpeed: 245, bulletSize: 4.2,
    life: 1.35, knockback: 88, procCoeff: 0.85, splashR: 28, color: '#d946ef',
  },
];

function getWeapon(id = save.selectedWeapon) {
  return WEAPONS.find((w) => w.id === id) || WEAPONS[0];
}

function getTalentPowerLevel() {
  return Object.values(save.talents).reduce((a, b) => a + b, 0);
}

function updatePersistentUI() {
  if (menuTalentsBtn) menuTalentsBtn.textContent = `▶ TALENTOS Y ARMAS (🪙 ${save.coins})`;
  if (hudCoinsText) hudCoinsText.textContent = `🪙 ${save.coins}`;
  if (mapCoinsText) mapCoinsText.textContent = `🪙 ${save.coins}`;
  if (mapWeaponText) mapWeaponText.textContent = `${getWeapon().icon} ${getWeapon().shortName}`;
  if (talentsCoinsText) talentsCoinsText.textContent = String(save.coins);
  if (talentsPowerText) talentsPowerText.textContent = String(getTalentPowerLevel());
  if (hudWeaponBadge) hudWeaponBadge.textContent = getWeapon().shortName;
}

function getActiveOutfit(skinId = save.selectedSkin) {
  if (skinId === 'custom') {
    return { ...(window.Sprites.outfitPresets ? window.Sprites.outfitPresets.kiuto : {}), ...(save.outfit || {}) };
  }
  if (window.Sprites.outfitPresets && window.Sprites.outfitPresets[skinId]) {
    return window.Sprites.outfitPresets[skinId];
  }
  return window.Sprites.outfitPresets ? window.Sprites.outfitPresets.kiuto : (save.outfit || {});
}

