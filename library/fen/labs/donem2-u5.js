/**
 * ASIES — 6. Sınıf Fen Bilimleri • 2. Dönem 5. Ünite Görsel & Deney Motoru
 * Hafta 19–25: 5. Ünite (Maddenin Ayırt Edici Özellikleri)
 * MEB 2025 TYMM 6. Sınıf Fen Bilimleri 2. Kitap uyumlu
 *
 * Her hafta için 1 canlı/etkileşimli Konu Görseli/Animasyonu + 1 değişken kontrollü Uygulamalı Deney içerir.
 * Aydınlık (Eski Kitap) ve Karanlık Orman (Dark Mode) ile %100 uyumludur.
 */
(function (global) {
  'use strict';

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function startRaf(cb) {
    if (global.FenCleanup && global.FenCleanup.raf) {
      return global.FenCleanup.raf(cb);
    }
    let stopped = false;
    let id = 0;
    const tick = function (now) {
      if (stopped) return;
      if (cb(now) !== false) id = global.requestAnimationFrame(tick);
    };
    id = global.requestAnimationFrame(tick);
    return function () { stopped = true; if (id) global.cancelAnimationFrame(id); };
  }

  function isDark() {
    return (
      document.body.classList.contains('theme-dark-forest') ||
      document.documentElement.classList.contains('theme-dark-forest')
    );
  }

  function themeColors() {
    if (isDark()) {
      return {
        bg: '#11221A',
        bgSoft: '#162C22',
        ink: '#E8E3CE',
        muted: '#A8B89D',
        border: '#2F4D3D',
        accent: '#A9C478',
        warm: '#F2994A',
        cool: '#6CC4EE',
        gold: '#DFC97B',
        danger: '#E07A5F'
      };
    }
    return {
      bg: '#F7F2E2',
      bgSoft: '#EFE7D2',
      ink: '#3A3428',
      muted: '#625A48',
      border: '#D6C9A8',
      accent: '#6F854C',
      warm: '#D96B27',
      cool: '#2F7FB8',
      gold: '#B88A1E',
      danger: '#C45D3E'
    };
  }

  // ==========================================================================
  // HAFTA 19 — KONU GÖRSELİ: Genleşme & Büzülme Tanecik Animasyonu + 4 Günlük Hayat Kartı
  // ==========================================================================
  function mountWeek19Visual(container) {
    if (!container) return;
    let mode = 'auto'; // 'auto' | 'heat' | 'cool'
    let activeCard = 'teller';
    let elapsed = 0;

    const CARDS = [
      {
        id: 'teller',
        icon: '⚡',
        title: 'Yaz / Kış Elektrik Telleri',
        short: 'Yazın sarkar, kışın gerilir',
        detail: 'Elektrik telleri yazın sıcak havada ısı alarak genleşir, boyları uzar ve aşağı doğru sarkar. Kışın ise soğuk havada ısı vererek büzülür ve gerginleşir. Bu yüzden teller kışın kopmaması için yaz aylarında biraz gevşek bağlanır.'
      },
      {
        id: 'ray',
        icon: '🚆',
        title: 'Tren Rayları Genleşme Payı',
        short: 'Ek yerlerinde boşluk bırakılır',
        detail: 'Çelik tren rayları yazın güneş altında ısınarak uzar. Rayların birleşim yerlerinde "genleşme boşluğu" bırakılmasaydı raylar birbirini iterek bükülür ve trenlerin güvenliği tehlikeye girerdi.'
      },
      {
        id: 'kavanoz',
        icon: '🫙',
        title: 'Sıcak Suda Kavanoz Kapağı',
        short: 'Metal kapak camdan fazla genleşir',
        detail: 'Sıkışmış bir cam kavanozun metal kapağını açmak için sıcak suya tuttuğumuzda metal kapak cam kavanoza göre daha fazla genleşir, kavanoz ağzından biraz gevşer ve kolayca açılır.'
      },
      {
        id: 'eyfel',
        icon: '🗼',
        title: 'Eyfel Kulesi Yazın 15 cm Uzar',
        short: 'Demir yapı sıcakta yükselir',
        detail: 'Paris’teki demir Eyfel Kulesi yazın sıcak havalarda ısı alarak genleşir ve boyu kış aylarına göre yaklaşık 15 santimetre kadar uzar; kışın soğuyunca büzülerek tekrar eski boyuna döner!'
      }
    ];

    container.innerHTML =
      '<div class="d1-w2-visual">' +
        '<div class="d1-subbox">' +
          '<div class="fen-stage-head">' +
            '<h4 class="fen-stage-title">🔥❄️ Genleşme &amp; Büzülme Tanecik Animasyonu</h4>' +
            '<div class="u1-anim-stage-btns">' +
              '<button type="button" class="u1-stage-jump is-active" data-w19-m="auto">▶ Otomatik Döngü</button>' +
              '<button type="button" class="u1-stage-jump" data-w19-m="heat">🔥 Isı Ver (Genleşme)</button>' +
              '<button type="button" class="u1-stage-jump" data-w19-m="cool">❄️ Soğut (Büzülme)</button>' +
            '</div>' +
          '</div>' +
          '<canvas id="u5-w19-canvas" class="d1-canvas" width="740" height="230" aria-label="Genleşme ve büzülme tanecik animasyonu"></canvas>' +
          '<div class="d1-meteor-caption" id="u5-w19-caption">Isı alan maddenin tanecikleri hızlanır ve aralarındaki mesafe artar (Genleşme); ısı veren maddenin tanecikleri yavaşlar ve yaklaşır (Büzülme). <strong>Tanecik sayısı ve boyutu değişmez!</strong></div>' +
        '</div>' +
        '<div class="d1-subbox">' +
          '<h4 class="fen-stage-title" style="margin-bottom:8px;">🌍 Günlük Hayattan 4 Genleşme &amp; Büzülme Örneği (Tıkla ve Keşfet)</h4>' +
          '<div class="u5-card-grid-4">' +
            CARDS.map(function (c) {
              return (
                '<button type="button" class="u5-daily-card' + (c.id === activeCard ? ' is-active' : '') + '" data-w19-card="' + c.id + '">' +
                  '<span class="u5-daily-card__icon">' + c.icon + '</span>' +
                  '<strong>' + esc(c.title) + '</strong>' +
                  '<small>' + esc(c.short) + '</small>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
          '<div class="u5-detail-box" id="u5-w19-card-detail"></div>' +
        '</div>' +
      '</div>';

    const canvas = container.querySelector('#u5-w19-canvas');
    const ctx = canvas.getContext('2d');
    const detailEl = container.querySelector('#u5-w19-card-detail');

    function renderCardDetail() {
      const c = CARDS.find(function (x) { return x.id === activeCard; }) || CARDS[0];
      detailEl.innerHTML = '<strong>' + c.icon + ' ' + esc(c.title) + ':</strong> ' + esc(c.detail);
      container.querySelectorAll('[data-w19-card]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-w19-card') === activeCard);
      });
    }
    renderCardDetail();

    container.querySelectorAll('[data-w19-card]').forEach(function (b) {
      b.addEventListener('click', function () {
        activeCard = b.getAttribute('data-w19-card');
        renderCardDetail();
      });
    });

    container.querySelectorAll('[data-w19-m]').forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.getAttribute('data-w19-m');
        container.querySelectorAll('[data-w19-m]').forEach(function (x) {
          x.classList.toggle('is-active', x.getAttribute('data-w19-m') === mode);
        });
      });
    });

    function draw(sec) {
      const tc = themeColors();
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = tc.bg;
      ctx.fillRect(0, 0, w, h);

      let heat = 0.5;
      if (mode === 'auto') {
        heat = (Math.sin(sec * 1.1) + 1) / 2; // 0..1
      } else if (mode === 'heat') {
        heat = 1;
      } else {
        heat = 0;
      }

      // Sol panel: Katı/Sıvı/Gaz Tanecik Kutusu
      const boxCx = 250;
      const boxCy = 122;
      const boxW = 190 + heat * 96;
      const boxH = 104 + heat * 40;

      ctx.fillStyle = heat > 0.5 ? 'rgba(217,107,39,0.16)' : 'rgba(47,127,184,0.16)';
      ctx.strokeStyle = heat > 0.5 ? tc.warm : tc.cool;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(boxCx - boxW / 2, boxCy - boxH / 2, boxW, boxH, 14);
      ctx.fill();
      ctx.stroke();

      // 15 sabit tanecik (3x5) — SAYISI VE YARIÇAPI SABİT, ARALARINDAKİ MESAFE VE TİTREŞİM DEĞİŞİR!
      const cols = 5;
      const rows = 3;
      const gapX = 32 + heat * 20;
      const gapY = 30 + heat * 14;
      const vib = 1.2 + heat * 5.2;
      const speed = 3.5 + heat * 9;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = boxCx + (c - (cols - 1) / 2) * gapX;
          const baseY = boxCy + (r - (rows - 1) / 2) * gapY;
          const phase = r * 1.7 + c * 2.3;
          const px = baseX + Math.sin(sec * speed + phase) * vib;
          const py = baseY + Math.cos(sec * speed * 1.1 + phase) * vib;

          ctx.fillStyle = heat > 0.55 ? tc.warm : (heat < 0.45 ? tc.cool : tc.accent);
          ctx.beginPath();
          ctx.arc(px, py, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.45)';
          ctx.beginPath();
          ctx.arc(px - 2.5, py - 2.5, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Sağ bilgi göstergesi
      const rx = 560;
      ctx.fillStyle = tc.bgSoft;
      ctx.strokeStyle = tc.border;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(435, 32, 275, 172, 12);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = '800 15px Nunito, sans-serif';
      ctx.fillStyle = heat > 0.55 ? tc.warm : (heat < 0.45 ? tc.cool : tc.accent);
      const stateTitle = heat > 0.55 ? '🔥 ISI ALIYOR → GENLEŞME' : (heat < 0.45 ? '❄️ ISI VERİYOR → BÜZÜLME' : '⚖️ ORTA SICAKLIK');
      ctx.fillText(stateTitle, rx, 62);

      ctx.textAlign = 'left';
      ctx.font = '700 12.5px Nunito, sans-serif';
      ctx.fillStyle = tc.ink;
      ctx.fillText('• Tanecik Sayısı: 15 (SABİT)', 452, 92);
      ctx.fillText('• Tanecik Boyutu: DEĞİŞMEZ', 452, 115);
      ctx.fillStyle = heat > 0.55 ? tc.warm : tc.cool;
      ctx.fillText('• Aradaki Boşluk: ' + (heat > 0.55 ? 'ARTAR ↑' : (heat < 0.45 ? 'AZALIR ↓' : 'Normal')), 452, 138);
      ctx.fillText('• Madde Hacmi: ' + (heat > 0.55 ? 'BÜYÜR ↑' : (heat < 0.45 ? 'KÜÇÜLÜR ↓' : 'Normal')), 452, 161);
      ctx.fillStyle = tc.muted;
      ctx.font = '700 11.5px Nunito, sans-serif';
      ctx.fillText('Katı, sıvı ve gazların hepsi genleşir/büzülür.', 452, 187);

      // Üst başlık
      ctx.textAlign = 'center';
      ctx.fillStyle = tc.ink;
      ctx.font = '800 13px Nunito, sans-serif';
      ctx.fillText(heat > 0.55 ? '↔ Hacim Büyüdü (Genleşme)' : (heat < 0.45 ? '→← Hacim Küçüldü (Büzülme)' : 'Denge Hâli'), boxCx, 22);
    }

    let last = performance.now();
    startRaf(function (now) {
      if (!document.body.contains(canvas)) return false;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      elapsed += dt;
      draw(elapsed);
      return true;
    });
  }

  // ==========================================================================
  // HAFTA 19 — DENEY: Sıcak/Soğuk Su Balonlu Şişe & Termometre Laboratuvarı
  // ==========================================================================
  function mountWeek19Lab(container, opts) {
    if (!container) return;
    const labId = 'u5_w19_balloon_thermo';
    let temp = 22;
    let testedCold = false;
    let testedHot = false;
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);
    let animSec = 0;

    container.innerHTML =
      '<div class="u1-planets-lab">' +
        '<div class="u1-moon-mission">' +
          '<div class="u1-mission-top">' +
            '<strong id="u5-w19-mission">🎯 Görev: Su sıcaklığını soğuk (≤15°C) ve sıcak (≥75°C) yaparak balon &amp; termometreyi gözlemle</strong>' +
            '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '" id="u5-w19-badge">' + (awarded ? '✓ Tamamlandı (+35 XP)' : '0 / 2 Bölge') + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="u5-slider-panel">' +
          '<div class="u5-slider-row">' +
            '<label for="u5-w19-temp"><strong>🌡️ Su Banyosu Sıcaklığı:</strong></label>' +
            '<strong class="u5-big-val" id="u5-w19-temp-val">22 °C</strong>' +
          '</div>' +
          '<input type="range" id="u5-w19-temp" class="audio-slider" min="0" max="100" value="22">' +
          '<div class="u1-moon-btnrow" style="margin-top:8px;">' +
            '<button type="button" class="bookmark-pill" data-w19-preset="5">🧊 Buzlu Su (5°C)</button>' +
            '<button type="button" class="bookmark-pill" data-w19-preset="22">🏠 Oda Sıcaklığı (22°C)</button>' +
            '<button type="button" class="bookmark-pill" data-w19-preset="85">🔥 Sıcak Su (85°C)</button>' +
            '<button type="button" class="bookmark-pill" data-w19-preset="98">💨 Kaynamaya Yakın (98°C)</button>' +
          '</div>' +
        '</div>' +
        '<canvas id="u5-w19-lab-canvas" class="d1-canvas" width="740" height="295" aria-label="Balonlu şişe ve termometre deneyi"></canvas>' +
        '<div class="u34-compare-table" id="u5-w19-obs-table" style="margin-top:10px;"></div>' +
        '<div class="fen-lab-result" id="u5-w19-comment" style="margin-top:8px;"></div>' +
      '</div>';

    const slider = container.querySelector('#u5-w19-temp');
    const valEl = container.querySelector('#u5-w19-temp-val');
    const tableEl = container.querySelector('#u5-w19-obs-table');
    const commentEl = container.querySelector('#u5-w19-comment');
    const badgeEl = container.querySelector('#u5-w19-badge');
    const canvas = container.querySelector('#u5-w19-lab-canvas');
    const ctx = canvas.getContext('2d');

    function updateReadouts() {
      valEl.textContent = temp + ' °C';
      if (temp <= 15) testedCold = true;
      if (temp >= 75) testedHot = true;

      const doneRegions = (testedCold ? 1 : 0) + (testedHot ? 1 : 0);
      if (!awarded && doneRegions === 2) {
        awarded = true;
        badgeEl.className = 'fen-unit-badge fen-unit-badge--ready';
        badgeEl.textContent = '✓ Tamamlandı (+35 XP)';
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: 'Balonlu Şişe & Termometre Laboratuvarı', xp: 35 });
        }
      } else if (!awarded) {
        badgeEl.textContent = doneRegions + ' / 2 Bölge';
      }

      const isHot = temp >= 45;
      const isCold = temp <= 18;
      const eventName = isHot ? '🔥 GENLEŞME (Isı Alma)' : (isCold ? '❄️ BÜZÜLME (Isı Verme)' : '⚖️ Oda Dengesi');
      const balloonState = isHot ? 'Hava genleşti → Balon ŞİŞTİ!' : (isCold ? 'Hava büzüldü → Balon SÖNDÜ!' : 'Normal şişkinlikte');
      const thermoState = isHot ? 'Sıvı genleşti → Seviye YÜKSELDİ (' + temp + '°C)' : (isCold ? 'Sıvı büzüldü → Seviye İNDİ (' + temp + '°C)' : 'Orta seviyede (' + temp + '°C)');
      const particleNote = isHot
        ? 'Şişe içindeki gaz tanecikleri ve termometredeki sıvı tanecikleri hızlandı, aralarındaki mesafe ARTTI!'
        : (isCold
          ? 'Tanecikler yavaşladı ve birbirine YAKLAŞTI; bu yüzden hem balonun hem termometre sıvısının hacmi azaldı!'
          : 'Oda sıcaklığında tanecikler orta hızda hareket ediyor. Sıcaklığı 15°C altına veya 75°C üzerine çekerek farkı gözlemle!');

      tableEl.innerHTML =
        '<div class="u34-ct-row u34-ct-head"><span>Gözlem Başlığı</span><span>Ölçülen Durum</span><span>Bilimsel Yorum</span></div>' +
        '<div class="u34-ct-row"><strong>Su Sıcaklığı &amp; Olay</strong><span>' + temp + ' °C • ' + eventName + '</span><span>Sıcaklık arttıkça hacim artar</span></div>' +
        '<div class="u34-ct-row"><strong>Balonlu Şişe (Gaz)</strong><span>' + balloonState + '</span><span>Gazlar en fazla genleşir</span></div>' +
        '<div class="u34-ct-row"><strong>Termometre (Sıvı)</strong><span>' + thermoState + '</span><span>Termometreler sıvı genleşmesiyle çalışır</span></div>';

      commentEl.innerHTML = '🔬 <strong>Tanecik Mesafesi Yorumu:</strong> ' + esc(particleNote);
    }

    slider.addEventListener('input', function () {
      temp = Number(slider.value);
      updateReadouts();
    });

    container.querySelectorAll('[data-w19-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        temp = Number(b.getAttribute('data-w19-preset'));
        slider.value = String(temp);
        updateReadouts();
      });
    });

    updateReadouts();

    function drawLab(sec) {
      const tc = themeColors();
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = tc.bg;
      ctx.fillRect(0, 0, w, h);

      const ratio = temp / 100; // 0..1
      // Su rengi: soğuk mavi -> ılık -> sıcak kırmızımsı
      const rCol = Math.round(65 + ratio * 165);
      const gCol = Math.round(145 - Math.abs(ratio - 0.4) * 70);
      const bCol = Math.round(215 - ratio * 150);
      const waterFill = 'rgba(' + rCol + ',' + gCol + ',' + bCol + ',0.42)';

      // ===== SOL: SICAK/SOĞUK SU KABI + CAM ŞİŞE + GÜLEN YÜZLÜ BALON =====
      // Su banyosu kabı
      ctx.fillStyle = waterFill;
      ctx.fillRect(105, 198, 250, 74);
      ctx.strokeStyle = tc.ink;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(105, 175); ctx.lineTo(105, 272); ctx.lineTo(355, 272); ctx.lineTo(355, 175);
      ctx.stroke();

      // Buz küpleri (soğuksa) veya buhar çizgileri (sıcaksa)
      if (temp <= 15) {
        ctx.fillStyle = 'rgba(210, 240, 255, 0.85)';
        ctx.strokeStyle = '#5BA2D6';
        ctx.lineWidth = 1.5;
        [[122, 206], [150, 214], [308, 205], [325, 222]].forEach(function (p) {
          ctx.fillRect(p[0], p[1], 18, 15);
          ctx.strokeRect(p[0], p[1], 18, 15);
        });
      } else if (temp >= 65) {
        ctx.strokeStyle = 'rgba(217,107,39,0.55)';
        ctx.lineWidth = 2;
        [135, 162, 305, 330].forEach(function (sx, idx) {
          const wy = 192 - ((sec * 28 + idx * 14) % 34);
          ctx.beginPath();
          ctx.moveTo(sx, wy + 16);
          ctx.quadraticCurveTo(sx + 5, wy + 8, sx, wy);
          ctx.stroke();
        });
      }

      // Cam şişe
      ctx.fillStyle = isDark() ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.55)';
      ctx.strokeStyle = tc.ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(212, 132); ctx.lineTo(212, 165); ctx.lineTo(185, 200);
      ctx.lineTo(185, 265); ctx.lineTo(275, 265); ctx.lineTo(275, 200);
      ctx.lineTo(248, 165); ctx.lineTo(248, 132);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Şişe içindeki hava tanecikleri
      const speed = 1.5 + ratio * 6;
      for (let i = 0; i < 8; i++) {
        const px = 200 + ((i * 23) % 60) + Math.sin(sec * speed + i) * (3 + ratio * 7);
        const py = 210 + ((i * 19) % 44) + Math.cos(sec * speed + i * 1.4) * (3 + ratio * 6);
        ctx.fillStyle = ratio > 0.5 ? tc.warm : tc.cool;
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Gülen yüzlü balon (sıcaklık arttıkça büyür!)
      const bRx = 20 + ratio * 38; // 20..58
      const bRy = 18 + ratio * 42; // 18..60
      const bCx = 230 + (ratio < 0.25 ? (0.25 - ratio) * 40 : 0); // çok soğukta hafif yana sarkar
      const bCy = 128 - bRy * 0.88;

      ctx.fillStyle = ratio > 0.55 ? '#F2994A' : (ratio < 0.25 ? '#7BB5DF' : '#E7C254');
      ctx.strokeStyle = tc.ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(bCx, bCy, bRx, bRy, ratio < 0.25 ? 0.35 : 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Balonun gülen yüzü
      const faceScale = Math.max(0.55, 0.45 + ratio * 0.85);
      ctx.fillStyle = '#2B241A';
      ctx.beginPath();
      ctx.arc(bCx - 10 * faceScale, bCy - 5 * faceScale, 2.8 * faceScale, 0, Math.PI * 2);
      ctx.arc(bCx + 10 * faceScale, bCy - 5 * faceScale, 2.8 * faceScale, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#2B241A';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      if (temp < 18) {
        // Sönük/üşümüş hafif düz-buruşuk ağız
        ctx.moveTo(bCx - 8 * faceScale, bCy + 7 * faceScale);
        ctx.quadraticCurveTo(bCx, bCy + 4 * faceScale, bCx + 8 * faceScale, bCy + 7 * faceScale);
      } else {
        // Geniş gülümseme
        ctx.arc(bCx, bCy + 2 * faceScale, 11 * faceScale, 0.15 * Math.PI, 0.85 * Math.PI);
      }
      ctx.stroke();

      // Balon ağzı halkası
      ctx.fillStyle = '#C45D3E';
      ctx.fillRect(210, 128, 40, 7);

      ctx.fillStyle = tc.ink;
      ctx.font = '800 13px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🎈 Balonlu Şişe (Gaz Genleşmesi)', 230, 289);

      // ===== SAĞ: SIVILI TERMOMETRE =====
      const tx = 545;
      // Sağdaki su kabı
      ctx.fillStyle = waterFill;
      ctx.fillRect(485, 206, 120, 66);
      ctx.strokeStyle = tc.ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(485, 190); ctx.lineTo(485, 272); ctx.lineTo(605, 272); ctx.lineTo(605, 190);
      ctx.stroke();

      // Termometre cam gövdesi
      ctx.fillStyle = isDark() ? '#1B3328' : '#FCF9EE';
      ctx.strokeStyle = tc.ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(tx - 11, 32, 22, 195, 11);
      ctx.fill();
      ctx.stroke();

      // Hazne (ampul)
      ctx.fillStyle = '#D94336';
      ctx.beginPath();
      ctx.arc(tx, 240, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Sıvı sütunu (0°C -> y=205, 100°C -> y=48)
      const colTop = 205 - ratio * 157;
      ctx.fillStyle = '#D94336';
      ctx.fillRect(tx - 5, colTop, 10, 232 - colTop);

      // Ölçek çizgileri (0, 25, 50, 75, 100)
      ctx.strokeStyle = tc.ink;
      ctx.fillStyle = tc.ink;
      ctx.lineWidth = 1.4;
      ctx.font = '700 11px Nunito, sans-serif';
      ctx.textAlign = 'left';
      [0, 25, 50, 75, 100].forEach(function (mark) {
        const my = 205 - (mark / 100) * 157;
        ctx.beginPath();
        ctx.moveTo(tx + 12, my);
        ctx.lineTo(tx + 22, my);
        ctx.stroke();
        ctx.fillText(mark + '°C', tx + 26, my + 4);
      });

      // Canlı ok göstergesi
      ctx.fillStyle = tc.danger;
      ctx.font = '800 13px Nunito, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(temp + '°C →', tx - 17, colTop + 4);

      ctx.fillStyle = tc.ink;
      ctx.font = '800 13px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🌡️ Termometre (Sıvı Genleşmesi)', tx, 289);
    }

    let last = performance.now();
    startRaf(function (now) {
      if (!document.body.contains(canvas)) return false;
      animSec += Math.min(0.1, (now - last) / 1000);
      last = now;
      drawLab(animSec);
      return true;
    });
  }

  // ==========================================================================
  // HAFTA 20 — KONU GÖRSELİ: Metal Çifti & Termostat Animasyonu + Gözlük Çerçevesi
  // ==========================================================================
  function mountWeek20Visual(container) {
    if (!container) return;
    let mode = 'auto';
    let elapsed = 0;

    container.innerHTML =
      '<div class="d1-w2-visual">' +
        '<div class="d1-subbox">' +
          '<div class="fen-stage-head">' +
            '<h4 class="fen-stage-title">⚙️ Metal Çifti &amp; Ütü/Kombi Termostatı Döngülü Animasyonu</h4>' +
            '<div class="u1-anim-stage-btns">' +
              '<button type="button" class="u1-stage-jump is-active" data-w20-m="auto">▶ Otomatik Döngü</button>' +
              '<button type="button" class="u1-stage-jump" data-w20-m="hot">🔥 Isındı (Bükül &amp; Kes)</button>' +
              '<button type="button" class="u1-stage-jump" data-w20-m="cool">❄️ Soğudu (Düzleş &amp; Aç)</button>' +
            '</div>' +
          '</div>' +
          '<canvas id="u5-w20-canvas" class="d1-canvas" width="740" height="235" aria-label="Metal çifti ve termostat animasyonu"></canvas>' +
          '<div class="d1-meteor-caption">Birbirine perçinlenmiş iki farklı metal (örneğin <strong>Bakır</strong> ve <strong>Demir</strong>) ısıtıldığında Bakır daha çok genleştiği için şerit Demir tarafına bükülür ve elektrik devresini otomatik keser!</div>' +
        '</div>' +
        '<div class="d1-subbox">' +
          '<div class="u34-magnifier">' +
            '<span class="u34-mag-icon" aria-hidden="true">👓</span>' +
            '<div>' +
              '<strong>Günlük Hayat Örneği — Metal Gözlük Çerçevesine Cam Takılması:</strong>' +
              '<p style="margin:4px 0 0;font-size:0.86rem;">Gözlükçüler, metal gözlük çerçevesini önce ısıtarak <strong>genleştirir</strong> ve camı genişleyen yuvaya rahatça yerleştirir. Çerçeve soğuyup <strong>büzüldüğünde</strong> camı sımsıkı kavrar ve cam düşmez!</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const canvas = container.querySelector('#u5-w20-canvas');
    const ctx = canvas.getContext('2d');

    container.querySelectorAll('[data-w20-m]').forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.getAttribute('data-w20-m');
        container.querySelectorAll('[data-w20-m]').forEach(function (x) {
          x.classList.toggle('is-active', x.getAttribute('data-w20-m') === mode);
        });
      });
    });

    function draw(sec) {
      const tc = themeColors();
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = tc.bg;
      ctx.fillRect(0, 0, w, h);

      let bend = 0;
      if (mode === 'auto') {
        bend = (Math.sin(sec * 1.15) + 1) / 2; // 0..1
      } else if (mode === 'hot') {
        bend = 1;
      } else {
        bend = 0;
      }

      const circuitClosed = bend < 0.48;

      // Sol sabit tutucu blok
      ctx.fillStyle = '#5A5248';
      ctx.fillRect(62, 85, 28, 70);

      // Metal çifti: üst şerit Bakır (daha çok genleşir -> aşağı bükülür), alt şerit Demir (daha az genleşir)
      const startX = 90;
      const baseY = 120;
      const len = 250;
      const tipDrop = bend * 68;

      // Bakır (üst tabaka)
      ctx.strokeStyle = '#C86D3B';
      ctx.lineWidth = 10;
      ctx.lineCap = 'butt';
      ctx.beginPath();
      ctx.moveTo(startX, baseY - 5);
      ctx.quadraticCurveTo(startX + len * 0.55, baseY - 5 + tipDrop * 0.25, startX + len, baseY - 5 + tipDrop);
      ctx.stroke();

      // Demir (alt tabaka)
      ctx.strokeStyle = '#738290';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(startX, baseY + 5);
      ctx.quadraticCurveTo(startX + len * 0.55, baseY + 5 + tipDrop * 0.25, startX + len, baseY + 5 + tipDrop);
      ctx.stroke();

      // Etiketler
      ctx.font = '800 12px Nunito, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#C86D3B';
      ctx.fillText('Bakır (Daha Çok Genleşir)', 100, 92);
      ctx.fillStyle = '#738290';
      ctx.fillText('Demir (Daha Az Genleşir)', 100, 152 + tipDrop * 0.35);

      // Sabit elektrik kontak noktası
      const contactX = startX + len + 4;
      const contactY = baseY - 5;
      ctx.fillStyle = circuitClosed ? tc.accent : tc.danger;
      ctx.beginPath();
      ctx.arc(contactX, contactY, 8, 0, Math.PI * 2);
      ctx.fill();

      // Devre telleri + Isıtıcı Ütü/Kombi ikonu
      ctx.strokeStyle = circuitClosed ? tc.warm : tc.muted;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(contactX + 8, contactY);
      ctx.lineTo(445, contactY);
      ctx.lineTo(445, 70);
      ctx.lineTo(540, 70);
      ctx.stroke();

      // Sağ Termostat Durum Kutusu
      ctx.fillStyle = tc.bgSoft;
      ctx.strokeStyle = circuitClosed ? tc.warm : tc.cool;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(455, 42, 260, 155, 14);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = '800 15px Nunito, sans-serif';
      ctx.fillStyle = circuitClosed ? tc.warm : tc.cool;
      ctx.fillText(circuitClosed ? '🔌 DEVRE KAPALI (ISITICI AÇIK)' : '⚡ DEVRE KESİLDİ (ISITICI KAPALI)', 585, 78);

      ctx.font = '700 12.5px Nunito, sans-serif';
      ctx.fillStyle = tc.ink;
      ctx.fillText(circuitClosed ? 'Sıcaklık düşük → Metal çifti DÜZ' : 'Aşırı ısındı → Metal çifti BÜKÜLDÜ', 585, 108);
      ctx.fillStyle = tc.muted;
      ctx.fillText(circuitClosed ? 'Kontak değiyor, ütü/kombi ısınıyor.' : 'Kontak ayrıldı, cihaz güvenle soğuyor.', 585, 132);
      ctx.fillStyle = tc.accent;
      ctx.font = '800 12px Nunito, sans-serif';
      ctx.fillText('Kullanım: Ütü • Kombi • Fırın • Yangın Alarmı', 585, 168);

      // Alttan ısı alevi (sıcakken)
      if (bend > 0.2) {
        ctx.fillStyle = 'rgba(217,107,39,' + (0.2 + bend * 0.7) + ')';
        ctx.font = '20px sans-serif';
        ctx.fillText('🔥  🔥  🔥', 210, 212);
      }
    }

    let last = performance.now();
    startRaf(function (now) {
      if (!document.body.contains(canvas)) return false;
      elapsed += Math.min(0.1, (now - last) / 1000);
      last = now;
      draw(elapsed);
      return true;
    });
  }

  // ==========================================================================
  // HAFTA 20 — DENEY: Gravzant Halkası & Ayırt Edici Genleşme (2 Sekmeli)
  // ==========================================================================
  function mountWeek20Lab(container, opts) {
    if (!container) return;
    const labId = 'u5_w20_gravzant_rods';
    let subTab = 'gravzant';
    let sphereHot = false;
    let testResult = 'ready'; // 'ready' | 'pass' | 'stuck'
    let testedStuck = false;
    let testedPassAfterCool = false;
    let rodHeatTime = 0; // 0..10 dk
    let testedRods = false;
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);

    function checkMission() {
      const done = (testedStuck ? 1 : 0) + (testedPassAfterCool ? 1 : 0) + (testedRods ? 1 : 0);
      if (!awarded && done >= 3) {
        awarded = true;
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: 'Gravzant Halkası & Metal Çifti Tezgahı', xp: 35 });
        }
      }
      return done;
    }

    function render() {
      const doneCount = checkMission();
      const tc = themeColors();

      const tabHeader =
        '<div class="u1-moon-mission">' +
          '<div class="u1-mission-top">' +
            '<strong>🎯 Görev: Gravzant küresini ısıtıp sıkıştır, soğutup geçir ve 2. sekmede 3 metali ısıt (' + Math.min(3, doneCount) + ' / 3)</strong>' +
            '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Tamamlandı (+35 XP)' : '2 Sekmeli Deney') + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="u1-anim-stage-btns" style="margin-bottom:10px;">' +
          '<button type="button" class="u1-stage-jump' + (subTab === 'gravzant' ? ' is-active' : '') + '" data-w20-tab="gravzant">1. Gravzant Halkası Deneyi</button>' +
          '<button type="button" class="u1-stage-jump' + (subTab === 'rods' ? ' is-active' : '') + '" data-w20-tab="rods">2. Ayırt Edici Genleşme (Bakır • Demir • Alüminyum)</button>' +
        '</div>';

      if (subTab === 'gravzant') {
        const sphereR = sphereHot ? 31 : 23;
        const sphereY = testResult === 'pass' ? 196 : (testResult === 'stuck' ? 124 : 62);
        const sphereColor = sphereHot ? '#E66A2C' : '#9AA5B1';
        const statusMsg = testResult === 'stuck'
          ? '✕ KÜRE HALKADAN GEÇEMEDİ! İspirto ocağında ısı alan metal küre GENLEŞTİ ve çapı halkadan büyük hâle geldi.'
          : (testResult === 'pass'
            ? '✓ KÜRE HALKADAN RAHATÇA GEÇTİ! ' + (testedStuck ? 'Soğuk suda ısı verip büzülen küre tekrar eski boyutuna küçüldü!' : 'Oda sıcaklığında küre halkadan küçük olduğu için geçer. Şimdi ısıtıp tekrar dene!')
            : 'Küre hazır (' + (sphereHot ? '220 °C — Isıtılmış & Genleşmiş' : '20 °C — Soğuk & Normal') + '). "Halkadan Geçirmeyi Dene" butonuna bas!');

        const svg =
          '<svg viewBox="0 0 700 245" class="u1-svg-stage" role="img" aria-label="Gravzant halkası deney düzeneği">' +
            '<rect x="0" y="0" width="700" height="245" rx="14" fill="' + tc.bg + '"/>' +
            // Sol: İspirto ocağı
            '<rect x="75" y="168" width="70" height="44" rx="10" fill="#B68B59" stroke="' + tc.ink + '" stroke-width="2"/>' +
            '<rect x="102" y="152" width="16" height="16" fill="#5A5248"/>' +
            '<path d="M110,120 Q126,142 110,152 Q94,142 110,120 Z" fill="#F2994A"/>' +
            '<text x="110" y="232" text-anchor="middle" fill="' + tc.ink + '" font-size="12" font-weight="800">🔥 İspirto Ocağı</text>' +
            // Orta: Gravzant Halkası & Küre
            '<line x1="350" y1="18" x2="350" y2="' + (sphereY - sphereR) + '" stroke="' + tc.muted + '" stroke-width="2.5" stroke-dasharray="4 3"/>' +
            '<circle cx="350" cy="' + sphereY + '" r="' + sphereR + '" fill="' + sphereColor + '" stroke="' + tc.ink + '" stroke-width="2.5"/>' +
            '<text x="350" y="' + (sphereY + 5) + '" text-anchor="middle" fill="#FFFDF7" font-size="11" font-weight="800">' + (sphereHot ? '220°C' : '20°C') + '</text>' +
            // Pirinç halka
            '<ellipse cx="350" cy="146" rx="34" ry="10" fill="none" stroke="#C59B27" stroke-width="7"/>' +
            '<line x1="384" y1="146" x2="455" y2="146" stroke="#8C6B18" stroke-width="6" stroke-linecap="round"/>' +
            '<text x="350" y="232" text-anchor="middle" fill="' + tc.ink + '" font-size="12" font-weight="800">⭕ Gravzant Halkası (İç Çap: 26 mm)</text>' +
            // Sağ: Soğuk Su Beheri
            '<rect x="535" y="138" width="90" height="74" rx="8" fill="rgba(76,162,224,0.35)" stroke="' + tc.ink + '" stroke-width="2.2"/>' +
            '<rect x="550" y="148" width="16" height="14" rx="2" fill="rgba(225,245,255,0.85)"/>' +
            '<rect x="582" y="154" width="16" height="14" rx="2" fill="rgba(225,245,255,0.85)"/>' +
            '<text x="580" y="232" text-anchor="middle" fill="' + tc.ink + '" font-size="12" font-weight="800">🧊 Soğuk Su Beheri</text>' +
          '</svg>';

        container.innerHTML =
          '<div class="u1-planets-lab">' +
            tabHeader +
            '<div class="u1-moon-btnrow" style="margin-bottom:10px;">' +
              '<button type="button" class="bookmark-pill" id="u5-w20-heat">🔥 İspirto Ocağında Isıt</button>' +
              '<button type="button" class="bookmark-pill" id="u5-w20-cool">🧊 Soğuk Suya Daldır (Soğut)</button>' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="u5-w20-try">⬇️ Halkadan Geçirmeyi Dene</button>' +
            '</div>' +
            svg +
            '<div class="fen-lab-result">' + esc(statusMsg) + '</div>' +
          '</div>';

        container.querySelector('#u5-w20-heat').addEventListener('click', function () {
          sphereHot = true;
          testResult = 'ready';
          render();
        });
        container.querySelector('#u5-w20-cool').addEventListener('click', function () {
          sphereHot = false;
          testResult = 'ready';
          render();
        });
        container.querySelector('#u5-w20-try').addEventListener('click', function () {
          if (sphereHot) {
            testResult = 'stuck';
            testedStuck = true;
          } else {
            testResult = 'pass';
            if (testedStuck) testedPassAfterCool = true;
          }
          render();
        });
      } else {
        // Sekme 2: Bakır, Demir, Alüminyum çubukları özdeş ısıtıcıyla ısıtma (slider kesintisiz sürüklenir)
        const metals = [
          { name: 'Alüminyum', color: '#8FA2B2', coeff: 0.46 },
          { name: 'Bakır', color: '#C86D3B', coeff: 0.34 },
          { name: 'Demir', color: '#5A6775', coeff: 0.24 }
        ];

        container.innerHTML =
          '<div class="u1-planets-lab">' +
            tabHeader +
            '<div class="u5-slider-panel">' +
              '<div class="u5-slider-row">' +
                '<label for="u5-w20-rod-time"><strong>🔥 Özdeş Isıtıcıyla Isıtma Süresi:</strong></label>' +
                '<strong class="u5-big-val" id="u5-w20-rod-val"></strong>' +
              '</div>' +
              '<input type="range" id="u5-w20-rod-time" class="audio-slider" min="0" max="10" value="' + rodHeatTime + '">' +
            '</div>' +
            '<div class="u5-rods-bench" id="u5-w20-rods-bench"></div>' +
            '<div class="fen-lab-result" id="u5-w20-rods-res"></div>' +
          '</div>';

        const rSlider = container.querySelector('#u5-w20-rod-time');
        const rValEl = container.querySelector('#u5-w20-rod-val');
        const rBenchEl = container.querySelector('#u5-w20-rods-bench');
        const rResEl = container.querySelector('#u5-w20-rods-res');

        function updateRods() {
          const doneNow = checkMission();
          const mStrong = container.querySelector('.u1-mission-top strong');
          const mBadge = container.querySelector('.u1-mission-top .fen-unit-badge');
          if (mStrong) mStrong.textContent = '🎯 Görev: Gravzant küresini ısıtıp sıkıştır, soğutup geçir ve 2. sekmede 3 metali ısıt (' + Math.min(3, doneNow) + ' / 3)';
          if (mBadge) {
            mBadge.className = 'fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '');
            mBadge.textContent = awarded ? '✓ Tamamlandı (+35 XP)' : '2 Sekmeli Deney';
          }
          rValEl.textContent = rodHeatTime + ' dakika (+' + (rodHeatTime * 20) + ' °C)';
          rBenchEl.innerHTML = metals.map(function (m) {
            const ext = (m.coeff * rodHeatTime).toFixed(2);
            const pct = Math.min(100, 52 + (m.coeff * rodHeatTime / 4.6) * 48);
            return (
              '<div class="u5-rod-row">' +
                '<div class="u5-rod-label"><strong>' + m.name + '</strong><small>Başlangıç: 100 mm</small></div>' +
                '<div class="u5-rod-track">' +
                  '<div class="u5-rod-bar" style="width:' + pct.toFixed(1) + '%;background:' + m.color + ';">' +
                    '<span>' + (100 + Number(ext)).toFixed(2) + ' mm</span>' +
                  '</div>' +
                '</div>' +
                '<div class="u5-rod-delta">+' + ext + ' mm</div>' +
              '</div>'
            );
          }).join('');
          rResEl.innerHTML = rodHeatTime === 0
            ? '⏱️ Üç metal çubuk da şu an eşit boyda (100 mm). Kaydırıcıyı sağa çekip özdeş ısıtıcılarla aynı süre ısıt!'
            : '🔬 <strong>Keşif:</strong> Aynı başlangıç boyuna (100 mm) sahip 3 farklı metal aynı süre ısıtıldığında <strong>Alüminyum (+' + (0.46 * rodHeatTime).toFixed(2) + ' mm) &gt; Bakır (+' + (0.34 * rodHeatTime).toFixed(2) + ' mm) &gt; Demir (+' + (0.24 * rodHeatTime).toFixed(2) + ' mm)</strong> şeklinde farklı miktarlarda uzadı! Bu nedenle <strong>genleşme maddeler için ayırt edici bir özelliktir.</strong>';
        }

        rSlider.addEventListener('input', function () {
          rodHeatTime = Number(rSlider.value);
          if (rodHeatTime >= 5) testedRods = true;
          updateRods();
        });
        updateRods();
      }

      container.querySelectorAll('[data-w20-tab]').forEach(function (b) {
        b.addEventListener('click', function () {
          subTab = b.getAttribute('data-w20-tab');
          render();
        });
      });
    }

    render();
  }

  // ==========================================================================
  // HAFTA 21 — KONU GÖRSELİ: Saf vs Saf Olmayan Tanecik Modeli + Erime/Donma Tablosu
  // ==========================================================================
  function mountWeek21Visual(container) {
    if (!container) return;
    let pureSel = 'su';
    let mixSel = 'limonata';

    const PURE = [
      { id: 'su', label: '💧 Saf Su', col: '#3B8FD4', desc: 'Yalnızca tek cins su taneciklerinden oluşur; 0 °C’ta erir/donar.' },
      { id: 'altin', label: '🥇 Altın', col: '#D4A017', desc: 'Yalnızca tek cins altın taneciklerinden oluşur; saf maddedir.' },
      { id: 'tuz', label: '🧂 Tuz', col: '#9DA7B3', desc: 'Tek cins tuz taneciklerinden oluşan saf bir maddedir.' },
      { id: 'bakir', label: '🔶 Bakır', col: '#C86D3B', desc: 'Tek cins bakır taneciklerinden oluşur; 1085 °C’ta erir.' }
    ];

    const MIX = [
      { id: 'limonata', label: '🍋 Limonata', cols: ['#3B8FD4', '#E6C229', '#FFFFFF'], desc: 'Su + limon suyu + şeker gibi farklı cins tanecikler içerir (Saf olmayan karışım).' },
      { id: 'salata', label: '🥗 Salata', cols: ['#6F854C', '#D94336', '#E6C229'], desc: 'Domates, marul, salatalık gibi birden fazla farklı madde içerir.' },
      { id: 'tuzlusu', label: '🌊 Tuzlu Su', cols: ['#3B8FD4', '#D6D9DD', '#7FB5E0'], desc: 'Su ve tuz tanecikleri bir aradadır; bu yüzden donma noktası 0 °C’tan düşüktür!' },
      { id: 'toprak', label: '🪴 Toprak', cols: ['#8C5A3C', '#625A48', '#B89B72'], desc: 'Mineral, kum, kil ve organik parçacıklardan oluşan saf olmayan maddedir.' }
    ];

    const TABLE = [
      { name: 'Cıva', mp: '-39 °C', fp: '-39 °C', note: 'Oda sıcaklığında (25 °C) sıvı olan tek metal!' },
      { name: 'Buz / Saf Su', mp: '0 °C', fp: '0 °C', note: '0 °C’ta buz erir, sıvı su donar.' },
      { name: 'Stearik Asit', mp: '70 °C', fp: '70 °C', note: 'Mum yapımında kullanılır; laboratuvar deneylerinde çok popülerdir.' },
      { name: 'Naftalin', mp: '79 °C', fp: '79 °C', note: '79 °C’ta erime ve donma gerçekleşir.' },
      { name: 'Kalay', mp: '232 °C', fp: '232 °C', note: 'Lehim yapımında kullanılan metal.' },
      { name: 'Alüminyum', mp: '660 °C', fp: '660 °C', note: 'Hafif ve yüksek erime noktalı metal.' },
      { name: 'Bakır', mp: '1085 °C', fp: '1085 °C', note: 'Elektrik kablolarında kullanılır.' }
    ];

    function buildDotsSvg(colors, isPure) {
      const tc = themeColors();
      let dots = '';
      for (let i = 0; i < 16; i++) {
        const cx = 30 + (i % 4) * 44 + ((i % 2) * 8);
        const cy = 26 + Math.floor(i / 4) * 32;
        const fill = isPure ? colors[0] : colors[i % colors.length];
        if (!isPure && i % 3 === 1) {
          dots += '<rect x="' + (cx - 9) + '" y="' + (cy - 9) + '" width="18" height="18" rx="4" fill="' + fill + '" stroke="' + tc.ink + '" stroke-width="1.4"/>';
        } else if (!isPure && i % 3 === 2) {
          dots += '<polygon points="' + cx + ',' + (cy - 10) + ' ' + (cx + 10) + ',' + (cy + 9) + ' ' + (cx - 10) + ',' + (cy + 9) + '" fill="' + fill + '" stroke="' + tc.ink + '" stroke-width="1.4"/>';
        } else {
          dots += '<circle cx="' + cx + '" cy="' + cy + '" r="9.5" fill="' + fill + '" stroke="' + tc.ink + '" stroke-width="1.4"/>';
        }
      }
      return (
        '<svg viewBox="0 0 210 148" style="width:100%;max-width:210px;display:block;margin:6px auto;border-radius:10px;border:1.5px solid ' + tc.border + ';background:' + tc.bg + ';">' +
          dots +
        '</svg>'
      );
    }

    function render() {
      const pObj = PURE.find(function (x) { return x.id === pureSel; }) || PURE[0];
      const mObj = MIX.find(function (x) { return x.id === mixSel; }) || MIX[0];

      container.innerHTML =
        '<div class="d1-w2-visual">' +
          '<div class="u5-two-col">' +
            '<div class="d1-subbox">' +
              '<h4 class="fen-stage-title">✨ Saf Madde (Tek Cins Tanecik)</h4>' +
              '<div class="u1-moon-btnrow" style="margin:6px 0;">' +
                PURE.map(function (p) {
                  return '<button type="button" class="u1-stage-jump' + (p.id === pureSel ? ' is-active' : '') + '" data-w21-p="' + p.id + '">' + p.label + '</button>';
                }).join('') +
              '</div>' +
              buildDotsSvg([pObj.col], true) +
              '<p style="margin:6px 0 0;font-size:0.83rem;">' + esc(pObj.desc) + '</p>' +
            '</div>' +
            '<div class="d1-subbox">' +
              '<h4 class="fen-stage-title">🌀 Saf Olmayan Madde (Farklı Tanecikler)</h4>' +
              '<div class="u1-moon-btnrow" style="margin:6px 0;">' +
                MIX.map(function (m) {
                  return '<button type="button" class="u1-stage-jump' + (m.id === mixSel ? ' is-active' : '') + '" data-w21-m="' + m.id + '">' + m.label + '</button>';
                }).join('') +
              '</div>' +
              buildDotsSvg(mObj.cols, false) +
              '<p style="margin:6px 0 0;font-size:0.83rem;">' + esc(mObj.desc) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="d1-subbox">' +
            '<h4 class="fen-stage-title" style="margin-bottom:8px;">📊 Saf Maddelerin Erime ve Donma Noktaları (Erime Noktası = Donma Noktası)</h4>' +
            '<div class="u34-compare-table">' +
              '<div class="u34-ct-row u34-ct-head"><span>Saf Madde</span><span>Erime = Donma Noktası</span><span>Not</span></div>' +
              TABLE.map(function (r) {
                return '<div class="u34-ct-row"><strong>' + esc(r.name) + '</strong><span><strong>' + esc(r.mp) + '</strong></span><span>' + esc(r.note) + '</span></div>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-w21-p]').forEach(function (b) {
        b.addEventListener('click', function () { pureSel = b.getAttribute('data-w21-p'); render(); });
      });
      container.querySelectorAll('[data-w21-m]').forEach(function (b) {
        b.addEventListener('click', function () { mixSel = b.getAttribute('data-w21-m'); render(); });
      });
    }

    render();
  }

  // ==========================================================================
  // HAFTA 21 — DENEY: Buz & Stearik Asit Erime–Donma Grafik Laboratuvarı
  // ==========================================================================
  function mountWeek21Lab(container, opts) {
    if (!container) return;
    const labId = 'u5_w21_melt_freeze_graph';
    let substance = 'ice'; // 'ice' | 'stearic'
    let action = 'heat';   // 'heat' | 'cool'
    let running = false;
    let minute = 0;        // 0..10
    let completedHeat = false;
    let completedCool = false;
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);

    // 0..10 dk arası gerçekçi sıcaklık verileri (3..7 dk arası sabit hâl değişim düzlüğü!)
    const DATA = {
      ice_heat: {
        name: 'Buz (Saf Su)', mp: 0, minY: -20, maxY: 30,
        temps: [-15, -10, -5, 0, 0, 0, 0, 0, 8, 16, 24],
        phases: ['Katı (Buz)', 'Katı (Buz)', 'Katı (Buz)', 'Katı + Sıvı (Erime Başladı!)', 'Katı + Sıvı (Eriyor — 0°C Sabit)', 'Katı + Sıvı (Eriyor — 0°C Sabit)', 'Katı + Sıvı (Eriyor — 0°C Sabit)', 'Sıvı (Erime Bitti!)', 'Sıvı (Su)', 'Sıvı (Su)', 'Sıvı (Su)']
      },
      ice_cool: {
        name: 'Saf Su', mp: 0, minY: -20, maxY: 30,
        temps: [24, 16, 8, 0, 0, 0, 0, 0, -5, -10, -15],
        phases: ['Sıvı (Su)', 'Sıvı (Su)', 'Sıvı (Su)', 'Sıvı + Katı (Donma Başladı!)', 'Sıvı + Katı (Donuyor — 0°C Sabit)', 'Sıvı + Katı (Donuyor — 0°C Sabit)', 'Sıvı + Katı (Donuyor — 0°C Sabit)', 'Katı (Donma Bitti!)', 'Katı (Buz)', 'Katı (Buz)', 'Katı (Buz)']
      },
      stearic_heat: {
        name: 'Stearik Asit', mp: 70, minY: 40, maxY: 95,
        temps: [46, 54, 62, 70, 70, 70, 70, 70, 77, 84, 90],
        phases: ['Katı (Stearik Asit)', 'Katı', 'Katı', 'Katı + Sıvı (Erime Başladı!)', 'Katı + Sıvı (Eriyor — 70°C Sabit)', 'Katı + Sıvı (Eriyor — 70°C Sabit)', 'Katı + Sıvı (Eriyor — 70°C Sabit)', 'Sıvı (Erime Bitti!)', 'Sıvı', 'Sıvı', 'Sıvı']
      },
      stearic_cool: {
        name: 'Stearik Asit', mp: 70, minY: 40, maxY: 95,
        temps: [90, 84, 77, 70, 70, 70, 70, 70, 62, 54, 46],
        phases: ['Sıvı (Stearik Asit)', 'Sıvı', 'Sıvı', 'Sıvı + Katı (Donma Başladı!)', 'Sıvı + Katı (Donuyor — 70°C Sabit)', 'Sıvı + Katı (Donuyor — 70°C Sabit)', 'Sıvı + Katı (Donuyor — 70°C Sabit)', 'Katı (Donma Bitti!)', 'Katı', 'Katı', 'Katı']
      }
    };

    container.innerHTML =
      '<div class="u1-planets-lab">' +
        '<div class="u1-moon-mission">' +
          '<div class="u1-mission-top">' +
            '<strong>🎯 Görev: Hem 1 Erime (Isıt) hem 1 Donma (Soğut) grafiğindeki sabit düzlüğü gözlemle</strong>' +
            '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '" id="u5-w21-badge">' + (awarded ? '✓ Tamamlandı (+35 XP)' : '0 / 2 Grafik') + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="d1-control-grid" style="margin-bottom:8px;">' +
          '<div><strong style="font-size:0.8rem;">🧪 Saf Madde Seç:</strong><div class="u1-moon-btnrow" style="margin-top:4px;">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" data-w21-sub="ice">🧊 Buz / Su (0°C)</button>' +
            '<button type="button" class="bookmark-pill" data-w21-sub="stearic">🕯️ Stearik Asit (70°C)</button>' +
          '</div></div>' +
          '<div><strong style="font-size:0.8rem;">🔥❄️ İşlem Seç:</strong><div class="u1-moon-btnrow" style="margin-top:4px;">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" data-w21-act="heat">🔥 Isıt (Erime)</button>' +
            '<button type="button" class="bookmark-pill" data-w21-act="cool">❄️ Soğut (Donma)</button>' +
          '</div></div>' +
        '</div>' +
        '<div class="u1-moon-btnrow" style="margin-bottom:8px;">' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="u5-w21-play">▶ Deneyi Başlat</button>' +
          '<button type="button" class="bookmark-pill" id="u5-w21-step">⏭ +1 Dakika İlerlet</button>' +
          '<button type="button" class="bookmark-pill" id="u5-w21-reset">↻ Sıfırla</button>' +
        '</div>' +
        '<canvas id="u5-w21-canvas" class="d1-canvas" width="740" height="295" aria-label="Erime ve donma sıcaklık-zaman grafiği"></canvas>' +
        '<div class="fen-lab-result" id="u5-w21-out" style="margin-top:8px;"></div>' +
      '</div>';

    const canvas = container.querySelector('#u5-w21-canvas');
    const ctx = canvas.getContext('2d');
    const outEl = container.querySelector('#u5-w21-out');
    const playBtn = container.querySelector('#u5-w21-play');
    const badgeEl = container.querySelector('#u5-w21-badge');

    function getDataset() {
      return DATA[substance + '_' + action];
    }

    function updateMission() {
      if (minute >= 7) {
        if (action === 'heat') completedHeat = true;
        if (action === 'cool') completedCool = true;
      }
      const done = (completedHeat ? 1 : 0) + (completedCool ? 1 : 0);
      if (!awarded && done === 2) {
        awarded = true;
        badgeEl.className = 'fen-unit-badge fen-unit-badge--ready';
        badgeEl.textContent = '✓ Tamamlandı (+35 XP)';
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: 'Erime–Donma Grafik Laboratuvarı', xp: 35 });
        }
      } else if (!awarded) {
        badgeEl.textContent = done + ' / 2 Grafik';
      }
    }

    function draw() {
      const tc = themeColors();
      const d = getDataset();
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = tc.bg;
      ctx.fillRect(0, 0, w, h);

      const curIdx = Math.min(10, Math.floor(minute));
      const curTemp = d.temps[curIdx];
      const isPlateau = curIdx >= 3 && curIdx <= 7;

      // ===== SOL: BEHER & TERMOMETRE =====
      ctx.fillStyle = tc.bgSoft;
      ctx.strokeStyle = tc.border;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(18, 18, 225, 258, 12);
      ctx.fill();
      ctx.stroke();

      // Beher içi madde durumu
      const bx = 65;
      const by = 115;
      const bw = 110;
      const bh = 95;
      const solidColor = substance === 'ice' ? '#B9E2FA' : '#F4E5B8';
      const liqColor = substance === 'ice' ? 'rgba(66,158,224,0.52)' : 'rgba(232,199,115,0.68)';

      const isSolidPhase = (action === 'heat' && curIdx < 3) || (action === 'cool' && curIdx >= 7);
      const isLiquidPhase = (action === 'heat' && curIdx >= 7) || (action === 'cool' && curIdx < 3);

      if (isLiquidPhase) {
        ctx.fillStyle = liqColor;
        ctx.fillRect(bx + 3, by + 35, bw - 6, bh - 38);
      } else if (isSolidPhase) {
        ctx.fillStyle = solidColor;
        ctx.fillRect(bx + 12, by + 40, 36, 48);
        ctx.fillRect(bx + 54, by + 44, 42, 44);
        ctx.strokeStyle = tc.ink; ctx.lineWidth = 1.2;
        ctx.strokeRect(bx + 12, by + 40, 36, 48);
        ctx.strokeRect(bx + 54, by + 44, 42, 44);
      } else {
        // Katı + Sıvı birlikte!
        ctx.fillStyle = liqColor;
        ctx.fillRect(bx + 3, by + 38, bw - 6, bh - 41);
        ctx.fillStyle = solidColor;
        ctx.fillRect(bx + 22, by + 46, 26, 26);
        ctx.fillRect(bx + 60, by + 54, 24, 24);
        ctx.strokeStyle = tc.ink; ctx.lineWidth = 1.2;
        ctx.strokeRect(bx + 22, by + 46, 26, 26);
        ctx.strokeRect(bx + 60, by + 54, 24, 24);
      }

      // Beher camı
      ctx.strokeStyle = tc.ink;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by);
      ctx.stroke();

      // Termometre çubuğu beherin içinde
      ctx.fillStyle = '#FFFDF7';
      ctx.strokeStyle = tc.ink;
      ctx.lineWidth = 1.6;
      ctx.fillRect(bx + bw - 26, by - 45, 12, 128);
      ctx.strokeRect(bx + bw - 26, by - 45, 12, 128);
      const tNorm = (curTemp - d.minY) / (d.maxY - d.minY);
      const barH = Math.max(12, Math.min(115, tNorm * 115));
      ctx.fillStyle = '#D94336';
      ctx.fillRect(bx + bw - 23, by + 80 - barH, 6, barH);

      // Altta ısıtıcı / buz banyosu ikonu
      ctx.font = '800 13px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = action === 'heat' ? tc.warm : tc.cool;
      ctx.fillText(action === 'heat' ? '🔥🔥 Sabit Isıtıcı Açık' : '❄️❄️ Soğutma Ortamı', 130, 236);

      ctx.fillStyle = tc.ink;
      ctx.font = '800 14px Nunito, sans-serif';
      ctx.fillText(d.name + ' • ' + curTemp + ' °C', 130, 44);
      ctx.font = '700 11.5px Nunito, sans-serif';
      ctx.fillStyle = isPlateau ? tc.gold : tc.muted;
      ctx.fillText(d.phases[curIdx], 130, 62);

      // ===== SAĞ: CANLI SICAKLIK – ZAMAN GRAFİĞİ =====
      const gx = 295;
      const gy = 36;
      const gw = 415;
      const gh = 205;

      ctx.fillStyle = tc.bgSoft;
      ctx.strokeStyle = tc.border;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(262, 18, 462, 258, 12);
      ctx.fill();
      ctx.stroke();

      // Eksenler
      ctx.strokeStyle = tc.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      // Yatay ızgara + Erime/Donma noktası kılavuz çizgisi
      const yOf = function (tVal) {
        return gy + gh - ((tVal - d.minY) / (d.maxY - d.minY)) * gh;
      };
      const xOf = function (mVal) {
        return gx + (mVal / 10) * (gw - 15);
      };

      const mpY = yOf(d.mp);
      ctx.strokeStyle = tc.gold;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(gx, mpY); ctx.lineTo(gx + gw, mpY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = tc.gold;
      ctx.font = '800 11px Nunito, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(d.mp + '°C', gx - 6, mpY + 4);

      // Eksen etiketleri
      ctx.fillStyle = tc.muted;
      ctx.font = '700 11px Nunito, sans-serif';
      ctx.textAlign = 'center';
      for (let m = 0; m <= 10; m += 2) {
        ctx.fillText(m + ' dk', xOf(m), gy + gh + 16);
      }
      ctx.fillText('Zaman (dakika)', gx + gw / 2, gy + gh + 32);

      // Çizgi grafiği
      ctx.strokeStyle = action === 'heat' ? tc.warm : tc.cool;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      for (let i = 0; i <= curIdx; i++) {
        const px = xOf(i);
        const py = yOf(d.temps[i]);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Yatay düzlük parlak vurgusu (3..7 dk)
      if (curIdx >= 4) {
        const endFlat = Math.min(7, curIdx);
        ctx.strokeStyle = '#E6B800';
        ctx.lineWidth = 6.5;
        ctx.beginPath();
        ctx.moveTo(xOf(3), yOf(d.mp));
        ctx.lineTo(xOf(endFlat), yOf(d.mp));
        ctx.stroke();

        // Parlak etiket kutusu
        ctx.fillStyle = 'rgba(230, 184, 0, 0.22)';
        ctx.strokeStyle = '#E6B800';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(xOf(3) + 4, mpY - 36, 178, 24, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = tc.ink;
        ctx.font = '800 11.5px Nunito, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('⭐ Hâl Değişimi — Sıcaklık Sabit!', xOf(3) + 93, mpY - 20);
      }

      // Noktalar
      for (let i = 0; i <= curIdx; i++) {
        ctx.fillStyle = (i >= 3 && i <= 7) ? '#E6B800' : (action === 'heat' ? tc.warm : tc.cool);
        ctx.beginPath();
        ctx.arc(xOf(i), yOf(d.temps[i]), 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      outEl.innerHTML =
        '📈 <strong>' + curIdx + '. Dakika:</strong> Sıcaklık = <strong>' + curTemp + ' °C</strong> • Hâl: <strong>' + esc(d.phases[curIdx]) + '</strong>. ' +
        (isPlateau
          ? 'Dikkat! Madde ' + (action === 'heat' ? 'erirken' : 'donarken') + ' ısı alışverişi hâl değişimine harcandığı için sıcaklık <strong>' + d.mp + ' °C’ta SABİT KALIR!</strong>'
          : 'Grafiği ilerleterek ' + d.mp + ' °C’taki sabit sıcaklık düzlüğünü gözlemle.');
    }

    function resetLab() {
      running = false;
      minute = 0;
      playBtn.textContent = '▶ Deneyi Başlat';
      draw();
    }

    container.querySelectorAll('[data-w21-sub]').forEach(function (b) {
      b.addEventListener('click', function () {
        substance = b.getAttribute('data-w21-sub');
        container.querySelectorAll('[data-w21-sub]').forEach(function (x) {
          x.classList.toggle('bookmark-pill--accent', x.getAttribute('data-w21-sub') === substance);
        });
        resetLab();
      });
    });

    container.querySelectorAll('[data-w21-act]').forEach(function (b) {
      b.addEventListener('click', function () {
        action = b.getAttribute('data-w21-act');
        container.querySelectorAll('[data-w21-act]').forEach(function (x) {
          x.classList.toggle('bookmark-pill--accent', x.getAttribute('data-w21-act') === action);
        });
        resetLab();
      });
    });

    playBtn.addEventListener('click', function () {
      if (minute >= 10) minute = 0;
      running = !running;
      playBtn.textContent = running ? '⏸ Duraklat' : '▶ Deneyi Başlat';
    });

    container.querySelector('#u5-w21-step').addEventListener('click', function () {
      running = false;
      playBtn.textContent = '▶ Deneyi Başlat';
      minute = Math.min(10, Math.floor(minute) + 1);
      updateMission();
      draw();
    });

    container.querySelector('#u5-w21-reset').addEventListener('click', resetLab);

    let last = performance.now();
    startRaf(function (now) {
      if (!document.body.contains(canvas)) return false;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (running) {
        minute += dt * 1.45;
        if (minute >= 10) {
          minute = 10;
          running = false;
          playBtn.textContent = '↻ Tekrar Oynat';
        }
        updateMission();
      }
      draw();
      return true;
    });
  }

  // ==========================================================================
  // HAFTA 22 — KONU GÖRSELİ: Su (100°C), Etil Alkol (78°C), Aseton (56°C) + Hâl Çizgisi
  // ==========================================================================
  function mountWeek22Visual(container) {
    if (!container) return;
    let playing = true;
    let elapsed = 0;
    let lineSub = 'su';

    const LINE_SUBS = {
      su: { name: 'Saf Su', mp: 0, bp: 100 },
      alkol: { name: 'Etil Alkol', mp: -114, bp: 78 },
      aseton: { name: 'Aseton', mp: -95, bp: 56 },
      civa: { name: 'Cıva', mp: -39, bp: 357 }
    };

    container.innerHTML =
      '<div class="d1-w2-visual">' +
        '<div class="d1-subbox">' +
          '<div class="fen-stage-head">' +
            '<h4 class="fen-stage-title">🫧 Özdeş Isıtıcılarla Kaynama Noktası Karşılaştırması (Aseton • Etil Alkol • Su)</h4>' +
            '<button type="button" class="bookmark-pill" id="u5-w22-play">⏸ Duraklat</button>' +
          '</div>' +
          '<canvas id="u5-w22-canvas" class="d1-canvas" width="740" height="245" aria-label="Su, etil alkol ve aseton kaynama karşılaştırması"></canvas>' +
          '<div class="d1-meteor-caption">Özdeş ısıtıcılarla ısıtıldığında önce <strong>Aseton (56°C)</strong>, sonra <strong>Etil Alkol (78°C)</strong>, en son <strong>Saf Su (100°C)</strong> kaynar! Kaynama süresince sıcaklıkları sabit kalır.</div>' +
        '</div>' +
        '<div class="d1-subbox">' +
          '<div class="fen-stage-head">' +
            '<h4 class="fen-stage-title">📏 Sıcaklık Çizgisinde Katı / Sıvı / Gaz Bölgeleri</h4>' +
            '<div class="u1-anim-stage-btns">' +
              Object.keys(LINE_SUBS).map(function (k) {
                return '<button type="button" class="u1-stage-jump' + (k === lineSub ? ' is-active' : '') + '" data-w22-line="' + k + '">' + LINE_SUBS[k].name + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div id="u5-w22-line-box" style="margin-top:8px;"></div>' +
        '</div>' +
      '</div>';

    const canvas = container.querySelector('#u5-w22-canvas');
    const ctx = canvas.getContext('2d');
    const playBtn = container.querySelector('#u5-w22-play');
    const lineBox = container.querySelector('#u5-w22-line-box');

    function renderLine() {
      const s = LINE_SUBS[lineSub];
      lineBox.innerHTML =
        '<div class="u5-phase-bar">' +
          '<div class="u5-phase-seg u5-phase-seg--solid"><strong>🧊 KATI</strong><span>&lt; ' + s.mp + ' °C</span></div>' +
          '<div class="u5-phase-pin"><span>EN/DN</span><strong>' + s.mp + '°C</strong></div>' +
          '<div class="u5-phase-seg u5-phase-seg--liquid"><strong>💧 SIVI</strong><span>' + s.mp + ' °C … ' + s.bp + ' °C</span></div>' +
          '<div class="u5-phase-pin"><span>KN</span><strong>' + s.bp + '°C</strong></div>' +
          '<div class="u5-phase-seg u5-phase-seg--gas"><strong>💨 GAZ</strong><span>&gt; ' + s.bp + ' °C</span></div>' +
        '</div>';
      container.querySelectorAll('[data-w22-line]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-w22-line') === lineSub);
      });
    }
    renderLine();

    container.querySelectorAll('[data-w22-line]').forEach(function (b) {
      b.addEventListener('click', function () { lineSub = b.getAttribute('data-w22-line'); renderLine(); });
    });

    playBtn.addEventListener('click', function () {
      playing = !playing;
      playBtn.textContent = playing ? '⏸ Duraklat' : '▶ Oynat';
    });

    function draw(sec) {
      const tc = themeColors();
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = tc.bg;
      ctx.fillRect(0, 0, w, h);

      const cycle = (sec % 9) / 9; // 0..1 -> 0..10 dk
      const rawTemp = 20 + cycle * 95; // 20..115

      const liquids = [
        { name: 'Aseton', bp: 56, col: '#D67C3B', x: 85 },
        { name: 'Etil Alkol', bp: 78, col: '#7A6AD4', x: 215 },
        { name: 'Saf Su', bp: 100, col: '#3B8FD4', x: 345 }
      ];

      liquids.forEach(function (lq, idx) {
        const curT = Math.min(lq.bp, Math.round(rawTemp));
        const boiling = rawTemp >= lq.bp;

        // Beher
        ctx.fillStyle = lq.col + '55';
        ctx.fillRect(lq.x - 36, 118, 72, 64);
        ctx.strokeStyle = tc.ink;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(lq.x - 36, 98); ctx.lineTo(lq.x - 36, 182); ctx.lineTo(lq.x + 36, 182); ctx.lineTo(lq.x + 36, 98);
        ctx.stroke();

        // Kaynama kabarcıkları
        if (boiling) {
          for (let b = 0; b < 6; b++) {
            const by = 175 - ((sec * 65 + b * 18 + idx * 9) % 55);
            const bx = lq.x - 22 + (b * 9);
            ctx.fillStyle = 'rgba(255,255,255,0.85)';
            ctx.beginPath();
            ctx.arc(bx, by, 3.5, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = tc.warm;
          ctx.font = '800 11px Nunito, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('🫧 KAYNIYOR!', lq.x, 86);
        }

        // Alev
        ctx.font = '16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🔥', lq.x, 204);

        ctx.fillStyle = tc.ink;
        ctx.font = '800 13px Nunito, sans-serif';
        ctx.fillText(lq.name, lq.x, 224);
        ctx.fillStyle = boiling ? tc.danger : tc.muted;
        ctx.fillText(curT + ' °C' + (boiling ? ' (Sabit)' : ''), lq.x, 240);
      });

      // Sağ mini karşılaştırma grafiği
      const gx = 445;
      const gy = 32;
      const gw = 265;
      const gh = 170;
      ctx.fillStyle = tc.bgSoft;
      ctx.strokeStyle = tc.border;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(425, 16, 300, 212, 12);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = tc.ink;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();

      liquids.forEach(function (lq) {
        ctx.strokeStyle = lq.col;
        ctx.lineWidth = 3;
        ctx.beginPath();
        const steps = 40;
        for (let s = 0; s <= Math.floor(cycle * steps); s++) {
          const frac = s / steps;
          const tVal = Math.min(lq.bp, 20 + frac * 95);
          const px = gx + frac * (gw - 12);
          const py = gy + gh - ((tVal - 15) / 95) * gh;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Kaynama çizgisi etiketi
        const pyBp = gy + gh - ((lq.bp - 15) / 95) * gh;
        ctx.fillStyle = lq.col;
        ctx.font = '800 10.5px Nunito, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(lq.bp + '°C', gx + gw - 4, pyBp - 4);
      });

      ctx.fillStyle = tc.ink;
      ctx.font = '800 12px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Sıcaklık–Zaman (Sabit Çizgiler)', gx + gw / 2, gy + gh + 18);
    }

    let last = performance.now();
    startRaf(function (now) {
      if (!document.body.contains(canvas)) return false;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (playing) elapsed += dt;
      draw(elapsed);
      return true;
    });
  }

  // ==========================================================================
  // HAFTA 22 — DENEY: Gizemli Sıvıyı Bul & Hâl Dedektifi (2 Sekmeli)
  // ==========================================================================
  function mountWeek22Lab(container, opts) {
    if (!container) return;
    const labId = 'u5_w22_mystery_state';
    let subTab = 'mystery';
    let selectedMystery = 'K';
    let heatedSet = {}; // { K: true, L: true, M: true }
    let guesses = { K: '', L: '', M: '' };
    let mysterySolved = false;
    let envTemp = 25;
    let stateTested = false;
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);

    const MYSTERY = {
      K: { label: 'K Sıvısı', bp: 78, answer: 'alkol', temps: [22, 41, 60, 78, 78, 78, 78] },
      L: { label: 'L Sıvısı', bp: 56, answer: 'aseton', temps: [22, 39, 56, 56, 56, 56, 56] },
      M: { label: 'M Sıvısı', bp: 100, answer: 'su', temps: [22, 48, 74, 100, 100, 100, 100] }
    };

    const DETECTIVE = [
      { name: 'Aseton', icon: '🧴', mp: -95, bp: 56 },
      { name: 'Etil Alkol', icon: '🧪', mp: -114, bp: 78 },
      { name: 'Saf Su', icon: '💧', mp: 0, bp: 100 },
      { name: 'Cıva', icon: '🌡️', mp: -39, bp: 357 },
      { name: 'Naftalin', icon: '⚪', mp: 79, bp: 218 },
      { name: 'Kalay', icon: '🔩', mp: 232, bp: 2602 }
    ];

    function checkAward() {
      const done = (mysterySolved ? 1 : 0) + (stateTested ? 1 : 0);
      if (!awarded && done === 2) {
        awarded = true;
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: 'Gizemli Sıvı & Hâl Dedektifi', xp: 35 });
        }
      }
      return done;
    }

    function render() {
      const done = checkAward();
      const headHtml =
        '<div class="u1-moon-mission">' +
          '<div class="u1-mission-top">' +
            '<strong>🎯 Görev: K, L, M gizemli sıvılarını kaynama noktasından bul ve 2. sekmede Hâl Dedektifini kullan (' + done + ' / 2)</strong>' +
            '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Tamamlandı (+35 XP)' : 'Dedektif Görevi') + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="u1-anim-stage-btns" style="margin-bottom:10px;">' +
          '<button type="button" class="u1-stage-jump' + (subTab === 'mystery' ? ' is-active' : '') + '" data-w22-t="mystery">1. Gizemli Sıvıyı Bul (K, L, M)</button>' +
          '<button type="button" class="u1-stage-jump' + (subTab === 'detective' ? ' is-active' : '') + '" data-w22-t="detective">2. Hâl Dedektifi (−50°C … +250°C)</button>' +
        '</div>';

      if (subTab === 'mystery') {
        const cur = MYSTERY[selectedMystery];
        const isHeated = Boolean(heatedSet[selectedMystery]);

        const tableHtml = isHeated
          ? '<div class="u5-temp-strip">' +
              cur.temps.map(function (tVal, i) {
                const isPlat = tVal === cur.bp;
                return '<div class="u5-temp-cell' + (isPlat ? ' is-plateau' : '') + '"><span>' + i + '. dk</span><strong>' + tVal + ' °C</strong></div>';
              }).join('') +
            '</div>'
          : '<div class="fen-qa-item">🔥 <strong>' + cur.label + '</strong> henüz ısıtılmadı. Sıcaklık–zaman tablosunu görmek için "Sanal Ocakta Isıt" butonuna bas!</div>';

        container.innerHTML =
          '<div class="u1-planets-lab">' +
            headHtml +
            '<div class="u1-moon-btnrow" style="margin-bottom:8px;">' +
              ['K', 'L', 'M'].map(function (k) {
                return '<button type="button" class="bookmark-pill' + (selectedMystery === k ? ' bookmark-pill--accent' : '') + '" data-w22-m="' + k + '">' + MYSTERY[k].label + (heatedSet[k] ? ' ✓' : '') + '</button>';
              }).join('') +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="u5-w22-heat">🔥 ' + cur.label + '’nı Sanal Ocakta Isıt</button>' +
            '</div>' +
            tableHtml +
            '<div class="u5-guess-grid" style="margin-top:12px;">' +
              ['K', 'L', 'M'].map(function (k) {
                return (
                  '<label class="u5-guess-box"><strong>' + MYSTERY[k].label + ' Kimliği:</strong>' +
                    '<select class="fen-input" data-w22-g="' + k + '">' +
                      '<option value="">Seçiniz...</option>' +
                      '<option value="aseton"' + (guesses[k] === 'aseton' ? ' selected' : '') + '>Aseton (KN: 56°C)</option>' +
                      '<option value="alkol"' + (guesses[k] === 'alkol' ? ' selected' : '') + '>Etil Alkol (KN: 78°C)</option>' +
                      '<option value="su"' + (guesses[k] === 'su' ? ' selected' : '') + '>Saf Su (KN: 100°C)</option>' +
                    '</select>' +
                  '</label>'
                );
              }).join('') +
            '</div>' +
            '<div class="fen-action-row"><button type="button" class="bookmark-pill bookmark-pill--accent" id="u5-w22-check">🔍 Kimlikleri Kontrol Et</button></div>' +
            '<div class="fen-lab-result" id="u5-w22-msg">' +
              (mysterySolved
                ? '🌟 <strong>Harika Dedektif!</strong> K = Etil Alkol (78°C), L = Aseton (56°C), M = Saf Su (100°C). Sabit kalan kaynama noktası saf sıvıları kesin olarak ayırt eder!'
                : '💡 İpucu: K, L ve M sıvılarını sırayla ısıt, sıcaklığın sabit kaldığı kaynama noktasını oku ve yukarıdan eşleştir!') +
            '</div>' +
          '</div>';

        container.querySelectorAll('[data-w22-m]').forEach(function (b) {
          b.addEventListener('click', function () { selectedMystery = b.getAttribute('data-w22-m'); render(); });
        });
        container.querySelector('#u5-w22-heat').addEventListener('click', function () {
          heatedSet[selectedMystery] = true;
          render();
        });
        container.querySelectorAll('[data-w22-g]').forEach(function (sel) {
          sel.addEventListener('change', function () {
            guesses[sel.getAttribute('data-w22-g')] = sel.value;
          });
        });
        container.querySelector('#u5-w22-check').addEventListener('click', function () {
          const ok = guesses.K === 'alkol' && guesses.L === 'aseton' && guesses.M === 'su';
          const msgEl = container.querySelector('#u5-w22-msg');
          if (ok) {
            mysterySolved = true;
            render();
          } else {
            msgEl.innerHTML = '🌱 Henüz tüm eşleştirmeler doğru değil! Her sıvıyı ısıtıp tablodaki sabit sıcaklık değerine (56°C Aseton, 78°C Etil Alkol, 100°C Su) tekrar bak.';
          }
        });
      } else {
        container.innerHTML =
          '<div class="u1-planets-lab">' +
            headHtml +
            '<div class="u5-slider-panel">' +
              '<div class="u5-slider-row">' +
                '<label for="u5-w22-env"><strong>🌡️ Ortam Sıcaklığı (−50°C ile 250°C):</strong></label>' +
                '<strong class="u5-big-val" id="u5-w22-env-val">' + envTemp + ' °C</strong>' +
              '</div>' +
              '<input type="range" id="u5-w22-env" class="audio-slider" min="-50" max="250" value="' + envTemp + '">' +
              '<div class="u1-moon-btnrow" style="margin-top:8px;">' +
                '<button type="button" class="bookmark-pill" data-w22-p="-45">🥶 −45°C (Kutup)</button>' +
                '<button type="button" class="bookmark-pill" data-w22-p="25">🏠 25°C (Oda)</button>' +
                '<button type="button" class="bookmark-pill" data-w22-p="85">🔥 85°C</button>' +
                '<button type="button" class="bookmark-pill" data-w22-p="240">🌋 240°C</button>' +
              '</div>' +
            '</div>' +
            '<div class="u5-det-grid" id="u5-w22-det-grid"></div>' +
          '</div>';

        const envSlider = container.querySelector('#u5-w22-env');
        const envValEl = container.querySelector('#u5-w22-env-val');
        const detGridEl = container.querySelector('#u5-w22-det-grid');

        function updateDetective() {
          const doneNow = checkAward();
          const mStrong = container.querySelector('.u1-mission-top strong');
          const mBadge = container.querySelector('.u1-mission-top .fen-unit-badge');
          if (mStrong) mStrong.textContent = '🎯 Görev: K, L, M gizemli sıvılarını kaynama noktasından bul ve 2. sekmede Hâl Dedektifini kullan (' + doneNow + ' / 2)';
          if (mBadge) {
            mBadge.className = 'fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '');
            mBadge.textContent = awarded ? '✓ Tamamlandı (+35 XP)' : 'Dedektif Görevi';
          }
          envValEl.textContent = envTemp + ' °C';
          if (Number(envSlider.value) !== envTemp) envSlider.value = String(envTemp);
          detGridEl.innerHTML = DETECTIVE.map(function (s) {
            let stateLabel = '💧 SIVI';
            let cls = 'is-liquid';
            if (envTemp < s.mp) { stateLabel = '🧊 KATI'; cls = 'is-solid'; }
            else if (envTemp === s.mp) { stateLabel = '⚖️ ERİME / DONMA'; cls = 'is-change'; }
            else if (envTemp === s.bp) { stateLabel = '🫧 KAYNIYOR'; cls = 'is-change'; }
            else if (envTemp > s.bp) { stateLabel = '💨 GAZ'; cls = 'is-gas'; }

            return (
              '<div class="u5-det-card ' + cls + '">' +
                '<div class="u5-det-top"><span>' + s.icon + ' <strong>' + s.name + '</strong></span><span class="u5-det-badge">' + stateLabel + '</span></div>' +
                '<small>EN: ' + s.mp + '°C • KN: ' + s.bp + '°C</small>' +
              '</div>'
            );
          }).join('');
        }

        envSlider.addEventListener('input', function () {
          envTemp = Number(envSlider.value);
          stateTested = true;
          updateDetective();
        });
        container.querySelectorAll('[data-w22-p]').forEach(function (b) {
          b.addEventListener('click', function () {
            envTemp = Number(b.getAttribute('data-w22-p'));
            stateTested = true;
            updateDetective();
          });
        });
        updateDetective();
      }

      container.querySelectorAll('[data-w22-t]').forEach(function (b) {
        b.addEventListener('click', function () { subTab = b.getAttribute('data-w22-t'); render(); });
      });
    }

    render();
  }

  // ==========================================================================
  // HAFTA 23 — KONU GÖRSELİ: Terazi + Taşırma/Dereceli Silindir + Etil Alkol Grafiği
  // ==========================================================================
  function mountWeek23Visual(container) {
    if (!container) return;
    let stoneIn = false;
    let selectedVol = 200;

    const ETHANOL = [
      { v: 100, m: 80 },
      { v: 200, m: 160 },
      { v: 300, m: 240 },
      { v: 400, m: 320 }
    ];

    function render() {
      const tc = themeColors();
      const sel = ETHANOL.find(function (x) { return x.v === selectedVol; }) || ETHANOL[1];
      const waterY = stoneIn ? 64 : 104; // 60 mL -> 90 mL (30 cm³ taş)

      const measureSvg =
        '<svg viewBox="0 0 340 190" style="width:100%;border-radius:10px;background:' + tc.bg + ';border:1.5px solid ' + tc.border + ';">' +
          // Sol: Eşit Kollu Terazi (kütle = 90 g)
          '<polygon points="78,162 110,162 94,132" fill="' + tc.muted + '"/>' +
          '<line x1="40" y1="126" x2="148" y2="126" stroke="' + tc.ink + '" stroke-width="3.5"/>' +
          '<rect x="34" y="106" width="34" height="18" rx="4" fill="#8C7E6A"/>' +
          '<text x="51" y="119" text-anchor="middle" fill="#FFFDF7" font-size="10" font-weight="800">Taş</text>' +
          '<rect x="122" y="102" width="32" height="22" rx="4" fill="#C59B27"/>' +
          '<text x="138" y="117" text-anchor="middle" fill="#2A2218" font-size="10" font-weight="800">90 g</text>' +
          '<text x="94" y="180" text-anchor="middle" fill="' + tc.ink + '" font-size="11.5" font-weight="800">⚖️ Kütle: m = 90 g</text>' +
          // Sağ: Dereceli Silindir (1 mL = 1 cm³)
          '<rect x="218" y="' + waterY + '" width="64" height="' + (158 - waterY) + '" fill="rgba(59,143,212,0.45)"/>' +
          (stoneIn ? '<ellipse cx="250" cy="144" rx="18" ry="11" fill="#7D7264" stroke="' + tc.ink + '" stroke-width="1.5"/>' : '<ellipse cx="250" cy="30" rx="16" ry="10" fill="#7D7264" stroke="' + tc.ink + '" stroke-width="1.5"/>') +
          '<path d="M218,38 L218,158 L282,158 L282,38" fill="none" stroke="' + tc.ink + '" stroke-width="2.4"/>' +
          '<text x="290" y="108" fill="' + tc.muted + '" font-size="10" font-weight="700">60 mL</text>' +
          '<text x="290" y="68" fill="' + tc.warm + '" font-size="10" font-weight="800">90 mL</text>' +
          '<text x="250" y="180" text-anchor="middle" fill="' + tc.ink + '" font-size="11.5" font-weight="800">' + (stoneIn ? 'V = 90 − 60 = 30 cm³' : 'İlk Su: 60 mL (1 mL=1 cm³)') + '</text>' +
        '</svg>';

      const graphSvg =
        '<svg viewBox="0 0 340 190" style="width:100%;border-radius:10px;background:' + tc.bg + ';border:1.5px solid ' + tc.border + ';">' +
          '<line x1="50" y1="22" x2="50" y2="152" stroke="' + tc.ink + '" stroke-width="2"/>' +
          '<line x1="50" y1="152" x2="315" y2="152" stroke="' + tc.ink + '" stroke-width="2"/>' +
          '<line x1="50" y1="152" x2="290" y2="34" stroke="' + tc.accent + '" stroke-width="3.2"/>' +
          ETHANOL.map(function (pt) {
            const px = 50 + (pt.v / 400) * 240;
            const py = 152 - (pt.m / 320) * 118;
            const active = pt.v === selectedVol;
            return (
              '<circle cx="' + px + '" cy="' + py + '" r="' + (active ? 7 : 4.5) + '" fill="' + (active ? tc.warm : tc.accent) + '"/>' +
              '<text x="' + px + '" y="168" text-anchor="middle" fill="' + tc.muted + '" font-size="10" font-weight="700">' + pt.v + '</text>' +
              '<text x="44" y="' + (py + 3) + '" text-anchor="end" fill="' + tc.muted + '" font-size="10" font-weight="700">' + pt.m + 'g</text>'
            );
          }).join('') +
          '<text x="185" y="184" text-anchor="middle" fill="' + tc.ink + '" font-size="11" font-weight="800">Hacim V (cm³) • d = ' + sel.m + ' / ' + sel.v + ' = 0,8 g/cm³ (SABİT!)</text>' +
        '</svg>';

      container.innerHTML =
        '<div class="d1-w2-visual">' +
          '<div class="u5-two-col">' +
            '<div class="d1-subbox">' +
              '<div class="fen-stage-head">' +
                '<h4 class="fen-stage-title">⚖️ Kütle &amp; Düzensiz Katı Hacmi</h4>' +
                '<button type="button" class="bookmark-pill bookmark-pill--accent" id="u5-w23-drop">' + (stoneIn ? '⬆️ Taşı Çıkar' : '🪨 Taşı Suya Bırak') + '</button>' +
              '</div>' +
              measureSvg +
              '<p style="margin:6px 0 0;font-size:0.82rem;">Taş bırakılınca su 60 mL’den 90 mL’ye çıkar → V = 30 cm³. Yoğunluk: <strong>d = 90 / 30 = 3 g/cm³</strong>.</p>' +
            '</div>' +
            '<div class="d1-subbox">' +
              '<div class="fen-stage-head">' +
                '<h4 class="fen-stage-title">📈 Etil Alkolde Sabit Oran (d = 0,8 g/cm³)</h4>' +
              '</div>' +
              '<div class="u1-moon-btnrow" style="margin:4px 0 6px;">' +
                ETHANOL.map(function (pt) {
                  return '<button type="button" class="u1-stage-jump' + (pt.v === selectedVol ? ' is-active' : '') + '" data-w23-v="' + pt.v + '">' + pt.v + ' cm³</button>';
                }).join('') +
              '</div>' +
              graphSvg +
              '<p style="margin:6px 0 0;font-size:0.82rem;"><strong>' + sel.v + ' cm³</strong> etil alkolün kütlesi <strong>' + sel.m + ' g</strong> → d = ' + sel.m + ' / ' + sel.v + ' = <strong>0,8 g/cm³</strong> (Madde miktarı artsa da yoğunluk değişmez!)</p>' +
            '</div>' +
          '</div>' +
        '</div>';

      container.querySelector('#u5-w23-drop').addEventListener('click', function () {
        stoneIn = !stoneIn;
        render();
      });
      container.querySelectorAll('[data-w23-v]').forEach(function (b) {
        b.addEventListener('click', function () {
          selectedVol = Number(b.getAttribute('data-w23-v'));
          render();
        });
      });
    }

    render();
  }

  // ==========================================================================
  // HAFTA 23 — DENEY: Kütle–Hacim–Yoğunluk Ölçüm Tezgahı (6 Madde)
  // ==========================================================================
  function mountWeek23Lab(container, opts) {
    if (!container) return;
    const labId = 'u5_w23_density_bench';
    const ITEMS = [
      { id: 'tas', name: 'Taş', icon: '🪨', isLiquid: false, mass: 120, vInit: 50, vFinal: 90, vol: 40, d: 3.0 },
      { id: 'demir', name: 'Demir Cıvata', icon: '🔩', isLiquid: false, mass: 156, vInit: 60, vFinal: 80, vol: 20, d: 7.8 },
      { id: 'cam', name: 'Cam Bilye', icon: '🔮', isLiquid: false, mass: 50, vInit: 40, vFinal: 60, vol: 20, d: 2.5 },
      { id: 'su_bardak', name: '1 Bardak Su', icon: '🥛', isLiquid: true, tare: 40, gross: 240, mass: 200, vol: 200, d: 1.0 },
      { id: 'su_surahi', name: '1 Sürahi Su', icon: '🫗', isLiquid: true, tare: 120, gross: 1120, mass: 1000, vol: 1000, d: 1.0 },
      { id: 'alkol', name: 'Etil Alkol', icon: '🧪', isLiquid: true, tare: 50, gross: 210, mass: 160, vol: 200, d: 0.8 }
    ];

    let curId = 'tas';
    let weighed = false;
    let volMeasured = false;
    let inputVal = '';
    let feedback = '';
    let verifiedMap = {};
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);

    function render() {
      const item = ITEMS.find(function (x) { return x.id === curId; }) || ITEMS[0];
      const vCount = Object.keys(verifiedMap).length;
      const waterDiscovery = Boolean(verifiedMap.su_bardak && verifiedMap.su_surahi);

      if (!awarded && vCount >= 3) {
        awarded = true;
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: 'Kütle–Hacim–Yoğunluk Ölçüm Tezgahı', xp: 35 });
        }
      }

      const massText = !weighed
        ? 'Henüz tartılmadı — "Teraziye Koy" butonuna bas.'
        : (item.isLiquid
          ? 'Boş kap (dara): ' + item.tare + ' g • Dolu kap: ' + item.gross + ' g → Sıvı Kütlesi: m = ' + item.gross + ' − ' + item.tare + ' = <strong>' + item.mass + ' g</strong>'
          : 'Dijital terazi ölçümü: m = <strong>' + item.mass + ' g</strong>');

      const volText = !volMeasured
        ? 'Henüz ölçülmedi — "Hacmi Ölç" butonuna bas.'
        : (item.isLiquid
          ? 'Dereceli silindir ölçümü: V = <strong>' + item.vol + ' mL = ' + item.vol + ' cm³</strong>'
          : 'İlk su: ' + item.vInit + ' cm³ → Son su: ' + item.vFinal + ' cm³ → Cismin Hacmi: V = ' + item.vFinal + ' − ' + item.vInit + ' = <strong>' + item.vol + ' cm³</strong>');

      const logRows = Object.keys(verifiedMap).map(function (id) {
        const it = ITEMS.find(function (x) { return x.id === id; });
        return '<div class="u34-ct-row"><strong>' + it.icon + ' ' + it.name + '</strong><span>m = ' + it.mass + ' g, V = ' + it.vol + ' cm³</span><span><strong>d = ' + it.d.toFixed(1).replace('.', ',') + ' g/cm³</strong></span></div>';
      }).join('');

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission">' +
            '<div class="u1-mission-top">' +
              '<strong>🎯 Görev: En az 3 maddenin kütle ve hacmini ölçüp d = m / V yoğunluğunu hesapla (' + Math.min(3, vCount) + ' / 3)</strong>' +
              '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Tamamlandı (+35 XP)' : 'Ölçüm Tezgahı') + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="u1-moon-btnrow" style="margin-bottom:10px;">' +
            ITEMS.map(function (it) {
              return '<button type="button" class="bookmark-pill' + (it.id === curId ? ' bookmark-pill--accent' : '') + '" data-w23-it="' + it.id + '">' + it.icon + ' ' + it.name + (verifiedMap[it.id] ? ' ✓' : '') + '</button>';
            }).join('') +
          '</div>' +
          '<div class="u5-two-col">' +
            '<div class="d1-subbox">' +
              '<h4 class="fen-stage-title">1️⃣ Dijital Terazi (Kütle)</h4>' +
              '<div class="u5-scale-screen">' + (weighed ? item.mass + ' g' : '0.0 g') + '</div>' +
              '<p style="font-size:0.82rem;margin:6px 0;">' + massText + '</p>' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="u5-w23-weigh">⚖️ ' + item.icon + ' Teraziye Koy</button>' +
            '</div>' +
            '<div class="d1-subbox">' +
              '<h4 class="fen-stage-title">2️⃣ Dereceli Silindir (Hacim)</h4>' +
              '<div class="u5-scale-screen u5-scale-screen--vol">' + (volMeasured ? item.vol + ' cm³' : '— cm³') + '</div>' +
              '<p style="font-size:0.82rem;margin:6px 0;">' + volText + '</p>' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="u5-w23-vol">🧪 ' + (item.isLiquid ? 'Dereceli Silindire Dök' : 'Suya Bırak &amp; Ölç') + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="d1-subbox" style="margin-top:10px;">' +
            '<h4 class="fen-stage-title">3️⃣ Yoğunluk Hesapla (d = m / V)</h4>' +
            '<div class="fen-fill-row" style="margin-top:8px;">' +
              '<input type="text" id="u5-w23-ans" class="fen-fill-input" value="' + esc(inputVal) + '" placeholder="Örn: 3 veya 0,8 (g/cm³)"' + (weighed && volMeasured ? '' : ' disabled') + '>' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="u5-w23-check"' + (weighed && volMeasured ? '' : ' disabled') + '>✓ Kontrol Et</button>' +
            '</div>' +
            (feedback ? '<div class="fen-lab-result" style="margin-top:8px;">' + feedback + '</div>' : '') +
          '</div>' +
          (waterDiscovery
            ? '<div class="d1-bridge-box" style="margin-top:10px;"><h4>💡 Muhteşem Keşif: 1 Bardak Su = 1 Sürahi Su!</h4><p>1 bardak su (200 g / 200 cm³ = <strong>1,0 g/cm³</strong>) ile 1 sürahi su (1000 g / 1000 cm³ = <strong>1,0 g/cm³</strong>) aynı yoğunluğa sahip! Çünkü yoğunluk madde miktarına bağlı değildir.</p></div>'
            : '') +
          (logRows
            ? '<div class="u34-compare-table" style="margin-top:10px;"><div class="u34-ct-row u34-ct-head"><span>Ölçülen Madde</span><span>Kütle &amp; Hacim</span><span>Yoğunluk (d = m/V)</span></div>' + logRows + '</div>'
            : '') +
        '</div>';

      container.querySelectorAll('[data-w23-it]').forEach(function (b) {
        b.addEventListener('click', function () {
          curId = b.getAttribute('data-w23-it');
          weighed = false;
          volMeasured = false;
          inputVal = '';
          feedback = '';
          render();
        });
      });

      container.querySelector('#u5-w23-weigh').addEventListener('click', function () {
        weighed = true;
        render();
      });

      container.querySelector('#u5-w23-vol').addEventListener('click', function () {
        volMeasured = true;
        render();
      });

      const ansInput = container.querySelector('#u5-w23-ans');
      const checkBtn = container.querySelector('#u5-w23-check');
      if (ansInput && checkBtn) {
        const doCheck = function () {
          inputVal = ansInput.value.trim();
          const parsed = Number(inputVal.replace(',', '.'));
          if (isNaN(parsed)) {
            feedback = '🌱 Lütfen sayısal bir değer yaz (örneğin 1, 2,5 veya 0,8).';
          } else if (Math.abs(parsed - item.d) <= 0.05) {
            verifiedMap[item.id] = true;
            feedback = '🌟 <strong>Doğru Hesaplama!</strong> ' + item.name + ' için d = ' + item.mass + ' / ' + item.vol + ' = <strong>' + item.d.toFixed(1).replace('.', ',') + ' g/cm³</strong>. Gözlem tablosuna kaydedildi!';
          } else {
            feedback = '🌱 Küçük bir işlem hatası oldu: d = Kütle (m) / Hacim (V) = ' + item.mass + ' / ' + item.vol + ' işlemini tekrar dene!';
          }
          render();
        };
        checkBtn.addEventListener('click', doCheck);
        ansInput.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') { e.preventDefault(); doCheck(); }
        });
      }
    }

    render();
  }

  // ==========================================================================
  // HAFTA 24 — KONU GÖRSELİ: Sıvı Katmanları + 3 Konum (Yüzer / Askıda / Batar)
  // ==========================================================================
  function mountWeek24Visual(container) {
    if (!container) return;
    let posMode = 'float'; // 'float' | 'suspend' | 'sink'
    let animY = 55;
    let targetY = 55;

    container.innerHTML =
      '<div class="d1-w2-visual">' +
        '<div class="u5-two-col">' +
          '<div class="d1-subbox">' +
            '<h4 class="fen-stage-title">🗼 Sıvı Yoğunluk Sırası (Büyük Altta, Küçük Üstte)</h4>' +
            '<div class="u5-tower-preview">' +
              '<div class="u5-tlayer" style="background:rgba(155,130,224,0.35);"><strong>🧪 Etil Alkol</strong><span>0,8 g/cm³ (En Hafif — Üstte)</span></div>' +
              '<div class="u5-tlayer" style="background:rgba(224,185,68,0.45);"><strong>🫒 Zeytinyağı</strong><span>0,9 g/cm³</span></div>' +
              '<div class="u5-tlayer" style="background:rgba(59,143,212,0.42);"><strong>💧 Saf Su</strong><span>1,0 g/cm³</span></div>' +
              '<div class="u5-tlayer" style="background:rgba(140,152,165,0.58);"><strong>🪙 Cıva</strong><span>13,6 g/cm³ (En Yoğun — Dipte!)</span></div>' +
            '</div>' +
            '<p style="margin:6px 0 0;font-size:0.8rem;">Not: Birbiri içinde çözünmeyen sıvılar (Cıva, Su, Zeytinyağı gibi) yoğunluğu büyük olan altta kalacak şekilde katmanlaşır.</p>' +
          '</div>' +
          '<div class="d1-subbox">' +
            '<h4 class="fen-stage-title">🌊 Cismin Sıvı İçindeki 3 Konumu</h4>' +
            '<div class="u1-moon-btnrow" style="margin:6px 0;">' +
              '<button type="button" class="u1-stage-jump is-active" data-w24-p="float">⬆️ Yüzer (d_c &lt; d_s)</button>' +
              '<button type="button" class="u1-stage-jump" data-w24-p="suspend">⚖️ Askıda (d_c = d_s)</button>' +
              '<button type="button" class="u1-stage-jump" data-w24-p="sink">⬇️ Batar (d_c &gt; d_s)</button>' +
            '</div>' +
            '<canvas id="u5-w24-vcanvas" class="d1-canvas" width="340" height="175" aria-label="Yüzme, askıda kalma ve batma animasyonu"></canvas>' +
            '<p id="u5-w24-vdesc" style="margin:6px 0 0;font-size:0.82rem;"></p>' +
          '</div>' +
        '</div>' +
      '</div>';

    const canvas = container.querySelector('#u5-w24-vcanvas');
    const ctx = canvas.getContext('2d');
    const descEl = container.querySelector('#u5-w24-vdesc');

    function updatePos() {
      if (posMode === 'float') {
        targetY = 54;
        descEl.innerHTML = '<strong>Yüzer:</strong> Cismin yoğunluğu sıvıdan KÜÇÜKSE (d_cisim &lt; d_sıvı) cisim yüzeyde yüzer (ör. tahta suda).';
      } else if (posMode === 'suspend') {
        targetY = 104;
        descEl.innerHTML = '<strong>Askıda Kalır:</strong> Cismin yoğunluğu sıvıya EŞİTSE (d_cisim = d_sıvı) sıvı içinde askıda kalır (ör. stearik asit 0,9 zeytinyağında 0,9).';
      } else {
        targetY = 144;
        descEl.innerHTML = '<strong>Batar:</strong> Cismin yoğunluğu sıvıdan BÜYÜKSE (d_cisim &gt; d_sıvı) cisim kabın tabanına batar (ör. demir suda).';
      }
      container.querySelectorAll('[data-w24-p]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-w24-p') === posMode);
      });
    }
    updatePos();

    container.querySelectorAll('[data-w24-p]').forEach(function (b) {
      b.addEventListener('click', function () { posMode = b.getAttribute('data-w24-p'); updatePos(); });
    });

    let sec = 0;
    let last = performance.now();
    startRaf(function (now) {
      if (!document.body.contains(canvas)) return false;
      sec += Math.min(0.1, (now - last) / 1000);
      last = now;
      animY += (targetY - animY) * 0.12;
      const bob = posMode === 'sink' ? 0 : Math.sin(sec * 3) * 3;

      const tc = themeColors();
      ctx.fillStyle = tc.bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Sıvı kabı
      ctx.fillStyle = 'rgba(59,143,212,0.38)';
      ctx.fillRect(75, 56, 190, 106);
      ctx.strokeStyle = tc.ink;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(75, 25); ctx.lineTo(75, 162); ctx.lineTo(265, 162); ctx.lineTo(265, 25);
      ctx.stroke();

      // Cisim
      const cCol = posMode === 'float' ? '#C48A47' : (posMode === 'suspend' ? '#7E9B56' : '#6A7582');
      ctx.fillStyle = cCol;
      ctx.strokeStyle = tc.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(170, animY + bob, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FFFDF7';
      ctx.font = '800 10px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(posMode === 'float' ? '0,7' : (posMode === 'suspend' ? '1,0' : '2,5'), 170, animY + bob + 4);

      ctx.fillStyle = tc.ink;
      ctx.font = '700 11px Nunito, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Sıvı: 1,0 g/cm³', 270, 112);

      return true;
    });
  }

  // ==========================================================================
  // HAFTA 24 — DENEY: Yoğunluk Kulesi & Cisimleri Sıvıya Atalım Laboratuvarı
  // ==========================================================================
  function mountWeek24Lab(container, opts) {
    if (!container) return;
    const labId = 'u5_w24_tower_drop';

    const LIQUIDS = [
      { id: 'civa', name: 'Cıva', d: 13.6, color: 'rgba(135,148,162,0.72)', icon: '🪙' },
      { id: 'su', name: 'Su', d: 1.0, color: 'rgba(59,143,212,0.52)', icon: '💧' },
      { id: 'yag', name: 'Zeytinyağı', d: 0.9, color: 'rgba(222,182,58,0.58)', icon: '🫒' },
      { id: 'alkol', name: 'Etil Alkol', d: 0.8, color: 'rgba(164,132,226,0.48)', icon: '🧪' }
    ];

    const OBJECTS = [
      { id: 'gumus', name: 'Gümüş Yüzük', d: 10.5, icon: '💍', color: '#D2DAE2' },
      { id: 'demir', name: 'Demir İğne', d: 7.8, icon: '📌', color: '#5D6B7A' },
      { id: 'cam', name: 'Cam Bilye', d: 2.5, icon: '🔮', color: '#56B8D8' },
      { id: 'stearik', name: 'Stearik Asit', d: 0.9, icon: '🕯️', color: '#EFE0A8' },
      { id: 'tahta', name: 'Tahta Kaşık', d: 0.7, icon: '🥄', color: '#B87B43' }
    ];

    let activeLiquids = ['civa', 'su', 'yag']; // varsayılan 3 katmanlı kule
    let activeObj = null;
    let objY = 24;
    let targetObjY = 24;
    let resultText = 'Yukarıdan kaba istediğin sıvıları ekle ve aşağıdan bir cisim seçip sıvıya bırak!';
    let dropsDone = {};
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);

    function getSortedLayers() {
      return activeLiquids
        .map(function (id) { return LIQUIDS.find(function (l) { return l.id === id; }); })
        .filter(Boolean)
        .sort(function (a, b) { return a.d - b.d; }); // üstten alta: küçük d -> büyük d
    }

    function fmtD(val) {
      return Number(val).toFixed(1).replace('.', ',');
    }

    function computeDropTarget(obj) {
      const layers = getSortedLayers();
      if (!layers.length) {
        return { y: 240, state: 'empty', msg: 'Kap boş! Önce en az bir sıvı ekle.' };
      }
      const topY = 58;
      const botY = 258;
      const layerH = (botY - topY) / layers.length;

      for (let i = 0; i < layers.length; i++) {
        const lq = layers[i];
        const lTop = topY + i * layerH;
        const lMid = lTop + layerH / 2;
        if (Math.abs(obj.d - lq.d) < 0.01) {
          return {
            y: lMid,
            state: 'suspend',
            liquidId: lq.id,
            msg: '⚖️ <strong>' + obj.name + ' (' + fmtD(obj.d) + ' g/cm³)</strong>, <strong>' + lq.name + ' (' + fmtD(lq.d) + ' g/cm³)</strong> ile eşit yoğunlukta (d_cisim = d_sıvı) olduğu için <strong>ASKIDA KALDI!</strong>'
          };
        }
        if (obj.d < lq.d) {
          // Arşimet batma oranı: en üst sıvıda d_c/d_s oranına göre yüzeyde yüzer; ara sınırda üst ve alt sıvı arasında dengelenir
          let floatY;
          if (i === 0) {
            const subFrac = Math.max(0.08, Math.min(0.95, obj.d / lq.d));
            floatY = lTop - 8 + subFrac * 16;
          } else {
            const prevLq = layers[i - 1];
            const frac = Math.max(0.1, Math.min(0.9, (obj.d - prevLq.d) / Math.max(0.01, lq.d - prevLq.d)));
            floatY = lTop - 10 + frac * 16;
          }
          return {
            y: floatY,
            state: 'float',
            liquidId: lq.id,
            msg: '⬆️ <strong>' + obj.name + ' (' + fmtD(obj.d) + ' g/cm³)</strong>, <strong>' + lq.name + ' (' + fmtD(lq.d) + ' g/cm³)</strong> sıvısından daha küçük yoğunluklu (d_cisim &lt; d_sıvı) olduğu için <strong>' + lq.name + ' ÜZERİNDE YÜZDÜ!</strong>'
          };
        }
      }
      const bottomLq = layers[layers.length - 1];
      return {
        y: botY - 18,
        state: 'sink',
        liquidId: bottomLq.id,
        msg: '⬇️ <strong>' + obj.name + ' (' + fmtD(obj.d) + ' g/cm³)</strong>, kaptaki en yoğun sıvı olan <strong>' + bottomLq.name + ' (' + fmtD(bottomLq.d) + ' g/cm³)</strong> sıvısından bile yoğun (d_cisim &gt; d_sıvı) olduğu için <strong>TABANA BATTI!</strong>'
      };
    }

    function renderControls() {
      const dCount = Object.keys(dropsDone).length;
      if (!awarded && dCount >= 4) {
        awarded = true;
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: 'Yoğunluk Kulesi & Cisim Bırakma Laboratuvarı', xp: 35 });
        }
      }

      const controlsEl = container.querySelector('#u5-w24-controls');
      const resEl = container.querySelector('#u5-w24-res');
      const badgeEl = container.querySelector('#u5-w24-badge');
      const missionEl = container.querySelector('#u5-w24-mission');

      if (missionEl) {
        missionEl.textContent = '🎯 Görev: En az 4 farklı sıvı–cisim denemesi yap (' + Math.min(4, dCount) + ' / 4)';
      }
      if (badgeEl) {
        badgeEl.className = 'fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '');
        badgeEl.textContent = awarded ? '✓ Tamamlandı (+35 XP)' : 'Yoğunluk Kulesi';
      }
      if (resEl) {
        resEl.innerHTML = resultText;
      }

      controlsEl.innerHTML =
        '<div class="d1-control-grid">' +
          '<div><strong style="font-size:0.8rem;">1️⃣ Kaba Sıvı Ekle / Çıkar (Otomatik Katmanlaşır):</strong><div class="u1-moon-btnrow" style="margin-top:4px;">' +
            LIQUIDS.map(function (l) {
              const on = activeLiquids.indexOf(l.id) >= 0;
              return '<button type="button" class="bookmark-pill' + (on ? ' bookmark-pill--accent' : '') + '" data-w24-liq="' + l.id + '">' + l.icon + ' ' + l.name + ' (' + String(l.d).replace('.', ',') + ')</button>';
            }).join('') +
          '</div></div>' +
          '<div><strong style="font-size:0.8rem;">2️⃣ Kaba Cisim Bırak (Canlı Fizik):</strong><div class="u1-moon-btnrow" style="margin-top:4px;">' +
            OBJECTS.map(function (o) {
              return '<button type="button" class="bookmark-pill' + (activeObj && activeObj.id === o.id ? ' bookmark-pill--accent' : '') + '" data-w24-obj="' + o.id + '">' + o.icon + ' ' + o.name + ' (' + String(o.d).replace('.', ',') + ')</button>';
            }).join('') +
          '</div></div>' +
        '</div>';

      controlsEl.querySelectorAll('[data-w24-liq]').forEach(function (b) {
        b.addEventListener('click', function () {
          const id = b.getAttribute('data-w24-liq');
          const idx = activeLiquids.indexOf(id);
          if (idx >= 0) {
            if (activeLiquids.length > 1) activeLiquids.splice(idx, 1);
          } else {
            activeLiquids.push(id);
          }
          if (activeObj) {
            const calc = computeDropTarget(activeObj);
            targetObjY = calc.y;
            resultText = calc.msg;
            const cEl = container.querySelector('#u5-w24-canvas');
            if (cEl) {
              cEl.dataset.objState = calc.state || '';
              cEl.dataset.objD = String(activeObj.d);
              cEl.dataset.targetY = calc.y.toFixed(1);
            }
          }
          renderControls();
        });
      });

      controlsEl.querySelectorAll('[data-w24-obj]').forEach(function (b) {
        b.addEventListener('click', function () {
          const id = b.getAttribute('data-w24-obj');
          activeObj = OBJECTS.find(function (o) { return o.id === id; });
          objY = 20;
          const calc = computeDropTarget(activeObj);
          targetObjY = calc.y;
          resultText = calc.msg;
          const cEl = container.querySelector('#u5-w24-canvas');
          if (cEl) {
            cEl.dataset.objState = calc.state || '';
            cEl.dataset.objD = String(activeObj.d);
            cEl.dataset.targetY = calc.y.toFixed(1);
          }
          dropsDone[activeLiquids.slice().sort().join('+') + '_' + id] = true;
          renderControls();
        });
      });
    }

    container.innerHTML =
      '<div class="u1-planets-lab">' +
        '<div class="u1-moon-mission">' +
          '<div class="u1-mission-top">' +
            '<strong id="u5-w24-mission">🎯 Görev: En az 4 farklı sıvı–cisim denemesi yap</strong>' +
            '<span class="fen-unit-badge" id="u5-w24-badge">Yoğunluk Kulesi</span>' +
          '</div>' +
        '</div>' +
        '<div id="u5-w24-controls" style="margin-bottom:8px;"></div>' +
        '<canvas id="u5-w24-canvas" class="d1-canvas" width="740" height="285" aria-label="Yoğunluk kulesi ve cisim bırakma animasyonu"></canvas>' +
        '<div class="fen-lab-result" id="u5-w24-res" style="margin-top:8px;"></div>' +
      '</div>';

    renderControls();

    const canvas = container.querySelector('#u5-w24-canvas');
    const ctx = canvas.getContext('2d');
    let sec = 0;
    let last = performance.now();

    startRaf(function (now) {
      if (!document.body.contains(canvas)) return false;
      sec += Math.min(0.1, (now - last) / 1000);
      last = now;
      objY += (targetObjY - objY) * 0.1;

      const tc = themeColors();
      ctx.fillStyle = tc.bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const layers = getSortedLayers();
      const cx = 240;
      const gw = 190;
      const topY = 58;
      const botY = 258;
      const layerH = layers.length ? (botY - topY) / layers.length : 0;

      // Sıvı katmanları
      layers.forEach(function (lq, idx) {
        const ly = topY + idx * layerH;
        ctx.fillStyle = lq.color;
        ctx.fillRect(cx - gw / 2 + 2, ly, gw - 4, layerH);

        // Sağ etiket çizgisi
        ctx.strokeStyle = tc.muted;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx + gw / 2 + 6, ly + layerH / 2);
        ctx.lineTo(cx + gw / 2 + 34, ly + layerH / 2);
        ctx.stroke();

        ctx.fillStyle = tc.ink;
        ctx.font = '800 12.5px Nunito, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(lq.icon + ' ' + lq.name + ' (' + String(lq.d).replace('.', ',') + ' g/cm³)', cx + gw / 2 + 40, ly + layerH / 2 + 4);
      });

      // Cam silindir çizgisi
      ctx.strokeStyle = tc.ink;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(cx - gw / 2, 32);
      ctx.lineTo(cx - gw / 2, botY);
      ctx.lineTo(cx + gw / 2, botY);
      ctx.lineTo(cx + gw / 2, 32);
      ctx.stroke();

      // Bırakılan cisim (tabanda sabit durur, yüzen/askıda iken hafif salınır)
      if (activeObj) {
        const bob = targetObjY < botY - 22 ? Math.sin(sec * 3.5) * 2.5 : 0;
        ctx.fillStyle = activeObj.color;
        ctx.strokeStyle = tc.ink;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, objY + bob, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.font = '18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(activeObj.icon, cx, objY + bob + 6);
      }

      // Sol bilgi kutusu: Demir İğne vs Cıva vurgusu
      ctx.fillStyle = tc.bgSoft;
      ctx.strokeStyle = tc.border;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(16, 48, 114, 195, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = tc.ink;
      ctx.font = '800 11px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('💡 İpucu', 73, 72);
      ctx.font = '700 10.5px Nunito, sans-serif';
      ctx.fillStyle = tc.muted;
      ctx.fillText('Demir İğne (7,8)', 73, 98);
      ctx.fillText('suda BATAR,', 73, 115);
      ctx.fillText('ama Cıva (13,6)', 73, 132);
      ctx.fillText('üzerinde YÜZER!', 73, 149);
      ctx.fillStyle = tc.accent;
      ctx.fillText('Stearik Asit (0,9)', 73, 182);
      ctx.fillText('Zeytinyağında', 73, 199);
      ctx.fillText('ASKIDA kalır!', 73, 216);

      return true;
    });
  }

  // ==========================================================================
  // HAFTA 25 — KONU GÖRSELİ: Donan Göl Kesiti + Kutup / Mavi Vatan / Çağını Aşanlar
  // ==========================================================================
  function mountWeek25Visual(container) {
    if (!container) return;
    let infoTab = 'kutup';

    const INFO_TABS = {
      kutup: {
        title: '🧊 Kutuplarda Buz Sarkıtı & Su Borusu Patlaması',
        items: [
          { head: 'Su Donarken Hacmi Artar!', body: 'Çoğu maddenin aksine su donarken hacmi yaklaşık %9 artar; kütlesi değişmediği için yoğunluğu 1,0 g/cm³’ten 0,9 g/cm³’e düşer.' },
          { head: 'Cam Şişe & Su Borusu Neden Patlar?', body: 'Buzluğa ağzına kadar doldurulup konulan cam şişeler veya kışın açıkta kalan su boruları, içindeki su donup genişlediği için çatlar ve patlar.' },
          { head: 'Deniz Altı Buz Sarkıtı (Brinicle)', body: 'Kutuplarda deniz suyu donarken dışarı itilen çok soğuk ve yoğun tuzlu su dibe doğru batarak etrafındaki suyu dondurur ve deniz altında buz sarkıtı oluşturur.' }
        ]
      },
      mavi: {
        title: '⚓ Mavi Vatan & Türk Denizcilik Tarihi',
        items: [
          { head: 'Çaka Bey (1081)', body: 'İzmir’de ilk Türk donanmasını kuran öncü denizci komutanımızdır; Türk Deniz Kuvvetlerinin kuruluş yılı kabul edilir.' },
          { head: 'Barbaros Hayrettin Paşa', body: '1538 Preveze Deniz Zaferi ile Akdeniz’de üstünlük sağlayan büyük kaptan-ı deryadır.' },
          { head: 'Piri Reis', body: 'Ünlü "Kitab-ı Bahriye" denizcilik kitabını ve 1513 tarihli Dünya Haritası’nı çizerek bilimsel denizciliğe öncülük etmiştir.' }
        ]
      },
      bilgin: {
        title: '🌟 Çağını Aşanlar (5. Ünite Bilim İnsanları)',
        items: [
          { head: 'Arşimet (MÖ 287–212)', body: 'Suyun kaldırma kuvvetini ve hacim–yoğunluk ilişkisini keşfederek altının saflığını ölçtü; gemilerin yüzme ilkesine ışık tuttu.' },
          { head: 'Biruni (973–1048)', body: 'Geliştirdiği piknometre benzeri hassas ölçüm aletiyle 18 farklı maddenin yoğunluğunu bugünkü değerlere şaşırtıcı derecede yakın hesapladı.' },
          { head: 'Marie Curie (1867–1934) & Oktay Sinanoğlu (1935–2015)', body: 'Marie Curie radyoaktif elementleri ayırt ederek 2 Nobel ödülü kazandı; "Türk Einstein" Oktay Sinanoğlu ise genç yaşta profesör olarak kimya ve moleküler biyolojiye büyük katkılar sundu.' }
        ]
      }
    };

    container.innerHTML =
      '<div class="d1-w2-visual">' +
        '<div class="d1-subbox">' +
          '<h4 class="fen-stage-title" style="margin-bottom:6px;">❄️🐟 Buzun Su Üstünde Yüzmesi &amp; Kışın Göl Altında Yaşam (Canlı Kesit)</h4>' +
          '<canvas id="u5-w25-vcanvas" class="d1-canvas" width="740" height="225" aria-label="Donan göl kesit animasyonu"></canvas>' +
        '</div>' +
        '<div class="d1-subbox">' +
          '<div class="u1-anim-stage-btns" style="margin-bottom:8px;">' +
            '<button type="button" class="u1-stage-jump is-active" data-w25-i="kutup">🧊 Su Donması &amp; Kutup Sarkıtı</button>' +
            '<button type="button" class="u1-stage-jump" data-w25-i="mavi">⚓ Mavi Vatan (Çaka Bey • Barbaros • Piri Reis)</button>' +
            '<button type="button" class="u1-stage-jump" data-w25-i="bilgin">🌟 Çağını Aşanlar (Arşimet • Biruni • Curie • Sinanoğlu)</button>' +
          '</div>' +
          '<div id="u5-w25-ibox"></div>' +
        '</div>' +
      '</div>';

    const ibox = container.querySelector('#u5-w25-ibox');
    function renderInfo() {
      const t = INFO_TABS[infoTab];
      ibox.innerHTML =
        '<div class="u5-info-grid-3">' +
          t.items.map(function (it) {
            return '<div class="u5-info-card"><strong>' + esc(it.head) + '</strong><p>' + esc(it.body) + '</p></div>';
          }).join('') +
        '</div>';
      container.querySelectorAll('[data-w25-i]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-w25-i') === infoTab);
      });
    }
    renderInfo();

    container.querySelectorAll('[data-w25-i]').forEach(function (b) {
      b.addEventListener('click', function () { infoTab = b.getAttribute('data-w25-i'); renderInfo(); });
    });

    const canvas = container.querySelector('#u5-w25-vcanvas');
    const ctx = canvas.getContext('2d');
    let sec = 0;
    let last = performance.now();

    startRaf(function (now) {
      if (!document.body.contains(canvas)) return false;
      sec += Math.min(0.1, (now - last) / 1000);
      last = now;
      const tc = themeColors();
      const w = canvas.width;
      const h = canvas.height;

      // Gökyüzü (−12°C kış)
      ctx.fillStyle = isDark() ? '#10212B' : '#DCEAF5';
      ctx.fillRect(0, 0, w, 65);
      // Kar taneleri
      ctx.fillStyle = '#FFFFFF';
      for (let i = 0; i < 16; i++) {
        const sx = (i * 49 + sec * 18) % w;
        const sy = (i * 17 + sec * 22) % 62;
        ctx.beginPath(); ctx.arc(sx, sy, 2.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = tc.ink;
      ctx.font = '800 12px Nunito, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('❄️ Kış Havası: −12 °C', 16, 24);

      // Üst Buz Tabakası (d = 0,9 g/cm³)
      ctx.fillStyle = '#CFEAFA';
      ctx.fillRect(0, 65, w, 34);
      ctx.strokeStyle = '#6FB4DE';
      ctx.lineWidth = 2;
      ctx.strokeRect(0, 65, w, 34);
      ctx.fillStyle = '#1B4965';
      ctx.font = '800 12.5px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🧊 BUZ TABAKASI (d = 0,9 g/cm³) — Su Üstünde Yüzer & Isı Yalıtımı Yapar!', w / 2, 87);

      // Alt Sıvı Su (+4 °C)
      const grad = ctx.createLinearGradient(0, 99, 0, h);
      grad.addColorStop(0, '#3C8AC4');
      grad.addColorStop(1, '#1D527C');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 99, w, h - 99);

      // Yüzen balıklar
      [
        { y: 142, spd: 46, dir: 1, off: 0 },
        { y: 175, spd: 34, dir: -1, off: 260 },
        { y: 158, spd: 54, dir: 1, off: 480 }
      ].forEach(function (f) {
        const fx = f.dir === 1 ? ((sec * f.spd + f.off) % (w + 60)) - 30 : w + 30 - ((sec * f.spd + f.off) % (w + 60));
        ctx.save();
        ctx.translate(fx, f.y + Math.sin(sec * 3 + f.off) * 4);
        if (f.dir === -1) ctx.scale(-1, 1);
        ctx.fillStyle = '#F6B95E';
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-22, -7); ctx.lineTo(-22, 7); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#1F1B14';
        ctx.beginPath(); ctx.arc(6, -2, 1.8, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      ctx.fillStyle = '#FFFDF7';
      ctx.font = '800 12.5px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('💧 SIVI SU (d = 1,0 g/cm³ • Dip Sıcaklığı +4 °C) — Balıklar Güvenle Yaşar!', w / 2, 212);

      return true;
    });
  }

  // ==========================================================================
  // HAFTA 25 — DENEY: Donan Göl Kıyaslaması & Karadeniz Takası Tasarımı (2 Sekmeli)
  // ==========================================================================
  function mountWeek25Lab(container, opts) {
    if (!container) return;
    const labId = 'u5_w25_lake_taka';
    let subTab = 'lake';
    let lakeMode = 'real'; // 'real' | 'sink'
    let sawReal = true;
    let sawSink = false;

    let hullVol = 600;   // cm³ (200..1200)
    let cargoMass = 300; // g (0..1000), gövde kendi kütlesi = 150 g
    const HULL_OWN_MASS = 150;
    let takaGoalDone = false;
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);

    function checkAward() {
      const done = (sawReal && sawSink ? 1 : 0) + (takaGoalDone ? 1 : 0);
      if (!awarded && done === 2) {
        awarded = true;
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: 'Donan Göl & Karadeniz Takası Simülatörü', xp: 35 });
        }
      }
      return done;
    }

    function render() {
      const totalMass = HULL_OWN_MASS + cargoMass;
      const density = totalMass / hullVol;
      const floats = density < 1.0;
      if (floats && cargoMass >= 600) takaGoalDone = true;
      const done = checkAward();

      const headHtml =
        '<div class="u1-moon-mission">' +
          '<div class="u1-mission-top">' +
            '<strong>🎯 Görev: 1. sekmede "Ya Buz Batsaydı?" kıyasını yap &amp; 2. sekmede batmadan ≥600 g yük taşıyan Taka tasarla (' + done + ' / 2)</strong>' +
            '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Tamamlandı (+35 XP)' : '2 Sekmeli Simülatör') + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="u1-anim-stage-btns" style="margin-bottom:10px;">' +
          '<button type="button" class="u1-stage-jump' + (subTab === 'lake' ? ' is-active' : '') + '" data-w25-t="lake">1. Donan Göl Kıyaslaması</button>' +
          '<button type="button" class="u1-stage-jump' + (subTab === 'taka' ? ' is-active' : '') + '" data-w25-t="taka">2. Karadeniz Takası Tasarımı</button>' +
        '</div>';

      if (subTab === 'lake') {
        container.innerHTML =
          '<div class="u1-planets-lab">' +
            headHtml +
            '<div class="u1-moon-btnrow" style="margin-bottom:8px;">' +
              '<button type="button" class="bookmark-pill' + (lakeMode === 'real' ? ' bookmark-pill--accent' : '') + '" data-w25-lm="real">🌿 Gerçek Doğa (Buz Su Üstünde Yüzer)</button>' +
              '<button type="button" class="bookmark-pill' + (lakeMode === 'sink' ? ' bookmark-pill--accent' : '') + '" data-w25-lm="sink">⚠️ Ya Buz Batsaydı? (Varsayım)</button>' +
            '</div>' +
            '<canvas id="u5-w25-lcanvas" class="d1-canvas" width="740" height="235" aria-label="Donan göl kıyaslama simülatörü"></canvas>' +
            '<div class="fen-lab-result" style="margin-top:8px;">' +
              (lakeMode === 'real'
                ? '🌿 <strong>Gerçek Doğa:</strong> Buzun yoğunluğu (0,9 g/cm³) sudan (1,0 g/cm³) küçük olduğu için göller <strong>üstten donar</strong>. Üstteki buz tabakası ısı yalıtımı yapar; alttaki su +4 °C’ta sıvı kalır ve balıklar hayatta kalır!'
                : '⚠️ <strong>Ya Buz Batsaydı?</strong> Buz sudan yoğun olsaydı donan buz kütleleri dibe çöker, göl <strong>dipten yukarı doğru tamamen donar</strong> ve sudaki balıklar ile su bitkileri yaşayamazdı!') +
            '</div>' +
          '</div>';

        container.querySelectorAll('[data-w25-lm]').forEach(function (b) {
          b.addEventListener('click', function () {
            lakeMode = b.getAttribute('data-w25-lm');
            if (lakeMode === 'real') sawReal = true;
            if (lakeMode === 'sink') sawSink = true;
            render();
          });
        });

        const canvas = container.querySelector('#u5-w25-lcanvas');
        const ctx = canvas.getContext('2d');
        const w = canvas.width;
        const h = canvas.height;
        if (lakeMode === 'real') {
          ctx.fillStyle = '#CFEAFA'; ctx.fillRect(0, 0, w, 58);
          ctx.fillStyle = '#2B77B0'; ctx.fillRect(0, 58, w, h - 58);
          ctx.fillStyle = '#1B4965'; ctx.font = '800 14px Nunito, sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('🧊 ÜSTTE YÜZEN BUZ ÖRTÜSÜ (0 °C • d = 0,9 g/cm³)', w / 2, 34);
          ctx.fillStyle = '#FFFDF7';
          ctx.fillText('🐟  🐠  🐟   Alt Su Tabakası: +4 °C (Sıvı — Canlılar Güvende!)', w / 2, 150);
        } else {
          ctx.fillStyle = '#9ED2F0'; ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#CBE9FA';
          for (let x = 20; x < w - 20; x += 65) {
            ctx.fillRect(x, 60, 55, 165);
          }
          ctx.fillStyle = '#7A2318'; ctx.font = '800 15px Nunito, sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('🧊🧊 DİPTEN ÜSTE TAMAMEN DONMUŞ GÖL (−5 °C) 🧊🧊', w / 2, 105);
          ctx.font = '700 13.5px Nunito, sans-serif';
          ctx.fillText('⚠️ Sıvı su alanı kalmadı — Balıklar ve su canlıları hayatta kalamaz!', w / 2, 145);
        }
      } else {
        container.innerHTML =
          '<div class="u1-planets-lab">' +
            headHtml +
            '<div class="d1-control-grid" style="margin-bottom:8px;">' +
              '<div class="u5-slider-panel">' +
                '<div class="u5-slider-row"><label for="u5-w25-vol"><strong>⛵ Gövde Hacmi (V):</strong></label><strong class="u5-big-val" id="u5-w25-vol-val"></strong></div>' +
                '<input type="range" id="u5-w25-vol" class="audio-slider" min="200" max="1200" step="50" value="' + hullVol + '">' +
              '</div>' +
              '<div class="u5-slider-panel">' +
                '<div class="u5-slider-row"><label for="u5-w25-cargo"><strong>📦 Taşınan Yük Kütlesi:</strong></label><strong class="u5-big-val" id="u5-w25-cargo-val"></strong></div>' +
                '<input type="range" id="u5-w25-cargo" class="audio-slider" min="0" max="1000" step="50" value="' + cargoMass + '">' +
              '</div>' +
            '</div>' +
            '<canvas id="u5-w25-tcanvas" class="d1-canvas" width="740" height="235" aria-label="Karadeniz takası tasarım simülatörü"></canvas>' +
            '<div class="fen-lab-result" id="u5-w25-taka-res" style="margin-top:8px;"></div>' +
          '</div>';

        const vEl = container.querySelector('#u5-w25-vol');
        const cEl = container.querySelector('#u5-w25-cargo');
        const vValEl = container.querySelector('#u5-w25-vol-val');
        const cValEl = container.querySelector('#u5-w25-cargo-val');
        const resEl = container.querySelector('#u5-w25-taka-res');
        const canvas = container.querySelector('#u5-w25-tcanvas');
        const ctx = canvas.getContext('2d');

        function updateTaka() {
          const tMass = HULL_OWN_MASS + cargoMass;
          const dens = tMass / hullVol;
          const isFloat = dens < 0.995;
          const isBorder = Math.abs(dens - 1.0) <= 0.005;
          if (isFloat && cargoMass >= 600) takaGoalDone = true;
          const doneNow = checkAward();

          const mStrong = container.querySelector('.u1-mission-top strong');
          const mBadge = container.querySelector('.u1-mission-top .fen-unit-badge');
          if (mStrong) mStrong.textContent = '🎯 Görev: 1. sekmede "Ya Buz Batsaydı?" kıyasını yap & 2. sekmede batmadan ≥600 g yük taşıyan Taka tasarla (' + doneNow + ' / 2)';
          if (mBadge) {
            mBadge.className = 'fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '');
            mBadge.textContent = awarded ? '✓ Tamamlandı (+35 XP)' : '2 Sekmeli Simülatör';
          }

          vValEl.textContent = hullVol + ' cm³';
          cValEl.textContent = cargoMass + ' g (+150 g gövde)';

          let statusHtml = '';
          if (isFloat) {
            statusHtml = cargoMass >= 600
              ? '🏆 <strong>MÜKEMMEL TAKA!</strong> Yoğunluk 1,0 g/cm³ altında kaldı ve ' + cargoMass + ' g yükü güvenle taşıdın!'
              : '✅ <strong>Taka Yüzüyor!</strong> Şimdi gövde hacmini ve yükü artırarak batmadan en az 600 g yük taşımayı dene!';
          } else if (isBorder) {
            statusHtml = '⚖️ <strong>ASKIDA / SINIRDA (d = 1,00 g/cm³)!</strong> Ortalama yoğunluk tam suya eşit — tekne suyla aynı seviyede! Güvenle yüzmesi için yoğunluğu 1,00 altına düşür.';
          } else {
            statusHtml = '🚨 <strong>TAKA BATTI!</strong> Ortalama yoğunluk 1,00 g/cm³’ü aştı. Yükü azalt veya gövde hacmini (genişliğini) artır!';
          }

          resEl.innerHTML =
            '⚓ <strong>Toplam Kütle:</strong> ' + tMass + ' g • <strong>Gövde Hacmi:</strong> ' + hullVol + ' cm³ • ' +
            '<strong>Ortalama Yoğunluk:</strong> d = ' + tMass + ' / ' + hullVol + ' = <strong>' + dens.toFixed(2).replace('.', ',') + ' g/cm³</strong> → ' + statusHtml;

          const w = canvas.width;
          const h = canvas.height;
          const tc = themeColors();

          ctx.fillStyle = isDark() ? '#132833' : '#DFEEF8';
          ctx.fillRect(0, 0, w, 128);
          ctx.fillStyle = '#2A72A6';
          ctx.fillRect(0, 128, w, h - 128);

          const boatW = 100 + ((hullVol - 200) / 1000) * 180;
          const boatY = isFloat ? (92 + dens * 34) : (isBorder ? 132 : 185);
          const cx = w / 2;

          ctx.save();
          ctx.translate(cx, boatY);
          if (!isFloat && !isBorder) ctx.rotate(0.22);

          const crates = Math.round(cargoMass / 150);
          ctx.fillStyle = '#C9974A';
          ctx.strokeStyle = '#5E421B';
          ctx.lineWidth = 1.6;
          for (let i = 0; i < crates; i++) {
            const kx = -boatW * 0.34 + (i % 4) * 26;
            const ky = -22 - Math.floor(i / 4) * 20;
            ctx.fillRect(kx, ky, 22, 18);
            ctx.strokeRect(kx, ky, 22, 18);
          }

          ctx.fillStyle = '#7A4B2A';
          ctx.strokeStyle = '#3B2313';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(-boatW / 2 - 14, -12);
          ctx.lineTo(-boatW / 2 + 12, 28);
          ctx.lineTo(boatW / 2 - 12, 28);
          ctx.lineTo(boatW / 2 + 16, -16);
          ctx.lineTo(boatW / 2 - 4, -2);
          ctx.lineTo(-boatW / 2 + 4, -2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = '#3B2313';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(0, -64); ctx.stroke();
          ctx.fillStyle = '#D94336';
          ctx.fillRect(0, -64, 34, 20);
          ctx.restore();

          ctx.fillStyle = 'rgba(42,114,166,0.58)';
          ctx.fillRect(0, 128, w, 16);

          ctx.fillStyle = tc.ink;
          ctx.font = '800 13px Nunito, sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText('Su Yoğunluğu: 1,00 g/cm³', 16, 26);
          ctx.fillStyle = isFloat ? tc.accent : (isBorder ? tc.gold : tc.danger);
          ctx.textAlign = 'right';
          ctx.fillText('Taka Yoğunluğu: ' + dens.toFixed(2).replace('.', ',') + ' g/cm³ ' + (isFloat ? '(YÜZER ✓)' : (isBorder ? '(ASKIDA ⚖️)' : '(BATAR ✕)')), w - 16, 26);
        }

        vEl.addEventListener('input', function () { hullVol = Number(vEl.value); updateTaka(); });
        cEl.addEventListener('input', function () { cargoMass = Number(cEl.value); updateTaka(); });
        updateTaka();
      }

      container.querySelectorAll('[data-w25-t]').forEach(function (b) {
        b.addEventListener('click', function () { subTab = b.getAttribute('data-w25-t'); render(); });
      });
    }

    render();
  }

  // ==================== HAFTA 19–25 MERKEZİ BAĞLAMA ====================
  function mountAnimForWeek(weekNum, container) {
    if (!container) return false;
    const w = Number(weekNum);
    if (w === 19) { mountWeek19Visual(container); return true; }
    if (w === 20) { mountWeek20Visual(container); return true; }
    if (w === 21) { mountWeek21Visual(container); return true; }
    if (w === 22) { mountWeek22Visual(container); return true; }
    if (w === 23) { mountWeek23Visual(container); return true; }
    if (w === 24) { mountWeek24Visual(container); return true; }
    if (w === 25) { mountWeek25Visual(container); return true; }
    return false;
  }

  function mountExperimentForWeek(weekNum, container, opts) {
    if (!container) return false;
    const w = Number(weekNum);
    if (w === 19) { mountWeek19Lab(container, opts); return true; }
    if (w === 20) { mountWeek20Lab(container, opts); return true; }
    if (w === 21) { mountWeek21Lab(container, opts); return true; }
    if (w === 22) { mountWeek22Lab(container, opts); return true; }
    if (w === 23) { mountWeek23Lab(container, opts); return true; }
    if (w === 24) { mountWeek24Lab(container, opts); return true; }
    if (w === 25) { mountWeek25Lab(container, opts); return true; }
    return false;
  }

  global.FenDonem2U5 = {
    mountAnimForWeek: mountAnimForWeek,
    mountExperimentForWeek: mountExperimentForWeek
  };
})(window);
