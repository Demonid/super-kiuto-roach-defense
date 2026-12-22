// ---- 8 REGIONS (3 PLAYABLE x 20 LEVELS + 5 PLACEHOLDERS) ----
const ROOMS_PER_WORLD = 20;
const REGIONS = [
  {
    idx: 0, id: 1, playable: true, num: 'I',
    name: 'NIDO SUBTERRÁNEO',
    theme: 'Plaga Tóxica • Colmena',
    desc: 'Túneles infestados de obreras, escupidores y madres incubadoras.',
    hpMult: 1.0, dmgMult: 1.0, recPower: 'Nv. 0–4',
    musicPool: ['world1', 'world2', 'world3'],
    coinRewards: { 5: 2, 10: 3, 15: 5, 20: 10 },
    enemies: ['w1_worker', 'w1_spitter', 'w1_beetle', 'w1_bomber', 'w1_brood'],
    obstacles: [
      { x: 175, y: WALL + 2, w: 130, h: 26, type: 'desk' },
      { x: WALL + 6, y: H - WALL - 52, w: 66, h: 46, type: 'bed' },
    ],
    bosses: {
      5:  { type: 'w1_sub1',  name: 'CAPATAZ CORAZA',       bars: 3, barHp: 720,  secPerBar: 17, radius: 15, speed: 46 },
      10: { type: 'w1_sub2',  name: 'REINA DE ÁCIDO',       bars: 3, barHp: 960,  secPerBar: 18, radius: 16, speed: 44 },
      15: { type: 'w1_sub3',  name: 'GEMELOS DE LA COLMENA',bars: 2, barHp: 720,  secPerBar: 16, radius: 14, speed: 48, dual: true },
      20: { type: 'w1_final', name: 'EMPERATRIZ PUTREFACTA',bars: 4, barHp: 1550, secPerBar: 20, radius: 18, speed: 46 },
    },
    rooms: [
      'ENTRADA DEL NIDO', 'PASILLO DE LARVAS', 'CÁMARA ÁCIDA', 'GALERÍA DE BASURA', 'NIDO DEL CAPATAZ',
      'FOSA DE ÁCIDO', 'BÓVEDA HÚMEDA', 'CRUCE DE PLAGA', 'ALMACÉN CORROÍDO', 'TRONO DE LA REINA',
      'PASADIZO DE HUEVOS', 'TÚNEL GEMELO', 'COLMENA INTERIOR', 'ANTESALA DEL ENJAMBRE', 'ALTAR DE GEMELOS',
      'RAÍZ TÓXICA', 'CORAZÓN DEL NIDO', 'SANTUARIO HÚMEDO', 'UMBRAL REAL', 'TRONO PUTREFACTO',
    ],
  },
  {
    idx: 1, id: 2, playable: true, num: 'II',
    name: 'CIUDADELA DE CENIZA',
    theme: 'Soulslike • Catacumbas Ígneas',
    desc: 'Escarabajos óseos que reviven, caballeros con escudo y piromantes.',
    hpMult: 2.45, dmgMult: 1.35, recPower: 'Nv. 6–14',
    musicPool: ['world4', 'world7'],
    coinRewards: { 5: 5, 10: 8, 15: 12, 20: 25 },
    enemies: ['w2_hound', 'w2_skeleton', 'w2_knight', 'w2_pyro', 'w2_golem'],
    obstacles: [
      { x: 112, y: 82, w: 26, h: 26, type: 'cinderPillar' },
      { x: W - 138, y: 82, w: 26, h: 26, type: 'cinderPillar' },
      { x: 112, y: H - 108, w: 26, h: 26, type: 'cinderPillar' },
      { x: W - 138, y: H - 108, w: 26, h: 26, type: 'cinderPillar' },
    ],
    bosses: {
      5:  { type: 'w2_sub1',  name: 'VERDUGO DEL OSARIO',    bars: 3, barHp: 1850, secPerBar: 18, radius: 16, speed: 46 },
      10: { type: 'w2_sub2',  name: 'GUARDIÁN DEL PUENTE',   bars: 3, barHp: 2350, secPerBar: 19, radius: 16, speed: 50 },
      15: { type: 'w2_sub3',  name: 'INQUISIDOR DE LA LLAMA',bars: 3, barHp: 2900, secPerBar: 19, radius: 16, speed: 47 },
      20: { type: 'w2_final', name: 'SEÑOR DE LA CENIZA',    bars: 5, barHp: 3600, secPerBar: 20, radius: 18, speed: 50 },
    },
    rooms: [
      'UMBRAL DE CENIZA', 'OSARIO MALDITO', 'CRIPTAS ARDIENTES', 'PUENTE DEL ABISMO', 'PATÍBULO ÓSEO',
      'PATIO DE BRASAS', 'CAMPANARIO NEGRO', 'GALERÍA DE CENIZA', 'PASARELA DE FUEGO', 'PUENTE DEL GUARDIÁN',
      'CAPILLA HUMEANTE', 'CLAUSTRO INFERNAL', 'FORJA DE HIERRO', 'NAVE DE LA LLAMA', 'ATRIO INQUISIDOR',
      'HOGUERA APAGADA', 'ESCALINATA REAL', 'SALÓN DE LOS CAÍDOS', 'CÁMARA DEL ALMA', 'TRONO DE CENIZA',
    ],
  },
  {
    idx: 2, id: 3, playable: true, num: 'III',
    name: 'BASTIÓN DE ESCARCHA',
    theme: 'Raid WoW • Escarcha y Vacío',
    desc: 'Sacerdotes sanadores, centinelas láser y mecánicas letales de Raid.',
    hpMult: 5.2, dmgMult: 1.72, recPower: 'Nv. 15–28',
    musicPool: ['world5', 'world6', 'world9'],
    coinRewards: { 5: 12, 10: 18, 15: 25, 20: 50 },
    enemies: ['w3_acolyte', 'w3_stalker', 'w3_priest', 'w3_sentinel', 'w3_abom'],
    obstacles: [
      { x: 196, y: 66, w: 88, h: 20, type: 'iceAltar' },
      { x: 88, y: 128, w: 26, h: 30, type: 'icePillar' },
      { x: W - 114, y: 128, w: 26, h: 30, type: 'icePillar' },
    ],
    bosses: {
      5:  { type: 'w3_sub1',  name: 'SEÑOR DE LA CRIPTA',      bars: 3, barHp: 3900, secPerBar: 19, radius: 16, speed: 46 },
      10: { type: 'w3_sub2',  name: 'VAL\'KYR DEL ENJAMBRE',   bars: 3, barHp: 4900, secPerBar: 19, radius: 16, speed: 50 },
      15: { type: 'w3_sub3',  name: 'ARCHIMAGO DEL VACÍO',     bars: 3, barHp: 6000, secPerBar: 20, radius: 17, speed: 46 },
      20: { type: 'w3_final', name: 'REY EXÁNIME DEL ENJAMBRE',bars: 5, barHp: 7600, secPerBar: 21, radius: 18, speed: 48 },
    },
    rooms: [
      'ATRIO HELADO', 'MURALLA DE HIELO', 'CRIPTA RÚNICA', 'PUERTA DE ESCARCHA', 'ALTAR DE LA CRIPTA',
      'ALA DE LA PLAGA', 'FORJA DE RUNAS', 'SALÓN DE LOS ECOS', 'SANTUARIO HELADO', 'NIDO DE LA VAL\'KYR',
      'GRIETA DEL VACÍO', 'LABERINTO ASTRAL', 'BIBLIOTECA RÚNICA', 'OBSERVATORIO OSCURO', 'CÁMARA DEL ARCHIMAGO',
      'CORONA DE HIELO', 'TRONO CONGELADO', 'CUMBRE DE ESCARCHA', 'ÚLTIMO BASTIÓN', 'TRONO EXÁNIME',
    ],
  },
  { idx: 3, id: 4, playable: false, num: 'IV',  name: 'PANTANO DE LA PESTE',     theme: 'Próximamente', desc: 'Región en desarrollo para futuras expansiones.' },
  { idx: 4, id: 5, playable: false, num: 'V',   name: 'FORJA DEL FUEGO NEGRO',   theme: 'Próximamente', desc: 'Región en desarrollo para futuras expansiones.' },
  { idx: 5, id: 6, playable: false, num: 'VI',  name: 'CIUDADELA DE LA LEGIÓN',  theme: 'Próximamente', desc: 'Región en desarrollo para futuras expansiones.' },
  { idx: 6, id: 7, playable: false, num: 'VII', name: 'FOSA DEL DIOS ANTIGUO',   theme: 'Próximamente', desc: 'Región en desarrollo para futuras expansiones.' },
  { idx: 7, id: 8, playable: false, num: 'VIII',name: 'TRONO DEL TITÁN CAÍDO',   theme: 'Próximamente', desc: 'Región en desarrollo para futuras expansiones.' },
];

