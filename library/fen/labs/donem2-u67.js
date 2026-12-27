/**
 * ASIES — 6. Sınıf Fen Bilimleri • 2. Dönem 6. ve 7. Ünite Görsel & Deney Motoru
 * Hafta 26–30: 6. Ünite (Elektriğin İletimi ve Direnç)
 * Hafta 31–36: 7. Ünite (Sürdürülebilir Yaşam ve Etkileşim + Yıl Sonu Finali)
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

  function tc() {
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
        danger: '#E07A5F',
        bulbOn: '#FFE46B'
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
      gold: '#C4941A',
      danger: '#C45D3E',
      bulbOn: '#FFD43B'
    };
  }

  // ==========================================================================
  // HAFTA 26 — KONU GÖRSELİ: Katı & Sıvı Test Devresi Canlı Akım + Sınıflandırma Tablosu
  // ==========================================================================
  function mountWeek26Visual(container) {
    if (!container) return;
    let demoMode = 'conductor'; // 'conductor' | 'insulator'
    let elapsed = 0;

    container.innerHTML =
      '<div class="d1-w2-visual">' +
        '<div class="d1-subbox">' +
          '<div class="fen-stage-head">' +
            '<h4 class="fen-stage-title">⚡ Katı &amp; Sıvı Test Devreleri — Canlı Akım Animasyonu</h4>' +
            '<div class="u1-anim-stage-btns">' +
              '<button type="button" class="u1-stage-jump is-active" data-w26-m="conductor">💡 İletken (Bakır &amp; Tuzlu Su)</button>' +
              '<button type="button" class="u1-stage-jump" data-w26-m="insulator">🚫 Yalıtkan (Plastik &amp; Şekerli Su)</button>' +
            '</div>' +
          '</div>' +
          '<canvas id="u67-w26-vcanvas" class="d1-canvas" width="740" height="235" aria-label="Katı ve sıvı elektrik test devresi"></canvas>' +
          '<div class="d1-meteor-caption">Sıvı test devresinde beherglas içindeki iki metal levha <strong>birbirine değmemelidir</strong>; akım yalnızca sıvının kendisi iletkense devreyi tamamlar!</div>' +
        '</div>' +
        '<div class="d1-subbox">' +
          '<h4 class="fen-stage-title" style="margin-bottom:8px;">📋 MEB İletken ve Yalıtkan Maddeler Tablosu</h4>' +
          '<div class="u34-compare-table">' +
            '<div class="u34-ct-row u34-ct-head"><span>Kategori</span><span>İletken Maddeler (Ampul Yanar 💡)</span><span>Yalıtkan Maddeler (Ampul Yanmaz)</span></div>' +
            '<div class="u34-ct-row"><strong>Katı Maddeler</strong><span>Bakır, alüminyum, gümüş, altın, demir, metal vida, kurşun kalem ucu (grafit)</span><span>Plastik, cam, porselen, tahta, kauçuk, silgi, kâğıt</span></div>' +
            '<div class="u34-ct-row"><strong>Sıvı Maddeler</strong><span>Tuzlu su, sirke, limon suyu, sabunlu su, çeşme suyu</span><span>Şekerli su, alkollü su, kolonya, saf su, sıvı yağ</span></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    container.querySelectorAll('[data-w26-m]').forEach(function (b) {
      b.addEventListener('click', function () {
        demoMode = b.getAttribute('data-w26-m');
        container.querySelectorAll('[data-w26-m]').forEach(function (x) {
          x.classList.toggle('is-active', x.getAttribute('data-w26-m') === demoMode);
        });
      });
    });

    const canvas = container.querySelector('#u67-w26-vcanvas');
    const ctx = canvas.getContext('2d');

    function drawCircuitPanel(x0, title, isLiquid, conductive, sec) {
      const c = tc();
      ctx.fillStyle = c.bgSoft;
      ctx.strokeStyle = c.border;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(x0, 14, 348, 206, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = c.ink;
      ctx.font = '800 12.5px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(title, x0 + 174, 35);

      // Devre teli dikdörtgeni
      const lx = x0 + 48, rx = x0 + 300, ty = 64, by = 180;
      ctx.strokeStyle = conductive ? c.accent : c.muted;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(lx, ty); ctx.lineTo(rx, ty); ctx.lineTo(rx, by);
      ctx.lineTo(x0 + 212, by);
      ctx.moveTo(x0 + 136, by);
      ctx.lineTo(lx, by); ctx.lineTo(lx, ty);
      ctx.stroke();

      // Pil (sol kenarda)
      ctx.fillStyle = '#5A6775';
      ctx.fillRect(lx - 13, 102, 26, 40);
      ctx.fillStyle = '#D96B27';
      ctx.fillRect(lx - 13, 102, 26, 12);
      ctx.fillStyle = '#FFFDF7';
      ctx.font = '800 10px Nunito, sans-serif';
      ctx.fillText('+ −', lx, 128);

      // Ampul (üst ortada)
      const bx = x0 + 174, byTop = ty;
      if (conductive) {
        const g = ctx.createRadialGradient(bx, byTop, 4, bx, byTop, 30);
        g.addColorStop(0, 'rgba(255,224,80,0.92)');
        g.addColorStop(1, 'rgba(255,224,80,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(bx, byTop, 30, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = conductive ? c.bulbOn : '#A7A295';
      ctx.strokeStyle = c.ink;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(bx, byTop, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Test bölgesi (alt orta)
      if (!isLiquid) {
        // Katı çubuk
        ctx.fillStyle = conductive ? '#C86D3B' : '#8BA4B5';
        ctx.strokeStyle = c.ink;
        ctx.lineWidth = 1.6;
        ctx.fillRect(x0 + 136, by - 9, 76, 18);
        ctx.strokeRect(x0 + 136, by - 9, 76, 18);
        ctx.fillStyle = '#FFFDF7';
        ctx.font = '800 10.5px Nunito, sans-serif';
        ctx.fillText(conductive ? 'Bakır Tel' : 'Plastik', x0 + 174, by + 4);
      } else {
        // Beherglas + 2 ayrı levha
        ctx.fillStyle = conductive ? 'rgba(59,165,212,0.45)' : 'rgba(222,190,120,0.42)';
        ctx.fillRect(x0 + 132, by - 26, 84, 42);
        ctx.strokeStyle = c.ink;
        ctx.lineWidth = 1.8;
        ctx.strokeRect(x0 + 132, by - 32, 84, 48);
        // 2 birbirine değmeyen metal levha
        ctx.fillStyle = '#6B7785';
        ctx.fillRect(x0 + 148, by - 22, 6, 32);
        ctx.fillRect(x0 + 194, by - 22, 6, 32);
        ctx.fillStyle = c.ink;
        ctx.font = '800 10.5px Nunito, sans-serif';
        ctx.fillText(conductive ? 'Tuzlu Su' : 'Şekerli Su', x0 + 174, by - 38);
      }

      // Akan elektrik akımı noktaları
      if (conductive) {
        const perim = 2 * ((rx - lx) + (by - ty));
        ctx.fillStyle = '#FFD43B';
        for (let i = 0; i < 12; i++) {
          let d = ((sec * 95 + i * (perim / 12)) % perim);
          let px = lx, py = ty;
          const wLen = rx - lx, hLen = by - ty;
          if (d < wLen) { px = lx + d; py = ty; }
          else if (d < wLen + hLen) { px = rx; py = ty + (d - wLen); }
          else if (d < 2 * wLen + hLen) { px = rx - (d - wLen - hLen); py = by; }
          else { px = lx; py = by - (d - 2 * wLen - hLen); }
          ctx.beginPath(); ctx.arc(px, py, 3.6, 0, Math.PI * 2); ctx.fill();
        }
      }

      ctx.fillStyle = conductive ? c.accent : c.danger;
      ctx.font = '800 11.5px Nunito, sans-serif';
      ctx.fillText(conductive ? '💡 Ampul PARLAK YANAR (İletken)' : '✕ Ampul YANMAZ (Yalıtkan)', x0 + 174, 212);
    }

    let last = performance.now();
    startRaf(function (now) {
      if (!document.body.contains(canvas)) return false;
      elapsed += Math.min(0.1, (now - last) / 1000);
      last = now;
      const c = tc();
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const isCond = demoMode === 'conductor';
      drawCircuitPanel(14, '1. Katı Test Devresi', false, isCond, elapsed);
      drawCircuitPanel(378, '2. Sıvı Test Devresi (Beherglas + 2 Levha)', true, isCond, elapsed);
      return true;
    });
  }

  // ==========================================================================
  // HAFTA 26 — DENEY: İletken mi Yalıtkan mı? Canlı Devre Test Tezgahı
  // ==========================================================================
  function mountWeek26Lab(container, opts) {
    if (!container) return;
    const labId = 'u67_w26_circuit_tester';

    const SAMPLES = [
      { id: 'bakir', name: 'Bakır Tel', state: 'katı', cond: true, icon: '🟧', col: '#C86D3B' },
      { id: 'vida', name: 'Metal Vida', state: 'katı', cond: true, icon: '🔩', col: '#7A8694' },
      { id: 'anahtar', name: 'Demir Anahtar', state: 'katı', cond: true, icon: '🔑', col: '#697582' },
      { id: 'cam', name: 'Cam Çubuk', state: 'katı', cond: false, icon: '🧪', col: '#A8D2E8' },
      { id: 'porselen', name: 'Porselen Fincan', state: 'katı', cond: false, icon: '☕', col: '#EAE6DC' },
      { id: 'plastik', name: 'Plastik Çubuk', state: 'katı', cond: false, icon: '📏', col: '#D96B52' },
      { id: 'tahta', name: 'Tahta Çubuk', state: 'katı', cond: false, icon: '🪵', col: '#A87442' },
      { id: 'tuzlusu', name: 'Tuzlu Su', state: 'sıvı', cond: true, icon: '🧂', col: 'rgba(65,165,220,0.58)' },
      { id: 'limon', name: 'Limonlu Su', state: 'sıvı', cond: true, icon: '🍋', col: 'rgba(232,208,82,0.58)' },
      { id: 'sirke', name: 'Sirke', state: 'sıvı', cond: true, icon: '🫗', col: 'rgba(196,136,74,0.55)' },
      { id: 'sekerlisu', name: 'Şekerli Su', state: 'sıvı', cond: false, icon: '🍬', col: 'rgba(180,210,235,0.48)' },
      { id: 'kolonya', name: 'Kolonya', state: 'sıvı', cond: false, icon: '🧴', col: 'rgba(166,222,190,0.48)' }
    ];

    let selectedId = 'bakir';
    let switchClosed = false;
    let tested = {};
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);
    let sec = 0;

    function renderUI() {
      const item = SAMPLES.find(function (s) { return s.id === selectedId; }) || SAMPLES[0];
      const testedCount = Object.keys(tested).length;
      if (!awarded && testedCount >= 6) {
        awarded = true;
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: 'İletken–Yalıtkan Canlı Devre Tezgahı', xp: 35 });
        }
      }

      const kCond = [], kIns = [], sCond = [], sIns = [];
      Object.keys(tested).forEach(function (id) {
        const s = SAMPLES.find(function (x) { return x.id === id; });
        if (!s) return;
        if (s.state === 'katı' && s.cond) kCond.push(s.name);
        else if (s.state === 'katı') kIns.push(s.name);
        else if (s.cond) sCond.push(s.name);
        else sIns.push(s.name);
      });

      const missionEl = container.querySelector('#u67-w26-mission');
      const badgeEl = container.querySelector('#u67-w26-badge');
      const controlsEl = container.querySelector('#u67-w26-controls');
      const resEl = container.querySelector('#u67-w26-res');
      const tableEl = container.querySelector('#u67-w26-table');

      if (missionEl) missionEl.textContent = '🎯 Görev: En az 6 farklı katı/sıvı maddeyi test edip anahtarı kapat (' + Math.min(6, testedCount) + ' / 6)';
      if (badgeEl) {
        badgeEl.className = 'fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '');
        badgeEl.textContent = awarded ? '✓ Tamamlandı (+35 XP)' : 'Devre Tezgahı';
      }

      controlsEl.innerHTML =
        '<div class="d1-control-grid">' +
          '<div><strong style="font-size:0.8rem;">🧱 Katı Maddeler:</strong><div class="u1-moon-btnrow" style="margin-top:4px;">' +
            SAMPLES.filter(function (s) { return s.state === 'katı'; }).map(function (s) {
              return '<button type="button" class="bookmark-pill' + (s.id === selectedId ? ' bookmark-pill--accent' : '') + '" data-w26-s="' + s.id + '">' + s.icon + ' ' + s.name + (tested[s.id] ? ' ✓' : '') + '</button>';
            }).join('') +
          '</div></div>' +
          '<div><strong style="font-size:0.8rem;">💧 Sıvı Maddeler:</strong><div class="u1-moon-btnrow" style="margin-top:4px;">' +
            SAMPLES.filter(function (s) { return s.state === 'sıvı'; }).map(function (s) {
              return '<button type="button" class="bookmark-pill' + (s.id === selectedId ? ' bookmark-pill--accent' : '') + '" data-w26-s="' + s.id + '">' + s.icon + ' ' + s.name + (tested[s.id] ? ' ✓' : '') + '</button>';
            }).join('') +
          '</div></div>' +
        '</div>' +
        '<div class="fen-action-row" style="margin-top:8px;">' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="u67-w26-sw">' + (switchClosed ? '🔌 Anahtarı AÇ (Devreyi Kes)' : '⚡ Anahtarı KAPAT (Test Et!)') + '</button>' +
        '</div>';

      controlsEl.querySelectorAll('[data-w26-s]').forEach(function (b) {
        b.addEventListener('click', function () {
          selectedId = b.getAttribute('data-w26-s');
          switchClosed = false;
          renderUI();
        });
      });

      controlsEl.querySelector('#u67-w26-sw').addEventListener('click', function () {
        switchClosed = !switchClosed;
        if (switchClosed) tested[selectedId] = true;
        renderUI();
      });

      resEl.innerHTML = !switchClosed
        ? '🔌 <strong>' + item.icon + ' ' + item.name + '</strong> test uçlarına bağlandı. Sonucu görmek için <strong>Anahtarı KAPAT</strong> butonuna bas!'
        : (item.cond
          ? '💡 <strong>PARLAK YANDI!</strong> ' + item.name + ' elektrik enerjisini ileten bir <strong>' + item.state.toUpperCase() + ' İLETKEN</strong> maddedir.'
          : '🚫 <strong>AMPUL YANMADI!</strong> ' + item.name + ' elektrik akımını geçirmeyen bir <strong>' + item.state.toUpperCase() + ' YALITKAN</strong> maddedir.');

      tableEl.innerHTML =
        '<div class="u34-ct-row u34-ct-head"><span>Katı İletken</span><span>Sıvı İletken</span><span>Yalıtkanlar (Katı / Sıvı)</span></div>' +
        '<div class="u34-ct-row">' +
          '<span>' + (kCond.join(', ') || '—') + '</span>' +
          '<span>' + (sCond.join(', ') || '—') + '</span>' +
          '<span><strong>Katı:</strong> ' + (kIns.join(', ') || '—') + '<br><strong>Sıvı:</strong> ' + (sIns.join(', ') || '—') + '</span>' +
        '</div>';
    }

    container.innerHTML =
      '<div class="u1-planets-lab">' +
        '<div class="u1-moon-mission"><div class="u1-mission-top">' +
          '<strong id="u67-w26-mission">🎯 Görev: En az 6 maddeyi test et</strong>' +
          '<span class="fen-unit-badge" id="u67-w26-badge">Devre Tezgahı</span>' +
        '</div></div>' +
        '<div id="u67-w26-controls" style="margin-bottom:8px;"></div>' +
        '<canvas id="u67-w26-lcanvas" class="d1-canvas" width="740" height="230" aria-label="Canlı iletken yalıtkan test devresi"></canvas>' +
        '<div class="fen-lab-result" id="u67-w26-res" style="margin-top:8px;"></div>' +
        '<div class="u34-compare-table" id="u67-w26-table" style="margin-top:8px;"></div>' +
      '</div>';

    renderUI();

    const canvas = container.querySelector('#u67-w26-lcanvas');
    const ctx = canvas.getContext('2d');
    let last = performance.now();

    function loop(now) {
      if (!document.body.contains(canvas)) return false;
      sec += Math.min(0.1, (now - last) / 1000);
      last = now;
      const c = tc();
      const item = SAMPLES.find(function (s) { return s.id === selectedId; }) || SAMPLES[0];
      const lit = switchClosed && item.cond;

      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const lx = 110, rx = 630, ty = 52, by = 182;
      // Devre telleri
      ctx.strokeStyle = lit ? c.accent : c.muted;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(lx, ty); ctx.lineTo(240, ty);
      // Anahtar
      if (switchClosed) {
        ctx.lineTo(310, ty);
      } else {
        ctx.lineTo(295, ty - 24);
        ctx.moveTo(310, ty);
      }
      ctx.lineTo(rx, ty); ctx.lineTo(rx, by);
      ctx.lineTo(435, by);
      ctx.moveTo(305, by);
      ctx.lineTo(lx, by); ctx.lineTo(lx, ty);
      ctx.stroke();

      // Pil
      ctx.fillStyle = '#55616E'; ctx.fillRect(lx - 18, 92, 36, 54);
      ctx.fillStyle = '#D96B27'; ctx.fillRect(lx - 18, 92, 36, 15);
      ctx.fillStyle = '#FFFDF7'; ctx.font = '800 12px Nunito, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('PİL', lx, 126);

      // Anahtar etiketi
      ctx.fillStyle = c.ink; ctx.font = '800 11px Nunito, sans-serif';
      ctx.fillText(switchClosed ? 'Anahtar: KAPALI' : 'Anahtar: AÇIK', 275, 24);

      // Ampul
      const ax = 480, ay = ty;
      if (lit) {
        const g = ctx.createRadialGradient(ax, ay, 5, ax, ay, 42);
        g.addColorStop(0, 'rgba(255,228,80,0.95)');
        g.addColorStop(1, 'rgba(255,228,80,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(ax, ay, 42, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = lit ? c.bulbOn : '#9D978A';
      ctx.strokeStyle = c.ink; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(ax, ay, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Test örneği (Katı vs Sıvı)
      if (item.state === 'katı') {
        ctx.fillStyle = item.col;
        ctx.strokeStyle = c.ink; ctx.lineWidth = 2;
        ctx.fillRect(305, by - 12, 130, 24);
        ctx.strokeRect(305, by - 12, 130, 24);
      } else {
        ctx.fillStyle = item.col;
        ctx.fillRect(302, by - 36, 136, 54);
        ctx.strokeStyle = c.ink; ctx.lineWidth = 2.2;
        ctx.strokeRect(302, by - 44, 136, 62);
        ctx.fillStyle = '#5D6A78';
        ctx.fillRect(326, by - 32, 8, 42);
        ctx.fillRect(406, by - 32, 8, 42);
      }
      ctx.fillStyle = c.ink; ctx.font = '800 12.5px Nunito, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(item.icon + ' ' + item.name, 370, by + 35);

      // Akım animasyonu
      if (lit) {
        const wLen = rx - lx, hLen = by - ty, perim = 2 * (wLen + hLen);
        ctx.fillStyle = '#FFE047';
        for (let i = 0; i < 16; i++) {
          let d = (sec * 135 + i * (perim / 16)) % perim;
          let px = lx, py = ty;
          if (d < wLen) { px = lx + d; py = ty; }
          else if (d < wLen + hLen) { px = rx; py = ty + (d - wLen); }
          else if (d < 2 * wLen + hLen) { px = rx - (d - wLen - hLen); py = by; }
          else { px = lx; py = by - (d - 2 * wLen - hLen); }
          ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fill();
        }
      }

      return true;
    }
    startRaf(loop);
  }

  // ==========================================================================
  // HAFTA 27 — KONU GÖRSELİ: Kablo/Priz Kesiti + Hava Şimşek Animasyonu + Teknisyen
  // ==========================================================================
  function mountWeek27Visual(container) {
    if (!container) return;
    let tab = 'kesit';
    let storm = true;
    let sec = 0;

    container.innerHTML =
      '<div class="d1-w2-visual">' +
        '<div class="d1-subbox">' +
          '<div class="u1-anim-stage-btns" style="margin-bottom:8px;">' +
            '<button type="button" class="u1-stage-jump is-active" data-w27-v="kesit">🔌 Kablo, Priz &amp; Anahtar Kesiti</button>' +
            '<button type="button" class="u1-stage-jump" data-w27-v="hava">⛈️ Özel Durum: Hava &amp; Yıldırım</button>' +
            '<button type="button" class="u1-stage-jump" data-w27-v="tech">👷 Teknisyen Koruyucu Ekipmanları</button>' +
          '</div>' +
          '<div id="u67-w27-vbox"></div>' +
        '</div>' +
      '</div>';

    const vbox = container.querySelector('#u67-w27-vbox');

    function renderTab() {
      const c = tc();
      container.querySelectorAll('[data-w27-v]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-w27-v') === tab);
      });

      if (tab === 'kesit') {
        vbox.innerHTML =
          '<svg viewBox="0 0 700 185" class="u1-svg-stage" role="img" aria-label="Elektrik kablosu ve priz kesiti">' +
            '<rect x="0" y="0" width="700" height="185" rx="12" fill="' + c.bg + '"/>' +
            // Kablo kesiti
            '<rect x="40" y="54" width="220" height="58" rx="22" fill="#465A69" stroke="' + c.ink + '" stroke-width="2"/>' +
            '<rect x="240" y="69" width="120" height="28" rx="6" fill="#C86D3B" stroke="' + c.ink + '" stroke-width="1.8"/>' +
            '<text x="148" y="88" text-anchor="middle" fill="#FFFDF7" font-size="12" font-weight="800">Dış Kılıf: PLASTİK (Yalıtkan)</text>' +
            '<text x="300" y="87" text-anchor="middle" fill="#FFFDF7" font-size="11.5" font-weight="800">İç: BAKIR (İletken)</text>' +
            '<text x="195" y="142" text-anchor="middle" fill="' + c.ink + '" font-size="12" font-weight="800">1. Bağlantı Kablosu Kesiti</text>' +
            // Priz & Anahtar
            '<rect x="430" y="34" width="225" height="96" rx="14" fill="' + c.bgSoft + '" stroke="' + c.accent + '" stroke-width="2.5"/>' +
            '<circle cx="500" cy="82" r="24" fill="#EFE8D4" stroke="' + c.ink + '" stroke-width="2"/>' +
            '<circle cx="491" cy="82" r="4.5" fill="#3A3428"/><circle cx="509" cy="82" r="4.5" fill="#3A3428"/>' +
            '<rect x="560" y="58" width="58" height="48" rx="8" fill="#EFE8D4" stroke="' + c.ink + '" stroke-width="2"/>' +
            '<text x="589" y="86" text-anchor="middle" fill="#3A3428" font-size="11" font-weight="800">I / O</text>' +
            '<text x="542" y="152" text-anchor="middle" fill="' + c.ink + '" font-size="12" font-weight="800">2. Priz &amp; Anahtar: Dışı Plastik/Mika (Yalıtkan), İçi Metal (İletken)</text>' +
          '</svg>' +
          '<p style="margin:8px 0 0;font-size:0.84rem;">Elektriği güvenle taşımak için <strong>iç kısımda iletken (bakır)</strong>, dokunduğumuz <strong>dış kısımda ise yalıtkan (plastik, kauçuk, mika, porselen)</strong> kullanılır.</p>';
      } else if (tab === 'hava') {
        vbox.innerHTML =
          '<div class="u1-moon-btnrow" style="margin-bottom:6px;">' +
            '<button type="button" class="bookmark-pill' + (!storm ? ' bookmark-pill--accent' : '') + '" id="w27-air-dry">☀️ Kuru Normal Hava (Yalıtkan)</button>' +
            '<button type="button" class="bookmark-pill' + (storm ? ' bookmark-pill--accent' : '') + '" id="w27-air-storm">⛈️ Yağışlı / Yıldırımlı Hava (İletken Olabilir!)</button>' +
          '</div>' +
          '<canvas id="u67-w27-aircanvas" class="d1-canvas" width="700" height="175" aria-label="Havanın yıldırım anında iletken olması"></canvas>';
        vbox.querySelector('#w27-air-dry').addEventListener('click', function () { storm = false; renderTab(); });
        vbox.querySelector('#w27-air-storm').addEventListener('click', function () { storm = true; renderTab(); });

        const canvas = vbox.querySelector('#u67-w27-aircanvas');
        const ctx = canvas.getContext('2d');
        let last = performance.now();
        startRaf(function (now) {
          if (!document.body.contains(canvas)) return false;
          sec += Math.min(0.1, (now - last) / 1000);
          last = now;
          const cc = tc();
          ctx.fillStyle = storm ? '#1B2836' : (isDark() ? '#17313C' : '#D9EEF8');
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.fillStyle = '#4B6B3B';
          ctx.fillRect(0, 145, canvas.width, 30);

          if (!storm) {
            ctx.fillStyle = '#F7C948';
            ctx.beginPath(); ctx.arc(95, 48, 22, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = cc.ink;
            ctx.font = '800 14px Nunito, sans-serif'; ctx.textAlign = 'center';
            ctx.fillText('☀️ Normal Kuru Hava: YALITKANDIR (Elektriği iletmez!)', 375, 86);
            ctx.font = '700 12px Nunito, sans-serif';
            ctx.fillText('Bu sayede prizdeki elektrik havadan odamıza atlayıp bize çarpmaz.', 375, 112);
          } else {
            ctx.fillStyle = '#495A6B';
            ctx.beginPath(); ctx.arc(280, 38, 28, 0, Math.PI * 2); ctx.arc(320, 32, 34, 0, Math.PI * 2); ctx.arc(365, 38, 28, 0, Math.PI * 2); ctx.fill();
            if (Math.sin(sec * 7) > -0.2) {
              ctx.strokeStyle = '#FFE45E';
              ctx.lineWidth = 4.5;
              ctx.beginPath();
              ctx.moveTo(325, 56); ctx.lineTo(306, 86); ctx.lineTo(334, 98); ctx.lineTo(312, 146);
              ctx.stroke();
            }
            ctx.fillStyle = '#FFE45E';
            ctx.font = '800 13.5px Nunito, sans-serif'; ctx.textAlign = 'center';
            ctx.fillText('⚡ Yağışlı ve Yüksek Enerjili Havada HAVA İLETKEN OLABİLİR (Şimşek / Yıldırım)!', 375, 165);
          }
          return true;
        });
      } else {
        vbox.innerHTML =
          '<div class="u5-card-grid-4">' +
            '<div class="u5-daily-card is-active"><span class="u5-daily-card__icon">🧤</span><strong>Yalıtkan Eldiven</strong><small>Kauçuk yapısıyla elleri elektrik çarpmasından korur.</small></div>' +
            '<div class="u5-daily-card is-active"><span class="u5-daily-card__icon">🥾</span><strong>Yalıtkan Ayakkabı</strong><small>Kalın lastik taban toprağa akım geçmesini engeller.</small></div>' +
            '<div class="u5-daily-card is-active"><span class="u5-daily-card__icon">🟩</span><strong>İzole Halı</strong><small>Elektrik panosu önünde ayak altına serilen yalıtkan paspas.</small></div>' +
            '<div class="u5-daily-card is-active"><span class="u5-daily-card__icon">🔧</span><strong>Yalıtkan Saplı Alet</strong><small>Pense ve tornavidanın tutma yeri kalın plastikle kaplıdır.</small></div>' +
          '</div>' +
          '<p style="margin:8px 0 0;font-size:0.84rem;">Elektrik direklerinde ve yüksek gerilim hatlarında çalışan teknisyenler <strong>yalıtkan eldiven, yalıtkan ayakkabı, baret ve izole halı</strong> olmadan asla müdahale etmezler!</p>';
      }
    }

    container.querySelectorAll('[data-w27-v]').forEach(function (b) {
      b.addEventListener('click', function () { tab = b.getAttribute('data-w27-v'); renderTab(); });
    });
    renderTab();
  }

  // ==========================================================================
  // HAFTA 27 — DENEY: İletkenlik Dart Oyunu & Elektrik Güvenliği Simülatörü
  // ==========================================================================
  function mountWeek27Lab(container, opts) {
    if (!container) return;
    const labId = 'u67_w27_dart_safety';
    let subTab = 'dart';

    const TARGETS = [
      { key: 'ki', label: 'Katı İletken' },
      { key: 'si', label: 'Sıvı İletken' },
      { key: 'ky', label: 'Katı Yalıtkan' },
      { key: 'sy', label: 'Sıvı Yalıtkan' }
    ];
    const SLICES = [
      { id: 'bakir', name: 'Bakır Tel', cat: 'ki' },
      { id: 'tuzlu', name: 'Tuzlu Su', cat: 'si' },
      { id: 'plastik', name: 'Plastik', cat: 'ky' },
      { id: 'sekerli', name: 'Şekerli Su', cat: 'sy' },
      { id: 'demir', name: 'Demir Vida', cat: 'ki' },
      { id: 'limon', name: 'Limon Suyu', cat: 'si' },
      { id: 'cam', name: 'Cam', cat: 'ky' },
      { id: 'kolonya', name: 'Kolonya', cat: 'sy' }
    ];
    let targetIdx = 0;
    let dartScore = 0;
    let dartHits = {};
    let dartMsg = 'Hedef kategorideki doğru dart dilimine tıkla ve isabet ettir!';

    const SCENARIOS = [
      {
        id: 'wet', title: '1. Islak Elle Priz / Saç Kurutma Makinesi',
        desc: 'Banyodan yeni çıktın, ellerin ıslak ve prize fiş takmak istiyorsun.',
        options: ['Hemen ıslak elle fişi takarım', 'Ellerimi iyice kurulayıp plastik tutma yerinden takarım', 'Prize metal çatal değdiririm'],
        correct: 1, explain: 'Musluk suyu iletken olduğu için ıslak elle elektrikli aletlere dokunmak çarpılma riski taşır!'
      },
      {
        id: 'wire', title: '2. Yalıtkanı Soyulmuş Çıplak Kablo',
        desc: 'Ütünün kablosundaki plastik kılıf soyulmuş ve bakır teller görünüyor.',
        options: ['Çıplak elle tutup bantlamaya çalışırım', 'Fişi çekip yetkili bir yetişkine / elektrikçiye tamir ettiririm', 'Üzerine su dökerim'],
        correct: 1, explain: 'Plastik yalıtkanı yıpranmış kablolar asla çıplak elle tutulmamalı ve prizde bırakılmamalıdır.'
      },
      {
        id: 'lightning', title: '3. Gök Gürültülü Yıldırımlı Hava',
        desc: 'Açık arazide aniden şimşek çakmaya ve yağmur yağmaya başladı.',
        options: ['Tek başına duran yüksek bir ağacın altına sığınırım', 'Metal direğe sarılırım', 'Yüksek ağaç ve metal direklerden uzaklaşıp kapalı güvenli bir yapıya geçerim'],
        correct: 2, explain: 'Yağışlı havada yüksek voltajlı yıldırım havayı iletken hâle getirip sivri/yüksek noktalara düşebilir!'
      },
      {
        id: 'pole', title: '4. Yüksek Gerilim Pano Bakımı',
        desc: 'Bir elektrik teknisyeni yüksek gerilim panosunda bakım yapacak.',
        options: ['Yalıtkan eldiven, yalıtkan ayakkabı ve izole halı kullanmalı', 'Yalınayak çalışmalı', 'Islak pamuk eldiven takmalı'],
        correct: 0, explain: 'Yalıtkan eldiven, ayakkabı ve izole halı akımın insan vücudundan toprağa geçmesini engeller.'
      }
    ];
    let solvedScen = {};
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);

    function checkAward() {
      const sCount = Object.keys(solvedScen).length;
      if (!awarded && dartScore >= 4 && sCount >= 4) {
        awarded = true;
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: 'İletkenlik Dart & Güvenlik Simülatörü', xp: 35 });
        }
      }
    }

    function render() {
      checkAward();
      const sCount = Object.keys(solvedScen).length;
      const head =
        '<div class="u1-moon-mission"><div class="u1-mission-top">' +
          '<strong>🎯 Görev: Dart oyununda ≥4 isabet (' + Math.min(4, dartScore) + '/4) &amp; 4 güvenlik senaryosunu çöz (' + sCount + '/4)</strong>' +
          '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Tamamlandı (+35 XP)' : '2 Aşamalı Deney') + '</span>' +
        '</div></div>' +
        '<div class="u1-anim-stage-btns" style="margin-bottom:10px;">' +
          '<button type="button" class="u1-stage-jump' + (subTab === 'dart' ? ' is-active' : '') + '" data-w27-t="dart">1. İletkenlik Dart Oyunu (' + dartScore + ' Puan)</button>' +
          '<button type="button" class="u1-stage-jump' + (subTab === 'safety' ? ' is-active' : '') + '" data-w27-t="safety">2. Elektrik Güvenliği Senaryoları (' + sCount + '/4)</button>' +
        '</div>';

      if (subTab === 'dart') {
        const curTarget = TARGETS[targetIdx % TARGETS.length];
        container.innerHTML =
          '<div class="u1-planets-lab">' +
            head +
            '<div class="d1-bridge-box" style="margin-bottom:10px;"><h4>🎯 Sıradaki Hedef Kategori: ' + curTarget.label.toUpperCase() + '</h4><p>Aşağıdaki dart tahtasından <strong>' + curTarget.label + '</strong> olan maddeye tıkla!</p></div>' +
            '<div class="u5-card-grid-4">' +
              SLICES.map(function (sl) {
                const hit = Boolean(dartHits[sl.id]);
                return '<button type="button" class="u5-daily-card' + (hit ? ' is-active' : '') + '" data-w27-sl="' + sl.id + '">' +
                  '<span class="u5-daily-card__icon">' + (hit ? '🎯' : '⭕') + '</span>' +
                  '<strong>' + sl.name + '</strong>' +
                  '<small>' + (hit ? 'İsabetli! ✓' : 'Dart At') + '</small>' +
                '</button>';
              }).join('') +
            '</div>' +
            '<div class="fen-lab-result" style="margin-top:8px;">' + dartMsg + '</div>' +
            '<div class="fen-action-row" style="margin-top:8px;"><button type="button" class="bookmark-pill" id="w27-dart-reset">↻ Dartı Sıfırla</button></div>' +
          '</div>';

        const dartRst = container.querySelector('#w27-dart-reset');
        if (dartRst) {
          dartRst.addEventListener('click', function () {
            dartHits = {};
            dartScore = 0;
            targetIdx = 0;
            dartMsg = 'Dart sıfırlandı! Hedef kategorideki doğru dilime tıkla!';
            render();
          });
        }

        container.querySelectorAll('[data-w27-sl]').forEach(function (b) {
          b.addEventListener('click', function () {
            const id = b.getAttribute('data-w27-sl');
            const sl = SLICES.find(function (x) { return x.id === id; });
            const curTarget = TARGETS[targetIdx % TARGETS.length];
            if (sl.cat === curTarget.key) {
              if (!dartHits[id]) { dartHits[id] = true; dartScore++; }
              dartMsg = '🎯 <strong>TAM İSABET!</strong> ' + sl.name + ' bir <strong>' + curTarget.label + '</strong>dir! (+1 Puan)';
              targetIdx++;
            } else {
              dartMsg = '🌱 Iskaladın! ' + sl.name + ' bu kategoride değil — <strong>' + curTarget.label + '</strong> olan başka bir madde dene!';
            }
            render();
          });
        });
      } else {
        container.innerHTML =
          '<div class="u1-planets-lab">' +
            head +
            '<div class="u5-two-col">' +
              SCENARIOS.map(function (sc) {
                const done = Boolean(solvedScen[sc.id]);
                return (
                  '<div class="d1-subbox">' +
                    '<h4 class="fen-stage-title">' + sc.title + (done ? ' ✓' : '') + '</h4>' +
                    '<p style="font-size:0.82rem;margin:6px 0;">' + sc.desc + '</p>' +
                    '<div style="display:flex;flex-direction:column;gap:5px;">' +
                      sc.options.map(function (opt, idx) {
                        return '<button type="button" class="fen-opt-btn' + (done && idx === sc.correct ? ' is-correct' : '') + '" data-w27-sc="' + sc.id + '" data-w27-opt="' + idx + '">' + opt + '</button>';
                      }).join('') +
                    '</div>' +
                    (done ? '<div class="fen-quiz-explain" style="margin-top:6px;">✅ ' + sc.explain + '</div>' : '') +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>';

        container.querySelectorAll('[data-w27-sc]').forEach(function (b) {
          b.addEventListener('click', function () {
            const scId = b.getAttribute('data-w27-sc');
            const oIdx = Number(b.getAttribute('data-w27-opt'));
            const sc = SCENARIOS.find(function (x) { return x.id === scId; });
            if (oIdx === sc.correct) {
              solvedScen[scId] = true;
              render();
            } else {
              b.classList.add('is-wrong');
            }
          });
        });
      }

      container.querySelectorAll('[data-w27-t]').forEach(function (b) {
        b.addEventListener('click', function () { subTab = b.getAttribute('data-w27-t'); render(); });
      });
    }

    render();
  }

  // ==========================================================================
  // HAFTA 28 — KONU GÖRSELİ: Araba–Yol Benzetmesi + Filaman + Ohm (Ω)
  // ==========================================================================
  function mountWeek28Visual(container) {
    if (!container) return;
    let analogy = 'length'; // 'length' | 'width' | 'surface'
    let sec = 0;

    container.innerHTML =
      '<div class="d1-w2-visual">' +
        '<div class="d1-subbox">' +
          '<div class="fen-stage-head">' +
            '<h4 class="fen-stage-title">🚗 MEB Araba–Yol Benzetmesi (Elektriksel Direnç Faktörleri)</h4>' +
            '<div class="u1-anim-stage-btns">' +
              '<button type="button" class="u1-stage-jump is-active" data-w28-a="length">1. Kısa vs. Uzun Yol (Uzunluk)</button>' +
              '<button type="button" class="u1-stage-jump" data-w28-a="width">2. Geniş vs. Dar Yol (Kalınlık)</button>' +
              '<button type="button" class="u1-stage-jump" data-w28-a="surface">3. Asfalt vs. Toprak Yol (Cins)</button>' +
            '</div>' +
          '</div>' +
          '<canvas id="u67-w28-vcanvas" class="d1-canvas" width="740" height="215" aria-label="Araba yol direnç benzetmesi"></canvas>' +
        '</div>' +
        '<div class="d1-subbox">' +
          '<div class="u34-magnifier">' +
            '<span class="u34-mag-icon" aria-hidden="true">💡</span>' +
            '<div>' +
              '<strong>Ampul Filamanı &amp; Direnç Birimi Ohm (Ω — Georg Simon Ohm):</strong>' +
              '<p style="margin:4px 0 0;font-size:0.84rem;">Ampulün içindeki <strong>tungsten (volfram) tel</strong> çok ince ve sarmal (uzun) olduğu için direnci çok yüksektir; elektrik akımı geçerken kızarıp ışık yayar! Direncin birimi <strong>Ohm (Ω)</strong> olup Alman fizikçi <strong>Georg Simon Ohm</strong>’un anısına verilmiştir. Cins sıralaması (direnç): <strong>Gümüş &lt; Bakır &lt; Demir &lt; Nikel-Krom</strong>.</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    container.querySelectorAll('[data-w28-a]').forEach(function (b) {
      b.addEventListener('click', function () {
        analogy = b.getAttribute('data-w28-a');
        container.querySelectorAll('[data-w28-a]').forEach(function (x) {
          x.classList.toggle('is-active', x.getAttribute('data-w28-a') === analogy);
        });
      });
    });

    const canvas = container.querySelector('#u67-w28-vcanvas');
    const ctx = canvas.getContext('2d');
    let last = performance.now();

    function loop(now) {
      if (!document.body.contains(canvas)) return false;
      sec += Math.min(0.1, (now - last) / 1000);
      last = now;
      const c = tc();
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      function drawRoad(y, h, roadW, col, bumpy, label, sub, spd) {
        ctx.fillStyle = col;
        ctx.fillRect(60, y, roadW, h);
        ctx.strokeStyle = c.ink; ctx.lineWidth = 1.6;
        ctx.strokeRect(60, y, roadW, h);
        if (bumpy) {
          ctx.fillStyle = 'rgba(90,62,36,0.5)';
          for (let bx = 80; bx < 60 + roadW - 15; bx += 26) {
            ctx.beginPath(); ctx.arc(bx, y + h / 2 + ((bx % 2) * 4 - 2), 4, 0, Math.PI * 2); ctx.fill();
          }
        }
        // Araba
        const cx = 75 + ((sec * spd) % Math.max(40, roadW - 40));
        ctx.fillStyle = '#D96B27';
        ctx.fillRect(cx, y + h / 2 - 9, 28, 16);
        ctx.fillStyle = '#222';
        ctx.beginPath(); ctx.arc(cx + 6, y + h / 2 + 8, 4, 0, Math.PI * 2); ctx.arc(cx + 22, y + h / 2 + 8, 4, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = c.ink; ctx.font = '800 12.5px Nunito, sans-serif'; ctx.textAlign = 'left';
        ctx.fillText(label, 60, y - 8);
        ctx.fillStyle = c.muted; ctx.font = '700 11.5px Nunito, sans-serif';
        ctx.fillText(sub, 60, y + h + 16);
      }

      if (analogy === 'length') {
        drawRoad(34, 34, 280, '#5A636E', false, '1. KISA YOL = KISA TEL (Az Direnç → Parlak Ampul 💡)', 'Akım kısa yolu çabuk geçer.', 135);
        drawRoad(132, 34, 620, '#5A636E', false, '2. UZUN YOL = UZUN TEL (Çok Direnç → Sönük Ampul)', 'Tel uzadıkça direnç artar, akım zorlanır.', 68);
      } else if (analogy === 'width') {
        drawRoad(30, 44, 580, '#5A636E', false, '1. GENİŞ YOL = KALIN TEL (Az Direnç → Parlak Ampul 💡)', 'Kalın (geniş kesitli) telden akım rahat geçer.', 145);
        drawRoad(134, 20, 580, '#5A636E', false, '2. DAR YOL = İNCE TEL (Çok Direnç → Sönük Ampul)', 'İnce telde elektrik akımı sıkışıp zorlanır.', 62);
      } else {
        drawRoad(34, 34, 580, '#505A66', false, '1. DÜZ ASFALT = GÜMÜŞ / BAKIR (Az Direnç → Parlak Ampul 💡)', 'Bakır ve gümüş akıma çok az zorluk gösterir.', 150);
        drawRoad(132, 34, 580, '#9E7854', true, '2. ENGEBELİ TOPRAK = DEMİR / NİKEL (Çok Direnç → Sönük Ampul)', 'Demir ve nikel-kromun direnci bakırdan büyüktür.', 55);
      }

      return true;
    }
    startRaf(loop);
  }

  // ==========================================================================
  // HAFTA 28 — DENEY: 3 Değişkenli Ampul Parlaklığı Laboratuvarı
  // ==========================================================================
  function mountWeek28Lab(container, opts) {
    if (!container) return;
    const labId = 'u67_w28_resistance_lab';

    const MATS = {
      gumus: { name: 'Gümüş', rho: 1.0, col: '#D2DAE2' },
      bakir: { name: 'Bakır', rho: 1.2, col: '#C86D3B' },
      demir: { name: 'Demir', rho: 4.0, col: '#697582' },
      nikel: { name: 'Nikel', rho: 6.0, col: '#9B8F7E' }
    };

    let len = 1;    // 1, 2, 3 (L, 2L, 3L)
    let area = 2;   // 1, 2, 3 (S, 2S, 3S)
    let mat = 'bakir';
    let quizAnswer = null;
    let quizOk = false;
    let changedVars = {};
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);

    function render() {
      const m = MATS[mat];
      const ohm = (m.rho * len / area) * 10; // Ω
      const brightness = Math.max(12, Math.min(100, Math.round(110 / (1 + ohm / 14))));

      if (!awarded && Object.keys(changedVars).length >= 2 && quizOk) {
        awarded = true;
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: '3 Değişkenli Direnç & Parlaklık Laboratuvarı', xp: 35 });
        }
      }

      const c = tc();
      const wireW = 110 + len * 70;
      const wireH = 6 + area * 6;
      const haloR = 14 + brightness * 0.42;

      const svg =
        '<svg viewBox="0 0 700 205" class="u1-svg-stage" id="u67-w28-svg" data-ohm="' + ohm.toFixed(2) + '" data-bright="' + brightness + '" role="img" aria-label="3 değişkenli direnç devresi">' +
          '<rect x="0" y="0" width="700" height="205" rx="12" fill="' + c.bg + '"/>' +
          // Devre çerçevesi
          '<path d="M90,52 L590,52 L590,152 L' + (340 + wireW / 2) + ',152 M' + (340 - wireW / 2) + ',152 L90,152 L90,52" fill="none" stroke="' + c.accent + '" stroke-width="3"/>' +
          // Pil
          '<rect x="74" y="82" width="32" height="44" rx="5" fill="#55616E"/><rect x="74" y="82" width="32" height="12" rx="3" fill="#D96B27"/>' +
          // Ampul + Parlaklık Halesi
          '<circle cx="340" cy="52" r="' + haloR + '" fill="rgba(255,222,74,' + (brightness / 120).toFixed(2) + ')"/>' +
          '<circle cx="340" cy="52" r="17" fill="' + (brightness > 45 ? '#FFE46B' : '#C9B768') + '" stroke="' + c.ink + '" stroke-width="2"/>' +
          '<text x="340" y="22" text-anchor="middle" fill="' + c.ink + '" font-size="12" font-weight="800">💡 Ampul Parlaklığı: %' + brightness + '</text>' +
          // Test Teli (Uzunluk, Kalınlık, Renk dinamik!)
          '<rect x="' + (340 - wireW / 2) + '" y="' + (152 - wireH / 2) + '" width="' + wireW + '" height="' + wireH + '" rx="4" fill="' + m.col + '" stroke="' + c.ink + '" stroke-width="2"/>' +
          '<text x="340" y="186" text-anchor="middle" fill="' + c.ink + '" font-size="12.5" font-weight="800">' + m.name + ' Tel • Uzunluk: ' + len + 'L • Kesit: ' + area + 'S • Direnç: ' + ohm.toFixed(1).replace('.', ',') + ' Ω</text>' +
        '</svg>';

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission"><div class="u1-mission-top">' +
            '<strong>🎯 Görev: En az 2 değişkeni değiştirip direnci gözlemle &amp; alttaki Kontrollü Deney görevini çöz</strong>' +
            '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Tamamlandı (+35 XP)' : '3 Değişkenli Lab') + '</span>' +
          '</div></div>' +
          '<div class="u5-info-grid-3" style="margin-bottom:8px;">' +
            '<div class="d1-subbox"><strong style="font-size:0.8rem;">📏 Tel Uzunluğu:</strong><div class="u1-moon-btnrow" style="margin-top:5px;">' +
              [1, 2, 3].map(function (v) { return '<button type="button" class="bookmark-pill' + (len === v ? ' bookmark-pill--accent' : '') + '" data-w28-l="' + v + '">' + v + 'L</button>'; }).join('') +
            '</div></div>' +
            '<div class="d1-subbox"><strong style="font-size:0.8rem;">📐 Kalınlık (Kesit Alanı):</strong><div class="u1-moon-btnrow" style="margin-top:5px;">' +
              [1, 2, 3].map(function (v) { return '<button type="button" class="bookmark-pill' + (area === v ? ' bookmark-pill--accent' : '') + '" data-w28-s="' + v + '">' + v + 'S</button>'; }).join('') +
            '</div></div>' +
            '<div class="d1-subbox"><strong style="font-size:0.8rem;">🧪 İletkenin Cinsi:</strong><div class="u1-moon-btnrow" style="margin-top:5px;">' +
              Object.keys(MATS).map(function (k) { return '<button type="button" class="bookmark-pill' + (mat === k ? ' bookmark-pill--accent' : '') + '" data-w28-m="' + k + '">' + MATS[k].name + '</button>'; }).join('') +
            '</div></div>' +
          '</div>' +
          svg +
          '<div class="d1-subbox" style="margin-top:8px;">' +
            '<h4 class="fen-stage-title">🔬 Kontrollü Deney Görevi</h4>' +
            '<p style="margin:5px 0 8px;font-size:0.83rem;"><strong>Soru:</strong> Yalnızca <strong>telin uzunluğunun</strong> dirence etkisini test etmek için hangi iki teli seçmelisin?</p>' +
            '<div class="u1-moon-btnrow">' +
              '<button type="button" class="fen-opt-btn' + (quizAnswer === 0 ? ' is-wrong' : '') + '" data-w28-q="0">Bakır (L, S) ve Demir (2L, S)</button>' +
              '<button type="button" class="fen-opt-btn' + (quizOk ? ' is-correct' : '') + '" data-w28-q="1">Bakır (L, 2S) ve Bakır (3L, 2S)</button>' +
              '<button type="button" class="fen-opt-btn' + (quizAnswer === 2 ? ' is-wrong' : '') + '" data-w28-q="2">Bakır (2L, S) ve Bakır (2L, 3S)</button>' +
            '</div>' +
            (quizOk ? '<div class="fen-quiz-explain" style="margin-top:6px;">✅ Harika! Cins (Bakır) ve kalınlık (2S) sabit tutulup yalnızca uzunluk (L vs. 3L) değiştirildi!</div>' : '') +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-w28-l]').forEach(function (b) {
        b.addEventListener('click', function () { len = Number(b.getAttribute('data-w28-l')); changedVars.l = true; render(); });
      });
      container.querySelectorAll('[data-w28-s]').forEach(function (b) {
        b.addEventListener('click', function () { area = Number(b.getAttribute('data-w28-s')); changedVars.s = true; render(); });
      });
      container.querySelectorAll('[data-w28-m]').forEach(function (b) {
        b.addEventListener('click', function () { mat = b.getAttribute('data-w28-m'); changedVars.m = true; render(); });
      });
      container.querySelectorAll('[data-w28-q]').forEach(function (b) {
        b.addEventListener('click', function () {
          const idx = Number(b.getAttribute('data-w28-q'));
          quizAnswer = idx;
          if (idx === 1) quizOk = true;
          render();
        });
      });
    }

    render();
  }

  // ==========================================================================
  // HAFTA 29 — KONU GÖRSELİ: Âşık Veysel + Elektrikli Isıtıcı / Fırın Animasyonu
  // ==========================================================================
  function mountWeek29Visual(container) {
    if (!container) return;
    let powerOn = true;
    let sec = 0;

    container.innerHTML =
      '<div class="d1-w2-visual">' +
        '<div class="d1-bridge-box">' +
          '<h4>🎵 Âşık Veysel’den Fen Kodlaması: "Uzun İnce Bir Yoldayım..."</h4>' +
          '<p>Büyük halk ozanımız Âşık Veysel’in dizelerini hatırla: <strong>"Uzun ince bir yoldayım"</strong> → Bir tel hem <strong>UZUN</strong> hem de <strong>İNCE</strong> ise elektriksel direnci EN YÜKSEK olur!</p>' +
        '</div>' +
        '<div class="d1-subbox">' +
          '<div class="fen-stage-head">' +
            '<h4 class="fen-stage-title">🔥 Yüksek Dirençli Isıtıcı Tel (Fırın / Tost / Saç Kurutma) Animasyonu</h4>' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="u67-w29-pwr">⚡ Isıtıcıyı Kapat</button>' +
          '</div>' +
          '<canvas id="u67-w29-vcanvas" class="d1-canvas" width="740" height="190" aria-label="Yüksek dirençli ısıtıcı tel animasyonu"></canvas>' +
          '<div class="d1-meteor-caption">Ütü, tost makinesi, elektrikli fırın ve saç kurutma makinesinde direnci çok yüksek <strong>nikel-krom sarmal teller</strong> kullanılır; elektrik enerjisi yüksek direnç sayesinde <strong>ısı enerjisine</strong> dönüşür!</div>' +
        '</div>' +
      '</div>';

    const btn = container.querySelector('#u67-w29-pwr');
    btn.addEventListener('click', function () {
      powerOn = !powerOn;
      btn.textContent = powerOn ? '⚡ Isıtıcıyı Kapat' : '🔥 Isıtıcıyı Aç';
    });

    const canvas = container.querySelector('#u67-w29-vcanvas');
    const ctx = canvas.getContext('2d');
    let last = performance.now();

    function loop(now) {
      if (!document.body.contains(canvas)) return false;
      sec += Math.min(0.1, (now - last) / 1000);
      last = now;
      const c = tc();
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Isıtıcı gövdesi
      ctx.fillStyle = isDark() ? '#23302A' : '#DED6C1';
      ctx.strokeStyle = c.ink; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(120, 48, 500, 108, 16); ctx.fill(); ctx.stroke();

      // Sarmal nikel-krom direnç teli
      const glow = powerOn ? (0.75 + 0.25 * Math.sin(sec * 5)) : 0;
      ctx.strokeStyle = powerOn ? ('rgba(242, 92, 42,' + glow + ')') : '#7D848C';
      ctx.lineWidth = powerOn ? 7 : 5;
      ctx.beginPath();
      for (let x = 160; x <= 580; x += 12) {
        const y = 102 + Math.sin((x - 160) * 0.28) * 26;
        if (x === 160) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Yükselen ısı dalgaları
      if (powerOn) {
        ctx.strokeStyle = 'rgba(242,130,54,0.75)';
        ctx.lineWidth = 2.5;
        [210, 310, 410, 510].forEach(function (wx, i) {
          const wy = 42 - ((sec * 30 + i * 10) % 28);
          ctx.beginPath();
          ctx.moveTo(wx, wy + 18); ctx.quadraticCurveTo(wx + 8, wy + 9, wx, wy);
          ctx.stroke();
        });
      }

      ctx.fillStyle = c.ink; ctx.font = '800 12.5px Nunito, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(powerOn ? '🔥 Yüksek Dirençli Nikel-Krom Tel Kızardı → Elektrik Enerjisi Isıya Dönüşüyor!' : '❄️ Akım Kapalı — Nikel-Krom Tel Soğuk', 370, 178);

      return true;
    }
    startRaf(loop);
  }

  // ==========================================================================
  // HAFTA 29 — DENEY: Kartonla Gizlenmiş Tel Dedektifi (MEB Etkinliği)
  // ==========================================================================
  function mountWeek29Lab(container, opts) {
    if (!container) return;
    const labId = 'u67_w29_hidden_wire';

    const CASES = [
      {
        id: 'c1', title: 'Vaka 1 — Uzunluk Değişkeni',
        refDesc: 'Devre 1 (Referans): Bakır tel, 1L uzunluk, 2S kalınlık → Parlaklık: %80',
        mysteryHint: 'Devre 2 (Karton Altı): Aynı cins (Bakır) ve aynı kalınlık (2S), ama ampul daha SÖNÜK (%45) yanıyor!',
        question: 'Kartonun altında gizlenen telin uzunluğu nasıldır?',
        options: ['Referans telden daha KISA (0,5L)', 'Referans telden daha UZUN (3L)', 'Referans telle aynı uzunlukta'],
        correct: 1, reveal: '📦 Karton Kaldırıldı: 3L uzunluğunda Bakır Tel! Uzunluk arttığı için direnç arttı ve ampul sönük yandı.'
      },
      {
        id: 'c2', title: 'Vaka 2 — Kalınlık (Kesit Alanı) Değişkeni',
        refDesc: 'Devre 1 (Referans): Bakır tel, 2L uzunluk, 1S (ince) → Parlaklık: %45',
        mysteryHint: 'Devre 2 (Karton Altı): Aynı cins (Bakır) ve aynı uzunluk (2L), ama ampul ÇOK PARLAK (%88) yanıyor!',
        question: 'Kartonun altında gizlenen telin kalınlığı nasıldır?',
        options: ['Referans telden daha KALIN (3S)', 'Referans telden daha İNCE (0,5S)', 'Plastik yalıtkan tel'],
        correct: 0, reveal: '📦 Karton Kaldırıldı: 3S kalınlığında Bakır Tel! Kesit alanı arttıkça direnç azaldı ve ampul parladı.'
      },
      {
        id: 'c3', title: 'Vaka 3 — İletkenin Cinsi Değişkeni',
        refDesc: 'Devre 1 (Referans): Bakır tel, 2L, 2S → Parlaklık: %75',
        mysteryHint: 'Devre 2 (Karton Altı): Aynı uzunluk (2L) ve aynı kalınlık (2S), ama ampul çok SÖNÜK (%25) yanıyor!',
        question: 'Kartonun altında gizlenen tel hangi cins olabilir?',
        options: ['Gümüş (direnci bakırdan düşük)', 'Nikel-Krom (direnci bakırdan çok yüksek)', 'Aynı Bakır tel'],
        correct: 1, reveal: '📦 Karton Kaldırıldı: Nikel-Krom Tel! Direnci bakırdan yüksek olduğu için parlaklık belirgin biçimde düştü.'
      }
    ];

    let curIdx = 0;
    let solved = {};
    let wrongMsg = '';
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);

    function render() {
      const sCount = Object.keys(solved).length;
      if (!awarded && sCount >= 3) {
        awarded = true;
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: 'Kartonla Gizlenmiş Tel Dedektifi', xp: 35 });
        }
      }
      const cur = CASES[curIdx];
      const isSolved = Boolean(solved[cur.id]);
      const c = tc();

      const b1 = curIdx === 0 ? 80 : (curIdx === 1 ? 45 : 75);
      const b2 = curIdx === 0 ? 45 : (curIdx === 1 ? 88 : 25);

      const svg =
        '<svg viewBox="0 0 700 180" class="u1-svg-stage" role="img" aria-label="Kartonla gizlenmiş tel karşılaştırması">' +
          '<rect x="0" y="0" width="700" height="180" rx="12" fill="' + c.bg + '"/>' +
          // Devre 1
          '<rect x="20" y="16" width="315" height="148" rx="10" fill="' + c.bgSoft + '" stroke="' + c.border + '"/>' +
          '<circle cx="177" cy="56" r="' + (12 + b1 * 0.25) + '" fill="rgba(255,222,74,' + (b1 / 110).toFixed(2) + ')"/>' +
          '<circle cx="177" cy="56" r="14" fill="#FFE46B" stroke="' + c.ink + '" stroke-width="2"/>' +
          '<rect x="112" y="114" width="130" height="12" rx="4" fill="#C86D3B" stroke="' + c.ink + '"/>' +
          '<text x="177" y="148" text-anchor="middle" fill="' + c.ink + '" font-size="11.5" font-weight="800">Devre 1 (Referans • Parlaklık: %' + b1 + ')</text>' +
          // Devre 2 (Karton kutulu!)
          '<rect x="365" y="16" width="315" height="148" rx="10" fill="' + c.bgSoft + '" stroke="' + c.border + '"/>' +
          '<circle cx="522" cy="56" r="' + (12 + b2 * 0.25) + '" fill="rgba(255,222,74,' + (b2 / 110).toFixed(2) + ')"/>' +
          '<circle cx="522" cy="56" r="14" fill="' + (b2 > 60 ? '#FFE46B' : '#C9B768') + '" stroke="' + c.ink + '" stroke-width="2"/>' +
          (isSolved
            ? '<rect x="' + (curIdx === 0 ? 412 : 457) + '" y="' + (curIdx === 1 ? 106 : 114) + '" width="' + (curIdx === 0 ? 220 : 130) + '" height="' + (curIdx === 1 ? 24 : 12) + '" rx="4" fill="' + (curIdx === 2 ? '#8E8478' : '#C86D3B') + '" stroke="' + c.ink + '"/>'
            : '<rect x="432" y="96" width="180" height="44" rx="8" fill="#B58852" stroke="' + c.ink + '" stroke-width="2"/><text x="522" y="123" text-anchor="middle" fill="#FFFDF7" font-size="12" font-weight="800">📦 KARTONLA GİZLİ TEL</text>') +
          '<text x="522" y="154" text-anchor="middle" fill="' + c.ink + '" font-size="11.5" font-weight="800">Devre 2 (Gizli • Parlaklık: %' + b2 + ')</text>' +
        '</svg>';

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission"><div class="u1-mission-top">' +
            '<strong>🎯 Görev: 3 gizli tel vakasının tamamını doğru tahmin edip kartonu kaldır (' + sCount + ' / 3)</strong>' +
            '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Tamamlandı (+35 XP)' : 'Tel Dedektifi') + '</span>' +
          '</div></div>' +
          '<div class="u1-anim-stage-btns" style="margin-bottom:8px;">' +
            CASES.map(function (cs, idx) {
              return '<button type="button" class="u1-stage-jump' + (idx === curIdx ? ' is-active' : '') + '" data-w29-c="' + idx + '">' + cs.title + (solved[cs.id] ? ' ✓' : '') + '</button>';
            }).join('') +
          '</div>' +
          svg +
          '<div class="d1-subbox" style="margin-top:8px;">' +
            '<p style="margin:0 0 4px;font-size:0.83rem;"><strong>' + cur.refDesc + '</strong></p>' +
            '<p style="margin:0 0 8px;font-size:0.83rem;">' + cur.mysteryHint + '</p>' +
            '<p style="margin:0 0 8px;font-size:0.86rem;"><strong>🔍 ' + cur.question + '</strong></p>' +
            '<div style="display:flex;flex-direction:column;gap:6px;">' +
              cur.options.map(function (opt, idx) {
                return '<button type="button" class="fen-opt-btn' + (isSolved && idx === cur.correct ? ' is-correct' : '') + '" data-w29-o="' + idx + '"' + (isSolved ? ' disabled' : '') + '>' + opt + '</button>';
              }).join('') +
            '</div>' +
            (isSolved ? '<div class="fen-lab-result" style="margin-top:8px;">' + cur.reveal + '</div>' : (wrongMsg ? '<div class="fen-quiz-explain is-warm-fix" style="margin-top:8px;">' + wrongMsg + '</div>' : '')) +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-w29-c]').forEach(function (b) {
        b.addEventListener('click', function () { curIdx = Number(b.getAttribute('data-w29-c')); wrongMsg = ''; render(); });
      });
      container.querySelectorAll('[data-w29-o]').forEach(function (b) {
        b.addEventListener('click', function () {
          const oIdx = Number(b.getAttribute('data-w29-o'));
          if (oIdx === cur.correct) { solved[cur.id] = true; wrongMsg = ''; }
          else { wrongMsg = '🌱 Ampul parlaklığı ile direncin TERS ORANTILI olduğunu (direnç artarsa parlaklık azalır) düşünerek tekrar dene!'; }
          render();
        });
      });
    }

    render();
  }

  // ==========================================================================
  // HAFTA 30 — KONU GÖRSELİ: Reosta 1/2 Yönü + Kullanım Alanları + Çağını Aşanlar
  // ==========================================================================
  function mountWeek30Visual(container) {
    if (!container) return;
    let dirMode = 'left'; // 'left' (1 yönü: kısa tel, az direnç, parlak) | 'right' (2 yönü: uzun tel, çok direnç, sönük)

    container.innerHTML =
      '<div class="d1-w2-visual">' +
        '<div class="d1-subbox">' +
          '<div class="fen-stage-head">' +
            '<h4 class="fen-stage-title">🎚️ Reosta Sürgü Yönü &amp; Parlaklık İlişkisi</h4>' +
            '<div class="u1-anim-stage-btns">' +
              '<button type="button" class="u1-stage-jump is-active" data-w30-d="left">⬅️ 1 Yönü (Kısa Tel → Az Direnç → PARLAK 💡)</button>' +
              '<button type="button" class="u1-stage-jump" data-w30-d="right">➡️ 2 Yönü (Uzun Tel → Çok Direnç → SÖNÜK)</button>' +
            '</div>' +
          '</div>' +
          '<div id="u67-w30-vsvg"></div>' +
        '</div>' +
        '<div class="d1-subbox">' +
          '<h4 class="fen-stage-title" style="margin-bottom:6px;">🏠 Reosta Kullanım Alanları &amp; 🌟 6. Ünite Çağını Aşanlar</h4>' +
          '<div class="u5-card-grid-4">' +
            '<div class="u5-daily-card is-active"><span class="u5-daily-card__icon">📻</span><strong>Radyo / Ses Ayarı</strong><small>Reosta akımı değiştirerek sesi açıp kısar.</small></div>' +
            '<div class="u5-daily-card is-active"><span class="u5-daily-card__icon">♨️</span><strong>Ütü &amp; Fırın</strong><small>Sıcaklık ayarı için direnç kontrol edilir.</small></div>' +
            '<div class="u5-daily-card is-active"><span class="u5-daily-card__icon">💡</span><strong>Edison &amp; Tesla</strong><small>Edison uzun ömürlü ampulü, Tesla alternatif akımı (AC) geliştirdi.</small></div>' +
            '<div class="u5-daily-card is-active"><span class="u5-daily-card__icon">🇹🇷</span><strong>Emin Kalmuk &amp; Fuat Külünk</strong><small>Türkiye’de elektrik mühendisliği eğitiminin kurucu öncüleri.</small></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    function renderSvg() {
      const c = tc();
      const shortPath = dirMode === 'left';
      const sliderX = shortPath ? 210 : 470;
      const haloR = shortPath ? 38 : 18;
      container.querySelector('#u67-w30-vsvg').innerHTML =
        '<svg viewBox="0 0 700 185" class="u1-svg-stage" role="img" aria-label="Reosta yön animasyonu">' +
          '<rect x="0" y="0" width="700" height="185" rx="12" fill="' + c.bg + '"/>' +
          // Kapalı devre bağlantıları (Pil → Bobin sol ucu → Aktif tel → Sürgü → Ampul → Pil)
          '<path d="M74,108 L140,108 M' + sliderX + ',74 L' + sliderX + ',38 L610,38 L610,68 M610,100 L610,148 L74,148 L74,126" fill="none" stroke="' + c.accent + '" stroke-width="3"/>' +
          // Pil
          '<rect x="56" y="88" width="36" height="40" rx="5" fill="#55616E"/><rect x="56" y="88" width="36" height="12" rx="3" fill="#D96B27"/>' +
          '<text x="74" y="117" text-anchor="middle" fill="#FFFDF7" font-size="10" font-weight="800">PİL</text>' +
          // Bobin
          '<rect x="140" y="96" width="380" height="24" rx="8" fill="#8C7E6A" stroke="' + c.ink + '" stroke-width="2"/>' +
          // Aktif akım geçen tel (soldan sürgüye kadar parlak turuncu!)
          '<rect x="140" y="96" width="' + (sliderX - 140) + '" height="24" rx="8" fill="#F2994A"/>' +
          // Sürgü oku
          '<polygon points="' + sliderX + ',94 ' + (sliderX - 10) + ',74 ' + (sliderX + 10) + ',74" fill="' + c.danger + '"/>' +
          '<text x="' + sliderX + '" y="28" text-anchor="middle" fill="' + c.ink + '" font-size="11.5" font-weight="800">Sürgü (' + (shortPath ? '1 Yönü' : '2 Yönü') + ')</text>' +
          // Ampul
          '<circle cx="610" cy="84" r="' + haloR + '" fill="rgba(255,224,70,' + (shortPath ? '0.88' : '0.32') + ')"/>' +
          '<circle cx="610" cy="84" r="16" fill="' + (shortPath ? '#FFE46B' : '#BFA95E') + '" stroke="' + c.ink + '" stroke-width="2"/>' +
          '<text x="350" y="172" text-anchor="middle" fill="' + c.ink + '" font-size="12" font-weight="800">' +
            (shortPath ? '⬅️ 1 Yönüne Çekildi: Akımın geçtiği tel KISALDI → Direnç AZALDI → Ampul PARLAK YANDI!' : '➡️ 2 Yönüne Çekildi: Akımın geçtiği tel UZADI → Direnç ARTTI → Ampul SÖNÜK YANDI!') +
          '</text>' +
        '</svg>';
      container.querySelectorAll('[data-w30-d]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-w30-d') === dirMode);
      });
    }

    container.querySelectorAll('[data-w30-d]').forEach(function (b) {
      b.addEventListener('click', function () { dirMode = b.getAttribute('data-w30-d'); renderSvg(); });
    });
    renderSvg();
  }

  // ==========================================================================
  // HAFTA 30 — DENEY: Canlı Sürgülü Reosta Laboratuvarı + Hedef Parlaklık Görevi
  // ==========================================================================
  function mountWeek30Lab(container, opts) {
    if (!container) return;
    const labId = 'u67_w30_rheostat_lab';
    let pos = 50; // 10..100 (akım geçen tel uzunluğu %)
    const TARGETS = [
      { id: 'K', label: 'K Konumu (Parlak: %75–%90)', minB: 75, maxB: 92 },
      { id: 'L', label: 'L Konumu (En Parlak: ≥%92)', minB: 92, maxB: 100 },
      { id: 'M', label: 'M Konumu (Sönük: ≤%35)', minB: 0, maxB: 35 }
    ];
    let locked = {};
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);

    function calcVals(p) {
      const ohm = Math.round(p * 0.6); // 6 Ω (pos=10) .. 60 Ω (pos=100) — tam doğrusal artış
      // Aktif tel uzunluğu arttıkça parlaklık kesintisiz ve kesin olarak azalır (%100 → %16)
      const bright = Math.max(15, Math.min(100, Math.round(100 - ((p - 10) / 90) * 84)));
      return { ohm: ohm, bright: bright };
    }

    container.innerHTML =
      '<div class="u1-planets-lab">' +
        '<div class="u1-moon-mission"><div class="u1-mission-top">' +
          '<strong id="u67-w30-mission">🎯 Görev: Sürgüyü kaydırarak K, L ve M hedef parlaklıklarının üçünü de yakala (0 / 3)</strong>' +
          '<span class="fen-unit-badge" id="u67-w30-badge">Reosta Görevi</span>' +
        '</div></div>' +
        '<div class="u5-slider-panel">' +
          '<div class="u5-slider-row"><label for="u67-w30-sl"><strong>🎚️ Reosta Sürgüsü (Sola = Kısa Tel / Sağa = Uzun Tel):</strong></label><strong class="u5-big-val" id="u67-w30-val"></strong></div>' +
          '<input type="range" id="u67-w30-sl" class="audio-slider" min="10" max="100" value="' + pos + '">' +
        '</div>' +
        '<div id="u67-w30-svg-host"></div>' +
        '<div class="u5-info-grid-3" id="u67-w30-targets" style="margin-top:8px;"></div>' +
      '</div>';

    const sl = container.querySelector('#u67-w30-sl');
    const valEl = container.querySelector('#u67-w30-val');
    const svgHost = container.querySelector('#u67-w30-svg-host');
    const targetsEl = container.querySelector('#u67-w30-targets');
    const missionEl = container.querySelector('#u67-w30-mission');
    const badgeEl = container.querySelector('#u67-w30-badge');

    function updateReosta() {
      const v = calcVals(pos);
      const lCount = Object.keys(locked).length;
      if (!awarded && lCount >= 3) {
        awarded = true;
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: 'Canlı Sürgülü Reosta Laboratuvarı', xp: 35 });
        }
      }
      const c = tc();
      const coilX = 88;
      const coilW = 310;
      const activeW = Math.round((pos / 100) * coilW);
      const slideX = coilX + activeW;

      missionEl.textContent = '🎯 Görev: Sürgüyü kaydırarak K, L ve M hedef parlaklıklarının üçünü de yakala (' + lCount + ' / 3)';
      badgeEl.className = 'fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '');
      badgeEl.textContent = awarded ? '✓ Tamamlandı (+35 XP)' : 'Reosta Görevi';
      valEl.textContent = v.ohm + ' Ω • Parlaklık %' + v.bright;

      svgHost.innerHTML =
        '<svg viewBox="0 0 700 212" class="u1-svg-stage" id="u67-w30-svg" data-pos="' + pos + '" data-ohm="' + v.ohm + '" data-bright="' + v.bright + '" role="img" aria-label="Sürgülü reosta laboratuvarı">' +
          '<rect x="0" y="0" width="700" height="212" rx="12" fill="' + c.bg + '"/>' +
          // Kapalı elektrik devresi kabloları (Pil → Bobin sol ucu → Sürgü → Ampul → Pil)
          '<path d="M40,115 L' + coilX + ',115 M' + slideX + ',76 L' + slideX + ',34 L486,34 L486,78 M486,114 L486,172 L40,172 L40,136" fill="none" stroke="' + c.accent + '" stroke-width="3"/>' +
          // Pil
          '<rect x="22" y="96" width="36" height="40" rx="5" fill="#55616E"/><rect x="22" y="96" width="36" height="12" rx="3" fill="#D96B27"/>' +
          '<text x="40" y="125" text-anchor="middle" fill="#FFFDF7" font-size="10" font-weight="800">PİL</text>' +
          // Reosta bobini ve aktif akım yolu
          '<rect x="' + coilX + '" y="102" width="' + coilW + '" height="26" rx="8" fill="#7D7568" stroke="' + c.ink + '" stroke-width="2"/>' +
          '<rect x="' + coilX + '" y="102" width="' + activeW + '" height="26" rx="8" fill="#F2994A"/>' +
          '<polygon points="' + slideX + ',100 ' + (slideX - 10) + ',76 ' + (slideX + 10) + ',76" fill="' + c.danger + '"/>' +
          '<text x="' + (coilX + coilW / 2) + '" y="152" text-anchor="middle" fill="' + c.ink + '" font-size="12" font-weight="800">Aktif Tel Uzunluğu: %' + pos + ' • Direnç: ' + v.ohm + ' Ω</text>' +
          // Ampul
          '<circle cx="486" cy="96" r="' + (14 + v.bright * 0.36) + '" fill="rgba(255,224,74,' + (v.bright / 115).toFixed(2) + ')"/>' +
          '<circle cx="486" cy="96" r="18" fill="' + (v.bright > 50 ? '#FFE46B' : '#BFA85E') + '" stroke="' + c.ink + '" stroke-width="2"/>' +
          '<text x="486" y="152" text-anchor="middle" fill="' + c.ink + '" font-size="12" font-weight="800">💡 %' + v.bright + '</text>' +
          // Parlaklık çubuk grafiği
          '<rect x="570" y="34" width="94" height="122" rx="8" fill="' + c.bgSoft + '" stroke="' + c.border + '"/>' +
          '<rect x="597" y="' + (146 - v.bright) + '" width="40" height="' + v.bright + '" rx="5" fill="' + c.accent + '"/>' +
          '<text x="617" y="176" text-anchor="middle" fill="' + c.ink + '" font-size="11" font-weight="800">Parlaklık Grafiği</text>' +
        '</svg>';

      targetsEl.innerHTML = TARGETS.map(function (t) {
        const hit = v.bright >= t.minB && v.bright <= t.maxB;
        const isDone = Boolean(locked[t.id]);
        return (
          '<div class="u5-info-card">' +
            '<strong>' + t.label + (isDone ? ' ✓' : '') + '</strong>' +
            '<div style="margin-top:6px;"><button type="button" class="bookmark-pill' + (isDone || hit ? ' bookmark-pill--accent' : '') + '" data-w30-lock="' + t.id + '"' + (isDone ? ' disabled' : '') + '>' + (isDone ? '✓ Yakalandı!' : (hit ? '🎯 Şimdi Kilitle!' : 'Sürgüyü Ayarla')) + '</button></div>' +
          '</div>'
        );
      }).join('');

      targetsEl.querySelectorAll('[data-w30-lock]').forEach(function (b) {
        b.addEventListener('click', function () {
          const id = b.getAttribute('data-w30-lock');
          const t = TARGETS.find(function (x) { return x.id === id; });
          const cur = calcVals(pos);
          if (cur.bright >= t.minB && cur.bright <= t.maxB) {
            locked[id] = true;
            updateReosta();
          }
        });
      });
    }

    sl.addEventListener('input', function () { pos = Number(sl.value); updateReosta(); });
    updateReosta();
  }

  // ==========================================================================
  // HAFTA 31 — KONU GÖRSELİ: Tür→Habitat→Ekosistem→Biyoçeşitlilik + Yeşil Vadi + 1539 Kanunu
  // ==========================================================================
  function mountWeek31Visual(container) {
    if (!container) return;
    let beesLow = false;

    function render() {
      const flowerPct = beesLow ? 25 : 95;
      const fruitPct = beesLow ? 20 : 92;
      const honeyPct = beesLow ? 10 : 96;

      container.innerHTML =
        '<div class="d1-w2-visual">' +
          '<div class="d1-subbox">' +
            '<h4 class="fen-stage-title" style="margin-bottom:8px;">🌿 İç İçe Ekoloji Hiyerarşisi: Tür → Habitat → Ekosistem → Biyoçeşitlilik</h4>' +
            '<div class="u5-card-grid-4">' +
              '<div class="u5-daily-card is-active"><span class="u5-daily-card__icon">🐟</span><strong>1. Tür</strong><small>Ortak özellikli, verimli yavru verebilen canlılar (Örn: Hamsi).</small></div>' +
              '<div class="u5-daily-card is-active"><span class="u5-daily-card__icon">🌊</span><strong>2. Habitat</strong><small>Canlının doğal yaşam adresi (Örn: Hamsinin habitatı Karadeniz).</small></div>' +
              '<div class="u5-daily-card is-active"><span class="u5-daily-card__icon">🌲</span><strong>3. Ekosistem</strong><small>Canlı + cansız (su, toprak, hava, ışık) varlıkların etkileşimi (Orman).</small></div>' +
              '<div class="u5-daily-card is-active"><span class="u5-daily-card__icon">🌍</span><strong>4. Biyoçeşitlilik</strong><small>Bir bölgedeki tüm canlı türlerinin çeşitliliği ve zenginliği.</small></div>' +
            '</div>' +
          '</div>' +
          '<div class="d1-subbox">' +
            '<div class="fen-stage-head">' +
              '<h4 class="fen-stage-title">🐝 "Yeşil Vadi Köyü" Zincirleme Etki Animasyonu</h4>' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="u67-w31-bee">' + (beesLow ? '🐝 Arıları Geri Getir' : '⚠️ Köyde Arılar Azalırsa Ne Olur?') + '</button>' +
            '</div>' +
            '<div class="u5-info-grid-3" style="margin-top:8px;">' +
              '<div class="u5-info-card"><strong>🌸 Çiçeklenme (Tozlaşma)</strong><p style="font-size:1.1rem;font-weight:800;">%' + flowerPct + '</p></div>' +
              '<div class="u5-info-card"><strong>🍎 Meyve &amp; Sebze Üretimi</strong><p style="font-size:1.1rem;font-weight:800;">%' + fruitPct + '</p></div>' +
              '<div class="u5-info-card"><strong>🍯 Bal &amp; Geçim Kaynağı</strong><p style="font-size:1.1rem;font-weight:800;">%' + honeyPct + '</p></div>' +
            '</div>' +
            '<div class="d1-bridge-box" style="margin-top:8px;"><h4>📜 Tarihten Çevre Bilinci — 1539 Kanuni Sultan Süleyman Kanunu</h4><p>Kanuni Sultan Süleyman tarafından <strong>1539</strong> yılında çıkarılan düzenleme, su kaynaklarının, sokakların ve doğanın temiz tutulmasını emreden tarihteki ilk çevre koruma kanunlarından biridir!</p></div>' +
          '</div>' +
        '</div>';

      container.querySelector('#u67-w31-bee').addEventListener('click', function () {
        beesLow = !beesLow;
        render();
      });
    }

    render();
  }

  // ==========================================================================
  // HAFTA 31 — DENEY: Ekosistem Zinciri & Habitat Eşleştirme Simülatörü
  // ==========================================================================
  function mountWeek31Lab(container, opts) {
    if (!container) return;
    const labId = 'u67_w31_ecosystem_sim';
    let bees = 80, trees = 80, water = 80;
    let simTouched = false;
    let matchDone = false;
    let matchMsg = '';
    let picks = { tur: '', hab: '', eko: '', bio: '' };
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);

    container.innerHTML =
      '<div class="u1-planets-lab">' +
        '<div class="u1-moon-mission"><div class="u1-mission-top">' +
          '<strong>🎯 Görev: Ekosistem unsurlarını değiştirip etkisini gözlemle &amp; alttaki 4 kavramı eşleştir</strong>' +
          '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '" id="w31-badge">' + (awarded ? '✓ Tamamlandı (+35 XP)' : 'Ekosistem Lab') + '</span>' +
        '</div></div>' +
        '<div class="u5-info-grid-3" style="margin-bottom:8px;">' +
          '<div class="u5-slider-panel"><div class="u5-slider-row"><strong>🐝 Arı Nüfusu</strong><span class="u5-big-val" id="w31-b-val">%80</span></div><input type="range" id="w31-b" class="audio-slider" min="0" max="100" value="80"></div>' +
          '<div class="u5-slider-panel"><div class="u5-slider-row"><strong>🌲 Ağaç Yoğunluğu</strong><span class="u5-big-val" id="w31-t-val">%80</span></div><input type="range" id="w31-t" class="audio-slider" min="0" max="100" value="80"></div>' +
          '<div class="u5-slider-panel"><div class="u5-slider-row"><strong>💧 Su Temizliği</strong><span class="u5-big-val" id="w31-w-val">%80</span></div><input type="range" id="w31-w" class="audio-slider" min="0" max="100" value="80"></div>' +
        '</div>' +
        '<div class="u5-info-grid-3" style="margin-bottom:10px;">' +
          '<div class="u5-info-card"><strong>🌸 Çiçek &amp; Tarım Verimi</strong><p id="w31-plant" style="font-size:1.15rem;font-weight:800;">%80</p></div>' +
          '<div class="u5-info-card"><strong>🦌 Yaban Hayatı Dengesi</strong><p id="w31-animal" style="font-size:1.15rem;font-weight:800;">%80</p></div>' +
          '<div class="u5-info-card"><strong>🏡 İnsan Yaşam Kalitesi</strong><p id="w31-human" style="font-size:1.15rem;font-weight:800;">%80</p></div>' +
        '</div>' +
        '<div class="d1-subbox">' +
          '<h4 class="fen-stage-title" style="margin-bottom:8px;">🧩 Kavram – Örnek Eşleştirmesi</h4>' +
          '<div class="u5-two-col">' +
            '<label class="u5-guess-box"><strong>Hamsi balığı:</strong><select class="fen-input" data-w31-p="tur"><option value="">Seç...</option><option value="tur">Tür</option><option value="hab">Habitat</option><option value="eko">Ekosistem</option></select></label>' +
            '<label class="u5-guess-box"><strong>Hamsinin yaşadığı Karadeniz:</strong><select class="fen-input" data-w31-p="hab"><option value="">Seç...</option><option value="tur">Tür</option><option value="hab">Habitat</option><option value="eko">Ekosistem</option></select></label>' +
            '<label class="u5-guess-box"><strong>Ormandaki canlı + cansız varlıklar:</strong><select class="fen-input" data-w31-p="eko"><option value="">Seç...</option><option value="eko">Ekosistem</option><option value="bio">Biyoçeşitlilik</option></select></label>' +
            '<label class="u5-guess-box"><strong>Bir bölgedeki tüm tür zenginliği:</strong><select class="fen-input" data-w31-p="bio"><option value="">Seç...</option><option value="eko">Ekosistem</option><option value="bio">Biyoçeşitlilik</option></select></label>' +
          '</div>' +
          '<div class="fen-action-row"><button type="button" class="bookmark-pill bookmark-pill--accent" id="w31-chk">✓ Eşleştirmeyi Kontrol Et</button></div>' +
          '<div id="w31-msg-host"></div>' +
        '</div>' +
      '</div>';

    const badgeEl = container.querySelector('#w31-badge');
    const bVal = container.querySelector('#w31-b-val');
    const tVal = container.querySelector('#w31-t-val');
    const wVal = container.querySelector('#w31-w-val');
    const pEl = container.querySelector('#w31-plant');
    const aEl = container.querySelector('#w31-animal');
    const hEl = container.querySelector('#w31-human');
    const msgHost = container.querySelector('#w31-msg-host');

    function updateEco() {
      const plantScore = Math.round(bees * 0.55 + trees * 0.25 + water * 0.2);
      const animalScore = Math.round(trees * 0.45 + water * 0.35 + bees * 0.2);
      const humanScore = Math.round((plantScore + animalScore + water) / 3);

      bVal.textContent = '%' + bees;
      tVal.textContent = '%' + trees;
      wVal.textContent = '%' + water;
      pEl.textContent = '%' + plantScore;
      aEl.textContent = '%' + animalScore;
      hEl.textContent = '%' + humanScore;

      if (!awarded && simTouched && matchDone) {
        awarded = true;
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: 'Ekosistem Zinciri & Habitat Simülatörü', xp: 35 });
        }
      }
      badgeEl.className = 'fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '');
      badgeEl.textContent = awarded ? '✓ Tamamlandı (+35 XP)' : 'Ekosistem Lab';
      msgHost.innerHTML = matchMsg
        ? '<div class="' + (matchDone ? 'fen-lab-result' : 'fen-quiz-explain is-warm-fix') + '" style="margin-top:8px;">' + matchMsg + '</div>'
        : '';
    }

    container.querySelector('#w31-b').addEventListener('input', function (e) { bees = Number(e.target.value); simTouched = true; updateEco(); });
    container.querySelector('#w31-t').addEventListener('input', function (e) { trees = Number(e.target.value); simTouched = true; updateEco(); });
    container.querySelector('#w31-w').addEventListener('input', function (e) { water = Number(e.target.value); simTouched = true; updateEco(); });
    container.querySelectorAll('[data-w31-p]').forEach(function (s) {
      s.addEventListener('change', function () { picks[s.getAttribute('data-w31-p')] = s.value; });
    });
    container.querySelector('#w31-chk').addEventListener('click', function () {
      const correctCount =
        (picks.tur === 'tur' ? 1 : 0) +
        (picks.hab === 'hab' ? 1 : 0) +
        (picks.eko === 'eko' ? 1 : 0) +
        (picks.bio === 'bio' ? 1 : 0);
      if (correctCount === 4) {
        matchDone = true;
        matchMsg = '🌟 Tebrikler! Tür, Habitat, Ekosistem ve Biyoçeşitlilik kavramlarını tam doğru eşleştirdin!';
      } else {
        matchDone = false;
        matchMsg = '🌱 ' + correctCount + ' / 4 doğru! İpucu: Hamsi → Tür, Karadeniz → Habitat (yaşam adresi), Canlı+Cansız → Ekosistem, Tüm tür zenginliği → Biyoçeşitlilik.';
      }
      updateEco();
    });

    updateEco();
  }

  // ==========================================================================
  // HAFTA 32 — KONU GÖRSELİ: Türkiye'nin Endemik Canlıları Vitrini
  // ==========================================================================
  function mountWeek32Visual(container) {
    if (!container) return;
    let tab = 'animals';

    const ANIMALS = [
      { icon: '🐓', name: 'Denizli Horozu', info: 'Uzun ve gür ötüşüyle ünlü Denizli’ye özgü endemik ırk.' },
      { icon: '🐱', name: 'Van Kedisi', info: 'Bir gözü mavi bir gözü kehribar, yüzmeyi seven Van endemiği.' },
      { icon: '🐐', name: 'Ankara Keçisi', info: 'Parlak ve değerli tiftik yünüyle tanınan Anadolu endemiği.' },
      { icon: '🐕', name: 'Kangal Köpeği', info: 'Sivas yöresine özgü güçlü ve sadık sürü koruma köpeği.' },
      { icon: '🐟', name: 'İnci Kefali', info: 'Van Gölü’nün sodalı sularında yaşayan, akıntıya karşı uçan tek balık!' },
      { icon: '🦊', name: 'Türk Tazısı, Çizgili Sırtlan & Turna', info: 'Anadolu coğrafyasının nadir ve korunması gereken hayvan zenginliği.' }
    ];
    const PLANTS = [
      { icon: '❄️', name: 'Kardelen', info: 'Kar erirken açan, ilaç ham maddesi olarak da değerli soğanlı bitki.' },
      { icon: '🌷', name: 'Ters Lale', info: 'Doğu Anadolu’nun "Ağlayan Gelin" olarak bilinen nadir endemik çiçeği.' },
      { icon: '🌳', name: 'Sığla / Günlük Ağacı', info: 'Muğla Köyceğiz çevresinde yetişen, parfüm ve ilaçta kullanılan ağaç.' },
      { icon: '🌴', name: 'Datça Hurması', info: 'Muğla Datça Yarımadası’nda doğal yetişen nadir endemik palmiye.' },
      { icon: '🌲', name: 'Kazdağı Göknarı', info: 'Sadece Çanakkale–Balıkesir Kazdağları’nda yetişen oksijen deposu ağaç.' },
      { icon: '🌼', name: 'Yanar Döner & Eber Sarısı', info: 'Ankara Gölbaşı (Sevgi Çiçeği) ve Akşehir–Eber Gölü endemikleri.' }
    ];

    function render() {
      const list = tab === 'animals' ? ANIMALS : PLANTS;
      container.innerHTML =
        '<div class="d1-w2-visual">' +
          '<div class="d1-subbox">' +
            '<div class="fen-stage-head">' +
              '<h4 class="fen-stage-title">🇹🇷 Türkiye’nin Endemik Canlıları Vitrini</h4>' +
              '<div class="u1-anim-stage-btns">' +
                '<button type="button" class="u1-stage-jump' + (tab === 'animals' ? ' is-active' : '') + '" data-w32-v="animals">🐾 Endemik Hayvanlar</button>' +
                '<button type="button" class="u1-stage-jump' + (tab === 'plants' ? ' is-active' : '') + '" data-w32-v="plants">🌺 Endemik Bitkiler</button>' +
              '</div>' +
            '</div>' +
            '<div class="u5-info-grid-3" style="margin-top:8px;">' +
              list.map(function (it) {
                return '<div class="u5-info-card"><strong>' + it.icon + ' ' + it.name + '</strong><p>' + it.info + '</p></div>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="d1-bridge-box">' +
            '<h4>🛡️ Biyoçeşitliliğin Ekonomi ve Doğal Afetlere Katkısı</h4>' +
            '<p>Zengin bitki örtüsü ve biyoçeşitlilik; <strong>tarım, eczacılık, dokuma ve ekoturizm</strong> ile ülke ekonomisini güçlendirir; ağaç kökleri toprağı tutarak <strong>sel, heyelan ve erozyon</strong> afetlerini önler!</p>' +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-w32-v]').forEach(function (b) {
        b.addEventListener('click', function () { tab = b.getAttribute('data-w32-v'); render(); });
      });
    }
    render();
  }

  // ==========================================================================
  // HAFTA 32 — DENEY: Türkiye Endemik Türler Keşif Haritası
  // ==========================================================================
  function mountWeek32Lab(container, opts) {
    if (!container) return;
    const labId = 'u67_w32_endemic_map';

    const SPOTS = [
      { id: 'denizli', city: 'Denizli', species: '🐓 Denizli Horozu', x: 155, y: 158 },
      { id: 'mugla', city: 'Muğla / Fethiye', species: '🤍 Beyaz Çiçekli Çakal Nergisi & Sığla', x: 132, y: 190 },
      { id: 'aksehir', city: 'Akşehir / Eber Gölü', species: '🌼 Eber Sarısı', x: 245, y: 145 },
      { id: 'ankara', city: 'Ankara / Gölbaşı', species: '🌸 Yanar Döner (Sevgi Çiçeği)', x: 295, y: 98 },
      { id: 'sivas', city: 'Sivas', species: '🐕 Kangal Köpeği', x: 425, y: 108 },
      { id: 'van', city: 'Van', species: '🐱 Van Kedisi & 🐟 İnci Kefali', x: 595, y: 140 }
    ];

    let selectedSpec = 'denizli';
    let placed = {};
    let msg = 'Yukarıdan bir endemik tür seç ve stilize Türkiye haritasındaki doğru yaşam alanına tıkla!';
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);

    function render() {
      const pCount = Object.keys(placed).length;
      if (!awarded && pCount >= 6) {
        awarded = true;
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: 'Türkiye Endemik Türler Keşif Haritası', xp: 35 });
        }
      }
      const c = tc();
      const mapSvg =
        '<svg viewBox="0 0 700 245" class="u1-svg-stage" role="img" aria-label="Stilize Türkiye endemik türler haritası">' +
          '<rect x="0" y="0" width="700" height="245" rx="12" fill="' + (isDark() ? '#102733' : '#DCEEF7') + '"/>' +
          // Stilize Anadolu & Trakya silueti
          '<path d="M55,58 L112,50 L132,76 L72,82 Z" fill="' + (isDark() ? '#284A34' : '#C9D9A6') + '" stroke="' + c.ink + '" stroke-width="2"/>' +
          '<path d="M98,86 L210,64 L360,55 L525,58 L645,74 L658,158 L575,188 L430,194 L275,208 L145,204 L92,162 Z" fill="' + (isDark() ? '#2D543B' : '#CFE0AC') + '" stroke="' + c.ink + '" stroke-width="2.2"/>' +
          SPOTS.map(function (sp) {
            const ok = Boolean(placed[sp.id]);
            return (
              '<g data-w32-pin="' + sp.id + '" style="cursor:pointer;">' +
                '<circle cx="' + sp.x + '" cy="' + sp.y + '" r="' + (ok ? 16 : 13) + '" fill="' + (ok ? '#6F854C' : '#D96B27') + '" stroke="#FFFDF7" stroke-width="2.4"/>' +
                '<text x="' + sp.x + '" y="' + (sp.y + 4) + '" text-anchor="middle" fill="#FFFDF7" font-size="11" font-weight="800">' + (ok ? '✓' : '📍') + '</text>' +
                '<text x="' + sp.x + '" y="' + (sp.y + 28) + '" text-anchor="middle" fill="' + c.ink + '" font-size="10.5" font-weight="800">' + sp.city + '</text>' +
              '</g>'
            );
          }).join('') +
        '</svg>';

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission"><div class="u1-mission-top">' +
            '<strong>🎯 Görev: 6 endemik türü Türkiye haritasındaki doğru yaşam alanına yerleştir (' + pCount + ' / 6)</strong>' +
            '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Tamamlandı (+35 XP)' : 'Keşif Haritası') + '</span>' +
          '</div></div>' +
          '<div class="u1-moon-btnrow" style="margin-bottom:8px;">' +
            SPOTS.map(function (sp) {
              return '<button type="button" class="bookmark-pill' + (selectedSpec === sp.id ? ' bookmark-pill--accent' : '') + '" data-w32-sp="' + sp.id + '">' + sp.species + (placed[sp.id] ? ' ✓' : '') + '</button>';
            }).join('') +
          '</div>' +
          mapSvg +
          '<div class="fen-lab-result" style="margin-top:8px;">' + msg + '</div>' +
        '</div>';

      container.querySelectorAll('[data-w32-sp]').forEach(function (b) {
        b.addEventListener('click', function () { selectedSpec = b.getAttribute('data-w32-sp'); render(); });
      });
      container.querySelectorAll('[data-w32-pin]').forEach(function (g) {
        g.addEventListener('click', function () {
          const pinId = g.getAttribute('data-w32-pin');
          const sp = SPOTS.find(function (x) { return x.id === selectedSpec; });
          if (pinId === selectedSpec) {
            placed[pinId] = true;
            msg = '🌟 <strong>DOĞRU KONUM!</strong> ' + sp.species + ' → <strong>' + sp.city + '</strong> haritaya işlendi!';
            const nextUnplaced = SPOTS.find(function (x) { return !placed[x.id]; });
            if (nextUnplaced) selectedSpec = nextUnplaced.id;
          } else {
            const clickedCity = SPOTS.find(function (x) { return x.id === pinId; }).city;
            msg = '🌱 ' + sp.species + ', ' + clickedCity + ' değil — başka bir şehri dene!';
          }
          render();
        });
      });
    }

    render();
  }

  // ==========================================================================
  // HAFTA 33 — KONU GÖRSELİ: 4 Sekmeli Koruma Panosu + 22 Mayıs Notu
  // ==========================================================================
  function mountWeek33Visual(container) {
    if (!container) return;
    let tab = 'tr_ext';

    const PANELS = {
      tr_ext: { title: 'Ülkemizde Nesli Tükenenler', items: ['🐘 Asya Fili', '🐆 Çita', '🦫 Kunduz', '🐅 Asya Kaplanı', '🦬 Kafkas Bizonu', '🐦 Yılanboyun Kuşu'] },
      w_ext: { title: 'Dünyada Nesli Tükenenler', items: ['🦕 Dinozor', '🦤 Dodo Kuşu', '🐦 Moa Kuşu', '🦣 Mamut'] },
      tr_end: { title: 'Ülkemizde Nesli Tehlikede Olanlar', items: ['🦭 Akdeniz Foku', '🐦 Kelaynak', '🐢 Deniz Kaplumbağası (Caretta)', '🦩 Flamingo', '🦌 Alageyik', '🐦 Sülün', '🐟 Mersin Balığı', '🌼 Eber Sarısı & Yanar Döner'] },
      w_end: { title: 'Dünyada Nesli Tehlikede Olanlar', items: ['🦏 Gergedan', '🦧 Orangutan', '🐘 Afrika Fili', '🐻‍❄️ Kutup Ayısı'] }
    };

    function render() {
      const p = PANELS[tab];
      container.innerHTML =
        '<div class="d1-w2-visual">' +
          '<div class="d1-subbox">' +
            '<div class="u1-anim-stage-btns" style="margin-bottom:8px;">' +
              '<button type="button" class="u1-stage-jump' + (tab === 'tr_ext' ? ' is-active' : '') + '" data-w33-v="tr_ext">1. Ülkemizde Tükendi</button>' +
              '<button type="button" class="u1-stage-jump' + (tab === 'w_ext' ? ' is-active' : '') + '" data-w33-v="w_ext">2. Dünyada Tükendi</button>' +
              '<button type="button" class="u1-stage-jump' + (tab === 'tr_end' ? ' is-active' : '') + '" data-w33-v="tr_end">3. Ülkemizde Tehlikede</button>' +
              '<button type="button" class="u1-stage-jump' + (tab === 'w_end' ? ' is-active' : '') + '" data-w33-v="w_end">4. Dünyada Tehlikede</button>' +
            '</div>' +
            '<h4 class="fen-stage-title" style="margin-bottom:8px;">📋 ' + p.title + '</h4>' +
            '<div class="u1-moon-btnrow">' +
              p.items.map(function (it) { return '<span class="fen-unit-badge fen-unit-badge--ready" style="font-size:0.84rem;padding:6px 12px;">' + it + '</span>'; }).join('') +
            '</div>' +
          '</div>' +
          '<div class="d1-bridge-box"><h4>📅 22 Mayıs — Dünya Biyolojik Çeşitlilik Günü</h4><p>Her yıl 22 Mayıs’ta tüm dünyada biyoçeşitliliği korumanın önemi hatırlatılır; aşırı avlanma, anız yakma, plansız kentleşme ve kirliliğe karşı farkındalık oluşturulur.</p></div>' +
        '</div>';

      container.querySelectorAll('[data-w33-v]').forEach(function (b) {
        b.addEventListener('click', function () { tab = b.getAttribute('data-w33-v'); render(); });
      });
    }
    render();
  }

  // ==========================================================================
  // HAFTA 33 — DENEY: Tür Koruma Dedektifi (12 Canlı) & İnsan Faaliyeti Etkisi
  // ==========================================================================
  function mountWeek33Lab(container, opts) {
    if (!container) return;
    const labId = 'u67_w33_species_sorter';

    const CARDS = [
      { id: 'c1', name: '🐘 Asya Fili', cat: 'tr_ext' },
      { id: 'c2', name: '🐅 Asya Kaplanı', cat: 'tr_ext' },
      { id: 'c3', name: '🦬 Kafkas Bizonu', cat: 'tr_ext' },
      { id: 'c4', name: '🦤 Dodo Kuşu', cat: 'w_ext' },
      { id: 'c5', name: '🦣 Mamut', cat: 'w_ext' },
      { id: 'c6', name: '🦕 Dinozor', cat: 'w_ext' },
      { id: 'c7', name: '🦭 Akdeniz Foku', cat: 'tr_end' },
      { id: 'c8', name: '🐦 Kelaynak', cat: 'tr_end' },
      { id: 'c9', name: '🐢 Deniz Kaplumbağası', cat: 'tr_end' },
      { id: 'c10', name: '🐻‍❄️ Kutup Ayısı', cat: 'w_end' },
      { id: 'c11', name: '🦧 Orangutan', cat: 'w_end' },
      { id: 'c12', name: '🦏 Gergedan', cat: 'w_end' }
    ];
    let idx = 0;
    let correctCount = 0;
    let fb = 'Aşağıdaki canlı kartının hangi koruma kutusuna ait olduğunu seç!';

    const ACTS = [
      { id: 'a1', label: '🔫 Aşırı Avlanma', delta: -20, on: false },
      { id: 'a2', label: '🔥 Anız Yakma', delta: -20, on: false },
      { id: 'a3', label: '🌲 Ağaçlandırma', delta: +20, on: false },
      { id: 'a4', label: '🏞️ Koruma Alanı / Millî Park', delta: +20, on: false }
    ];
    let actTested = false;
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);

    function render() {
      if (!awarded && correctCount >= 6 && actTested) {
        awarded = true;
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: 'Tür Koruma Dedektifi & Tehdit Simülatörü', xp: 35 });
        }
      }
      const curCard = CARDS[idx];
      let bioHealth = 60;
      ACTS.forEach(function (a) { if (a.on) bioHealth += a.delta; });
      bioHealth = Math.max(0, Math.min(100, bioHealth));

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission"><div class="u1-mission-top">' +
            '<strong>🎯 Görev: En az 6 canlıyı doğru koruma kutusuna ayır (' + Math.min(6, correctCount) + '/6) &amp; insan faaliyetlerini test et</strong>' +
            '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Tamamlandı (+35 XP)' : 'Koruma Dedektifi') + '</span>' +
          '</div></div>' +
          '<div class="d1-subbox">' +
            '<h4 class="fen-stage-title">1️⃣ 12 Canlı Koruma Sınıflandırması (Kart ' + Math.min(CARDS.length, idx + 1) + ' / ' + CARDS.length + ')</h4>' +
            (curCard
              ? '<div class="u5-scale-screen" style="font-size:1.3rem;">' + curCard.name + '</div>' +
                '<div class="u5-card-grid-4">' +
                  '<button type="button" class="bookmark-pill" data-w33-b="tr_ext">🇹🇷 Ülkemizde Tükendi</button>' +
                  '<button type="button" class="bookmark-pill" data-w33-b="w_ext">🌍 Dünyada Tükendi</button>' +
                  '<button type="button" class="bookmark-pill" data-w33-b="tr_end">⚠️ Ülkemizde Tehlikede</button>' +
                  '<button type="button" class="bookmark-pill" data-w33-b="w_end">🚨 Dünyada Tehlikede</button>' +
                '</div>'
              : '<div class="fen-lab-result">🎉 12 canlının tamamını sınıflandırdın! Doğru sayın: <strong>' + correctCount + ' / 12</strong></div>' +
                '<div class="fen-action-row" style="margin-top:8px;"><button type="button" class="bookmark-pill" id="w33-retry">↻ Kartları Tekrar Başlat</button></div>') +
            '<div class="fen-lab-result" style="margin-top:8px;">' + fb + '</div>' +
          '</div>' +
          '<div class="d1-subbox" style="margin-top:8px;">' +
            '<h4 class="fen-stage-title">2️⃣ İnsan Faaliyetlerinin Biyoçeşitliliğe Etkisi → Sağlık: %' + bioHealth + '</h4>' +
            '<div class="u1-moon-btnrow" style="margin-top:6px;">' +
              ACTS.map(function (a) {
                return '<button type="button" class="bookmark-pill' + (a.on ? ' bookmark-pill--accent' : '') + '" data-w33-act="' + a.id + '">' + a.label + ' (' + (a.delta > 0 ? '+Olumlu' : '−Olumsuz') + ')</button>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-w33-b]').forEach(function (b) {
        b.addEventListener('click', function () {
          const pick = b.getAttribute('data-w33-b');
          if (pick === curCard.cat) {
            correctCount++;
            fb = '✅ Doğru! ' + curCard.name + ' doğru kutuya yerleştirildi!';
          } else {
            fb = '🌱 ' + curCard.name + ' başka bir koruma sınıfında yer alır; bir sonraki karta geçiyoruz!';
          }
          idx++;
          render();
        });
      });
      const retryBtn = container.querySelector('#w33-retry');
      if (retryBtn) {
        retryBtn.addEventListener('click', function () {
          idx = 0;
          correctCount = 0;
          fb = 'Kartlar sıfırlandı! Aşağıdaki canlının hangi koruma kutusuna ait olduğunu seç.';
          render();
        });
      }
      container.querySelectorAll('[data-w33-act]').forEach(function (b) {
        b.addEventListener('click', function () {
          const a = ACTS.find(function (x) { return x.id === b.getAttribute('data-w33-act'); });
          if (a) { a.on = !a.on; actTested = true; render(); }
        });
      });
    }

    render();
  }

  // ==========================================================================
  // HAFTA 34 — KONU GÖRSELİ: Yakıt Sınıflandırması + CO Güvenliği + 187/112
  // ==========================================================================
  function mountWeek34Visual(container) {
    if (!container) return;
    container.innerHTML =
      '<div class="d1-w2-visual">' +
        '<div class="d1-subbox">' +
          '<h4 class="fen-stage-title" style="margin-bottom:8px;">🔥 Isınma Amaçlı Yakıt Sınıflandırması (Katı • Sıvı • Gaz)</h4>' +
          '<div class="u5-info-grid-3">' +
            '<div class="u5-info-card"><strong>🪨 Katı Yakıtlar</strong><p>Kömür (taş kömürü, linyit, kok), odun. En fazla kül ve duman bırakırlar.</p></div>' +
            '<div class="u5-info-card"><strong>🛢️ Sıvı Yakıtlar</strong><p>Benzin, mazot (motorin), gaz yağı, fuel-oil. Petrolün damıtılmasıyla elde edilir.</p></div>' +
            '<div class="u5-info-card"><strong>💨 Gaz Yakıtlar</strong><p>Doğal gaz, LPG (tüp gaz). Diğer fosil yakıtlara göre daha temiz yanarlar.</p></div>' +
          '</div>' +
        '</div>' +
        '<div class="d1-subbox">' +
          '<h4 class="fen-stage-title" style="margin-bottom:6px;">☠️ Karbon Monoksit (CO) Zehirlenmesine Karşı 10 Altın Önlem &amp; Acil Hatlar</h4>' +
          '<p style="margin:0 0 8px;font-size:0.83rem;"><strong>Karbon monoksit (CO)</strong> renksiz, kokusuz ve tatsız olduğu için fark edilmeden zehirler! Zehirlenme şüphesinde camları aç, temiz havaya çık ve hemen <strong>📞 187 Doğal Gaz Acil</strong> veya <strong>🚑 112 Acil Çağrı</strong>’yı ara!</p>' +
          '<div class="u5-two-col" style="font-size:0.8rem;">' +
            '<ul style="margin:0;padding-left:18px;">' +
              '<li>Soba <strong>üstten yakılmalı</strong> ve aşırı doldurulmamalı.</li>' +
              '<li>Bacalar yılda en az 1 kez temizlenmeli, <strong>baca şapkası</strong> takılmalı.</li>' +
              '<li><strong>Lodoslu</strong> (ters rüzgârlı) havalarda soba yakılmamalı / gece söndürülmeli.</li>' +
              '<li><strong>Şofben asla banyoda</strong> veya penceresiz dar odada olmamalı.</li>' +
              '<li>Menfezler (havalandırma delikleri) kesinlikle kapatılmamalı.</li>' +
            '</ul>' +
            '<ul style="margin:0;padding-left:18px;">' +
              '<li>TSE belgeli, standartlara uygun soba ve kombi kullanılmalı.</li>' +
              '<li>Soba borularında çok fazla dirsek (kıvrım) yapılmamalı.</li>' +
              '<li>Yatmadan önce sobaya yeni kömür atılmamalı.</li>' +
              '<li>Kombi ve şofbenin yıllık yetkili servis bakımı yaptırılmalı.</li>' +
              '<li>Evde <strong>CO (karbon monoksit) dedektörü</strong> bulundurulmalı.</li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // ==========================================================================
  // HAFTA 34 — DENEY: Güvenli Ev & Soba/Baca Risk Denetçisi
  // ==========================================================================
  function mountWeek34Lab(container, opts) {
    if (!container) return;
    const labId = 'u67_w34_safe_house';

    const HAZARDS = [
      { id: 'h1', x: 165, y: 175, label: 'Soba', bad: 'Soba alttan yakılmış & tıka basa dolu!', fix: 'Soba üstten yakıldı ve fazla kömür azaltıldı ✓' },
      { id: 'h2', x: 205, y: 42, label: 'Baca', bad: 'Baca şapkası yok ve kurumla tıkalı!', fix: 'Baca temizlendi ve şapka takıldı ✓' },
      { id: 'h3', x: 80, y: 80, label: 'Lodos', bad: 'Lodoslu gecede soba yanmaya devam ediyor!', fix: 'Lodos uyarısı dikkate alındı, soba gece söndürüldü ✓' },
      { id: 'h4', x: 525, y: 165, label: 'Şofben', bad: 'Şofben penceresiz küçük banyoda!', fix: 'Şofben havalandırmalı uygun alana taşındı ✓' },
      { id: 'h5', x: 370, y: 105, label: 'Menfez', bad: 'Havalandırma menfezi poşetle kapatılmış!', fix: 'Menfez açıldı, oda düzenli havalandırılıyor ✓' },
      { id: 'h6', x: 365, y: 182, label: 'Cihaz', bad: 'TSE belgesiz eski ve bakımsız ısıtıcı!', fix: 'TSE belgeli, bakımlı güvenli cihaza geçildi ✓' }
    ];

    let fixed = {};
    let lastMsg = 'Ev kesitindeki 6 kırmızı risk noktasına tıklayıp doğru güvenlik önlemlerini uygula!';
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);

    function render() {
      const fCount = Object.keys(fixed).length;
      const safetyPct = Math.round((fCount / HAZARDS.length) * 100);
      if (!awarded && fCount === HAZARDS.length) {
        awarded = true;
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: 'Güvenli Ev & CO Risk Denetçisi', xp: 35 });
        }
      }
      const c = tc();

      const svg =
        '<svg viewBox="0 0 700 235" class="u1-svg-stage" role="img" aria-label="Ev içi soba ve baca güvenlik kesiti">' +
          '<rect x="0" y="0" width="700" height="235" rx="12" fill="' + c.bg + '"/>' +
          // Ev kesiti
          '<polygon points="110,92 350,24 590,92" fill="#A65E42" stroke="' + c.ink + '" stroke-width="2"/>' +
          '<rect x="125" y="92" width="450" height="125" fill="' + c.bgSoft + '" stroke="' + c.ink + '" stroke-width="2.2"/>' +
          '<line x1="435" y1="92" x2="435" y2="217" stroke="' + c.ink + '" stroke-width="2"/>' +
          '<rect x="192" y="34" width="26" height="58" fill="#7D6E5D" stroke="' + c.ink + '"/>' +
          '<text x="275" y="112" text-anchor="middle" fill="' + c.muted + '" font-size="11" font-weight="800">Oturma Odası</text>' +
          '<text x="505" y="112" text-anchor="middle" fill="' + c.muted + '" font-size="11" font-weight="800">Banyo</text>' +
          HAZARDS.map(function (h) {
            const ok = Boolean(fixed[h.id]);
            return (
              '<g data-w34-h="' + h.id + '" style="cursor:pointer;">' +
                '<circle cx="' + h.x + '" cy="' + h.y + '" r="20" fill="' + (ok ? '#6F854C' : '#C45D3E') + '" stroke="#FFFDF7" stroke-width="2.5"/>' +
                '<text x="' + h.x + '" y="' + (h.y + 4) + '" text-anchor="middle" fill="#FFFDF7" font-size="11" font-weight="800">' + (ok ? '✓' : '⚠️') + '</text>' +
                '<text x="' + h.x + '" y="' + (h.y + 32) + '" text-anchor="middle" fill="' + c.ink + '" font-size="10.5" font-weight="800">' + h.label + '</text>' +
              '</g>'
            );
          }).join('') +
        '</svg>';

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission"><div class="u1-mission-top">' +
            '<strong>🎯 Görev: Evdeki 6 CO &amp; soba riskinin tamamını gider (' + fCount + ' / 6) — Güvenlik: %' + safetyPct + '</strong>' +
            '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Güvenli Ev (+35 XP)' : (safetyPct < 100 ? '🚨 Riskli' : '✅ Güvenli')) + '</span>' +
          '</div></div>' +
          svg +
          '<div class="fen-lab-result" style="margin-top:8px;">' + lastMsg + '</div>' +
        '</div>';

      container.querySelectorAll('[data-w34-h]').forEach(function (g) {
        g.addEventListener('click', function () {
          const id = g.getAttribute('data-w34-h');
          const h = HAZARDS.find(function (x) { return x.id === id; });
          fixed[id] = true;
          lastMsg = '✅ <strong>' + h.label + ' Düzeltildi!</strong> Eski risk: <em>' + h.bad + '</em> → Uygulanan önlem: <strong>' + h.fix + '</strong>';
          render();
        });
      });
    }

    render();
  }

  // ==========================================================================
  // HAFTA 35 — KONU GÖRSELİ: 4 Sekmeli Kirlilik & Orman Yangını Diyagramı + 5 Haziran
  // ==========================================================================
  function mountWeek35Visual(container) {
    if (!container) return;
    let tab = 'su';

    const TABS = {
      su: { icon: '💧', title: 'Su Kirliliği & Sağlık Etkileri', text: 'Fabrika atıkları, kanalizasyon ve denizlere karışan petrol/plastikler su ekosistemini yok eder. Kirli sulardan insanlara tifo, kolera, dizanteri ve sarılık gibi bulaşıcı hastalıklar geçer.' },
      toprak: { icon: '🪴', title: 'Toprak Kirliliği & Besin Zinciri', text: 'Toprağa atılan 1 adet atık pil metrekarelerce toprağı zehirler! Aşırı tarım ilaçları, plastikler ve kimyasal gübreler topraktan bitkilere, oradan da besin zinciriyle insan sağlığına zarar verir.' },
      hava: { icon: '💨', title: 'Hava Kirliliği & İklim Değişikliği', text: 'Filtresiz fabrika bacaları, egzoz gazları ve kalitesiz fosil yakıtlar havayı kirletir; astım, bronşit gibi solunum hastalıklarını artırır ve sera etkisiyle küresel iklim değişikliğini hızlandırır.' },
      orman: { icon: '🔥', title: 'Orman Yangınları & Ormansızlaşma', text: 'Orman yangınlarının büyük çoğunluğu insan kaynaklıdır (söndürülmemiş piknik ateşi, cam şişe kırığı, anız yakma, sigara izmariti). Ormansızlaşma oksijen üretimini azaltır, sel ve erozyonu artırır.' }
    };

    function render() {
      const cur = TABS[tab];
      container.innerHTML =
        '<div class="d1-w2-visual">' +
          '<div class="d1-subbox">' +
            '<div class="u1-anim-stage-btns" style="margin-bottom:8px;">' +
              '<button type="button" class="u1-stage-jump' + (tab === 'su' ? ' is-active' : '') + '" data-w35-v="su">💧 Su Kirliliği</button>' +
              '<button type="button" class="u1-stage-jump' + (tab === 'toprak' ? ' is-active' : '') + '" data-w35-v="toprak">🪴 Toprak Kirliliği</button>' +
              '<button type="button" class="u1-stage-jump' + (tab === 'hava' ? ' is-active' : '') + '" data-w35-v="hava">💨 Hava Kirliliği</button>' +
              '<button type="button" class="u1-stage-jump' + (tab === 'orman' ? ' is-active' : '') + '" data-w35-v="orman">🔥 Orman Yangınları</button>' +
            '</div>' +
            '<div class="u34-magnifier">' +
              '<span class="u34-mag-icon">' + cur.icon + '</span>' +
              '<div><strong>' + cur.title + '</strong><p style="margin:4px 0 0;font-size:0.85rem;">' + cur.text + '</p></div>' +
            '</div>' +
          '</div>' +
          '<div class="d1-bridge-box"><h4>🌍 5 Haziran — Dünya Çevre Günü (1972 Stockholm)</h4><p>Birleşmiş Milletler tarafından <strong>1972 Stockholm Çevre Konferansı</strong> anısına ilan edilen 5 Haziran, tüm dünyada çevre bilincini ve sürdürülebilir yaşamı güçlendirme günüdür!</p></div>' +
        '</div>';

      container.querySelectorAll('[data-w35-v]').forEach(function (b) {
        b.addEventListener('click', function () { tab = b.getAttribute('data-w35-v'); render(); });
      });
    }
    render();
  }

  // ==========================================================================
  // HAFTA 35 — DENEY: Şehir & Doğa Kurtarma Simülatörü (K, L, M, N Nüfus Grafiği)
  // ==========================================================================
  function mountWeek35Lab(container, opts) {
    if (!container) return;
    const labId = 'u67_w35_city_rescue';

    const SOLS = [
      { id: 'filter', label: '🏭 Baca Filtresi Tak', on: false },
      { id: 'water', label: '💧 Atık Su Arıtma Kur', on: false },
      { id: 'battery', label: '🔋 Atık Pil Kutusu Yerleştir', on: false },
      { id: 'renew', label: '☀️ Güneş & Rüzgâr Enerjisi', on: false },
      { id: 'forest', label: '🌲 Ağaçlandırma Başlat', on: false }
    ];
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);

    function render() {
      const activeCount = SOLS.filter(function (s) { return s.on; }).length;
      if (!awarded && activeCount >= 5) {
        awarded = true;
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: 'Şehir & Doğa Kurtarma Simülatörü', xp: 35 });
        }
      }

      const kPop = 25 + (SOLS[0].on ? 35 : 0) + (SOLS[3].on ? 40 : 0); // Kuş (K)
      const lPop = 20 + (SOLS[1].on ? 60 : 0) + (SOLS[2].on ? 20 : 0); // Balık (L)
      const mPop = 25 + (SOLS[2].on ? 40 : 0) + (SOLS[4].on ? 35 : 0); // Toprak Solucanı/Bitki (M)
      const nPop = 20 + (SOLS[4].on ? 50 : 0) + (SOLS[3].on ? 30 : 0); // Orman Canlısı (N)
      const health = Math.round((kPop + lPop + mPop + nPop) / 4);
      const c = tc();

      const svg =
        '<svg viewBox="0 0 700 205" class="u1-svg-stage" role="img" aria-label="Şehir ve doğa kurtarma simülatörü">' +
          '<rect x="0" y="0" width="700" height="115" fill="' + (health > 70 ? (isDark() ? '#173642' : '#CFEBF9') : '#7F868C') + '"/>' +
          '<rect x="0" y="115" width="700" height="90" fill="' + (SOLS[4].on ? '#5C8A47' : '#8E7B5F') + '"/>' +
          // Nehir
          '<rect x="0" y="160" width="430" height="45" fill="' + (SOLS[1].on ? '#3B95D1' : '#696250') + '"/>' +
          // Fabrika
          '<rect x="35" y="75" width="72" height="50" fill="#5A636E"/><rect x="85" y="42" width="16" height="36" fill="#464E57"/>' +
          (!SOLS[0].on ? '<circle cx="95" cy="30" r="14" fill="rgba(60,60,60,0.65)"/><circle cx="115" cy="22" r="18" fill="rgba(60,60,60,0.5)"/>' : '<text x="93" y="34" text-anchor="middle" font-size="14">✅</text>') +
          // Ağaçlar veya yanmış alan
          (SOLS[4].on
            ? '<text x="200" y="128" font-size="30">🌲🌳🌲🌳</text>'
            : '<text x="200" y="128" font-size="22">🪵 🔥 🪵</text>') +
          (SOLS[3].on ? '<text x="350" y="75" font-size="26">☀️ 🌬️</text>' : '') +
          // Sağ: K, L, M, N Nüfus Grafiği
          '<rect x="445" y="16" width="238" height="175" rx="10" fill="' + c.bgSoft + '" stroke="' + c.border + '"/>' +
          '<text x="564" y="35" text-anchor="middle" fill="' + c.ink + '" font-size="11.5" font-weight="800">K, L, M, N Canlı Nüfusları</text>' +
          [
            { lbl: 'K (Kuş)', val: kPop, x: 472, col: '#D98B2B' },
            { lbl: 'L (Balık)', val: lPop, x: 524, col: '#3B8FD4' },
            { lbl: 'M (Bitki)', val: mPop, x: 576, col: '#6F854C' },
            { lbl: 'N (Orman)', val: nPop, x: 628, col: '#9B6AD4' }
          ].map(function (b) {
            const bh = Math.round(b.val * 1.1);
            return '<rect x="' + b.x + '" y="' + (158 - bh) + '" width="30" height="' + bh + '" rx="4" fill="' + b.col + '"/>' +
              '<text x="' + (b.x + 15) + '" y="174" text-anchor="middle" fill="' + c.ink + '" font-size="9.5" font-weight="800">' + b.lbl.split(' ')[0] + '</text>' +
              '<text x="' + (b.x + 15) + '" y="' + (152 - bh) + '" text-anchor="middle" fill="' + c.ink + '" font-size="9.5" font-weight="800">%' + b.val + '</text>';
          }).join('') +
        '</svg>';

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission"><div class="u1-mission-top">' +
            '<strong>🎯 Görev: 5 çevre çözümünü uygula ve vadiyi %100 iyileştir (' + activeCount + ' / 5 • İnsan Sağlığı: %' + health + ')</strong>' +
            '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Doğa Kurtarıldı (+35 XP)' : 'Kurtarma Sim') + '</span>' +
          '</div></div>' +
          '<div class="u1-moon-btnrow" style="margin-bottom:8px;">' +
            SOLS.map(function (s) {
              return '<button type="button" class="bookmark-pill' + (s.on ? ' bookmark-pill--accent' : '') + '" data-w35-s="' + s.id + '">' + s.label + (s.on ? ' ✓' : '') + '</button>';
            }).join('') +
          '</div>' +
          svg +
        '</div>';

      container.querySelectorAll('[data-w35-s]').forEach(function (b) {
        b.addEventListener('click', function () {
          const s = SOLS.find(function (x) { return x.id === b.getAttribute('data-w35-s'); });
          if (s) { s.on = !s.on; render(); }
        });
      });
    }

    render();
  }

  // ==========================================================================
  // HAFTA 36 — KONU GÖRSELİ: 7. Ünite Çağını Aşanlar + 7 Üniteli Yıl Sonu Fen Atlası
  // ==========================================================================
  function mountWeek36Visual(container) {
    if (!container) return;
    let unitSel = 1;

    const ATLAS = [
      { n: 1, icon: '🪐', title: '1. Ünite: Güneş Sistemi ve Tutulmalar', note: '8 gezegen (4 karasal + 4 gazsal), Güneş Tutulması (Yeni Ay) ve Ay Tutulması (Dolunay).' },
      { n: 2, icon: '⚖️', title: '2. Ünite: Kuvvetin Etkisinde Hareket', note: 'Bileşke kuvvet (R), dengelenmiş–dengelenmemiş kuvvetler, sabit sürat (v = x/t) ve grafikler.' },
      { n: 3, icon: '🧠', title: '3. Ünite: Canlılarda Sistemler', note: 'Eşeysiz/eşeyli üreme, tohum çimlenmesi (ışık gerekmez!), sinir sistemi, refleks ve hormonlar.' },
      { n: 4, icon: '🌈', title: '4. Ünite: Işığın Yansıması ve Renkler', note: 'Yansıma yasaları, düz/çukur/tümsek aynalar, ışığın soğurulması ve RGB renk karışımları.' },
      { n: 5, icon: '⚗️', title: '5. Ünite: Maddenin Ayırt Edici Özellikleri', note: 'Genleşme–büzülme, erime/donma/kaynama noktası, yoğunluk (d = m/V) ve buzun yüzmesi.' },
      { n: 6, icon: '⚡', title: '6. Ünite: Elektriğin İletimi ve Direnç', note: 'Katı/sıvı iletken–yalıtkanlar, direncin uzunluk–kalınlık–cinse bağlılığı ve Reosta.' },
      { n: 7, icon: '🌍', title: '7. Ünite: Sürdürülebilir Yaşam ve Etkileşim', note: 'Biyoçeşitlilik, Türkiye’nin endemik türleri, yakıtlar, CO güvenliği ve çevre koruma.' }
    ];

    function render() {
      const a = ATLAS.find(function (x) { return x.n === unitSel; }) || ATLAS[0];
      container.innerHTML =
        '<div class="d1-w2-visual">' +
          '<div class="d1-subbox">' +
            '<h4 class="fen-stage-title" style="margin-bottom:8px;">🌟 7. Ünite Çağını Aşanlar Galerisi</h4>' +
            '<div class="u5-card-grid-4">' +
              '<div class="u5-daily-card is-active"><span class="u5-daily-card__icon">🗺️</span><strong>Kâtip Çelebi</strong><small>Ünlü "Cihannüma" eseriyle coğrafya ve doğa gözlemleri.</small></div>' +
              '<div class="u5-daily-card is-active"><span class="u5-daily-card__icon">📖</span><strong>Evliya Çelebi</strong><small>"Seyahatname"de Anadolu’nun bitki ve hayvan zenginliğini anlattı.</small></div>' +
              '<div class="u5-daily-card is-active"><span class="u5-daily-card__icon">🐦</span><strong>Rachel Carson</strong><small>"Sessiz Bahar" ile DDT tarım ilacının doğaya zararını dünyaya duyurdu.</small></div>' +
              '<div class="u5-daily-card is-active"><span class="u5-daily-card__icon">🦋</span><strong>Edward O. Wilson</strong><small>"Biyoçeşitlilik" kavramının ve koruma biyolojisinin öncüsü.</small></div>' +
            '</div>' +
          '</div>' +
          '<div class="d1-subbox">' +
            '<h4 class="fen-stage-title" style="margin-bottom:8px;">🎓 6. Sınıf Yıl Sonu Fen Atlası (7 Ünite)</h4>' +
            '<div class="u1-moon-btnrow" style="margin-bottom:8px;">' +
              ATLAS.map(function (u) {
                return '<button type="button" class="u1-stage-jump' + (u.n === unitSel ? ' is-active' : '') + '" data-w36-u="' + u.n + '">' + u.icon + ' ' + u.n + '. Ünite</button>';
              }).join('') +
            '</div>' +
            '<div class="u5-detail-box"><strong>' + a.icon + ' ' + a.title + ':</strong> ' + a.note + '</div>' +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-w36-u]').forEach(function (b) {
        b.addEventListener('click', function () { unitSel = Number(b.getAttribute('data-w36-u')); render(); });
      });
    }
    render();
  }

  // ==========================================================================
  // HAFTA 36 — DENEY: 6. Sınıf Büyük Fen Görevi (7 Ünite Karma Laboratuvarı)
  // ==========================================================================
  function mountWeek36Lab(container, opts) {
    if (!container) return;
    const labId = 'u67_w36_grand_final';

    const STATIONS = [
      { u: '1. Ünite (Uzay)', q: 'Güneş Tutulması hangi Ay evresinde ve dizilimde gerçekleşir?', opts: ['Yeni Ay (Güneş–Ay–Dünya)', 'Dolunay (Güneş–Dünya–Ay)'], ans: 0 },
      { u: '2. Ünite (Kuvvet)', q: 'Doğu 30 N ve Batı 30 N kuvvetlerin etkisindeki cismin bileşke kuvveti nedir?', opts: ['60 N Doğu', '0 N (Dengelenmiş Kuvvet)'], ans: 1 },
      { u: '3. Ünite (Sistemler)', q: 'Tohumun çimlenmesi için hangisi ZORUNLU DEĞİLDİR?', opts: ['Su ve uygun sıcaklık', 'Işık (Güneş ışığı)'], ans: 1 },
      { u: '4. Ünite (Işık)', q: 'Karanlık odada yeşil yaprağa kırmızı fener tutarsak yaprak ne renk görünür?', opts: ['Siyah (Işığı soğurur)', 'Sarı'], ans: 0 },
      { u: '5. Ünite (Madde)', q: 'Buzun yoğunluğu (0,9) sudan (1,0) küçük olduğu için göller nereden donar?', opts: ['Dipten yukarı', 'Üstten donar, balıklar yaşar!'], ans: 1 },
      { u: '6. Ünite (Elektrik)', q: 'Reosta sürgüsü devredeki tel uzunluğunu KISALTIRSA ampul parlaklığı ne olur?', opts: ['Artar (Direnç azalır)', 'Azalır'], ans: 0 },
      { u: '7. Ünite (Çevre)', q: 'Soba ve kombi kaynaklı renksiz–kokusuz CO zehirlenmesinde hangi acil hat aranır?', opts: ['187 / 112 Acil', 'Hiçbir yer aranmaz'], ans: 0 }
    ];

    let step = 0;
    let passed = {};
    let errMsg = '';
    let awarded = Boolean(opts && opts.completedLabs && opts.completedLabs.indexOf(labId) >= 0);

    function render() {
      const doneCount = Object.keys(passed).length;
      const allDone = doneCount === STATIONS.length;
      if (!awarded && allDone) {
        awarded = true;
        if (opts && opts.onLabComplete) {
          opts.onLabComplete({ labId: labId, label: '6. Sınıf Büyük Fen Finali (7 Ünite Sertifikası)', xp: 50 });
        }
      }

      const student = (global.FenStorageAdapter && global.FenStorageAdapter.getStudent) ? global.FenStorageAdapter.getStudent() : null;
      const sName = (student && student.name) ? student.name : '6. Sınıf Fen Kaşifi';

      if (allDone) {
        container.innerHTML =
          '<div class="u1-planets-lab">' +
            '<div class="fen-fc-done-box" style="border:2px solid var(--nature-olive);">' +
              '<div style="font-size:2.4rem;">🏆🎓🌟</div>' +
              '<h3 style="margin:6px 0;font-family:var(--font-book);">6. SINIF FEN BİLİMLERİ KAŞİFİ SERTİFİKASI</h3>' +
              '<p style="margin:4px 0 8px;">Tebrikler <strong>' + esc(sName) + '</strong>! Güneş Sistemi’nden Kuvvete, Sistemlerden Işığa, Yoğunluktan Reostaya ve Biyoçeşitliliğe kadar <strong>7 ünitenin 7 istasyonunu</strong> da başarıyla geçtin!</p>' +
              '<span class="fen-unit-badge fen-unit-badge--ready">🏅 Yıl Sonu Büyük Final Rozeti (+50 XP)</span>' +
              '<div class="fen-action-row" style="justify-content:center;margin-top:12px;"><button type="button" class="bookmark-pill" id="w36-replay">↻ 7 İstasyonu Tekrar Oyna</button></div>' +
            '</div>' +
          '</div>';
        container.querySelector('#w36-replay').addEventListener('click', function () { passed = {}; step = 0; errMsg = ''; render(); });
        return;
      }

      const st = STATIONS[step];
      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission"><div class="u1-mission-top">' +
            '<strong>🎯 7 Ünite Büyük Final Görevi: İstasyon ' + (step + 1) + ' / 7 (' + doneCount + ' Geçildi)</strong>' +
            '<span class="fen-unit-badge">' + st.u + '</span>' +
          '</div></div>' +
          '<div class="d1-subbox">' +
            '<h4 class="fen-stage-title">' + st.u + ' — Karar İstasyonu</h4>' +
            '<p style="margin:8px 0;font-size:0.95rem;font-weight:700;">' + st.q + '</p>' +
            '<div class="u1-moon-btnrow">' +
              st.opts.map(function (o, i) {
                return '<button type="button" class="bookmark-pill bookmark-pill--accent" data-w36-ans="' + i + '">' + o + '</button>';
              }).join('') +
            '</div>' +
            (errMsg ? '<div class="fen-quiz-explain is-warm-fix" style="margin-top:8px;">' + errMsg + '</div>' : '') +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-w36-ans]').forEach(function (b) {
        b.addEventListener('click', function () {
          const i = Number(b.getAttribute('data-w36-ans'));
          if (i === st.ans) {
            passed[step] = true;
            errMsg = '';
            if (step < STATIONS.length - 1) step++;
          } else {
            errMsg = '🌱 Bir daha düşün! Doğru seçeneğe tıklayıp sonraki ünite istasyonuna geç!';
          }
          render();
        });
      });
    }

    render();
  }

  // ==================== HAFTA 26–36 MERKEZİ BAĞLAMA ====================
  function mountAnimForWeek(weekNum, container) {
    if (!container) return false;
    const w = Number(weekNum);
    if (w === 26) { mountWeek26Visual(container); return true; }
    if (w === 27) { mountWeek27Visual(container); return true; }
    if (w === 28) { mountWeek28Visual(container); return true; }
    if (w === 29) { mountWeek29Visual(container); return true; }
    if (w === 30) { mountWeek30Visual(container); return true; }
    if (w === 31) { mountWeek31Visual(container); return true; }
    if (w === 32) { mountWeek32Visual(container); return true; }
    if (w === 33) { mountWeek33Visual(container); return true; }
    if (w === 34) { mountWeek34Visual(container); return true; }
    if (w === 35) { mountWeek35Visual(container); return true; }
    if (w === 36) { mountWeek36Visual(container); return true; }
    return false;
  }

  function mountExperimentForWeek(weekNum, container, opts) {
    if (!container) return false;
    const w = Number(weekNum);
    if (w === 26) { mountWeek26Lab(container, opts); return true; }
    if (w === 27) { mountWeek27Lab(container, opts); return true; }
    if (w === 28) { mountWeek28Lab(container, opts); return true; }
    if (w === 29) { mountWeek29Lab(container, opts); return true; }
    if (w === 30) { mountWeek30Lab(container, opts); return true; }
    if (w === 31) { mountWeek31Lab(container, opts); return true; }
    if (w === 32) { mountWeek32Lab(container, opts); return true; }
    if (w === 33) { mountWeek33Lab(container, opts); return true; }
    if (w === 34) { mountWeek34Lab(container, opts); return true; }
    if (w === 35) { mountWeek35Lab(container, opts); return true; }
    if (w === 36) { mountWeek36Lab(container, opts); return true; }
    return false;
  }

  global.FenDonem2U67 = {
    mountAnimForWeek: mountAnimForWeek,
    mountExperimentForWeek: mountExperimentForWeek
  };
})(window);
