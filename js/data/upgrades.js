// ---- REBALANCED IN-GAME UPGRADES (18 NORMAL + 6 BOSS RELICS) ----
const UPGRADES = [
  {
    id: 'heavy_ammo', icon: '☠️', title: 'MUNICIÓN PESADA', tag: 'ARMA', maxLevel: 3,
    desc: '+12% daño aditivo y +20% empuje por nivel (-4% cadencia).',
    apply: (p) => { p.bonusDmgPct += 0.12; p.knockbackMult += 0.2; p.bonusFireRatePct = Math.max(-0.25, p.bonusFireRatePct - 0.04); p.bulletSizeBonus += 0.25; },
  },
  {
    id: 'multishot_run', icon: '➕', title: 'CAÑÓN ADICIONAL', tag: 'ARMA', maxLevel: 2,
    desc: '+1 bala frontal extra en abanico por nivel (acumula con Cañón Doble).',
    apply: (p) => { p.extraFrontShots = (p.extraFrontShots || 0) + 1; },
  },
  {
    id: 'turbo_trigger', icon: '⚡', title: 'GATILLO TURBO', tag: 'ARMA', maxLevel: 3,
    desc: '+10% cadencia de disparo aditiva por nivel.',
    apply: (p) => { p.bonusFireRatePct += 0.10; },
  },
  {
    id: 'precision_sight', icon: '🔥', title: 'MIRA DE PRECISIÓN', tag: 'ARMA', maxLevel: 3,
    desc: '+8% probabilidad de golpe crítico (1.5x daño) por nivel.',
    apply: (p) => { p.critChance = Math.min(0.60, p.critChance + 0.08); },
  },
  {
    id: 'crit_power', icon: '💀', title: 'GOLPE BRUTAL', tag: 'ARMA', maxLevel: 3,
    desc: '+20% multiplicador de daño crítico por nivel.',
    apply: (p) => { p.critMult += 0.20; },
  },
  {
    id: 'executioner', icon: '🪓', title: 'VERDUGO', tag: 'ARMA', maxLevel: 2,
    desc: '+18% daño contra enemigos con menos del 40% de vida por nivel.',
    apply: (p) => { p.execLv = (p.execLv || 0) + 1; },
  },
  {
    id: 'giant_rounds', icon: '🔵', title: 'PROYECTIL PESADO', tag: 'ARMA', maxLevel: 2,
    desc: '+30% tamaño de bala, +8% daño y +25% empuje por nivel.',
    apply: (p) => { p.bulletSizeBonus += 0.85; p.bonusDmgPct += 0.08; p.knockbackMult += 0.25; },
  },
  {
    id: 'parallel_diffuser', icon: '🔫', title: 'DIFUSOR PARALELO', tag: 'ARMA', maxLevel: 2,
    desc: '+1 disparo lateral auxiliar (45% daño, 0.5x prob. de efectos).',
    apply: (p) => { p.sideShots += 1; },
  },
  {
    id: 'pierce_jet', icon: '🎯', title: 'CHORRO PERFORANTE', tag: 'ARMA', maxLevel: 2,
    desc: 'Atraviesa +1 enemigo (-25% daño tras cada enemigo perforado).',
    apply: (p) => { p.pierce += 1; },
  },
  {
    id: 'explosive_foam', icon: '💣', title: 'ESPUMA EXPLOSIVA', tag: 'ÁREA', maxLevel: 3,
    desc: 'Cada 5/4/3 disparos detona una explosión de área (24px, 50% daño).',
    apply: (p) => { p.explosiveLv += 1; },
  },
  {
    id: 'chain_arc', icon: '🌩️', title: 'RAYO EN CADENA', tag: 'ELEMENTO', maxLevel: 3,
    desc: '18%/26%/34% prob. de rayo en cadena (CD 0.35s, salta 2/3/4 blancos).',
    apply: (p) => { p.chainLv += 1; },
  },
  {
    id: 'cryo_spray', icon: '❄️', title: 'SPRAY CONGELANTE', tag: 'ELEMENTO', maxLevel: 3,
    desc: 'Ralentiza enemigos 15%/22%/30% (10% sub-jefes) y +5% daño/nv a helados.',
    apply: (p) => { p.frostLv += 1; },
  },
  {
    id: 'chem_curtain', icon: '🛡️', title: 'CORTINA QUÍMICA', tag: 'DEFENSA', maxLevel: 3,
    desc: 'Ralentiza enemigos cercanos 15% y bloquea 1 bala cada 4.5s/3.5s/2.5s.',
    apply: (p) => { p.chemAura += 1; },
  },
  {
    id: 'orbital_cans', icon: '🥫', title: 'LATAS ORBITALES', tag: 'DEFENSA', maxLevel: 3,
    desc: '+1 lata orbital (máx 3) que golpea enemigos cercanos cada 0.65s.',
    apply: (p) => { p.orbitals += 1; },
  },
  {
    id: 'bio_siphon', icon: '🩸', title: 'ROBO DE VIDA', tag: 'CURACIÓN', maxLevel: 3,
    desc: 'Robas +1.0% del daño real infligido como vida (+3.0% máx., con tope/s).',
    apply: (p) => { p.bioSiphon += 1; },
  },
  {
    id: 'vital_surge', icon: '💖', title: 'CORAZÓN DE ACERO', tag: 'SUPERVIVENCIA', maxLevel: 3,
    desc: '+18 Vida Máxima y cura +18 HP al elegirla.',
    apply: (p) => { p.maxHp += 18; healPlayer(18, true); },
  },
  {
    id: 'fleet_feet', icon: '👟', title: 'PASO LIGERO', tag: 'MOVIMIENTO', maxLevel: 3,
    desc: '+8% velocidad de movimiento y -6% enfriamiento de Dash/nv.',
    apply: (p) => { p.speed *= 1.08; p.dashCooldown *= 0.94; },
  },
  {
    id: 'tactical_dash', icon: '💥', title: 'DASH TÁCTICO', tag: 'HABILIDAD', maxLevel: 3,
    desc: 'Dash otorga +18% vel. (1.1s) y deja una mina química (CD 2.5s).',
    apply: (p) => { p.dashMineLv += 1; },
  },
];

