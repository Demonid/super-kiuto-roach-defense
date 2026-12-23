// Procedural 32-Bit HD Pixel Art Sprite & Tile Generator
// Pre-renders crisp 2x shaded, beveled & anti-aliased pixel-art sprites to offscreen canvases.

window.Sprites = (() => {
  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    return { c, g };
  }

  // 32-bit 2x pixel-art shader: adds directional lighting, depth bevels, specular glints & smooth diagonal contours
  function upscale32Bit(src) {
    const sw = src.width, sh = src.height;
    const sctx = src.getContext('2d');
    const data = sctx.getImageData(0, 0, sw, sh).data;
    const { c, g } = makeCanvas(sw * 2, sh * 2);

    const getPx = (x, y) => {
      if (x < 0 || y < 0 || x >= sw || y >= sh) return null;
      const i = (y * sw + x) * 4;
      if (data[i + 3] < 20) return null;
      return [data[i], data[i + 1], data[i + 2], data[i + 3]];
    };
    const same = (a, b) => a && b && Math.abs(a[0] - b[0]) < 14 && Math.abs(a[1] - b[1]) < 14 && Math.abs(a[2] - b[2]) < 14;
    const shade = (px, delta) => `rgba(${Math.max(0, Math.min(255, px[0] + delta))},${Math.max(0, Math.min(255, px[1] + delta))},${Math.max(0, Math.min(255, px[2] + delta))},${px[3] / 255})`;

    for (let y = 0; y < sh; y++) {
      for (let x = 0; x < sw; x++) {
        const p = getPx(x, y);
        const up = getPx(x, y - 1);
        const dn = getPx(x, y + 1);
        const lf = getPx(x - 1, y);
        const rt = getPx(x + 1, y);

        if (!p) {
          // Subtle 32-bit diagonal contour smoothing on empty corners between two matching solid pixels
          if (up && lf && same(up, lf) && !dn && !rt) { g.fillStyle = shade(up, -12); g.fillRect(x * 2, y * 2, 1, 1); }
          if (up && rt && same(up, rt) && !dn && !lf) { g.fillStyle = shade(up, -12); g.fillRect(x * 2 + 1, y * 2, 1, 1); }
          if (dn && lf && same(dn, lf) && !up && !rt) { g.fillStyle = shade(dn, -18); g.fillRect(x * 2, y * 2 + 1, 1, 1); }
          if (dn && rt && same(dn, rt) && !up && !lf) { g.fillStyle = shade(dn, -18); g.fillRect(x * 2 + 1, y * 2 + 1, 1, 1); }
          continue;
        }

        const lum = p[0] * 0.299 + p[1] * 0.587 + p[2] * 0.114;
        const isOutline = lum < 36;
        const topEdge = !up || !same(p, up);
        const leftEdge = !lf || !same(p, lf);
        const botEdge = !dn || !same(p, dn);
        const rightEdge = !rt || !same(p, rt);

        // 4 sub-pixels (2x2) with directional 32-bit bevel shading
        const tl = isOutline ? 6 : (topEdge || leftEdge ? 26 : (lum > 195 ? 14 : 6));
        const tr = isOutline ? 0 : (topEdge ? 14 : rightEdge ? -14 : 0);
        const bl = isOutline ? -4 : (leftEdge ? 8 : botEdge ? -18 : -4);
        const br = isOutline ? -8 : (botEdge || rightEdge ? -28 : -10);

        g.fillStyle = shade(p, tl); g.fillRect(x * 2, y * 2, 1, 1);
        g.fillStyle = shade(p, tr); g.fillRect(x * 2 + 1, y * 2, 1, 1);
        g.fillStyle = shade(p, bl); g.fillRect(x * 2, y * 2 + 1, 1, 1);
        g.fillStyle = shade(p, br); g.fillRect(x * 2 + 1, y * 2 + 1, 1, 1);
      }
    }
    return c;
  }

  function upgradeSet(arr) {
    const f0 = upscale32Bit(arr[0]);
    const f1 = upscale32Bit(arr[1]);
    return [f0, f1, makeFlash(f0)];
  }

  function upgradeBoss(normalSrc, altSrc, altKey) {
    const n = upscale32Bit(normalSrc);
    const a = upscale32Bit(altSrc);
    return { normal: n, [altKey]: a, flash: makeFlash(n) };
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
    if (extras.ari) {
      // Long fluffy orange-ginger side hair behind face
      g.fillStyle = '#141013';
      g.fillRect(1, 5, 3, 10);
      g.fillRect(12, 5, 3, 10);
      g.fillStyle = hair;
      g.fillRect(2, 5, 2, 9);
      g.fillRect(12, 5, 2, 9);
      g.fillStyle = '#b35229';
      g.fillRect(2, 11, 2, 3);
      g.fillRect(12, 11, 2, 3);
      // Tall pointed orange fox ears with white inner fluff
      g.fillStyle = '#141013';
      g.fillRect(2, 0, 4, 4);
      g.fillRect(10, 0, 4, 4);
      g.fillStyle = hair;
      g.fillRect(3, 1, 2, 3);
      g.fillRect(11, 1, 2, 3);
      g.fillStyle = '#fff5f0';
      g.fillRect(4, 2, 1, 2);
      g.fillRect(11, 2, 1, 2);
    } else if (extras.fox) {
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
    if (extras.duck) {
      // Cute white feather tuft on top + protruding orange duck bill
      g.fillStyle = '#141013';
      g.fillRect(5, 0, 4, 3);
      g.fillStyle = '#f8f8fb';
      g.fillRect(6, 1, 2, 2);
      g.fillStyle = '#141013';
      g.fillRect(5, 8, 8, 3);
      g.fillStyle = '#ff9e2c';
      g.fillRect(6, 9, 6, 2);
      g.fillStyle = '#d96f14';
      g.fillRect(6, 10, 6, 1);
    }

    // Eyes
    g.fillStyle = extras.ari ? '#9e262e' : '#141013';
    g.fillRect(5, 7, 2, 2);
    g.fillRect(9, 7, 2, 2);
    if (extras.ari) {
      g.fillStyle = '#ff7854';
      g.fillRect(5, 8, 2, 1);
      g.fillRect(9, 8, 2, 1);
    }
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
    if (extras.ari) {
      // Off-shoulder dark charcoal sweater + cute pale emblem + bare shoulder hint
      g.fillStyle = skin;
      g.fillRect(4, 12, 3, 1);
      g.fillStyle = shirt;
      g.fillRect(4, 13, 8, 3);
      g.fillStyle = '#e2dbe6';
      g.fillRect(7, 13, 2, 1);
    } else {
      g.fillStyle = shirt;
      g.fillRect(4, 12, 8, 4);
    }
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
      { H: '#e87d45', h: '#f7a46a', S: '#ffe5d4', s: '#e0b8a2', B: '#ffe5d4', T: '#2c242e', t: '#423845' },
      { longHair: true, ari: true, cheeks: '#f7a8b8' }
    ),
    nuack: makeHeroSkin(
      { H: '#f8f8fb', h: '#ffffff', S: '#f8f8fb', s: '#d4cfe0', B: '#f8f8fb', T: '#2a252d', t: '#453e4a' },
      { duck: true }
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

  // ---- 3/4 PERSPECTIVE 32-BIT PAPER-DOLL HERO & MODULAR CUSTOMIZATION SYSTEM ----
  const CUSTOM_CATALOG = {
    skins: [
      { id: 'light',  name: 'Clara',      base: '#ffdfc4', shade: '#e0b394', blush: '#f7a8b8' },
      { id: 'warm',   name: 'Cálida',     base: '#f2c29b', shade: '#cc966e', blush: '#e8958a' },
      { id: 'tan',    name: 'Morena',     base: '#d49a6a', shade: '#a87046', blush: '#c77a66' },
      { id: 'dark',   name: 'Oscura',     base: '#8d5524', shade: '#633814', blush: '#8f4738' },
      { id: 'pale',   name: 'Pálida',     base: '#f6eef8', shade: '#d4c8dc', blush: '#e0a6c8' },
      { id: 'fox',    name: 'Zorra Ari',  base: '#f27d24', shade: '#c4550c', blush: '#fff1d6' },
      { id: 'duck',   name: 'Pato Ñuack', base: '#f8f8fb', shade: '#d4cfe0', blush: '#f7a8b8' },
    ],
    hairs: [
      { id: 'short',     name: 'Corto Clásico' },
      { id: 'pompadour', name: 'Copete' },
      { id: 'twintails', name: 'Coletas' },
      { id: 'long',      name: 'Largo' },
      { id: 'curly',     name: 'Rizado' },
      { id: 'beard',     name: 'Barba + Corto' },
      { id: 'beanie',    name: 'Gorro Cuadros' },
      { id: 'fox',       name: 'Orejas Zorra' },
      { id: 'ari_hair',  name: 'Zorrita Ari' },
      { id: 'duck_head', name: 'Cabeza Pato' },
      { id: 'chefhat',   name: 'Gorro Chef' },
      { id: 'spiky',     name: 'Spiky Hero' },
      { id: 'bald',      name: 'Rapado' },
    ],
    hairColors: [
      { id: '#1b1822', name: 'Negro' },
      { id: '#6e472b', name: 'Castaño' },
      { id: '#a87a74', name: 'Malva' },
      { id: '#f08a24', name: 'Naranja' },
      { id: '#ffd147', name: 'Rubio' },
      { id: '#e8eef5', name: 'Blanco' },
      { id: '#d93250', name: 'Carmesí' },
      { id: '#38bdf8', name: 'Cian' },
      { id: '#a855f7', name: 'Violeta' },
    ],
    shirts: [
      { id: 'tee',      name: 'Camiseta' },
      { id: 'suit',     name: 'Traje Formal' },
      { id: 'jacket',   name: 'Chaqueta' },
      { id: 'armor',    name: 'Armadura' },
      { id: 'hoodie',   name: 'Hoodie' },
      { id: 'chef',     name: 'Filipa Chef' },
      { id: 'tactical', name: 'Chaleco Táctico' },
      { id: 'ari_crop', name: 'Suéter Ari' },
    ],
    shirtColors: [
      { id: '#f2c522', name: 'Dorado' },
      { id: '#f4a46a', name: 'Durazno' },
      { id: '#2e5be6', name: 'Azul Rey' },
      { id: '#d93226', name: 'Rojo' },
      { id: '#2ea859', name: 'Esmeralda' },
      { id: '#3b4252', name: 'Grafito' },
      { id: '#f5f2eb', name: 'Blanco' },
      { id: '#7c3aed', name: 'Púrpura' },
      { id: '#ff85c0', name: 'Rosa' },
    ],
    pants: [
      { id: 'jeans',   name: 'Jeans' },
      { id: 'slacks',  name: 'Pantalón' },
      { id: 'shorts',  name: 'Shorts' },
      { id: 'cargo',   name: 'Cargo' },
      { id: 'greaves', name: 'Grebas' },
      { id: 'sport',   name: 'Deportivo' },
      { id: 'ari_skirt', name: 'Falda Cuadros' },
    ],
    pantColors: [
      { id: '#2c4a7a', name: 'Mezclilla' },
      { id: '#263029', name: 'Verde Oscuro' },
      { id: '#232634', name: 'Negro' },
      { id: '#5c6678', name: 'Gris' },
      { id: '#3d5a3a', name: 'Oliva' },
      { id: '#6e3a28', name: 'Café' },
      { id: '#8b2438', name: 'Vino' },
    ],
    boots: [
      { id: 'sneakers', name: 'Tenis' },
      { id: 'combat',   name: 'Botas Combate' },
      { id: 'leather',  name: 'Botas Cuero' },
      { id: 'iron',     name: 'Botas Hierro' },
      { id: 'neon',     name: 'Botas Neón' },
      { id: 'formal',   name: 'Zapatos' },
      { id: 'ari_kicks', name: 'Tenis Altos' },
    ],
    bootColors: [
      { id: '#2b2420', name: 'Oscuro' },
      { id: '#e07a94', name: 'Rosa' },
      { id: '#7a4424', name: 'Cuero' },
      { id: '#d93226', name: 'Rojo' },
      { id: '#e8eef5', name: 'Blanco' },
      { id: '#52ffea', name: 'Neón Cian' },
      { id: '#ffd147', name: 'Dorado' },
    ],
    accessories: [
      { id: 'none',    name: 'Ninguno' },
      { id: 'glasses', name: 'Lentes' },
      { id: 'visor',   name: 'Gafas Neón' },
      { id: 'cape',    name: 'Capa Real' },
      { id: 'scarf',   name: 'Bufanda Roja' },
      { id: 'foxtail', name: 'Cola Zorra' },
      { id: 'ari_tail', name: 'Cola Malva' },
      { id: 'crown',   name: 'Corona' },
      { id: 'bandana', name: 'Bandana' },
      { id: 'cheeks',  name: 'Chapitas' },
    ],
  };

  const OUTFIT_PRESETS = {
    kiuto:   { skin: 'light', hair: 'short',     hairColor: '#1b1822', shirt: 'tee',      shirtColor: '#f2c522', pants: 'jeans',   pantColor: '#5c6678', boots: 'sneakers', bootColor: '#d93226', accessory: 'cheeks' },
    jimenez: { skin: 'light', hair: 'pompadour', hairColor: '#1b1822', shirt: 'suit',     shirtColor: '#2e5be6', pants: 'slacks',  pantColor: '#232634', boots: 'formal',   bootColor: '#2b2420', accessory: 'none' },
    zoe:     { skin: 'tan',   hair: 'twintails', hairColor: '#1b1822', shirt: 'hoodie',   shirtColor: '#3b4252', pants: 'shorts',  pantColor: '#232634', boots: 'combat',   bootColor: '#2b2420', accessory: 'none' },
    pez:     { skin: 'tan',   hair: 'chefhat',   hairColor: '#1b1822', shirt: 'chef',     shirtColor: '#f5f2eb', pants: 'slacks',  pantColor: '#232634', boots: 'formal',   bootColor: '#2b2420', accessory: 'none' },
    edu:     { skin: 'pale',  hair: 'bald',      hairColor: '#1b1822', shirt: 'tactical', shirtColor: '#3b4252', pants: 'cargo',   pantColor: '#232634', boots: 'combat',   bootColor: '#2b2420', accessory: 'visor' },
    lluvia:  { skin: 'light', hair: 'long',      hairColor: '#6e472b', shirt: 'hoodie',   shirtColor: '#ff85c0', pants: 'jeans',   pantColor: '#2c4a7a', boots: 'leather',  bootColor: '#7a4424', accessory: 'glasses' },
    gaby:    { skin: 'light', hair: 'curly',     hairColor: '#1b1822', shirt: 'jacket',   shirtColor: '#7c3aed', pants: 'jeans',   pantColor: '#232634', boots: 'combat',   bootColor: '#2b2420', accessory: 'cheeks' },
    faire:   { skin: 'warm',  hair: 'beard',     hairColor: '#1b1822', shirt: 'tee',      shirtColor: '#3b4252', pants: 'cargo',   pantColor: '#3d5a3a', boots: 'leather',  bootColor: '#7a4424', accessory: 'glasses' },
    oscar:   { skin: 'pale',  hair: 'beanie',    hairColor: '#e8eef5', shirt: 'jacket',   shirtColor: '#d93226', pants: 'sport',   pantColor: '#5c6678', boots: 'sneakers', bootColor: '#e8eef5', accessory: 'none' },
    zorra:   { skin: 'light', hair: 'ari_hair',  hairColor: '#e87d45', shirt: 'ari_crop', shirtColor: '#2c242e', pants: 'ari_skirt', pantColor: '#231c26', boots: 'ari_kicks', bootColor: '#221c26', accessory: 'ari_tail' },
    nuack:   { skin: 'duck',  hair: 'duck_head', hairColor: '#f8f8fb', shirt: 'hoodie',   shirtColor: '#2a252d', pants: 'jeans',     pantColor: '#2d2830', boots: 'sneakers',  bootColor: '#252128', accessory: 'none' },
  };
  OUTFIT_PRESETS.ari = OUTFIT_PRESETS.zorra;

  function adjustHex(hex, amt) {
    const n = parseInt((hex || '#888888').replace('#', ''), 16);
    const r = Math.max(0, Math.min(255, ((n >> 16) & 255) + amt));
    const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
    const b = Math.max(0, Math.min(255, (n & 255) + amt));
    return `rgb(${r},${g},${b})`;
  }

  // ---- DEDICATED HIGH-DETAIL 32x42 PIXEL-ART SPRITE FOR ARI (matches reference!) ----
  let ariSpriteCache = null;
  function buildAriSpriteHD() {
    if (ariSpriteCache) return ariSpriteCache;
    // Exact palette sampled from user's pixel-art reference
    const pal = {
      'K': '#1c1118', // dark plum-black outline
      'H': '#e8824c', // main ginger-orange hair
      'h': '#f7a872', // bright hair highlight
      'd': '#b3542d', // hair shadow
      'W': '#fff7f2', // white ear fluff / tail tip / sneakers
      'w': '#e3d8de', // soft white shadow
      'S': '#ffe8d8', // fair skin
      's': '#e6bfa8', // skin shadow
      'E': '#3b181b', // deep warm dark eye
      'e': '#7d2f2b', // crimson-brown lower eye
      'C': '#2d2430', // charcoal off-shoulder sweater
      'c': '#453848', // sweater highlight
      'x': '#1e1621', // sweater/skirt shadow
      'M': '#e8e0ea', // cute chest emblem
      'T': '#2a222c', // thigh-high stockings
      'B': '#1f1821', // sneaker dark body
    };
    const rows = [
      '................................',
      '.............KK..KK.............',
      '............KHHK..KK............',
      '...........KHHHK..KKK...........',
      '...........KHWHK..KHK...........',
      '...........KHWWhKKKHK...........',
      '..........KHHWWHHHhHKK..........',
      '..........KHHWHhhhhhHHK.........',
      '.........KHHHhHhhhhhHHK.........',
      '........KHHhhhHhhhHhHHKK........',
      '.......KHHhHHhHHHHHhHHHK........',
      '........KHHHdHHSSHHdHHHK........',
      '.......KdHHdHKSssSKdHHdK........',
      '......KddHddKKEWSEKEdHdK........',
      '.......KddHdKKeSSEKeSHdK........',
      '........KddHKKSSSSSSKddK........',
      '.........KddHKKSsssKdddK........',
      '........KddHKSSCCKKdHHdK........',
      '.......KddHKSCCxCCCKdHdK........',
      '......KddHKCCCCCCCCCKddK........',
      '.....KddHKCCCcMxxMcCKddK........',
      '....KdddKCCCccMMMMcCKKdK........',
      '...KddddKCCcCCCCCCCCCKdK........',
      '..KWWwwK.KCcCCxCCxCCCKK.........',
      '.KWWWWwK.KCCxxCxxCxxCKK.........',
      '.KWWWwHK.KxxCxCCxCxCxKK.........',
      '.KWWwHHHK.KKSSxKKxSSKK..........',
      '..KwHHHHK..KWWwKKwWWK...........',
      '..KHHHHHK..KTTTKKTTTK...........',
      '...KddHHK..KTTxKKxTTK...........',
      '....KddHK..KTTxKKxTTK...........',
      '.....KKK...KTTxKKxTTK...........',
      '...........KBBxKKxBBK...........',
      '...........KBWxKKxWBK...........',
      '...........KBWxKKxWBK...........',
      '..........KKWWKKKKWWKK..........',
      '..........KWWwKKKKwWWK..........',
      '..........KKKKKKKKKKKK..........',
      '................................',
    ];
    const base = fromAscii(rows, pal);
    const makeFrame = (frameIdx) => {
      const { c, g } = makeCanvas(32, 39);
      const bob = frameIdx === 1 ? -1 : 0;
      g.drawImage(base, 0, bob);
      if (frameIdx === 1) {
        // Subtle tail wag + left step lift
        g.clearRect(0, 23, 9, 10);
        g.drawImage(base, 0, 23, 9, 10, 0, 22, 9, 10);
      } else if (frameIdx === 2) {
        // Subtle right step bounce
        g.clearRect(16, 32, 8, 7);
        g.drawImage(base, 16, 32, 8, 7, 16, 31, 8, 7);
      }
      return c;
    };
    const frames = [makeFrame(0), makeFrame(1), makeFrame(2)];
    ariSpriteCache = { frames, flash: makeFlash(frames[0]) };
    return ariSpriteCache;
  }

  const customHeroCache = {};
  function buildCustomHero(rawOutfit) {
    const o = Object.assign({}, OUTFIT_PRESETS.kiuto, rawOutfit || {});
    if (
      o.skin === 'light' &&
      o.hair === 'ari_hair' &&
      o.shirt === 'ari_crop' &&
      o.pants === 'ari_skirt' &&
      o.boots === 'ari_kicks' &&
      o.accessory === 'ari_tail'
    ) {
      return buildAriSpriteHD();
    }
    const cacheKey = JSON.stringify(o);
    if (customHeroCache[cacheKey]) return customHeroCache[cacheKey];

    const skinObj = CUSTOM_CATALOG.skins.find((s) => s.id === o.skin) || CUSTOM_CATALOG.skins[0];
    const hc = o.hairColor || '#1b1822';
    const hcHi = adjustHex(hc, 34);
    const hcDk = adjustHex(hc, -28);
    const sc = o.shirtColor || '#f2c522';
    const scHi = adjustHex(sc, 28);
    const scDk = adjustHex(sc, -34);
    const pc = o.pantColor || '#2c4a7a';
    const pcDk = adjustHex(pc, -30);
    const bc = o.bootColor || '#2b2420';
    const bcHi = adjustHex(bc, 32);
    const K = '#120e17';

    // Generate 3 frames: 0=idle, 1=walkA, 2=walkB on a 20x26 grid, then upscale32Bit -> 40x52 HD
    const frames = [0, 1, 2].map((frameIdx) => {
      const { c, g } = makeCanvas(20, 26);
      const px = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
      const bob = frameIdx === 0 ? 0 : (frameIdx === 1 ? -1 : 0);
      const lFootDy = frameIdx === 1 ? -1 : (frameIdx === 2 ? 1 : 0);
      const rFootDy = frameIdx === 2 ? -1 : (frameIdx === 1 ? 1 : 0);

      // ---- LAYER 0: BACK ACCESSORIES (Cape / Fox Tail / Back Long Hair) ----
      if (o.accessory === 'cape') {
        px(3, 13 + bob, 14, 9, K);
        px(4, 14 + bob, 12, 7, '#a81c2e');
        px(5, 14 + bob, 10, 5, '#d93245');
        px(4, 20 + bob, 12, 1, '#ffd147');
      }
      if (o.accessory === 'foxtail') {
        const wag = frameIdx === 1 ? -1 : 0;
        px(1, 16 + bob + wag, 5, 6, K);
        px(2, 17 + bob + wag, 4, 4, '#f08a24');
        px(1, 17 + bob + wag, 2, 2, '#fff5e0');
      }
      if (o.accessory === 'ari_tail') {
        const wag = frameIdx === 1 ? -1 : 0;
        px(0, 14 + bob + wag, 6, 8, K);
        px(1, 15 + bob + wag, 5, 6, '#e87d45');
        px(2, 15 + bob + wag, 3, 2, '#f7a46a');
        px(1, 19 + bob + wag, 4, 2, '#b35229');
        px(0, 15 + bob + wag, 2, 5, '#fff5f0');
        px(1, 15 + bob + wag, 2, 3, '#fff5f0');
      }
      if (o.hair === 'long' || o.hair === 'curly' || o.hair === 'twintails' || o.hair === 'ari_hair') {
        px(4, 9 + bob, 12, 9, K);
        px(5, 10 + bob, 10, 7, hcDk);
        if (o.hair === 'ari_hair') {
          px(3, 12 + bob, 14, 7, K);
          px(4, 12 + bob, 12, 6, hcDk);
          px(5, 11 + bob, 10, 4, hc);
        }
      }

      // ---- LAYER 1: LEGS / PANTS + BOOTS (y = 19..25) ----
      const lY = 20 + lFootDy;
      const rY = 20 + rFootDy;
      // Pants hip & legs
      px(6, 18 + bob, 8, 3, K);
      px(7, 19 + bob, 6, 2, pc);
      // Left leg (x=6..9), Right leg (x=10..13)
      if (o.pants === 'ari_skirt') {
        // Dark charcoal pleated mini-skirt + bare upper thigh peek + dark thigh-highs w/ white stripe
        px(5, 18 + bob, 10, 2, K);
        px(6, 18 + bob, 8, 2, pc);
        px(7, 19 + bob, 1, 1, '#1a141d'); px(10, 19 + bob, 1, 1, '#1a141d'); px(12, 19 + bob, 1, 1, '#1a141d');
        // Bare upper thigh peek
        px(6, lY, 3, 1, skinObj.base); px(11, rY, 3, 1, skinObj.shade);
        // Dark thigh-high stockings with crisp light stripe at top
        px(6, lY + 1, 4, 2, K); px(7, lY + 1, 2, 2, '#2a222c'); px(7, lY + 1, 2, 1, '#e8e2ec');
        px(10, rY + 1, 4, 2, K); px(11, rY + 1, 2, 2, '#2a222c'); px(11, rY + 1, 2, 1, '#e8e2ec');
      } else if (o.pants === 'shorts') {
        px(6, 19 + bob, 4, 2, pc); px(10, 19 + bob, 4, 2, pcDk);
        // Bare lower legs
        px(6, lY + 1, 3, 2, K); px(7, lY + 1, 2, 2, skinObj.base);
        px(11, rY + 1, 3, 2, K); px(11, rY + 1, 2, 2, skinObj.shade);
      } else {
        px(6, lY, 4, 3, K); px(7, lY, 2, 3, pc);
        px(10, rY, 4, 3, K); px(11, rY, 2, 3, pcDk);
        if (o.pants === 'greaves') {
          px(7, lY + 1, 2, 1, '#cbd5e1'); px(11, rY + 1, 2, 1, '#94a3b8');
        } else if (o.pants === 'sport') {
          px(6, lY, 1, 3, '#f8fafc'); px(13, rY, 1, 3, '#f8fafc');
        } else if (o.pants === 'cargo') {
          px(6, lY + 1, 1, 2, pcDk); px(13, rY + 1, 1, 2, pcDk);
        }
      }
      // Belt line
      if (o.pants !== 'ari_skirt') {
        px(6, 18 + bob, 8, 1, '#261e1a');
        px(9, 18 + bob, 2, 1, '#ffd147');
      }

      // Boots / Shoes (y = 22..25)
      const drawBoot = (bx, by) => {
        px(bx - 1, by, 5, 3, K);
        px(bx, by + 1, 3, 1, bc);
        if (o.boots === 'sneakers') {
          px(bx, by + 2, 4, 1, '#f8fafc'); // white sole
          px(bx + 2, by + 1, 1, 1, '#ffffff');
        } else if (o.boots === 'combat') {
          px(bx, by, 3, 2, bc);
          px(bx, by + 2, 4, 1, '#18181b');
          px(bx + 1, by, 1, 1, bcHi);
        } else if (o.boots === 'leather') {
          px(bx, by, 3, 1, bcHi); // folded cuff
          px(bx, by + 1, 4, 1, bc);
          px(bx, by + 2, 4, 1, '#3b2010');
        } else if (o.boots === 'iron') {
          px(bx, by, 3, 2, '#94a3b8');
          px(bx, by, 2, 1, '#e2e8f0');
          px(bx, by + 2, 4, 1, '#475569');
        } else if (o.boots === 'neon') {
          px(bx, by, 3, 2, '#1e293b');
          px(bx, by + 2, 4, 1, bc); // glowing sole
          px(bx + 2, by + 1, 1, 1, '#ffffff');
        } else if (o.boots === 'ari_kicks') {
          // Black & white high-top sneakers matching Ari pixel art
          px(bx, by, 3, 2, '#221c26'); // dark high-top body
          px(bx + 1, by, 1, 1, '#f8f5f8'); // white lace
          px(bx + 2, by + 1, 1, 1, '#f8f5f8'); // white accent
          px(bx, by + 2, 4, 1, '#f8f5f8'); // crisp white sole & toe
        } else {
          // formal
          px(bx, by + 1, 4, 1, bc);
          px(bx + 2, by + 1, 1, 1, bcHi);
          px(bx, by + 2, 4, 1, '#111116');
        }
      };
      drawBoot(6, Math.min(23, lY + 2));
      drawBoot(11, Math.min(23, rY + 2));

      // ---- LAYER 2: TORSO / SHIRT / ARMS (y = 13..18) ----
      px(5, 13 + bob, 10, o.shirt === 'ari_crop' ? 5 : 6, K);
      px(6, 13 + bob, 8, 5, sc);
      px(6, 13 + bob, 8, 1, scHi);
      px(6, 17 + bob, 8, 1, scDk);
      // Shirt style details
      if (o.shirt === 'suit') {
        px(9, 13 + bob, 2, 4, '#f8fafc'); // white shirt V
        px(9, 14 + bob, 2, 3, '#111827'); // tie
        px(6, 14 + bob, 2, 3, scHi);
      } else if (o.shirt === 'jacket') {
        px(8, 13 + bob, 4, 5, '#e2e8f0'); // inner tee
        px(6, 13 + bob, 2, 5, sc); px(12, 13 + bob, 2, 5, scDk);
        px(8, 14 + bob, 1, 3, scDk); px(11, 14 + bob, 1, 3, scDk);
      } else if (o.shirt === 'armor') {
        px(4, 13 + bob, 3, 3, '#cbd5e1'); px(13, 13 + bob, 3, 3, '#94a3b8'); // pauldrons
        px(7, 14 + bob, 6, 3, scHi);
        px(9, 14 + bob, 2, 3, '#ffd147'); // chest emblem
      } else if (o.shirt === 'hoodie') {
        px(7, 13 + bob, 6, 1, scDk);
        px(8, 14 + bob, 1, 2, '#f8fafc'); px(11, 14 + bob, 1, 2, '#f8fafc'); // strings
        px(7, 16 + bob, 6, 2, scDk); // front pocket
      } else if (o.shirt === 'chef') {
        px(6, 13 + bob, 8, 5, '#f8f6f0');
        px(8, 14 + bob, 1, 1, '#262626'); px(11, 14 + bob, 1, 1, '#262626');
        px(8, 16 + bob, 1, 1, '#262626'); px(11, 16 + bob, 1, 1, '#262626');
      } else if (o.shirt === 'ari_crop') {
        // Oversized off-shoulder dark charcoal sweater + cute tiny pale bow/cat emblem
        px(6, 13 + bob, 3, 1, skinObj.base); // bare left shoulder peek
        px(9, 13 + bob, 5, 1, sc);
        px(6, 14 + bob, 8, 4, sc);
        px(6, 14 + bob, 8, 1, scHi);
        px(6, 17 + bob, 8, 1, scDk);
        // Cute pale emblem in middle of chest
        px(8, 15 + bob, 1, 1, '#e2dbe6'); px(11, 15 + bob, 1, 1, '#e2dbe6');
        px(9, 16 + bob, 2, 1, '#e2dbe6');
      } else if (o.shirt === 'tactical') {
        px(6, 13 + bob, 8, 5, sc);
        px(6, 15 + bob, 3, 2, scDk); px(11, 15 + bob, 3, 2, scDk); // pouches
        px(9, 13 + bob, 2, 5, '#1f2937'); // zipper
      } else {
        // classic tee
        px(9, 13 + bob, 2, 1, skinObj.shade);
      }
      // Arms & hands
      if (o.shirt === 'ari_crop') {
        px(4, 14 + bob, 2, 4, K); px(4, 14 + bob, 2, 2, sc); px(4, 16 + bob, 2, 1, '#261b20'); px(4, 17 + bob, 2, 1, skinObj.base);
        px(14, 14 + bob, 2, 4, K); px(14, 14 + bob, 2, 2, scDk); px(14, 16 + bob, 2, 1, '#261b20'); px(14, 17 + bob, 2, 1, skinObj.shade);
      } else {
        px(4, 14 + bob, 2, 4, K); px(4, 14 + bob, 2, 2, sc); px(4, 16 + bob, 2, 2, skinObj.base);
        px(14, 14 + bob, 2, 4, K); px(14, 14 + bob, 2, 2, scDk); px(14, 16 + bob, 2, 2, skinObj.shade);
      }

      // ---- LAYER 3: HEAD / FACE (y = 5..12) ----
      px(5, 5 + bob, 10, 8, K);
      px(6, 6 + bob, 8, 6, skinObj.base);
      px(6, 11 + bob, 8, 1, skinObj.shade);
      if (o.skin === 'fox') {
        // Ari white fox muzzle/cheeks
        px(7, 10 + bob, 6, 2, '#fff5e0');
      }
      // Expressive 3/4 eyes (looking slightly right)
      if (o.hair === 'duck_head') {
        // Simple vertical black duck eyes (matching Ñuack reference!)
        px(8, 8 + bob, 1, 2, '#120e17');
        px(12, 8 + bob, 1, 2, '#120e17');
      } else if (o.hair === 'ari_hair') {
        // Warm deep crimson-brown eyes matching Ari pixel art
        px(8, 8 + bob, 2, 2, '#4a1d1f'); px(8, 9 + bob, 1, 1, '#7a2926'); px(8, 8 + bob, 1, 1, '#ffffff');
        px(12, 8 + bob, 2, 2, '#4a1d1f'); px(12, 9 + bob, 1, 1, '#7a2926'); px(12, 8 + bob, 1, 1, '#ffffff');
      } else {
        px(8, 8 + bob, 2, 2, '#120e17'); px(8, 8 + bob, 1, 1, '#ffffff');
        px(12, 8 + bob, 2, 2, '#120e17'); px(12, 8 + bob, 1, 1, '#ffffff');
      }

      // ---- LAYER 4: HAIR / HAT ----
      if (o.hair === 'short') {
        px(5, 4 + bob, 10, 3, K); px(6, 5 + bob, 8, 2, hc); px(7, 5 + bob, 4, 1, hcHi);
        px(5, 6 + bob, 2, 3, hc);
      } else if (o.hair === 'pompadour') {
        px(5, 3 + bob, 11, 4, K); px(6, 4 + bob, 9, 3, hc); px(8, 4 + bob, 6, 1, hcHi);
        px(5, 6 + bob, 2, 3, hcDk);
      } else if (o.hair === 'twintails') {
        px(5, 4 + bob, 10, 3, K); px(6, 5 + bob, 8, 2, hc);
        px(3, 6 + bob, 3, 7, K); px(4, 7 + bob, 2, 5, hc); px(4, 10 + bob, 2, 2, '#ff85c0');
        px(14, 6 + bob, 3, 7, K); px(14, 7 + bob, 2, 5, hc); px(14, 10 + bob, 2, 2, '#ff85c0');
      } else if (o.hair === 'long') {
        px(5, 4 + bob, 10, 3, K); px(6, 5 + bob, 8, 2, hc); px(7, 5 + bob, 4, 1, hcHi);
        px(4, 6 + bob, 2, 8, hc); px(14, 6 + bob, 2, 8, hcDk);
      } else if (o.hair === 'curly') {
        px(4, 3 + bob, 12, 4, K); px(5, 4 + bob, 10, 3, hc); px(7, 4 + bob, 4, 1, hcHi);
        px(3, 6 + bob, 3, 6, hc); px(14, 6 + bob, 3, 6, hcDk);
      } else if (o.hair === 'beard') {
        px(5, 4 + bob, 10, 3, K); px(6, 5 + bob, 8, 2, hc);
        px(6, 10 + bob, 8, 3, hc); px(7, 11 + bob, 6, 2, hcDk); // full beard
      } else if (o.hair === 'beanie') {
        px(5, 3 + bob, 10, 4, K); px(6, 4 + bob, 8, 3, '#d93226');
        px(6, 5 + bob, 8, 1, '#18181b'); px(8, 4 + bob, 1, 3, '#18181b'); px(11, 4 + bob, 1, 3, '#18181b');
        px(9, 2 + bob, 2, 2, '#d93226'); // pom-pom
        px(5, 7 + bob, 2, 2, hc); px(13, 7 + bob, 2, 2, hc); // bangs
      } else if (o.hair === 'ari_hair') {
        // Tall orange fox ears with white inner fluff + cute ahoge + fluffy layered ginger hair
        px(4, 0 + bob, 4, 6, K); px(5, 1 + bob, 2, 5, hc); px(6, 3 + bob, 1, 2, '#fff5f0');
        px(12, 0 + bob, 4, 6, K); px(13, 1 + bob, 2, 5, hc); px(13, 3 + bob, 1, 2, '#fff5f0');
        px(9, 2 + bob, 2, 2, hcHi); // tiny ahoge curl
        px(5, 4 + bob, 10, 3, K); px(6, 5 + bob, 8, 2, hc); px(7, 5 + bob, 4, 1, hcHi);
        px(4, 6 + bob, 2, 8, hc); px(14, 6 + bob, 2, 8, hcDk); // fluffy side layers
        px(3, 8 + bob, 1, 2, hc); px(16, 8 + bob, 1, 2, hcDk); // side tufts
      } else if (o.hair === 'duck_head') {
        // Fluffy white duck crown + cute top feather tuft + protruding bright orange bill!
        px(7, 2 + bob, 3, 3, K); px(8, 3 + bob, 2, 2, '#f8f8fb'); // top tuft
        px(6, 3 + bob, 1, 1, '#f8f8fb');
        px(5, 4 + bob, 10, 3, K); px(6, 5 + bob, 8, 2, '#f8f8fb'); // round head top
        // Iconic orange duck bill jutting right
        px(10, 9 + bob, 7, 3, K);
        px(10, 10 + bob, 6, 1, '#ff9e2c');
        px(11, 10 + bob, 5, 1, '#ffae42');
        px(10, 11 + bob, 5, 1, '#d96f14');
      } else if (o.hair === 'fox') {
        // Cute pointed fox ears!
        px(5, 2 + bob, 4, 4, K); px(6, 3 + bob, 2, 3, hc); px(6, 4 + bob, 1, 2, '#fff5e0');
        px(11, 2 + bob, 4, 4, K); px(12, 3 + bob, 2, 3, hc); px(13, 4 + bob, 1, 2, '#fff5e0');
        px(6, 5 + bob, 8, 2, hc); px(7, 5 + bob, 4, 1, hcHi);
        px(5, 6 + bob, 1, 4, hc); px(14, 6 + bob, 1, 4, hcDk);
      } else if (o.hair === 'chefhat') {
        px(5, 1 + bob, 10, 5, K);
        px(6, 2 + bob, 8, 4, '#ffffff');
        px(7, 2 + bob, 2, 2, '#e2e8f0'); px(11, 2 + bob, 2, 2, '#e2e8f0');
        px(6, 5 + bob, 8, 1, '#cbd5e1');
      } else if (o.hair === 'spiky') {
        px(4, 3 + bob, 12, 4, K);
        px(5, 4 + bob, 10, 3, hc);
        px(6, 2 + bob, 2, 2, hcHi); px(10, 2 + bob, 2, 2, hcHi); px(13, 3 + bob, 2, 2, hc);
      } else if (o.hair === 'bald') {
        px(8, 6 + bob, 3, 1, '#ffffff'); // shiny head glint
      }

      // ---- LAYER 5: FRONT ACCESSORIES ----
      if (o.accessory === 'cheeks') {
        px(6, 10 + bob, 2, 1, skinObj.blush); px(12, 10 + bob, 2, 1, skinObj.blush);
      } else if (o.accessory === 'glasses') {
        px(7, 8 + bob, 3, 3, '#18181b'); px(11, 8 + bob, 3, 3, '#18181b');
        px(8, 9 + bob, 1, 1, '#bfefff'); px(12, 9 + bob, 1, 1, '#bfefff');
        px(10, 9 + bob, 1, 1, '#18181b');
      } else if (o.accessory === 'visor') {
        px(7, 8 + bob, 7, 2, '#111827');
        px(8, 8 + bob, 6, 2, '#52ffea');
        px(9, 8 + bob, 3, 1, '#ffffff');
      } else if (o.accessory === 'scarf') {
        px(5, 12 + bob, 10, 2, K);
        px(6, 12 + bob, 8, 2, '#e63946');
        px(6, 14 + bob, 2, 3, '#d93226');
      } else if (o.accessory === 'crown') {
        px(6, 2 + bob, 8, 3, K);
        px(7, 3 + bob, 6, 2, '#ffd147');
        px(7, 2 + bob, 1, 1, '#ffd147'); px(9, 2 + bob, 2, 1, '#ffd147'); px(12, 2 + bob, 1, 1, '#ffd147');
        px(9, 4 + bob, 2, 1, '#ff3859');
      } else if (o.accessory === 'bandana') {
        px(5, 6 + bob, 10, 2, '#e63946');
        px(3, 6 + bob, 2, 2, '#b91c1c');
      }

      return upscale32Bit(c);
    });

    const result = { frames, flash: makeFlash(frames[0]) };
    customHeroCache[cacheKey] = result;
    return result;
  }

  // ---- 4 SEPARATE 32-BIT WEAPON SPRITES (facing right, rotated toward aim in game.js) ----
  function makeWeaponSprite(rows, pal) {
    return upscale32Bit(fromAscii(rows, Object.assign({ K: '#111018' }, pal)));
  }
  const WEAPONS_32 = {
    rifle: makeWeaponSprite([
      '.......KKKK.......',
      '......KCCCCK......',
      '.KKKKKGGGGGGKKKKK.',
      'KRRRRGGGGGGGGGGGGK',
      'KRRRRGGGGGGGGGGYYK',
      '.KKKKKGGGKKKGGKKK.',
      '.....KGGK..KGGK...',
      '.....KKKK..KKKK...',
    ], { G: '#64748b', R: '#d93226', C: '#52ffea', Y: '#ffd147' }),
    shotgun: makeWeaponSprite([
      '..................',
      '...KKKKKKKKKKKKKK.',
      '..KGGGGGGGGGGGGGGK',
      'KKWWWWGGGGGGGGGGYK',
      'KWWWWWKKKKKKKKKKKK',
      'KKWWKK.KWWWWK.....',
      '.KKKK..KKKKKK.....',
      '..................',
    ], { G: '#94a3b8', W: '#9c5a2c', Y: '#ff9f1c' }),
    smg: makeWeaponSprite([
      '....KKKKKK........',
      '...KCCCCCCK.......',
      '..KGGGGGGGGKKKK...',
      '.KGGCCCCCCCCGGGK..',
      '.KGGGGGGGGGGGGGKK.',
      '..KKKKGGKKKGKKKK..',
      '.....KGGK.KGGK....',
      '.....KKKK.KKKK....',
    ], { G: '#475569', C: '#38bdf8' }),
    cannon: makeWeaponSprite([
      '...KKKKKKKKKKK....',
      '..KPPPPPPPPPPPKKK.',
      '.KPPCCCCCCCCCCPPPK',
      'KGGGCCCCCCCCCCYYYK',
      'KGGGCCCCCCCCCCYYYK',
      '.KPPCCCCCCCCCCPPPK',
      '..KPPPPPPPPPPPKKK.',
      '...KKKKKKKKKKK....',
    ], { G: '#334155', P: '#7c3aed', C: '#52ffea', Y: '#ffd147' }),
    prism: makeWeaponSprite([
      '....KKKKKKKKKK....',
      '..KKCCCCCCCCCCKK..',
      '.KGGCCCCCCCCCCWWK.',
      'KGGGCCWWCCCCWWCCCK',
      'KGGGCCCCCCCCCCWWWK',
      '..KKGGGGGGGGGGKK..',
      '....KGGK..KGGK....',
      '....KKKK..KKKK....',
    ], { G: '#1e293b', C: '#52ffea', W: '#e0ffff' }),
    astral: makeWeaponSprite([
      '..KKKKKKKKKKKKKK..',
      '.KPPYYYYYYYYYYPPK.',
      'KGGPCCCCCCCCCCPPYK',
      'KGGPWWCCCCCCWWPPYK',
      'KGGPCCCCCCCCCCPPYK',
      '.KPPYYYYYYYYYYPPK.',
      '..KKKKKGGGGKKKKK..',
      '.......KKKK.......',
    ], { G: '#1f1636', P: '#d946ef', C: '#52ffea', Y: '#ffe17d', W: '#ffffff' }),
  };

  // Upgrade all 10 classic hero skins to the new 3/4 32-bit Paper-Doll sprites!
  for (const key of Object.keys(SKINS)) {
    if (OUTFIT_PRESETS[key]) {
      const built = buildCustomHero(OUTFIT_PRESETS[key]);
      SKINS[key].frames = built.frames;
      SKINS[key].preset = OUTFIT_PRESETS[key];
    } else {
      SKINS[key].frames = SKINS[key].frames.map((f) => upscale32Bit(f));
    }
  }
  const p0HD = SKINS.kiuto.frames[0];
  const p1HD = SKINS.kiuto.frames[1];
  const eggHD = upscale32Bit(eggSac);
  const emberHD = upscale32Bit(emberPile);

  return {
    is32Bit: true,
    player: [p0HD, p1HD],
    skins: SKINS,
    weapons: WEAPONS_32,
    customCatalog: CUSTOM_CATALOG,
    outfitPresets: OUTFIT_PRESETS,
    buildCustomHero,
    scuttler: upgradeSet(scuttler),
    runner: upgradeSet(runner),
    tank: upgradeSet(tank),
    spitter: upgradeSet(spitter),
    bomber: upgradeSet(bomber),
    charger: upgradeSet(charger),
    frostmage: upgradeSet(frostmage),
    voidstalker: upgradeSet(voidstalker),
    shadowpriest: upgradeSet(shadowpriest),
    infernal: upgradeSet(infernal),
    broodmother: upgradeSet(broodmother),
    cinderhound: upgradeSet(cinderhound),
    bonescarab: upgradeSet(bonescarab),
    emberPile: { normal: emberHD, flash: makeFlash(emberHD) },
    pyromancer: upgradeSet(pyromancer),
    runesentinel: upgradeSet(runesentinel),
    frostabom: upgradeSet(frostabom),
    boss1: upgradeBoss(boss1Normal, boss1Enraged, 'enraged'),
    boss2: upgradeBoss(boss2Normal, boss2Curled, 'curled'),
    boss3: upgradeBoss(boss3Normal, boss3Desp, 'desp'),
    boss4: upgradeBoss(boss4Normal, boss4Enraged, 'enraged'),
    boss5: upgradeBoss(boss5Normal, boss5Enraged, 'enraged'),
    boss6: upgradeBoss(boss6Normal, boss6Enraged, 'enraged'),
    boss7: upgradeBoss(boss7Normal, boss7Enraged, 'enraged'),
    boss8: upgradeBoss(boss8Normal, boss8Enraged, 'enraged'),
    boss9: upgradeBoss(boss9Normal, boss9Enraged, 'enraged'),
    eggSac: { normal: eggHD, flash: makeFlash(eggHD) },
    clutter: {
      can: upscale32Bit(canSprite),
      cup: upscale32Bit(cupSprite),
      pizza: upscale32Bit(pizzaSprite),
      bone: upscale32Bit(boneSprite),
      crystal: upscale32Bit(crystalSprite),
    },
  };
})();
