/**
 * ASIES — Ana Sayfa Atmosferik AFK Olayları (Ambient Events)
 * - Karanlık Mod: Kayan yıldız -> uzay tozu izi -> parlayan bilgece söz -> yıldız tozuna dağılma
 * - Aydınlık Mod: Antik mürekkepli kalem -> canlı el yazısı özlü söz -> mürekkebin kağıtta dağılması
 * Tıklamaları asla engellemez (pointer-events: none) ve prefers-reduced-motion'a saygı duyar.
 */
(function (global) {
  'use strict';

  const QUOTES = [
    'Her büyük yolculuk, cesur bir ilk adımla başlar.',
    'Merak eden bir zihin, kendi yıldızını yakar.',
    'Sabırla çalışan, en karanlık gecede bile yolunu bulur.',
    'Bilgi, paylaştıkça büyüyen tek ışıktır.',
    'Küçük adımlar her gün atıldığında dağları aşar.',
    'Hata yapmak, öğrenmenin en dürüst pusulasıdır.',
    'Okuduğun her sayfa, geleceğine açılan yeni bir penceredir.',
    'Zorluklar, güçlü kanatların rüzgarıdır.',
    'Bugün ektiğin emek, yarının en güzel ormanı olur.',
    'Düşünen insan sınırları değil, yeni yolları görür.',
    'Başarı, vazgeçmeden bir kez daha denemektir.',
    'Hayal gücü bilgiden kanat aldığında gökyüzüne ulaşır.'
  ];

  function initAmbientEvents() {
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let canvas = document.getElementById('asies-ambient-fx');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'asies-ambient-fx';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let activeEvent = null;
    let rafId = null;
    let scheduleTimer = null;
    let lastQuoteIdx = -1;

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    function pickQuote() {
      let idx = Math.floor(Math.random() * QUOTES.length);
      if (idx === lastQuoteIdx) idx = (idx + 1) % QUOTES.length;
      lastQuoteIdx = idx;
      return QUOTES[idx];
    }

    function isDarkMode() {
      return document.body.classList.contains('theme-dark-forest');
    }

    function isIntroRunning() {
      return document.documentElement.classList.contains('book-intro-playing');
    }

    // -----------------------------------------------------------------------
    // 1. GECE MODU OLAYI: Kayan Yıldız + Uzay İzi -> Parlayan Bilgece Söz
    // -----------------------------------------------------------------------
    function startStarfallEvent() {
      const quote = pickQuote();
      const yPos = Math.max(88, Math.min(138, h * 0.14));
      const startX = w * 0.08;
      const endX = w * 0.92;
      const trail = [];
      const disperseSparks = [];

      // Yıldız dağılırken oluşacak uzay tozu parçacıkları
      for (let i = 0; i < 95; i++) {
        disperseSparks.push({
          rx: (Math.random() - 0.5) * Math.min(680, w * 0.78),
          ry: (Math.random() - 0.5) * 34,
          vx: (Math.random() - 0.5) * 0.9,
          vy: -0.35 - Math.random() * 1.15,
          size: 0.9 + Math.random() * 2.1,
          phase: Math.random() * Math.PI * 2,
          gold: Math.random() > 0.32
        });
      }

      activeEvent = {
        type: 'starfall',
        quote: quote,
        startTime: performance.now(),
        yPos: yPos,
        startX: startX,
        endX: endX,
        trail: trail,
        sparks: disperseSparks
      };
      ensureLoop();
    }

    function renderStarfall(ev, now) {
      const elapsed = (now - ev.startTime) / 1000;
      const totalDur = 8.4; // 0-1.35 kayma, 1.35-2.4 oluşum, 2.4-6.7 okuma, 6.7-8.4 dağılma
      if (elapsed >= totalDur) {
        activeEvent = null;
        return;
      }

      const cx = w * 0.5;
      const cy = ev.yPos;

      // Faz 1: Kayan yıldız (0 -> 1.35s)
      if (elapsed <= 1.55) {
        const t = Math.min(1, elapsed / 1.35);
        const ease = 1 - Math.pow(1 - t, 2.2);
        const sx = ev.startX + (ev.endX - ev.startX) * ease;
        const sy = cy - Math.sin(t * Math.PI) * 38;

        if (elapsed <= 1.35) {
          // Uzay tozu izine yeni parçacıklar bırak
          for (let i = 0; i < 4; i++) {
            ev.trail.push({
              x: sx + (Math.random() - 0.5) * 10,
              y: sy + (Math.random() - 0.5) * 10,
              vx: -0.4 - Math.random() * 0.8,
              vy: (Math.random() - 0.5) * 0.5,
              life: 1.0,
              decay: 0.012 + Math.random() * 0.016,
              r: 1.0 + Math.random() * 2.2,
              hue: Math.random() > 0.35 ? '245, 232, 158' : '190, 235, 255'
            });
          }

          // Kayan yıldızın parlak çekirdeği ve kuyruğu
          const tailGrad = ctx.createLinearGradient(sx - 120, sy + 10, sx, sy);
          tailGrad.addColorStop(0, 'rgba(190, 232, 255, 0)');
          tailGrad.addColorStop(0.55, 'rgba(233, 217, 126, 0.45)');
          tailGrad.addColorStop(1, 'rgba(255, 253, 232, 0.95)');
          ctx.beginPath();
          ctx.moveTo(sx - 120, sy + 10);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = tailGrad;
          ctx.lineWidth = 3.2;
          ctx.lineCap = 'round';
          ctx.stroke();

          const glow = ctx.createRadialGradient(sx, sy, 0.5, sx, sy, 22);
          glow.addColorStop(0, 'rgba(255, 255, 245, 1)');
          glow.addColorStop(0.3, 'rgba(246, 230, 146, 0.78)');
          glow.addColorStop(1, 'rgba(182, 224, 255, 0)');
          ctx.beginPath();
          ctx.arc(sx, sy, 22, 0, Math.PI * 2);
          ctx.fillStyle = glow;
          ctx.fill();
        }
      }

      // Kayan yıldızın uzay izini çiz ve güncelle
      for (let i = ev.trail.length - 1; i >= 0; i--) {
        const p = ev.trail[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0) {
          ev.trail.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + p.hue + ', ' + (p.life * 0.85).toFixed(3) + ')';
        ctx.fill();
      }

      // Faz 2 & 3 & 4: Uzay izinden beliren parlayan bilgece söz (0.85s -> 8.2s)
      if (elapsed >= 0.85) {
        let alpha = 1;
        let liftY = 0;
        let spread = 0;

        if (elapsed < 2.15) {
          alpha = (elapsed - 0.85) / 1.3;
          liftY = (1 - alpha) * 10;
        } else if (elapsed > 6.6) {
          const dt = Math.min(1, (elapsed - 6.6) / 1.6);
          alpha = 1 - dt;
          liftY = -dt * 18;
          spread = dt;
        }

        // Yumuşak kozmik bulutsu arka şeridi (yazıyı okunaklı yapar)
        const nebulaW = Math.min(760, w * 0.9);
        const nebulaGrad = ctx.createRadialGradient(cx, cy + liftY, 12, cx, cy + liftY, nebulaW * 0.55);
        nebulaGrad.addColorStop(0, 'rgba(12, 29, 22, ' + (0.76 * alpha).toFixed(3) + ')');
        nebulaGrad.addColorStop(0.65, 'rgba(18, 42, 33, ' + (0.42 * alpha).toFixed(3) + ')');
        nebulaGrad.addColorStop(1, 'rgba(10, 22, 17, 0)');
        ctx.fillStyle = nebulaGrad;
        ctx.beginPath();
        ctx.ellipse(cx, cy + liftY, nebulaW * 0.54, 42, 0, 0, Math.PI * 2);
        ctx.fill();

        // Parlayan yıldız yazısı
        const fontSize = Math.max(16, Math.min(24, w * 0.022));
        ctx.save();
        ctx.font = 'italic 600 ' + fontSize + 'px Lora, Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(233, 217, 126, ' + (0.85 * alpha).toFixed(3) + ')';
        ctx.shadowBlur = 16;
        ctx.fillStyle = 'rgba(250, 245, 214, ' + Math.max(0, alpha).toFixed(3) + ')';
        ctx.fillText('✦  ' + ev.quote + '  ✦', cx, cy + liftY, w * 0.86);
        ctx.restore();

        // Sözün etrafında parlayan ve dağılırken uçuşan yıldız tozları
        for (let i = 0; i < ev.sparks.length; i++) {
          const sp = ev.sparks[i];
          const twinkle = 0.4 + 0.6 * Math.sin(elapsed * 4.5 + sp.phase);
          const sx = cx + sp.rx + sp.vx * spread * 65;
          const sy = cy + liftY + sp.ry + sp.vy * spread * 75;
          const spAlpha = (spread > 0 ? (1 - spread) * 0.95 : alpha * 0.55) * twinkle;
          if (spAlpha <= 0.01) continue;

          ctx.beginPath();
          ctx.arc(sx, sy, sp.size * (spread > 0 ? 1.15 : 0.85), 0, Math.PI * 2);
          ctx.fillStyle = sp.gold
            ? 'rgba(246, 231, 152, ' + spAlpha.toFixed(3) + ')'
            : 'rgba(196, 236, 255, ' + spAlpha.toFixed(3) + ')';
          ctx.fill();
        }
      }
    }

    // -----------------------------------------------------------------------
    // 2. GÜNDÜZ MODU OLAYI: Antik Mürekkepli Kalem + Kağıtta Dağılan Mürekkep
    // -----------------------------------------------------------------------
    function startQuillEvent() {
      const quote = pickQuote();
      const yPos = Math.max(88, Math.min(132, h * 0.135));
      const blots = [];

      // Mürekkep dağılma fazında oluşacak yumuşak suluboya sepya bulutları
      for (let i = 0; i < 42; i++) {
        blots.push({
          rx: (Math.random() - 0.5) * Math.min(620, w * 0.75),
          ry: (Math.random() - 0.5) * 18,
          maxR: 12 + Math.random() * 26,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.25
        });
      }

      activeEvent = {
        type: 'quill',
        quote: quote,
        startTime: performance.now(),
        yPos: yPos,
        blots: blots
      };
      ensureLoop();
    }

    // Zarif antik mürekkepli dolma/tüy kalem çizimi (uç noktası x, y)
    function drawInkPen(x, y, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(-0.58); // Doğal yazma açısı

      // Altın kalem ucu (nib)
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(14, -6);
      ctx.lineTo(18, 0);
      ctx.lineTo(14, 6);
      ctx.closePath();
      ctx.fillStyle = '#C9A449';
      ctx.fill();
      ctx.strokeStyle = '#6B5220';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Mürekkep yarığı
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(11, 0);
      ctx.strokeStyle = '#3A2E1E';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Ahşap / zeytin yeşili gövde + tüy silueti
      ctx.beginPath();
      ctx.moveTo(16, -4.5);
      ctx.quadraticCurveTo(56, -12, 108, -14);
      ctx.quadraticCurveTo(96, -2, 102, 5);
      ctx.quadraticCurveTo(54, 9, 16, 4.5);
      ctx.closePath();
      const bodyGrad = ctx.createLinearGradient(16, -10, 108, 6);
      bodyGrad.addColorStop(0, '#4E6235');
      bodyGrad.addColorStop(0.45, '#6F854C');
      bodyGrad.addColorStop(1, '#DFC97B');
      ctx.fillStyle = bodyGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(58, 52, 40, 0.55)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Kalem gövdesi altın halka
      ctx.fillStyle = '#DFC97B';
      ctx.fillRect(16, -4.8, 5, 9.6);

      ctx.restore();
    }

    function renderQuill(ev, now) {
      const elapsed = (now - ev.startTime) / 1000;
      const writeEnd = 2.6;
      const holdEnd = 6.2;
      const totalDur = 8.2;

      if (elapsed >= totalDur) {
        activeEvent = null;
        return;
      }

      const cx = w * 0.5;
      const cy = ev.yPos;
      const fontSize = Math.max(16, Math.min(24, w * 0.022));
      const text = '“' + ev.quote + '”';

      ctx.save();
      ctx.font = 'italic 600 ' + fontSize + 'px Lora, Georgia, serif';
      const measuredW = Math.min(ctx.measureText(text).width, w * 0.84);
      const leftX = cx - measuredW * 0.5;

      // Arka planda çok yumuşak eski kağıt bandı (okunaklılık için)
      let bgAlpha = 1;
      if (elapsed < 0.35) bgAlpha = elapsed / 0.35;
      else if (elapsed > holdEnd) bgAlpha = Math.max(0, 1 - (elapsed - holdEnd) / (totalDur - holdEnd));

      const stripGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, measuredW * 0.68);
      stripGrad.addColorStop(0, 'rgba(249, 245, 231, ' + (0.86 * bgAlpha).toFixed(3) + ')');
      stripGrad.addColorStop(0.75, 'rgba(244, 238, 219, ' + (0.52 * bgAlpha).toFixed(3) + ')');
      stripGrad.addColorStop(1, 'rgba(244, 238, 219, 0)');
      ctx.fillStyle = stripGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy, measuredW * 0.64, 34, 0, 0, Math.PI * 2);
      ctx.fill();

      // Yazma ilerlemesi (0 -> 1)
      const writeProgress = Math.min(1, Math.max(0, (elapsed - 0.25) / (writeEnd - 0.25)));
      const revealW = measuredW * writeProgress;

      // Faz 1 & 2: Yazılan metin (dağılma fazında mürekkep yayılıp soluklaşır)
      let inkAlpha = 0.92;
      let bleedProgress = 0;
      if (elapsed > holdEnd) {
        bleedProgress = Math.min(1, (elapsed - holdEnd) / (totalDur - holdEnd));
        inkAlpha = Math.max(0, (1 - bleedProgress) * 0.92);
      }

      if (revealW > 2 && inkAlpha > 0.01) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(leftX - 8, cy - 32, revealW + 14, 64);
        ctx.clip();

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        if (bleedProgress > 0) {
          // Mürekkebin kağıda yayılıp dağılma efekti
          ctx.shadowColor = 'rgba(72, 56, 36, ' + (0.55 * inkAlpha).toFixed(3) + ')';
          ctx.shadowBlur = bleedProgress * 18;
        }
        ctx.fillStyle = 'rgba(58, 46, 30, ' + inkAlpha.toFixed(3) + ')';
        ctx.fillText(text, leftX, cy, w * 0.84);
        ctx.restore();
      }

      // Faz 3: Mürekkep kağıtta suluboya gibi dağılırken yumuşak sepya bulutları
      if (bleedProgress > 0) {
        const blotFade = Math.sin(bleedProgress * Math.PI) * 0.24;
        for (let i = 0; i < ev.blots.length; i++) {
          const b = ev.blots[i];
          const bx = cx + b.rx * (measuredW / 600) + b.vx * bleedProgress * 30;
          const by = cy + b.ry + b.vy * bleedProgress * 22;
          const r = 4 + b.maxR * bleedProgress;

          const bg = ctx.createRadialGradient(bx, by, 1, bx, by, r);
          bg.addColorStop(0, 'rgba(66, 52, 34, ' + blotFade.toFixed(3) + ')');
          bg.addColorStop(1, 'rgba(110, 92, 64, 0)');
          ctx.beginPath();
          ctx.arc(bx, by, r, 0, Math.PI * 2);
          ctx.fillStyle = bg;
          ctx.fill();
        }
      }

      // Mürekkepli kalemin canlı hareketi (yazarken kalem ucu harfleri takip eder, sonra kalkıp gider)
      if (elapsed <= writeEnd + 0.7) {
        let penAlpha = 1;
        let liftOffset = 0;
        if (elapsed < 0.25) {
          penAlpha = elapsed / 0.25;
          liftOffset = (1 - penAlpha) * -18;
        } else if (elapsed > writeEnd) {
          const exitT = (elapsed - writeEnd) / 0.7;
          penAlpha = Math.max(0, 1 - exitT);
          liftOffset = -exitT * 26;
        }

        const penX = leftX + revealW;
        const bobY = elapsed <= writeEnd ? Math.sin(elapsed * 26) * 2.8 : 0;
        drawInkPen(penX, cy + 5 + bobY + liftOffset, penAlpha);
      }

      ctx.restore();
    }

    function loop(now) {
      ctx.clearRect(0, 0, w, h);

      if (activeEvent) {
        if (activeEvent.type === 'starfall') {
          renderStarfall(activeEvent, now);
        } else if (activeEvent.type === 'quill') {
          renderQuill(activeEvent, now);
        }
      }

      if (activeEvent) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
        scheduleNext(24000); // Bir sonraki huzurlu AFK olayı için bekle
      }
    }

    function ensureLoop() {
      if (!rafId) {
        rafId = requestAnimationFrame(loop);
      }
    }

    function triggerAmbientEvent() {
      if (document.hidden || isIntroRunning()) {
        scheduleNext(6000);
        return;
      }
      if (isDarkMode()) {
        startStarfallEvent();
      } else {
        startQuillEvent();
      }
    }

    function scheduleNext(delayMs) {
      clearTimeout(scheduleTimer);
      scheduleTimer = setTimeout(triggerAmbientEvent, delayMs);
    }

    // Tema değiştiğinde mevcut olayı temizle ve yeni temaya uygun olayı kısa süre sonra hazırla
    window.addEventListener('asies-theme-change', function () {
      activeEvent = null;
      ctx.clearRect(0, 0, w, h);
      scheduleNext(6500);
    });

    let resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 160);
    });

    // İlk olay sayfa açılışından ~8 saniye sonra huzurla belirir
    scheduleNext(8000);

    global.AsiesAmbient = {
      triggerNow: triggerAmbientEvent
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAmbientEvents);
  } else {
    initAmbientEvents();
  }
})(window);
