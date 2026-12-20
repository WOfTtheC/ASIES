/**
 * ASIES — Eskimiş Roman Sayfası & Doğal Kırışıklık Canvas Motoru
 * Tüm sayfalarda #asies-paper-canvas üzerine sıcak sararmış kağıt dokusu,
 * doğal lifler, yumuşak kitap cilt gölgesi ve hafif kağıt kırışıklıkları çizer.
 */
(function () {
  'use strict';

  // Deterministik sözde-rastgele üretici (pencere boyutu değişse de doku sakin kalır)
  function createRng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function drawAgedPaper(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;

    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rand = createRng(602026);

    // 1. Temel eskimiş roman sayfası sıcak krem-sarı geçişi
    const baseGrad = ctx.createLinearGradient(0, 0, w, h);
    baseGrad.addColorStop(0, '#F5F0DC');
    baseGrad.addColorStop(0.45, '#F3ECD6');
    baseGrad.addColorStop(0.75, '#EFE6CA');
    baseGrad.addColorStop(1, '#E8DCBA');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    // 2. Hafif doğal yeşilimsi-sarı ışık halesi (huzurlu doğa hissi)
    const aura = ctx.createRadialGradient(w * 0.22, h * 0.18, 20, w * 0.22, h * 0.18, Math.max(w, h) * 0.65);
    aura.addColorStop(0, 'rgba(199, 211, 155, 0.18)');
    aura.addColorStop(0.55, 'rgba(223, 201, 123, 0.08)');
    aura.addColorStop(1, 'rgba(244, 238, 219, 0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);

    // 3. Kenarlarda eski kitap sayfası sararması (vinyet)
    const vignette = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.hypot(w, h) * 0.58);
    vignette.addColorStop(0, 'rgba(244, 238, 219, 0)');
    vignette.addColorStop(0.72, 'rgba(196, 177, 134, 0.12)');
    vignette.addColorStop(1, 'rgba(155, 134, 92, 0.26)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, w, h);

    // 4. Organik kağıt kırışıklıkları ve hafif katlanma izleri
    const creaseCount = w < 700 ? 7 : 13;
    for (let i = 0; i < creaseCount; i++) {
      const startX = rand() * w;
      const startY = rand() * h;
      const angle = (rand() - 0.5) * Math.PI * 1.4;
      const len = 140 + rand() * Math.min(w, 420);
      const midX = startX + Math.cos(angle) * (len * 0.5) + (rand() - 0.5) * 48;
      const midY = startY + Math.sin(angle) * (len * 0.5) + (rand() - 0.5) * 48;
      const endX = startX + Math.cos(angle) * len;
      const endY = startY + Math.sin(angle) * len;

      // Kırışıklığın gölge tarafı
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.quadraticCurveTo(midX, midY, endX, endY);
      ctx.strokeStyle = 'rgba(148, 129, 92, ' + (0.045 + rand() * 0.055).toFixed(3) + ')';
      ctx.lineWidth = 1.1 + rand() * 1.6;
      ctx.stroke();

      // Kırışıklığın ışık yakalayan ince kenarı
      ctx.beginPath();
      ctx.moveTo(startX + 1.4, startY + 1.4);
      ctx.quadraticCurveTo(midX + 1.4, midY + 1.4, endX + 1.4, endY + 1.4);
      ctx.strokeStyle = 'rgba(255, 252, 240, ' + (0.12 + rand() * 0.12).toFixed(3) + ')';
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }

    // 5. Doğal kağıt lifleri (ince yatay/eğik organik çizgiler)
    const fiberCount = Math.min(900, Math.floor((w * h) / 2200));
    ctx.lineWidth = 0.65;
    for (let i = 0; i < fiberCount; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const len = 4 + rand() * 14;
      const ang = rand() * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      ctx.strokeStyle =
        rand() > 0.5
          ? 'rgba(145, 128, 94, ' + (0.04 + rand() * 0.045).toFixed(3) + ')'
          : 'rgba(255, 251, 238, ' + (0.08 + rand() * 0.08).toFixed(3) + ')';
      ctx.stroke();
    }

    // 6. Eski kitap sayfalarındaki hafif doğal benekler (foxing)
    const speckCount = Math.min(180, Math.floor((w * h) / 11000));
    for (let i = 0; i < speckCount; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const r = 0.6 + rand() * 2.4;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(154, 130, 86, ' + (0.035 + rand() * 0.06).toFixed(3) + ')';
      ctx.fill();
    }

    // 7. Geniş ekranlarda ortadan geçen çok hafif açık kitap cilt gölgesi
    if (w >= 960) {
      const spine = ctx.createLinearGradient(w * 0.5 - 38, 0, w * 0.5 + 38, 0);
      spine.addColorStop(0, 'rgba(130, 112, 78, 0)');
      spine.addColorStop(0.47, 'rgba(130, 112, 78, 0.055)');
      spine.addColorStop(0.5, 'rgba(110, 94, 64, 0.11)');
      spine.addColorStop(0.53, 'rgba(130, 112, 78, 0.055)');
      spine.addColorStop(1, 'rgba(130, 112, 78, 0)');
      ctx.fillStyle = spine;
      ctx.fillRect(w * 0.5 - 38, 0, 76, h);
    }
  }

  function initPaperCanvas() {
    let canvas = document.getElementById('asies-paper-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'asies-paper-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.prepend(canvas);
    }

    drawAgedPaper(canvas);

    let resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        drawAgedPaper(canvas);
      }, 150);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPaperCanvas);
  } else {
    initPaperCanvas();
  }
})();
