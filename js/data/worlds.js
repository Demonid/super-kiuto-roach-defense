// ---- 8 PLAYABLE REGIONS (8 x 20 = 160 LEVELS) ----
const ROOMS_PER_WORLD = 20;
const REGIONS = [
  {
    idx: 0, id: 1, playable: true, num: 'I',
    name: 'NIDO SUBTERRÁNEO',
    theme: 'Plaga Tóxica • Colmena',
    desc: 'Túneles infestados de obreras, escupidores y madres incubadoras.',
    hpMult: 1.0, dmgMult: 1.0, recPower: 'Nv. 0–4',
    musicPool: ['world1', 'world2', 'world3'],
    coinRewards: { 5: 3, 10: 5, 15: 8, 20: 14 },
    enemies: ['w1_worker', 'w1_spitter', 'w1_beetle', 'w1_bomber', 'w1_brood'],
    obstacles: [
      { x: 175, y: WALL + 2, w: 130, h: 26, type: 'desk' },
      { x: WALL + 6, y: H - WALL - 52, w: 66, h: 46, type: 'bed' },
    ],
    bosses: {
      5:  { type: 'w1_sub1',  name: 'CAPATAZ CORAZA',        bars: 3, barHp: 720,  secPerBar: 17, radius: 15, speed: 46 },
      10: { type: 'w1_sub2',  name: 'REINA DE ÁCIDO',        bars: 3, barHp: 960,  secPerBar: 18, radius: 16, speed: 44 },
      15: { type: 'w1_sub3',  name: 'GEMELOS DE LA COLMENA', bars: 2, barHp: 720,  secPerBar: 16, radius: 14, speed: 48, dual: true },
      20: { type: 'w1_final', name: 'EMPERATRIZ PUTREFACTA', bars: 4, barHp: 1550, secPerBar: 20, radius: 18, speed: 46 },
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
    theme: 'Catacumbas Ígneas',
    desc: 'Escarabajos óseos que reviven, caballeros con escudo y piromantes.',
    hpMult: 1.55, dmgMult: 1.15, recPower: 'Nv. 4–10',
    musicPool: ['world4', 'world7'],
    coinRewards: { 5: 7, 10: 11, 15: 16, 20: 28 },
    enemies: ['w2_hound', 'w2_skeleton', 'w2_knight', 'w2_pyro', 'w2_golem'],
    obstacles: [
      { x: 112, y: 82, w: 26, h: 26, type: 'cinderPillar' },
      { x: W - 138, y: 82, w: 26, h: 26, type: 'cinderPillar' },
      { x: 112, y: H - 108, w: 26, h: 26, type: 'cinderPillar' },
      { x: W - 138, y: H - 108, w: 26, h: 26, type: 'cinderPillar' },
    ],
    bosses: {
      5:  { type: 'w2_sub1',  name: 'VERDUGO DEL OSARIO',     bars: 3, barHp: 1200, secPerBar: 18, radius: 16, speed: 45 },
      10: { type: 'w2_sub2',  name: 'GUARDIÁN DEL PUENTE',    bars: 3, barHp: 1550, secPerBar: 19, radius: 16, speed: 48 },
      15: { type: 'w2_sub3',  name: 'INQUISIDOR DE LA LLAMA', bars: 3, barHp: 1900, secPerBar: 19, radius: 16, speed: 46 },
      20: { type: 'w2_final', name: 'SEÑOR DE LA CENIZA',     bars: 4, barHp: 2200, secPerBar: 20, radius: 18, speed: 48 },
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
    theme: 'Ciudadela Helada y Vacío',
    desc: 'Sacerdotes sanadores, centinelas láser y guardianes de hielo.',
    hpMult: 2.65, dmgMult: 1.38, recPower: 'Nv. 10–18',
    musicPool: ['world5', 'world6', 'world9'],
    coinRewards: { 5: 15, 10: 22, 15: 30, 20: 55 },
    enemies: ['w3_acolyte', 'w3_stalker', 'w3_priest', 'w3_sentinel', 'w3_abom'],
    obstacles: [
      { x: 196, y: 66, w: 88, h: 20, type: 'iceAltar' },
      { x: 88, y: 128, w: 26, h: 30, type: 'icePillar' },
      { x: W - 114, y: 128, w: 26, h: 30, type: 'icePillar' },
    ],
    bosses: {
      5:  { type: 'w3_sub1',  name: 'SEÑOR DE LA CRIPTA',     bars: 3, barHp: 2300, secPerBar: 19, radius: 16, speed: 45 },
      10: { type: 'w3_sub2',  name: 'ALAS DE ESCARCHA',       bars: 3, barHp: 2900, secPerBar: 19, radius: 16, speed: 48 },
      15: { type: 'w3_sub3',  name: 'ARCHIMAGO DEL VACÍO',    bars: 3, barHp: 3500, secPerBar: 20, radius: 17, speed: 46 },
      20: { type: 'w3_final', name: 'SOBERANO DE ESCARCHA',   bars: 4, barHp: 4200, secPerBar: 21, radius: 18, speed: 48 },
    },
    rooms: [
      'ATRIO HELADO', 'MURALLA DE HIELO', 'CRIPTA RÚNICA', 'PUERTA DE ESCARCHA', 'ALTAR DE LA CRIPTA',
      'ALA DE LA PLAGA', 'FORJA DE RUNAS', 'SALÓN DE LOS ECOS', 'SANTUARIO HELADO', 'NIDO ALADO',
      'GRIETA DEL VACÍO', 'LABERINTO ASTRAL', 'BIBLIOTECA RÚNICA', 'OBSERVATORIO OSCURO', 'CÁMARA DEL ARCHIMAGO',
      'CORONA DE HIELO', 'TRONO CONGELADO', 'CUMBRE DE ESCARCHA', 'ÚLTIMO BASTIÓN', 'TRONO HELADO',
    ],
  },
  {
    idx: 3, id: 4, playable: true, num: 'IV',
    name: 'PANTANO DE LA PESTE',
    theme: 'Ciénaga Tóxica y Esporas',
    desc: 'Aguas venenosas, hongos explosivos y acechadores del fango.',
    hpMult: 3.9, dmgMult: 1.58, recPower: 'Nv. 18–26',
    musicPool: ['world2', 'world3', 'world7'],
    coinRewards: { 5: 22, 10: 32, 15: 44, 20: 80 },
    enemies: ['w1_spitter', 'w1_brood', 'w2_golem', 'w1_bomber', 'w3_priest'],
    obstacles: [
      { x: 100, y: 74, w: 34, h: 24, type: 'bogLog' },
      { x: W - 134, y: 74, w: 34, h: 24, type: 'bogLog' },
      { x: W / 2 - 20, y: H - 96, w: 40, h: 22, type: 'sporePod' },
    ],
    bosses: {
      5:  { type: 'w4_sub1',  name: 'SAPO DE ESPORAS',        bars: 3, barHp: 3400, secPerBar: 19, radius: 16, speed: 46 },
      10: { type: 'w4_sub2',  name: 'TEJEDORA DEL FANGO',     bars: 3, barHp: 4200, secPerBar: 19, radius: 16, speed: 48 },
      15: { type: 'w4_sub3',  name: 'VERDUGO PUTREFACTO',     bars: 4, barHp: 4800, secPerBar: 20, radius: 17, speed: 46 },
      20: { type: 'w4_final', name: 'LEVIATÁN DE LA CIÉNAGA', bars: 4, barHp: 5800, secPerBar: 21, radius: 18, speed: 47 },
    },
    rooms: [
      'ORILLA PODRIDA', 'SENDEROS DE MUSGO', 'CHARCO VENENOSO', 'RAÍCES SUMERGIDAS', 'GUARIDA DEL SAPO',
      'BOSQUE DE ESPORAS', 'PUENTE DE LODO', 'NIEBLA VERDE', 'FOSO DEL HONGAL', 'TELAR DEL FANGO',
      'ARROYO TÓXICO', 'ISLA DE HUESOS', 'GRUTA HÚMEDA', 'JARDÍN DE VENENO', 'ALTAR PUTREFACTO',
      'PANTANO PROFUNDO', 'CALDERA DE BREA', 'PASO DE LAS SANGUJUELAS', 'UMBRAL DEL ABISMO', 'TRONO DE LA CIÉNAGA',
    ],
  },
  {
    idx: 4, id: 5, playable: true, num: 'V',
    name: 'FORJA DE OBSIDIANA',
    theme: 'Fundición Industrial y Vapor',
    desc: 'Aceros al rojo vivo, autómatas blindados y válvulas de presión.',
    hpMult: 5.4, dmgMult: 1.82, recPower: 'Nv. 26–36',
    musicPool: ['world4', 'world6', 'world9'],
    coinRewards: { 5: 32, 10: 45, 15: 62, 20: 115 },
    enemies: ['w2_knight', 'w2_pyro', 'w3_sentinel', 'w2_golem', 'w3_abom'],
    obstacles: [
      { x: 118, y: 78, w: 28, h: 28, type: 'anvilBlock' },
      { x: W - 146, y: 78, w: 28, h: 28, type: 'anvilBlock' },
      { x: 118, y: H - 106, w: 28, h: 28, type: 'anvilBlock' },
      { x: W - 146, y: H - 106, w: 28, h: 28, type: 'anvilBlock' },
    ],
    bosses: {
      5:  { type: 'w5_sub1',  name: 'AUTÓMATA DE BRONCE',     bars: 3, barHp: 4700, secPerBar: 19, radius: 16, speed: 46 },
      10: { type: 'w5_sub2',  name: 'CAPATAZ DE VAPOR',       bars: 4, barHp: 5600, secPerBar: 19, radius: 17, speed: 48 },
      15: { type: 'w5_sub3',  name: 'INGENIERO DEL CRISOL',   bars: 4, barHp: 6400, secPerBar: 20, radius: 17, speed: 47 },
      20: { type: 'w5_final', name: 'EMPERADOR DE OBSIDIANA', bars: 5, barHp: 7400, secPerBar: 21, radius: 18, speed: 48 },
    },
    rooms: [
      'PUERTA DEL HORNO', 'FUNDICIÓN NORTE', 'GALERÍA DE VAPOR', 'PASARELA DE HIERRO', 'TALLER DEL AUTÓMATA',
      'REJILLA INCANDESCENTE', 'CALDERA CENTRAL', 'TUBERÍAS ROJAS', 'YUNQUE GIGANTE', 'CORREDOR DEL VAPOR',
      'PLANTA DE PRESIÓN', 'CÁMARA DEL MARTILLO', 'CRISOL DE ACERO', 'NAVE DE ENGRANAJES', 'DESPACHO DEL INGENIERO',
      'ALTO HORNO', 'CÚPULA DE MAGMA', 'ESCLUSA DE ESCORIA', 'ANTESALA IMPERIAL', 'TRONO DE OBSIDIANA',
    ],
  },
  {
    idx: 5, id: 6, playable: true, num: 'VI',
    name: 'CIUDADELA DEL ECLIPSE',
    theme: 'Penumbra Solar y Mármol',
    desc: 'Cámara de sombras doradas, haces oscuros y guardianes del eclipse.',
    hpMult: 7.4, dmgMult: 2.08, recPower: 'Nv. 36–46',
    musicPool: ['world5', 'world7', 'world9'],
    coinRewards: { 5: 44, 10: 62, 15: 84, 20: 155 },
    enemies: ['w3_stalker', 'w3_priest', 'w2_knight', 'w3_sentinel', 'w2_pyro'],
    obstacles: [
      { x: 196, y: 68, w: 88, h: 20, type: 'eclipseAltar' },
      { x: 96, y: 126, w: 26, h: 26, type: 'eclipsePillar' },
      { x: W - 122, y: 126, w: 26, h: 26, type: 'eclipsePillar' },
    ],
    bosses: {
      5:  { type: 'w6_sub1',  name: 'CENTINELA DEL ECLIPSE', bars: 4, barHp: 6200,  secPerBar: 19, radius: 16, speed: 47 },
      10: { type: 'w6_sub2',  name: 'ORÁCULO DE PENUMBRA',   bars: 4, barHp: 7200,  secPerBar: 20, radius: 17, speed: 48 },
      15: { type: 'w6_sub3',  name: 'HERALDO DEL OCASO',     bars: 4, barHp: 8400,  secPerBar: 20, radius: 17, speed: 48 },
      20: { type: 'w6_final', name: 'ARCONTE DEL ECLIPSE',   bars: 5, barHp: 9600,  secPerBar: 21, radius: 18, speed: 49 },
    },
    rooms: [
      'UMBRAL DE PENUMBRA', 'PÓRTICO DEL OCASO', 'PATIO DE MÁRMOL', 'GALERÍA DORADA', 'CÁMARA DEL CENTINELA',
      'SALA DEL SOL NEGRO', 'CLOSTRO DE SOMBRAS', 'PUENTE DEL ECLIPSE', 'TORRE CREPUSCULAR', 'SANTUARIO DEL ORÁCULO',
      'ATRIO DE LOS ECOS', 'NAVE DE BRONCE', 'ALTAR OSCURECIDO', 'PASILLO DEL ALBA', 'MIRADOR DEL HERALDO',
      'ESCALA SOLAR', 'BÓVEDA DE CORONAS', 'SALÓN DE LOS ASTROS', 'ANTESALA DEL ARCONTE', 'TRONO DEL ECLIPSE',
    ],
  },
  {
    idx: 6, id: 7, playable: true, num: 'VII',
    name: 'ABISMO ESTELAR',
    theme: 'Nebulosa Astral y Gravedad',
    desc: 'Plataformas suspendidas, fisuras cósmicas y energía estelar inestable.',
    hpMult: 9.8, dmgMult: 2.34, recPower: 'Nv. 46–56',
    musicPool: ['world6', 'world9', 'world5'],
    coinRewards: { 5: 60, 10: 85, 15: 115, 20: 210 },
    enemies: ['w3_acolyte', 'w3_stalker', 'w3_sentinel', 'w3_abom', 'w3_priest'],
    obstacles: [
      { x: 116, y: 78, w: 26, h: 26, type: 'starMonolith' },
      { x: W - 142, y: 78, w: 26, h: 26, type: 'starMonolith' },
      { x: 116, y: H - 104, w: 26, h: 26, type: 'starMonolith' },
      { x: W - 142, y: H - 104, w: 26, h: 26, type: 'starMonolith' },
    ],
    bosses: {
      5:  { type: 'w7_sub1',  name: 'TEJEDOR DE ÓRBITAS',    bars: 4, barHp: 8200,  secPerBar: 20, radius: 16, speed: 48 },
      10: { type: 'w7_sub2',  name: 'ESPECTRO DE NEBULOSA',  bars: 4, barHp: 9600,  secPerBar: 20, radius: 17, speed: 49 },
      15: { type: 'w7_sub3',  name: 'DEVORADOR DE ASTROS',   bars: 5, barHp: 10800, secPerBar: 21, radius: 17, speed: 48 },
      20: { type: 'w7_final', name: 'NÚCLEO SINGULAR',       bars: 5, barHp: 12400, secPerBar: 22, radius: 18, speed: 49 },
    },
    rooms: [
      'BORDE DEL VACÍO', 'SENDERO ESTELAR', 'ANILLO DE POLVO', 'CRUCE ORBITAL', 'TELAR DE ÓRBITAS',
      'GRIETA MAGENTA', 'ESPEJO DE COMETAS', 'CORRIENTE ASTRAL', 'NUBE DE IONES', 'SANTUARIO ESPECTRAL',
      'FOSA GRAVITACIONAL', 'ARCO DE QUÁSAR', 'OBSERVATORIO ROTO', 'LABERINTO SIDERAL', 'BOCA DEL DEVORADOR',
      'HORIZONTE DE SUCESOS', 'CÚPULA DE ESTRELLAS', 'PASARELA DEL CÉNIT', 'ANTESALA SINGULAR', 'TRONO DEL ABISMO',
    ],
  },
  {
    idx: 7, id: 8, playable: true, num: 'VIII',
    name: 'CUMBRE DEL DESTINO',
    theme: 'Cima Celestial y Oro',
    desc: 'El santuario supremo donde aguarda la prueba final de los 160 niveles.',
    hpMult: 12.8, dmgMult: 2.65, recPower: 'Nv. 56+',
    musicPool: ['world9', 'world7', 'world4'],
    coinRewards: { 5: 85, 10: 120, 15: 165, 20: 300 },
    enemies: ['w2_knight', 'w2_golem', 'w3_priest', 'w3_sentinel', 'w3_abom'],
    obstacles: [
      { x: 196, y: 66, w: 88, h: 20, type: 'dawnAltar' },
      { x: 88, y: 124, w: 28, h: 28, type: 'dawnPillar' },
      { x: W - 116, y: 124, w: 28, h: 28, type: 'dawnPillar' },
    ],
    bosses: {
      5:  { type: 'w8_sub1',  name: 'PALADÍN DEL ALBA',      bars: 4, barHp: 10800, secPerBar: 20, radius: 17, speed: 48 },
      10: { type: 'w8_sub2',  name: 'SERAFÍN DE CENIZA',     bars: 5, barHp: 12400, secPerBar: 21, radius: 17, speed: 49 },
      15: { type: 'w8_sub3',  name: 'JUEZ DE LA CUMBRE',     bars: 5, barHp: 14200, secPerBar: 21, radius: 18, speed: 49 },
      20: { type: 'w8_final', name: 'SOBERANO DEL DESTINO',  bars: 5, barHp: 16500, secPerBar: 22, radius: 19, speed: 50 },
    },
    rooms: [
      'ESCALINATA DORADA', 'PUERTA DE LAS NUBES', 'TERRAZAS DEL ALBA', 'MIRADOR REAL', 'ALTAR DEL PALADÍN',
      'GALERÍA DE MÁRMOL', 'PUENTE DEL HORIZONTE', 'CAMPANARIO CELESTIAL', 'JARDÍN DE CORONAS', 'CORO DEL SERAFÍN',
      'ATRIO DEL JURAMENTO', 'NAVE RADIANTE', 'SALA DE LOS SELLOS', 'PASARELA DEL SOL', 'TRIBUNAL DE LA CUMBRE',
      'MURALLA FINAL', 'BALCÓN DEL DESTINO', 'SANTUARIO SUPREMO', 'UMBRAL DEL SOBERANO', 'CUMBRE DEL DESTINO',
    ],
  },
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
  const types = worldId === 1 ? ['can', 'cup', 'pizza']
    : worldId === 2 ? ['bone', 'can', 'bone']
    : worldId === 3 ? ['crystal', 'bone', 'crystal']
    : worldId === 4 ? ['pizza', 'bone', 'can']
    : ['can', 'crystal', 'bone'];
  const spots = [
    [154, 34], [316, 36], [420, 42], [430, 224],
    [38, 42], [96, 232], [390, 236], [140, 238],
    [34, 134], [438, 132], [238, 240], [344, 240],
  ];
  for (let i = 0; i < spots.length; i++) {
    clutter.push({ x: spots[i][0], y: spots[i][1], type: types[i % types.length] });
  }
}
