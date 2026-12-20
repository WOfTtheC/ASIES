/**
 * ASIES — Karanlık Orman & Ateş Böcekleri Canvas Motoru (Kullanıcı Paneli)
 * Gece ormanı gökyüzü, katmanlı çam ağacı siluetleri, hafif gece sisi ve
 * organik biçimde süzülüp parlayan altın-yeşil ateş böcekleri çizer.
 */
(function () {
  'use strict';

  function createRng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function initForestCanvas() {
    let canvas = document.getElementById('asies-forest-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'asies-forest-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.prepend(canvas);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let bgLayer = null;
    let fireflies = [];
    let rafId = null;

    function buildStaticForest(width, height) {
      const off = document.createElement('canvas');
      off.width = Math.floor(width);
      off.height = Math.floor(height);
      const bctx = off.getContext('2d');
      const rand = createRng(771199);

      // 1. Gece ormanı gökyüzü geçişi
      const sky = bctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, '#07100D');
      sky.addColorStop(0.45, '#0D1C16');
      sky.addColorStop(0.78, '#13281F');
      sky.addColorStop(1, '#091410');
      bctx.fillStyle = sky;
      bctx.fillRect(0, 0, width, height);

      // 2. Üst sağda yumuşak ay ışığı halesi
      const moonX = width * 0.82;
      const moonY = height * 0.18;
      const moonGlow = bctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, Math.max(width, height) * 0.45);
      moonGlow.addColorStop(0, 'rgba(222, 238, 198, 0.16)');
      moonGlow.addColorStop(0.35, 'rgba(136, 178, 126, 0.08)');
      moonGlow.addColorStop(1, 'rgba(13, 28, 22, 0)');
      bctx.fillStyle = moonGlow;
      bctx.fillRect(0, 0, width, height);

      // 3. Uzak gece yıldızları (çok hafif)
      const starCount = Math.min(90, Math.floor((width * height) / 14000));
      for (let i = 0; i < starCount; i++) {
        const sx = rand() * width;
        const sy = rand() * (height * 0.58);
        const sr = 0.5 + rand() * 1.1;
        bctx.beginPath();
        bctx.arc(sx, sy, sr, 0, Math.PI * 2);
        bctx.fillStyle = 'rgba(236, 244, 214, ' + (0.12 + rand() * 0.32).toFixed(3) + ')';
        bctx.fill();
      }

      // 4. Katmanlı uzak ve yakın çam ormanı siluetleri
      function drawTreeLayer(baseYRatio, minH, maxH, step, color) {
        bctx.fillStyle = color;
        bctx.beginPath();
        bctx.moveTo(0, height);
        const baseY = height * baseYRatio;
        for (let x = -step; x <= width + step; x += step) {
          const treeH = minH + rand() * (maxH - minH);
          const treeW = step * (0.75 + rand() * 0.55);
          const peakX = x + (rand() - 0.5) * step * 0.35;
          const peakY = baseY - treeH;

          // 3 katlı çam ağacı üçgeni
          bctx.moveTo(peakX, peakY);
          bctx.lineTo(peakX - treeW * 0.42, peakY + treeH * 0.42);
          bctx.lineTo(peakX - treeW * 0.2, peakY + treeH * 0.42);
          bctx.lineTo(peakX - treeW * 0.58, peakY + treeH * 0.74);
          bctx.lineTo(peakX - treeW * 0.3, peakY + treeH * 0.74);
          bctx.lineTo(peakX - treeW * 0.72, baseY + 30);
          bctx.lineTo(peakX + treeW * 0.72, baseY + 30);
          bctx.lineTo(peakX + treeW * 0.3, peakY + treeH * 0.74);
          bctx.lineTo(peakX + treeW * 0.58, peakY + treeH * 0.74);
          bctx.lineTo(peakX + treeW * 0.2, peakY + treeH * 0.42);
          bctx.lineTo(peakX + treeW * 0.42, peakY + treeH * 0.42);
          bctx.closePath();
        }
        bctx.fill();
        bctx.fillRect(0, baseY + 12, width, height - baseY);
      }

      drawTreeLayer(0.86, height * 0.14, height * 0.26, 54, '#0E1F18');
      drawTreeLayer(0.92, height * 0.16, height * 0.3, 46, '#091510');
      drawTreeLayer(0.98, height * 0.12, height * 0.24, 62, '#060F0B');

      // 5. Alt kısımda yumuşak orman sisi
      const mist = bctx.createLinearGradient(0, height * 0.65, 0, height);
      mist.addColorStop(0, 'rgba(26, 56, 42, 0)');
      mist.addColorStop(0.55, 'rgba(34, 72, 52, 0.18)');
      mist.addColorStop(1, 'rgba(8, 18, 14, 0.42)');
      bctx.fillStyle = mist;
      bctx.fillRect(0, height * 0.65, width, height * 0.35);

      return off;
    }

    function createFireflies(width, height) {
      const count = width < 640 ? 28 : 48;
      const list = [];
      for (let i = 0; i < count; i++) {
        const depth = 0.45 + Math.random() * 0.95; // Uzak/yakın derinlik
        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.32 * depth,
          vy: (Math.random() - 0.5) * 0.24 * depth - 0.04,
          radius: (1.6 + Math.random() * 2.4) * depth,
          glowRadius: (10 + Math.random() * 18) * depth,
          phase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.012 + Math.random() * 0.022,
          driftPhase: Math.random() * Math.PI * 2,
          driftSpeed: 0.008 + Math.random() * 0.014,
          warmHue: Math.random() > 0.35 // Altın-sarı veya açık yeşilimsi ateş böceği tonu
        });
      }
      return list;
    }

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      bgLayer = buildStaticForest(w, h);
      if (fireflies.length === 0) {
        fireflies = createFireflies(w, h);
      }
      if (reducedMotion) {
        renderFrame(false);
      }
    }

    function renderFrame(animate) {
      if (bgLayer) {
        ctx.drawImage(bgLayer, 0, 0, w, h);
      }

      for (let i = 0; i < fireflies.length; i++) {
        const f = fireflies[i];

        if (animate) {
          f.phase += f.pulseSpeed;
          f.driftPhase += f.driftSpeed;
          f.x += f.vx + Math.sin(f.driftPhase) * 0.26;
          f.y += f.vy + Math.cos(f.driftPhase * 0.85) * 0.2;

          // Ekran kenarlarından yumuşakça geri sarmala
          if (f.x < -30) f.x = w + 30;
          else if (f.x > w + 30) f.x = -30;
          if (f.y < -30) f.y = h + 30;
          else if (f.y > h + 30) f.y = -30;
        }

        const pulse = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(f.phase));
        const rOuter = f.glowRadius * (0.85 + 0.28 * pulse);

        const grad = ctx.createRadialGradient(f.x, f.y, 0.2, f.x, f.y, rOuter);
        if (f.warmHue) {
          grad.addColorStop(0, 'rgba(255, 250, 205, ' + (0.92 * pulse).toFixed(3) + ')');
          grad.addColorStop(0.28, 'rgba(236, 214, 114, ' + (0.52 * pulse).toFixed(3) + ')');
          grad.addColorStop(1, 'rgba(182, 198, 92, 0)');
        } else {
          grad.addColorStop(0, 'rgba(244, 255, 212, ' + (0.9 * pulse).toFixed(3) + ')');
          grad.addColorStop(0.28, 'rgba(186, 224, 118, ' + (0.48 * pulse).toFixed(3) + ')');
          grad.addColorStop(1, 'rgba(126, 178, 92, 0)');
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, rOuter, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Parlak çekirdek nokta
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * (0.8 + 0.25 * pulse), 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 253, 232, ' + (0.95 * pulse).toFixed(3) + ')';
        ctx.fill();
      }
    }

    function isDarkActive() {
      return document.body.classList.contains('theme-dark-forest');
    }

    function loop() {
      if (!isDarkActive() || document.hidden) {
        rafId = null;
        return;
      }
      renderFrame(true);
      rafId = requestAnimationFrame(loop);
    }

    function syncForestAnimation() {
      if (isDarkActive()) {
        resize();
        if (reducedMotion) {
          renderFrame(false);
        } else if (!rafId) {
          loop();
        }
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    syncForestAnimation();

    // Aydınlık <-> Karanlık mod değişimini otomatik algıla
    window.addEventListener('asies-theme-change', syncForestAnimation);

    let resizeTimer;
    window.addEventListener('resize', function () {
      if (!isDarkActive()) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 160);
    });

    // Sekme arka plandayken pil tasarrufu için duraklat
    document.addEventListener('visibilitychange', function () {
      if (reducedMotion || !isDarkActive()) return;
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        loop();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initForestCanvas);
  } else {
    initForestCanvas();
  }
})();
