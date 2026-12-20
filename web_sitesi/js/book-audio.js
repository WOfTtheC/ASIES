/**
 * ASIES — Web Audio Kitap Sesleri & Melodi Motoru (AsiesAudio)
 * - Sürekli uğultu/pad sesi YOKTUR; tüm notalar temiz ve doğal sönümlü çalar.
 * - 4 farklı karakterde melodi (Otomatik Sırayla veya manuel seçim):
 *   1) Ihlamur Kütüphanesi (Akıcı sıcak piyano)
 *   2) Sabah Bahçesi (Ferah arp / kalimba)
 *   3) Orman Şenliği (Enerjik dans ritmi & marimba)
 *   4) Karanlık Orman Gecesi (Yankılı gece müzik kutusu)
 * - Yükseltilmiş doğal kitap açılma ve sayfa çevirme sesleri
 */
(function (global) {
  'use strict';

  const SOUND_KEY = 'asies_v1_sound_enabled';
  const MUSIC_KEY = 'asies_v1_music_enabled';
  const VOLUME_KEY = 'asies_v1_music_volume';
  const MODE_KEY = 'asies_v1_music_mode'; // 'auto' | 'linden' | 'garden' | 'dance' | 'forest'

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

  // Nota frekans sözlüğü (Hz)
  const N = {
    A2: 110.0, B2: 123.47, C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, Fs3: 185.0, G3: 196.0, A3: 220.0, Bb3: 233.08, B3: 246.94,
    C4: 261.63, Cs4: 277.18, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, A4: 440.0, Bb4: 466.16, B4: 493.88,
    C5: 523.25, Cs5: 554.37, D5: 587.33, E5: 659.25, F5: 698.46, Fs5: 739.99, G5: 783.99, A5: 880.0
  };

  const TRACKS = [
    {
      id: 'linden',
      name: 'Ihlamur Kütüphanesi',
      style: 'piano',
      tempoMs: 420,
      // 16 adımlı akıcı, lirik piyano melodisi + kısa dokunuşlu sol el basları
      melody: [N.F4, N.A4, N.C5, null, N.D5, N.C5, N.A4, null, N.Bb4, N.A4, N.G4, N.F4, N.G4, null, N.A4, null],
      bass:   [N.F3, null, null, null, N.D3, null, null, null, N.Bb3, null, null, null, N.C3, null, null, null]
    },
    {
      id: 'garden',
      name: 'Sabah Bahçesi',
      style: 'harp',
      tempoMs: 360,
      melody: [N.G4, N.B4, N.D5, N.Fs5, N.E5, null, N.D5, N.B4, N.C5, N.E5, N.G5, N.E5, N.D5, null, N.B4, null],
      bass:   [N.G3, null, null, null, N.E3, null, null, null, N.C3, null, null, null, N.D3, null, null, null]
    },
    {
      id: 'dance',
      name: 'Orman Şenliği (Dans)',
      style: 'dance',
      tempoMs: 220,
      // Neşeli, zıplayan dans melodisi (D Majör) + ritmik vuruşlar
      melody: [
        N.D5, N.Fs5, N.A5, N.Fs5, N.G5, N.E5, N.Fs5, N.D5,
        N.E5, N.G5, N.Fs5, N.E5, N.D5, N.Cs5, N.D5, null,
        N.A4, N.D5, N.Fs5, N.A5, N.B4, N.G5, N.Fs5, N.E5,
        N.D5, N.E5, N.Fs5, N.G5, N.A5, null, N.Fs5, null
      ],
      bass: [
        N.D3, null, N.A3, null, N.G3, null, N.D3, null,
        N.A2, null, N.E3, null, N.D3, null, N.A2, null,
        N.D3, null, N.A3, null, N.G3, null, N.B2, null,
        N.A2, null, N.E3, null, N.D3, null, N.A2, null
      ],
      beat: [
        1, 0, 2, 0, 1, 0, 2, 2,
        1, 0, 2, 0, 1, 0, 2, 0,
        1, 0, 2, 0, 1, 0, 2, 2,
        1, 0, 2, 0, 1, 2, 2, 0
      ]
    },
    {
      id: 'forest',
      name: 'Karanlık Orman Gecesi',
      style: 'forest',
      tempoMs: 520,
      melody: [N.A4, null, N.E5, N.C5, N.B4, null, N.G4, null, N.F4, N.A4, N.C5, N.E5, N.D5, null, N.B4, null],
      bass:   [N.A2, null, null, null, N.E3, null, null, null, N.F3, null, null, null, N.E3, null, null, null]
    },
    {
      id: 'jungle',
      name: 'Tropik Ada Macerası (Jungle)',
      style: 'jungle',
      tempoMs: 205,
      // Tropik ada macerası: neşeli marimba + bongo/conga ritmi + ada bası
      melody: [
        N.E5, null, N.G5, N.A5, null, N.G5, N.E5, N.D5,
        N.C5, N.D5, N.E5, null, N.G5, null, N.E5, null,
        N.A5, null, N.G5, N.E5, N.D5, N.E5, N.G5, null,
        N.E5, N.D5, N.C5, N.D5, N.E5, null, null, null
      ],
      bass: [
        N.A2, null, null, N.E3, null, null, N.G3, null,
        N.C3, null, null, N.G3, null, null, N.E3, null,
        N.F3, null, null, N.C3, null, null, N.G3, null,
        N.A2, null, N.E3, null, N.A2, null, null, null
      ],
      // 1 = alçak conga, 2 = yüksek bongo, 3 = tropik shaker
      beat: [
        1, 3, 2, 3, 1, 2, 3, 2,
        1, 3, 2, 3, 1, 2, 2, 3,
        1, 3, 2, 3, 1, 2, 3, 2,
        1, 2, 1, 2, 1, 3, 2, 3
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
    const raw = parseFloat(readStorage(VOLUME_KEY, '0.6'));
    if (Number.isNaN(raw)) return 0.6;
    return Math.min(1, Math.max(0, raw));
  }

  function getMusicMode() {
    const mode = readStorage(MODE_KEY, 'auto');
    if (TRACKS.some(function (t) { return t.id === mode; })) return mode;
    return 'auto';
  }

  function applyMusicVolume(smooth) {
    if (!audioCtx || !musicGain) return;
    const target = isMusicEnabled() && musicPlaying ? getMusicVolume() * 0.78 : 0.0001;
    const now = audioCtx.currentTime;
    musicGain.gain.cancelScheduledValues(now);
    if (smooth) {
      musicGain.gain.linearRampToValueAtTime(Math.max(0.0001, target), now + 0.16);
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
      musicGain.gain.setValueAtTime(getMusicVolume() * 0.78, audioCtx.currentTime);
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

  // Kısa, temiz ve uğultusuz bas dokunuşu (sürekli vınlama yok!)
  function playSoftBassPluck(ctx, freq, isDance) {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = isDance ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now);

    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(isDance ? 520 : 420, now);

    const dur = isDance ? 0.28 : 0.72;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(isDance ? 0.13 : 0.085, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(lp);
    lp.connect(gain);
    gain.connect(musicGain);

    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  // Dans ve Jungle melodileri için hafif ritmik davul / bongo / shaker vuruşları
  function playDanceBeat(ctx, beatType, style) {
    const now = ctx.currentTime;
    if (style === 'jungle') {
      if (beatType === 1) {
        // Alçak tropik conga
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(195, now);
        osc.frequency.exponentialRampToValueAtTime(118, now + 0.11);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.15, now + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
        osc.connect(gain);
        gain.connect(musicGain);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (beatType === 2) {
        // Yüksek tropik bongo
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(360, now);
        osc.frequency.exponentialRampToValueAtTime(245, now + 0.075);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.11, now + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
        osc.connect(gain);
        gain.connect(musicGain);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (beatType === 3) {
        // Hafif tropik marakas / shaker
        const src = ctx.createBufferSource();
        src.buffer = getPaperNoiseBuffer(ctx);
        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.setValueAtTime(4200, now);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.055, now + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
        src.connect(hp);
        hp.connect(gain);
        gain.connect(musicGain);
        src.start(now, Math.random() * 0.3, 0.06);
        src.stop(now + 0.06);
      }
      return;
    }

    if (beatType === 1) {
      // Yumuşak kick
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(135, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.09);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.13, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
      osc.connect(gain);
      gain.connect(musicGain);
      osc.start(now);
      osc.stop(now + 0.12);
    } else if (beatType === 2) {
      // Hafif ahşap ritim tıkı (woodblock)
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(840, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.045);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.065, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
      osc.connect(gain);
      gain.connect(musicGain);
      osc.start(now);
      osc.stop(now + 0.06);
    }
  }

  function playMelodyNote(ctx, freq, style) {
    const now = ctx.currentTime;

    if (style === 'jungle') {
      // Tropik ahşap marimba + hafif ada flütü tınısı
      const osc = ctx.createOscillator();
      const over = ctx.createOscillator();
      const overGain = ctx.createGain();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      over.type = 'sine';
      over.frequency.setValueAtTime(freq * 2, now);
      overGain.gain.setValueAtTime(0.18, now);
      overGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.155, now + 0.007);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

      osc.connect(gain);
      over.connect(overGain);
      overGain.connect(gain);
      gain.connect(musicGain);

      osc.start(now);
      over.start(now);
      osc.stop(now + 0.32);
      over.stop(now + 0.32);
      return;
    }

    if (style === 'dance') {
      // Neşeli, parlak marimba / ahşap ksilofon tınısı
      const osc = ctx.createOscillator();
      const over = ctx.createOscillator();
      const overGain = ctx.createGain();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      over.type = 'triangle';
      over.frequency.setValueAtTime(freq * 4, now);
      overGain.gain.setValueAtTime(0.08, now);
      overGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.145, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

      osc.connect(gain);
      over.connect(overGain);
      overGain.connect(gain);
      gain.connect(musicGain);

      osc.start(now);
      over.start(now);
      osc.stop(now + 0.36);
      over.stop(now + 0.36);
      return;
    }

    if (style === 'forest') {
      // Gece ormanı yankılı kristal müzik kutusu (sürekli uğultusuz)
      [
        { delay: 0, amp: 0.125, dur: 1.35 },
        { delay: 0.24, amp: 0.042, dur: 1.0 }
      ].forEach(function (tap) {
        const start = now + tap.delay;
        const osc = ctx.createOscillator();
        const over = ctx.createOscillator();
        const overGain = ctx.createGain();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        over.type = 'sine';
        over.frequency.setValueAtTime(freq * 2.002, start);
        overGain.gain.setValueAtTime(0.14, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(tap.amp, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + tap.dur);

        osc.connect(gain);
        over.connect(overGain);
        overGain.connect(gain);
        gain.connect(musicGain);

        osc.start(start);
        over.start(start);
        osc.stop(start + tap.dur + 0.04);
        over.stop(start + tap.dur + 0.04);
      });
      return;
    }

    if (style === 'harp') {
      // Ferah arp / kalimba tınısı
      const osc = ctx.createOscillator();
      const over = ctx.createOscillator();
      const overGain = ctx.createGain();
      const lp = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      over.type = 'sine';
      over.frequency.setValueAtTime(freq * 2, now);
      overGain.gain.setValueAtTime(0.12, now);

      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2200, now);
      lp.frequency.exponentialRampToValueAtTime(780, now + 0.9);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.125, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);

      osc.connect(lp);
      over.connect(overGain);
      overGain.connect(lp);
      lp.connect(gain);
      gain.connect(musicGain);

      osc.start(now);
      over.start(now);
      osc.stop(now + 1.1);
      over.stop(now + 1.1);
      return;
    }

    // Sıcak ve temiz akustik piyano tınısı
    const osc = ctx.createOscillator();
    const over = ctx.createOscillator();
    const overGain = ctx.createGain();
    const lp = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    over.type = 'triangle';
    over.frequency.setValueAtTime(freq * 2, now);
    overGain.gain.setValueAtTime(0.14, now);

    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1700, now);
    lp.frequency.exponentialRampToValueAtTime(640, now + 1.0);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.13, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    osc.connect(lp);
    over.connect(overGain);
    overGain.connect(lp);
    lp.connect(gain);
    gain.connect(musicGain);

    osc.start(now);
    over.start(now);
    osc.stop(now + 1.2);
    over.stop(now + 1.2);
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
    if (bassNote) playSoftBassPluck(ctx, bassNote, track.style === 'dance' || track.style === 'jungle');
    if (beatHit) playDanceBeat(ctx, beatHit, track.style);

    stepIndex++;

    if (stepIndex >= len) {
      stepIndex = 0;
      cyclesOnTrack++;
      const maxCycles = track.style === 'dance' || track.style === 'jungle' ? 3 : 2;
      if (getMusicMode() === 'auto' && cyclesOnTrack >= maxCycles) {
        cyclesOnTrack = 0;
        currentTrackIdx = (currentTrackIdx + 1) % TRACKS.length;
        notifyTrackListeners();
        musicTimer = setTimeout(scheduleNextTick, 1000);
        return;
      }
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
      musicGain.gain.linearRampToValueAtTime(Math.max(0.0001, getMusicVolume() * 0.78), ctx.currentTime + 0.6);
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
      musicGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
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
