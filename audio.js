// SNES / 16-bit Chiptune Music Sequencer & Punchy Retro SFX Engine
// Pure Web Audio API — 4 distinct looping SNES tracks + boss theme + crisp SFX

class SNESAudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicEnabled = true;
    this.masterVol = 0.85;
    this.musicVol = 0.38;
    this.sfxVol = 0.85;
    this.noiseBuffer = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;

    this.currentTrack = null;
    this.step = 0;
    this.seqTimer = null;
    this.nextNoteTime = 0;
    this.lookaheadSec = 0.13;
    this.sfxCooldowns = {};
    this.compressor = null;
    this.reverbSend = null;
    this.padGain = null;
  }

  _canPlay(key, minMs) {
    const t = performance.now();
    const last = this.sfxCooldowns[key] || 0;
    if (t - last < minMs) return false;
    this.sfxCooldowns[key] = t;
    return true;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();

      // 32-bit Master Bus: gentle compressor prevents clipping & audio crackle on busy fights
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -14;
      this.compressor.knee.value = 18;
      this.compressor.ratio.value = 4;
      this.compressor.attack.value = 0.004;
      this.compressor.release.value = 0.16;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.masterVol;
      this.compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicEnabled ? this.musicVol * 0.55 : 0;
      this.musicGain.connect(this.compressor);

      // Warm subtle PS1/32-bit ambient echo bus (replaces duplicate echo oscillators)
      const delay = this.ctx.createDelay(0.6);
      delay.delayTime.value = 0.26;
      const delayLp = this.ctx.createBiquadFilter();
      delayLp.type = 'lowpass';
      delayLp.frequency.value = 2100;
      const delayFb = this.ctx.createGain();
      delayFb.gain.value = 0.26;
      const delayWet = this.ctx.createGain();
      delayWet.gain.value = 0.22;
      delay.connect(delayLp);
      delayLp.connect(delayFb);
      delayFb.connect(delay);
      delayLp.connect(delayWet);
      delayWet.connect(this.musicGain);
      this.reverbSend = delay;

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxVol;
      this.sfxGain.connect(this.compressor);

      this._createNoiseBuffer();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  _createNoiseBuffer() {
    const sr = this.ctx.sampleRate;
    const len = sr * 1.0;
    const buf = this.ctx.createBuffer(1, len, sr);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noiseBuffer = buf;
  }

  setMasterVolume(v) {
    this.masterVol = Math.max(0, Math.min(1, v));
    if (this.masterGain && !this.muted) {
      this.masterGain.gain.value = this.masterVol;
    }
  }

  setMusicVolume(v) {
    this.musicVol = Math.max(0, Math.min(1, v));
    this.musicEnabled = this.musicVol > 0;
    if (this.musicGain) {
      this.musicGain.gain.value = this.musicVol * 0.55;
    }
  }

  setSfxVolume(v) {
    this.sfxVol = Math.max(0, Math.min(1, v));
    if (this.sfxGain) {
      this.sfxGain.gain.value = this.sfxVol;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.masterGain) {
      this.masterGain.gain.value = this.muted ? 0 : this.masterVol;
    }
    return this.muted;
  }

  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    if (this.musicGain) {
      this.musicGain.gain.value = this.musicEnabled ? this.musicVol * 0.55 : 0;
    }
    return this.musicEnabled;
  }

  // MIDI note number to Hz
  _midi(n) {
    return 440 * Math.pow(2, (n - 69) / 12);
  }

  // ---- SNES MUSIC SEQUENCER ----
  // Tracks defined as 32-step 16th-note patterns (0 = rest)
  getTracks() {
    return {
      // World 1: Streaming Room — Heroic upbeat 16-bit SNES action theme (A minor / C major)
      world1: {
        bpm: 136,
        lead: [
          69,0,72,0, 76,0,72,74, 76,0,79,0, 76,0,72,0,
          74,0,72,0, 69,0,67,0, 69,0,72,74, 76,0,0,0,
          81,0,79,0, 76,0,74,72, 74,0,76,0, 72,0,69,0,
          67,0,69,0, 72,0,74,0, 76,0,74,72, 69,0,0,0,
        ],
        bass: [
          45,45,0,45, 45,0,48,0, 43,43,0,43, 43,0,47,0,
          41,41,0,41, 41,0,45,0, 40,40,0,40, 40,43,47,0,
          45,45,0,45, 48,0,52,0, 50,50,0,50, 48,0,45,0,
          43,43,0,43, 47,0,50,0, 45,45,0,43, 45,0,40,0,
        ],
        arp: [
          57,60,64,60, 57,60,64,60, 55,59,62,59, 55,59,62,59,
          53,57,60,57, 53,57,60,57, 52,55,59,55, 52,56,59,56,
          57,60,64,60, 60,64,67,64, 50,53,57,53, 57,60,64,60,
          55,59,62,59, 55,59,62,59, 57,60,64,60, 57,0,52,0,
        ],
      },
      // World 2: Moldy Kitchen — Funky groovy SNES factory/sewer vibe (D minor)
      world2: {
        bpm: 128,
        lead: [
          62,0,65,67, 68,0,67,65, 62,0,0,60, 62,0,65,0,
          69,0,68,67, 65,0,62,0, 60,0,62,0, 65,0,0,0,
          74,0,72,0, 69,0,67,65, 67,0,69,0, 65,0,62,0,
          60,0,62,65, 67,0,65,62, 62,0,0,0, 57,0,60,0,
        ],
        bass: [
          38,0,38,41, 0,43,44,0, 38,0,38,36, 38,0,41,0,
          45,0,45,43, 0,41,38,0, 36,0,38,0, 41,0,43,0,
          38,0,50,0, 48,0,45,0, 43,0,41,0, 38,0,36,0,
          34,0,36,0, 38,0,41,0, 38,38,0,36, 38,0,0,0,
        ],
        arp: [
          50,53,57,53, 50,53,57,53, 50,53,57,53, 48,52,55,52,
          57,60,64,60, 53,57,60,57, 48,52,55,52, 50,53,57,53,
          50,53,57,62, 50,53,57,62, 55,58,62,58, 53,57,60,57,
          46,50,53,50, 48,52,55,52, 50,53,57,53, 50,0,45,0,
        ],
      },
      // World 3: Attic Hive — Dark gothic SNES castle/hive theme (E minor)
      world3: {
        bpm: 142,
        lead: [
          76,0,75,76, 79,0,76,0, 74,0,72,0, 71,0,0,0,
          72,0,71,72, 76,0,72,0, 71,0,69,0, 67,0,66,0,
          64,0,67,0, 71,0,76,0, 79,0,78,76, 75,0,71,0,
          72,0,74,0, 76,0,79,0, 78,0,75,0, 76,0,0,0,
        ],
        bass: [
          40,40,40,40, 43,43,40,40, 38,38,38,38, 35,35,35,35,
          36,36,36,36, 40,40,36,36, 35,35,33,33, 31,31,30,30,
          28,28,31,31, 35,35,40,40, 43,43,40,40, 39,39,35,35,
          36,36,38,38, 40,40,43,43, 42,42,39,39, 40,40,40,0,
        ],
        arp: [
          52,55,59,64, 52,55,59,64, 50,54,57,62, 47,51,54,59,
          48,52,55,60, 48,52,55,60, 47,50,54,59, 43,47,50,55,
          52,55,59,64, 52,55,59,64, 51,54,59,63, 51,54,59,63,
          48,52,55,60, 50,54,57,62, 51,54,59,63, 52,55,59,0,
        ],
      },
      // World 4: Ashen Citadel — Soulslike dark cathedral theme (D minor)
      world4: {
        bpm: 132,
        lead: [
          62,0,65,0, 69,0,67,65, 64,0,62,0, 61,0,0,0,
          62,0,65,0, 70,0,69,67, 65,0,64,0, 62,0,0,0,
          74,0,72,70, 69,0,67,65, 67,0,65,64, 61,0,57,0,
          62,0,64,65, 69,0,70,0, 69,0,61,0, 62,0,0,0,
        ],
        bass: [
          38,38,38,38, 38,38,38,38, 37,37,37,37, 33,33,33,33,
          38,38,38,38, 41,41,41,41, 39,39,37,37, 38,38,38,38,
          46,46,46,46, 45,45,43,43, 41,41,40,40, 37,37,33,33,
          38,38,40,40, 41,41,43,43, 45,45,37,37, 38,38,38,0,
        ],
        arp: [
          50,53,57,62, 50,53,57,62, 49,52,55,61, 45,49,52,57,
          50,53,57,62, 50,55,58,62, 49,52,57,61, 50,53,57,62,
          58,62,65,70, 57,60,64,69, 55,58,62,67, 49,52,57,61,
          50,53,57,62, 53,57,60,65, 49,52,57,61, 50,53,57,0,
        ],
      },
      // World 5: Icecrown Citadel — Epic WoW raid march (C minor)
      world5: {
        bpm: 138,
        lead: [
          60,0,63,0, 67,0,68,67, 65,0,63,0, 62,0,59,0,
          60,0,63,0, 67,0,72,0, 71,0,68,67, 67,0,0,0,
          72,0,75,0, 74,0,72,70, 68,0,67,65, 67,0,62,0,
          63,0,65,0, 67,0,71,0, 72,0,67,0, 60,0,0,0,
        ],
        bass: [
          36,36,36,36, 36,36,36,36, 41,41,41,41, 38,38,35,35,
          36,36,36,36, 39,39,36,36, 43,43,38,38, 43,43,43,43,
          48,48,48,48, 46,46,46,46, 44,44,43,43, 38,38,38,38,
          39,39,41,41, 43,43,47,47, 48,48,43,43, 36,36,36,0,
        ],
        arp: [
          48,51,55,60, 48,51,55,60, 48,53,56,60, 47,50,55,59,
          48,51,55,60, 51,55,60,63, 47,50,55,59, 47,50,55,59,
          60,63,67,72, 58,62,65,70, 56,60,63,68, 50,55,59,62,
          51,55,58,63, 55,59,62,67, 48,51,55,60, 48,51,55,0,
        ],
      },
      // World 6: Void Core — Cosmic Eldritch / Old God tension (F# minor)
      world6: {
        bpm: 148,
        lead: [
          66,0,67,66, 69,0,73,0, 72,0,71,69, 68,0,66,0,
          66,0,67,66, 70,0,74,0, 73,0,72,70, 69,0,0,0,
          78,0,77,75, 74,0,73,72, 70,0,69,67, 66,0,65,0,
          66,0,69,0, 73,0,78,0, 77,0,73,0, 66,0,0,0,
        ],
        bass: [
          42,42,43,42, 42,42,42,42, 45,45,44,44, 41,41,42,42,
          42,42,43,42, 46,46,46,46, 45,45,44,44, 42,42,42,42,
          42,42,41,41, 40,40,39,39, 38,38,37,37, 42,42,41,41,
          42,42,45,45, 49,49,42,42, 41,41,37,37, 42,42,42,0,
        ],
        arp: [
          54,57,61,66, 54,57,61,66, 57,60,64,69, 53,56,61,65,
          54,58,61,66, 54,58,62,66, 57,61,64,69, 54,57,61,66,
          66,69,73,78, 65,68,72,77, 62,66,69,74, 53,56,61,65,
          54,57,61,66, 57,61,66,69, 53,56,61,65, 54,57,61,0,
        ],
      },
      // World 7: Firelands Temple — Molten Percussion March (E Phrygian)
      world7: {
        bpm: 146,
        lead: [
          64,0,65,0, 68,0,69,68, 65,0,64,0, 62,0,0,0,
          64,0,65,0, 71,0,69,68, 65,0,64,0, 64,0,0,0,
          76,0,74,72, 71,0,69,68, 69,0,68,65, 64,0,60,0,
          64,0,65,0, 68,0,71,0, 72,0,68,0, 64,0,0,0,
        ],
        bass: [
          40,40,41,40, 40,40,40,40, 41,41,40,40, 38,38,38,38,
          40,40,41,40, 44,44,41,41, 40,40,38,38, 40,40,40,40,
          40,40,45,45, 44,44,41,41, 40,40,41,41, 40,40,36,36,
          40,40,41,41, 44,44,47,47, 48,48,44,44, 40,40,40,0,
        ],
        arp: [
          52,56,59,64, 52,56,59,64, 53,57,60,65, 50,53,57,62,
          52,56,59,64, 52,56,59,64, 53,57,60,65, 52,56,59,64,
          64,68,71,76, 60,64,69,72, 59,64,68,71, 52,56,59,64,
          52,56,59,64, 53,57,60,65, 52,56,59,64, 52,56,59,0,
        ],
      },
      // World 8: Legion Citadel — Fel-Corrupted Industrial Synth (G minor)
      world8: {
        bpm: 150,
        lead: [
          67,0,70,0, 74,0,73,70, 69,0,67,0, 66,0,0,0,
          67,0,70,0, 75,0,74,70, 72,0,70,69, 67,0,0,0,
          79,0,77,75, 74,0,72,70, 72,0,70,69, 66,0,62,0,
          67,0,69,70, 74,0,75,0, 74,0,66,0, 67,0,0,0,
        ],
        bass: [
          43,43,43,43, 46,46,43,43, 45,45,43,43, 42,42,38,38,
          43,43,43,43, 48,48,46,46, 45,45,42,42, 43,43,43,43,
          51,51,51,51, 50,50,48,48, 46,46,45,45, 42,42,38,38,
          43,43,45,45, 46,46,48,48, 50,50,42,42, 43,43,43,0,
        ],
        arp: [
          55,58,62,67, 55,58,62,67, 57,60,63,69, 54,57,62,66,
          55,58,62,67, 55,60,63,67, 57,60,62,69, 55,58,62,67,
          63,67,70,75, 62,65,69,74, 60,63,67,72, 54,57,62,66,
          55,58,62,67, 58,62,65,70, 54,57,62,66, 55,58,62,0,
        ],
      },
      // World 9: Fallen Titan Throne — Cosmic Final Raid Fanfare (A minor)
      world9: {
        bpm: 154,
        lead: [
          69,0,72,0, 76,0,79,0, 77,0,76,74, 72,0,71,0,
          69,0,72,0, 76,0,81,0, 79,0,77,76, 76,0,0,0,
          81,0,79,77, 76,0,74,72, 74,0,72,71, 69,0,68,0,
          69,0,72,0, 76,0,81,0, 80,0,76,0, 69,0,0,0,
        ],
        bass: [
          45,45,45,45, 48,48,45,45, 41,41,43,43, 45,45,40,40,
          45,45,45,45, 48,48,52,52, 47,47,43,43, 40,40,40,40,
          45,45,43,43, 41,41,40,40, 38,38,40,40, 45,45,44,44,
          45,45,48,48, 52,52,45,45, 44,44,40,40, 45,45,45,0,
        ],
        arp: [
          57,60,64,69, 57,60,64,69, 53,57,60,65, 52,56,59,64,
          57,60,64,69, 57,60,64,69, 55,59,62,67, 52,56,59,64,
          69,72,76,81, 65,69,72,77, 62,65,69,74, 56,59,64,68,
          57,60,64,69, 60,64,69,72, 56,59,64,68, 57,60,64,0,
        ],
      },
      // BOSS BATTLE THEME — Fast, aggressive SNES rock/metal boss rush!
      boss: {
        bpm: 162,
        lead: [
          64,64,67,64, 70,0,69,67, 64,64,67,64, 71,0,70,69,
          76,0,75,74, 72,0,71,69, 70,0,67,0, 64,0,0,0,
          76,76,79,76, 82,0,81,79, 76,76,79,76, 83,0,82,81,
          84,0,83,81, 79,0,78,76, 75,0,71,0, 76,0,0,0,
        ],
        bass: [
          40,40,40,40, 46,46,45,43, 40,40,40,40, 47,47,46,45,
          48,48,48,48, 45,45,45,45, 46,46,43,43, 40,40,39,39,
          40,40,40,40, 46,46,45,43, 40,40,40,40, 47,47,46,45,
          48,48,47,45, 43,43,42,40, 39,39,35,35, 40,40,40,40,
        ],
        arp: [
          52,55,58,64, 52,55,58,64, 52,55,59,64, 52,55,59,64,
          60,64,67,72, 57,60,64,69, 58,62,65,70, 52,55,59,64,
          52,55,58,64, 52,55,58,64, 52,55,59,64, 52,55,59,64,
          60,64,67,72, 59,63,66,71, 59,63,66,71, 52,55,59,64,
        ],
      },
      // Title / Cover Theme: Atmospheric 32-bit RPG nocturnal theme (A minor, soft & heroic)
      title: {
        bpm: 96,
        ambient: true,
        lead: [
          69,0,0,72, 76,0,0,74, 72,0,69,0, 71,0,0,0,
          72,0,0,76, 79,0,0,76, 74,0,72,0, 71,0,0,0,
          69,0,0,72, 76,0,79,81, 79,0,76,0, 74,0,72,0,
          71,0,72,74, 76,0,74,71, 69,0,0,0, 0,0,0,0,
        ],
        bass: [
          45,0,0,0, 45,0,0,0, 41,0,0,0, 43,0,0,0,
          45,0,0,0, 48,0,0,0, 43,0,0,0, 40,0,0,0,
          45,0,0,0, 48,0,0,0, 41,0,0,0, 38,0,0,0,
          40,0,0,0, 40,0,44,0, 45,0,0,0, 45,0,0,0,
        ],
        arp: [
          57,0,60,0, 64,0,60,0, 53,0,57,0, 55,0,59,0,
          57,0,60,0, 60,0,64,0, 55,0,59,0, 52,0,56,0,
          57,0,60,0, 60,0,64,0, 53,0,57,0, 50,0,53,0,
          52,0,56,0, 52,0,59,0, 57,0,60,64, 57,0,0,0,
        ],
      },
    };
  }

  playMusic(trackName) {
    this.init();
    if (this.currentTrack === trackName && this.seqTimer) return;
    this.stopMusic();
    const tracks = this.getTracks();
    const tr = tracks[trackName];
    if (!tr) return;

    this.currentTrack = trackName;
    this.step = 0;
    const stepSec = 60 / tr.bpm / 4; // 16th note
    this.nextNoteTime = this.ctx.currentTime + 0.05;

    const scheduleStep = (stepIdx, t) => {
      if (!this.musicEnabled || this.muted) return;
      const len = tr.lead.length;
      const idx = stepIdx % len;
      // 4-cycle evolving arrangement (A -> B -> C -> D) so music feels rich & non-repetitive
      const cycle = Math.floor(stepIdx / len) % 4;
      const isBreakdown = cycle === 2;
      const isHarmony = cycle === 1 || cycle === 3;
      const isCrescendo = cycle === 3;

      // 1. 32-Bit Warm Filtered Lead (triangle + soft sawtooth blend, octave shift on cycle 1/3)
      const leadNote = tr.lead[idx];
      if (leadNote > 0) {
        const pitch = this._midi(cycle === 1 ? leadNote + 12 : leadNote);
        const leadType = isBreakdown ? 'sine' : (isCrescendo ? 'sawtooth' : 'triangle');
        const leadCut = isBreakdown ? 1400 : (isCrescendo ? 2400 : 1950);
        const leadVol = isBreakdown ? 0.13 : (leadType === 'sawtooth' ? 0.085 : 0.16);
        this._playSynthNote(pitch, t, stepSec * 1.9, leadType, leadVol, leadCut, true);
        if (isHarmony && !isBreakdown && idx % 4 === 0) {
          this._playSynthNote(this._midi(leadNote - 5), t, stepSec * 2.2, 'sine', 0.055, 1600, true);
        }
      }

      // 2. Warm Sustained Pad Chord every 8 steps (32-bit PS1/RPG atmosphere)
      if (idx % 8 === 0) {
        const bassRoot = tr.bass[idx] || tr.bass[idx - 1] || 45;
        const padVol = isBreakdown ? 0.055 : 0.036;
        this._playPad(this._midi(bassRoot + 12), t, stepSec * 8.2, padVol, isBreakdown ? 900 : 1150);
        this._playPad(this._midi(bassRoot + 19), t, stepSec * 8.2, padVol * 0.85, isBreakdown ? 900 : 1150);
      }

      // 3. Punchy Sub Bass (warm lowpass sawtooth)
      const bassNote = tr.bass[idx];
      if (bassNote > 0 && (!isBreakdown || idx % 4 === 0)) {
        this._playSynthNote(this._midi(bassNote), t, stepSec * (isBreakdown ? 2.4 : 0.95), isBreakdown ? 'triangle' : 'sawtooth', isBreakdown ? 0.2 : 0.18, 520, false);
      }

      // 4. Shimmering Soft Arpeggio (routed subtly to ambient echo bus)
      const arpNote = tr.arp[idx];
      if (arpNote > 0 && (!isBreakdown || idx % 2 === 0)) {
        this._playSynthNote(this._midi(arpNote + (cycle === 3 ? 12 : 0)), t, stepSec * 0.8, 'triangle', isBreakdown ? 0.06 : 0.085, 1750, true);
      }

      // 5. Dynamic Percussion (soft atmospheric mode for Title theme)
      if (!tr.ambient) {
        const beatPos = idx % 16;
        if (beatPos === 0 || beatPos === 8 || (!isBreakdown && trackName === 'boss' && beatPos === 10)) {
          this._playKick(t);
        }
        if (!isBreakdown && (beatPos === 4 || beatPos === 12)) {
          this._playSnare(t);
        } else if (beatPos % 2 === 0 && (!isBreakdown || beatPos % 4 === 0)) {
          this._playHat(t, isBreakdown ? 0.03 : 0.048);
        }
      } else if (idx % 16 === 0) {
        this._playHat(t, 0.018);
      }
    };

    const scheduler = () => {
      if (!this.ctx || this.currentTrack !== trackName) return;
      // Avoid burst catch-up if tab was backgrounded
      if (this.nextNoteTime < this.ctx.currentTime - 0.15) {
        this.nextNoteTime = this.ctx.currentTime + 0.04;
      }
      while (this.nextNoteTime < this.ctx.currentTime + this.lookaheadSec) {
        scheduleStep(this.step, this.nextNoteTime);
        this.nextNoteTime += stepSec;
        this.step++;
      }
    };

    scheduler();
    this.seqTimer = setInterval(scheduler, 25);
  }

  stopMusic() {
    if (this.seqTimer) {
      clearInterval(this.seqTimer);
      this.seqTimer = null;
    }
    this.currentTrack = null;
  }

  _playPad(freq, startTime, duration, vol, cutoff) {
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, startTime);
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + Math.min(0.18, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    if (this.reverbSend) gain.connect(this.reverbSend);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }

  _playSynthNote(freq, startTime, duration, type, vol, cutoff, sendWet = false) {
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    if (sendWet && this.reverbSend) gain.connect(this.reverbSend);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  _playKick(now) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.09);
    gain.gain.setValueAtTime(0.38, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  _playSnare(now) {
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1100;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    noise.start(now);
    noise.stop(now + 0.1);
  }

  _playHat(now, vol = 0.048) {
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 5500;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    noise.start(now);
    noise.stop(now + 0.04);
  }

  // ---- 32-BIT RATE-LIMITED WARM SFX ----
  playShoot() {
    if (this.muted || !this.ctx || !this._canPlay('shoot', 48)) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const lp = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340 + (Math.random() - 0.5) * 45, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + 0.07);
    lp.type = 'lowpass';
    lp.frequency.value = 2100;
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    osc.connect(lp); lp.connect(gain); gain.connect(this.sfxGain);
    osc.start(now); osc.stop(now + 0.08);

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1850;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.1, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    noise.connect(f); f.connect(ng); ng.connect(this.sfxGain);
    noise.start(now); noise.stop(now + 0.045);
  }

  playHit(isCrit = false) {
    if (this.muted || !this.ctx || !this._canPlay(isCrit ? 'crit' : 'hit', isCrit ? 65 : 58)) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const lp = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = isCrit ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(isCrit ? 680 : 320 + Math.random() * 70, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.055);
    lp.type = 'lowpass';
    lp.frequency.value = isCrit ? 2600 : 1500;
    gain.gain.setValueAtTime(isCrit ? 0.16 : 0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(lp); lp.connect(gain); gain.connect(this.sfxGain);
    osc.start(now); osc.stop(now + 0.065);
  }

  playSquish(big = false) {
    if (this.muted || !this.ctx || !this._canPlay('squish', 60)) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(big ? 210 : 390, now);
    osc.frequency.exponentialRampToValueAtTime(big ? 42 : 80, now + (big ? 0.24 : 0.1));
    gain.gain.setValueAtTime(big ? 0.34 : 0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (big ? 0.26 : 0.11));
    osc.connect(gain); gain.connect(this.sfxGain);
    osc.start(now); osc.stop(now + (big ? 0.27 : 0.12));
  }

  playDash() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(520, now);
    f.frequency.exponentialRampToValueAtTime(2600, now + 0.13);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.26, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    noise.connect(f); f.connect(g); g.connect(this.sfxGain);
    noise.start(now); noise.stop(now + 0.16);
  }

  playPlayerHurt() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(185, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.25);
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    osc.connect(gain); gain.connect(this.sfxGain);
    osc.start(now); osc.stop(now + 0.27);
  }

  playExplosion() {
    if (this.muted || !this.ctx || !this._canPlay('explosion', 80)) return;
    const now = this.ctx.currentTime;
    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(1200, now);
    f.frequency.exponentialRampToValueAtTime(110, now + 0.3);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.34, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    noise.connect(f); f.connect(g); g.connect(this.sfxGain);
    noise.start(now); noise.stop(now + 0.33);
  }

  playLaser() {
    if (this.muted || !this.ctx || !this._canPlay('laser', 95)) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.28);
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(gain); gain.connect(this.sfxGain);
    osc.start(now); osc.stop(now + 0.31);
  }

  playPhaseBreak() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.playExplosion();
    const notes = [523.25, 466.16, 392, 311.13, 261.63];
    notes.forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'square';
      const t = now + i * 0.055;
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.22, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      osc.connect(g); g.connect(this.sfxGain);
      osc.start(t); osc.stop(t + 0.13);
    });
  }

  playBossRoar() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoG = this.ctx.createGain();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(118, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.65);
    lfo.frequency.value = 30;
    lfoG.gain.value = 26;
    lfo.connect(lfoG); lfoG.connect(osc.frequency);
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
    osc.connect(gain); gain.connect(this.sfxGain);
    osc.start(now); lfo.start(now);
    osc.stop(now + 0.7); lfo.stop(now + 0.7);
  }

  playUpgrade() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'square';
      const t = now + i * 0.055;
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(g); g.connect(this.sfxGain);
      osc.start(t); osc.stop(t + 0.17);
    });
  }

  playHeal() {
    if (this.muted || !this.ctx || !this._canPlay('heal', 75)) return;
    const now = this.ctx.currentTime;
    [587.33, 880, 1174.66].forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.045;
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.22, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      osc.connect(g); g.connect(this.sfxGain);
      osc.start(t); osc.stop(t + 0.15);
    });
  }

  playWaveClear() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    [392, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'square';
      const t = now + i * 0.075;
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.18, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.connect(g); g.connect(this.sfxGain);
      osc.start(t); osc.stop(t + 0.25);
    });
  }
}

window.sound = new SNESAudioEngine();
