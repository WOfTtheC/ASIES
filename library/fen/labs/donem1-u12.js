/**
 * ASIES — 6. Sınıf Fen Bilimleri • 1. Dönem 1. ve 2. Ünite Görsel & Deney Motoru
 * Hafta 1–4: 1. Ünite (Güneş Sistemi ve Tutulmalar)
 * Hafta 5–9: 2. Ünite (Kuvvetin Etkisinde Hareket)
 *
 * Her hafta için 1 benzersiz Konu Görseli/Animasyonu + 1 değişken kontrollü Uygulamalı Deney içerir.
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

  function shuffle(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = out[i];
      out[i] = out[j];
      out[j] = t;
    }
    return out;
  }

  function startRaf(cb) {
    if (global.FenCleanup && global.FenCleanup.raf) {
      return global.FenCleanup.raf(cb);
    }
    const tick = function (now) {
      if (cb(now) !== false) global.requestAnimationFrame(tick);
    };
    global.requestAnimationFrame(tick);
    return function () {};
  }

  // ==================== ORTAK MEB 2025 GEZEGEN VERİLERİ ====================
  const PLANETS = [
    { id: 'merkur', name: 'Merkür', order: 1, volumeRank: 8, type: 'karasal', hasMoon: false, hasRing: false, color: '#A59E94', accent: '#7D766D', ballModel: 'Mercimek / Hardal tohumu', scalePx: 14, note: '1. sıra • Hacimce en küçük (8.) • Uydusu ve halkası yok.' },
    { id: 'venus', name: 'Venüs', order: 2, volumeRank: 6, type: 'karasal', hasMoon: false, hasRing: false, color: '#E2B475', accent: '#B9833C', ballModel: 'Nohut / Bezelye', scalePx: 22, note: '2. sıra • Hacimce 6. • En sıcak gezegen (yoğun CO₂ sera etkisi) • Uydusuz, halkasız.' },
    { id: 'dunya', name: 'Dünya', order: 3, volumeRank: 5, type: 'karasal', hasMoon: true, hasRing: false, color: '#4B8EC9', accent: '#2D6A9F', ballModel: 'Büyük nohut / Misket', scalePx: 24, note: '3. sıra • Hacimce 5. • Yaşam bilinen tek gezegen • 1 uydusu (Ay) var, halkası yok.' },
    { id: 'mars', name: 'Mars', order: 4, volumeRank: 7, type: 'karasal', hasMoon: true, hasRing: false, color: '#CC5D42', accent: '#993B25', ballModel: 'Küçük boncuk / Karabiber', scalePx: 18, note: '4. sıra • Hacimce 7. • “Kızıl Gezegen” • Uydusu var, halkası yok.' },
    { id: 'jupiter', name: 'Jüpiter', order: 5, volumeRank: 1, type: 'gazsal', hasMoon: true, hasRing: true, color: '#D49E6A', accent: '#A16838', ballModel: 'Basketbol topu', scalePx: 58, note: '5. sıra • Hacimce en büyük (1.) • Asteroit kuşağına en yakın gazsal • Uydulu ve halkalı.' },
    { id: 'saturn', name: 'Satürn', order: 6, volumeRank: 2, type: 'gazsal', hasMoon: true, hasRing: true, color: '#E0C887', accent: '#B09248', ballModel: 'Futbol topu', scalePx: 48, note: '6. sıra • Hacimce 2. • Halkaları en belirgin gezegen • Uydulu ve halkalı.' },
    { id: 'uranus', name: 'Uranüs', order: 7, volumeRank: 3, type: 'gazsal', hasMoon: true, hasRing: true, color: '#7EC8D2', accent: '#4997A2', ballModel: 'Tenis topu', scalePx: 36, note: '7. sıra • Hacimce 3. • Yan yatmış varil gibi döner • Uydulu ve halkalı.' },
    { id: 'neptun', name: 'Neptün', order: 8, volumeRank: 4, type: 'gazsal', hasMoon: true, hasRing: true, color: '#4B78C7', accent: '#2E5398', ballModel: 'Pinpon topu', scalePx: 34, note: '8. sıra (en uzak) • Hacimce 4. (en küçük gazsal) • Uydulu ve halkalı.' }
  ];

  // ==========================================================================
  // HAFTA 2 — KONU GÖRSELİ: Hacim Sıralaması + Meteor Yolculuğu Animasyonu
  // ==========================================================================
  function mountWeek2Visual(container) {
    if (!container) return;
    const byVolume = PLANETS.slice().sort(function (a, b) { return a.volumeRank - b.volumeRank; });
    let activeVolId = 'jupiter';

    container.innerHTML =
      '<div class="d1-w2-visual">' +
        '<div class="d1-subbox">' +
          '<div class="fen-stage-head">' +
            '<h4 class="fen-stage-title">📏 Hacimce Büyükten Küçüğe Gezegen Ölçeği (1. Jüpiter → 8. Merkür)</h4>' +
            '<span class="fen-unit-badge fen-unit-badge--ready">Tıkla &amp; Karşılaştır</span>' +
          '</div>' +
          '<div class="d1-vol-row" id="d1-vol-row"></div>' +
          '<div class="d1-vol-detail" id="d1-vol-detail"></div>' +
        '</div>' +
        '<div class="d1-subbox">' +
          '<div class="fen-stage-head">' +
            '<h4 class="fen-stage-title">☄️ Canlı Animasyon: Gök Taşı → Meteor → Meteorit → Meteor Çukuru</h4>' +
            '<button type="button" class="bookmark-pill" id="d1-meteor-play">⏸ Duraklat</button>' +
          '</div>' +
          '<canvas id="d1-meteor-canvas" class="d1-canvas" width="740" height="215" aria-label="Gök taşı meteor meteorit animasyonu"></canvas>' +
          '<div class="d1-meteor-caption" id="d1-meteor-caption"></div>' +
        '</div>' +
      '</div>';

    const volRow = container.querySelector('#d1-vol-row');
    const volDetail = container.querySelector('#d1-vol-detail');

    function renderVol() {
      const sel = byVolume.find(function (p) { return p.id === activeVolId; }) || byVolume[0];
      volRow.innerHTML = byVolume.map(function (p) {
        const isSel = p.id === activeVolId;
        return (
          '<button type="button" class="d1-vol-btn' + (isSel ? ' is-selected' : '') + '" data-vol-id="' + p.id + '">' +
            '<span class="d1-vol-rank">#' + p.volumeRank + '</span>' +
            '<span class="d1-vol-sphere" style="width:' + p.scalePx + 'px;height:' + p.scalePx + 'px;background:' + p.color + ';border-color:' + p.accent + ';"></span>' +
            '<span class="d1-vol-name">' + esc(p.name) + '</span>' +
          '</button>'
        );
      }).join('');
      volDetail.innerHTML =
        '<strong>' + sel.volumeRank + '. En Büyük: ' + esc(sel.name) + '</strong> (' + (sel.type === 'karasal' ? 'Karasal' : 'Gazsal') + ') — ' +
        esc(sel.note) + ' <em>MEB Top Modeli: ' + esc(sel.ballModel) + '</em>';

      volRow.querySelectorAll('[data-vol-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeVolId = btn.getAttribute('data-vol-id');
          renderVol();
        });
      });
    }
    renderVol();

    // Meteor Yolculuğu Canvas Animasyonu (12 sn döngü)
    const canvas = container.querySelector('#d1-meteor-canvas');
    const ctx = canvas.getContext('2d');
    const playBtn = container.querySelector('#d1-meteor-play');
    const captionEl = container.querySelector('#d1-meteor-caption');
    let playing = true;
    let elapsed = 0;
    let lastTs = performance.now();

    playBtn.addEventListener('click', function () {
      playing = !playing;
      playBtn.textContent = playing ? '⏸ Duraklat' : '▶ Oynat';
      lastTs = performance.now();
    });

    function drawMeteor(sec) {
      const w = canvas.width;
      const h = canvas.height;
      // Arka plan: Sol uzay → Orta atmosfer → Sağ yeryüzü
      const bg = ctx.createLinearGradient(0, 0, w, 0);
      bg.addColorStop(0, '#0E1724');
      bg.addColorStop(0.38, '#162740');
      bg.addColorStop(0.68, '#2C5C8A');
      bg.addColorStop(1, '#5882A8');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Atmosfer sınırı yayı
      ctx.strokeStyle = 'rgba(135, 206, 250, 0.55)';
      ctx.setLineDash([6, 5]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(275, 10);
      ctx.quadraticCurveTo(255, h / 2, 275, h - 10);
      ctx.stroke();
      ctx.setLineDash([]);

      // Yeryüzü şeridi (sağ alt)
      ctx.fillStyle = '#6E5A3E';
      ctx.beginPath();
      ctx.moveTo(470, h);
      ctx.lineTo(490, 168);
      ctx.lineTo(w, 168);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Bölge başlıkları
      ctx.font = '700 12px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#E8E3D2';
      ctx.fillText('1. UZAY (Gök Taşı)', 135, 24);
      ctx.fillStyle = '#FFE58A';
      ctx.fillText('2. ATMOSFER (Meteor)', 405, 24);
      ctx.fillStyle = '#F9F5E7';
      ctx.fillText('3. YERYÜZÜ (Meteorit & Çukur)', 620, 24);

      const t = (sec % 12) / 12; // 0..1
      let stageTxt = '';

      if (t < 0.32) {
        const p = t / 0.32;
        const x = 45 + p * 215;
        const y = 62 + p * 24;
        ctx.fillStyle = '#B8A98E';
        ctx.beginPath();
        ctx.arc(x, y, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#8C7B61';
        ctx.beginPath();
        ctx.arc(x - 3, y - 2, 4, 0, Math.PI * 2);
        ctx.fill();
        stageTxt = '🪨 1. Aşama — Gök Taşı: Asteroit Kuşağı’ndan kopan kaya/metal parçası uzay boşluğunda Dünya’ya doğru ilerliyor.';
      } else if (t < 0.68) {
        const p = (t - 0.32) / 0.36;
        const x = 260 + p * 310;
        const y = 86 + p * 78;
        // Ateş kuyruğu (sürtünme ile yanma)
        const tail = ctx.createLinearGradient(x - 95, y - 25, x, y);
        tail.addColorStop(0, 'rgba(255,140,40,0)');
        tail.addColorStop(0.55, 'rgba(255,175,55,0.65)');
        tail.addColorStop(1, '#FFF4B0');
        ctx.strokeStyle = tail;
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x - 95, y - 24);
        ctx.lineTo(x, y);
        ctx.stroke();

        ctx.fillStyle = '#FFF3A8';
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fill();
        stageTxt = '🔥 2. Aşama — Meteor: Atmosfere girince hava sürtünmesiyle akkor hâle gelip ışık izi (halk arasında “yıldız kayması”) oluşturuyor!';
      } else {
        const p = (t - 0.68) / 0.32;
        const ix = 585;
        const iy = 168;
        // Meteor çukuru + düşen meteorit
        ctx.fillStyle = '#4B3C27';
        ctx.beginPath();
        ctx.ellipse(ix, iy + 4, 42, 13, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2F261A';
        ctx.beginPath();
        ctx.arc(ix, iy + 2, 9, 0, Math.PI * 2);
        ctx.fill();
        // Şok halkası (ilk yarıda)
        if (p < 0.5) {
          ctx.strokeStyle = 'rgba(255, 226, 138,' + (1 - p * 2).toFixed(2) + ')';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(ix, iy, 12 + p * 70, Math.PI, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = '#FFF5C2';
        ctx.font = '700 11px Nunito, sans-serif';
        ctx.fillText('Meteorit & Meteor Çukuru (30 Ekim 1989 Sivas Yıldızeli)', ix, 122);
        stageTxt = '💥 3. Aşama — Meteorit & Meteor Çukuru: Atmosferde tamamen yanmayıp yeryüzüne düşen parça meteorittir (Örn: 30 Ekim 1989 Sivas Yıldızeli).';
      }

      captionEl.textContent = stageTxt;
    }

    function loop(now) {
      if (!canvas.isConnected) return false;
      const dt = Math.min(80, now - lastTs);
      lastTs = now;
      if (playing) elapsed += dt;
      drawMeteor(elapsed / 1000);
      return true;
    }
    drawMeteor(0);
    startRaf(loop);
  }

  // ==========================================================================
  // HAFTA 2 — DENEY: Gezegen Filtreleme & MEB Top Modelleme Laboratuvarı
  // ==========================================================================
  function mountWeek2Lab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    let activeFilter = 'all';
    const ballTasks = [
      { id: 'b1', ball: '🏀 Basketbol Topu (En Büyük — Hacim 1.)', answer: 'jupiter' },
      { id: 'b2', ball: '⚽ Futbol Topu (Hacim 2. — Belirgin Halkalı)', answer: 'saturn' },
      { id: 'b3', ball: '🎾 Tenis Topu (Hacim 3. — Gazsal)', answer: 'uranus' },
      { id: 'b4', ball: '🏓 Pinpon Topu (Hacim 4. — En Küçük Gazsal)', answer: 'neptun' },
      { id: 'b5', ball: '🔵 Büyük Misket (Hacim 5. — En Büyük Karasal)', answer: 'dunya' },
      { id: 'b6', ball: '⚪ Mercimek Tanesi (Hacim 8. — En Küçük Gezegen)', answer: 'merkur' }
    ];
    const choices = {};
    let feedback = null;
    let labDone = false;

    const FILTERS = [
      { id: 'all', label: 'Tümü (8)' },
      { id: 'karasal', label: 'Karasal (4)' },
      { id: 'gazsal', label: 'Gazsal (4)' },
      { id: 'moon_yes', label: 'Uydusu Olanlar (6)' },
      { id: 'moon_no', label: 'Uydusu Olmayanlar (2)' },
      { id: 'ring_yes', label: 'Halkası Olanlar (4)' },
      { id: 'ring_no', label: 'Halkası Olmayanlar (4)' }
    ];

    function matchFilter(p, fid) {
      if (fid === 'karasal') return p.type === 'karasal';
      if (fid === 'gazsal') return p.type === 'gazsal';
      if (fid === 'moon_yes') return p.hasMoon;
      if (fid === 'moon_no') return !p.hasMoon;
      if (fid === 'ring_yes') return p.hasRing;
      if (fid === 'ring_no') return !p.hasRing;
      return true;
    }

    function render() {
      const filterBtns = FILTERS.map(function (f) {
        return '<button type="button" class="u1-stage-jump' + (activeFilter === f.id ? ' is-active' : '') + '" data-pfilter="' + f.id + '">' + esc(f.label) + '</button>';
      }).join('');

      const filteredPlanets = PLANETS.filter(function (p) { return matchFilter(p, activeFilter); });
      const cardsHtml = filteredPlanets.map(function (p) {
        return (
          '<div class="d1-filter-card">' +
            '<span class="u1-dot" style="background:' + p.color + ';width:15px;height:15px;"></span>' +
            '<div><strong>' + esc(p.name) + '</strong> <small>(Hacim #' + p.volumeRank + ')</small>' +
            '<div style="font-size:0.75rem;color:var(--ink-muted);">' + (p.type === 'karasal' ? 'Karasal' : 'Gazsal') + ' • Uydu: ' + (p.hasMoon ? 'Var' : 'Yok') + ' • Halka: ' + (p.hasRing ? 'Var' : 'Yok') + '</div></div>' +
          '</div>'
        );
      }).join('');

      const modelRows = ballTasks.map(function (bt) {
        const val = choices[bt.id] || '';
        const checked = Boolean(feedback);
        const ok = checked && val === bt.answer;
        const bad = checked && val !== bt.answer;
        const optsHtml = ['<option value="">— Gezegen Seç —</option>'].concat(
          PLANETS.map(function (p) {
            return '<option value="' + p.id + '"' + (val === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>';
          })
        ).join('');
        return (
          '<div class="u1-trait-row' + (ok ? ' is-correct' : '') + (bad ? ' is-wrong' : '') + '">' +
            '<div class="u1-trait-clue">' + esc(bt.ball) + '</div>' +
            '<select class="fen-input" data-ball-id="' + bt.id + '"' + (labDone ? ' disabled' : '') + '>' + optsHtml + '</select>' +
          '</div>'
        );
      }).join('');

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-lab-stage">' +
            '<h4 class="fen-stage-title">🔎 1. Bölüm: Gezegen Sınıflandırma Filtresi</h4>' +
            '<div class="u1-anim-stage-btns" style="margin:8px 0 10px;">' + filterBtns + '</div>' +
            '<div class="d1-filter-grid">' + cardsHtml + '</div>' +
          '</div>' +
          '<div class="u1-lab-stage u1-lab-stage--two">' +
            '<div class="fen-stage-head">' +
              '<h4 class="fen-stage-title">🏀 2. Bölüm: MEB Top Modelleme Görevi (Cenk ve Ayperi Modeli)</h4>' +
              '<span class="fen-unit-badge ' + (labDone ? 'fen-unit-badge--ready' : '') + '">' + (labDone ? '✓ Tamamlandı (+35 XP)' : '6 Ölçek') + '</span>' +
            '</div>' +
            '<p style="margin:0 0 10px;font-size:0.85rem;">Güneş için dev bir plaj topu kullandık! Şimdi hacim sırasına göre her topu/nesneyi doğru gezegenle eşleştir:</p>' +
            '<div class="u1-trait-list">' + modelRows + '</div>' +
            (feedback ? '<div class="fen-quiz-explain' + (feedback.ok ? '' : ' is-warm-fix') + '">' + esc(feedback.msg) + '</div>' : '') +
            '<div class="fen-action-row" style="margin-top:10px;">' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-w2-check"' + (labDone ? ' disabled' : '') + '>✓ Modeli Kontrol Et</button>' +
              '<button type="button" class="bookmark-pill" id="btn-w2-reset">↻ Sıfırla</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-pfilter]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeFilter = btn.getAttribute('data-pfilter');
          render();
        });
      });

      container.querySelectorAll('[data-ball-id]').forEach(function (sel) {
        sel.addEventListener('change', function () {
          choices[sel.getAttribute('data-ball-id')] = sel.value;
          feedback = null;
        });
      });

      const chk = document.getElementById('btn-w2-check');
      if (chk) {
        chk.addEventListener('click', function () {
          const empty = ballTasks.filter(function (b) { return !choices[b.id]; }).length;
          if (empty > 0) {
            feedback = { ok: false, msg: 'Henüz ' + empty + ' model boş kaldı; hepsini seçip kontrol et!' };
            render();
            return;
          }
          const wrong = ballTasks.filter(function (b) { return choices[b.id] !== b.answer; });
          if (wrong.length === 0) {
            labDone = true;
            feedback = { ok: true, msg: '🎉 Harika! MEB ölçekli top modellemesini kusursuz tamamladın!' };
            onLabComplete({ labId: 'w2_ball_model', xp: 35, label: 'Gezegen Filtreleme & Top Modelleme Deneyi' });
          } else {
            feedback = { ok: false, msg: '🌱 ' + (6 - wrong.length) + ' / 6 doğru! İpucu: Jüpiter > Satürn > Uranüs > Neptün > Dünya > Venüs > Mars > Merkür.' };
          }
          render();
        });
      }

      const rst = document.getElementById('btn-w2-reset');
      if (rst) {
        rst.addEventListener('click', function () {
          Object.keys(choices).forEach(function (k) { delete choices[k]; });
          feedback = null;
          labDone = false;
          render();
        });
      }
    }

    render();
  }

  // ==========================================================================
  // HAFTA 3 — DENEY: 3 Cisimli Tutulma Modeli Kurucu (El Feneri + Plaj Topu + Tenis Topu)
  // ==========================================================================
  function mountWeek3Lab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    let midBody = 'ay';     // 'ay' | 'dunya'
    let rightBody = 'dunya';
    let tiltMode = 'aligned'; // 'aligned' | 'tilted'
    let madeSolar = false;
    let madeLunar = false;
    let awarded = false;

    function render() {
      const isSolar = tiltMode === 'aligned' && midBody === 'ay' && rightBody === 'dunya';
      const isLunar = tiltMode === 'aligned' && midBody === 'dunya' && rightBody === 'ay';

      if (isSolar) madeSolar = true;
      if (isLunar) madeLunar = true;

      if (madeSolar && madeLunar && !awarded) {
        awarded = true;
        onLabComplete({ labId: 'w3_eclipse_builder', xp: 35, label: '3 Cisimli Tutulma Modeli Kurucu' });
      }

      let report = '';
      if (tiltMode === 'tilted') {
        report = '📐 Yörünge ~5° eğik olduğu için gölge konisi diğer topun üstünden geçer → Tutulma OLMAZ!';
      } else if (isSolar) {
        report = '☀️ GÜNEŞ TUTULMASI OLUŞTU! El feneri (Güneş) → Tenis topu (Ay) → Plaj topu (Dünya). Tenis topunun dar gölgesi Plaj topunun gündüz yüzüne düşer (Yeni Ay).';
      } else if (isLunar) {
        report = '🌕 AY TUTULMASI OLUŞTU! El feneri (Güneş) → Plaj topu (Dünya) → Tenis topu (Ay). Plaj topunun geniş gölgesi Tenis topunu tamamen örter (Dolunay).';
      }

      const midY = tiltMode === 'tilted' ? 88 : 115;
      const rightY = 115;

      const svgHtml =
        '<svg viewBox="0 0 700 220" class="u1-space-svg" role="img" aria-label="El feneri, plaj topu ve tenis topu tutulma modeli">' +
          '<rect x="0" y="0" width="700" height="220" rx="14" fill="#101B28"/>' +
          // Işınlar
          '<polygon points="105,82 650,48 650,182 105,148" fill="rgba(255,235,140,0.12)"/>' +
          // El Feneri (Güneş)
          '<rect x="26" y="96" width="58" height="38" rx="6" fill="#D98B2B" stroke="#F4D576" stroke-width="2"/>' +
          '<polygon points="84,96 108,82 108,148 84,134" fill="#F7AF3E"/>' +
          '<text x="64" y="172" text-anchor="middle" class="u1-svg-label">🔦 El Feneri</text>' +
          '<text x="64" y="187" text-anchor="middle" class="u1-svg-sub">(Güneş)</text>' +
          // Orta cismin daralan gölge konisi
          (midBody === 'ay'
            ? '<polygon points="340,' + (midY - 14) + ' 545,' + (midY - 6) + ' 545,' + (midY + 6) + ' 340,' + (midY + 14) + '" fill="rgba(5,9,15,0.82)"/>'
            : '<polygon points="340,' + (midY - 34) + ' 635,' + (midY - 22) + ' 635,' + (midY + 22) + ' 340,' + (midY + 34) + '" fill="rgba(5,9,15,0.82)"/>') +
          // Orta Cisim
          (midBody === 'ay'
            ? '<circle cx="340" cy="' + midY + '" r="14" fill="#C9E265" stroke="#8FA668" stroke-width="2"/><text x="340" y="' + (midY + 34) + '" text-anchor="middle" class="u1-svg-label">🎾 Tenis Topu (Ay)</text>'
            : '<circle cx="340" cy="' + midY + '" r="34" fill="#4B8EC9" stroke="#F4D576" stroke-width="2"/><text x="340" y="' + (midY + 54) + '" text-anchor="middle" class="u1-svg-label">🏐 Plaj Topu (Dünya)</text>') +
          // Sağ Cisim
          (rightBody === 'dunya'
            ? '<circle cx="555" cy="' + rightY + '" r="34" fill="#4B8EC9" stroke="#87C5F5" stroke-width="2"/>' +
              (isSolar ? '<circle cx="525" cy="' + rightY + '" r="7" fill="#080D14" stroke="#F4D576" stroke-width="1.5"/>' : '') +
              '<text x="555" y="170" text-anchor="middle" class="u1-svg-label">🏐 Plaj Topu (Dünya)</text>'
            : '<circle cx="555" cy="' + rightY + '" r="14" fill="' + (isLunar ? '#A84E3B' : '#C9E265') + '" stroke="#E2E8CE" stroke-width="2"/>' +
              '<text x="555" y="152" text-anchor="middle" class="u1-svg-label">🎾 Tenis Topu (Ay)</text>') +
        '</svg>';

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission">' +
            '<div class="u1-mission-top">' +
              '<strong>🎯 Görev: Hem Güneş hem Ay Tutulması Modelini Kur (' + ((madeSolar ? 1 : 0) + (madeLunar ? 1 : 0)) + ' / 2)</strong>' +
              '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Tamamlandı (+35 XP)' : '2 Model Kur') + '</span>' +
            '</div>' +
            '<div class="u1-mission-chips">' +
              '<span class="u1-mission-chip' + (madeSolar ? ' is-done' : '') + '">☀️ Güneş Tutulması Modeli' + (madeSolar ? ' ✓' : '') + '</span>' +
              '<span class="u1-mission-chip' + (madeLunar ? ' is-done' : '') + '">🌕 Ay Tutulması Modeli' + (madeLunar ? ' ✓' : '') + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="u1-space-stage">' + svgHtml + '</div>' +
          '<div class="fen-action-row" style="margin-top:4px;">' +
            '<button type="button" class="bookmark-pill' + (midBody === 'ay' ? ' bookmark-pill--accent' : '') + '" id="btn-w3-solar">🔦 → 🎾 Ay → 🏐 Dünya</button>' +
            '<button type="button" class="bookmark-pill' + (midBody === 'dunya' ? ' bookmark-pill--accent' : '') + '" id="btn-w3-lunar">🔦 → 🏐 Dünya → 🎾 Ay</button>' +
            '<button type="button" class="bookmark-pill" id="btn-w3-tilt">' + (tiltMode === 'aligned' ? '📐 5° Eğik Yap (Tutulma Olmaz)' : '🎯 Aynı Hizaya Getir (0°)') + '</button>' +
          '</div>' +
          '<div class="fen-lab-result">' + esc(report) + '</div>' +
        '</div>';

      document.getElementById('btn-w3-solar').addEventListener('click', function () {
        midBody = 'ay'; rightBody = 'dunya'; tiltMode = 'aligned'; render();
      });
      document.getElementById('btn-w3-lunar').addEventListener('click', function () {
        midBody = 'dunya'; rightBody = 'ay'; tiltMode = 'aligned'; render();
      });
      document.getElementById('btn-w3-tilt').addEventListener('click', function () {
        tiltMode = tiltMode === 'aligned' ? 'tilted' : 'aligned'; render();
      });
    }

    render();
  }

  // ==========================================================================
  // HAFTA 4 — KONU GÖRSELİ: Döngülü Ay Evreleri Animasyonu
  // ==========================================================================
  function mountWeek4Visual(container) {
    if (!container) return;
    container.innerHTML =
      '<div class="d1-subbox">' +
        '<div class="fen-stage-head">' +
          '<h4 class="fen-stage-title">🌓 Döngülü Ay Evreleri Animasyonu (Güneş — Dünya — Ay)</h4>' +
          '<button type="button" class="bookmark-pill" id="d1-w4-play">⏸ Duraklat</button>' +
        '</div>' +
        '<canvas id="d1-w4-canvas" class="d1-canvas" width="740" height="230" aria-label="Döngülü Ay evreleri animasyonu"></canvas>' +
        '<div class="d1-meteor-caption" id="d1-w4-caption"></div>' +
      '</div>';

    const canvas = container.querySelector('#d1-w4-canvas');
    const ctx = canvas.getContext('2d');
    const playBtn = container.querySelector('#d1-w4-play');
    const capEl = container.querySelector('#d1-w4-caption');
    let playing = true;
    let deg = 0;
    let lastTs = performance.now();

    playBtn.addEventListener('click', function () {
      playing = !playing;
      playBtn.textContent = playing ? '⏸ Duraklat' : '▶ Oynat';
      lastTs = performance.now();
    });

    function phaseLabel(a) {
      if (a < 20 || a >= 340) return { name: 'Yeni Ay (0°)', note: 'Güneş – Ay – Dünya hizası → Güneş Tutulması bu evrede olabilir!' };
      if (a < 70) return { name: 'Büyüyen Hilal', note: 'Dünya’dan bakıldığında sağ kenarda ince hilal görünür.' };
      if (a <= 110) return { name: 'İlk Dördün (90°)', note: 'Sağ yarısı (D harfi gibi) aydınlıktır; hizasız olduğu için tutulma olmaz.' };
      if (a < 160) return { name: 'Büyüyen Şişkin Ay', note: 'Aydınlık bölge yarıyı aşar ve Dolunay’a yaklaşır.' };
      if (a <= 200) return { name: 'Dolunay (180°)', note: 'Güneş – Dünya – Ay hizası → Ay Tutulması bu evrede olabilir!' };
      if (a < 250) return { name: 'Küçülen Şişkin Ay', note: 'Dolunay’dan sonra sağ kenar kararmaya başlar.' };
      if (a <= 290) return { name: 'Son Dördün (270°)', note: 'Sol yarısı (ters D) aydınlıktır; tutulma olmaz.' };
      return { name: 'Küçülen Hilal', note: 'Sol kenarda ince hilal kalır ve tekrar Yeni Ay’a dönülür.' };
    }

    function draw() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#0F1A26';
      ctx.fillRect(0, 0, w, h);

      // Solda Güneş
      const sg = ctx.createRadialGradient(36, h / 2, 10, 36, h / 2, 72);
      sg.addColorStop(0, '#FFF4AD');
      sg.addColorStop(0.6, '#F7A938');
      sg.addColorStop(1, 'rgba(247,169,56,0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(36, h / 2, 72, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFE58A';
      ctx.font = '700 12px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Güneş', 42, h - 18);

      // Ortada Dünya & Yörünge
      const ex = 310;
      const ey = h / 2;
      const or = 82;
      ctx.strokeStyle = 'rgba(199,211,155,0.4)';
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(ex, ey, or, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#4B8EC9';
      ctx.beginPath();
      ctx.arc(ex, ey, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(8,14,22,0.55)';
      ctx.beginPath();
      ctx.arc(ex, ey, 22, -Math.PI / 2, Math.PI / 2);
      ctx.fill();
      ctx.fillStyle = '#E8F3FC';
      ctx.fillText('Dünya', ex, ey + 36);

      const rad = (deg * Math.PI) / 180;
      const mx = ex - Math.cos(rad) * or;
      const my = ey + Math.sin(rad) * or;
      ctx.fillStyle = '#EAE4D0';
      ctx.beginPath();
      ctx.arc(mx, my, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#252E38';
      ctx.beginPath();
      ctx.arc(mx, my, 12, -Math.PI / 2, Math.PI / 2);
      ctx.fill();

      // Sağda Dünya'dan Görünüm Önizleme
      const vx = 590;
      const vy = h / 2;
      const vr = 56;
      ctx.save();
      ctx.beginPath();
      ctx.arc(vx, vy, vr, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = '#1E2733';
      ctx.fillRect(vx - vr, vy - vr, vr * 2, vr * 2);
      const cosA = Math.cos(rad);
      const rx = Math.abs(cosA) * vr;
      ctx.fillStyle = '#F4ECCF';
      ctx.beginPath();
      if (deg < 180) ctx.arc(vx, vy, vr, -Math.PI / 2, Math.PI / 2);
      else ctx.arc(vx, vy, vr, Math.PI / 2, (3 * Math.PI) / 2);
      ctx.fill();
      ctx.fillStyle = (deg < 180 ? (cosA >= 0 ? '#1E2733' : '#F4ECCF') : (cosA <= 0 ? '#F4ECCF' : '#1E2733'));
      ctx.beginPath();
      ctx.ellipse(vx, vy, rx, vr, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = 'rgba(244,236,207,0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(vx, vy, vr, 0, Math.PI * 2);
      ctx.stroke();

      const info = phaseLabel(deg);
      ctx.fillStyle = '#F4D576';
      ctx.fillText('Dünya’dan Görünüm: ' + info.name, vx, h - 18);
      capEl.textContent = '🌙 ' + info.name + ' — ' + info.note;
    }

    function loop(now) {
      if (!canvas.isConnected) return false;
      const dt = Math.min(80, now - lastTs);
      lastTs = now;
      if (playing) deg = (deg + (dt / 1000) * 28) % 360;
      draw();
      return true;
    }
    draw();
    startRaf(loop);
  }

  // ==========================================================================
  // HAFTA 5 — KONU GÖRSELİ: Kuvvetin 4 Özelliği (Pusula + 1 Kare = 1 N Vektör Animasyonu)
  // ==========================================================================
  function mountWeek5Visual(container) {
    if (!container) return;
    container.innerHTML =
      '<div class="d1-subbox">' +
        '<div class="fen-stage-head">' +
          '<h4 class="fen-stage-title">🧭 Kuvvetin 4 Özelliği Canlı Vektör Animasyonu (1 Kare = 1 N)</h4>' +
          '<button type="button" class="bookmark-pill" id="d1-w5-play">⏸ Duraklat</button>' +
        '</div>' +
        '<canvas id="d1-w5-canvas" class="d1-canvas" width="740" height="235" aria-label="Kuvvetin uygulama noktası, doğrultu, yön ve büyüklük animasyonu"></canvas>' +
        '<div class="d1-meteor-caption" id="d1-w5-caption"></div>' +
      '</div>';

    const canvas = container.querySelector('#d1-w5-canvas');
    const ctx = canvas.getContext('2d');
    const playBtn = container.querySelector('#d1-w5-play');
    const capEl = container.querySelector('#d1-w5-caption');
    let playing = true;
    let elapsed = 0;
    let lastTs = performance.now();

    playBtn.addEventListener('click', function () {
      playing = !playing;
      playBtn.textContent = playing ? '⏸ Duraklat' : '▶ Oynat';
      lastTs = performance.now();
    });

    const demos = [
      { label: 'Doğu Yönünde 4 N (Doğu–Batı Doğrultusu)', dx: 1, dy: 0, units: 4, color: '#6F854C', desc: 'Uygulama noktası kutunun sağ yüzü, doğrultu Doğu–Batı, yön Doğu, büyüklük 4 kare = 4 N.' },
      { label: 'Batı Yönünde 6 N (Doğu–Batı Doğrultusu)', dx: -1, dy: 0, units: 6, color: '#C45D3E', desc: 'Aynı doğrultuda (Doğu–Batı) fakat zıt yönde (Batı); 6 kare uzunluk = 6 N!' },
      { label: 'Kuzey Yönünde 3 N (Kuzey–Güney Doğrultusu)', dx: 0, dy: -1, units: 3, color: '#3F83C2', desc: 'Düşey doğrultu (Kuzey–Güney), yön Kuzey, büyüklük 3 kare = 3 N.' },
      { label: 'Güney Yönünde 3 N (Kuzey–Güney Doğrultusu)', dx: 0, dy: 1, units: 3, color: '#D98B2B', desc: 'Düşey doğrultu (Kuzey–Güney), yön Güney, büyüklük 3 kare = 3 N.' }
    ];

    function draw(sec) {
      const w = canvas.width;
      const h = canvas.height;
      const idx = Math.floor((sec % 16) / 4);
      const localT = (sec % 4) / 4;
      const d = demos[idx];

      ctx.fillStyle = '#F7F2E2';
      ctx.fillRect(0, 0, w, h);

      // Kareli ızgara (1 kare = 24 px = 1 N)
      const step = 24;
      ctx.strokeStyle = 'rgba(140,130,109,0.22)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y <= h; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Sağ üst pusula gülü
      const px = 665;
      const py = 58;
      ctx.strokeStyle = '#625A48';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(px, py - 24); ctx.lineTo(px, py + 24); ctx.moveTo(px - 24, py); ctx.lineTo(px + 24, py); ctx.stroke();
      ctx.fillStyle = '#3A3428';
      ctx.font = '800 11px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('K', px, py - 29);
      ctx.fillText('G', px, py + 37);
      ctx.fillText('B', px - 33, py + 4);
      ctx.fillText('D', px + 33, py + 4);

      // Merkezdeki kutu
      const cx = 360;
      const cy = 120;
      ctx.fillStyle = '#DFC97B';
      ctx.strokeStyle = '#7D6022';
      ctx.lineWidth = 2.5;
      ctx.fillRect(cx - 24, cy - 24, 48, 48);
      ctx.strokeRect(cx - 24, cy - 24, 48, 48);
      ctx.fillStyle = '#3A3428';
      ctx.font = '700 12px Nunito, sans-serif';
      ctx.fillText('Kutu', cx, cy + 4);

      // Doğrultu kesikli ekseni
      ctx.strokeStyle = 'rgba(86,106,58,0.45)';
      ctx.setLineDash([6, 4]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      if (d.dx !== 0) { ctx.moveTo(96, cy); ctx.lineTo(624, cy); }
      else { ctx.moveTo(cx, 12); ctx.lineTo(cx, h - 12); }
      ctx.stroke();
      ctx.setLineDash([]);

      // Uygulama noktası + büyüyen vektör oku
      const grow = Math.min(1, localT * 1.8);
      const sx = cx + d.dx * 24;
      const sy = cy + d.dy * 24;
      const ex = sx + d.dx * d.units * step * grow;
      const ey = sy + d.dy * d.units * step * grow;

      ctx.strokeStyle = d.color;
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      // Ok başı
      ctx.fillStyle = d.color;
      ctx.beginPath();
      if (d.dx > 0) { ctx.moveTo(ex + 10, ey); ctx.lineTo(ex - 4, ey - 7); ctx.lineTo(ex - 4, ey + 7); }
      else if (d.dx < 0) { ctx.moveTo(ex - 10, ey); ctx.lineTo(ex + 4, ey - 7); ctx.lineTo(ex + 4, ey + 7); }
      else if (d.dy < 0) { ctx.moveTo(ex, ey - 10); ctx.lineTo(ex - 7, ey + 4); ctx.lineTo(ex + 7, ey + 4); }
      else { ctx.moveTo(ex, ey + 10); ctx.lineTo(ex - 7, ey - 4); ctx.lineTo(ex + 7, ey - 4); }
      ctx.closePath();
      ctx.fill();

      // Uygulama noktası kırmızı vurgusu
      ctx.fillStyle = '#C45D3E';
      ctx.beginPath();
      ctx.arc(sx, sy, 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#3A3428';
      ctx.font = '800 13px Nunito, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('1 Kare = 1 N  •  ' + d.label, 14, 22);

      capEl.textContent = '📐 ' + d.desc;
    }

    function loop(now) {
      if (!canvas.isConnected) return false;
      const dt = Math.min(80, now - lastTs);
      lastTs = now;
      if (playing) elapsed += dt;
      draw(elapsed / 1000);
      return true;
    }
    draw(0);
    startRaf(loop);
  }

  // ==========================================================================
  // HAFTA 5 — DENEY: Görsel Kuvvet Oluşturucu (Tekerlekli Kutu + Yön/Büyüklük)
  // ==========================================================================
  function mountWeek5Lab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    let dir = 'east';
    let mag = 8;
    const testedDirs = { east: true, west: false, north: false, south: false };
    let awarded = false;

    const DIR_META = {
      east: { name: 'Doğu', axis: 'Doğu – Batı (Yatay)', dx: 1, dy: 0, color: '#566A3A' },
      west: { name: 'Batı', axis: 'Doğu – Batı (Yatay)', dx: -1, dy: 0, color: '#C45D3E' },
      north: { name: 'Kuzey', axis: 'Kuzey – Güney (Düşey)', dx: 0, dy: -1, color: '#3F83C2' },
      south: { name: 'Güney', axis: 'Kuzey – Güney (Düşey)', dx: 0, dy: 1, color: '#D98B2B' }
    };

    container.innerHTML =
      '<div class="u1-planets-lab">' +
        '<div class="u1-moon-mission">' +
          '<div class="u1-mission-top">' +
            '<strong id="w5-mission-txt">🎯 Görev: 4 Yönde de Kuvvet Uygula (1 / 4)</strong>' +
            '<span class="fen-unit-badge" id="w5-badge">Tüm Yönleri Dene</span>' +
          '</div>' +
        '</div>' +
        '<div id="w5-svg-host"></div>' +
        '<div class="d1-control-grid">' +
          '<div class="u1-moon-btnrow">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" data-fdir="east">→ Doğu</button>' +
            '<button type="button" class="bookmark-pill" data-fdir="west">← Batı</button>' +
            '<button type="button" class="bookmark-pill" data-fdir="north">↑ Kuzey</button>' +
            '<button type="button" class="bookmark-pill" data-fdir="south">↓ Güney</button>' +
          '</div>' +
          '<label class="u1-slider-label">Kuvvet Büyüklüğü: <strong id="w5-mag-val">8 N</strong> (1–20 N)' +
            '<input type="range" id="w5-mag-slider" min="1" max="20" value="8">' +
          '</label>' +
        '</div>' +
        '<div class="fen-lab-result" id="w5-result"></div>' +
      '</div>';

    const svgHost = container.querySelector('#w5-svg-host');
    const magValEl = container.querySelector('#w5-mag-val');
    const resEl = container.querySelector('#w5-result');
    const missionEl = container.querySelector('#w5-mission-txt');
    const badgeEl = container.querySelector('#w5-badge');
    const sl = container.querySelector('#w5-mag-slider');

    function update() {
      const m = DIR_META[dir];
      const count = Object.keys(testedDirs).filter(function (k) { return testedDirs[k]; }).length;
      if (count === 4 && !awarded) {
        awarded = true;
        onLabComplete({ labId: 'w5_force_builder', xp: 35, label: 'Görsel Kuvvet Oluşturucu Deneyi' });
      }

      const cx = 340 + m.dx * (mag * 3.0);
      const cy = 125 + m.dy * (mag * 0.45);
      const arrowLen = m.dx !== 0 ? (24 + mag * 6.5) : (14 + mag * 1.9);
      const sx = cx + m.dx * 24;
      const sy = cy + m.dy * 24;
      const ex = sx + m.dx * arrowLen;
      const ey = sy + m.dy * arrowLen;

      let arrowHead = '';
      if (m.dx > 0) arrowHead = '<polygon points="' + (ex + 11) + ',' + ey + ' ' + (ex - 3) + ',' + (ey - 7) + ' ' + (ex - 3) + ',' + (ey + 7) + '" fill="' + m.color + '"/>';
      else if (m.dx < 0) arrowHead = '<polygon points="' + (ex - 11) + ',' + ey + ' ' + (ex + 3) + ',' + (ey - 7) + ' ' + (ex + 3) + ',' + (ey + 7) + '" fill="' + m.color + '"/>';
      else if (m.dy < 0) arrowHead = '<polygon points="' + ex + ',' + (ey - 11) + ' ' + (ex - 7) + ',' + (ey + 3) + ' ' + (ex + 7) + ',' + (ey + 3) + '" fill="' + m.color + '"/>';
      else arrowHead = '<polygon points="' + ex + ',' + (ey + 11) + ' ' + (ex - 7) + ',' + (ey - 3) + ' ' + (ex + 7) + ',' + (ey - 3) + '" fill="' + m.color + '"/>';

      const lblX = m.dx !== 0 ? (sx + ex) / 2 : (cx + 56);
      const lblY = m.dx !== 0 ? (sy - 13) : ((sy + ey) / 2 + 4);

      svgHost.innerHTML =
        '<svg viewBox="0 0 680 250" class="u1-space-svg" role="img" aria-label="Görsel kuvvet oluşturucu sahnesi">' +
          '<rect x="0" y="0" width="680" height="250" rx="14" fill="#F4EEDB" stroke="#CBBBA0"/>' +
          '<g stroke="rgba(140,130,109,0.22)" stroke-width="1">' +
            '<line x1="340" y1="24" x2="340" y2="226" stroke-dasharray="5 4"/>' +
            '<line x1="56" y1="125" x2="624" y2="125" stroke-dasharray="5 4"/>' +
          '</g>' +
          '<text x="340" y="18" text-anchor="middle" class="svg-label-dark">KUZEY (K)</text>' +
          '<text x="340" y="242" text-anchor="middle" class="svg-label-dark">GÜNEY (G)</text>' +
          '<text x="28" y="129" text-anchor="middle" class="svg-label-dark">BATI</text>' +
          '<text x="652" y="129" text-anchor="middle" class="svg-label-dark">DOĞU</text>' +
          '<rect x="' + (cx - 24) + '" y="' + (cy - 24) + '" width="48" height="44" rx="7" fill="#DFC97B" stroke="#7D6022" stroke-width="2.2"/>' +
          '<circle cx="' + (cx - 14) + '" cy="' + (cy + 23) + '" r="6" fill="#3A3428"/>' +
          '<circle cx="' + (cx + 14) + '" cy="' + (cy + 23) + '" r="6" fill="#3A3428"/>' +
          '<text x="' + cx + '" y="' + (cy + 3) + '" text-anchor="middle" class="svg-label-dark">Kutu</text>' +
          '<line x1="' + sx + '" y1="' + sy + '" x2="' + ex + '" y2="' + ey + '" stroke="' + m.color + '" stroke-width="5" stroke-linecap="round"/>' +
          arrowHead +
          '<circle cx="' + sx + '" cy="' + sy + '" r="5" fill="#C45D3E"/>' +
          '<text x="' + lblX + '" y="' + lblY + '" text-anchor="middle" fill="' + m.color + '" font-weight="800" font-size="13">F = ' + mag + ' N</text>' +
        '</svg>';

      magValEl.textContent = mag + ' N';
      missionEl.textContent = '🎯 Görev: 4 Yönde de Kuvvet Uygula (' + count + ' / 4)';
      badgeEl.className = 'fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '');
      badgeEl.textContent = awarded ? '✓ Tamamlandı (+35 XP)' : 'Tüm Yönleri Dene';
      resEl.innerHTML =
        'Doğrultu: <strong>' + m.axis + '</strong> • Yön: <strong>' + m.name + '</strong> • Büyüklük: <strong>' + mag + ' N</strong> • Uygulama Noktası: <strong>Kutunun ' + m.name + ' Kenarı</strong>';

      container.querySelectorAll('[data-fdir]').forEach(function (btn) {
        btn.classList.toggle('bookmark-pill--accent', btn.getAttribute('data-fdir') === dir);
      });
    }

    container.querySelectorAll('[data-fdir]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        dir = btn.getAttribute('data-fdir');
        testedDirs[dir] = true;
        update();
      });
    });

    if (sl) {
      sl.addEventListener('input', function () {
        mag = Number(sl.value) || 1;
        testedDirs[dir] = true;
        update();
      });
    }

    update();
  }

  // ==========================================================================
  // HAFTA 6 — KONU GÖRSELİ: Aynı ve Zıt Yönlü Bileşke Kuvvet Canlı Animasyonu
  // ==========================================================================
  function mountWeek6Visual(container) {
    if (!container) return;
    container.innerHTML =
      '<div class="d1-subbox">' +
        '<div class="fen-stage-head">' +
          '<h4 class="fen-stage-title">⚡ Bileşke Kuvvet (R) Canlı Animasyonu: Aynı Yönlü vs. Zıt Yönlü</h4>' +
          '<button type="button" class="bookmark-pill" id="d1-w6-play">⏸ Duraklat</button>' +
        '</div>' +
        '<canvas id="d1-w6-canvas" class="d1-canvas" width="740" height="215" aria-label="Aynı ve zıt yönlü bileşke kuvvet animasyonu"></canvas>' +
        '<div class="d1-meteor-caption" id="d1-w6-caption"></div>' +
      '</div>';

    const canvas = container.querySelector('#d1-w6-canvas');
    const ctx = canvas.getContext('2d');
    const playBtn = container.querySelector('#d1-w6-play');
    const capEl = container.querySelector('#d1-w6-caption');
    let playing = true;
    let elapsed = 0;
    let lastTs = performance.now();

    playBtn.addEventListener('click', function () {
      playing = !playing;
      playBtn.textContent = playing ? '⏸ Duraklat' : '▶ Oynat';
      lastTs = performance.now();
    });

    function drawArrow(x1, y1, x2, y2, color, label) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      const dir = x2 >= x1 ? 1 : -1;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x2 + dir * 9, y2);
      ctx.lineTo(x2 - dir * 3, y2 - 6);
      ctx.lineTo(x2 - dir * 3, y2 + 6);
      ctx.closePath();
      ctx.fill();
      ctx.font = '800 12px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, (x1 + x2) / 2, y1 - 9);
    }

    function draw(sec) {
      const w = canvas.width;
      const h = canvas.height;
      const phase = Math.floor((sec % 12) / 6); // 0: Aynı yönlü, 1: Zıt yönlü
      const t = (sec % 6) / 6;

      ctx.fillStyle = '#F7F2E2';
      ctx.fillRect(0, 0, w, h);

      // Yol çizgisi
      ctx.fillStyle = '#DCD2B6';
      ctx.fillRect(0, 155, w, 60);
      ctx.strokeStyle = '#8C826D';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 155); ctx.lineTo(w, 155); ctx.stroke();

      if (phase === 0) {
        // Aynı yönlü: F1=12 N Doğu + F2=8 N Doğu → R = 20 N Doğu (hızlı gider)
        const carX = 110 + t * 430;
        ctx.fillStyle = '#6F854C';
        ctx.fillRect(carX, 112, 86, 36);
        ctx.fillStyle = '#3A3428';
        ctx.beginPath(); ctx.arc(carX + 18, 152, 9, 0, Math.PI * 2); ctx.arc(carX + 68, 152, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FCF9EE';
        ctx.font = '800 12px Nunito, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Araba', carX + 43, 134);

        drawArrow(carX + 88, 120, carX + 165, 120, '#566A3A', 'F₁ = 12 N');
        drawArrow(carX + 88, 142, carX + 140, 142, '#8FA668', 'F₂ = 8 N');

        ctx.fillStyle = '#3A3428';
        ctx.font = '800 14px Nunito, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('1. DURUM: Aynı Yönlü Kuvvetler TOPLANIR → R = 12 + 8 = 20 N (Doğu)', 18, 28);
        capEl.textContent = '➕ Aynı yönlü kuvvetler birbirini destekler; bileşke kuvvet R = F₁ + F₂ = 20 N Doğu olur ve cisim hızla Doğu’ya ilerler.';
      } else {
        // Zıt yönlü: F1=15 N Batı, F2=6 N Doğu → R = 9 N Batı
        const carX = 480 - t * 260;
        ctx.fillStyle = '#DFC97B';
        ctx.fillRect(carX, 112, 86, 36);
        ctx.fillStyle = '#3A3428';
        ctx.beginPath(); ctx.arc(carX + 18, 152, 9, 0, Math.PI * 2); ctx.arc(carX + 68, 152, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3A3428';
        ctx.font = '800 12px Nunito, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Araba', carX + 43, 134);

        drawArrow(carX - 4, 130, carX - 102, 130, '#C45D3E', 'F₁ = 15 N');
        drawArrow(carX + 90, 130, carX + 138, 130, '#566A3A', 'F₂ = 6 N');

        ctx.fillStyle = '#3A3428';
        ctx.font = '800 14px Nunito, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('2. DURUM: Zıt Yönlü Kuvvetler ÇIKARILIR → R = 15 − 6 = 9 N (Batı)', 18, 28);
        capEl.textContent = '➖ Zıt yönlü kuvvetler birbirinin etkisini azaltır; bileşke R = |15 − 6| = 9 N olup büyük kuvvet (Batı) yönündedir.';
      }
    }

    function loop(now) {
      if (!canvas.isConnected) return false;
      const dt = Math.min(80, now - lastTs);
      lastTs = now;
      if (playing) elapsed += dt;
      draw(elapsed / 1000);
      return true;
    }
    draw(0);
    startRaf(loop);
  }

  // ==========================================================================
  // HAFTA 6 — DENEY: İnteraktif Halat Çekme Yarışması (Kız & Erkek SVG Karakterler!)
  // ==========================================================================
  const TUG_CHARACTERS = [
    { id: 'elif', name: 'Elif', force: 5, gender: 'girl', shirt: '#D97B93', hair: '#5A3A28' },
    { id: 'yusuf', name: 'Yusuf', force: 8, gender: 'boy', shirt: '#4B8EC9', hair: '#3B2C24' },
    { id: 'kerem', name: 'Kerem', force: 10, gender: 'boy', shirt: '#566A3A', hair: '#2D241E' },
    { id: 'zeynep', name: 'Zeynep', force: 12, gender: 'girl', shirt: '#8E6BBF', hair: '#4A2E1B' },
    { id: 'arda', name: 'Arda', force: 15, gender: 'boy', shirt: '#D98B2B', hair: '#4B3626' },
    { id: 'defne', name: 'Defne', force: 18, gender: 'girl', shirt: '#C45D3E', hair: '#6A4128' }
  ];

  function buildCharAvatarSvg(ch, size) {
    const s = size || 38;
    const hairPath = ch.gender === 'girl'
      ? '<path d="M12,18 Q24,4 36,18 L38,30 Q34,26 32,22 L16,22 Q14,26 10,30 Z" fill="' + ch.hair + '"/>'
      : '<path d="M14,17 Q24,6 34,17 Q28,13 24,13 Q20,13 14,17 Z" fill="' + ch.hair + '"/>';
    return (
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 48 48" aria-hidden="true">' +
        '<circle cx="24" cy="24" r="22" fill="rgba(223,201,123,0.22)" stroke="' + ch.shirt + '" stroke-width="2"/>' +
        '<path d="M12,42 Q24,31 36,42 Z" fill="' + ch.shirt + '"/>' +
        '<circle cx="24" cy="20" r="9" fill="#F6D5B0"/>' +
        hairPath +
        '<circle cx="21" cy="20" r="1.4" fill="#2B2118"/><circle cx="27" cy="20" r="1.4" fill="#2B2118"/>' +
        '<path d="M21,24 Q24,27 27,24" fill="none" stroke="#8C4A32" stroke-width="1.5" stroke-linecap="round"/>' +
      '</svg>'
    );
  }

  function mountWeek6Lab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    const assignments = { elif: 'left', kerem: 'right' }; // { [charId]: 'left' | 'right' | null }
    let raceRunning = false;
    let ropeOffset = 0; // -155..+155 px (negatif = Batı, pozitif = Doğu)
    let winnerMsg = '';
    const goals = { westWin: false, eastWin: false, balanced: false };
    let awarded = false;

    function getTotals() {
      let leftSum = 0;
      let rightSum = 0;
      TUG_CHARACTERS.forEach(function (c) {
        if (assignments[c.id] === 'left') leftSum += c.force;
        else if (assignments[c.id] === 'right') rightSum += c.force;
      });
      const net = rightSum - leftSum; // >0 Doğu, <0 Batı
      return { leftSum: leftSum, rightSum: rightSum, net: net, absNet: Math.abs(net) };
    }

    function checkMission() {
      const t = getTotals();
      if (t.leftSum > 0 && t.rightSum > 0 && t.net === 0) goals.balanced = true;
      if (t.net < 0 && ropeOffset <= -120) goals.westWin = true;
      if (t.net > 0 && ropeOffset >= 120) goals.eastWin = true;
      if (goals.westWin && goals.eastWin && goals.balanced && !awarded) {
        awarded = true;
        onLabComplete({ labId: 'w6_tug_of_war', xp: 35, label: 'İnteraktif Halat Çekme Yarışması' });
      }
    }

    function renderUi() {
      const t = getTotals();
      const dirText = t.net === 0
        ? 'Dengelenmiş (R = 0 N — Halat Kıpırdamaz!)'
        : (t.net > 0 ? t.absNet + ' N Doğu →' : '← ' + t.absNet + ' N Batı');

      const rosterHtml = TUG_CHARACTERS.map(function (c) {
        const side = assignments[c.id] || null;
        return (
          '<div class="d1-tug-char' + (side ? ' is-assigned-' + side : '') + '">' +
            buildCharAvatarSvg(c, 42) +
            '<div class="d1-tug-char__info"><strong>' + esc(c.name) + '</strong><span>' + c.force + ' N</span></div>' +
            '<div class="d1-tug-char__btns">' +
              '<button type="button" class="d1-mini-btn' + (side === 'left' ? ' is-active' : '') + '" data-tug-char="' + c.id + '" data-tug-side="left">← Sol</button>' +
              '<button type="button" class="d1-mini-btn' + (side === 'right' ? ' is-active' : '') + '" data-tug-char="' + c.id + '" data-tug-side="right">Sağ →</button>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      const goalCount = (goals.westWin ? 1 : 0) + (goals.eastWin ? 1 : 0) + (goals.balanced ? 1 : 0);

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission">' +
            '<div class="u1-mission-top">' +
              '<strong>🎯 Halat Çekme Görevleri (' + goalCount + ' / 3)</strong>' +
              '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Tamamlandı (+35 XP)' : '3 Durumu Dene') + '</span>' +
            '</div>' +
            '<div class="u1-mission-chips">' +
              '<span class="u1-mission-chip' + (goals.westWin ? ' is-done' : '') + '">← Batı Kazansın' + (goals.westWin ? ' ✓' : '') + '</span>' +
              '<span class="u1-mission-chip' + (goals.eastWin ? ' is-done' : '') + '">Doğu Kazansın →' + (goals.eastWin ? ' ✓' : '') + '</span>' +
              '<span class="u1-mission-chip' + (goals.balanced ? ' is-done' : '') + '">⚖️ Eşit Denge (R = 0 N)' + (goals.balanced ? ' ✓' : '') + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="d1-tug-roster">' + rosterHtml + '</div>' +
          '<canvas id="d1-tug-canvas" class="d1-canvas" width="740" height="205" aria-label="Halat çekme yarışması sahnesi"></canvas>' +
          '<div class="d1-tug-stats">' +
            '<div class="d1-stat-pill">← Sol (Batı) Toplam: <strong>' + t.leftSum + ' N</strong></div>' +
            '<div class="d1-stat-pill d1-stat-pill--net">Bileşke (R): <strong>' + dirText + '</strong></div>' +
            '<div class="d1-stat-pill">Sağ (Doğu) Toplam →: <strong>' + t.rightSum + ' N</strong></div>' +
          '</div>' +
          '<div class="fen-action-row" style="margin-top:4px;">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-tug-start">' + (raceRunning ? '⏸ Yarışı Durdur' : '🚩 Yarışı Başlat!') + '</button>' +
            '<button type="button" class="bookmark-pill" id="btn-tug-center">↻ Halatı Ortala</button>' +
            '<button type="button" class="bookmark-pill" id="btn-tug-clear">🧹 Takımları Temizle</button>' +
          '</div>' +
          (winnerMsg ? '<div class="fen-lab-result">' + esc(winnerMsg) + '</div>' : '') +
        '</div>';

      container.querySelectorAll('[data-tug-char]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const cid = btn.getAttribute('data-tug-char');
          const side = btn.getAttribute('data-tug-side');
          assignments[cid] = (assignments[cid] === side) ? null : side;
          winnerMsg = '';
          checkMission();
          renderUi();
        });
      });

      document.getElementById('btn-tug-start').addEventListener('click', function () {
        const cur = getTotals();
        if (cur.net === 0) {
          raceRunning = false;
          winnerMsg = cur.leftSum > 0
            ? '⚖️ Sol (' + cur.leftSum + ' N) = Sağ (' + cur.rightSum + ' N)! Bileşke kuvvet R = 0 N olduğundan halat hiç kıpırdamıyor!'
            : 'Önce her iki takıma en az birer öğrenci ekle!';
          checkMission();
          renderUi();
          return;
        }
        raceRunning = !raceRunning;
        winnerMsg = '';
        renderUi();
      });

      document.getElementById('btn-tug-center').addEventListener('click', function () {
        ropeOffset = 0;
        raceRunning = false;
        winnerMsg = '';
        renderUi();
      });

      document.getElementById('btn-tug-clear').addEventListener('click', function () {
        Object.keys(assignments).forEach(function (k) { delete assignments[k]; });
        ropeOffset = 0;
        raceRunning = false;
        winnerMsg = '';
        renderUi();
      });

      drawTugCanvas();
    }

    function drawFigure(ctx, x, y, ch, facingRight) {
      // Gövde
      ctx.fillStyle = ch.shirt;
      ctx.beginPath();
      ctx.roundRect(x - 10, y - 34, 20, 26, 6);
      ctx.fill();
      // Bacaklar
      ctx.strokeStyle = '#3A3428';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x - 4, y - 8); ctx.lineTo(x - 9, y + 8);
      ctx.moveTo(x + 4, y - 8); ctx.lineTo(x + 9, y + 8);
      ctx.stroke();
      // Kafa
      ctx.fillStyle = '#F6D5B0';
      ctx.beginPath();
      ctx.arc(x, y - 44, 11, 0, Math.PI * 2);
      ctx.fill();
      // Saç (kız/erkek farkı)
      ctx.fillStyle = ch.hair;
      ctx.beginPath();
      if (ch.gender === 'girl') {
        ctx.arc(x, y - 47, 11.5, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(facingRight ? x - 11 : x + 11, y - 42, 5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.arc(x, y - 48, 10.5, Math.PI, Math.PI * 2);
        ctx.fill();
      }
      // İsim & Newton etiketi
      ctx.fillStyle = '#3A3428';
      ctx.font = '800 11px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(ch.name + ' (' + ch.force + 'N)', x, y - 62);
    }

    function drawTugCanvas() {
      const canvas = container.querySelector('#d1-tug-canvas');
      if (!canvas) return;
      const totalsNow = getTotals();
      canvas.dataset.leftN = String(totalsNow.leftSum);
      canvas.dataset.rightN = String(totalsNow.rightSum);
      canvas.dataset.netN = String(totalsNow.net);
      canvas.dataset.speedPxS = (totalsNow.net * 5.2).toFixed(2);
      canvas.dataset.offset = ropeOffset.toFixed(2);
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;

      // Gökyüzü ve çim alan
      ctx.fillStyle = '#F7F2E2';
      ctx.fillRect(0, 0, w, 152);
      ctx.fillStyle = '#C7D39B';
      ctx.fillRect(0, 152, w, 53);

      // Merkez çizgisi & kazanma çizgileri
      ctx.strokeStyle = 'rgba(196,93,62,0.45)';
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, 20); ctx.lineTo(cx, 195);
      ctx.moveTo(cx - 135, 35); ctx.lineTo(cx - 135, 195);
      ctx.moveTo(cx + 135, 35); ctx.lineTo(cx + 135, 195);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#625A48';
      ctx.font = '700 11px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('← BATI KAZANMA', cx - 135, 28);
      ctx.fillText('MERKEZ', cx, 16);
      ctx.fillText('DOĞU KAZANMA →', cx + 135, 28);

      // Halat
      const ropeY = 122;
      ctx.strokeStyle = '#9C7C38';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(75 + ropeOffset, ropeY);
      ctx.lineTo(w - 75 + ropeOffset, ropeY);
      ctx.stroke();

      // Ortadaki kırmızı bayrak
      const fx = cx + ropeOffset;
      ctx.fillStyle = '#C45D3E';
      ctx.beginPath();
      ctx.moveTo(fx, ropeY + 3);
      ctx.lineTo(fx - 11, ropeY + 26);
      ctx.lineTo(fx + 11, ropeY + 26);
      ctx.closePath();
      ctx.fill();

      // Sol ve Sağ takım karakterleri (6 karaktere kadar ekran dışına taşmadan)
      const leftTeam = TUG_CHARACTERS.filter(function (c) { return assignments[c.id] === 'left'; });
      const rightTeam = TUG_CHARACTERS.filter(function (c) { return assignments[c.id] === 'right'; });
      const leftGap = leftTeam.length > 3 ? 42 : 52;
      const rightGap = rightTeam.length > 3 ? 42 : 52;

      leftTeam.forEach(function (ch, i) {
        const px = Math.max(24, cx - 64 - i * leftGap + ropeOffset);
        drawFigure(ctx, px, 150, ch, true);
      });
      rightTeam.forEach(function (ch, i) {
        const px = Math.min(w - 24, cx + 64 + i * rightGap + ropeOffset);
        drawFigure(ctx, px, 150, ch, false);
      });
    }

    let lastTs = performance.now();
    function tick(now) {
      if (!container.isConnected) return false;
      const dt = Math.min(60, now - lastTs) / 1000;
      lastTs = now;
      if (raceRunning) {
        const t = getTotals();
        if (t.net === 0) {
          raceRunning = false;
          winnerMsg = t.leftSum > 0
            ? '⚖️ Sol (' + t.leftSum + ' N) = Sağ (' + t.rightSum + ' N)! Bileşke kuvvet R = 0 N olduğundan halat durdu!'
            : '';
          checkMission();
          renderUi();
        } else {
          // Kuvvet farkıyla orantılı hız! (fark küçükse yavaş, büyükse hızlı)
          const speedPxPerSec = t.net * 5.2;
          ropeOffset += speedPxPerSec * dt;
          if (ropeOffset <= -135) {
            ropeOffset = -135;
            raceRunning = false;
            winnerMsg = '🏆 BATI TAKIMI KAZANDI! Bileşke kuvvet ' + t.absNet + ' N Batı yönünde etkili oldu!';
            checkMission();
            renderUi();
          } else if (ropeOffset >= 135) {
            ropeOffset = 135;
            raceRunning = false;
            winnerMsg = '🏆 DOĞU TAKIMI KAZANDI! Bileşke kuvvet ' + t.absNet + ' N Doğu yönünde etkili oldu!';
            checkMission();
            renderUi();
          } else {
            drawTugCanvas();
          }
        }
      }
      return true;
    }

    renderUi();
    startRaf(tick);
  }

  // ==========================================================================
  // HAFTA 7 — KONU GÖRSELİ: Dengelenmiş (Duran + Sabit Süratli) vs. Dengelenmemiş
  // ==========================================================================
  function mountWeek7Visual(container) {
    if (!container) return;
    container.innerHTML =
      '<div class="d1-subbox">' +
        '<div class="fen-stage-head">' +
          '<h4 class="fen-stage-title">⚖️ Dengelenmiş vs. Dengelenmemiş Kuvvetler Karşılaştırmalı Animasyon</h4>' +
          '<button type="button" class="bookmark-pill" id="d1-w7-play">⏸ Duraklat</button>' +
        '</div>' +
        '<canvas id="d1-w7-canvas" class="d1-canvas" width="740" height="225" aria-label="Dengelenmiş ve dengelenmemiş kuvvetler animasyonu"></canvas>' +
        '<div class="d1-meteor-caption" id="d1-w7-caption"></div>' +
      '</div>';

    const canvas = container.querySelector('#d1-w7-canvas');
    const ctx = canvas.getContext('2d');
    const playBtn = container.querySelector('#d1-w7-play');
    const capEl = container.querySelector('#d1-w7-caption');
    let playing = true;
    let elapsed = 0;
    let lastTs = performance.now();

    playBtn.addEventListener('click', function () {
      playing = !playing;
      playBtn.textContent = playing ? '⏸ Duraklat' : '▶ Oynat';
      lastTs = performance.now();
    });

    function draw(sec) {
      const w = canvas.width;
      const h = canvas.height;
      const t = (sec % 6) / 6;

      ctx.fillStyle = '#F7F2E2';
      ctx.fillRect(0, 0, w, h);

      const cols = [0, 246, 493];
      ctx.strokeStyle = 'rgba(140,130,109,0.35)';
      ctx.beginPath(); ctx.moveTo(246, 12); ctx.lineTo(246, h - 12); ctx.moveTo(493, 12); ctx.lineTo(493, h - 12); ctx.stroke();

      ctx.font = '800 12px Nunito, sans-serif';
      ctx.textAlign = 'center';

      function drawMiniVec(x1, y1, x2, y2, color, lw) {
        ctx.strokeStyle = color;
        ctx.lineWidth = lw || 3.5;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        const ang = Math.atan2(y2 - y1, x2 - x1);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x2 + Math.cos(ang) * 4, y2 + Math.sin(ang) * 4);
        ctx.lineTo(x2 - Math.cos(ang - 0.5) * 7, y2 - Math.sin(ang - 0.5) * 7);
        ctx.lineTo(x2 - Math.cos(ang + 0.5) * 7, y2 - Math.sin(ang + 0.5) * 7);
        ctx.closePath();
        ctx.fill();
      }

      // 1) Masada Duran Kitap (R = 0 N — Dengelenmiş)
      ctx.fillStyle = '#566A3A';
      ctx.fillText('1. DURAN CİSİM (R = 0 N)', 123, 24);
      ctx.fillStyle = '#8C6D2E';
      ctx.fillRect(38, 152, 170, 14);
      ctx.fillStyle = '#6F854C';
      ctx.fillRect(83, 126, 80, 26);
      ctx.fillStyle = '#FCF9EE';
      ctx.fillText('Kitap', 123, 143);
      // Yukarı masa tepkisi & aşağı ağırlık eşit (ok başlı!)
      drawMiniVec(123, 122, 123, 88, '#3F83C2', 3.5);
      drawMiniVec(123, 156, 123, 190, '#C45D3E', 3.5);
      ctx.fillStyle = '#3A3428'; ctx.font = '700 11px Nunito, sans-serif';
      ctx.fillText('↑ 10 N (Tepki)', 123, 76);
      ctx.fillText('↓ 10 N (Ağırlık)', 123, 210);

      // 2) Sabit Süratle Giden Araba (R = 0 N — Dengelenmiş!)
      ctx.font = '800 12px Nunito, sans-serif';
      ctx.fillStyle = '#566A3A';
      ctx.fillText('2. SABİT SÜRAT (R = 0 N!)', 370, 24);
      ctx.fillStyle = '#DCD2B6'; ctx.fillRect(256, 154, 226, 12);
      const steadyX = 286 + t * 104;
      ctx.fillStyle = '#4B8EC9';
      ctx.fillRect(steadyX, 122, 56, 26);
      ctx.fillStyle = '#3A3428';
      ctx.beginPath(); ctx.arc(steadyX + 12, 151, 6, 0, Math.PI * 2); ctx.arc(steadyX + 44, 151, 6, 0, Math.PI * 2); ctx.fill();
      drawMiniVec(steadyX + 58, 135, steadyX + 84, 135, '#566A3A', 3.5);
      drawMiniVec(steadyX - 2, 135, steadyX - 28, 135, '#C45D3E', 3.5);
      ctx.fillStyle = '#3A3428'; ctx.font = '700 11px Nunito, sans-serif';
      ctx.fillText('Motor 20N = Direnç 20N', 370, 195);

      // 3) Hızlanan Araba (R ≠ 0 N — Dengelenmemiş!)
      ctx.font = '800 12px Nunito, sans-serif';
      ctx.fillStyle = '#C45D3E';
      ctx.fillText('3. HIZLANAN (R ≠ 0 N)', 616, 24);
      ctx.fillStyle = '#DCD2B6'; ctx.fillRect(504, 154, 224, 12);
      const accelX = 522 + (t * t) * 100; // t^2 ivmeli hareket, sağ kenardan taşmaz!
      ctx.fillStyle = '#C45D3E';
      ctx.fillRect(accelX, 122, 56, 26);
      ctx.fillStyle = '#3A3428';
      ctx.beginPath(); ctx.arc(accelX + 12, 151, 6, 0, Math.PI * 2); ctx.arc(accelX + 44, 151, 6, 0, Math.PI * 2); ctx.fill();
      drawMiniVec(accelX + 58, 135, accelX + 100, 135, '#566A3A', 4);
      drawMiniVec(accelX - 2, 135, accelX - 16, 135, '#8C826D', 2.5);
      ctx.fillStyle = '#3A3428'; ctx.font = '700 11px Nunito, sans-serif';
      ctx.fillText('Motor 35N > Direnç 10N (R=25N)', 616, 195);

      capEl.textContent = '⚖️ Dikkat! Dengelenmiş kuvvetler (R = 0 N) yalnızca duran cisimlerde değil, düz yolda SABİT SÜRATLE giden araçlarda da görülür!';
    }

    function loop(now) {
      if (!canvas.isConnected) return false;
      const dt = Math.min(80, now - lastTs);
      lastTs = now;
      if (playing) elapsed += dt;
      draw(elapsed / 1000);
      return true;
    }
    draw(0);
    startRaf(loop);
  }

  // ==========================================================================
  // HAFTA 7 — DENEY: Dengeleyici Kuvvet Bulucu (Oyuncak Kamyon)
  // ==========================================================================
  function mountWeek7Lab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    const scenarios = [
      { id: 0, title: 'Senaryo 1', forces: [{ dir: 'east', n: 14 }, { dir: 'west', n: 6 }], needDir: 'west', needN: 8 },
      { id: 1, title: 'Senaryo 2', forces: [{ dir: 'west', n: 19 }, { dir: 'east', n: 7 }], needDir: 'east', needN: 12 },
      { id: 2, title: 'Senaryo 3', forces: [{ dir: 'east', n: 11 }, { dir: 'east', n: 9 }, { dir: 'west', n: 5 }], needDir: 'west', needN: 15 }
    ];
    let sIdx = 0;
    let userDir = 'west';
    let userN = 8;
    let solved = {};
    let msg = '';
    let awarded = false;

    container.innerHTML =
      '<div class="u1-planets-lab">' +
        '<div class="u1-moon-mission">' +
          '<div class="u1-mission-top">' +
            '<strong id="w7-m-txt">🎯 Görev: 3 Kamyon Senaryosunu Dengele (0 / 3)</strong>' +
            '<span class="fen-unit-badge" id="w7-badge">Senaryo 1</span>' +
          '</div>' +
          '<div class="u1-anim-stage-btns" id="w7-sc-btns"></div>' +
        '</div>' +
        '<div id="w7-svg-host"></div>' +
        '<p id="w7-desc" style="margin:4px 0;font-size:0.86rem;"></p>' +
        '<div class="d1-control-grid">' +
          '<div class="u1-moon-btnrow">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" data-w7-dir="west">← Batı Yönünde</button>' +
            '<button type="button" class="bookmark-pill" data-w7-dir="east">Doğu Yönünde →</button>' +
          '</div>' +
          '<label class="u1-slider-label">Dengeleyici Kuvvet Büyüklüğü: <strong id="w7-n-val">8 N</strong>' +
            '<input type="range" id="w7-n-slider" min="1" max="25" value="8">' +
          '</label>' +
        '</div>' +
        '<div class="fen-action-row" style="margin-top:4px;">' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-w7-apply">⚖️ Dengeleyici Kuvveti Uygula</button>' +
        '</div>' +
        '<div id="w7-msg-host"></div>' +
      '</div>';

    const svgHost = container.querySelector('#w7-svg-host');
    const scBtnsEl = container.querySelector('#w7-sc-btns');
    const descEl = container.querySelector('#w7-desc');
    const mTxt = container.querySelector('#w7-m-txt');
    const badgeEl = container.querySelector('#w7-badge');
    const nValEl = container.querySelector('#w7-n-val');
    const msgHost = container.querySelector('#w7-msg-host');
    const sl = container.querySelector('#w7-n-slider');

    function update() {
      const sc = scenarios[sIdx];
      const eastSum = sc.forces.filter(function (f) { return f.dir === 'east'; }).reduce(function (a, b) { return a + b.n; }, 0);
      const westSum = sc.forces.filter(function (f) { return f.dir === 'west'; }).reduce(function (a, b) { return a + b.n; }, 0);
      const solvedCount = Object.keys(solved).length;
      const isSolved = Boolean(solved[sc.id]);

      const forceDesc = sc.forces.map(function (f) {
        return (f.dir === 'east' ? 'Doğu ' : 'Batı ') + f.n + ' N';
      }).join(' • ');

      const wEndX = Math.max(46, 250 - westSum * 5);
      const eEndX = Math.min(634, 448 + eastSum * 5);
      const uLen = Math.min(130, 24 + userN * 4.2);
      const uArrow = userDir === 'west'
        ? '<line x1="270" y1="122" x2="' + (270 - uLen) + '" y2="122" stroke="#3F83C2" stroke-width="4" stroke-dasharray="6 3"/>' +
          '<polygon points="' + (270 - uLen - 9) + ',122 ' + (270 - uLen + 2) + ',116 ' + (270 - uLen + 2) + ',128" fill="#3F83C2"/>' +
          '<text x="' + (270 - uLen / 2) + '" y="138" text-anchor="middle" fill="#2B679E" font-weight="800" font-size="11">Seçimin: ← ' + userN + ' N</text>'
        : '<line x1="428" y1="122" x2="' + (428 + uLen) + '" y2="122" stroke="#3F83C2" stroke-width="4" stroke-dasharray="6 3"/>' +
          '<polygon points="' + (428 + uLen + 9) + ',122 ' + (428 + uLen - 2) + ',116 ' + (428 + uLen - 2) + ',128" fill="#3F83C2"/>' +
          '<text x="' + (428 + uLen / 2) + '" y="138" text-anchor="middle" fill="#2B679E" font-weight="800" font-size="11">Seçimin: ' + userN + ' N →</text>';

      svgHost.innerHTML =
        '<svg viewBox="0 0 680 185" class="u1-space-svg" role="img" aria-label="Dengeleyici kuvvet kamyon modeli">' +
          '<rect x="0" y="0" width="680" height="185" rx="14" fill="#F4EEDB" stroke="#CBBBA0"/>' +
          '<rect x="0" y="142" width="680" height="43" fill="#DDD0AD"/>' +
          '<rect x="275" y="76" width="110" height="54" rx="8" fill="' + (isSolved ? '#6F854C' : '#DFC97B') + '" stroke="#566A3A" stroke-width="2.5"/>' +
          '<rect x="385" y="92" width="38" height="38" rx="6" fill="#4B8EC9" stroke="#2D6A9F" stroke-width="2"/>' +
          '<circle cx="305" cy="134" r="12" fill="#3A3428"/><circle cx="395" cy="134" r="12" fill="#3A3428"/>' +
          '<text x="330" y="108" text-anchor="middle" fill="' + (isSolved ? '#FCF9EE' : '#3A3428') + '" font-weight="800" font-size="13">' + (isSolved ? 'DENGELENDİ ✓' : 'Kamyon') + '</text>' +
          '<line x1="270" y1="98" x2="' + wEndX + '" y2="98" stroke="#C45D3E" stroke-width="5" stroke-linecap="round"/>' +
          '<polygon points="' + (wEndX - 10) + ',98 ' + (wEndX + 2) + ',91 ' + (wEndX + 2) + ',105" fill="#C45D3E"/>' +
          '<text x="175" y="82" text-anchor="middle" fill="#C45D3E" font-weight="800" font-size="13">← Batı: ' + westSum + ' N</text>' +
          '<line x1="428" y1="98" x2="' + eEndX + '" y2="98" stroke="#566A3A" stroke-width="5" stroke-linecap="round"/>' +
          '<polygon points="' + (eEndX + 10) + ',98 ' + (eEndX - 2) + ',91 ' + (eEndX - 2) + ',105" fill="#566A3A"/>' +
          '<text x="530" y="82" text-anchor="middle" fill="#566A3A" font-weight="800" font-size="13">Doğu: ' + eastSum + ' N →</text>' +
          uArrow +
        '</svg>';

      mTxt.textContent = '🎯 Görev: 3 Kamyon Senaryosunu Dengele (' + solvedCount + ' / 3)';
      badgeEl.className = 'fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '');
      badgeEl.textContent = awarded ? '✓ Tamamlandı (+35 XP)' : sc.title;
      nValEl.textContent = userN + ' N';
      descEl.innerHTML = '<strong>Mevcut Kuvvetler:</strong> ' + esc(forceDesc) + '. Kamyonu durdurmak/dengelemek için hangi <strong>Dengeleyici Kuvveti</strong> uygulamalısın?';
      msgHost.innerHTML = msg ? '<div class="fen-quiz-explain' + (isSolved ? '' : ' is-warm-fix') + '">' + esc(msg) + '</div>' : '';

      scBtnsEl.innerHTML = scenarios.map(function (item, idx) {
        return '<button type="button" class="u1-stage-jump' + (idx === sIdx ? ' is-active' : '') + '" data-w7-sc="' + idx + '">' + item.title + (solved[item.id] ? ' ✓' : '') + '</button>';
      }).join('');
      scBtnsEl.querySelectorAll('[data-w7-sc]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          sIdx = Number(btn.getAttribute('data-w7-sc')) || 0;
          msg = '';
          update();
        });
      });
      container.querySelectorAll('[data-w7-dir]').forEach(function (btn) {
        btn.classList.toggle('bookmark-pill--accent', btn.getAttribute('data-w7-dir') === userDir);
      });
    }

    container.querySelectorAll('[data-w7-dir]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        userDir = btn.getAttribute('data-w7-dir');
        update();
      });
    });

    if (sl) {
      sl.addEventListener('input', function () {
        userN = Number(sl.value) || 1;
        update();
      });
    }

    container.querySelector('#btn-w7-apply').addEventListener('click', function () {
      const sc = scenarios[sIdx];
      const eastSum = sc.forces.filter(function (f) { return f.dir === 'east'; }).reduce(function (a, b) { return a + b.n; }, 0);
      const westSum = sc.forces.filter(function (f) { return f.dir === 'west'; }).reduce(function (a, b) { return a + b.n; }, 0);
      if (userDir === sc.needDir && userN === sc.needN) {
        solved[sc.id] = true;
        msg = '🌟 Harika! ' + (userDir === 'east' ? 'Doğu' : 'Batı') + ' yönünde ' + userN + ' N uygulayınca bileşke kuvvet R = 0 N oldu ve kamyon dengelendi!';
        if (Object.keys(solved).length === scenarios.length && !awarded) {
          awarded = true;
          onLabComplete({ labId: 'w7_balancer', xp: 35, label: 'Dengeleyici Kuvvet Bulucu Deneyi' });
        }
      } else {
        msg = '🌱 Henüz dengelenmedi! Önce mevcut Doğu (' + eastSum + ' N) ve Batı (' + westSum + ' N) kuvvetlerinin farkını bul, sonra tam ZIT yönde o kadar Newton uygula!';
      }
      update();
    });

    update();
  }

  // ==========================================================================
  // HAFTA 8 — KONU GÖRSELİ: Alınan Yol vs. Yer Değiştirme + 400 m Pist Animasyonu
  // ==========================================================================
  function mountWeek8Visual(container) {
    if (!container) return;
    container.innerHTML =
      '<div class="d1-subbox">' +
        '<div class="fen-stage-head">' +
          '<h4 class="fen-stage-title">🗺️ Alınan Yol vs. Yer Değiştirme Canlı Harita Animasyonu</h4>' +
          '<button type="button" class="bookmark-pill" id="d1-w8-play">⏸ Duraklat</button>' +
        '</div>' +
        '<canvas id="d1-w8-canvas" class="d1-canvas" width="740" height="225" aria-label="Alınan yol ve yer değiştirme animasyonu"></canvas>' +
        '<div class="d1-meteor-caption" id="d1-w8-caption"></div>' +
      '</div>';

    const canvas = container.querySelector('#d1-w8-canvas');
    const ctx = canvas.getContext('2d');
    const playBtn = container.querySelector('#d1-w8-play');
    const capEl = container.querySelector('#d1-w8-caption');
    let playing = true;
    let elapsed = 0;
    let lastTs = performance.now();

    playBtn.addEventListener('click', function () {
      playing = !playing;
      playBtn.textContent = playing ? '⏸ Duraklat' : '▶ Oynat';
      lastTs = performance.now();
    });

    function draw(sec) {
      const w = canvas.width;
      const h = canvas.height;
      const t = (sec % 7) / 7;

      ctx.fillStyle = '#F7F2E2';
      ctx.fillRect(0, 0, w, h);

      // Sol yarı: Ev → Okul (Kıvrımlı 500 m vs Kuş Uçuşu 300 m Doğu)
      ctx.strokeStyle = 'rgba(140,130,109,0.35)';
      ctx.beginPath(); ctx.moveTo(410, 12); ctx.lineTo(410, h - 12); ctx.stroke();

      ctx.fillStyle = '#3A3428'; ctx.font = '800 12px Nunito, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('1. Ev → Okul: Kıvrımlı Yol vs. Kuş Uçuşu', 205, 22);

      // Kıvrımlı yol
      ctx.strokeStyle = '#8FA668'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(48, 145);
      ctx.bezierCurveTo(115, 42, 235, 200, 355, 145);
      ctx.stroke();

      // Düz kuş uçuşu yer değiştirme oku
      ctx.strokeStyle = '#C45D3E'; ctx.lineWidth = 3; ctx.setLineDash([7, 5]);
      ctx.beginPath(); ctx.moveTo(48, 145); ctx.lineTo(350, 145); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#C45D3E';
      ctx.beginPath(); ctx.moveTo(356, 145); ctx.lineTo(344, 139); ctx.lineTo(344, 151); ctx.closePath(); ctx.fill();

      // Bezier üzerinde hareket eden öğrenci noktası
      const u = 1 - t;
      const px = u * u * u * 48 + 3 * u * u * t * 115 + 3 * u * t * t * 235 + t * t * t * 355;
      const py = u * u * u * 145 + 3 * u * u * t * 42 + 3 * u * t * t * 200 + t * t * t * 145;
      ctx.fillStyle = '#3F83C2';
      ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#3A3428'; ctx.font = '700 11px Nunito, sans-serif';
      ctx.fillText('🏠 Ev', 48, 170);
      ctx.fillText('🏫 Okul', 355, 170);
      ctx.fillStyle = '#566A3A'; ctx.fillText('Alınan Yol = 500 m', 195, 72);
      ctx.fillStyle = '#C45D3E'; ctx.fillText('Yer Değiştirme = 300 m Doğu', 205, 198);

      // Sağ yarı: 400 m Koşu Pisti Tam Tur (Alınan Yol = 400 m, Yer Değiştirme = 0 m!)
      ctx.fillStyle = '#3A3428'; ctx.font = '800 12px Nunito, sans-serif';
      ctx.fillText('2. 400 m Koşu Pisti (Tam Tur)', 575, 22);

      ctx.strokeStyle = '#D98B2B'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.ellipse(575, 118, 112, 54, 0, 0, Math.PI * 2); ctx.stroke();

      const ang = -Math.PI / 2 + t * Math.PI * 2;
      const rx = 575 + Math.cos(ang) * 112;
      const ry = 118 + Math.sin(ang) * 54;
      ctx.fillStyle = '#566A3A';
      ctx.beginPath(); ctx.arc(575, 64, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#C45D3E';
      ctx.beginPath(); ctx.arc(rx, ry, 8, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#3A3428'; ctx.font = '700 11px Nunito, sans-serif';
      ctx.fillText('Başlangıç / Bitiş', 575, 52);
      ctx.fillText('Alınan Yol: ' + Math.round(t * 400) + ' m', 575, 114);
      ctx.fillStyle = '#C45D3E';
      ctx.fillText('Tur bitince Yer Değiştirme = 0 m!', 575, 134);

      capEl.textContent = '📍 Alınan yol gidilen tüm mesafedir (yönsüz); yer değiştirme ise başlangıçtan bitişe en kısa yönlü mesafedir (başladığın yere dönersen 0 m!).';
    }

    function loop(now) {
      if (!canvas.isConnected) return false;
      const dt = Math.min(80, now - lastTs);
      lastTs = now;
      if (playing) elapsed += dt;
      draw(elapsed / 1000);
      return true;
    }
    draw(0);
    startRaf(loop);
  }

  // ==========================================================================
  // HAFTA 8 — DENEY: Harita Rota & Oryantiring Laboratuvarı
  // ==========================================================================
  function mountWeek8Lab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    const ROUTES = {
      straight: {
        name: '1. Düz Yol (Ev → Okul)',
        pts: [[1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3]],
        distM: 300,
        dispM: 300,
        dispDir: 'Doğu'
      },
      curved: {
        name: '2. Kıvrımlı Mahalle Yolu (Ev → Park → Okul)',
        pts: [[1, 3], [1, 1], [3, 1], [3, 4], [6, 4], [6, 2], [7, 2], [7, 3]],
        distM: 700,
        dispM: 300,
        dispDir: 'Doğu'
      },
      loop: {
        name: '3. Tam Tur (Ev → Park → Okul → Ev)',
        pts: [[1, 3], [1, 1], [7, 1], [7, 3], [1, 3]],
        distM: 800,
        dispM: 0,
        dispDir: 'Yönsüz (Başlangıca döndü!)'
      }
    };
    let activeKey = 'straight';
    const tried = { straight: true, curved: false, loop: false };
    let awarded = false;

    function render() {
      const r = ROUTES[activeKey];
      const cell = 64;
      const ox = 48;
      const oy = 22;

      const polyPts = r.pts.map(function (pt) {
        return (ox + pt[0] * cell) + ',' + (oy + pt[1] * cell);
      }).join(' ');
      const startPt = r.pts[0];
      const endPt = r.pts[r.pts.length - 1];

      let gridLines = '';
      for (let gx = 0; gx <= 8; gx++) {
        gridLines += '<line x1="' + (ox + gx * cell) + '" y1="' + oy + '" x2="' + (ox + gx * cell) + '" y2="' + (oy + 5 * cell) + '" stroke="rgba(140,130,109,0.25)"/>';
      }
      for (let gy = 0; gy <= 5; gy++) {
        gridLines += '<line x1="' + ox + '" y1="' + (oy + gy * cell) + '" x2="' + (ox + 8 * cell) + '" y2="' + (oy + gy * cell) + '" stroke="rgba(140,130,109,0.25)"/>';
      }

      const dispEndX = ox + endPt[0] * cell;
      const dispEndY = oy + endPt[1] * cell;
      const dispArrow = r.dispM > 0
        ? '<line x1="' + (ox + startPt[0] * cell) + '" y1="' + (oy + startPt[1] * cell) + '" x2="' + (dispEndX - 18) + '" y2="' + dispEndY + '" stroke="#C45D3E" stroke-width="4" stroke-dasharray="8 5"/>' +
          '<polygon points="' + (dispEndX - 13) + ',' + dispEndY + ' ' + (dispEndX - 26) + ',' + (dispEndY - 7) + ' ' + (dispEndX - 26) + ',' + (dispEndY + 7) + '" fill="#C45D3E"/>'
        : '';

      const svg =
        '<svg viewBox="0 0 610 365" class="u1-space-svg" role="img" aria-label="Mahalle haritası rota laboratuvarı">' +
          '<rect x="0" y="0" width="610" height="365" rx="14" fill="#F4EEDB" stroke="#CBBBA0"/>' +
          gridLines +
          '<polyline points="' + polyPts + '" fill="none" stroke="#6F854C" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>' +
          dispArrow +
          '<circle cx="' + (ox + 1 * cell) + '" cy="' + (oy + 3 * cell) + '" r="13" fill="#4B8EC9"/><text x="' + (ox + 1 * cell) + '" y="' + (oy + 3 * cell + 28) + '" text-anchor="middle" class="svg-label-dark">🏠 Ev (A)</text>' +
          '<circle cx="' + (ox + 7 * cell) + '" cy="' + (oy + 3 * cell) + '" r="13" fill="#D98B2B"/><text x="' + (ox + 7 * cell) + '" y="' + (oy + 3 * cell + 28) + '" text-anchor="middle" class="svg-label-dark">🏫 Okul (B)</text>' +
          '<text x="' + (ox + 4 * cell) + '" y="' + (oy + 1 * cell - 8) + '" text-anchor="middle" class="svg-label-dark">🌳 Park</text>' +
          '<text x="305" y="352" text-anchor="middle" class="svg-label-strong-dark">Ölçek: 1 Kare = 50 m • Yeşil: Alınan Yol • Kırmızı Kesikli: Yer Değiştirme</text>' +
        '</svg>';

      const triedCount = Object.keys(tried).filter(function (k) { return tried[k]; }).length;

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission">' +
            '<div class="u1-mission-top">' +
              '<strong>🎯 Görev: 3 Farklı Rotayı Karşılaştır (' + triedCount + ' / 3)</strong>' +
              '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Tamamlandı (+35 XP)' : '3 Rotayı İncele') + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="u1-moon-btnrow">' +
            Object.keys(ROUTES).map(function (k) {
              return '<button type="button" class="bookmark-pill' + (activeKey === k ? ' bookmark-pill--accent' : '') + '" data-w8-route="' + k + '">' + esc(ROUTES[k].name) + '</button>';
            }).join('') +
          '</div>' +
          svg +
          '<div class="d1-tug-stats">' +
            '<div class="d1-stat-pill">🛣️ Alınan Yol: <strong>' + r.distM + ' m</strong></div>' +
            '<div class="d1-stat-pill d1-stat-pill--net">🧭 Yer Değiştirme: <strong>' + r.dispM + ' m (' + esc(r.dispDir) + ')</strong></div>' +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-w8-route]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeKey = btn.getAttribute('data-w8-route');
          tried[activeKey] = true;
          if (tried.straight && tried.curved && tried.loop && !awarded) {
            awarded = true;
            onLabComplete({ labId: 'w8_orienteering', xp: 35, label: 'Harita Rota & Oryantiring Laboratuvarı' });
          }
          render();
        });
      });
    }

    render();
  }

  // ==========================================================================
  // HAFTA 9 — KONU GÖRSELİ: Sürat vs. Hız (Zıt Yönlü Araçlar & Viraj Dönüşü)
  // ==========================================================================
  function mountWeek9Visual(container) {
    if (!container) return;
    container.innerHTML =
      '<div class="d1-subbox">' +
        '<div class="fen-stage-head">' +
          '<h4 class="fen-stage-title">🏎️ Sabit Sürat vs. Sabit Hız Canlı Animasyonu (Zıt Yön &amp; Viraj)</h4>' +
          '<button type="button" class="bookmark-pill" id="d1-w9-play">⏸ Duraklat</button>' +
        '</div>' +
        '<canvas id="d1-w9-canvas" class="d1-canvas" width="740" height="220" aria-label="Sabit sürat ve sabit hız farkı animasyonu"></canvas>' +
        '<div class="d1-meteor-caption" id="d1-w9-caption"></div>' +
      '</div>';

    const canvas = container.querySelector('#d1-w9-canvas');
    const ctx = canvas.getContext('2d');
    const playBtn = container.querySelector('#d1-w9-play');
    const capEl = container.querySelector('#d1-w9-caption');
    let playing = true;
    let elapsed = 0;
    let lastTs = performance.now();

    playBtn.addEventListener('click', function () {
      playing = !playing;
      playBtn.textContent = playing ? '⏸ Duraklat' : '▶ Oynat';
      lastTs = performance.now();
    });

    function draw(sec) {
      const w = canvas.width;
      const h = canvas.height;
      const t = (sec % 6) / 6;
      ctx.fillStyle = '#F7F2E2';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(140,130,109,0.35)';
      ctx.beginPath(); ctx.moveTo(390, 12); ctx.lineTo(390, h - 12); ctx.stroke();

      // Sol: Zıt yönlerde 10 m/s giden iki araç
      ctx.fillStyle = '#3A3428'; ctx.font = '800 12px Nunito, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('1. Eşit Sürat, Farklı Hız (Zıt Yön)', 195, 22);

      ctx.fillStyle = '#DCD2B6'; ctx.fillRect(20, 76, 350, 22); ctx.fillRect(20, 146, 350, 22);
      const xA = 30 + t * 280;
      const xB = 310 - t * 280;
      ctx.fillStyle = '#566A3A'; ctx.fillRect(xA, 62, 48, 22);
      ctx.fillStyle = '#C45D3E'; ctx.fillRect(xB, 132, 48, 22);
      ctx.fillStyle = '#566A3A'; ctx.font = '700 11px Nunito, sans-serif';
      ctx.fillText('K: Sürat 10 m/s • Hız 10 m/s DOĞU →', 195, 52);
      ctx.fillStyle = '#C45D3E';
      ctx.fillText('L: Sürat 10 m/s • Hız 10 m/s BATI ←', 195, 124);
      ctx.fillStyle = '#3A3428';
      ctx.fillText('Süratler EŞİT, yönler zıt olduğu için HIZLAR FARKLI!', 195, 198);

      // Sağ: Virajlı (Dairesel) Pistte Sabit Süratle Dönen Araç
      ctx.font = '800 12px Nunito, sans-serif';
      ctx.fillText('2. Virajda Sürat Sabit, Hız DEĞİŞİR!', 565, 22);
      ctx.strokeStyle = '#8FA668'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.arc(565, 114, 62, 0, Math.PI * 2); ctx.stroke();

      const ang = t * Math.PI * 2;
      const cx = 565 + Math.cos(ang) * 62;
      const cy = 114 + Math.sin(ang) * 62;
      // Teğet hız vektörü (yön oklu!)
      const tx = -Math.sin(ang) * 34;
      const ty = Math.cos(ang) * 34;
      const tipX = cx + tx;
      const tipY = cy + ty;
      const vAng = Math.atan2(ty, tx);
      ctx.strokeStyle = '#C45D3E'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tipX, tipY); ctx.stroke();
      ctx.fillStyle = '#C45D3E';
      ctx.beginPath();
      ctx.moveTo(tipX + Math.cos(vAng) * 5, tipY + Math.sin(vAng) * 5);
      ctx.lineTo(tipX - Math.cos(vAng - 0.5) * 8, tipY - Math.sin(vAng - 0.5) * 8);
      ctx.lineTo(tipX - Math.cos(vAng + 0.5) * 8, tipY - Math.sin(vAng + 0.5) * 8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#4B8EC9';
      ctx.beginPath(); ctx.arc(cx, cy, 9, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#3A3428'; ctx.font = '700 11px Nunito, sans-serif';
      ctx.fillText('Sürat = 15 m/s (Sabit)', 565, 110);
      ctx.fillStyle = '#C45D3E';
      ctx.fillText('Yön değişiyor → Hız değişiyor!', 565, 128);

      capEl.textContent = '⏱️ Sürat = Alınan Yol / Zaman (yönsüz); Hız = Yer Değiştirme / Zaman (yönlü). Sabit hızlı hareket için hem sürat hem YÖN sabit olmalıdır!';
    }

    function loop(now) {
      if (!canvas.isConnected) return false;
      const dt = Math.min(80, now - lastTs);
      lastTs = now;
      if (playing) elapsed += dt;
      draw(elapsed / 1000);
      return true;
    }
    draw(0);
    startRaf(loop);
  }

  // ==========================================================================
  // HAFTA 9 — DENEY: Sürat vs. Hız Yarış Pisti (K & L Araçları Canlı Kronometre)
  // ==========================================================================
  function mountWeek9Lab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    const cfg = {
      kDist: 180, kTime: 10, kDir: 'east',
      lDist: 180, lTime: 12, lDir: 'west'
    };
    let racing = false;
    let raceClock = 0;
    let maxTime = 12;
    let racesDone = 0;
    let awarded = false;

    function dirName(d) {
      if (d === 'east') return 'Doğu (Düz)';
      if (d === 'west') return 'Batı (Düz)';
      return 'Virajlı Pist';
    }

    function render() {
      const kSpeed = (cfg.kDist / cfg.kTime).toFixed(1);
      const lSpeed = (cfg.lDist / cfg.lTime).toFixed(1);
      const kConstVel = cfg.kDir !== 'curve';
      const lConstVel = cfg.lDir !== 'curve';

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="fen-lab-grid">' +
            '<div class="fen-lab-box">' +
              '<h4>🟢 K Aracı Ayarları</h4>' +
              '<div class="fen-lab-controls">' +
                '<label>Yol (m): <input type="number" id="w9-kd" class="fen-input" value="' + cfg.kDist + '" min="40" max="400"></label>' +
                '<label>Süre (s): <input type="number" id="w9-kt" class="fen-input" value="' + cfg.kTime + '" min="2" max="30"></label>' +
                '<label>Yön / Pist: <select id="w9-kdir" class="fen-input">' +
                  '<option value="east"' + (cfg.kDir === 'east' ? ' selected' : '') + '>Doğu (Düz Yol)</option>' +
                  '<option value="west"' + (cfg.kDir === 'west' ? ' selected' : '') + '>Batı (Düz Yol)</option>' +
                  '<option value="curve"' + (cfg.kDir === 'curve' ? ' selected' : '') + '>Virajlı Pist (Yön Değişir)</option>' +
                '</select></label>' +
              '</div>' +
            '</div>' +
            '<div class="fen-lab-box">' +
              '<h4>🔴 L Aracı Ayarları</h4>' +
              '<div class="fen-lab-controls">' +
                '<label>Yol (m): <input type="number" id="w9-ld" class="fen-input" value="' + cfg.lDist + '" min="40" max="400"></label>' +
                '<label>Süre (s): <input type="number" id="w9-lt" class="fen-input" value="' + cfg.lTime + '" min="2" max="30"></label>' +
                '<label>Yön / Pist: <select id="w9-ldir" class="fen-input">' +
                  '<option value="east"' + (cfg.lDir === 'east' ? ' selected' : '') + '>Doğu (Düz Yol)</option>' +
                  '<option value="west"' + (cfg.lDir === 'west' ? ' selected' : '') + '>Batı (Düz Yol)</option>' +
                  '<option value="curve"' + (cfg.lDir === 'curve' ? ' selected' : '') + '>Virajlı Pist (Yön Değişir)</option>' +
                '</select></label>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="fen-action-row" style="margin-top:0;">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-w9-race">🏁 Yarışı Başlat!</button>' +
            '<span class="fen-unit-badge fen-unit-badge--ready" id="w9-clock">⏱️ Kronometre: ' + raceClock.toFixed(1) + ' s</span>' +
          '</div>' +
          '<canvas id="d1-w9-race-canvas" class="d1-canvas" width="740" height="150" aria-label="K ve L araçları yarış pisti"></canvas>' +
          '<div class="fen-lab-result">' +
            '🟢 <strong>K Aracı:</strong> Sürat = <strong>' + kSpeed + ' m/s</strong> • Hız = <strong>' + (kConstVel ? kSpeed + ' m/s ' + dirName(cfg.kDir) + ' (Sabit Hızlı)' : 'Yön değiştiği için Hız Sabit DEĞİL!') + '</strong><br>' +
            '🔴 <strong>L Aracı:</strong> Sürat = <strong>' + lSpeed + ' m/s</strong> • Hız = <strong>' + (lConstVel ? lSpeed + ' m/s ' + dirName(cfg.lDir) + ' (Sabit Hızlı)' : 'Yön değiştiği için Hız Sabit DEĞİL!') + '</strong>' +
          '</div>' +
        '</div>';

      ['w9-kd', 'w9-kt', 'w9-ld', 'w9-lt'].forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.addEventListener('change', function () {
          cfg.kDist = Math.max(40, Number(document.getElementById('w9-kd').value) || 180);
          cfg.kTime = Math.max(2, Number(document.getElementById('w9-kt').value) || 10);
          cfg.lDist = Math.max(40, Number(document.getElementById('w9-ld').value) || 180);
          cfg.lTime = Math.max(2, Number(document.getElementById('w9-lt').value) || 12);
          racing = false; raceClock = 0; render();
        });
      });
      document.getElementById('w9-kdir').addEventListener('change', function (e) { cfg.kDir = e.target.value; render(); });
      document.getElementById('w9-ldir').addEventListener('change', function (e) { cfg.lDir = e.target.value; render(); });

      document.getElementById('btn-w9-race').addEventListener('click', function () {
        raceClock = 0;
        maxTime = Math.max(cfg.kTime, cfg.lTime);
        racing = true;
      });

      drawRace();
    }

    function drawRace() {
      const canvas = container.querySelector('#d1-w9-race-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#F7F2E2';
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = '#DCD2B6';
      ctx.fillRect(40, 32, w - 80, 34);
      ctx.fillRect(40, 92, w - 80, 34);

      const maxDist = Math.max(cfg.kDist, cfg.lDist, 40);
      const trackPx = w - 150;
      const kSpan = (cfg.kDist / maxDist) * trackPx;
      const lSpan = (cfg.lDist / maxDist) * trackPx;

      const pK = Math.min(1, raceClock / cfg.kTime);
      const pL = Math.min(1, raceClock / cfg.lTime);
      const xK = cfg.kDir === 'west' ? (w - 92 - pK * kSpan) : (48 + pK * kSpan);
      const xL = cfg.lDir === 'west' ? (w - 92 - pL * lSpan) : (48 + pL * lSpan);
      const yK = cfg.kDir === 'curve' ? 38 + Math.sin(pK * Math.PI * 3) * 10 : 38;
      const yL = cfg.lDir === 'curve' ? 98 + Math.sin(pL * Math.PI * 3) * 10 : 98;

      const kFinX = cfg.kDir === 'west' ? (w - 92 - kSpan) : (48 + kSpan + 44);
      const lFinX = cfg.lDir === 'west' ? (w - 92 - lSpan) : (48 + lSpan + 44);
      ctx.strokeStyle = '#566A3A'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(kFinX, 30); ctx.lineTo(kFinX, 68); ctx.stroke();
      ctx.strokeStyle = '#C45D3E';
      ctx.beginPath(); ctx.moveTo(lFinX, 90); ctx.lineTo(lFinX, 128); ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#566A3A'; ctx.fillRect(xK, yK, 44, 22);
      ctx.fillStyle = '#C45D3E'; ctx.fillRect(xL, yL, 44, 22);
      ctx.fillStyle = '#FCF9EE'; ctx.font = '800 12px Nunito, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('K', xK + 22, yK + 15);
      ctx.fillText('L', xL + 22, yL + 15);

      ctx.fillStyle = '#3A3428'; ctx.font = '700 10.5px Nunito, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('K: ' + Math.round(pK * cfg.kDist) + ' / ' + cfg.kDist + ' m', 44, 24);
      ctx.fillText('L: ' + Math.round(pL * cfg.lDist) + ' / ' + cfg.lDist + ' m', 44, 84);

      const clk = container.querySelector('#w9-clock');
      if (clk) clk.textContent = '⏱️ Kronometre: ' + raceClock.toFixed(1) + ' s';
    }

    let lastTs = performance.now();
    function loop(now) {
      if (!container.isConnected) return false;
      const dt = Math.min(60, now - lastTs) / 1000;
      lastTs = now;
      if (racing) {
        raceClock += dt * 2.5;
        if (raceClock >= maxTime) {
          raceClock = maxTime;
          racing = false;
          racesDone++;
          if (racesDone >= 1 && !awarded) {
            awarded = true;
            onLabComplete({ labId: 'w9_speed_race', xp: 35, label: 'Sürat vs. Hız Yarış Pisti Deneyi' });
          }
        }
        drawRace();
      }
      return true;
    }

    render();
    startRaf(loop);
  }

  // ==================== HAFTA 1–9 MERKEZİ BAĞLAMA ====================
  function mountAnimForWeek(weekNum, container) {
    if (!container) return false;
    const w = Number(weekNum);
    const u1 = global.FenUnit1Uzay;
    if (w === 1 && u1) { u1.mountSolarSystemExplorer(container); return true; }
    if (w === 2) { mountWeek2Visual(container); return true; }
    if (w === 3 && u1) { u1.mountEclipseAnimation(container); return true; }
    if (w === 4) { mountWeek4Visual(container); return true; }
    if (w === 5) { mountWeek5Visual(container); return true; }
    if (w === 6) { mountWeek6Visual(container); return true; }
    if (w === 7) { mountWeek7Visual(container); return true; }
    if (w === 8) { mountWeek8Visual(container); return true; }
    if (w === 9) { mountWeek9Visual(container); return true; }
    return false;
  }

  function mountExperimentForWeek(weekNum, container, opts) {
    if (!container) return false;
    const w = Number(weekNum);
    const u1 = global.FenUnit1Uzay;
    const completedLabs = (opts && opts.completedLabs) || [];
    const onLabComplete = (opts && opts.onLabComplete) || function () {};

    if (w === 1 && u1) {
      u1.mountSolarSystemLab(container, { isCompleted: completedLabs.indexOf('u1_planets') >= 0, onLabComplete: onLabComplete });
      return true;
    }
    if (w === 2) { mountWeek2Lab(container, { onLabComplete: onLabComplete }); return true; }
    if (w === 3) { mountWeek3Lab(container, { onLabComplete: onLabComplete }); return true; }
    if (w === 4 && u1) {
      u1.mountMoonPhasesLab(container, { isCompleted: completedLabs.indexOf('u1_moon_phases') >= 0, onLabComplete: onLabComplete });
      return true;
    }
    if (w === 5) { mountWeek5Lab(container, { onLabComplete: onLabComplete }); return true; }
    if (w === 6) { mountWeek6Lab(container, { onLabComplete: onLabComplete }); return true; }
    if (w === 7) { mountWeek7Lab(container, { onLabComplete: onLabComplete }); return true; }
    if (w === 8) { mountWeek8Lab(container, { onLabComplete: onLabComplete }); return true; }
    if (w === 9) { mountWeek9Lab(container, { onLabComplete: onLabComplete }); return true; }
    return false;
  }

  global.FenDonem1U12 = {
    mountAnimForWeek: mountAnimForWeek,
    mountExperimentForWeek: mountExperimentForWeek
  };
})(window);
