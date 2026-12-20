/**
 * ASIES — Web Audio Kitap Sesleri & Huzurlu Çalışma Melodisi Motoru (AsiesAudio)
 * Harici ses dosyası gerektirmeden:
 *  - Belirgin ve doğal kitap açılma / sayfa çevirme sesleri
 *  - Sakin, doğa ve kütüphane atmosferine uygun huzurlu arka plan melodisi
 * üretir. Tüm ders sayfaları da aynı ses motorunu kullanabilir.
 */
(function (global) {
  'use strict';

  const SOUND_KEY = 'asies_v1_sound_enabled';
  const MUSIC_KEY = 'asies_v1_music_enabled';

  let audioCtx = null;
  let masterOut = null;
  let musicGain = null;
  let noiseBuffer = null;

  let musicTimer = null;
  let musicPlaying = false;
  let stepIndex = 0;

  // Sıcak F Majör / D Minör kütüphane-doğa akor yürüyüşü (Hz)
  const CHORDS = [
    { pad: [174.61, 220.0, 261.63, 329.63], melody: [349.23, 440.0, 523.25, 659.25, 587.33] }, // Fmaj7
    { pad: [146.83, 220.0, 261.63, 349.23], melody: [293.66, 349.23, 440.0, 523.25, 587.33] }, // Dm7
    { pad: [233.08, 293.66, 349.23, 440.0], melody: [349.23, 440.0, 466.16, 587.33, 698.46] }, // Bbmaj7
    { pad: [196.0, 261.63, 329.63, 440.0],  melody: [329.63, 392.0, 440.0, 523.25, 659.25] }   // C6
  ];

  // Her akor boyunca çalınacak sakin nota sırası (null = huzurlu nefes boşluğu)
  const MELODY_PATTERN = [0, 2, 3, null, 4, 2, null, 1];

  function readFlag(key, fallback) {
    try {
      const val = global.localStorage.getItem(key);
      return val === null ? fallback : val === 'true';
    } catch (e) {
      return fallback;
    }
  }

  function writeFlag(key, enabled) {
    try {
      global.localStorage.setItem(key, enabled ? 'true' : 'false');
    } catch (e) {
      // yoksay
    }
  }

  function isEnabled() {
    return readFlag(SOUND_KEY, true);
  }

  function isMusicEnabled() {
    return readFlag(MUSIC_KEY, true);
  }

  function getContext() {
    const AudioCtx = global.AudioContext || global.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
      // Ses yükseltildiğinde bozulmayı önleyen yumuşak kompresör
      const comp = audioCtx.createDynamicsCompressor();
      comp.threshold.setValueAtTime(-14, audioCtx.currentTime);
      comp.knee.setValueAtTime(18, audioCtx.currentTime);
      comp.ratio.setValueAtTime(4, audioCtx.currentTime);
      comp.attack.setValueAtTime(0.005, audioCtx.currentTime);
      comp.release.setValueAtTime(0.15, audioCtx.currentTime);
      comp.connect(audioCtx.destination);
      masterOut = comp;

      musicGain = audioCtx.createGain();
      musicGain.gain.setValueAtTime(0.42, audioCtx.currentTime);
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

  // Yumuşak arka plan akor pedi (sıcak ve sakin)
  function playPadChord(ctx, freqs, duration) {
    const now = ctx.currentTime;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(560, now);
    lp.connect(musicGain);

    freqs.forEach(function (f) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 1.1);
      gain.gain.setValueAtTime(0.042, now + duration - 1.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.2);

      osc.connect(gain);
      gain.connect(lp);
      osc.start(now);
      osc.stop(now + duration + 0.25);
    });
  }

  // Huzurlu keçe piyano / müzik kutusu melodi notası
  function playMelodyNote(ctx, freq) {
    const now = ctx.currentTime;
    const oscMain = ctx.createOscillator();
    const oscOver = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const gain = ctx.createGain();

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
    gain.gain.linearRampToValueAtTime(0.11, now + 0.035);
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

  function scheduleMusicTick() {
    if (!musicPlaying || !isMusicEnabled()) return;
    const ctx = getContext();
    if (!ctx || ctx.state !== 'running') return;

    const chordIdx = Math.floor(stepIndex / 8) % CHORDS.length;
    const posInChord = stepIndex % 8;
    const chord = CHORDS[chordIdx];

    if (posInChord === 0) {
      playPadChord(ctx, chord.pad, 4.9);
    }

    const noteSlot = MELODY_PATTERN[posInChord];
    if (noteSlot !== null && chord.melody[noteSlot]) {
      playMelodyNote(ctx, chord.melody[noteSlot]);
    }

    stepIndex++;
  }

  function startMusicInternal() {
    if (!isMusicEnabled() || musicPlaying) return;
    const ctx = getContext();
    if (!ctx) return;

    const begin = function () {
      if (!isMusicEnabled() || musicPlaying || ctx.state !== 'running') return;
      musicPlaying = true;
      musicGain.gain.cancelScheduledValues(ctx.currentTime);
      musicGain.gain.setValueAtTime(0.001, ctx.currentTime);
      musicGain.gain.linearRampToValueAtTime(0.45, ctx.currentTime + 1.2);
      scheduleMusicTick();
      musicTimer = setInterval(scheduleMusicTick, 620);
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
      clearInterval(musicTimer);
      musicTimer = null;
    }
    if (audioCtx && musicGain) {
      const now = audioCtx.currentTime;
      musicGain.gain.cancelScheduledValues(now);
      musicGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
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

  // İlk kullanıcı etkileşiminde hem AudioContext'i uyandır hem huzurlu melodiyi başlat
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

    toggle() {
      const next = !isEnabled();
      writeFlag(SOUND_KEY, next);
      if (next) this.playPageFlip();
      return next;
    },

    toggleMusic() {
      const next = !isMusicEnabled();
      writeFlag(MUSIC_KEY, next);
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

    /** Yükseltilmiş ve net sayfa çevirme sesi */
    playPageFlip() {
      withUnlockedContext(function (ctx) {
        const t = ctx.currentTime;
        triggerPaperSweep(ctx, t, 0.29, 920, 3100, 1200, 0.52, 1.15);
        triggerPaperSweep(ctx, t + 0.16, 0.15, 1450, 920, 600, 0.24, 1.7);
      });
    },

    /** Yükseltilmiş kitap açılma sesi */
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
