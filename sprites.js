// Procedural 16-bit SNES Pixel Art Sprite & Tile Generator
// Pre-renders crisp pixel-art matrices to offscreen canvases with zero blur.

window.Sprites = (() => {
  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    return { c, g };
  }

  function fromAscii(rows, palette, scale = 1) {
    const h = rows.length;
    const w = rows[0].length;
    const { c, g } = makeCanvas(w * scale, h * scale);
    for (let y = 0; y < h; y++) {
      const row = rows[y];
      for (let x = 0; x < w; x++) {
        const ch = row[x];
        if (ch === '.' || ch === ' ') continue;
        const col = palette[ch];
        if (!col) continue;
        g.fillStyle = col;
        g.fillRect(x * scale, y * scale, scale, scale);
      }
    }
    return c;
  }

  // Generate a white hit-flash silhouette of any sprite canvas
  function makeFlash(srcCanvas) {
    const { c, g } = makeCanvas(srcCanvas.width, srcCanvas.height);
    g.drawImage(srcCanvas, 0, 0);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, c.width, c.height);
    return c;
  }

  // ---- 10 PLAYABLE CHARACTER SKINS (16x16 top-down SNES sprites, facing right) ----
  // Base helper to generate 2 walk frames from a custom top-down palette & optional hat/hair/tail accents
  function makeHeroSkin(pal, extras = {}) {
    const f0Rows = [
      '....KKKK........',
      '...KHHHKK.......',
      '..KHHhHHKK......',
      '..KHSSSSsK......',
      '.KHHSSSSBK..KKK.',
      '.KTHSSSBKK.KRRRK',
      'KTTTHBBBKKKRRRRK',
      'KTtTHBBSSKRRRRRY',
      'KTtTHBBSSKRRRRRY',
      'KTTTHBBBKKKRRRRK',
      '.KTHSSSBKK.KGGK.',
      '.KHHSSSSBK..KK..',
      '..KHSSSSsK......',
      '..KHHhHHKK......',
      '...KHHHKK.......',
      '....KKKK........',
    ];
    const f1Rows = [
      '....KKKK........',
      '...KHHHKK.......',
      '..KHHhHHKK......',
      '.KKHSSSSsK......',
      '.KTHSSSSBK..KKK.',
      'KTTTHSSBKK.KRRRK',
      'KTtTHBBBKKKRRRRK',
      'KTtTHBBSSKRRRRRY',
      'KTTTHBBSSKRRRRRY',
      '.KTHHBBBKKKRRRRK',
      '.KHHSSSBKK.KGGK.',
      '..KHSSSSBK..KK..',
      '..KHSSSSsK......',
      '..KHHhHHKK......',
      '...KHHHKK.......',
      '....KKKK........',
    ];

    const basePal = Object.assign({
      'K': '#141013',
      'R': '#d93226',
      'Y': '#ffd147',
      'G': '#687385',
    }, pal);

    const f0 = fromAscii(f0Rows, basePal);
    const f1 = fromAscii(f1Rows, basePal);

    [f0, f1].forEach((cvs, idx) => {
      const g = cvs.getContext('2d');
      // Optional pixel accents per character so each skin is instantly recognizable!
      if (extras.cheeks) {
        g.fillStyle = extras.cheeks;
        g.fillRect(6, 4, 2, 2);
        g.fillRect(6, 10, 2, 2);
      }
      if (extras.glasses) {
        g.fillStyle = '#141013';
        g.fillRect(7, 4, 2, 3);
        g.fillRect(7, 9, 2, 3);
        g.fillStyle = '#bfefff';
        g.fillRect(8, 5, 1, 1);
        g.fillRect(8, 10, 1, 1);
      }
      if (extras.pinkStreaks) {
        g.fillStyle = '#ff85c0';
        g.fillRect(4, 3, 2, 2);
        g.fillRect(4, 11, 2, 2);
      }
      if (extras.tie) {
        g.fillStyle = '#ffffff';
        g.fillRect(2, 6, 3, 4);
        g.fillStyle = '#141013';
        g.fillRect(3, 7, 2, 2);
      }
      if (extras.chefHat) {
        g.fillStyle = '#141013';
        g.fillRect(1, 3, 5, 10);
        g.fillStyle = '#ffffff';
        g.fillRect(2, 4, 3, 8);
        g.fillRect(1, 5, 2, 6);
      }
      if (extras.plaidBeanie) {
        g.fillStyle = '#e02424';
        g.fillRect(2, 3, 5, 10);
        g.fillStyle = '#141013';
        g.fillRect(4, 3, 1, 10);
        g.fillRect(2, 6, 5, 1);
        g.fillRect(2, 9, 5, 1);
      }
      if (extras.mermaidTail) {
        g.fillStyle = '#2dc653';
        g.fillRect(0, 6 + (idx ? 1 : 0), 3, 4);
        g.fillStyle = '#52c4ff';
        g.fillRect(5, 7, 2, 2); // blue gem
      }
      if (extras.fox) {
        // Pointed fox ears + fluffy orange/white tail!
        g.fillStyle = '#ff7a1c';
        g.fillRect(5, 1, 3, 3);
        g.fillRect(5, 12, 3, 3);
        g.fillStyle = '#141013';
        g.fillRect(6, 1, 2, 1);
        g.fillRect(6, 14, 2, 1);
        // Fluffy tail behind
        g.fillStyle = '#ff7a1c';
        g.fillRect(0, 6 + (idx ? 1 : -1), 3, 4);
        g.fillStyle = '#ffffff';
        g.fillRect(0, 7 + (idx ? 1 : -1), 1, 2);
      }
    });

    // Also build a crisp 16x16 front-facing chibi portrait for the skin selector!
    const portrait = makePortrait(basePal, extras);
    return { frames: [f0, f1], portrait };
  }

  function makePortrait(pal, extras) {
    const { c, g } = makeCanvas(16, 16);
    const hair = pal.H || '#222';
    const hairHi = pal.h || hair;
    const skin = pal.S || '#f5c9b0';
    const shirt = pal.T || '#444';
    const beard = pal.B || skin;

    // Hair back / volume
    g.fillStyle = '#141013';
    g.fillRect(2, 2, 12, 9);
    g.fillStyle = hair;
    g.fillRect(3, 3, 10, 7);
    g.fillStyle = hairHi;
    g.fillRect(4, 3, 4, 2);

    // Face
    g.fillStyle = skin;
    g.fillRect(4, 5, 8, 6);

    // Hair bangs / long sides
    if (extras.longHair) {
      g.fillStyle = hair;
      g.fillRect(2, 5, 2, 8);
      g.fillRect(12, 5, 2, 8);
    }
    if (extras.pinkStreaks) {
      g.fillStyle = '#ff85c0';
      g.fillRect(3, 6, 1, 6);
      g.fillRect(12, 6, 1, 6);
    }
    if (extras.chefHat) {
      g.fillStyle = '#141013';
      g.fillRect(3, 0, 10, 5);
      g.fillStyle = '#ffffff';
      g.fillRect(4, 1, 8, 4);
    }
    if (extras.plaidBeanie) {
      g.fillStyle = '#e02424';
      g.fillRect(3, 1, 10, 4);
      g.fillStyle = '#141013';
      g.fillRect(6, 1, 1, 4);
      g.fillRect(9, 1, 1, 4);
      g.fillRect(3, 3, 10, 1);
    }
    if (extras.fox) {
      // Fox ears on top
      g.fillStyle = '#141013';
      g.fillRect(2, 0, 4, 4);
      g.fillRect(10, 0, 4, 4);
      g.fillStyle = '#ff7a1c';
      g.fillRect(3, 1, 2, 3);
      g.fillRect(11, 1, 2, 3);
      g.fillStyle = '#fff3e0';
      g.fillRect(4, 8, 8, 3); // cream muzzle/cheeks
    }
    if (extras.mermaidTail) {
      g.fillStyle = '#52c4ff';
      g.fillRect(7, 1, 2, 2); // blue gem
    }

    // Eyes
    g.fillStyle = '#141013';
    g.fillRect(5, 7, 2, 2);
    g.fillRect(9, 7, 2, 2);
    g.fillStyle = '#ffffff';
    g.fillRect(5, 7, 1, 1);
    g.fillRect(9, 7, 1, 1);

    if (extras.glasses) {
      g.fillStyle = '#141013';
      g.fillRect(4, 7, 4, 1); g.fillRect(8, 7, 4, 1);
      g.fillRect(4, 9, 4, 1); g.fillRect(8, 9, 4, 1);
    }
    if (extras.cheeks) {
      g.fillStyle = extras.cheeks;
      g.fillRect(4, 9, 2, 1);
      g.fillRect(10, 9, 2, 1);
    }
    if (extras.hasBeard) {
      g.fillStyle = beard;
      g.fillRect(4, 9, 8, 2);
      g.fillRect(5, 10, 6, 1);
    }

    // Body / Outfit
    g.fillStyle = '#141013';
    g.fillRect(3, 11, 10, 5);
    g.fillStyle = shirt;
    g.fillRect(4, 12, 8, 4);
    if (extras.tie) {
      g.fillStyle = '#ffffff';
      g.fillRect(7, 12, 2, 3);
      g.fillStyle = '#141013';
      g.fillRect(7, 13, 2, 2);
    }
    return c;
  }

  const SKINS = {
    kiuto: makeHeroSkin(
      { H: '#1c1a24', h: '#343040', S: '#ffe0d4', s: '#e6b8a8', B: '#ffe0d4', T: '#ffd133', t: '#ffe57a' },
      { cheeks: '#ff9ebb' }
    ),
    jimenez: makeHeroSkin(
      { H: '#181822', h: '#333345', S: '#f7dfd4', s: '#dbbcae', B: '#f7dfd4', T: '#2a42d4', t: '#4f68ff' },
      { tie: true }
    ),
    zoe: makeHeroSkin(
      { H: '#191520', h: '#30283d', S: '#d6a485', s: '#b58264', B: '#d6a485', T: '#241e29', t: '#3f3547' },
      { longHair: true, pinkStreaks: true }
    ),
    lluvia: makeHeroSkin(
      { H: '#73462c', h: '#99603e', S: '#fce0d4', s: '#debcb0', B: '#fce0d4', T: '#5c4063', t: '#7f5b87' },
      { longHair: true, glasses: true, cheeks: '#ff9ebb' }
    ),
    oscar: makeHeroSkin(
      { H: '#ececf2', h: '#ffffff', S: '#fce2d8', s: '#debcb0', B: '#fce2d8', T: '#7d828f', t: '#a2a7b5' },
      { plaidBeanie: true }
    ),
    faire: makeHeroSkin(
      { H: '#1c1b21', h: '#363440', S: '#f2d6c4', s: '#cfaea0', B: '#1c1b21', T: '#787b85', t: '#989ba6' },
      { glasses: true, hasBeard: true }
    ),
    gaby: makeHeroSkin(
      { H: '#15151c', h: '#2e2e3d', S: '#ffe3d8', s: '#e0bfb2', B: '#ffe3d8', T: '#3d2442', t: '#5c3863' },
      { longHair: true, cheeks: '#ff9ebb' }
    ),
    edu: makeHeroSkin(
      { H: '#261a14', h: '#453025', S: '#d9a482', s: '#b58160', B: '#4a3226', T: '#f5f5f5', t: '#d9dde6' },
      { chefHat: true, hasBeard: true }
    ),
    pez: makeHeroSkin(
      { H: '#f2e891', h: '#fff7ba', S: '#e8ff99', s: '#b8e060', B: '#e8ff99', T: '#2dc653', t: '#5ce67a' },
      { mermaidTail: true }
    ),
    zorra: makeHeroSkin(
      { H: '#ff7a1c', h: '#ffa24d', S: '#ff9638', s: '#d96214', B: '#fff3e0', T: '#3b1d4a', t: '#613278' },
      { longHair: true, fox: true, cheeks: '#ff9ebb' }
    ),
  };

  const playerFrame0 = SKINS.kiuto.frames[0];
  const playerFrame1 = SKINS.kiuto.frames[1];

  // ---- ROACH SPRITES (16x16, facing right) ----
  function makeRoachFrames(pal) {
    const f0 = fromAscii([
      '..K...K...K.....',
      '...K..K..K...KK.',
      '....KKKKK..KK...',
      '...KCCCCCKK.....',
      '..KCCcCCCcKK....',
      '.KCCcDDDDccCK...',
      '.KCCDDDDDDCCCK..',
      'KCCcDDDDDDCCEK..',
      'KCCcDDDDDDCCEK..',
      '.KCCDDDDDDCCCK..',
      '.KCCcDDDDccCK...',
      '..KCCcCCCcKK....',
      '...KCCCCCKK.....',
      '....KKKKK..KK...',
      '...K..K..K...KK.',
      '..K...K...K.....',
    ], pal);

    const f1 = fromAscii([
      '....K...K...K...',
      '...K..K..K...K..',
      '....KKKKK...K...',
      '...KCCCCCKK.....',
      '..KCCcCCCcKK....',
      '.KCCcDDDDccCK...',
      '.KCCDDDDDDCCCK..',
      'KCCcDDDDDDCCEK..',
      'KCCcDDDDDDCCEK..',
      '.KCCDDDDDDCCCK..',
      '.KCCcDDDDccCK...',
      '..KCCcCCCcKK....',
      '...KCCCCCKK.....',
      '....KKKKK...K...',
      '...K..K..K...K..',
      '....K...K...K...',
    ], pal);
    return [f0, f1, makeFlash(f0)];
  }

  const scuttler = makeRoachFrames({
    'K': '#1a0e09', 'C': '#784421', 'c': '#a86534', 'D': '#542c14', 'E': '#ff5938'
  });
  const runner = makeRoachFrames({
    'K': '#1f0b08', 'C': '#b84221', 'c': '#eb753d', 'D': '#852812', 'E': '#ffe047'
  });
  const tank = makeRoachFrames({
    'K': '#0e0b12', 'C': '#3e3347', 'c': '#695b78', 'D': '#271e2e', 'E': '#ff3859'
  });
  const spitter = makeRoachFrames({
    'K': '#111c0c', 'C': '#5c8a28', 'c': '#a6e637', 'D': '#385c18', 'E': '#eaff66'
  });

  // ---- BOSS 1: LORD ROACHMOTHER (32x32 pixel art) ----
  function buildBoss1(enraged) {
    const { c, g } = makeCanvas(32, 32);
    const body = enraged ? '#8f1b1b' : '#5e2916';
    const hi = enraged ? '#d6452b' : '#964b28';
    const dark = enraged ? '#4a0c0c' : '#30140a';
    const wing = enraged ? '#ff7a45' : '#b87a4b';
    const eye = '#ff2a2a';
    const outline = '#120806';

    // Legs
    g.fillStyle = outline;
    for (let x of [7, 13, 19]) {
      g.fillRect(x, 1, 2, 7);
      g.fillRect(x, 24, 2, 7);
      g.fillRect(x - 1, 1, 2, 2);
      g.fillRect(x - 1, 29, 2, 2);
    }
    // Antennae
    g.fillStyle = dark;
    g.fillRect(25, 9, 4, 1); g.fillRect(28, 6, 3, 2);
    g.fillRect(25, 22, 4, 1); g.fillRect(28, 24, 3, 2);

    // Outline carapace
    g.fillStyle = outline;
    g.fillRect(4, 7, 22, 18);
    g.fillRect(2, 10, 26, 12);
    // Body fill
    g.fillStyle = body;
    g.fillRect(5, 8, 20, 16);
    g.fillRect(3, 11, 24, 10);
    // Shell segments
    g.fillStyle = dark;
    g.fillRect(9, 8, 2, 16);
    g.fillRect(15, 8, 2, 16);
    g.fillRect(21, 9, 2, 14);
    // Highlights
    g.fillStyle = hi;
    g.fillRect(6, 10, 3, 4);
    g.fillRect(11, 10, 4, 4);
    g.fillRect(17, 10, 4, 4);
    // Translucent wing plates
    g.fillStyle = wing;
    g.fillRect(6, 6, 12, 3);
    g.fillRect(6, 23, 12, 3);
    // Glowing Eyes
    g.fillStyle = eye;
    g.fillRect(24, 11, 3, 3);
    g.fillRect(24, 18, 3, 3);
    g.fillStyle = '#fff080';
    g.fillRect(25, 12, 1, 1);
    g.fillRect(25, 19, 1, 1);
    return c;
  }

  // ---- BOSS 2: KING GREASE-ROACH (32x32 armored kitchen titan + curled sawblade) ----
  function buildBoss2(curled) {
    const { c, g } = makeCanvas(32, 32);
    const outline = '#0f140d';
    if (curled) {
      // Spiky spinning carapace ball
      g.fillStyle = outline;
      g.fillRect(6, 4, 20, 24);
      g.fillRect(4, 6, 24, 20);
      g.fillStyle = '#364d2b';
      g.fillRect(7, 6, 18, 20);
      g.fillRect(6, 7, 20, 18);
      g.fillStyle = '#79a83b';
      g.fillRect(10, 9, 12, 14);
      // Spikes
      g.fillStyle = '#e8ff59';
      g.fillRect(14, 1, 4, 4); g.fillRect(14, 27, 4, 4);
      g.fillRect(1, 14, 4, 4); g.fillRect(27, 14, 4, 4);
      g.fillRect(4, 4, 4, 4); g.fillRect(24, 24, 4, 4);
      g.fillRect(24, 4, 4, 4); g.fillRect(4, 24, 4, 4);
      return c;
    }

    // Thick armored legs
    g.fillStyle = outline;
    for (let x of [6, 13, 20]) {
      g.fillRect(x, 1, 3, 6);
      g.fillRect(x, 25, 3, 6);
    }
    // Heavy armored body
    g.fillStyle = outline;
    g.fillRect(3, 6, 24, 20);
    g.fillRect(1, 9, 28, 14);
    g.fillStyle = '#2d4026';
    g.fillRect(4, 7, 22, 18);
    g.fillRect(2, 10, 26, 12);
    // Armor plates + grease sheen
    g.fillStyle = '#537338';
    g.fillRect(6, 9, 5, 14);
    g.fillRect(13, 9, 6, 14);
    g.fillStyle = '#b4e645';
    g.fillRect(7, 11, 2, 10);
    g.fillRect(15, 11, 2, 10);
    // Crown / Horn
    g.fillStyle = '#ffd147';
    g.fillRect(22, 9, 3, 14);
    g.fillRect(25, 11, 2, 3);
    g.fillRect(25, 18, 2, 3);
    // Toxic Eyes
    g.fillStyle = '#c8ff3b';
    g.fillRect(25, 12, 3, 2);
    g.fillRect(25, 18, 3, 2);
    return c;
  }

  // ---- BOSS 3: EMPEROR COCKROACH PRIME (36x36 Hive Overlord) ----
  function buildBoss3(desperation) {
    const { c, g } = makeCanvas(36, 36);
    const outline = '#14081c';
    const body = desperation ? '#6b124d' : '#3a1859';
    const hi = desperation ? '#ff3b9a' : '#8942d6';
    const core = desperation ? '#fff066' : '#52ffea';

    // Spindly cyber/hive legs
    g.fillStyle = outline;
    for (let x of [7, 14, 21]) {
      g.fillRect(x, 1, 2, 8);
      g.fillRect(x, 27, 2, 8);
    }
    // Sweeping golden antennae
    g.fillStyle = '#ffd147';
    g.fillRect(28, 9, 6, 2); g.fillRect(32, 5, 3, 4);
    g.fillRect(28, 25, 6, 2); g.fillRect(32, 27, 3, 4);

    // Wing mantle
    g.fillStyle = hi;
    g.fillRect(4, 5, 18, 5);
    g.fillRect(4, 26, 18, 5);

    // Main body
    g.fillStyle = outline;
    g.fillRect(5, 8, 25, 20);
    g.fillRect(3, 11, 29, 14);
    g.fillStyle = body;
    g.fillRect(6, 9, 23, 18);
    g.fillRect(4, 12, 27, 12);

    // Glowing hive core crystal on back
    g.fillStyle = core;
    g.fillRect(12, 14, 8, 8);
    g.fillStyle = '#ffffff';
    g.fillRect(14, 16, 4, 4);

    // Emperor Crown
    g.fillStyle = '#ffd147';
    g.fillRect(24, 11, 3, 14);
    g.fillRect(27, 12, 2, 2);
    g.fillRect(27, 17, 3, 2);
    g.fillRect(27, 22, 2, 2);

    // Glowing eyes
    g.fillStyle = '#ff3859';
    g.fillRect(28, 13, 3, 3);
    g.fillRect(28, 20, 3, 3);
    return c;
  }

  // ---- HIVE EGG SAC (16x16) ----
  const eggSac = fromAscii([
    '.....KKKKKK.....',
    '...KKPPPPPPKK...',
    '..KPPpGGGGpPPK..',
    '.KPPpGGggGGpPPK.',
    '.KPPGGgWWgGGPPK.',
    'KPPPGGgWWgGGPPPK',
    'KPPPGGGGGGGGPPPK',
    'KPPPPpGGGGpPPPPK',
    'KPPPPPppppPPPPPK',
    'KPPpPPPPPPPPpPPK',
    '.KPPpPPPPPPpPPK.',
    '.KPPPPPPPPPPPPK.',
    '..KPPddddddPPK..',
    '...KKddddddKK...',
    '.....KKKKKK.....',
    '................',
  ], {
    'K': '#190b24', 'P': '#5c2678', 'p': '#8d43b5', 'd': '#36134a',
    'G': '#6ce048', 'g': '#b5ff66', 'W': '#ffffff'
  });

  // ---- CLUTTER SPRITES ----
  const canSprite = fromAscii([
    '.KKKK.',
    'KRRRRK',
    'KRWRRK',
    'KRRRRK',
    'KGGGGK',
    '.KKKK.',
  ], { 'K': '#140c0c', 'R': '#8a1529', 'W': '#f0d8dc', 'G': '#b8bec7' });

  const cupSprite = fromAscii([
    '..KKKK..',
    '.KWWWWK.',
    'KWRRRRWK',
    'KWWPPWWK',
    'KWRRRRWK',
    '.KWWWWK.',
    '..KKKK..',
  ], { 'K': '#1a1414', 'W': '#f2ece4', 'R': '#d93226', 'P': '#ff5c5c' });

  const pizzaSprite = fromAscii([
    'KKKKKKKKKKKK',
    'KCCCCCCCCCCK',
    'KCCcCCCCcCCK',
    'KCCcGGGGcCCK',
    'KCCCGGGGCCCK',
    'KCCCCCCCCCCK',
    'KCCcCCCCcCCK',
    'KKKKKKKKKKKK',
  ], { 'K': '#3b2618', 'C': '#d4ae7d', 'c': '#b58d5b', 'G': '#9e743c' });

  // ---- BOSS 4: LORD OF CINDER (32x32 Soulslike Boss) ----
  function buildBoss4(enraged) {
    const f = enraged ? '#fff2a6' : '#ff9f1c';
    return fromAscii([
      '...........KKKKKKKKKK...........',
      '.........KKGGGGGGGGGGKK.........',
      '........KGGYYGGGGGGYYGGK........',
      '.......KGGY..GGGGGG..YGGK.......',
      '......KKDDDDDDDDDDDDDDDDKK......',
      '....KKDDGGGGGGGGGGGGGGGGDDKK....',
      '...KDDGGFFFFFFFFFFFFFFFFGGDDK...',
      '..KDDGFFBBBBBBBBBBBBBBBBFFGDDK..',
      '..KDGFFBBBBDDDDDDDDDDBBBBFFGDK..',
      '.KDDGFBBBDDKKKKKKKKKKDDBBBFGDDK.',
      '.KDGFBBBDKKRRRRRRRRRRKKDBBBFGDK.',
      '.KDGFFBBDKRRFFYYYYFFRRKDBBFFGDK.',
      '.KDGFFBBDDKRFFWWWWFFRKDDDBFFGDK.',
      '.KDGFFBBDDKRFFYYYYFFRKDDDBFFGDK.',
      '.KDDGFBBBDDKRRRRRRRRKDDDBBFGDDK.',
      '..KDGFFBBBBDDDDDDDDDDBBBBFFGDK..',
      '..KDDGGFFBBBBBBBBBBBBBBFFGGDDK..',
      '...KKDDGGGGFFFFFFFFFFGGGGDDKK...',
      '....KDDKKKKKKKKKKKKKKKKKKDDK....',
      '...KDDK..KDDK......KDDK..KDDK...',
      '..KDDK...KDDK......KDDK...KDDK..',
      '.KFFK....KFFK......KFFK....KFFK.',
      '.KKK.....KKK........KKK.....KKK.',
      '................................',
    ], {
      'K': '#120708', 'D': '#381515', 'B': '#63221c', 'R': '#c9341a',
      'F': f, 'Y': '#ffe066', 'G': '#786862', 'W': '#ffffff'
    });
  }

  // ---- BOSS 5: LICH ROACH KING (32x32 WoW Icecrown Boss) ----
  function buildBoss5(enraged) {
    const ice = enraged ? '#ffffff' : '#52ffea';
    return fromAscii([
      '....KK....................KK....',
      '...KIIK.......KKKK.......KIIK...',
      '...KIIKK....KKSSSSKK....KKIIK...',
      '....KIIKK..KSSIIIIISSK..KKIIK...',
      '.....KIIIKKSSIIKKKIIISSKKIIIK...',
      '......KSSSKSSIKWWWKISSKSSSK.....',
      '.....KKSSSSSSSSKKKSSSSSSSSKK....',
      '....KSSDDDDDDDDDDDDDDDDDDDDSSK..',
      '...KSDDBBBBBBBBBBBBBBBBBBBBDDSK.',
      '..KSDDBBIIIIIIIIIIIIIIIIIbbdDSK.',
      '..KSDBBIIIIIKKKKKKKKKKIIIIIBBDSK',
      '.KSDDBBIIIKKCCCCCCCCCCKKIIIBBDDS',
      '.KSDDBBIIKCCIIIIIIIIICCKIIBBBDDS',
      '.KSDDBBIIKCIWWWWWWWWICKIIIBBBDDS',
      '.KSDDBBIIKCCIIIIIIIIICCKIIBBBDDS',
      '..KSDBBIIIKKCCCCCCCCCCKKIIIBBDSK',
      '..KSDDBBIIIIKKKKKKKKKKIIIIBBDDSK',
      '...KSDDBBBBBBBBBBBBBBBBBBBDDSK..',
      '....KKSSDDDDDDDDDDDDDDDDDDSSKK..',
      '...KSSK..KSSK......KSSK..KSSK...',
      '..KIIK...KIIK......KIIK...KIIK..',
      '..KKK....KKK........KKK....KKK..',
      '................................',
      '................................',
    ], {
      'K': '#09101a', 'D': '#192a3d', 'B': '#2b4766', 'S': '#69839e',
      'C': '#228be6', 'I': ice, 'W': '#e6fcf5', 'b': '#3b5c80'
    });
  }

  // ---- BOSS 6: OLD GOD OF THE SWARM (32x32 Eldritch Void Boss) ----
  function buildBoss6(enraged) {
    const eye = enraged ? '#ffd147' : '#ff3859';
    return fromAscii([
      '......KKKK..........KKKK........',
      '....KKPPPPKK......KKPPPPKK......',
      '...KPPVVVVPPKKKKKKPPVVVVPPK.....',
      '..KPVVDDDDVVPPPPPPVVDDDDVVPK....',
      '..KPVDDDDDDVVVVVVVVDDDDDDVPK....',
      '.KPVDDKKKKKDDDDDDDDKKKKKDDVPK...',
      '.KPVDKYYYYYKKDDDDKKYYYYYKDVPK...',
      '.KPVDKYEEEYKDDDDDDKYEEEYKDVPK...',
      '.KPVDDKKKKKDDDDDDDDKKKKKDDVPK...',
      '.KPVVDDDDDDDDKKKKDDDDDDDDVVPK...',
      '..KPVVDDDDKKYYYYYYKKDDDDVVPK....',
      '..KPVVVDDDKYEEEEEEYKDDDVVVPK....',
      '...KPPVVDDKYEEWWEEYKDDVVPPK.....',
      '...KPVVVDDKYEEEEEEYKDDVVVPK.....',
      '..KPVVDDDDKKYYYYYYKKDDDDVVPK....',
      '.KPPVVDDDDDDDDKKDDDDDDDDVVPPK...',
      '.KPVKDDDDVVVVVVVVVVVVDDDDKVPK...',
      'KPPK.KDDVVPPKKKKKKPPVVDDK.KPPK..',
      'KPK..KDDVPK........KPVDDK..KPK..',
      'KK....KPPK..........KPPK....KK..',
      '......KKK............KKK........',
      '................................',
    ], {
      'K': '#0e0517', 'D': '#280d40', 'V': '#4f1b78', 'P': '#8b32b8',
      'Y': '#ffa94d', 'E': eye, 'W': '#ffffff'
    });
  }

  // ---- BOSS 7: RAGNAROS CUCARACHO (32x32 Firelands Raid Boss) ----
  function buildBoss7(enraged) {
    const f = enraged ? '#ffffff' : '#ff9f1c';
    return fromAscii([
      '....KK....................KK....',
      '...KYYK.......KKKK.......KYYK...',
      '...KFFKK....KKRRRRKK....KKFFK...',
      '....KFFKK..KRRFFFFRRK..KKFFK....',
      '.....KFFKKKRRFYYYYFRRKKKFFK.....',
      '......KRRRRRFFWWWWFFRRRRRK......',
      '.....KKDDDDDDDDDDDDDDDDDDKK.....',
      '....KDDGGGGGGGGGGGGGGGGGGDDK....',
      '...KDGGRRRRRRRRRRRRRRRRRRGGDK...',
      '..KDGGRRFFFFFFFFFFFFFFFFRRGGDK..',
      '..KDGRRFFYYYYYYYYYYYYYYFFRRGDK..',
      '.KDDGRFFYYWWWWWWWWWWWWYYFFRGDDK.',
      '.KDDGRFFYYWWWWWWWWWWWWYYFFRGDDK.',
      '..KDGRRFFYYYYYYYYYYYYYYFFRRGDK..',
      '..KDGGRRFFFFFFFFFFFFFFFFRRGGDK..',
      '...KDGGRRRRRRRRRRRRRRRRRRGGDK...',
      '....KKDDDDDDDDDDDDDDDDDDDDKK....',
      '.....KKFFRRRRRRRRRRRRRRFFKK.....',
      '....KFFYYRRRRRRRRRRRRRRYYFFK....',
      '...KFFY..KRRRRRRRRRRRRK..YFFK...',
      '..KFFK....KKRRRRRRRRKK....KFFK..',
      '..KKK.......KKKKKKKK.......KKK..',
      '................................',
    ], {
      'K': '#140604', 'D': '#3d1008', 'R': '#b82514', 'F': f,
      'Y': '#ffe066', 'G': '#5c4b47', 'W': '#ffffff'
    });
  }

  // ---- BOSS 8: ARCHIMONDE DEL ENJAMBRE (32x32 Legion Fel Raid Boss) ----
  function buildBoss8(enraged) {
    const fel = enraged ? '#ffffff' : '#6ce048';
    return fromAscii([
      '..KKK......................KKK..',
      '.KGGGK....................KGGGK.',
      '.KGGGKK......KKKKKK......KKGGGK.',
      '..KGGGKK...KKDDDDDDKK...KKGGGK..',
      '...KGGDDKKKDDDDDDDDDDKKKDDGGK...',
      '....KDDDDDDDDKKKKKKKKDDDDDDK....',
      '...KDDGGGGGGKKFFFFFFKKGGGGGGDK..',
      '..KDDGGDDDDDKFFWWWWFFKDDDDDGGDK.',
      '..KDGGDDKKKKKFFFFFFFFKKKKKDDGGDK',
      '.KDDGDDKKGGGGGGGGGGGGGGGGKKDDGDK',
      '.KDDGDKKGGFFFFFFFFFFFFFFGGKKDGDK',
      '.KDDGDKKGFWWFFFFFFFFFFWWFGKKDGDK',
      '..KDGDDKKGGGGGGGGGGGGGGGGKKDDGDK',
      '..KDDGDDKKKKKKKKKKKKKKKKKKDDGGDK',
      '...KDDGGGGDDDDDDDDDDDDDDGGGGDDK.',
      '....KKDDDDDDDDDDDDDDDDDDDDDDKK..',
      '...KDDK..KDDDDDDDDDDDDDDK..KDDK.',
      '..KFFK...KDDK........KDDK...KFFK',
      '.KFFK....KFK..........KFK....KFF',
      '.KKK.....KKK..........KKK.....KK',
      '................................',
    ], {
      'K': '#061209', 'D': '#193822', 'G': '#2d6a3e', 'F': fel,
      'W': '#e6fcf5'
    });
  }

  // ---- BOSS 9: TITÁN SARGENTO (32x32 Cosmic Final Titan Boss) ----
  function buildBoss9(enraged) {
    const core = enraged ? '#ffd147' : '#ff3859';
    return fromAscii([
      '......KKKK..........KKKK........',
      '....KKGGGGKK......KKGGGGKK......',
      '...KGGCCCCGGKKKKKKGGCCCCGGK.....',
      '..KGGCCCCCCGGGGGGGGCCCCCCGGK....',
      '..KGCCDDDDCCCCCCCCCCCCDDDDCCGK..',
      '.KGCCHHKKKKCCCCCCCCCCKKKKHHCCGK.',
      '.KGCCHKWWWWKCCCCCCCCKWWWWKHCCGK.',
      '.KGCCDKKKKKCCCCCCCCCCKKKKKDCCGK.',
      '..KGCCDDDDDDDDKKKKDDDDDDDDCCGK..',
      '..KGGCCDDDDKKCCCCCCKKDDDDCCGGK..',
      '...KGGCCDDDKCEEEEEEECKDDDCCGGK..',
      '...KGGCCDDDKCEWWWWWWECKDDDCCGGK.',
      '..KGGCCDDDDKCEEEEEEECKDDDDCCGGK.',
      '..KGCCDDDDDDKKCCCCCCKKDDDDDDCCGK',
      '.KGGCCDDDDDDDDDDDDDDDDDDDDDDCCGG',
      '.KGC.KDDDDGGGGGGGGGGGGGGDDDDK.CG',
      '.KK..KDDGGK............KGGDDK..K',
      '.....KGGGK..............KGGGK...',
      '.....KKKK................KKKK...',
      '................................',
    ], {
      'K': '#080b14', 'G': '#4a5568', 'C': '#228be6', 'D': '#152238',
      'H': '#74c0fc', 'E': core, 'W': '#ffffff'
    });
  }

  const boss1Normal = buildBoss1(false);
  const boss1Enraged = buildBoss1(true);
  const boss2Normal = buildBoss2(false);
  const boss2Curled = buildBoss2(true);
  const boss3Normal = buildBoss3(false);
  const boss3Desp = buildBoss3(true);
  const boss4Normal = buildBoss4(false);
  const boss4Enraged = buildBoss4(true);
  const boss5Normal = buildBoss5(false);
  const boss5Enraged = buildBoss5(true);
  const boss6Normal = buildBoss6(false);
  const boss6Enraged = buildBoss6(true);
  const boss7Normal = buildBoss7(false);
  const boss7Enraged = buildBoss7(true);
  const boss8Normal = buildBoss8(false);
  const boss8Enraged = buildBoss8(true);
  const boss9Normal = buildBoss9(false);
  const boss9Enraged = buildBoss9(true);

  // ---- NEW ENEMY TYPES (Worlds 2-6) ----
  // 5. Bomber Roach (Glowing Orange Fuse)
  const bomber = [0, 1].map((step) =>
    fromAscii([
      '....KKKKKK....',
      '..KKOOOOOOKK..',
      '.KOOYYYYYYOOK.',
      'KOOYYWWWWYYOOK',
      'KOOYYWWWWYYOOK',
      '.KOOYYYYYYOOK.',
      step === 0 ? '.K.KOOOOOOK.K.' : 'K..KOOOOOOK..K',
      '....KKKKKK....',
    ], { 'K': '#1c0a06', 'O': '#d9480f', 'Y': '#ffd43b', 'W': '#fff9db' })
  );
  bomber.push(makeFlash(bomber[0]));

  // 6. Charger Roach (Armored Horned Bull-Roach)
  const charger = [0, 1].map((step) =>
    fromAscii([
      '..KK......KK..',
      '.KGGK....KGGK.',
      '..KDDKKKKDDK..',
      '.KDRRRRRRRRDK.',
      'KDRRWWWWWWWRDK',
      'KDRRRRRRRRRRDK',
      step === 0 ? '.K.KDDDDDDK.K.' : 'K..KDDDDDDK..K',
      '....KKKKKK....',
    ], { 'K': '#140808', 'D': '#4a1515', 'R': '#a61e1e', 'G': '#adb5bd', 'W': '#ffe066' })
  );
  charger.push(makeFlash(charger[0]));

  // 7. Frost/Ember Acolyte (Hooded Caster Roach)
  const frostmage = [0, 1].map((step) =>
    fromAscii([
      '....KKKKKK....',
      '...KBBBBBBK...',
      '..KBBCCCCBBK..',
      '.KBCWWKKWWCBK.',
      '.KBBBBBBBBBBK.',
      '..KBBCCCCBBK..',
      step === 0 ? '..K.KBBBBK.K..' : '.K..KBBBBK..K.',
      '....KKKKKK....',
    ], { 'K': '#08121c', 'B': '#1864ab', 'C': '#52ffea', 'W': '#ffffff' })
  );
  frostmage.push(makeFlash(frostmage[0]));

  // 8. Void Stalker (Blinking Eldritch Roach)
  const voidstalker = [0, 1].map((step) =>
    fromAscii([
      '..KK......KK..',
      '.KPPK....KPPK.',
      '.KVVKKKKKKVVK.',
      'KVVEEVVVVEEVVK',
      'KVVVVDDDDVVVVK',
      '.KVVVVVVVVVVK.',
      step === 0 ? '..K.KVVVVK.K..' : '.K..KVVVVK..K.',
      '....KKKKKK....',
    ], { 'K': '#0d0414', 'V': '#4f1b78', 'P': '#b54cff', 'D': '#280d40', 'E': '#ff3859' })
  );
  voidstalker.push(makeFlash(voidstalker[0]));

  // 9. Shadow Priest (Healer/Buffer Void Caster)
  const shadowpriest = [0, 1].map((step) =>
    fromAscii([
      '....KKKKKK....',
      '...KPPPPPPK...',
      '..KPPVVVVPPK..',
      '.KPVWWKKWWVPK.',
      '.KPPPPPPPPPPK.',
      '..KPPVVVVPPK..',
      step === 0 ? '..K.KPPPPK.K..' : '.K..KPPPPK..K.',
      '....KKKKKK....',
    ], { 'K': '#12061c', 'P': '#6d28d9', 'V': '#c084fc', 'W': '#ffffff' })
  );
  shadowpriest.push(makeFlash(shadowpriest[0]));

  // 10. Infernal Brute (Molten Fire Golem Roach)
  const infernal = [0, 1].map((step) =>
    fromAscii([
      '..KKKKKKKKKK..',
      '.KRRRRRRRRRRK.',
      'KRRFFYYYYFFRRK',
      'KRFYYWWWWYYFRK',
      'KRRFFFFFFFFRRK',
      '.KRRRRRRRRRRK.',
      step === 0 ? '.K.KRRRRRRK.K.' : 'K..KRRRRRRK..K',
      '....KKKKKK....',
    ], { 'K': '#1c0704', 'R': '#9c2214', 'F': '#ff6b35', 'Y': '#ffd43b', 'W': '#ffffff' })
  );
  infernal.push(makeFlash(infernal[0]));

  // 11. Broodmother (World 1 bloated green/purple egg-layer)
  const broodmother = [0, 1].map((step) =>
    fromAscii([
      '..KKKKKKKKKK..',
      '.KGGPPPPPPGGK.',
      'KGPPRRRRRRPPGK',
      'KGPWWWWWWWWPGK',
      'KGPPRRRRRRPPGK',
      '.KGGPPPPPPGGK.',
      step === 0 ? '.K.KGGGGGGK.K.' : 'K..KGGGGGGK..K',
      '....KKKKKK....',
    ], { 'K': '#140b18', 'G': '#377d22', 'P': '#7e22ce', 'R': '#c084fc', 'W': '#d9f99d' })
  );
  broodmother.push(makeFlash(broodmother[0]));

  // 12. Cinder Hound (World 2 sleek leaping ember-bug)
  const cinderhound = [0, 1].map((step) =>
    fromAscii([
      '..KK......KK..',
      '.KFFK....KFFK.',
      '..KRRRRRRRRK..',
      '.KRRYYWWYYRRK.',
      '.KRRRRRRRRRRK.',
      step === 0 ? 'K..KDDDDDDK..K' : '.K.KDDDDDDK.K.',
      '....KKKKKK....',
    ], { 'K': '#1a0604', 'D': '#5c140c', 'R': '#e03131', 'F': '#ff922b', 'Y': '#ffd43b', 'W': '#ffffff' })
  );
  cinderhound.push(makeFlash(cinderhound[0]));

  // 13. Bone Scarab (World 2 skeleton beetle + smoldering ember corpse)
  const bonescarab = [0, 1].map((step) =>
    fromAscii([
      '...KKKKKKKK...',
      '..KWWWWWWWWK..',
      '.KWWKKWWKKWWK.',
      '.KWWOOFFOOWWK.',
      '.KWWWWWWWWWWK.',
      '..KWWDDDDWWK..',
      step === 0 ? '.K.KDDDDDDK.K.' : 'K..KDDDDDDK..K',
      '....KKKKKK....',
    ], { 'K': '#180c0a', 'W': '#f1ebe4', 'D': '#a89f96', 'O': '#ff6b35', 'F': '#ffd43b' })
  );
  bonescarab.push(makeFlash(bonescarab[0]));

  const emberPile = fromAscii([
    '...KKKKKK...',
    '.KKDDDDDDKK.',
    'KDDFFOOFFDDK',
    'KDFOOYYOOFDK',
    'KDDFFFFFFDDK',
    '.KKDDDDDDKK.',
    '...KKKKKK...',
  ], { 'K': '#1a0806', 'D': '#4a2018', 'O': '#e8590c', 'F': '#ff922b', 'Y': '#ffe066' });

  // 14. Pyromancer (World 2 crimson/gold caster)
  const pyromancer = [0, 1].map((step) =>
    fromAscii([
      '....KKKKKK....',
      '...KRRRRRRK...',
      '..KRRYYYYRRK..',
      '.KRYWWKKWWYRK.',
      '.KRRRRRRRRRRK.',
      '..KRRYYYYRRK..',
      step === 0 ? '..K.KRRRRK.K..' : '.K..KRRRRK..K.',
      '....KKKKKK....',
    ], { 'K': '#1c0505', 'R': '#9c1c1c', 'Y': '#fcc419', 'W': '#fff9db' })
  );
  pyromancer.push(makeFlash(pyromancer[0]));

  // 15. Rune Sentinel (World 3 floating cyan/steel construct)
  const runesentinel = [0, 1].map((step) =>
    fromAscii([
      '....KKKKKK....',
      '..KKSSSSSSKK..',
      '.KSSCCCCCCSSK.',
      'KSCCWWWWWWCCSK',
      step === 0 ? 'KSCCCCCCCCCCSK' : 'KSCCHHHHHHCCSK',
      '.KSSCCCCCCSSK.',
      '..KKSSSSSSKK..',
      '....KKKKKK....',
    ], { 'K': '#09101a', 'S': '#64748b', 'C': '#0ea5e9', 'H': '#52ffea', 'W': '#ffffff' })
  );
  runesentinel.push(makeFlash(runesentinel[0]));

  // 16. Frost Abomination (World 3 large icy scourge brute)
  const frostabom = [0, 1].map((step) =>
    fromAscii([
      '..KKKKKKKKKK..',
      '.KBBBBBBBBBBK.',
      'KBBCCWWWWCCBBK',
      'KBCWWPPPPWWCBK',
      'KBBBBBBBBBBBBK',
      '.KBBCCCCCCBBK.',
      step === 0 ? '.K.KBBBBBBK.K.' : 'K..KBBBBBBK..K',
      '....KKKKKK....',
    ], { 'K': '#08121c', 'B': '#2b5876', 'C': '#72efdd', 'P': '#9333ea', 'W': '#e0fbfc' })
  );
  frostabom.push(makeFlash(frostabom[0]));

  // Extra World 2 & World 3 clutter props
  const boneSprite = fromAscii([
    'KK....KK',
    'KWWKKWWK',
    '.KWWWWK.',
    'KWWKKWWK',
    'KK....KK',
  ], { 'K': '#1c1412', 'W': '#e6ded5' });

  const crystalSprite = fromAscii([
    '...KK...',
    '..KCCK..',
    '.KCWWCK.',
    'KCCWWCCK',
    '.KCCCCK.',
    '..KKKK..',
  ], { 'K': '#091524', 'C': '#38bdf8', 'W': '#e0f2fe' });

  return {
    player: [playerFrame0, playerFrame1],
    skins: SKINS,
    scuttler,
    runner,
    tank,
    spitter,
    bomber,
    charger,
    frostmage,
    voidstalker,
    shadowpriest,
    infernal,
    broodmother,
    cinderhound,
    bonescarab,
    emberPile: { normal: emberPile, flash: makeFlash(emberPile) },
    pyromancer,
    runesentinel,
    frostabom,
    boss1: { normal: boss1Normal, enraged: boss1Enraged, flash: makeFlash(boss1Normal) },
    boss2: { normal: boss2Normal, curled: boss2Curled, flash: makeFlash(boss2Normal) },
    boss3: { normal: boss3Normal, desp: boss3Desp, flash: makeFlash(boss3Normal) },
    boss4: { normal: boss4Normal, enraged: boss4Enraged, flash: makeFlash(boss4Normal) },
    boss5: { normal: boss5Normal, enraged: boss5Enraged, flash: makeFlash(boss5Normal) },
    boss6: { normal: boss6Normal, enraged: boss6Enraged, flash: makeFlash(boss6Normal) },
    boss7: { normal: boss7Normal, enraged: boss7Enraged, flash: makeFlash(boss7Normal) },
    boss8: { normal: boss8Normal, enraged: boss8Enraged, flash: makeFlash(boss8Normal) },
    boss9: { normal: boss9Normal, enraged: boss9Enraged, flash: makeFlash(boss9Normal) },
    eggSac: { normal: eggSac, flash: makeFlash(eggSac) },
    clutter: { can: canSprite, cup: cupSprite, pizza: pizzaSprite, bone: boneSprite, crystal: crystalSprite },
  };
})();