const BOSS_RELICS = [
  {
    id: 'drone', icon: '🤖', title: 'DRON CENTINELA', tag: 'RELIQUIA SUB-JEFE', maxLevel: 1,
    desc: '1 Dron orbital que dispara cada 0.65s al enemigo cercano (45% daño).',
    apply: (p) => { p.drones = 1; },
  },
  {
    id: 'ricochet', icon: '🔁', title: 'REBOTE CINÉTICO', tag: 'RELIQUIA SUB-JEFE', maxLevel: 1,
    desc: 'Tus balas rebotan 1 vez en paredes y obstáculos con 75% del daño.',
    apply: (p) => { p.ricochet = 1; },
  },
  {
    id: 'plasma_conv', icon: '⚡', title: 'CONVERSOR DE PLASMA', tag: 'RELIQUIA SUB-JEFE', maxLevel: 1,
    desc: '+25% velocidad de proyectil y +1 perforación (-8% cadencia).',
    apply: (p) => { p.plasmaConv = true; p.bulletSpeedMult += 0.25; p.pierce += 1; p.bonusFireRatePct -= 0.08; },
  },
  {
    id: 'unstable_charge', icon: '☢️', title: 'CARGA INESTABLE', tag: 'RELIQUIA SUB-JEFE', maxLevel: 1,
    desc: 'Los enemigos al morir estallan por 28% de su vida máx. en área cercana.',
    apply: (p) => { p.unstableCharge = true; },
  },
  {
    id: 'emergency_aegis', icon: '💠', title: 'ÉGIDA DE EMERGENCIA', tag: 'RELIQUIA SUB-JEFE', maxLevel: 1,
    desc: 'Bloquea 1 golpe completo por sala (recarga tras 25s sin recibir daño).',
    apply: (p) => { p.hasAegis = true; p.aegisReady = true; p.aegisTimer = 0; },
  },
  {
    id: 'storm_core', icon: '🔱', title: 'NÚCLEO DE TORMENTA', tag: 'RELIQUIA SUB-JEFE', maxLevel: 1,
    desc: 'Cada 6 disparos cae un rayo al enemigo más fuerte (140% daño, CD 1s).',
    apply: (p) => { p.stormCore = true; },
  },
];
const ALL_UPGRADES = [...UPGRADES, ...BOSS_RELICS];

