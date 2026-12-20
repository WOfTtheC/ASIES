/**
 * ASIES — Web Audio Kitap & Sayfa Çevirme Ses Motoru (AsiesAudio)
 * Harici ses dosyası gerektirmeden gerçekçi kağıt hışırtısı, sayfa çevirme
 * ve cilt açılma sesleri üretir. Tüm ders sayfaları da AsiesAudio.playPageFlip()
 * çağırarak aynı doğal kitap seslerini kullanabilir.
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'asies_v1_sound_enabled';
  let audioCtx = null;
  let noiseBuffer = null;

  function isEnabled() {
    try {
      const val = global.localStorage.getItem(STORAGE_KEY);
      return val === null ? true : val === 'true';
    } catch (e) {
      return true;
    }
  }

  function setEnabled(enabled) {
    try {
      global.localStorage.setItem(STORAGE_KEY, enabled ? 'true' : 'false');
    } catch (e) {
      // yoksay
    }
  }

  function getContext() {
    const AudioCtx = global.AudioContext || global.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    return audioCtx;
  }

  // Pembe/kahverengi karışımı sıcak kağıt gürültüsü tamponu (1.2 saniye)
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
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.085;
      b6 = white * 0.115926;
    }

    noiseBuffer = buffer;
    return buffer;
  }

  // Tek bir gerçekçi kağıt/sayfa hışırtısı katmanı çalar
  function triggerPaperSweep(ctx, startTime, duration, startFreq, peakFreq, endFreq, peakGain, qVal) {
    const src = ctx.createBufferSource();
    src.buffer = getPaperNoiseBuffer(ctx);

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(340, startTime);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.setValueAtTime(qVal || 1.35, startTime);
    bp.frequency.setValueAtTime(startFreq, startTime);
    bp.frequency.exponentialRampToValueAtTime(peakFreq, startTime + duration * 0.42);
    bp.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakGain, startTime + duration * 0.24);
    gain.gain.exponentialRampToValueAtTime(peakGain * 0.55, startTime + duration * 0.68);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    src.connect(hp);
    hp.connect(bp);
    bp.connect(gain);
    gain.connect(ctx.destination);

    src.start(startTime, Math.random() * 0.25, duration + 0.04);
    src.stop(startTime + duration + 0.05);
  }

  // Yumuşak cilt/kapak açılma bas dokusu
  function triggerCoverThud(ctx, startTime) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(128, startTime);
    osc.frequency.exponentialRampToValueAtTime(52, startTime + 0.16);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.09, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.18);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + 0.2);
  }

  function withUnlockedContext(callback) {
    if (!isEnabled()) return;
    const ctx = getContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume().then(function () {
        if (ctx.state === 'running') callback(ctx);
      }).catch(function () {
        // Tarayıcı ilk kullanıcı etkileşimini bekliyorsa sessizce geç
      });
    } else if (ctx.state === 'running') {
      callback(ctx);
    }
  }

  // İlk kullanıcı dokunuşunda AudioContext'i otomatik uyandır
  function unlockOnFirstGesture() {
    const unlock = function () {
      const ctx = getContext();
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(function () {});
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
    setEnabled: setEnabled,
    toggle() {
      const next = !isEnabled();
      setEnabled(next);
      if (next) this.playPageFlip();
      return next;
    },

    /** Tek sayfa çevirme sesi (Notlarım paneli açılışı & sayfa geçişleri) */
    playPageFlip() {
      withUnlockedContext(function (ctx) {
        const t = ctx.currentTime;
        // Sayfa kenarı kalkışı + yumuşak yay hışırtısı
        triggerPaperSweep(ctx, t, 0.28, 950, 2900, 1250, 0.26, 1.2);
        // Sayfanın yerine yumuşakça oturması
        triggerPaperSweep(ctx, t + 0.17, 0.14, 1400, 900, 620, 0.11, 1.8);
      });
    },

    /** Devasa kitap açılma sesi (Kapak ayrılışı + iki sayfa çevrilmesi) */
    playBookOpen() {
      withUnlockedContext(function (ctx) {
        const t = ctx.currentTime;
        // 1. Cilt kapağının tok açılış sesi
        triggerCoverThud(ctx, t + 0.04);
        triggerPaperSweep(ctx, t + 0.05, 0.42, 520, 1450, 760, 0.2, 0.95);
        // 2. İlk eski roman sayfası açılışı
        triggerPaperSweep(ctx, t + 0.34, 0.34, 900, 2700, 1150, 0.24, 1.25);
        // 3. İkinci sayfanın yumuşakça yerleşmesi
        triggerPaperSweep(ctx, t + 0.56, 0.28, 1100, 2300, 920, 0.16, 1.4);
      });
    }
  };

  global.AsiesAudio = AsiesAudio;
})(window);
