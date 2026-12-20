/**
 * ASIES — Web Audio Kitap Sesleri & Yumuşak Çalışma Melodileri Motoru (AsiesAudio)
 * - Sürekli uğultu/pad sesi YOKTUR.
 * - Sıcak alçak-geçiren filtre (warm lowpass) ve orta oktav notalarla kulağı yormaz.
 * - 5 farklı sakin/ritmik melodi + doğal kitap açılma & sayfa çevirme sesleri.
 */
(function (global) {
  'use strict';

  const SOUND_KEY = 'asies_v1_sound_enabled';
  const MUSIC_KEY = 'asies_v1_music_enabled';
  const VOLUME_KEY = 'asies_v1_music_volume';
  const MODE_KEY = 'asies_v1_music_mode';

  let audioCtx = null;
  let masterOut = null;
  let musicGain = null;
  let musicWarmFilter = null;

  // book-audio.js konumuna göre gerçek kitap ses dosyasının yolunu otomatik bul
  const SCRIPT_SRC = document.currentScript && document.currentScript.src ? document.currentScript.src : '';
  const PAGE_TURN_URL = SCRIPT_SRC
    ? new URL('../assets/sounds/page-turn.ogg', SCRIPT_SRC).href
    : 'assets/sounds/page-turn.ogg';

  let musicTimer = null;
  let musicPlaying = false;
  let stepIndex = 0;
  let currentTrackIdx = 0;
  let cyclesOnTrack = 0;
  const trackListeners = [];

  // Kulağı yormayan sıcak alt ve orta oktav frekansları (Hz)
  const N = {
    A2: 110.0, B2: 123.47, C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, Bb3: 233.08, B3: 246.94,
    C4: 261.63, Cs4: 277.18, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, A4: 440.0, Bb4: 466.16, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25
  };

  const TRACKS = [
    {
      id: 'linden',
      name: 'Ihlamur Kütüphanesi',
      style: 'piano',
      tempoMs: 650,
      melody: [N.F4, null, N.A4, null, N.C5, N.A4, null, null, N.Bb4, null, N.A4, N.G4, N.F4, null, N.G4, null],
      bass:   [N.F3, null, null, null, N.D3, null, null, null, N.Bb3, null, null, null, N.C3, null, null, null]
    },
    {
      id: 'garden',
      name: 'Sabah Bahçesi',
      style: 'harp',
      tempoMs: 580,
      melody: [N.G4, null, N.B4, N.D5, null, N.B4, null, null, N.C5, null, N.B4, N.A4, N.G4, null, null, null],
      bass:   [N.G3, null, null, null, N.E3, null, null, null, N.C3, null, null, null, N.D3, null, null, null]
    },
    {
      id: 'dance',
      name: 'Orman Şenliği (Dans)',
      style: 'dance',
      tempoMs: 340,
      // Rahat, neşeli ve yormayan hafif dans ritmi
      melody: [
        N.D4, null, N.Fs4, N.A4, null, N.G4, N.Fs4, null,
        N.E4, null, N.G4, N.Fs4, N.D4, null, null, null,
        N.A4, null, N.B4, N.A4, null, N.G4, N.Fs4, null,
        N.E4, N.Fs4, N.G4, null, N.Fs4, null, null, null
      ],
      bass: [
        N.D3, null, null, null, N.G3, null, null, null,
        N.A2, null, null, null, N.D3, null, null, null,
        N.D3, null, null, null, N.G3, null, null, null,
        N.A2, null, null, null, N.D3, null, null, null
      ],
      beat: [
        1, 0, 0, 2, 1, 0, 2, 0,
        1, 0, 0, 2, 1, 0, 0, 0,
        1, 0, 0, 2, 1, 0, 2, 0,
        1, 0, 2, 0, 1, 0, 0, 0
      ]
    },
    {
      id: 'forest',
      name: 'Karanlık Orman Gecesi',
      style: 'forest',
      tempoMs: 760,
      melody: [N.A3, null, N.E4, null, N.C4, null, N.B3, null, N.F4, null, N.E4, null, N.D4, null, null, null],
      bass:   [N.A2, null, null, null, N.E3, null, null, null, N.F3, null, null, null, N.E3, null, null, null]
    },
    {
      id: 'jungle',
      name: 'Tropik Ada Macerası (Jungle)',
      style: 'jungle',
      tempoMs: 330,
      // Sakin ve sıcak tropik ada marimba + yumuşak conga/bongo
      melody: [
        N.E4, null, N.G4, N.A4, null, N.G4, null, N.E4,
        N.C4, null, N.D4, N.E4, null, null, null, null,
        N.A4, null, N.G4, null, N.E4, N.D4, N.E4, null,
        N.D4, null, N.C4, N.D4, N.E4, null, null, null
      ],
      bass: [
        N.A2, null, null, null, N.E3, null, null, null,
        N.C3, null, null, null, N.G3, null, null, null,
        N.F3, null, null, null, N.C3, null, null, null,
        N.A2, null, null, null, N.E3, null, null, null
      ],
      beat: [
        1, 0, 2, 0, 1, 0, 2, 0,
        1, 0, 2, 0, 1, 0, 0, 0,
        1, 0, 2, 0, 1, 0, 2, 0,
        1, 0, 2, 0, 1, 0, 0, 0
      ]
    }
  ];

  function readStorage(key, fallback) {
    try {
      const val = global.localStorage.getItem(key);
      return val === null ? fallback : val;
    } catch (e) {
      return fallback;
    }
  }

  function writeStorage(key, val) {
    try {
      global.localStorage.setItem(key, String(val));
    } catch (e) {
      // yoksay
    }
  }

  function isEnabled() {
    return readStorage(SOUND_KEY, 'true') === 'true';
  }

  function isMusicEnabled() {
    return readStorage(MUSIC_KEY, 'true') === 'true';
  }

  function getMusicVolume() {
    const raw = parseFloat(readStorage(VOLUME_KEY, '0.10'));
    if (Number.isNaN(raw)) return 0.1;
    return Math.min(1, Math.max(0, raw));
  }

  function getMusicMode() {
    const mode = readStorage(MODE_KEY, 'auto');
    if (TRACKS.some(function (t) { return t.id === mode; })) return mode;
    return 'auto';
  }

  function applyMusicVolume(smooth) {
    if (!audioCtx || !musicGain) return;
    const target = isMusicEnabled() && musicPlaying ? getMusicVolume() * 0.48 : 0.0001;
    const now = audioCtx.currentTime;
    musicGain.gain.cancelScheduledValues(now);
    if (smooth) {
      musicGain.gain.linearRampToValueAtTime(Math.max(0.0001, target), now + 0.18);
    } else {
      musicGain.gain.setValueAtTime(Math.max(0.0001, target), now);
    }
  }

  function notifyTrackListeners() {
    const current = TRACKS[currentTrackIdx];
    trackListeners.forEach(function (fn) {
      try {
        fn(current);
      } catch (e) {
        // yoksay
      }
    });
  }

  function getContext() {
    const AudioCtx = global.AudioContext || global.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
      const comp = audioCtx.createDynamicsCompressor();
      comp.threshold.setValueAtTime(-16, audioCtx.currentTime);
      comp.knee.setValueAtTime(20, audioCtx.currentTime);
      comp.ratio.setValueAtTime(4, audioCtx.currentTime);
      comp.attack.setValueAtTime(0.008, audioCtx.currentTime);
      comp.release.setValueAtTime(0.2, audioCtx.currentTime);
      comp.connect(audioCtx.destination);
      masterOut = comp;

      // Tüm melodiler için sıcak, kulak yormayan alçak-geçiren filtre
      musicWarmFilter = audioCtx.createBiquadFilter();
      musicWarmFilter.type = 'lowpass';
      musicWarmFilter.frequency.setValueAtTime(1050, audioCtx.currentTime);
      musicWarmFilter.Q.setValueAtTime(0.6, audioCtx.currentTime);

      musicGain = audioCtx.createGain();
      musicGain.gain.setValueAtTime(getMusicVolume() * 0.48, audioCtx.currentTime);

      musicWarmFilter.connect(musicGain);
      musicGain.connect(masterOut);
    }
    return audioCtx;
  }

  // Gerçek kaydedilmiş kitap sayfası ses dosyasını (CC0 page-turn.ogg) çalar
  function playRealBookClip(options) {
    if (!isEnabled()) return;
    try {
      const clip = new Audio(PAGE_TURN_URL);
      clip.volume = Math.min(1, Math.max(0, options.volume || 0.85));
      clip.playbackRate = options.rate || 1.0;

      const startAt = options.startAt || 0;
      const maxDurationMs = options.durationMs || 1500;

      const beginPlay = function () {
        if (startAt > 0) {
          try {
            clip.currentTime = startAt;
          } catch (e) {
            // yoksay
          }
        }
        const p = clip.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function () {});
        }
        setTimeout(function () {
          try {
            clip.pause();
          } catch (e) {
            // yoksay
          }
        }, maxDurationMs);
      };

      if (clip.readyState >= 1) {
        beginPlay();
      } else {
        clip.addEventListener('loadedmetadata', beginPlay, { once: true });
        clip.load();
      }
    } catch (e) {
      // yoksay
    }
  }

  // Çok yumuşak, kısa ve uğultusuz bas dokunuşu
  function playSoftBassPluck(ctx, freq) {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const dur = 0.55;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.075, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    gain.connect(musicWarmFilter);

    osc.start(now);
    osc.stop(now + dur + 0.04);
  }

  // Yumuşatılmış hafif ritim vuruşları (kulağı tırmalamaz)
  function playSoftBeat(ctx, beatType, style) {
    const now = ctx.currentTime;
    if (style === 'jungle') {
      if (beatType === 1) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(175, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.11);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.095, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
        osc.connect(gain);
        gain.connect(musicWarmFilter);
        osc.start(now);
        osc.stop(now + 0.14);
      } else if (beatType === 2) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(210, now + 0.07);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.07, now + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
        osc.connect(gain);
        gain.connect(musicWarmFilter);
        osc.start(now);
        osc.stop(now + 0.095);
      }
      return;
    }

    if (beatType === 1) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(118, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.09);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.085, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
      osc.connect(gain);
      gain.connect(musicWarmFilter);
      osc.start(now);
      osc.stop(now + 0.12);
    } else if (beatType === 2) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(380, now + 0.045);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.042, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
      osc.connect(gain);
      gain.connect(musicWarmFilter);
      osc.start(now);
      osc.stop(now + 0.065);
    }
  }

  function playMelodyNote(ctx, freq, style) {
    const now = ctx.currentTime;

    if (style === 'forest') {
      [
        { delay: 0, amp: 0.095, dur: 1.45 },
        { delay: 0.3, amp: 0.032, dur: 1.1 }
      ].forEach(function (tap) {
        const start = now + tap.delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(tap.amp, start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + tap.dur);
        osc.connect(gain);
        gain.connect(musicWarmFilter);
        osc.start(start);
        osc.stop(start + tap.dur + 0.05);
      });
      return;
    }

    const osc = ctx.createOscillator();
    const over = ctx.createOscillator();
    const overGain = ctx.createGain();
    const gain = ctx.createGain();

    const isRhythmic = style === 'dance' || style === 'jungle';
    osc.type = style === 'harp' ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now);

    over.type = 'sine';
    over.frequency.setValueAtTime(freq * 2, now);
    overGain.gain.setValueAtTime(isRhythmic ? 0.08 : 0.06, now);

    const dur = isRhythmic ? 0.42 : 1.15;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(isRhythmic ? 0.105 : 0.1, now + (isRhythmic ? 0.015 : 0.035));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    over.connect(overGain);
    overGain.connect(gain);
    gain.connect(musicWarmFilter);

    osc.start(now);
    over.start(now);
    osc.stop(now + dur + 0.04);
    over.stop(now + dur + 0.04);
  }

  function scheduleNextTick() {
    if (!musicPlaying || !isMusicEnabled()) return;
    const ctx = getContext();
    if (!ctx || ctx.state !== 'running') return;

    const track = TRACKS[currentTrackIdx];
    const len = track.melody.length;
    const note = track.melody[stepIndex];
    const bassNote = track.bass ? track.bass[stepIndex] : null;
    const beatHit = track.beat ? track.beat[stepIndex] : 0;

    if (note) playMelodyNote(ctx, note, track.style);
    if (bassNote) playSoftBassPluck(ctx, bassNote);
    if (beatHit) playSoftBeat(ctx, beatHit, track.style);

    stepIndex++;

    if (stepIndex >= len) {
      stepIndex = 0;
      cyclesOnTrack++;
      const maxCycles = 2;
      if (getMusicMode() === 'auto' && cyclesOnTrack >= maxCycles) {
        cyclesOnTrack = 0;
        currentTrackIdx = (currentTrackIdx + 1) % TRACKS.length;
        notifyTrackListeners();
        musicTimer = setTimeout(scheduleNextTick, 2200); // Melodiler arası sakin dinlenme
        return;
      }
      // Aynı melodi tekrarından önce kısa sakin nefes
      musicTimer = setTimeout(scheduleNextTick, 1200);
      return;
    }

    musicTimer = setTimeout(scheduleNextTick, track.tempoMs);
  }

  function syncTrackIndexWithMode() {
    const mode = getMusicMode();
    const idx = TRACKS.findIndex(function (t) { return t.id === mode; });
    if (idx >= 0) currentTrackIdx = idx;
  }

  function startMusicInternal() {
    if (!isMusicEnabled() || musicPlaying) return;
    const ctx = getContext();
    if (!ctx) return;

    syncTrackIndexWithMode();

    const begin = function () {
      if (!isMusicEnabled() || musicPlaying || ctx.state !== 'running') return;
      musicPlaying = true;
      musicGain.gain.cancelScheduledValues(ctx.currentTime);
      musicGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      musicGain.gain.linearRampToValueAtTime(Math.max(0.0001, getMusicVolume() * 0.48), ctx.currentTime + 0.8);
      notifyTrackListeners();
      scheduleNextTick();
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(begin).catch(function () {});
    } else if (ctx.state === 'running') {
      begin();
    }
  }

  function stopMusicInternal() {
    musicPlaying = false;
    if (musicTimer) {
      clearTimeout(musicTimer);
      musicTimer = null;
    }
    if (audioCtx && musicGain) {
      const now = audioCtx.currentTime;
      musicGain.gain.cancelScheduledValues(now);
      musicGain.gain.linearRampToValueAtTime(0.0001, now + 0.3);
    }
  }

  function withUnlockedContext(callback) {
    if (!isEnabled()) return;
    const ctx = getContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume().then(function () {
        if (ctx.state === 'running') callback(ctx);
      }).catch(function () {});
    } else if (ctx.state === 'running') {
      callback(ctx);
    }
  }

  function unlockOnFirstGesture() {
    const unlock = function () {
      const ctx = getContext();
      if (ctx) {
        ctx.resume().then(function () {
          if (isMusicEnabled() && !musicPlaying) {
            startMusicInternal();
          }
        }).catch(function () {});
      }
      document.removeEventListener('pointerdown', unlock, true);
      document.removeEventListener('keydown', unlock, true);
    };
    document.addEventListener('pointerdown', unlock, true);
    document.addEventListener('keydown', unlock, true);
  }

  unlockOnFirstGesture();

  const AsiesAudio = {
    isEnabled: isEnabled,
    isMusicEnabled: isMusicEnabled,
    getMusicVolume: getMusicVolume,
    getMusicMode: getMusicMode,

    getTracks() {
      return TRACKS.map(function (t) {
        return { id: t.id, name: t.name };
      });
    },

    getCurrentTrack() {
      return { id: TRACKS[currentTrackIdx].id, name: TRACKS[currentTrackIdx].name };
    },

    onTrackChange(fn) {
      if (typeof fn === 'function') trackListeners.push(fn);
    },

    setMusicVolume(value) {
      const clamped = Math.min(1, Math.max(0, Number(value) || 0));
      writeStorage(VOLUME_KEY, clamped.toFixed(2));
      applyMusicVolume(true);
      return clamped;
    },

    setMusicMode(mode) {
      const idx = TRACKS.findIndex(function (t) { return t.id === mode; });
      const next = idx >= 0 ? mode : 'auto';
      writeStorage(MODE_KEY, next);
      if (idx >= 0) currentTrackIdx = idx;
      stepIndex = 0;
      cyclesOnTrack = 0;
      notifyTrackListeners();

      if (musicPlaying) {
        if (musicTimer) clearTimeout(musicTimer);
        scheduleNextTick();
      } else if (isMusicEnabled()) {
        startMusicInternal();
      }
      return next;
    },

    toggle() {
      const next = !isEnabled();
      writeStorage(SOUND_KEY, next ? 'true' : 'false');
      if (next) this.playPageFlip();
      return next;
    },

    toggleMusic() {
      const next = !isMusicEnabled();
      writeStorage(MUSIC_KEY, next ? 'true' : 'false');
      if (next) {
        startMusicInternal();
      } else {
        stopMusicInternal();
      }
      return next;
    },

    startMusic() {
      startMusicInternal();
    },

    stopMusic() {
      stopMusicInternal();
    },

    /** Gerçek kaydedilmiş tek sayfa çevirme sesi */
    playPageFlip() {
      playRealBookClip({ startAt: 0.12, rate: 1.32, volume: 0.85, durationMs: 1150 });
    },

    /** Gerçek kaydedilmiş kitap açılma + ardışık sayfa çevrilme sesi */
    playBookOpen() {
      playRealBookClip({ startAt: 0.0, rate: 0.92, volume: 0.95, durationMs: 1900 });
      setTimeout(function () {
        playRealBookClip({ startAt: 0.18, rate: 1.15, volume: 0.65, durationMs: 1200 });
      }, 420);
    }
  };

  global.AsiesAudio = AsiesAudio;
})(window);