const PLAYABLE_WORLDS = REGIONS.filter((r) => r.playable);

const SPAWN_POINTS = [
  { x: WALL + 6, y: 92 }, { x: WALL + 6, y: 178 },
  { x: W - WALL - 6, y: 92 }, { x: W - WALL - 6, y: 178 },
  { x: 105, y: WALL + 6 }, { x: 375, y: WALL + 6 },
  { x: 155, y: H - WALL - 6 }, { x: 325, y: H - WALL - 6 },
];

const BAR_COLORS = ['#ff3859', '#ff9f1c', '#38d968', '#b54cff', '#38c9ff'];

// Clutter (ubicado en bordes para dar vida sin estorbar el centro)
const clutter = [];
function generateClutter(worldId) {
  clutter.length = 0;
  const types = worldId === 1 ? ['can', 'cup', 'pizza'] : worldId === 2 ? ['bone', 'can', 'bone'] : ['crystal', 'bone', 'crystal'];
  const spots = [
    [154, 34], [316, 36], [420, 42], [430, 224],
    [38, 42], [96, 232], [390, 236], [140, 238],
    [34, 134], [438, 132], [238, 240], [344, 240],
  ];
  for (let i = 0; i < spots.length; i++) {
    clutter.push({ x: spots[i][0], y: spots[i][1], type: types[i % types.length] });
  }
}

