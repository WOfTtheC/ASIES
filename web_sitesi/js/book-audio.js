/**
 * ASIES — Web Audio Kitap Sesleri & Çoklu Huzurlu Melodi Motoru (AsiesAudio)
 * - Yükseltilmiş doğal kitap açılma & sayfa çevirme sesleri
 * - 2 farklı huzurlu arka plan melodisi (otomatik sırayla değişerek çalar)
 * - Ayarlanabilir melodi ses yüksekliği (localStorage'da saklanır)
 */
(function (global) {
  'use strict';

  const SOUND_KEY = 'asies_v1_sound_enabled';
  const MUSIC_KEY = 'asies_v1_music_enabled';
  const VOLUME_KEY = 'asies_v1_music_volume';
  const MODE_KEY = 'asies_v1_music_mode'; // 'auto' | 'linden' | 'garden'

  let audioCtx = null;
  let masterOut = null;
  let musicGain = null;
  let noiseBuffer = null;

  let musicTimer = null;
  let musicPlaying = false;
  let stepIndex = 0;
  let currentTrackIdx = 0;
  let cyclesOnTrack = 0;
  const trackListeners = [];

  // İki gündüz kitap melodisi + 1 Karanlık Orman gece melodisi (kullanıcı paneli için)
  const TRACKS = [
    {
      id: 'linden',
      name: 'Ihlamur Kütüphanesi',
      style: 'piano',
      tempoMs: 620,
      pattern: [0, 2, 3, null, 4, 2, null, 1],
      chords: [
        { pad: [174.61, 220.0, 261.63, 329.63], melody: [349.23, 440.0, 523.25, 659.25, 587.33] }, // Fmaj7
        { pad: [146.83, 220.0, 261.63, 349.23], melody: [293.66, 349.23, 440.0, 523.25, 587.33] }, // Dm7
        { pad: [233.08, 293.66, 349.23, 440.0], melody: [349.23, 440.0, 466.16, 587.33, 698.46] }, // Bbmaj7
        { pad: [196.0, 261.63, 329.63, 440.0],  melody: [329.63, 392.0, 440.0, 523.25, 659.25] }   // C6
      ]
    },
    {
      id: 'garden',
      name: 'Sabah Bahçesi',
      style: 'harp',
      tempoMs: 520,
      pattern: [0, 1, 3, 2, 4, null, 3, 1],
      chords: [
        { pad: [196.0, 246.94, 293.66, 369.99], melody: [392.0, 493.88, 587.33, 739.99, 659.25] }, // Gmaj7
        { pad: [164.81, 246.94, 293.66, 369.99], melody: [329.63, 392.0, 493.88, 587.33, 659.25] }, // Em9
        { pad: [261.63, 329.63, 392.0, 493.88], melody: [392.0, 493.88, 523.25, 659.25, 783.99] }, // Cmaj7
        { pad: [146.83, 220.0, 293.66, 369.99], melody: [369.99, 440.0, 587.33, 659.25, 493.88] }  // D6
      ]
    }
  ];

  // Kullanıcı Paneli için özel Karanlık Orman melodisi (La Minör / D Dorian gece yankılı)
  const FOREST_TRACK = {
    id: 'forest',
    name: 'Karanlık Orman Gecesi',
    style: 'forest',
    tempoMs: 740,
    pattern: [0, null, 2, 3, null, 4, 1, null],
    chords: [
      { pad: [110.0, 164.81, 220.0, 261.63],  melody: [329.63, 392.0, 440.0, 493.88, 659.25] }, // Am9
      { pad: [87.31, 130.81, 174.61, 246.94], melody: [261.63, 329.63, 392.0, 493.88, 523.25] }, // Fmaj7#11
      { pad: [146.83, 220.0, 261.63, 329.63], melody: [293.66, 349.23, 440.0, 523.25, 587.33] }, // Dm9
      { pad: [123.47, 164.81, 246.94, 293.66], melody: [293.66, 329.63, 392.0, 493.88, 587.33] }  // Em7
    ]
  };

  let lockedTrack = null; // Kullanıcı panelinde FOREST_TRACK olarak kilitlenir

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
    const raw = parseFloat(readStorage(VOLUME_KEY, '0.6'));
    if (Number.isNaN(raw)) return 0.6;
    return Math.min(1, Math.max(0, raw));
  }

  function getMusicMode() {
    const mode = readStorage(MODE_KEY, 'auto');
    if (mode === 'linden' || mode === 'garden') return mode;
    return 'auto';
  }

  function applyMusicVolume(smooth) {
    if (!audioCtx || !musicGain) return;
    const target = isMusicEnabled() && musicPlaying ? getMusicVolume() * 0.72 : 0.0001;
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
      comp.threshold.setValueAtTime(-14, audioCtx.currentTime);
      comp.knee.setValueAtTime(18, audioCtx.currentTime);
      comp.ratio.setValueAtTime(4, audioCtx.currentTime);
      comp.attack.setValueAtTime(0.005, audioCtx.currentTime);
      comp.release.setValueAtTime(0.15, audioCtx.currentTime);
      comp.connect(audioCtx.destination);
      masterOut = comp;

      musicGain = audioCtx.createGain();
      musicGain.gain.setValueAtTime(getMusicVolume() * 0.72, audioCtx.currentTime);
      musicGain.connect(masterOut);
    }
    return audioCtx;
  }

  function getPaperNoiseBuffer(ctx) {
    if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
      return noiseBuffer;
    }
    const length = Math.floor(ctx.sampleRate * 1.2);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.12;
      b6 = white * 0.115926;
    }

    noiseBuffer = buffer;
    return buffer;
  }

  function triggerPaperSweep(ctx, startTime, duration, startFreq, peakFreq, endFreq, peakGain, qVal) {
    const src = ctx.createBufferSource();
    src.buffer = getPaperNoiseBuffer(ctx);

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(320, startTime);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.setValueAtTime(qVal || 1.25, startTime);
    bp.frequency.setValueAtTime(startFreq, startTime);
    bp.frequency.exponentialRampToValueAtTime(peakFreq, startTime + duration * 0.42);
    bp.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakGain, startTime + duration * 0.22);
    gain.gain.exponentialRampToValueAtTime(peakGain * 0.58, startTime + duration * 0.68);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    src.connect(hp);
    hp.connect(bp);
    bp.connect(gain);
    gain.connect(masterOut);

    src.start(startTime, Math.random() * 0.25, duration + 0.04);
    src.stop(startTime + duration + 0.05);
  }

  function triggerCoverThud(ctx, startTime) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(132, startTime);
    osc.frequency.exponentialRampToValueAtTime(52, startTime + 0.18);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.18, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.2);

    osc.connect(gain);
    gain.connect(masterOut);
    osc.start(startTime);
    osc.stop(startTime + 0.22);
  }

  function playPadChord(ctx, freqs, duration, style) {
    const now = ctx.currentTime;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(style === 'forest' ? 360 : style === 'harp' ? 680 : 540, now);
    lp.connect(musicGain);

    freqs.forEach(function (f) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = style === 'piano' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(style === 'forest' ? 0.065 : style === 'harp' ? 0.05 : 0.045, now + 1.15);
      gain.gain.setValueAtTime(style === 'forest' ? 0.055 : 0.042, now + Math.max(1.2, duration - 1.1));
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.35);

      osc.connect(gain);
      gain.connect(lp);
      osc.start(now);
      osc.stop(now + duration + 0.4);
    });
  }

  function playMelodyNote(ctx, freq, style) {
    const now = ctx.currentTime;

    if (style === 'forest') {
      // Gece ormanı yankılı kristal flüt / celesta tınısı (ana nota + uzak orman yankısı)
      [
        { delay: 0, amp: 0.115, dur: 2.35 },
        { delay: 0.28, amp: 0.042, dur: 1.9 }
      ].forEach(function (tap) {
        const start = now + tap.delay;
        const osc = ctx.createOscillator();
        const over = ctx.createOscillator();
        const lp = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        const overGain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        over.type = 'sine';
        over.frequency.setValueAtTime(freq * 2.003, start); // Hafif büyülü detune
        overGain.gain.setValueAtTime(0.18, start);

        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(1450, start);
        lp.frequency.exponentialRampToValueAtTime(480, start + tap.dur);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(tap.amp, start + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + tap.dur);

        osc.connect(lp);
        over.connect(overGain);
        overGain.connect(lp);
        lp.connect(gain);
        gain.connect(musicGain);

        osc.start(start);
        over.start(start);
        osc.stop(start + tap.dur + 0.06);
        over.stop(start + tap.dur + 0.06);
      });
      return;
    }

    const oscMain = ctx.createOscillator();
    const oscOver = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    if (style === 'harp') {
      // Ferah arp / kalimba tınısı
      oscMain.type = 'triangle';
      oscMain.frequency.setValueAtTime(freq, now);
      oscOver.type = 'sine';
      oscOver.frequency.setValueAtTime(freq * 3, now);

      const overGain = ctx.createGain();
      overGain.gain.setValueAtTime(0.09, now);

      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2400, now);
      lp.frequency.exponentialRampToValueAtTime(780, now + 1.15);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.115, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

      oscMain.connect(lp);
      oscOver.connect(overGain);
      overGain.connect(lp);
      lp.connect(gain);
      gain.connect(musicGain);

      oscMain.start(now);
      oscOver.start(now);
      oscMain.stop(now + 1.4);
      oscOver.stop(now + 1.4);
    } else {
      // Sıcak keçe piyano tınısı
      oscMain.type = 'sine';
      oscMain.frequency.setValueAtTime(freq, now);
      oscOver.type = 'triangle';
      oscOver.frequency.setValueAtTime(freq * 2, now);

      const overGain = ctx.createGain();
      overGain.gain.setValueAtTime(0.14, now);

      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1600, now);
      lp.frequency.exponentialRampToValueAtTime(620, now + 1.5);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.115, now + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

      oscMain.connect(lp);
      oscOver.connect(overGain);
      overGain.connect(lp);
      lp.connect(gain);
      gain.connect(musicGain);

      oscMain.start(now);
      oscOver.start(now);
      oscMain.stop(now + 1.9);
      oscOver.stop(now + 1.9);
    }
  }

  function getActiveTrackObj() {
    return lockedTrack || TRACKS[currentTrackIdx];
  }

  function scheduleNextTick() {
    if (!musicPlaying || !isMusicEnabled()) return;
    const ctx = getContext();
    if (!ctx || ctx.state !== 'running') return;

    const track = getActiveTrackObj();
    const totalStepsInCycle = track.chords.length * 8;
    const chordIdx = Math.floor(stepIndex / 8) % track.chords.length;
    const posInChord = stepIndex % 8;
    const chord = track.chords[chordIdx];

    if (posInChord === 0) {
      playPadChord(ctx, chord.pad, (track.tempoMs * 8) / 1000, track.style);
    }

    const noteSlot = track.pattern[posInChord];
    if (noteSlot !== null && chord.melody[noteSlot]) {
      playMelodyNote(ctx, chord.melody[noteSlot], track.style);
    }

    stepIndex++;

    // Otomatik modda her 2 döngüde (~18-20 sn) diğer huzurlu melodiye yumuşak geçiş yap
    if (stepIndex >= totalStepsInCycle) {
      stepIndex = 0;
      cyclesOnTrack++;
      if (!lockedTrack && getMusicMode() === 'auto' && cyclesOnTrack >= 2) {
        cyclesOnTrack = 0;
        currentTrackIdx = (currentTrackIdx + 1) % TRACKS.length;
        notifyTrackListeners();
        musicTimer = setTimeout(scheduleNextTick, 1400); // Melodiler arası sakin nefes
        return;
      }
    }

    musicTimer = setTimeout(scheduleNextTick, track.tempoMs);
  }

  function syncTrackIndexWithMode() {
    const mode = getMusicMode();
    if (mode === 'linden') currentTrackIdx = 0;
    else if (mode === 'garden') currentTrackIdx = 1;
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
      musicGain.gain.linearRampToValueAtTime(Math.max(0.0001, getMusicVolume() * 0.72), ctx.currentTime + 1.0);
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
      const active = getActiveTrackObj();
      return { id: active.id, name: active.name };
    },

    startForestMusic() {
      lockedTrack = FOREST_TRACK;
      stepIndex = 0;
      cyclesOnTrack = 0;
      notifyTrackListeners();
      if (musicPlaying) {
        if (musicTimer) clearTimeout(musicTimer);
        scheduleNextTick();
      } else if (isMusicEnabled()) {
        startMusicInternal();
      }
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
      const next = mode === 'linden' || mode === 'garden' ? mode : 'auto';
      writeStorage(MODE_KEY, next);
      if (next === 'linden') currentTrackIdx = 0;
      else if (next === 'garden') currentTrackIdx = 1;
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

    playPageFlip() {
      withUnlockedContext(function (ctx) {
        const t = ctx.currentTime;
        triggerPaperSweep(ctx, t, 0.29, 920, 3100, 1200, 0.52, 1.15);
        triggerPaperSweep(ctx, t + 0.16, 0.15, 1450, 920, 600, 0.24, 1.7);
      });
    },

    playBookOpen() {
      withUnlockedContext(function (ctx) {
        const t = ctx.currentTime;
        triggerCoverThud(ctx, t + 0.04);
        triggerPaperSweep(ctx, t + 0.05, 0.44, 520, 1550, 760, 0.44, 0.92);
        triggerPaperSweep(ctx, t + 0.34, 0.36, 900, 2850, 1120, 0.5, 1.2);
        triggerPaperSweep(ctx, t + 0.56, 0.3, 1100, 2400, 900, 0.34, 1.35);
      });
    }
  };

  global.AsiesAudio = AsiesAudio;
})(window);
