/**
 * ASIES — 6. Sınıf Fen Bilimleri • 1. Dönem 3. ve 4. Ünite Görsel & Deney Motoru
 * Hafta 10–14: 3. Ünite (Canlılarda Sistemler)
 * Hafta 15–18: 4. Ünite (Işığın Yansıması ve Renkler)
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

  function startInterval(cb, ms) {
    if (global.FenCleanup && global.FenCleanup.interval) {
      return global.FenCleanup.interval(cb, ms);
    }
    const id = global.setInterval(cb, ms);
    return function () { global.clearInterval(id); };
  }

  // ==========================================================================
  // HAFTA 10 — KONU GÖRSELİ: 4 Sekmeli Eşeysiz Üreme Animasyonu + Farklar Tablosu
  // ==========================================================================
  function mountWeek10Visual(container) {
    if (!container) return;
    let activeTab = 'bolunme';
    let playing = true;
    let elapsed = 0;

    const TABS = [
      { id: 'bolunme', label: '1. Bölünme (Amip/Bakteri)', desc: 'Tek hücreli canlı (amip, öglena, paramesyum, bakteri) belirli olgunluğa ulaşınca çekirdeği ve sitoplazması ikiye bölünerek 2 özdeş yavru oluşturur.' },
      { id: 'tomurcuk', label: '2. Tomurcuklanma (Hidra/Maya)', desc: 'Ana canlının (hidra, bira mayası, deniz anası) gövdesinde küçük bir çıkıntı (tomurcuk) oluşur; büyüyüp ana canlıdan ayrılabilir veya koloni kurar.' },
      { id: 'rejenerasyon', label: '3. Rejenerasyon (Planarya/Denizyıldızı)', desc: 'Planarya veya denizyıldızının kopan parçaları eksik kısımlarını tamamlayarak yeni ve eksiksiz bireyler oluşturur (dikkat: kertenkelenin kopan kuyruğunu yenilemesi üreme değil onarımdır!).' },
      { id: 'vejetatif', label: '4. Vejetatif (Çilek/Gül/Patates)', desc: 'Bitkinin kök, gövde veya dal parçasından yeni bitki gelişmesidir. Çileğin sürünücü gövdesi, patatesin yumrusu, gül ve kaktüs dalı (çelikle) bu yolla ürer.' }
    ];

    container.innerHTML =
      '<div class="d1-w2-visual">' +
        '<div class="d1-subbox">' +
          '<div class="fen-stage-head">' +
            '<h4 class="fen-stage-title">🧫 4 Çeşit Eşeysiz Üreme Canlı Animasyonu</h4>' +
            '<button type="button" class="bookmark-pill" id="u34-w10-play">⏸ Duraklat</button>' +
          '</div>' +
          '<div class="u1-anim-stage-btns" style="margin-bottom:8px;">' +
            TABS.map(function (t) {
              return '<button type="button" class="u1-stage-jump' + (t.id === activeTab ? ' is-active' : '') + '" data-w10-tab="' + t.id + '">' + esc(t.label) + '</button>';
            }).join('') +
          '</div>' +
          '<canvas id="u34-w10-canvas" class="d1-canvas" width="740" height="215" aria-label="Eşeysiz üreme animasyonu"></canvas>' +
          '<div class="d1-meteor-caption" id="u34-w10-desc"></div>' +
        '</div>' +
        '<div class="d1-subbox">' +
          '<h4 class="fen-stage-title" style="margin-bottom:8px;">⚖️ Eşeysiz Üreme vs. Eşeyli Üreme Karşılaştırma Tablosu</h4>' +
          '<div class="u34-compare-table">' +
            '<div class="u34-ct-row u34-ct-head"><span>Özellik</span><span>Eşeysiz Üreme</span><span>Eşeyli Üreme</span></div>' +
            '<div class="u34-ct-row"><strong>Ata Canlı / Eş</strong><span>Tek ata canlı yeterlidir</span><span>Dişi ve erkek (iki ata) gerekir</span></div>' +
            '<div class="u34-ct-row"><strong>Üreme Hücresi</strong><span>Gerekmez (döllenme yok)</span><span>Yumurta + Sperm (döllenme var)</span></div>' +
            '<div class="u34-ct-row"><strong>Kalıtsal Çeşitlilik</strong><span>YOK (Yavru atanın birebir kopyası)</span><span>VAR (Yavrular farklı özellik taşır)</span></div>' +
            '<div class="u34-ct-row"><strong>Örnekler</strong><span>Amip, hidra, denizyıldızı, çilek</span><span>İnsan, kuşlar, balıklar, çiçekli bitkiler</span></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const canvas = container.querySelector('#u34-w10-canvas');
    const ctx = canvas.getContext('2d');
    const playBtn = container.querySelector('#u34-w10-play');
    const descEl = container.querySelector('#u34-w10-desc');

    function updateDesc() {
      const t = TABS.find(function (x) { return x.id === activeTab; }) || TABS[0];
      descEl.textContent = '🔬 ' + t.desc;
      container.querySelectorAll('[data-w10-tab]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-w10-tab') === activeTab);
      });
    }
    updateDesc();

    container.querySelectorAll('[data-w10-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeTab = btn.getAttribute('data-w10-tab');
        elapsed = 0;
        updateDesc();
      });
    });

    playBtn.addEventListener('click', function () {
      playing = !playing;
      playBtn.textContent = playing ? '⏸ Duraklat' : '▶ Oynat';
    });

    function draw(sec) {
      const w = canvas.width;
      const h = canvas.height;
      const t = (sec % 6) / 6;
      ctx.fillStyle = '#F7F2E2';
      ctx.fillRect(0, 0, w, h);

      ctx.font = '800 13px Nunito, sans-serif';
      ctx.textAlign = 'center';

      if (activeTab === 'bolunme') {
        const sep = Math.max(0, (t - 0.25) / 0.75) * 95;
        const cx = w / 2;
        const cy = 115;
        ctx.fillStyle = 'rgba(143, 166, 104, 0.45)';
        ctx.strokeStyle = '#566A3A';
        ctx.lineWidth = 3;
        // Sol ve sağ hücre ayrılması
        ctx.beginPath(); ctx.ellipse(cx - sep, cy, 52 - sep * 0.12, 38, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx + sep, cy, 52 - sep * 0.12, 38, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Çekirdekler
        ctx.fillStyle = '#6F854C';
        ctx.beginPath(); ctx.arc(cx - sep, cy, 13, 0, Math.PI * 2); ctx.arc(cx + sep, cy, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3A3428';
        ctx.fillText(t < 0.3 ? '1. Olgun Amip (DNA Eşlenir)' : (t < 0.7 ? '2. Boğumlanma Başlar' : '3. Kalıtsal Olarak Özdeş 2 Amip!'), cx, 28);
        ctx.fillText('Kalıtsal Yapı: %100 Aynı', cx, 195);
      } else if (activeTab === 'tomurcuk') {
        const grow = Math.min(1, t * 1.4);
        const detach = t > 0.72 ? (t - 0.72) * 140 : 0;
        const cx = 310;
        const cy = 170;
        // Ana Hidra gövdesi
        ctx.strokeStyle = '#566A3A'; ctx.lineWidth = 18; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, 75); ctx.stroke();
        // Dokunaçlar
        ctx.lineWidth = 3;
        [-24, -10, 10, 24].forEach(function (dx) {
          ctx.beginPath(); ctx.moveTo(cx, 72); ctx.quadraticCurveTo(cx + dx, 48, cx + dx * 1.4, 58); ctx.stroke();
        });
        // Tomurcuk büyür ve ayrılır
        const bx = cx + 14 + grow * 36 + detach;
        const by = 132 - grow * 22;
        ctx.strokeStyle = '#8FA668'; ctx.lineWidth = 5 + grow * 8;
        ctx.beginPath(); ctx.moveTo(bx - detach * 0.2, by + 18); ctx.lineTo(bx, by - grow * 16); ctx.stroke();
        ctx.fillStyle = '#3A3428';
        ctx.fillText('Ana Hidra → Yanda Büyüyen Tomurcuk → Yeni Özdeş Hidra!', w / 2, 26);
      } else if (activeTab === 'rejenerasyon') {
        const split = Math.min(1, t * 1.6);
        const cx = w / 2;
        const cy = 118;
        // Sol parça + yenilenen kollar
        const lx = cx - 45 - split * 75;
        const rx = cx + 45 + split * 75;
        ctx.fillStyle = '#D98B2B'; ctx.strokeStyle = '#9A5B14'; ctx.lineWidth = 2;
        // 5 kollu yıldız helper
        function star(sx, sy, r, alpha) {
          ctx.save(); ctx.globalAlpha = alpha;
          ctx.beginPath();
          for (let i = 0; i < 10; i++) {
            const rad = (i * Math.PI) / 5 - Math.PI / 2;
            const rr = i % 2 === 0 ? r : r * 0.42;
            if (i === 0) ctx.moveTo(sx + Math.cos(rad) * rr, sy + Math.sin(rad) * rr);
            else ctx.lineTo(sx + Math.cos(rad) * rr, sy + Math.sin(rad) * rr);
          }
          ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        }
        star(lx, cy, 42, 1);
        star(rx, cy, 24 + split * 18, 0.4 + split * 0.6);
        ctx.fillStyle = '#3A3428';
        ctx.fillText(t < 0.35 ? 'Denizyıldızından Parça Kopar' : 'Kopan Parça Kendini Tamamlayıp Yeni Birey Oluşturur!', cx, 26);
      } else {
        // Vejetatif: Çilek sürünücü gövde
        const grow = Math.min(1, t * 1.3);
        ctx.fillStyle = '#C7B89E'; ctx.fillRect(0, 156, w, 59);
        // Ana çilek bitkisi
        ctx.fillStyle = '#566A3A';
        ctx.beginPath(); ctx.arc(190, 134, 28, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#C45D3E'; ctx.beginPath(); ctx.arc(178, 138, 7, 0, Math.PI * 2); ctx.arc(204, 140, 7, 0, Math.PI * 2); ctx.fill();
        // Sürünücü gövde (stolon)
        const ex = 212 + grow * 280;
        ctx.strokeStyle = '#6F854C'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(212, 148); ctx.quadraticCurveTo(350, 118, ex, 152); ctx.stroke();
        if (grow > 0.65) {
          const r2 = (grow - 0.65) / 0.35 * 24;
          ctx.fillStyle = '#6F854C';
          ctx.beginPath(); ctx.arc(ex, 142, r2, Math.PI, 0); ctx.fill();
        }
        ctx.fillStyle = '#3A3428';
        ctx.fillText('Çilek Bitkisi Sürünücü Gövde İle Toprağa Tutunup Özdeş Yeni Çilek Oluşturur!', w / 2, 28);
      }
    }

    let lastTs = performance.now();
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
  // HAFTA 10 — DENEY: Üreme Laboratuvarı & Canlı Sınıflandırıcı
  // ==========================================================================
  function mountWeek10Lab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    const ORGANISMS = [
      { id: 'amip', name: 'Amip', icon: '🦠', mode: 'bolunme', genetic: 'ayni', visual: 'Tek hücreli amip ikiye bölünerek 2 özdeş yavru oluşturuyor.' },
      { id: 'hidra', name: 'Hidra', icon: '🌿', mode: 'tomurcuk', genetic: 'ayni', visual: 'Hidranın gövdesinden çıkan tomurcuk büyüyerek yeni hidra oluyor.' },
      { id: 'denizyildizi', name: 'Denizyıldızı', icon: '⭐', mode: 'rejenerasyon', genetic: 'ayni', visual: 'Kopan kol merkez diskle birlikte kendini tamamlayıp yeni denizyıldızı oluyor.' },
      { id: 'cilek', name: 'Çilek', icon: '🍓', mode: 'vejetatif', genetic: 'ayni', visual: 'Sürünücü gövde toprağa değdiği yerde köklenip yeni çilek fidesi veriyor.' },
      { id: 'guvercin', name: 'Güvercin', icon: '🕊️', mode: 'eseyli', genetic: 'farkli', visual: 'Dişi ve erkek güvercinin üreme hücreleri dölleniyor; kalıtsal çeşitlilikli yavrular çıkıyor!' },
      { id: 'kaktus', name: 'Kaktüs (Daldan)', icon: '🌵', mode: 'vejetatif', genetic: 'ayni', visual: 'Koparılan kaktüs dalı nemli toprağa dikilince köklenip özdeş yeni kaktüs oluyor.' }
    ];
    let selectedId = 'amip';
    const solved = {};
    let modeChoice = '';
    let genChoice = '';
    let msg = '';
    let awarded = false;

    function render() {
      const org = ORGANISMS.find(function (o) { return o.id === selectedId; }) || ORGANISMS[0];
      const count = Object.keys(solved).length;

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission">' +
            '<div class="u1-mission-top">' +
              '<strong>🔬 Görev: 6 Canlıyı Büyüteçle İncele &amp; Sınıflandır (' + count + ' / 6)</strong>' +
              '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Tamamlandı (+35 XP)' : '6 Canlı') + '</span>' +
            '</div>' +
            '<div class="u1-anim-stage-btns">' +
              ORGANISMS.map(function (o) {
                return '<button type="button" class="u1-stage-jump' + (o.id === selectedId ? ' is-active' : '') + '" data-org-id="' + o.id + '">' + o.icon + ' ' + esc(o.name) + (solved[o.id] ? ' ✓' : '') + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="d1-subbox">' +
            '<div class="u34-magnifier">' +
              '<span class="u34-mag-icon">' + org.icon + '</span>' +
              '<div><strong>Büyüteç Gözlemi — ' + esc(org.name) + '</strong><p style="margin:4px 0 0;font-size:0.86rem;">' + esc(org.visual) + '</p></div>' +
            '</div>' +
            '<div class="d1-control-grid" style="margin-top:10px;">' +
              '<label class="u1-slider-label">Üreme Çeşidi:' +
                '<select id="w10-mode" class="fen-input">' +
                  '<option value="">— Seç —</option>' +
                  '<option value="bolunme"' + (modeChoice === 'bolunme' ? ' selected' : '') + '>Eşeysiz — Bölünme</option>' +
                  '<option value="tomurcuk"' + (modeChoice === 'tomurcuk' ? ' selected' : '') + '>Eşeysiz — Tomurcuklanma</option>' +
                  '<option value="rejenerasyon"' + (modeChoice === 'rejenerasyon' ? ' selected' : '') + '>Eşeysiz — Rejenerasyon</option>' +
                  '<option value="vejetatif"' + (modeChoice === 'vejetatif' ? ' selected' : '') + '>Eşeysiz — Vejetatif Üreme</option>' +
                  '<option value="eseyli"' + (modeChoice === 'eseyli' ? ' selected' : '') + '>Eşeyli Üreme</option>' +
                '</select>' +
              '</label>' +
              '<label class="u1-slider-label">Yavrunun Kalıtsal Yapısı:' +
                '<select id="w10-gen" class="fen-input">' +
                  '<option value="">— Seç —</option>' +
                  '<option value="ayni"' + (genChoice === 'ayni' ? ' selected' : '') + '>Ana Canlıyla Birebir AYNI</option>' +
                  '<option value="farkli"' + (genChoice === 'farkli' ? ' selected' : '') + '>Kalıtsal Çeşitlilik Var (FARKLI)</option>' +
                '</select>' +
              '</label>' +
            '</div>' +
            '<div class="fen-action-row" style="margin-top:10px;">' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-w10-check">✓ Sınıflandırmayı Kontrol Et</button>' +
            '</div>' +
            (msg ? '<div class="fen-quiz-explain' + (solved[org.id] ? '' : ' is-warm-fix') + '">' + esc(msg) + '</div>' : '') +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-org-id]').forEach(function (b) {
        b.addEventListener('click', function () {
          selectedId = b.getAttribute('data-org-id');
          modeChoice = ''; genChoice = ''; msg = '';
          render();
        });
      });

      document.getElementById('w10-mode').addEventListener('change', function (e) { modeChoice = e.target.value; });
      document.getElementById('w10-gen').addEventListener('change', function (e) { genChoice = e.target.value; });

      document.getElementById('btn-w10-check').addEventListener('click', function () {
        if (!modeChoice || !genChoice) {
          msg = 'Lütfen hem üreme çeşidini hem de kalıtsal yapı durumunu seç!';
          render();
          return;
        }
        if (modeChoice === org.mode && genChoice === org.genetic) {
          solved[org.id] = true;
          msg = '🌟 Doğru! ' + org.name + ' doğru sınıflandırıldı!';
          if (Object.keys(solved).length === ORGANISMS.length && !awarded) {
            awarded = true;
            onLabComplete({ labId: 'w10_repro_lab', xp: 35, label: 'Üreme Laboratuvarı & Canlı Sınıflandırıcı' });
          }
        } else {
          msg = '🌱 Tekrar gözden geçir! İpucu: Eşeysiz üremede yavrular ana canlıyla aynıdır; eşeyli üremede (güvercin) kalıtsal çeşitlilik oluşur.';
        }
        render();
      });
    }
    render();
  }

  // ==========================================================================
  // HAFTA 11 — KONU GÖRSELİ: Tıklanabilir Çiçek Anatomisi & Tozlaşma Animasyonu
  // ==========================================================================
  function mountWeek11Visual(container) {
    if (!container) return;
    const PARTS = {
      tac: { name: 'Taç Yaprak', desc: 'Renkli ve güzel kokuludur; arı ve kelebek gibi böcekleri çekerek tozlaşmaya yardımcı olur.' },
      canak: { name: 'Çanak Yaprak', desc: 'Yeşil renklidir; çiçek tomurcuk hâlindeyken iç organları korur ve fotosentez yapar.' },
      sap: { name: 'Çiçek Sapı & Tablası', desc: 'Çiçeği bitkinin gövdesine bağlar ve çiçeğin tüm kısımlarını üzerinde taşır.' },
      erkek: { name: 'Erkek Organ (Başçık + Sapçık)', desc: 'Başçıkta polenler (çiçek tozu) üretilir; sapçık ise başçığı yukarıda taşır.' },
      disi: { name: 'Dişi Organ (Tepecik + Boru + Yumurtalık)', desc: 'Yapışkan dişicik tepesi poleni tutar; polen borudan inerek yumurtalıkta döllenmeyi sağlar → Tohum ve Meyve oluşur!' }
    };
    let selPart = 'disi';
    let pollinating = false;
    let pollStep = 0;
    let stopPollAnim = null;

    function updatePollDom() {
      const beeEl = container.querySelector('#w11-bee-txt');
      const tubeEl = container.querySelector('#w11-pollen-tube');
      const ovEl = container.querySelector('#w11-ovule');
      const topTxt = container.querySelector('#w11-top-status');
      if (!beeEl || !tubeEl || !ovEl || !topTxt) return;
      if (!pollinating) {
        beeEl.setAttribute('opacity', '0');
        tubeEl.setAttribute('opacity', '0');
        ovEl.setAttribute('fill', '#F9F5E7');
        topTxt.textContent = '👆 Çiçeğin herhangi bir kısmına tıkla ve görevini keşfet!';
        return;
      }
      const flyT = Math.min(1, pollStep / 0.65);
      const beeX = 283 + flyT * 67; // Başçıktan (283) dişicik tepesine (350)
      const beeY = 92 - Math.sin(flyT * Math.PI) * 32;
      beeEl.setAttribute('x', beeX.toFixed(1));
      beeEl.setAttribute('y', beeY.toFixed(1));
      beeEl.setAttribute('opacity', '1');
      if (pollStep > 0.65) {
        const tubeT = Math.min(1, (pollStep - 0.65) / 0.35);
        tubeEl.setAttribute('y2', (86 + tubeT * 74).toFixed(1));
        tubeEl.setAttribute('opacity', '1');
      } else {
        tubeEl.setAttribute('opacity', '0');
      }
      ovEl.setAttribute('fill', pollStep >= 0.92 ? '#D98B2B' : '#F9F5E7');
      topTxt.textContent = pollStep < 0.65
        ? '🐝 Arı poleni başçıktan dişicik tepesine taşıyor (Tozlaşma)...'
        : '🌱 Polen yumurtalığa ulaştı → Döllenme → Tohum ve Meyve Oluşuyor!';
    }

    function render() {
      const p = PARTS[selPart];
      const svg =
        '<svg viewBox="0 0 700 260" class="u1-space-svg" role="img" aria-label="Tıklanabilir çiçek anatomisi">' +
          '<rect x="0" y="0" width="700" height="260" rx="14" fill="#F4EEDB" stroke="#CBBBA0"/>' +
          '<g class="u1-space-body" data-fl-part="sap"><rect x="342" y="192" width="16" height="58" rx="6" fill="#566A3A"/><ellipse cx="350" cy="192" rx="34" ry="12" fill="#6F854C"/></g>' +
          '<g class="u1-space-body" data-fl-part="canak"><path d="M318,192 Q280,185 268,162 Q305,172 332,184 Z" fill="#6F854C" stroke="#3A5024"/><path d="M382,192 Q420,185 432,162 Q395,172 368,184 Z" fill="#6F854C" stroke="#3A5024"/></g>' +
          '<g class="u1-space-body" data-fl-part="tac">' +
            '<ellipse cx="265" cy="120" rx="58" ry="30" transform="rotate(-24 265 120)" fill="#E798A6" stroke="#C45D73" stroke-width="2"/>' +
            '<ellipse cx="435" cy="120" rx="58" ry="30" transform="rotate(24 435 120)" fill="#E798A6" stroke="#C45D73" stroke-width="2"/>' +
          '</g>' +
          '<g class="u1-space-body" data-fl-part="erkek">' +
            '<line x1="322" y1="184" x2="285" y2="104" stroke="#8FA668" stroke-width="4"/><ellipse cx="283" cy="98" rx="11" ry="7" fill="#E8B931" stroke="#9C7310"/>' +
            '<line x1="378" y1="184" x2="415" y2="104" stroke="#8FA668" stroke-width="4"/><ellipse cx="417" cy="98" rx="11" ry="7" fill="#E8B931" stroke="#9C7310"/>' +
          '</g>' +
          '<g class="u1-space-body" data-fl-part="disi">' +
            '<path d="M336,184 Q324,158 342,135 L342,84 L358,84 L358,135 Q376,158 364,184 Z" fill="#C7D39B" stroke="#566A3A" stroke-width="2.2"/>' +
            '<ellipse cx="350" cy="82" rx="16" ry="7" fill="#DFC97B" stroke="#8C6D2E" stroke-width="2"/>' +
            '<circle id="w11-ovule" cx="350" cy="160" r="11" fill="#F9F5E7" stroke="#566A3A" stroke-width="1.6"/>' +
          '</g>' +
          '<line id="w11-pollen-tube" x1="350" y1="86" x2="350" y2="86" stroke="#D98B2B" stroke-width="3" stroke-dasharray="4 3" opacity="0"/>' +
          '<text id="w11-bee-txt" x="283" y="92" font-size="22" text-anchor="middle" opacity="0">🐝</text>' +
          '<text x="165" y="96" class="svg-label-dark">Taç Yaprak</text>' +
          '<text x="175" y="182" class="svg-label-dark">Çanak Yaprak</text>' +
          '<text x="485" y="96" class="svg-label-dark">Erkek Organ (Polen)</text>' +
          '<text x="485" y="148" class="svg-label-strong-dark">Dişi Organ (Yumurtalık)</text>' +
          '<text x="485" y="218" class="svg-label-dark">Çiçek Sapı</text>' +
          '<text id="w11-top-status" x="350" y="24" text-anchor="middle" class="svg-label-strong-dark">👆 Çiçeğin herhangi bir kısmına tıkla ve görevini keşfet!</text>' +
        '</svg>';

      container.innerHTML =
        '<div class="d1-subbox">' +
          '<div class="fen-stage-head">' +
            '<h4 class="fen-stage-title">🌸 Tıklanabilir Çiçek Anatomisi &amp; Tozlaşma</h4>' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-w11-poll">🐝 Tozlaşmayı Oynat</button>' +
          '</div>' +
          '<div class="u1-anim-stage-btns" style="margin-bottom:8px;">' +
            Object.keys(PARTS).map(function (k) {
              return '<button type="button" class="u1-stage-jump' + (selPart === k ? ' is-active' : '') + '" data-fl-part="' + k + '">' + esc(PARTS[k].name) + '</button>';
            }).join('') +
          '</div>' +
          svg +
          '<div class="d1-meteor-caption">🌺 <strong>' + esc(p.name) + ':</strong> ' + esc(p.desc) + '</div>' +
          '<p style="margin:8px 0 0;font-size:0.82rem;color:var(--ink-secondary);"><strong>Not:</strong> Çiçekli bitkiler (elma, fasulye, papatya) tohumla; çiçeksiz bitkiler (kara yosunu, eğrelti otu) sporla çoğalır.</p>' +
        '</div>';

      updatePollDom();

      container.querySelectorAll('[data-fl-part]').forEach(function (el) {
        el.addEventListener('click', function () {
          selPart = el.getAttribute('data-fl-part');
          render();
        });
      });

      container.querySelector('#btn-w11-poll').addEventListener('click', function () {
        if (stopPollAnim) { stopPollAnim(); stopPollAnim = null; }
        pollinating = true;
        pollStep = 0;
        const start = performance.now();
        stopPollAnim = startRaf(function (now) {
          if (!container.isConnected) return false;
          pollStep = Math.min(1, (now - start) / 2600);
          updatePollDom();
          if (pollStep >= 1) { stopPollAnim = null; return false; }
          return true;
        });
      });
    }

    render();
  }

  // ==========================================================================
  // HAFTA 11 — DENEY: Kontrollü Tohum Çimlenme Laboratuvarı (2 Kap)
  // ==========================================================================
  function mountWeek11Lab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    const jar1 = { water: 'wet', temp: 25, o2: 'open', light: 'dark' };
    const jar2 = { water: 'dry', temp: 25, o2: 'open', light: 'sun' };
    let simulated = false;
    let foundDarkGermination = false;
    let awarded = false;

    function willGerminate(j) {
      return j.water === 'wet' && j.temp === 25 && j.o2 === 'open';
    }

    function detectVariables() {
      const diffs = [];
      if (jar1.water !== jar2.water) diffs.push('Su (Nem)');
      if (jar1.temp !== jar2.temp) diffs.push('Sıcaklık');
      if (jar1.o2 !== jar2.o2) diffs.push('Oksijen (Hava)');
      if (jar1.light !== jar2.light) diffs.push('Işık');
      if (diffs.length === 1) {
        return '✅ Kontrollü Deney Geçerli! Bağımsız Değişken: ' + diffs[0] + ' • Bağımlı Değişken: Çimlenme Durumu • Diğer 3 değişken Kontrol (Sabit) Değişkenidir.';
      }
      if (diffs.length === 0) return 'ℹ️ İki kap tamamen aynı ayarlı; bir değişkeni farklı yaparak kontrollü deney kurabilirsin.';
      return '⚠️ Şu an ' + diffs.length + ' değişken (' + diffs.join(', ') + ') aynı anda farklı! Doğru kontrollü deney için yalnızca 1 değişkeni farklı bırakmalısın.';
    }

    function jarVisual(j, title) {
      const sprouted = simulated && willGerminate(j);
      return (
        '<div class="u34-jar-card' + (sprouted ? ' is-sprouted' : '') + '">' +
          '<div class="u34-jar-top"><strong>' + title + '</strong><span>' + (j.light === 'sun' ? '☀️ Güneşli' : '🌑 Karanlık') + ' • ' + j.temp + '°C</span></div>' +
          '<svg viewBox="0 0 220 140" class="u1-space-svg" aria-label="' + title + '">' +
            '<rect x="0" y="0" width="220" height="140" rx="10" fill="' + (j.light === 'sun' ? '#F6ECCB' : '#1A2433') + '"/>' +
            '<rect x="52" y="26" width="116" height="98" rx="10" fill="rgba(255,255,255,0.16)" stroke="' + (j.o2 === 'closed' ? '#C45D3E' : '#8FA668') + '" stroke-width="2.5"/>' +
            (j.o2 === 'closed' ? '<rect x="48" y="20" width="124" height="10" rx="4" fill="#C45D3E"/>' : '') +
            '<rect x="58" y="96" width="104" height="22" rx="6" fill="' + (j.water === 'wet' ? '#8AC4E8' : '#E5DEC9') + '"/>' +
            '<ellipse cx="110" cy="95" rx="14" ry="8" fill="#9C6B3B"/>' +
            (sprouted
              ? '<path d="M110,92 Q108,65 110,48" stroke="#566A3A" stroke-width="4" fill="none"/><ellipse cx="100" cy="56" rx="10" ry="5" transform="rotate(-25 100 56)" fill="#6F854C"/><ellipse cx="120" cy="56" rx="10" ry="5" transform="rotate(25 120 56)" fill="#6F854C"/>'
              : '') +
          '</svg>' +
          '<div class="u34-jar-status">' +
            (!simulated ? '⏳ 7 Gün İlerlet butonuna bas' : (sprouted ? '🌱 ÇİMLENDİ! (Su + 25°C + Oksijen var)' : '❌ Çimlenmedi (Eksik şart var!)')) +
          '</div>' +
        '</div>'
      );
    }

    function render() {
      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission">' +
            '<div class="u1-mission-top">' +
              '<strong>🎯 Görev: Karanlık ortamda (Islak + 25°C + Oksijenli) çimlenme olduğunu kanıtla!</strong>' +
              '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Keşfedildi (+35 XP)' : 'Işık Gerekmez!') + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="fen-lab-grid">' +
            '<div class="fen-lab-box">' +
              jarVisual(jar1, '1. Deney Kabı') +
              '<div class="fen-lab-controls">' +
                '<label>Pamuk (Su) <select id="j1-w" class="fen-input"><option value="wet"' + (jar1.water === 'wet' ? ' selected' : '') + '>Islak (Su Var)</option><option value="dry"' + (jar1.water === 'dry' ? ' selected' : '') + '>Kuru (Su Yok)</option></select></label>' +
                '<label>Sıcaklık <select id="j1-t" class="fen-input"><option value="25"' + (jar1.temp === 25 ? ' selected' : '') + '>25°C (Uygun)</option><option value="0"' + (jar1.temp === 0 ? ' selected' : '') + '>0°C (Buzdolabı)</option></select></label>' +
                '<label>Oksijen <select id="j1-o" class="fen-input"><option value="open"' + (jar1.o2 === 'open' ? ' selected' : '') + '>Açık (Hava Var)</option><option value="closed"' + (jar1.o2 === 'closed' ? ' selected' : '') + '>Havasız (Kapalı)</option></select></label>' +
                '<label>Işık <select id="j1-l" class="fen-input"><option value="dark"' + (jar1.light === 'dark' ? ' selected' : '') + '>Karanlık</option><option value="sun"' + (jar1.light === 'sun' ? ' selected' : '') + '>Güneşli</option></select></label>' +
              '</div>' +
            '</div>' +
            '<div class="fen-lab-box">' +
              jarVisual(jar2, '2. Deney Kabı') +
              '<div class="fen-lab-controls">' +
                '<label>Pamuk (Su) <select id="j2-w" class="fen-input"><option value="wet"' + (jar2.water === 'wet' ? ' selected' : '') + '>Islak (Su Var)</option><option value="dry"' + (jar2.water === 'dry' ? ' selected' : '') + '>Kuru (Su Yok)</option></select></label>' +
                '<label>Sıcaklık <select id="j2-t" class="fen-input"><option value="25"' + (jar2.temp === 25 ? ' selected' : '') + '>25°C (Uygun)</option><option value="0"' + (jar2.temp === 0 ? ' selected' : '') + '>0°C (Buzdolabı)</option></select></label>' +
                '<label>Oksijen <select id="j2-o" class="fen-input"><option value="open"' + (jar2.o2 === 'open' ? ' selected' : '') + '>Açık (Hava Var)</option><option value="closed"' + (jar2.o2 === 'closed' ? ' selected' : '') + '>Havasız (Kapalı)</option></select></label>' +
                '<label>Işık <select id="j2-l" class="fen-input"><option value="dark"' + (jar2.light === 'dark' ? ' selected' : '') + '>Karanlık</option><option value="sun"' + (jar2.light === 'sun' ? ' selected' : '') + '>Güneşli</option></select></label>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="fen-action-row" style="margin-top:0;">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-w11-sim">🌱 7 Gün İlerlet (Gözlemle)</button>' +
          '</div>' +
          '<div class="fen-lab-result">' + esc(detectVariables()) + (simulated ? '<br>📌 <strong>Bilimsel Kural:</strong> Çimlenme için <strong>Su + Uygun Sıcaklık + Oksijen</strong> şarttır; <strong>Işık ve CO₂ gerekmez!</strong>' : '') + '</div>' +
        '</div>';

      function bindJar(p, obj) {
        document.getElementById(p + '-w').addEventListener('change', function (e) { obj.water = e.target.value; simulated = false; render(); });
        document.getElementById(p + '-t').addEventListener('change', function (e) { obj.temp = Number(e.target.value); simulated = false; render(); });
        document.getElementById(p + '-o').addEventListener('change', function (e) { obj.o2 = e.target.value; simulated = false; render(); });
        document.getElementById(p + '-l').addEventListener('change', function (e) { obj.light = e.target.value; simulated = false; render(); });
      }
      bindJar('j1', jar1);
      bindJar('j2', jar2);

      document.getElementById('btn-w11-sim').addEventListener('click', function () {
        simulated = true;
        if ((willGerminate(jar1) && jar1.light === 'dark') || (willGerminate(jar2) && jar2.light === 'dark')) {
          foundDarkGermination = true;
          if (!awarded) {
            awarded = true;
            onLabComplete({ labId: 'w11_germination', xp: 35, label: 'Kontrollü Tohum Çimlenme Laboratuvarı' });
          }
        }
        render();
      });
    }

    render();
  }

  // ==========================================================================
  // HAFTA 12 — KONU GÖRSELİ: Başkalaşım Animasyonu + İnsanda Gelişim Akışı
  // ==========================================================================
  function mountWeek12Visual(container) {
    if (!container) return;
    let mode = 'kelebek';
    let stepIdx = 0;

    const CYCLES = {
      kelebek: [
        { icon: '🥚', title: '1. Yumurta', desc: 'Kelebek yumurtalarını yaprakların altına bırakır.' },
        { icon: '🐛', title: '2. Tırtıl (Larva)', desc: 'Yumurtadan çıkan tırtıl bolca yaprak yiyip hızla büyür.' },
        { icon: '🧶', title: '3. Pupa (Koza)', desc: 'Tırtıl çevresine koza örer; koza içinde vücut yapısı tamamen değişir.' },
        { icon: '🦋', title: '4. Ergin Kelebek', desc: 'Kozadan kanatlı ergin kelebek çıkar ve başkalaşım tamamlanır!' }
      ],
      kurbaga: [
        { icon: '🫧', title: '1. Yumurta', desc: 'Suya bırakılan döllenmiş kurbağa yumurtaları gelişir.' },
        { icon: '🐟', title: '2. Larva', desc: 'Yumurtadan balığa benzeyen, solungaçlı minik larva çıkar.' },
        { icon: '🦎', title: '3. İribaş', desc: 'Kuyruklu iribaş suda yüzer; zamanla arka ve ön bacakları çıkar, akciğer gelişir.' },
        { icon: '🐸', title: '4. Dört Bacaklı Kurbağa', desc: 'Kuyruk kaybolur; karada ve suda yaşayabilen ergin kurbağa oluşur!' }
      ]
    };

    container.innerHTML =
      '<div class="d1-w2-visual">' +
        '<div class="d1-subbox">' +
          '<div class="fen-stage-head">' +
            '<h4 class="fen-stage-title">🦋 Başkalaşım (Metamorfoz) Döngü Animasyonu</h4>' +
            '<div class="u1-anim-stage-btns">' +
              '<button type="button" class="u1-stage-jump is-active" data-w12-m="kelebek">🦋 Kelebek</button>' +
              '<button type="button" class="u1-stage-jump" data-w12-m="kurbaga">🐸 Kurbağa</button>' +
            '</div>' +
          '</div>' +
          '<div class="u34-cycle-strip" id="u34-w12-strip"></div>' +
          '<div class="d1-meteor-caption" id="u34-w12-cap"></div>' +
        '</div>' +
        '<div class="d1-subbox">' +
          '<h4 class="fen-stage-title" style="margin-bottom:6px;">👶 İnsanda Üreme, Döllenme ve Gelişim Akışı</h4>' +
          '<div class="u34-human-flow">' +
            '<span>Yumurta + Sperm</span><b>→</b><span>Döllenme (Yumurta Kanalı)</span><b>→</b><span>Zigot</span><b>→</b><span>Embriyo</span><b>→</b><span>Fetüs</span><b>→</b><span>Bebek</span>' +
          '</div>' +
          '<div class="u34-organs-mini">' +
            '<div><strong>Dişi Üreme Sistemi:</strong> Yumurtalık (yumurta üretir), Yumurta Kanalı (döllenme yeri), Döl Yatağı/Rahim (embriyonun geliştiği yer), Vajina. <em>Not: Ergenlikten itibaren döllenme olmadığında döl yatağı duvarının yenilenmesiyle gerçekleşen âdet döngüsü sağlıklı ve doğal bir biyolojik süreçtir.</em></div>' +
            '<div><strong>Erkek Üreme Sistemi:</strong> Testis (sperm üretir), Sperm Kanalı (spermi taşır), Salgı Bezleri (spermin hareketini kolaylaştıran sıvı üretir), Penis.</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const stripEl = container.querySelector('#u34-w12-strip');
    const capEl = container.querySelector('#u34-w12-cap');

    function drawStrip() {
      const arr = CYCLES[mode];
      stripEl.innerHTML = arr.map(function (st, idx) {
        return (
          '<button type="button" class="u34-cycle-node' + (idx === stepIdx ? ' is-active' : '') + '" data-w12-step="' + idx + '">' +
            '<span class="u34-cycle-icon">' + st.icon + '</span>' +
            '<strong>' + esc(st.title) + '</strong>' +
          '</button>'
        );
      }).join('');
      capEl.textContent = arr[stepIdx].icon + ' ' + arr[stepIdx].title + ': ' + arr[stepIdx].desc;

      stripEl.querySelectorAll('[data-w12-step]').forEach(function (b) {
        b.addEventListener('click', function () {
          stepIdx = Number(b.getAttribute('data-w12-step')) || 0;
          drawStrip();
        });
      });
    }

    container.querySelectorAll('[data-w12-m]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mode = btn.getAttribute('data-w12-m');
        stepIdx = 0;
        container.querySelectorAll('[data-w12-m]').forEach(function (x) {
          x.classList.toggle('is-active', x.getAttribute('data-w12-m') === mode);
        });
        drawStrip();
      });
    });

    drawStrip();
    const stopTimer = startInterval(function () {
      if (!container.isConnected) { stopTimer(); return; }
      stepIdx = (stepIdx + 1) % 4;
      drawStrip();
    }, 2400);
  }

  // ==========================================================================
  // HAFTA 12 — DENEY: Hayvan Üreme & İnsanda Gelişim Sıralama Tezgahı (2 Aşamalı)
  // ==========================================================================
  function mountWeek12Lab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    const ANIMALS = [
      { id: 'yarasa', name: '🦇 Yarasa (Memeli)', ans: 'dogur_var' },
      { id: 'yunus', name: '🐬 Yunus (Memeli)', ans: 'dogur_var' },
      { id: 'kartal', name: '🦅 Kaya Kartalı (Kuş)', ans: 'yumurta_var' },
      { id: 'penguen', name: '🐧 Penguen (Kuş)', ans: 'yumurta_var' },
      { id: 'kurbaga', name: '🐸 Kurbağa (Amfibi)', ans: 'yumurta_yok' },
      { id: 'kertenkele', name: '🦎 Kertenkele (Sürüngen)', ans: 'yumurta_yok' }
    ];
    const ORGANS = [
      { id: 'o1', clue: 'Yumurta hücresini üreten dişi yapı', ans: 'yumurtalik' },
      { id: 'o2', clue: 'Sperm ile yumurtanın birleştiği (döllenme) yer', ans: 'kanal' },
      { id: 'o3', clue: 'Embriyo ve fetüsün doğuma kadar büyüdüğü yer', ans: 'dolyatagi' },
      { id: 'o4', clue: 'Sperm hücresini üreten erkek yapı', ans: 'testis' },
      { id: 'o5', clue: 'Döllenme sonrası doğru gelişim sırası', ans: 'sira_ok' }
    ];
    const aChoices = {};
    const oChoices = {};
    let fb1 = null;
    let fb2 = null;
    let s1Done = false;
    let s2Done = false;

    function render() {
      const aRows = ANIMALS.map(function (a) {
        const v = aChoices[a.id] || '';
        const ok = fb1 && v === a.ans;
        const bad = fb1 && v !== a.ans;
        return (
          '<div class="u1-trait-row' + (ok ? ' is-correct' : '') + (bad ? ' is-wrong' : '') + '">' +
            '<div class="u1-trait-clue">' + esc(a.name) + '</div>' +
            '<select class="fen-input" data-w12-a="' + a.id + '">' +
              '<option value="">— Seç —</option>' +
              '<option value="dogur_var"' + (v === 'dogur_var' ? ' selected' : '') + '>Doğurarak • Yavru Bakımı VAR</option>' +
              '<option value="yumurta_var"' + (v === 'yumurta_var' ? ' selected' : '') + '>Yumurta ile • Yavru Bakımı VAR</option>' +
              '<option value="yumurta_yok"' + (v === 'yumurta_yok' ? ' selected' : '') + '>Yumurta ile • Yavru Bakımı YOK</option>' +
            '</select>' +
          '</div>'
        );
      }).join('');

      const oRows = ORGANS.map(function (o) {
        const v = oChoices[o.id] || '';
        const ok = fb2 && v === o.ans;
        const bad = fb2 && v !== o.ans;
        return (
          '<div class="u1-trait-row' + (ok ? ' is-correct' : '') + (bad ? ' is-wrong' : '') + '">' +
            '<div class="u1-trait-clue">' + esc(o.clue) + '</div>' +
            '<select class="fen-input" data-w12-o="' + o.id + '">' +
              '<option value="">— Seç —</option>' +
              '<option value="yumurtalik"' + (v === 'yumurtalik' ? ' selected' : '') + '>Yumurtalık</option>' +
              '<option value="kanal"' + (v === 'kanal' ? ' selected' : '') + '>Yumurta Kanalı</option>' +
              '<option value="dolyatagi"' + (v === 'dolyatagi' ? ' selected' : '') + '>Döl Yatağı (Rahim)</option>' +
              '<option value="testis"' + (v === 'testis' ? ' selected' : '') + '>Testis</option>' +
              '<option value="sira_ok"' + (v === 'sira_ok' ? ' selected' : '') + '>Zigot → Embriyo → Fetüs → Bebek</option>' +
            '</select>' +
          '</div>'
        );
      }).join('');

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-lab-stage">' +
            '<h4 class="fen-stage-title">🐾 1. Aşama: Hayvanları Üreme ve Yavru Bakımına Göre Ayır</h4>' +
            '<div class="u1-trait-list" style="margin-top:8px;">' + aRows + '</div>' +
            (fb1 ? '<div class="fen-quiz-explain' + (fb1.ok ? '' : ' is-warm-fix') + '">' + esc(fb1.msg) + '</div>' : '') +
            '<div class="fen-action-row" style="margin-top:10px;"><button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-w12-c1">✓ 1. Aşamayı Kontrol Et</button></div>' +
          '</div>' +
          '<div class="u1-lab-stage u1-lab-stage--two">' +
            '<h4 class="fen-stage-title">👶 2. Aşama: İnsanda Üreme Yapı–Görev &amp; Gelişim Sıralaması</h4>' +
            '<div class="u1-trait-list" style="margin-top:8px;">' + oRows + '</div>' +
            (fb2 ? '<div class="fen-quiz-explain' + (fb2.ok ? '' : ' is-warm-fix') + '">' + esc(fb2.msg) + '</div>' : '') +
            '<div class="fen-action-row" style="margin-top:10px;"><button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-w12-c2">✓ 2. Aşamayı Kontrol Et</button></div>' +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-w12-a]').forEach(function (s) {
        s.addEventListener('change', function () { aChoices[s.getAttribute('data-w12-a')] = s.value; fb1 = null; });
      });
      container.querySelectorAll('[data-w12-o]').forEach(function (s) {
        s.addEventListener('change', function () { oChoices[s.getAttribute('data-w12-o')] = s.value; fb2 = null; });
      });

      document.getElementById('btn-w12-c1').addEventListener('click', function () {
        const wrong = ANIMALS.filter(function (a) { return aChoices[a.id] !== a.ans; });
        s1Done = wrong.length === 0;
        fb1 = s1Done
          ? { ok: true, msg: '🌟 Harika! Yarasa ve yunus memelidir (doğurur), kuşlar yumurtlar ve yavruya bakar, kurbağa ve kertenkelede yavru bakımı yoktur!' }
          : { ok: false, msg: '🌱 ' + (6 - wrong.length) + ' / 6 doğru! İpucu: Yarasa uçan memeli, yunus yüzen memelidir (ikisi de doğurur!).' };
        if (s1Done && s2Done) onLabComplete({ labId: 'w12_animal_human', xp: 35, label: 'Hayvan & İnsan Üreme Tezgahı' });
        render();
      });

      document.getElementById('btn-w12-c2').addEventListener('click', function () {
        const wrong = ORGANS.filter(function (o) { return oChoices[o.id] !== o.ans; });
        s2Done = wrong.length === 0;
        fb2 = s2Done
          ? { ok: true, msg: '🎉 Mükemmel! İnsanda üreme yapılarını ve Zigot→Embriyo→Fetüs→Bebek sırasını tam bildin!' }
          : { ok: false, msg: '🌱 ' + (5 - wrong.length) + ' / 5 doğru! Kırmızı satırları tekrar kontrol et.' };
        if (s1Done && s2Done) onLabComplete({ labId: 'w12_animal_human', xp: 35, label: 'Hayvan & İnsan Üreme Tezgahı' });
        render();
      });
    }
    render();
  }

  // ==========================================================================
  // HAFTA 13 — KONU GÖRSELİ: Tıklanabilir Sinir Sistemi & Nöron Sinyal Animasyonu
  // ==========================================================================
  function mountWeek13Visual(container) {
    if (!container) return;
    const ORGANS = {
      beyin: { name: 'Beyin', group: 'Merkezî Sinir Sistemi', desc: 'Öğrenme, hafıza, hayal kurma, problem çözme, konuşma, istemli kas hareketleri, acıkma/susama ve 5 duyu organının yönetim merkezidir.' },
      beyincik: { name: 'Beyincik', group: 'Merkezî Sinir Sistemi', desc: 'Vücudun denge ve kas uyumu merkezidir (bisiklet sürme, ip üzerinde yürüme, kalem tutma uyumu).' },
      sogan: { name: 'Omurilik Soğanı', group: 'Merkezî Sinir Sistemi', desc: 'Solunum, dolaşım, sindirim, boşaltım gibi hayati iç organ sistemleri ile yutma, öksürme, hapşırma ve kusma olaylarını yönetir.' },
      omurilik: { name: 'Omurilik', group: 'Merkezî Sinir Sistemi', desc: 'Refleks davranışlarını (sıcak cisimden el çekme, diz kapağı refleksi) yönetir ve beyin ile organlar arasında bilgi iletir.' },
      cevresel: { name: 'Çevresel Sinir Sistemi (Nöron Ağı)', group: 'Çevresel Sinir Sistemi', desc: 'Milyarlarca sinir hücresinden (nöron) oluşur; uyarıları elektrik sinyali hâlinde merkezî sinir sistemine ve tepkiyi organlara taşır.' }
    };
    let sel = 'beyin';

    function render() {
      const o = ORGANS[sel];
      const svg =
        '<svg viewBox="0 0 700 245" class="u1-space-svg" role="img" aria-label="Tıklanabilir insan sinir sistemi">' +
          '<rect x="0" y="0" width="700" height="245" rx="14" fill="#13222E"/>' +
          // Sol: Baş & Omurga Şeması
          '<ellipse cx="185" cy="86" rx="56" ry="62" fill="rgba(223,201,123,0.14)" stroke="rgba(223,201,123,0.45)" stroke-width="2"/>' +
          '<g class="u1-space-body" data-ns-id="beyin"><ellipse cx="185" cy="70" rx="40" ry="30" fill="' + (sel === 'beyin' ? '#F4D576' : '#DFC97B') + '" stroke="#FFF3C2" stroke-width="' + (sel === 'beyin' ? '3' : '1.5') + '"/><text x="185" y="74" text-anchor="middle" fill="#2B2118" font-weight="800" font-size="12">Beyin</text></g>' +
          '<g class="u1-space-body" data-ns-id="beyincik"><ellipse cx="212" cy="108" rx="18" ry="13" fill="' + (sel === 'beyincik' ? '#8CE09B' : '#8FA668') + '" stroke="#E8F5DF" stroke-width="' + (sel === 'beyincik' ? '3' : '1.5') + '"/><text x="268" y="112" class="u1-svg-label">Beyincik</text></g>' +
          '<g class="u1-space-body" data-ns-id="sogan"><rect x="174" y="106" width="22" height="26" rx="8" fill="' + (sel === 'sogan' ? '#F59B7B' : '#C45D3E') + '" stroke="#FFE0D4" stroke-width="' + (sel === 'sogan' ? '3' : '1.5') + '"/><text x="166" y="123" text-anchor="end" class="u1-svg-label">Omurilik Soğanı</text></g>' +
          '<g class="u1-space-body" data-ns-id="omurilik"><rect x="179" y="136" width="12" height="92" rx="6" fill="' + (sel === 'omurilik' ? '#7EC8F2' : '#4B8EC9') + '" stroke="#D9F0FF" stroke-width="' + (sel === 'omurilik' ? '3' : '1.5') + '"/><text x="168" y="188" text-anchor="end" class="u1-svg-label">Omurilik</text></g>' +
          // Sağ: Nöron elektrik sinyali animasyonu
          '<g class="u1-space-body" data-ns-id="cevresel">' +
            '<text x="505" y="34" text-anchor="middle" class="u1-svg-zone">Çevresel Sinir Sistemi (Nöron Sinyali)</text>' +
            '<circle cx="385" cy="122" r="22" fill="#4B8EC9" stroke="#A7D3F5" stroke-width="2"/><circle cx="385" cy="122" r="8" fill="#FFF3B0"/>' +
            '<line x1="407" y1="122" x2="625" y2="122" stroke="#8FA668" stroke-width="7" stroke-linecap="round"/>' +
            '<circle cx="445" cy="122" r="6" fill="#FFE566"><animate attributeName="cx" from="408" to="625" dur="1.7s" repeatCount="indefinite"/></circle>' +
            '<circle cx="635" cy="122" r="14" fill="#DFC97B"/><text x="515" y="165" text-anchor="middle" class="u1-svg-label">Uyarı → Elektrik Sinyali → Merkez → Tepki</text>' +
          '</g>' +
        '</svg>';

      container.innerHTML =
        '<div class="d1-subbox">' +
          '<h4 class="fen-stage-title" style="margin-bottom:8px;">🧠 Tıklanabilir Sinir Sistemi &amp; Nöron İletimi</h4>' +
          '<div class="u1-anim-stage-btns" style="margin-bottom:8px;">' +
            Object.keys(ORGANS).map(function (k) {
              return '<button type="button" class="u1-stage-jump' + (sel === k ? ' is-active' : '') + '" data-ns-id="' + k + '">' + esc(ORGANS[k].name) + '</button>';
            }).join('') +
          '</div>' +
          svg +
          '<div class="d1-meteor-caption">⚡ <strong>' + esc(o.name) + ' (' + esc(o.group) + '):</strong> ' + esc(o.desc) + '</div>' +
        '</div>';

      container.querySelectorAll('[data-ns-id]').forEach(function (el) {
        el.addEventListener('click', function () { sel = el.getAttribute('data-ns-id'); render(); });
      });
    }
    render();
  }

  // ==========================================================================
  // HAFTA 13 — DENEY: Sinir Merkezi & Refleks Acil Durum Simülatörü
  // ==========================================================================
  function mountWeek13Lab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    const CASES = [
      { id: 'c1', text: '🔥 Sıcak ütüye dokununca elini aniden geri çekme', center: 'omurilik', ref: 'dogustan' },
      { id: 'c2', text: '🚲 İki tekerlekli bisiklet sürerken dengeni sağlama', center: 'beyincik', ref: 'yok' },
      { id: 'c3', text: '🍋 Limon görünce ağzın sulanması', center: 'omurilik', ref: 'sonradan' },
      { id: 'c4', text: '🫁 Solunum, kalp atışı ve hapşırma kontrolü', center: 'sogan', ref: 'yok' },
      { id: 'c5', text: '🧮 Matematik problemi çözme ve telefon numarası hatırlama', center: 'beyin', ref: 'yok' },
      { id: 'c6', text: '🍼 Yeni doğan bebeğin emme davranışı', center: 'omurilik', ref: 'dogustan' }
    ];
    let idx = 0;
    let pickCenter = '';
    let pickRef = '';
    const solved = {};
    let msg = '';
    let awarded = false;

    function render() {
      const c = CASES[idx];
      const count = Object.keys(solved).length;
      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission">' +
            '<div class="u1-mission-top">' +
              '<strong>🚨 Acil Durum Sinir Merkezi Görevi (' + count + ' / 6)</strong>' +
              '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Tamamlandı (+35 XP)' : 'Senaryo ' + (idx + 1) + '/6') + '</span>' +
            '</div>' +
            '<div class="u1-anim-stage-btns">' +
              CASES.map(function (it, i) {
                return '<button type="button" class="u1-stage-jump' + (i === idx ? ' is-active' : '') + '" data-w13-i="' + i + '">#' + (i + 1) + (solved[it.id] ? ' ✓' : '') + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="d1-subbox">' +
            '<div style="font-size:1.02rem;font-weight:800;margin-bottom:10px;">' + esc(c.text) + '</div>' +
            '<div class="d1-control-grid">' +
              '<label class="u1-slider-label">Yönetim Merkezi:' +
                '<select id="w13-center" class="fen-input">' +
                  '<option value="">— Organ Seç —</option>' +
                  '<option value="beyin"' + (pickCenter === 'beyin' ? ' selected' : '') + '>Beyin</option>' +
                  '<option value="beyincik"' + (pickCenter === 'beyincik' ? ' selected' : '') + '>Beyincik</option>' +
                  '<option value="sogan"' + (pickCenter === 'sogan' ? ' selected' : '') + '>Omurilik Soğanı</option>' +
                  '<option value="omurilik"' + (pickCenter === 'omurilik' ? ' selected' : '') + '>Omurilik</option>' +
                '</select>' +
              '</label>' +
              '<label class="u1-slider-label">Refleks Türü (Varsa):' +
                '<select id="w13-ref" class="fen-input">' +
                  '<option value="">— Seç —</option>' +
                  '<option value="dogustan"' + (pickRef === 'dogustan' ? ' selected' : '') + '>Doğuştan (Kalıtsal) Refleks</option>' +
                  '<option value="sonradan"' + (pickRef === 'sonradan' ? ' selected' : '') + '>Sonradan Kazanılan (Şartlı) Refleks</option>' +
                  '<option value="yok"' + (pickRef === 'yok' ? ' selected' : '') + '>Refleks Değil (Diğer Merkez)</option>' +
                '</select>' +
              '</label>' +
            '</div>' +
            '<div class="fen-action-row" style="margin-top:10px;"><button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-w13-send">⚡ Sinyali Gönder &amp; Kontrol Et</button></div>' +
            (msg ? '<div class="fen-quiz-explain' + (solved[c.id] ? '' : ' is-warm-fix') + '">' + esc(msg) + '</div>' : '') +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-w13-i]').forEach(function (b) {
        b.addEventListener('click', function () {
          idx = Number(b.getAttribute('data-w13-i')) || 0;
          pickCenter = ''; pickRef = ''; msg = '';
          render();
        });
      });
      document.getElementById('w13-center').addEventListener('change', function (e) { pickCenter = e.target.value; });
      document.getElementById('w13-ref').addEventListener('change', function (e) { pickRef = e.target.value; });
      document.getElementById('btn-w13-send').addEventListener('click', function () {
        if (pickCenter === c.center && pickRef === c.ref) {
          solved[c.id] = true;
          msg = '⚡ Doğru! Sinir sinyali tam isabetle ilgili merkeze ulaştı!';
          if (Object.keys(solved).length === CASES.length && !awarded) {
            awarded = true;
            onLabComplete({ labId: 'w13_reflex_sim', xp: 35, label: 'Sinir Merkezi & Refleks Simülatörü' });
          }
        } else {
          msg = '🌱 Sinyal yanlış merkeze gitti! İpucu: Denge→Beyincik, Solunum/Hapşırma→Omurilik Soğanı, Refleks→Omurilik, Hafıza/Düşünme→Beyin.';
        }
        render();
      });
    }
    render();
  }

  // ==========================================================================
  // HAFTA 14 — KONU GÖRSELİ: Tıklanabilir İç Salgı Bezleri Haritası & Ergenlik
  // ==========================================================================
  function mountWeek14Visual(container) {
    if (!container) return;
    const GLANDS = {
      hipofiz: { name: 'Hipofiz Bezi', hormone: 'Büyüme Hormonu', y: 46, desc: 'Beynin alt kısmındadır. Büyüme hormonunu salgılar ve diğer tüm iç salgı bezlerinin çalışmasını yöneten “orkestra şefi”dir!' },
      tiroit: { name: 'Tiroit Bezi', hormone: 'Tiroksin', y: 86, desc: 'Gırtlağın altında, soluk borusunun önündedir. Tiroksin hormonuyla hücrelerin büyüme, gelişme ve enerji tüketim (metabolizma) hızını düzenler.' },
      bobrekustu: { name: 'Böbrek Üstü Bezleri', hormone: 'Adrenalin', y: 132, desc: 'Böbreklerin üstündedir. Korku, heyecan ve öfke anında Adrenalin salgılayarak kalp atışını, solunumu ve kan basıncını hızlandırır.' },
      pankreas: { name: 'Pankreas (Karma Bez)', hormone: 'İnsülin & Glukagon', y: 158, desc: 'Kan şekeri yükseldiğinde İnsülin (düşürür), düştüğünde Glukagon (yükseltir) salgılayarak kan şekerini dengede tutar.' },
      eseysel: { name: 'Eşeysel Bezler (Yumurtalık / Testis)', hormone: 'Östrojen / Testosteron', y: 196, desc: 'Ergenlikte dişi ve erkeğe özgü bedensel özelliklerin gelişmesini ve üreme hücrelerinin oluşmasını sağlar.' }
    };
    let sel = 'hipofiz';

    function render() {
      const g = GLANDS[sel];
      const svg =
        '<svg viewBox="0 0 680 235" class="u1-space-svg" role="img" aria-label="İç salgı bezleri vücut haritası">' +
          '<rect x="0" y="0" width="680" height="235" rx="14" fill="#F4EEDB" stroke="#CBBBA0"/>' +
          // Basit insan silüeti (sol)
          '<circle cx="155" cy="48" r="24" fill="#EAE0C4" stroke="#8C826D" stroke-width="2"/>' +
          '<rect x="122" y="76" width="66" height="135" rx="22" fill="#EAE0C4" stroke="#8C826D" stroke-width="2"/>' +
          Object.keys(GLANDS).map(function (k) {
            const item = GLANDS[k];
            const isSel = k === sel;
            return (
              '<g class="u1-space-body" data-gl-id="' + k + '">' +
                '<circle cx="155" cy="' + item.y + '" r="' + (isSel ? 11 : 8) + '" fill="' + (isSel ? '#C45D3E' : '#6F854C') + '" stroke="#FCF9EE" stroke-width="2"/>' +
                '<line x1="167" y1="' + item.y + '" x2="265" y2="' + item.y + '" stroke="' + (isSel ? '#C45D3E' : '#8C826D') + '" stroke-dasharray="4 3"/>' +
                '<text x="275" y="' + (item.y + 4) + '" fill="' + (isSel ? '#C45D3E' : '#3A3428') + '" font-weight="800" font-size="13">' + esc(item.name) + ' — ' + esc(item.hormone) + '</text>' +
              '</g>'
            );
          }).join('') +
        '</svg>';

      container.innerHTML =
        '<div class="d1-w2-visual">' +
          '<div class="d1-subbox">' +
            '<h4 class="fen-stage-title" style="margin-bottom:8px;">🧬 Tıklanabilir İç Salgı Bezleri Haritası</h4>' +
            svg +
            '<div class="d1-meteor-caption">🧪 <strong>' + esc(g.name) + ' (' + esc(g.hormone) + '):</strong> ' + esc(g.desc) + '</div>' +
          '</div>' +
          '<div class="d1-subbox">' +
            '<h4 class="fen-stage-title" style="margin-bottom:6px;">🌱 Ergenlikte Bedensel ve Ruhsal Değişimler</h4>' +
            '<div class="u34-compare-table">' +
              '<div class="u34-ct-row u34-ct-head"><span>Ortak Değişimler (Kız &amp; Erkek)</span><span>Kızlara Özgü</span><span>Erkeklere Özgü</span></div>' +
              '<div class="u34-ct-row"><span>Boy–kilo artışı, sivilce, terleme, duygusal dalgalanma, bağımsızlık isteği</span><span>Östrojen salgısı, yumurta üretimi, âdet döngüsü başlangıcı</span><span>Testosteron salgısı, sesin kalınlaşması, omuzların genişlemesi, sakal/bıyık</span></div>' +
            '</div>' +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-gl-id]').forEach(function (el) {
        el.addEventListener('click', function () { sel = el.getAttribute('data-gl-id'); render(); });
      });
    }
    render();
  }

  // ==========================================================================
  // HAFTA 14 — DENEY: Hormon Dengesi & Sağlık Alışkanlığı Simülatörü
  // ==========================================================================
  function mountWeek14Lab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    const EVENTS = [
      { id: 'e1', title: '🍽️ Yemek Yendi (Kan Şekeri 180’e Yükseldi!)', need: 'insulin', normal: 'Kan şekeri 95’e (normal) indi! İnsülin fazla glikozu hücrelere aldı.', pulse: 76, sugar: 180 },
      { id: 'e2', title: '⏳ Uzun Süre Aç Kalındı (Kan Şekeri 60’a Düştü!)', need: 'glukagon', normal: 'Kan şekeri 92’ye (normal) yükseldi! Glukagon depodaki şekeri kana verdi.', pulse: 74, sugar: 60 },
      { id: 'e3', title: '⚡ Ani Korku / Heyecan (Acil Durum!)', need: 'adrenalin', normal: 'Adrenalin salgılandı! Kalp ritmi 125/dk’ya, solunum hızlandı; vücut hazırlandı!', pulse: 125, sugar: 110 },
      { id: 'e4', title: '📏 Büyüme ve Gelişme Çağı', need: 'buyume', normal: 'Hipofiz bezi Büyüme Hormonu salgılayarak kemik ve kas gelişimini destekledi!', pulse: 80, sugar: 95 }
    ];
    let eIdx = 0;
    const solved = {};
    const goodHabits = { beslenme: false, uyku: false, spor: false, kask: false, kitap: false };
    let msg = '';
    let awarded = false;

    function checkAll() {
      const eCount = Object.keys(solved).length;
      const hCount = Object.keys(goodHabits).filter(function (k) { return goodHabits[k]; }).length;
      if (eCount === EVENTS.length && hCount >= 3 && !awarded) {
        awarded = true;
        onLabComplete({ labId: 'w14_hormone_sim', xp: 35, label: 'Hormon Dengesi & Sağlık Simülatörü' });
      }
    }

    function render() {
      const ev = EVENTS[eIdx];
      const isOk = Boolean(solved[ev.id]);
      const sugarVal = isOk ? 95 : ev.sugar;
      const pulseVal = isOk ? ev.pulse : 78;

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission">' +
            '<div class="u1-mission-top">' +
              '<strong>🧪 4 Hormon Senaryosunu Dengele (' + Object.keys(solved).length + '/4) + Sağlıklı Alışkanlık Seç</strong>' +
              '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Tamamlandı (+35 XP)' : 'Denge Kur') + '</span>' +
            '</div>' +
            '<div class="u1-anim-stage-btns">' +
              EVENTS.map(function (it, i) {
                return '<button type="button" class="u1-stage-jump' + (i === eIdx ? ' is-active' : '') + '" data-w14-e="' + i + '">Durum ' + (i + 1) + (solved[it.id] ? ' ✓' : '') + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="d1-subbox">' +
            '<div style="font-size:1rem;font-weight:800;margin-bottom:8px;">' + esc(ev.title) + '</div>' +
            '<div class="d1-tug-stats" style="margin-bottom:10px;">' +
              '<div class="d1-stat-pill">🩸 Kan Şekeri: <strong>' + sugarVal + ' mg/dL</strong></div>' +
              '<div class="d1-stat-pill d1-stat-pill--net">❤️ Kalp Ritmi: <strong>' + pulseVal + ' atım/dk</strong></div>' +
            '</div>' +
            '<div class="u1-moon-btnrow">' +
              '<button type="button" class="bookmark-pill" data-w14-h="insulin">💉 İnsülin (Pankreas)</button>' +
              '<button type="button" class="bookmark-pill" data-w14-h="glukagon">🔋 Glukagon (Pankreas)</button>' +
              '<button type="button" class="bookmark-pill" data-w14-h="adrenalin">⚡ Adrenalin (Böbrek Üstü)</button>' +
              '<button type="button" class="bookmark-pill" data-w14-h="buyume">📏 Büyüme Hormonu (Hipofiz)</button>' +
            '</div>' +
            (msg ? '<div class="fen-quiz-explain' + (isOk ? '' : ' is-warm-fix') + '">' + esc(msg) + '</div>' : '') +
          '</div>' +
          '<div class="d1-subbox">' +
            '<h4 class="fen-stage-title" style="margin-bottom:6px;">💚 Sistem Sağlığı İçin İyi Alışkanlıklarını İşaretle (En az 3 seç)</h4>' +
            '<div class="u1-moon-btnrow">' +
              '<button type="button" class="bookmark-pill' + (goodHabits.beslenme ? ' bookmark-pill--accent' : '') + '" data-hab="beslenme">🥗 Dengeli Beslenme</button>' +
              '<button type="button" class="bookmark-pill' + (goodHabits.uyku ? ' bookmark-pill--accent' : '') + '" data-hab="uyku">😴 Düzenli Uyku</button>' +
              '<button type="button" class="bookmark-pill' + (goodHabits.spor ? ' bookmark-pill--accent' : '') + '" data-hab="spor">🏃 Düzenli Spor</button>' +
              '<button type="button" class="bookmark-pill' + (goodHabits.kask ? ' bookmark-pill--accent' : '') + '" data-hab="kask">🪖 Bisiklette Kask Takma</button>' +
              '<button type="button" class="bookmark-pill' + (goodHabits.kitap ? ' bookmark-pill--accent' : '') + '" data-hab="kitap">♟️ Satranç &amp; Kitap Okuma</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-w14-e]').forEach(function (b) {
        b.addEventListener('click', function () { eIdx = Number(b.getAttribute('data-w14-e')) || 0; msg = ''; render(); });
      });
      container.querySelectorAll('[data-w14-h]').forEach(function (b) {
        b.addEventListener('click', function () {
          const h = b.getAttribute('data-w14-h');
          if (h === ev.need) {
            solved[ev.id] = true;
            msg = '🌟 ' + ev.normal;
            checkAll();
          } else {
            msg = '🌱 Farklı bir hormon dene! İpucu: Şekeri düşüren İnsülin, yükselten Glukagon, heyecan/korku Adrenalin, büyüme Hipofiz.';
          }
          render();
        });
      });
      container.querySelectorAll('[data-hab]').forEach(function (b) {
        b.addEventListener('click', function () {
          const k = b.getAttribute('data-hab');
          goodHabits[k] = !goodHabits[k];
          checkAll();
          render();
        });
      });
    }
    render();
  }

  // ==========================================================================
  // HAFTA 15 — KONU GÖRSELİ: Düzgün vs. Dağınık Yansıma Canlı Işın Animasyonu
  // ==========================================================================
  function mountWeek15Visual(container) {
    if (!container) return;
    let surface = 'smooth'; // 'smooth' | 'rough'
    let elapsed = 0;

    container.innerHTML =
      '<div class="d1-subbox">' +
        '<div class="fen-stage-head">' +
          '<h4 class="fen-stage-title">✨ Düzgün vs. Dağınık Yansıma Canlı Işın Animasyonu</h4>' +
          '<div class="u1-anim-stage-btns">' +
            '<button type="button" class="u1-stage-jump is-active" data-w15-s="smooth">🪞 Düzgün (Ayna / Durgun Su)</button>' +
            '<button type="button" class="u1-stage-jump" data-w15-s="rough">📄 Dağınık (Buruşuk Folyo / Dalgalı Su)</button>' +
          '</div>' +
        '</div>' +
        '<canvas id="u34-w15-canvas" class="d1-canvas" width="740" height="220" aria-label="Düzgün ve dağınık yansıma animasyonu"></canvas>' +
        '<div class="d1-meteor-caption" id="u34-w15-cap"></div>' +
      '</div>';

    const canvas = container.querySelector('#u34-w15-canvas');
    const ctx = canvas.getContext('2d');
    const capEl = container.querySelector('#u34-w15-cap');

    container.querySelectorAll('[data-w15-s]').forEach(function (b) {
      b.addEventListener('click', function () {
        surface = b.getAttribute('data-w15-s');
        container.querySelectorAll('[data-w15-s]').forEach(function (x) {
          x.classList.toggle('is-active', x.getAttribute('data-w15-s') === surface);
        });
      });
    });

    function draw(sec) {
      const w = canvas.width;
      const h = canvas.height;
      const p = (sec % 2.4) / 2.4;
      ctx.fillStyle = '#121D29';
      ctx.fillRect(0, 0, w, h);

      const ySurf = 175;
      // Yüzey çizimi
      ctx.strokeStyle = surface === 'smooth' ? '#8ED6F5' : '#D2C2A5';
      ctx.lineWidth = 4;
      ctx.beginPath();
      if (surface === 'smooth') {
        ctx.moveTo(40, ySurf); ctx.lineTo(w - 40, ySurf);
      } else {
        ctx.moveTo(40, ySurf);
        for (let x = 40; x <= w - 40; x += 28) {
          ctx.lineTo(x + 14, ySurf + ((x % 56 === 0) ? -10 : 8));
          ctx.lineTo(x + 28, ySurf);
        }
      }
      ctx.stroke();

      // 4 paralel gelen ışın + yansıyan ışınlar
      const hits = [190, 290, 390, 490];
      const roughOut = [[-85, -125], [25, -135], [140, -105], [70, -135]];
      hits.forEach(function (hx, i) {
        const sx = hx - 125;
        const sy = 42;
        const ox = surface === 'smooth' ? hx + 125 : hx + roughOut[i][0];
        const oy = surface === 'smooth' ? 42 : ySurf + roughOut[i][1];

        // Gelen ışın
        ctx.strokeStyle = '#FFE566'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(hx, ySurf); ctx.stroke();
        // Yansıyan ışın
        ctx.strokeStyle = surface === 'smooth' ? '#8CE09B' : '#F5A58E';
        ctx.beginPath(); ctx.moveTo(hx, ySurf); ctx.lineTo(ox, oy); ctx.stroke();

        // Hareketli foton noktası
        const fx = p < 0.5 ? sx + (hx - sx) * (p * 2) : hx + (ox - hx) * ((p - 0.5) * 2);
        const fy = p < 0.5 ? sy + (ySurf - sy) * (p * 2) : ySurf + (oy - ySurf) * ((p - 0.5) * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(fx, fy, 4.5, 0, Math.PI * 2); ctx.fill();
      });

      ctx.fillStyle = '#F4EEDB'; ctx.font = '700 12px Nunito, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(surface === 'smooth' ? 'PARALEL GELEN IŞINLAR → PARALEL YANSIR (NET GÖRÜNTÜ OLUŞUR ✓)' : 'PARALEL GELEN IŞINLAR → FARKLI YÖNLERE DAĞILIR (NET GÖRÜNTÜ OLUŞMAZ ✕)', w / 2, 24);
      capEl.textContent = surface === 'smooth'
        ? '🪞 Düzgün Yansıma (Ayna, Durgun Su, Cilalı Metal): Paralel gelen ışınlar yine paralel yansır ve net bir görüntü oluşur.'
        : '📄 Dağınık Yansıma (Buruşturulmuş Folyo, Dalgalı Su, Kağıt): Paralel gelen ışınlar farklı yönlere dağılır; net görüntü oluşmaz ama ortamı görmemizi sağlar!';
    }

    let lastTs = performance.now();
    function loop(now) {
      if (!canvas.isConnected) return false;
      elapsed += Math.min(80, now - lastTs) / 1000;
      lastTs = now;
      draw(elapsed);
      return true;
    }
    draw(0);
    startRaf(loop);
  }

  // ==========================================================================
  // HAFTA 15 — DENEY: Açıölçerli Lazer Yansıma Tezgahı (Dinamik Mikro Yüzey Normali)
  // ==========================================================================
  function mountWeek15Lab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    let laserAngle = 30;     // 0°–85° (düşeyden sola lazer geliş yönü; Düz Ayna'da doğrudan gelme açısı)
    let hitPct = 36;         // 0–100% yüzey üzerinde çarpma noktası konumu
    let rough = false;
    const triedAngles = {};
    const triedFacets = {};
    let triedZero = false;
    let awarded = false;

    // 12 farklı eğime sahip bitişik mikro düzlem (faset) geometrisi (Pürüzlü Alüminyum Folyo)
    const SURF_X_START = 98;
    const FACET_SLOPES = [-36, 22, -14, 41, -29, 11, 33, -42, 19, -25, 37, -18];
    const FACET_DX = 42; // 12 * 42 = 504 px → x: 98..602
    const BASE_Y = 228;
    const FACETS = [];
    (function buildFacets() {
      let curX = SURF_X_START;
      let curY = BASE_Y;
      FACET_SLOPES.forEach(function (tiltDeg, idx) {
        const nextX = curX + FACET_DX;
        const rad = (tiltDeg * Math.PI) / 180;
        const nextY = curY + Math.tan(rad) * FACET_DX;
        FACETS.push({
          idx: idx,
          x0: curX,
          y0: curY,
          x1: nextX,
          y1: nextY,
          tiltDeg: tiltDeg,
          tiltRad: rad
        });
        curX = nextX;
        curY = nextY;
      });
    })();
    const SURF_X_END = SURF_X_START + FACET_SLOPES.length * FACET_DX; // 602

    container.innerHTML =
      '<div class="u1-planets-lab">' +
        '<div class="u1-moon-mission">' +
          '<div class="u1-mission-top">' +
            '<strong>🎯 Görev: 0° (Dik Geliş) dâhil en az 3 farklı açı veya mikro yüzey test et!</strong>' +
            '<span class="fen-unit-badge" id="w15-badge">Lazeri Ayarla</span>' +
          '</div>' +
        '</div>' +
        '<canvas id="u34-w15-lab-canvas" class="d1-canvas" width="700" height="300" style="cursor:ew-resize;touch-action:none;" aria-label="Açıölçerli lazer yansıma tezgahı"></canvas>' +
        '<div class="d1-tug-stats" id="w15-stats" style="margin-top:8px;"></div>' +
        '<div class="d1-control-grid" style="margin-top:8px;">' +
          '<label class="u1-slider-label">Lazer Geliş Açısı (Düşeyle): <strong id="w15-ang-val">30°</strong> (0°–85°)' +
            '<input type="range" id="w15-ang" min="0" max="85" value="30">' +
          '</label>' +
          '<label class="u1-slider-label">Çarpma Noktası (Yüzey Üzerinde Gezdir): <strong id="w15-hit-val">%36</strong>' +
            '<input type="range" id="w15-hit" min="2" max="98" step="1" value="36">' +
          '</label>' +
        '</div>' +
        '<div class="u1-moon-btnrow" style="margin-top:8px;">' +
          '<button type="button" class="bookmark-pill" id="w15-zero">0° Dik Gönder</button>' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="w15-surf-d">🪞 Düz Ayna</button>' +
          '<button type="button" class="bookmark-pill" id="w15-surf-p">📄 Pürüzlü Folyo (12 Mikro Yüzey)</button>' +
        '</div>' +
        '<div class="fen-lab-result" id="w15-res" style="margin-top:8px;"></div>' +
      '</div>';

    const canvas = container.querySelector('#u34-w15-lab-canvas');
    const ctx = canvas.getContext('2d');
    const angSlider = container.querySelector('#w15-ang');
    const angValEl = container.querySelector('#w15-ang-val');
    const hitSlider = container.querySelector('#w15-hit');
    const hitValEl = container.querySelector('#w15-hit-val');
    const statsEl = container.querySelector('#w15-stats');
    const badgeEl = container.querySelector('#w15-badge');
    const zeroBtn = container.querySelector('#w15-zero');
    const surfDBtn = container.querySelector('#w15-surf-d');
    const surfPBtn = container.querySelector('#w15-surf-p');
    const resEl = container.querySelector('#w15-res');

    function getHitGeometry() {
      const clampedPct = Math.max(2, Math.min(98, hitPct));
      const hx = SURF_X_START + (clampedPct / 100) * (SURF_X_END - SURF_X_START);
      if (!rough) {
        return {
          hx: hx,
          hy: BASE_Y,
          tiltDeg: 0,
          tiltRad: 0,
          facetIdx: -1,
          facet: { x0: SURF_X_START, y0: BASE_Y, x1: SURF_X_END, y1: BASE_Y, tiltDeg: 0, tiltRad: 0 }
        };
      }
      let active = FACETS[FACETS.length - 1];
      for (let i = 0; i < FACETS.length; i++) {
        if (hx <= FACETS[i].x1 + 0.001) {
          active = FACETS[i];
          break;
        }
      }
      const t = Math.max(0, Math.min(1, (hx - active.x0) / (active.x1 - active.x0)));
      const hy = active.y0 + t * (active.y1 - active.y0);
      return {
        hx: hx,
        hy: hy,
        tiltDeg: active.tiltDeg,
        tiltRad: active.tiltRad,
        facetIdx: active.idx,
        facet: active
      };
    }

    function clipRayToBox(x0, y0, dx, dy, maxLen, w, h) {
      let tMax = maxLen;
      const padX = 16;
      const padTop = 26;
      const padBot = h - 14;
      if (dx < -1e-6) tMax = Math.min(tMax, (padX - x0) / dx);
      if (dx > 1e-6) tMax = Math.min(tMax, (w - padX - x0) / dx);
      if (dy < -1e-6) tMax = Math.min(tMax, (padTop - y0) / dy);
      if (dy > 1e-6) tMax = Math.min(tMax, (padBot - y0) / dy);
      tMax = Math.max(26, tMax);
      return { x: x0 + dx * tMax, y: y0 + dy * tMax, len: tMax };
    }

    function drawArrowHead(x0, y0, x1, y1, color) {
      const ang = Math.atan2(y1 - y0, x1 - x0);
      const sz = 10;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 - sz * Math.cos(ang - 0.42), y1 - sz * Math.sin(ang - 0.42));
      ctx.lineTo(x1 - sz * Math.cos(ang + 0.42), y1 - sz * Math.sin(ang + 0.42));
      ctx.closePath();
      ctx.fill();
    }

    function checkDone(facetIdx) {
      triedAngles[Math.round(laserAngle / 15)] = true;
      if (rough && facetIdx >= 0) triedFacets[facetIdx] = true;
      if (laserAngle === 0) triedZero = true;
      if (((triedZero && Object.keys(triedAngles).length >= 3) || Object.keys(triedFacets).length >= 4) && !awarded) {
        awarded = true;
        onLabComplete({ labId: 'w15_laser_law', xp: 35, label: 'Açıölçerli Lazer Yansıma Tezgahı' });
      }
    }

    function update() {
      const hit = getHitGeometry();
      const tiltDeg = hit.tiltDeg;
      const tiltRad = hit.tiltRad;

      // Gelen lazer yönü (düşeyden sola: -laserAngle) ve mikro yüzey normali (tiltDeg)
      const rawInWorldDeg = -laserAngle;
      const rawDelta = rawInWorldDeg - tiltDeg;
      const clamped = Math.abs(rawDelta) > 80;
      const localDeltaDeg = Math.max(-80, Math.min(80, rawDelta));
      const incAngleDeg = Math.abs(Math.round(localDeltaDeg * 10) / 10);
      const refAngleDeg = incAngleDeg; // Gelme Açısı === Yansıma Açısı (yansıma kanunu!)
      const surfAngleDeg = Math.round((90 - incAngleDeg) * 10) / 10;

      // Dünya açıları (düşey yukarıdan saat yönünde derece):
      // Normal = tiltDeg, Gelen ışın (çarpma noktasından kaynağa) = tiltDeg + localDeltaDeg,
      // Yansıyan ışın (çarpma noktasından dışarı) = tiltDeg - localDeltaDeg
      const inWorldRad = ((tiltDeg + localDeltaDeg) * Math.PI) / 180;
      const outWorldRad = ((tiltDeg - localDeltaDeg) * Math.PI) / 180;

      const nx = Math.sin(tiltRad);
      const ny = -Math.cos(tiltRad);
      const inDx = Math.sin(inWorldRad);
      const inDy = -Math.cos(inWorldRad);
      const outDx = Math.sin(outWorldRad);
      const outDy = -Math.cos(outWorldRad);

      // Doğrulama veri öznitelikleri (mikro yüzey ön yarım uzayında kalma garantisi)
      const dotIn = inDx * nx + inDy * ny;
      const dotOut = outDx * nx + outDy * ny;
      canvas.dataset.mode = rough ? 'rough' : 'smooth';
      canvas.dataset.facetIdx = String(hit.facetIdx);
      canvas.dataset.facetTilt = String(tiltDeg);
      canvas.dataset.incAngle = String(incAngleDeg);
      canvas.dataset.refAngle = String(refAngleDeg);
      canvas.dataset.dotIn = dotIn.toFixed(4);
      canvas.dataset.dotOut = dotOut.toFixed(4);

      angValEl.textContent = laserAngle + '°';
      hitValEl.textContent = rough
        ? ('Tırtık #' + (hit.facetIdx + 1) + ' (' + (tiltDeg > 0 ? '+' : '') + tiltDeg + '°)')
        : ('%' + Math.round(hitPct) + ' (Düz)');
      if (Number(angSlider.value) !== laserAngle) angSlider.value = String(laserAngle);
      if (Number(hitSlider.value) !== Math.round(hitPct)) hitSlider.value = String(Math.round(hitPct));

      zeroBtn.classList.toggle('bookmark-pill--accent', laserAngle === 0);
      surfDBtn.classList.toggle('bookmark-pill--accent', !rough);
      surfPBtn.classList.toggle('bookmark-pill--accent', rough);
      badgeEl.className = 'fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '');
      badgeEl.textContent = awarded ? '✓ Tamamlandı (+35 XP)' : 'Lazeri Ayarla';

      const fmtTilt = (tiltDeg > 0 ? '+' : '') + tiltDeg + '°';
      const fmtAng = function (v) { return String(v).replace('.', ',') + '°'; };
      statsEl.innerHTML =
        '<div class="d1-stat-pill">📐 Mikro Yüzey Eğimi: <strong>' + (rough ? fmtTilt : '0° (Düz Ayna)') + '</strong></div>' +
        '<div class="d1-stat-pill d1-stat-pill--net">📏 Gelme = Yansıma Açısı: <strong>' + fmtAng(incAngleDeg) + ' = ' + fmtAng(refAngleDeg) + '</strong></div>' +
        '<div class="d1-stat-pill">🧭 Normal (N): <strong>Yüzeye 90° Dik</strong></div>';

      resEl.innerHTML =
        '<strong>Gelme Açısı = ' + fmtAng(incAngleDeg) + '</strong> • <strong>Yansıma Açısı = ' + fmtAng(refAngleDeg) + '</strong> • Çarptığı Yüzeyle Açı = <strong>' + fmtAng(surfAngleDeg) + '</strong>' +
        (incAngleDeg === 0 ? '<br>✨ <strong>Özel Durum (0°):</strong> Yüzeye 90° dik gelen ışın kendi üzerinden geri yansır!' : '') +
        (clamped ? '<br>ℹ️ <em>Bu çok dik fasetin arkasından ışın geçemeyeceği için geliş açısı fasetin ön yüzüne (maks. 80°) sınırlandı.</em>' : '') +
        (rough
          ? '<br>🔍 <strong>Pürüzlü Yüzey İlkesi:</strong> Normal her zaman ışının çarptığı minik yüzeye 90° diktir; pürüzlü yüzeyde her noktanın eğimi farklı olduğu için normaller farklı yönlere bakar, ama her noktada gelme açısı = yansıma açısı kuralı geçerlidir.'
          : '<br>🪞 <strong>Düz Ayna:</strong> Yüzeyin her noktasında eğim 0° olduğu için tüm normaller birbirine paralel ve düşeydir. Pürüzlü Folyo’ya geçip çarpma noktasını gezdirerek farkı gör!');

      // ==================== CANVAS ÇİZİMİ ====================
      const w = canvas.width;
      const h = canvas.height;
      const hx = hit.hx;
      const hy = hit.hy;

      ctx.fillStyle = '#101B28';
      ctx.fillRect(0, 0, w, h);

      // Arka plan rehber yatay çizgisi (masa düzlemi referansı)
      ctx.strokeStyle = 'rgba(244,238,219,0.09)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(40, BASE_Y); ctx.lineTo(w - 40, BASE_Y); ctx.stroke();
      ctx.setLineDash([]);

      // Yüzey altı dolgu (folyo / ayna gövdesi)
      ctx.beginPath();
      if (!rough) {
        ctx.moveTo(SURF_X_START, BASE_Y);
        ctx.lineTo(SURF_X_END, BASE_Y);
        ctx.lineTo(SURF_X_END, h - 10);
        ctx.lineTo(SURF_X_START, h - 10);
      } else {
        ctx.moveTo(FACETS[0].x0, FACETS[0].y0);
        FACETS.forEach(function (f) { ctx.lineTo(f.x1, f.y1); });
        ctx.lineTo(SURF_X_END, h - 10);
        ctx.lineTo(SURF_X_START, h - 10);
      }
      ctx.closePath();
      ctx.fillStyle = rough ? 'rgba(210, 194, 165, 0.14)' : 'rgba(142, 214, 245, 0.14)';
      ctx.fill();

      // Yüzey ana çizgisi
      ctx.lineWidth = 4.5;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = rough ? '#C8B99D' : '#8ED6F5';
      ctx.beginPath();
      if (!rough) {
        ctx.moveTo(SURF_X_START, BASE_Y);
        ctx.lineTo(SURF_X_END, BASE_Y);
      } else {
        ctx.moveTo(FACETS[0].x0, FACETS[0].y0);
        FACETS.forEach(function (f) { ctx.lineTo(f.x1, f.y1); });
      }
      ctx.stroke();

      // Pürüzlü folyoda köşe noktaları ve aktif mikro yüzey vurgusu
      if (rough) {
        // Tüm mikro yüzey kırık köşeleri
        ctx.fillStyle = 'rgba(244,238,219,0.45)';
        FACETS.forEach(function (f) {
          ctx.beginPath(); ctx.arc(f.x0, f.y0, 2.3, 0, Math.PI * 2); ctx.fill();
        });
        const af = hit.facet;
        // Aktif faset boyunca ince teğet kılavuz çizgisi
        const tx = Math.cos(tiltRad);
        const ty = Math.sin(tiltRad);
        ctx.strokeStyle = 'rgba(255, 229, 102, 0.42)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(hx - tx * 78, hy - ty * 78);
        ctx.lineTo(hx + tx * 78, hy + ty * 78);
        ctx.stroke();
        ctx.setLineDash([]);

        // Aktif fasetin kendisini parlak vurgula
        ctx.strokeStyle = '#FFE566';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(af.x0, af.y0);
        ctx.lineTo(af.x1, af.y1);
        ctx.stroke();
      }

      // Aktif yüzeye oturmuş döndürülmüş mikro açıölçer + 90° dik açı işareti + açı yayları
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(tiltRad);

      const protR = rough ? 88 : 138;
      ctx.strokeStyle = 'rgba(244,238,219,0.28)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, protR, Math.PI, 0);
      ctx.stroke();
      for (let d = 0; d <= 180; d += 15) {
        const rd = (d * Math.PI) / 180;
        const tickLen = (d % 45 === 0) ? 9 : 5;
        ctx.beginPath();
        ctx.moveTo(-Math.cos(rd) * (protR - tickLen), -Math.sin(rd) * (protR - tickLen));
        ctx.lineTo(-Math.cos(rd) * protR, -Math.sin(rd) * protR);
        ctx.stroke();
      }

      // 90° diklik karesi (mikro yüzey ile Normal N arasında!)
      const sq = 13;
      ctx.strokeStyle = '#DFC97B';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(sq, 0);
      ctx.lineTo(sq, -sq);
      ctx.lineTo(0, -sq);
      ctx.stroke();
      ctx.fillStyle = '#DFC97B';
      ctx.beginPath();
      ctx.arc(sq * 0.5, -sq * 0.5, 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Gelme ve Yansıma açı yayları (yerel normal = -PI/2 eksenine göre tam simetrik)
      if (incAngleDeg > 0.5) {
        const incRad = (incAngleDeg * Math.PI) / 180;
        const sgn = localDeltaDeg >= 0 ? 1 : -1;
        const baseA = -Math.PI / 2;
        const inA = baseA + sgn * incRad;
        const outA = baseA - sgn * incRad;

        ctx.strokeStyle = '#FF5E57';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, 40, Math.min(baseA, inA), Math.max(baseA, inA));
        ctx.stroke();

        ctx.strokeStyle = '#7CE08A';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, 50, Math.min(baseA, outA), Math.max(baseA, outA));
        ctx.stroke();
      }
      ctx.restore();

      // Mikro Yüzey Normali (N) — aktif yüzeye tam 90° dik
      const normEnd = clipRayToBox(hx, hy, nx, ny, 165, w, h);
      ctx.strokeStyle = '#DFC97B';
      ctx.setLineDash([6, 5]);
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(normEnd.x, normEnd.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Gelen Işın (kırmızı lazer → çarpma noktasına doğru)
      const inEnd = clipRayToBox(hx, hy, inDx, inDy, 185, w, h);
      ctx.strokeStyle = '#FF5E57';
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.moveTo(inEnd.x, inEnd.y);
      ctx.lineTo(hx, hy);
      ctx.stroke();
      // Gelen ışın ortasında yön oku
      drawArrowHead(inEnd.x, inEnd.y, (inEnd.x + hx) * 0.5, (inEnd.y + hy) * 0.5, '#FF5E57');

      // Yansıyan Işın (yeşil → çarpma noktasından dışarı doğru)
      const outEnd = clipRayToBox(hx, hy, outDx, outDy, 185, w, h);
      ctx.strokeStyle = '#7CE08A';
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(outEnd.x, outEnd.y);
      ctx.stroke();
      drawArrowHead(hx, hy, (hx + outEnd.x) * 0.55, (hy + outEnd.y) * 0.55, '#7CE08A');

      // Çarpma noktası parıltısı
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(hx, hy, 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FFE566'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(hx, hy, 8.5, 0, Math.PI * 2); ctx.stroke();

      // Etiketler (taşma ve üst üste binme korumalı)
      ctx.font = '800 11.5px Nunito, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#DFC97B';
      ctx.fillText(
        rough ? ('Mikro Normal (N) • 90° [Eğim ' + fmtTilt + ']') : 'Normal (N) — 90°',
        Math.max(135, Math.min(w - 135, normEnd.x)),
        Math.max(18, normEnd.y - 6)
      );

      if (incAngleDeg < 10) {
        ctx.fillStyle = '#FF9C97';
        ctx.fillText('Gelen (' + fmtAng(incAngleDeg) + ')', Math.max(80, Math.min(w - 80, inEnd.x - 74)), Math.max(38, inEnd.y + 12));
        ctx.fillStyle = '#A8F0B2';
        ctx.fillText('Yansıyan (' + fmtAng(refAngleDeg) + ')', Math.max(80, Math.min(w - 80, outEnd.x + 78)), Math.max(38, outEnd.y + 12));
      } else {
        ctx.fillStyle = '#FF9C97';
        ctx.fillText('Gelen (' + fmtAng(incAngleDeg) + ')', Math.max(76, Math.min(w - 76, inEnd.x)), Math.max(38, Math.min(h - 22, inEnd.y - 6)));
        ctx.fillStyle = '#A8F0B2';
        ctx.fillText('Yansıyan (' + fmtAng(refAngleDeg) + ')', Math.max(82, Math.min(w - 82, outEnd.x)), Math.max(38, Math.min(h - 22, outEnd.y - 6)));
      }

      ctx.fillStyle = 'rgba(244,238,219,0.68)';
      ctx.font = '700 10.5px Nunito, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('💡 İpucu: Canvas üzerinde tıklayıp sürükleyerek de çarpma noktasını gezdirebilirsin!', 14, h - 8);
    }

    angSlider.addEventListener('input', function () {
      laserAngle = Number(angSlider.value) || 0;
      checkDone(getHitGeometry().facetIdx);
      update();
    });
    hitSlider.addEventListener('input', function () {
      hitPct = Number(hitSlider.value) || 50;
      checkDone(getHitGeometry().facetIdx);
      update();
    });

    // Doğrudan canvas üzerinde tıklama / sürükleme ile çarpma noktasını gezdirme
    let draggingHit = false;
    function setHitFromClientX(clientX) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      const canvasX = ((clientX - rect.left) / rect.width) * canvas.width;
      const pct = ((canvasX - SURF_X_START) / (SURF_X_END - SURF_X_START)) * 100;
      hitPct = Math.max(2, Math.min(98, Math.round(pct)));
      checkDone(getHitGeometry().facetIdx);
      update();
    }
    canvas.addEventListener('pointerdown', function (e) {
      draggingHit = true;
      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* yoksay */ }
      }
      setHitFromClientX(e.clientX);
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!draggingHit) return;
      setHitFromClientX(e.clientX);
    });
    canvas.addEventListener('pointerup', function () { draggingHit = false; });
    canvas.addEventListener('pointercancel', function () { draggingHit = false; });

    zeroBtn.addEventListener('click', function () {
      laserAngle = 0;
      checkDone(getHitGeometry().facetIdx);
      update();
    });
    surfDBtn.addEventListener('click', function () {
      rough = false;
      update();
    });
    surfPBtn.addEventListener('click', function () {
      rough = true;
      checkDone(getHitGeometry().facetIdx);
      update();
    });
    update();
  }

  // ==========================================================================
  // HAFTA 16 — KONU GÖRSELİ: 3 Ayna Işın & AMBULANS Simetrisi Karşılaştırması
  // ==========================================================================
  function mountWeek16Visual(container) {
    if (!container) return;
    let mType = 'duz';
    const INFO = {
      duz: {
        title: '🪞 Düz Ayna (Simetrik & Eşit Boy)',
        desc: 'Görüntü daima DÜZ, cisimle EŞİT boyda, aynaya eşit uzaklıkta ve SİMETRİKTİR. Bu yüzden ambulansların önüne “SNALUBMA” şeklinde ters yazılır; öndeki sürücü dikiz aynasından “AMBULANS” diye düz okur!'
      },
      cukur: {
        title: '🥄 Çukur Ayna (Işığı Odakta Toplar — Kaşığın İç Yüzeyi)',
        desc: 'Paralel gelen ışınları odak noktasında toplar! Yakındaki cisimleri DÜZ ve BÜYÜK gösterir (dişçi aynası, makyaj aynası, el feneri, araba farı, güneş fırını). Uzaktaki cisimleri ise TERS gösterebilir.'
      },
      tumsek: {
        title: '🔍 Tümsek Ayna (Işığı Dağıtır — Kaşığın Dış Yüzeyi)',
        desc: 'Paralel gelen ışınları dağıtır! Görüntü her zaman DÜZ ve cisimden KÜÇÜKTÜR; bu sayede çok GENİŞ bir görüş alanı sağlar (araba yan aynaları, kavşak/viraj aynaları, mağaza güvenlik aynaları).'
      }
    };

    function render() {
      const inf = INFO[mType];
      let svgBody = '';
      if (mType === 'duz') {
        svgBody =
          '<line x1="350" y1="25" x2="350" y2="195" stroke="#8ED6F5" stroke-width="6"/>' +
          '<rect x="115" y="75" width="185" height="62" rx="10" fill="#FCF9EE" stroke="#C45D3E" stroke-width="2.5"/>' +
          '<text x="207" y="113" text-anchor="middle" fill="#C45D3E" font-weight="800" font-size="22" transform="translate(414,0) scale(-1,1)">AMBULANS</text>' +
          '<text x="207" y="158" text-anchor="middle" class="u1-svg-label">Gerçek Yazı (Ters Basılı)</text>' +
          '<rect x="400" y="75" width="185" height="62" rx="10" fill="rgba(252,249,238,0.88)" stroke="#8CE09B" stroke-width="2.5" stroke-dasharray="5 3"/>' +
          '<text x="492" y="113" text-anchor="middle" fill="#C45D3E" font-weight="800" font-size="22">AMBULANS</text>' +
          '<text x="492" y="158" text-anchor="middle" class="u1-svg-label">Düz Aynadaki Görüntü (Düz Okunur!)</text>';
      } else if (mType === 'cukur') {
        svgBody =
          '<path d="M510,28 Q565,110 510,192" fill="none" stroke="#8ED6F5" stroke-width="6"/>' +
          '<line x1="80" y1="60" x2="530" y2="60" stroke="#FFE566" stroke-width="3"/>' +
          '<line x1="80" y1="110" x2="538" y2="110" stroke="#FFE566" stroke-width="3"/>' +
          '<line x1="80" y1="160" x2="530" y2="160" stroke="#FFE566" stroke-width="3"/>' +
          '<line x1="530" y1="60" x2="340" y2="110" stroke="#8CE09B" stroke-width="3"/>' +
          '<line x1="530" y1="160" x2="340" y2="110" stroke="#8CE09B" stroke-width="3"/>' +
          '<circle cx="340" cy="110" r="8" fill="#FF7675"/><text x="340" y="138" text-anchor="middle" class="u1-svg-zone">ODAK NOKTASI (F)</text>' +
          '<text x="200" y="34" text-anchor="middle" class="u1-svg-label">Paralel Işınlar Odakta Toplanır!</text>';
      } else {
        svgBody =
          '<path d="M535,28 Q480,110 535,192" fill="none" stroke="#8ED6F5" stroke-width="6"/>' +
          '<line x1="80" y1="60" x2="514" y2="60" stroke="#FFE566" stroke-width="3"/>' +
          '<line x1="80" y1="110" x2="508" y2="110" stroke="#FFE566" stroke-width="3"/>' +
          '<line x1="80" y1="160" x2="514" y2="160" stroke="#FFE566" stroke-width="3"/>' +
          '<line x1="514" y1="60" x2="320" y2="20" stroke="#F5A58E" stroke-width="3"/>' +
          '<line x1="514" y1="160" x2="320" y2="200" stroke="#F5A58E" stroke-width="3"/>' +
          '<text x="235" y="34" text-anchor="middle" class="u1-svg-label">Paralel Işınlar Dağılır → Geniş Görüş Alanı!</text>';
      }

      container.innerHTML =
        '<div class="d1-subbox">' +
          '<div class="fen-stage-head">' +
            '<h4 class="fen-stage-title">🪞 3 Ayna Işın &amp; Özellik Karşılaştırması</h4>' +
            '<div class="u1-anim-stage-btns">' +
              '<button type="button" class="u1-stage-jump' + (mType === 'duz' ? ' is-active' : '') + '" data-w16-m="duz">Düz Ayna (AMBULANS)</button>' +
              '<button type="button" class="u1-stage-jump' + (mType === 'cukur' ? ' is-active' : '') + '" data-w16-m="cukur">Çukur Ayna (Odak)</button>' +
              '<button type="button" class="u1-stage-jump' + (mType === 'tumsek' ? ' is-active' : '') + '" data-w16-m="tumsek">Tümsek Ayna (Geniş)</button>' +
            '</div>' +
          '</div>' +
          '<svg viewBox="0 0 700 215" class="u1-space-svg"><rect x="0" y="0" width="700" height="215" rx="14" fill="#121D29"/>' + svgBody + '</svg>' +
          '<div class="d1-meteor-caption"><strong>' + esc(inf.title) + ':</strong> ' + esc(inf.desc) + '</div>' +
        '</div>';

      container.querySelectorAll('[data-w16-m]').forEach(function (b) {
        b.addEventListener('click', function () { mType = b.getAttribute('data-w16-m'); render(); });
      });
    }
    render();
  }

  // ==========================================================================
  // HAFTA 16 — DENEY: İnteraktif Ayna & Metal Kaşık Görüntü Laboratuvarı
  // Tek ortak piksel koordinat sistemi + gerçek ince ayna optik denklemi:
  //   di = (do * f) / (do - f),  hi = -ho * (di / do)
  // ==========================================================================
  function mountWeek16Lab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    let mirror = 'cukur'; // Başlangıçta çukur aynada M=2F hassasiyeti hemen gözlemlenebilir
    let dist = 70;        // 10..115 cm (varsayılan tam M = 2F = 70 cm)

    // Tek ortak piksel koordinat sabitleri
    const SVG_W = 720;
    const SVG_H = 264;
    const xV = 390;           // Ayna tepe noktası (tek kesin referans!)
    const axisY = 132;        // Asal eksen Y koordinatı
    const PX_PER_CM = 2.4;    // 1 cm = 2.4 px
    const F_CM = 35;          // Odak uzaklığı (cm): Çukur için +35 cm, Tümsek için -35 cm
    const fPx = F_CM * PX_PER_CM; // Tek odak uzaklığı sabiti: 84 px (F = xV - 84 = 306, M = xV - 168 = 222)
    const OBJ_CM = 10;        // Cisim gerçek boyu: 10 cm
    const ho = 44;            // Cisim piksel boyu (yukarı pozitif)
    const FOCUS_EPS_PX = 3.6; // |do - f| <= 1.5 cm odak eşiği

    const USAGE = [
      { id: 'u1', label: '🚗 Araba yan aynası & kavşak/viraj aynası', ans: 'tumsek' },
      { id: 'u2', label: '🦷 Diş hekimi aynası & makyaj aynası', ans: 'cukur' },
      { id: 'u3', label: '☀️ Güneş fırını & araba farı içi', ans: 'cukur' },
      { id: 'u4', label: '🪞 Evdeki boy aynası & periskop', ans: 'duz' }
    ];
    const picks = {};
    let fb = null;
    let done = false;

    function fmtTr(num, digits) {
      return Number(num).toFixed(digits === undefined ? 1 : digits).replace('.', ',');
    }

    function computeOptics(mType, dObjCm) {
      const doPx = dObjCm * PX_PER_CM;
      const xObj = xV - doPx;

      // 1) DÜZ AYNA: di = -do, hi = +ho
      if (mType === 'duz') {
        const diPx = -doPx;
        const hiPx = ho;
        const xImg = xV - diPx; // xV + doPx
        return {
          atFocus: false,
          virtual: true,
          inverted: false,
          clamped: false,
          doPx: doPx,
          diPx: diPx,
          hiPx: hiPx,
          xObj: xObj,
          xImg: xImg,
          hiDraw: hiPx,
          sizeLabel: 'Eşit Boyda (' + OBJ_CM + ' cm)',
          orientLabel: 'Düz (Sanal)',
          posLabel: 'Ayna Arkasında (' + dObjCm + ' cm)',
          text: '🪞 Düz Ayna: Cisim neredeyse görüntü daima DÜZ, cisimle EŞİT boyda (' + OBJ_CM + ' cm) ve aynaya birebir eşit uzaklıkta (' + dObjCm + ' cm) oluşur.'
        };
      }

      // 2) TÜMSEK AYNA: f = -fPx, di = (do * (-f)) / (do + f), hi = -ho * (di / do) > 0
      if (mType === 'tumsek') {
        const fSigned = -fPx;
        const diPx = (doPx * fSigned) / (doPx - fSigned); // negatif (ayna arkasında)
        const hiPx = -ho * (diPx / doPx);                 // pozitif (düz ve küçük)
        const xImg = xV - diPx;                           // xV + |diPx|
        const diCm = Math.abs(diPx) / PX_PER_CM;
        const imgCm = (OBJ_CM * Math.abs(hiPx)) / ho;
        return {
          atFocus: false,
          virtual: true,
          inverted: false,
          clamped: false,
          doPx: doPx,
          diPx: diPx,
          hiPx: hiPx,
          xObj: xObj,
          xImg: xImg,
          hiDraw: hiPx,
          sizeLabel: 'Küçük (' + fmtTr(imgCm, 1) + ' cm)',
          orientLabel: 'Düz (Sanal)',
          posLabel: 'Ayna Arkasında (' + fmtTr(diCm, 1) + ' cm)',
          text: '🔍 Tümsek Ayna (Kaşığın Dış Yüzeyi): f < 0 olduğu için görüntü HER ZAMAN ayna arkasında, DÜZ ve cisimden KÜÇÜKTÜR; cisim aynaya yaklaştıkça görüntü de aynaya yaklaşır ve hafifçe büyür.'
        };
      }

      // 3) ÇUKUR AYNA: f = +fPx, di = (do * f) / (do - f), hi = -ho * (di / do)
      if (Math.abs(doPx - fPx) < FOCUS_EPS_PX) {
        return {
          atFocus: true,
          virtual: false,
          inverted: false,
          clamped: false,
          doPx: doPx,
          diPx: Infinity,
          hiPx: 0,
          xObj: xObj,
          xImg: NaN,
          hiDraw: 0,
          sizeLabel: 'Sonsuzda',
          orientLabel: 'Işınlar Paralel Yansır',
          posLabel: 'Odak Noktası (F = ' + F_CM + ' cm)',
          text: '✨ Cisim tam odak noktasında — ışınlar paralel yansır, görüntü sonsuzda oluşur.'
        };
      }

      const diPx = (doPx * fPx) / (doPx - fPx);
      const hiPx = -ho * (diPx / doPx); // ters görüntüde eksi, düz görüntüde artı
      const virtual = diPx < 0;
      const inverted = hiPx < 0;
      const xImgTrue = xV - diPx;

      // Yumuşak tuval sınırı (sadece ekran dışına taşan uç bölgelerde; M civarında s === 1, SIFIR bozulma!)
      const dxTrue = -diPx;
      const dyTrue = -hiPx;
      const maxDx = dxTrue < 0 ? (xV - 34) : (SVG_W - 34 - xV);
      const maxDy = 98;
      const scaleX = Math.abs(dxTrue) > 0.001 ? (maxDx / Math.abs(dxTrue)) : 1;
      const scaleY = Math.abs(dyTrue) > 0.001 ? (maxDy / Math.abs(dyTrue)) : 1;
      const clampScale = Math.min(1, scaleX, scaleY);
      const clamped = clampScale < 0.999;

      const xImgDraw = xV + dxTrue * clampScale;
      const hiDraw = hiPx * clampScale;
      const diCm = Math.abs(diPx) / PX_PER_CM;
      const imgCm = (OBJ_CM * Math.abs(hiPx)) / ho;

      let sizeLabel = '';
      let text = '';
      if (virtual) {
        sizeLabel = 'Büyük (' + fmtTr(imgCm, 1) + ' cm)';
        text = '🥄 Çukur Ayna — F ile Ayna Arası (do < F): Görüntü ayna arkasında, DÜZ ve BÜYÜK oluşur (diş hekimi ve makyaj aynası).' +
          (clamped ? ' (Görüntü çok büyük olduğu için tuval sınırına yumuşak ölçeklendi.)' : '');
      } else if (Math.abs(dObjCm - F_CM * 2) < 0.5) {
        sizeLabel = 'Birebir Eşit (' + OBJ_CM + ' cm)';
        text = '🎯 Çukur Ayna — Tam Merkezde (do = 2F = M = ' + (F_CM * 2) + ' cm): di = 2F ve hi = -ho! Cisim ile ters görüntüsü milimetrik olarak aynı düşey çizgide, altlı üstlü ve birebir aynı boyda buluşur!';
      } else if (dObjCm < F_CM * 2) {
        sizeLabel = 'Büyük (' + fmtTr(imgCm, 1) + ' cm)';
        text = '🥄 Çukur Ayna — F ile M Arasında (35–70 cm): Görüntü M’nin dışında, TERS ve cisimden BÜYÜK oluşur!' +
          (clamped ? ' (Odağa çok yaklaşıldığı için görüntü tuval sınırına yumuşak ölçeklendi.)' : '');
      } else {
        sizeLabel = 'Küçük (' + fmtTr(imgCm, 1) + ' cm)';
        text = '🥄 Çukur Ayna — M’nin Dışında (do > 70 cm): Görüntü F ile M arasında, TERS ve cisimden KÜÇÜK oluşur (metal kaşığın içinden uzaktan bakınca baş aşağı görünmen gibi)!';
      }

      return {
        atFocus: false,
        virtual: virtual,
        inverted: inverted,
        clamped: clamped,
        doPx: doPx,
        diPx: diPx,
        hiPx: hiPx,
        xObj: xObj,
        xImg: xImgDraw,
        hiDraw: hiDraw,
        sizeLabel: sizeLabel,
        orientLabel: virtual ? 'Düz (Sanal)' : 'Ters (Gerçek)',
        posLabel: (virtual ? 'Ayna Arkasında (' : 'Ayna Önünde (') + fmtTr(diCm, 1) + ' cm)' + (clamped ? ' • Sınırda' : ''),
        text: text
      };
    }

    function buildArrowFigure(x, hiSigned, color, label, isDashed, roleAttr) {
      const inverted = hiSigned < 0;
      const hPx = Math.max(8, Math.abs(hiSigned));
      const sign = inverted ? 1 : -1;
      const tipY = axisY + sign * hPx;
      const headH = Math.min(11, hPx * 0.45);
      const headBaseY = tipY - sign * headH;
      const bodyTopY = inverted ? axisY : headBaseY;
      const bodyH = Math.max(3, Math.abs(headBaseY - axisY));
      const dashAttr = isDashed ? ' stroke-dasharray="4 3"' : '';
      const lblY = inverted ? Math.min(SVG_H - 22, tipY + 15) : Math.max(30, tipY - 8);
      const xStr = x.toFixed(2);
      return (
        '<g data-opt-role="' + roleAttr + '" data-x="' + xStr + '" data-hi="' + hiSigned.toFixed(2) + '">' +
          '<rect x="' + (x - 4.5).toFixed(2) + '" y="' + bodyTopY.toFixed(2) + '" width="9" height="' + bodyH.toFixed(2) + '" rx="2.5" fill="' + color + '" fill-opacity="' + (isDashed ? '0.68' : '0.92') + '" stroke="' + color + '"' + dashAttr + '/>' +
          '<polygon points="' + xStr + ',' + tipY.toFixed(2) + ' ' + (x - 10).toFixed(2) + ',' + headBaseY.toFixed(2) + ' ' + (x + 10).toFixed(2) + ',' + headBaseY.toFixed(2) + '" fill="' + color + '" fill-opacity="' + (isDashed ? '0.82' : '1') + '"/>' +
          '<text x="' + xStr + '" y="' + lblY.toFixed(2) + '" text-anchor="middle" fill="' + color + '" font-weight="800" font-size="11">' + esc(label) + '</text>' +
        '</g>'
      );
    }

    container.innerHTML =
      '<div class="u1-planets-lab">' +
        '<div class="u1-lab-stage">' +
          '<div class="u1-moon-btnrow" style="margin-bottom:10px;">' +
            '<button type="button" class="bookmark-pill" data-w16-t="duz">🪞 Düz Ayna</button>' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" data-w16-t="cukur">🥄 Çukur Ayna (Kaşık İçi)</button>' +
            '<button type="button" class="bookmark-pill" data-w16-t="tumsek">🔍 Tümsek Ayna (Kaşık Dışı)</button>' +
          '</div>' +
          '<div id="w16-svg-host"></div>' +
          '<div class="d1-tug-stats" id="w16-stats" style="margin-top:8px;"></div>' +
          '<label class="u1-slider-label" style="margin-top:8px;">Cismin Aynaya Uzaklığı (d₀): <strong id="w16-dist-val">70 cm</strong> (10–115 cm)' +
            '<input type="range" id="w16-dist" min="10" max="115" step="1" value="70">' +
          '</label>' +
          '<div class="u1-moon-btnrow" style="margin-top:6px;">' +
            '<button type="button" class="bookmark-pill" data-w16-jump="20">d₀ &lt; F (20 cm)</button>' +
            '<button type="button" class="bookmark-pill" data-w16-jump="35">Tam F (35 cm)</button>' +
            '<button type="button" class="bookmark-pill" data-w16-jump="50">F–M Arası (50 cm)</button>' +
            '<button type="button" class="bookmark-pill" data-w16-jump="70">Tam M = 2F (70 cm)</button>' +
            '<button type="button" class="bookmark-pill" data-w16-jump="100">M Dışı (100 cm)</button>' +
          '</div>' +
          '<div class="fen-lab-result" id="w16-res" style="margin-top:8px;"></div>' +
        '</div>' +
        '<div class="u1-lab-stage u1-lab-stage--two" id="w16-usage-stage"></div>' +
      '</div>';

    const svgHost = container.querySelector('#w16-svg-host');
    const statsEl = container.querySelector('#w16-stats');
    const distSlider = container.querySelector('#w16-dist');
    const distValEl = container.querySelector('#w16-dist-val');
    const resEl = container.querySelector('#w16-res');
    const usageStage = container.querySelector('#w16-usage-stage');

    function updateOpticsView() {
      const opt = computeOptics(mirror, dist);
      const xFConcave = xV - fPx;       // 306
      const xMConcave = xV - 2 * fPx;   // 222
      const xFConvex = xV + fPx;        // 474

      // Ayna gövdesi — Bezier orta noktası t=0.5'te MİLİMETRİK olarak x = xV (390) noktasından geçer!
      let mirrorShape = '';
      let markersHtml = '';
      if (mirror === 'duz') {
        mirrorShape =
          '<line x1="' + xV + '" y1="22" x2="' + xV + '" y2="240" stroke="#2F78B8" stroke-width="6"/>' +
          '<line x1="' + (xV + 5) + '" y1="22" x2="' + (xV + 5) + '" y2="240" stroke="#8C826D" stroke-width="2" stroke-dasharray="4 4"/>';
      } else if (mirror === 'cukur') {
        // 0.5*(xV-14) + 0.5*(xV+14) === xV (tam tepe noktası)
        mirrorShape =
          '<path d="M' + (xV - 14) + ',22 Q' + (xV + 14) + ',' + axisY + ' ' + (xV - 14) + ',240" fill="none" stroke="#2F78B8" stroke-width="6"/>' +
          '<path d="M' + (xV - 9) + ',24 Q' + (xV + 19) + ',' + axisY + ' ' + (xV - 9) + ',238" fill="none" stroke="#8C826D" stroke-width="2" stroke-dasharray="4 4"/>';
        markersHtml =
          '<line x1="' + xFConcave + '" y1="' + axisY + '" x2="' + xFConcave + '" y2="246" stroke="rgba(196,93,62,0.35)" stroke-dasharray="3 3"/>' +
          '<circle cx="' + xFConcave + '" cy="' + axisY + '" r="4.5" fill="#C45D3E"/>' +
          '<text x="' + xFConcave + '" y="258" text-anchor="middle" fill="#C45D3E" font-weight="800" font-size="11">F (35 cm)</text>' +
          '<line x1="' + xMConcave + '" y1="' + axisY + '" x2="' + xMConcave + '" y2="246" stroke="rgba(125,96,34,0.35)" stroke-dasharray="3 3"/>' +
          '<circle cx="' + xMConcave + '" cy="' + axisY + '" r="4.5" fill="#7D6022"/>' +
          '<text x="' + xMConcave + '" y="258" text-anchor="middle" fill="#7D6022" font-weight="800" font-size="11">M = 2F (70 cm)</text>';
      } else {
        // 0.5*(xV+14) + 0.5*(xV-14) === xV (tam tepe noktası)
        mirrorShape =
          '<path d="M' + (xV + 14) + ',22 Q' + (xV - 14) + ',' + axisY + ' ' + (xV + 14) + ',240" fill="none" stroke="#2F78B8" stroke-width="6"/>' +
          '<path d="M' + (xV + 19) + ',24 Q' + (xV - 9) + ',' + axisY + ' ' + (xV + 19) + ',238" fill="none" stroke="#8C826D" stroke-width="2" stroke-dasharray="4 4"/>';
        markersHtml =
          '<line x1="' + xFConvex + '" y1="' + axisY + '" x2="' + xFConvex + '" y2="246" stroke="rgba(196,93,62,0.35)" stroke-dasharray="3 3"/>' +
          '<circle cx="' + xFConvex + '" cy="' + axisY + '" r="4.5" fill="#C45D3E"/>' +
          '<text x="' + xFConvex + '" y="258" text-anchor="middle" fill="#C45D3E" font-weight="800" font-size="11">F (Arka Odak, -35 cm)</text>';
      }

      // 2 Temel Optik Işın:
      // 1) Asal eksene paralel gelen ışın (sarı-amber) → Çukurda F'den yansır, Tümsekte F uzantısından dağılır, Düzde kendi üzerinden döner
      // 2) Tepe noktasına (xV, axisY) gelen ışın (yeşil) → Eşit açıyla simetrik yansır
      const objTopY = axisY - ho;
      let raysHtml = '';
      // Işın 1 (gelen) & Işın 2 (gelen)
      raysHtml += '<line x1="' + opt.xObj.toFixed(2) + '" y1="' + objTopY + '" x2="' + xV + '" y2="' + objTopY + '" stroke="#D98B2B" stroke-width="2"/>';
      raysHtml += '<line x1="' + opt.xObj.toFixed(2) + '" y1="' + objTopY + '" x2="' + xV + '" y2="' + axisY + '" stroke="#4E8A49" stroke-width="1.8" stroke-opacity="0.8"/>';

      if (opt.atFocus) {
        // Odaktayken iki yansıyan ışın tam paralel (eğim = +ho / fPx sola aşağı)
        const dxPar = -240;
        const dyPar = (ho / fPx) * 240;
        raysHtml += '<line x1="' + xV + '" y1="' + objTopY + '" x2="' + (xV + dxPar).toFixed(1) + '" y2="' + (objTopY + dyPar).toFixed(1) + '" stroke="#D98B2B" stroke-width="2" stroke-dasharray="6 3"/>';
        raysHtml += '<line x1="' + xV + '" y1="' + axisY + '" x2="' + (xV + dxPar).toFixed(1) + '" y2="' + (axisY + dyPar).toFixed(1) + '" stroke="#4E8A49" stroke-width="2" stroke-dasharray="6 3"/>';
      } else {
        const imgTipY = axisY - opt.hiDraw;
        if (opt.virtual) {
          // Sanal görüntü: gerçek yansıyan ışınlar ayna önüne gider, kesikli uzantılar görüntü ucunda kesişir!
          if (mirror === 'duz') {
            raysHtml += '<line x1="' + xV + '" y1="' + objTopY + '" x2="' + opt.xImg.toFixed(2) + '" y2="' + imgTipY.toFixed(2) + '" stroke="#D98B2B" stroke-width="1.8" stroke-dasharray="4 4"/>';
          } else if (mirror === 'cukur') {
            // Gerçek yansıyan ışın F'den geçer; uzantısı arkada görüntü ucuna gider
            const tLeft = 210 / fPx;
            raysHtml += '<line x1="' + xV + '" y1="' + objTopY + '" x2="' + (xV - fPx * tLeft).toFixed(1) + '" y2="' + (objTopY + ho * tLeft).toFixed(1) + '" stroke="#D98B2B" stroke-width="1.8"/>';
            raysHtml += '<line x1="' + xV + '" y1="' + objTopY + '" x2="' + opt.xImg.toFixed(2) + '" y2="' + imgTipY.toFixed(2) + '" stroke="#D98B2B" stroke-width="1.8" stroke-dasharray="4 4"/>';
          } else {
            // Tümsek ayna: yansıyan ışın F(arka) doğrultusundan sola yukarı dağılır; uzantı F'ye gider
            const slopeConv = (objTopY - axisY) / (xV - xFConvex); // pozitif (+ho/fPx)
            const leftX = 60;
            const leftY = Math.max(18, objTopY + slopeConv * (leftX - xV));
            raysHtml += '<line x1="' + xV + '" y1="' + objTopY + '" x2="' + leftX + '" y2="' + leftY.toFixed(1) + '" stroke="#D98B2B" stroke-width="1.8"/>';
            raysHtml += '<line x1="' + xV + '" y1="' + objTopY + '" x2="' + xFConvex + '" y2="' + axisY + '" stroke="#D98B2B" stroke-width="1.8" stroke-dasharray="4 4"/>';
          }
          // Tepe ışını gerçek yansıması (sol aşağı simetrik) + arkada kesikli uzantısı görüntü ucuna
          const refLeftDx = Math.min(200, opt.doPx);
          const refLeftDy = (ho / opt.doPx) * refLeftDx;
          raysHtml += '<line x1="' + xV + '" y1="' + axisY + '" x2="' + (xV - refLeftDx).toFixed(1) + '" y2="' + Math.min(242, axisY + refLeftDy).toFixed(1) + '" stroke="#4E8A49" stroke-width="1.6" stroke-opacity="0.7"/>';
          raysHtml += '<line x1="' + xV + '" y1="' + axisY + '" x2="' + opt.xImg.toFixed(2) + '" y2="' + imgTipY.toFixed(2) + '" stroke="#4E8A49" stroke-width="1.8" stroke-dasharray="4 4"/>';
        } else {
          // Gerçek görüntü (Çukur ayna, do > F): her iki yansıyan ışın doğrudan görüntü ucunda kesişir!
          raysHtml += '<line x1="' + xV + '" y1="' + objTopY + '" x2="' + opt.xImg.toFixed(2) + '" y2="' + imgTipY.toFixed(2) + '" stroke="#D98B2B" stroke-width="2"/>';
          raysHtml += '<line x1="' + xV + '" y1="' + axisY + '" x2="' + opt.xImg.toFixed(2) + '" y2="' + imgTipY.toFixed(2) + '" stroke="#4E8A49" stroke-width="2"/>';
        }
      }

      const imgSvg = opt.atFocus
        ? '<rect x="424" y="80" width="270" height="58" rx="10" fill="rgba(255,250,238,0.92)" stroke="#C45D3E" stroke-dasharray="4 3"/>' +
          '<text x="559" y="103" text-anchor="middle" fill="#C45D3E" font-weight="800" font-size="11.5">✨ Cisim tam odak noktasında (F)</text>' +
          '<text x="559" y="121" text-anchor="middle" fill="#5D5443" font-weight="700" font-size="10.5">Işınlar paralel yansır, görüntü sonsuzda oluşur</text>'
        : buildArrowFigure(opt.xImg, opt.hiDraw, '#4F6A34', opt.inverted ? 'Ters Görüntü' : 'Düz Görüntü', opt.virtual, 'image');

      svgHost.innerHTML =
        '<svg viewBox="0 0 ' + SVG_W + ' ' + SVG_H + '" class="u1-space-svg" id="w16-optics-svg" role="img" aria-label="Ayna görüntü laboratuvarı" ' +
          'data-mirror="' + mirror + '" data-do-cm="' + dist + '" data-xv="' + xV + '" data-f-px="' + fPx + '" ' +
          'data-x-obj="' + opt.xObj.toFixed(2) + '" data-x-img="' + (opt.atFocus ? 'infinity' : opt.xImg.toFixed(2)) + '" ' +
          'data-hi="' + (opt.atFocus ? '0' : opt.hiPx.toFixed(2)) + '" data-at-focus="' + (opt.atFocus ? '1' : '0') + '">' +
          '<rect x="0" y="0" width="' + SVG_W + '" height="' + SVG_H + '" rx="14" fill="#F4EEDB" stroke="#CBBBA0"/>' +
          '<rect x="' + (xV + 2) + '" y="4" width="' + (SVG_W - xV - 6) + '" height="' + (SVG_H - 8) + '" rx="10" fill="rgba(140,130,109,0.09)"/>' +
          '<text x="' + Math.round(xV / 2) + '" y="18" text-anchor="middle" class="svg-label-dark">Ayna Önü (Gerçek Bölge)</text>' +
          '<text x="' + Math.round((xV + SVG_W) / 2) + '" y="18" text-anchor="middle" class="svg-label-dark">Ayna Arkası (Sanal Bölge)</text>' +
          '<line x1="20" y1="' + axisY + '" x2="' + (SVG_W - 20) + '" y2="' + axisY + '" stroke="#8C826D" stroke-dasharray="5 4"/>' +
          raysHtml +
          mirrorShape +
          '<circle cx="' + xV + '" cy="' + axisY + '" r="3.5" fill="#2F78B8"/>' +
          '<text x="' + (xV + 10) + '" y="' + (axisY - 6) + '" fill="#2F78B8" font-weight="800" font-size="10">T</text>' +
          markersHtml +
          buildArrowFigure(opt.xObj, ho, '#C45D3E', 'Cisim (' + dist + ' cm)', false, 'object') +
          imgSvg +
        '</svg>';

      distValEl.textContent = dist + ' cm';
      if (Number(distSlider.value) !== dist) distSlider.value = String(dist);
      statsEl.innerHTML =
        '<div class="d1-stat-pill">📏 Görüntü Boyu: <strong>' + esc(opt.sizeLabel) + '</strong></div>' +
        '<div class="d1-stat-pill d1-stat-pill--net">↕️ Yönü: <strong>' + esc(opt.orientLabel) + '</strong></div>' +
        '<div class="d1-stat-pill">📍 Konumu: <strong>' + esc(opt.posLabel) + '</strong></div>';
      resEl.textContent = opt.text;

      container.querySelectorAll('[data-w16-t]').forEach(function (b) {
        b.classList.toggle('bookmark-pill--accent', b.getAttribute('data-w16-t') === mirror);
      });
    }

    function renderUsageStage() {
      const usageRows = USAGE.map(function (u) {
        const v = picks[u.id] || '';
        const ok = fb && v === u.ans;
        const bad = fb && v !== u.ans;
        return (
          '<div class="u1-trait-row' + (ok ? ' is-correct' : '') + (bad ? ' is-wrong' : '') + '">' +
            '<div class="u1-trait-clue">' + esc(u.label) + '</div>' +
            '<select class="fen-input" data-w16-u="' + u.id + '">' +
              '<option value="">— Ayna Seç —</option>' +
              '<option value="duz"' + (v === 'duz' ? ' selected' : '') + '>Düz Ayna</option>' +
              '<option value="cukur"' + (v === 'cukur' ? ' selected' : '') + '>Çukur Ayna</option>' +
              '<option value="tumsek"' + (v === 'tumsek' ? ' selected' : '') + '>Tümsek Ayna</option>' +
            '</select>' +
          '</div>'
        );
      }).join('');

      usageStage.innerHTML =
        '<div class="fen-stage-head"><h4 class="fen-stage-title">🎯 Günlük Kullanım Alanlarını Eşleştir</h4><span class="fen-unit-badge ' + (done ? 'fen-unit-badge--ready' : '') + '">' + (done ? '✓ Tamamlandı (+35 XP)' : '4 Eşleştirme') + '</span></div>' +
        '<div class="u1-trait-list" style="margin-top:8px;">' + usageRows + '</div>' +
        (fb ? '<div class="fen-quiz-explain' + (fb.ok ? '' : ' is-warm-fix') + '">' + esc(fb.msg) + '</div>' : '') +
        '<div class="fen-action-row" style="margin-top:10px;"><button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-w16-chk">✓ Kontrol Et</button></div>';

      usageStage.querySelectorAll('[data-w16-u]').forEach(function (s) {
        s.addEventListener('change', function () { picks[s.getAttribute('data-w16-u')] = s.value; fb = null; });
      });
      usageStage.querySelector('#btn-w16-chk').addEventListener('click', function () {
        const bad = USAGE.filter(function (u) { return picks[u.id] !== u.ans; });
        if (bad.length === 0) {
          done = true;
          fb = { ok: true, msg: '🎉 Mükemmel! Tüm aynaların günlük kullanım alanlarını eksiksiz eşleştirdin!' };
          onLabComplete({ labId: 'w16_mirror_lab', xp: 35, label: 'Ayna & Metal Kaşık Görüntü Laboratuvarı' });
        } else {
          fb = { ok: false, msg: '🌱 ' + (4 - bad.length) + ' / 4 doğru! İpucu: Geniş görüş→Tümsek, Büyüten/Odaklayan→Çukur, Eşit boy→Düz.' };
        }
        renderUsageStage();
      });
    }

    container.querySelectorAll('[data-w16-t]').forEach(function (b) {
      b.addEventListener('click', function () {
        mirror = b.getAttribute('data-w16-t');
        updateOpticsView();
      });
    });

    container.querySelectorAll('[data-w16-jump]').forEach(function (b) {
      b.addEventListener('click', function () {
        dist = Number(b.getAttribute('data-w16-jump')) || 70;
        updateOpticsView();
      });
    });

    distSlider.addEventListener('input', function () {
      dist = Number(distSlider.value) || 70;
      updateOpticsView();
    });

    updateOpticsView();
    renderUsageStage();
  }

  // ==========================================================================
  // HAFTA 17 — KONU GÖRSELİ: Beyaz Işık Prizması + Radyometre & Güneş Enerjisi
  // ==========================================================================
  function mountWeek17Visual(container) {
    if (!container) return;
    const colors = [
      { name: 'Kırmızı', hex: '#E74C3C' },
      { name: 'Turuncu', hex: '#F39C12' },
      { name: 'Sarı', hex: '#F1C40F' },
      { name: 'Yeşil', hex: '#2ECC71' },
      { name: 'Mavi', hex: '#3498DB' },
      { name: 'Lacivert', hex: '#283593' },
      { name: 'Mor', hex: '#8E44AD' }
    ];
    const beams = colors.map(function (c, i) {
      const y2 = 42 + i * 24;
      return '<line x1="365" y1="' + (95 + i * 4) + '" x2="640" y2="' + y2 + '" stroke="' + c.hex + '" stroke-width="8" stroke-linecap="round"/><text x="652" y="' + (y2 + 4) + '" fill="' + c.hex + '" font-weight="800" font-size="11">' + c.name + '</text>';
    }).join('');

    container.innerHTML =
      '<div class="d1-w2-visual">' +
        '<div class="d1-subbox">' +
          '<h4 class="fen-stage-title" style="margin-bottom:6px;">🌈 Prizmada Beyaz Işığın 7 Renge Ayrılması (KuTuSaYaMaM) &amp; Radyometre</h4>' +
          '<svg viewBox="0 0 720 220" class="u1-space-svg" role="img" aria-label="Prizmada beyaz ışığın renklere ayrılması ve radyometre">' +
            '<rect x="0" y="0" width="720" height="220" rx="14" fill="#101B28"/>' +
            '<line x1="30" y1="128" x2="295" y2="108" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>' +
            '<text x="145" y="96" text-anchor="middle" class="u1-svg-label">Beyaz Işık</text>' +
            '<polygon points="330,36 270,185 390,185" fill="rgba(142,214,245,0.22)" stroke="#8ED6F5" stroke-width="2.5"/>' +
            '<text x="330" y="204" text-anchor="middle" class="u1-svg-sub">Cam Prizma</text>' +
            beams +
            // Sol alt dönen Radyometre simgesi
            '<g transform="translate(88,168)">' +
              '<circle cx="0" cy="0" r="30" fill="rgba(255,255,255,0.08)" stroke="#DFC97B" stroke-width="1.8"/>' +
              '<g><line x1="-18" y1="0" x2="18" y2="0" stroke="#F4EEDB" stroke-width="2"/><rect x="-22" y="-5" width="7" height="10" fill="#111"/><rect x="15" y="-5" width="7" height="10" fill="#FFF"/>' +
              '<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="1.8s" repeatCount="indefinite"/></g>' +
            '</g>' +
            '<text x="88" y="210" text-anchor="middle" class="u1-svg-sub">Radyometre (Işık → Hareket)</text>' +
          '</svg>' +
        '</div>' +
        '<div class="d1-subbox">' +
          '<h4 class="fen-stage-title" style="margin-bottom:6px;">☀️ Güneş Enerjisinin Günlük Yaşam ve Teknolojideki Uygulamaları</h4>' +
          '<div class="u1-coin-steps">' +
            '<div class="u1-coin-step"><strong>⚡ Güneş Panelleri</strong><span>Işık enerjisini doğrudan elektrik enerjisine dönüştürür (çatılar, uydular, sokak lambaları).</span></div>' +
            '<div class="u1-coin-step"><strong>💧 Su Isıtma &amp; Arıtma</strong><span>Koyu renkli güneş kolektörleri suyu ısıtır ve deniz suyunu buharlaştırarak tatlı su elde eder.</span></div>' +
            '<div class="u1-coin-step"><strong>🌱 Seralar &amp; Güneş Ocakları</strong><span>Güneş ışığını hapsederek kışın bitki yetiştirmeyi ve yakıtsız yemek pişirmeyi sağlar.</span></div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // ==========================================================================
  // HAFTA 17 — DENEY: Termometreli Soğurulma & Newton Çarkı (2 Sekmeli)
  // ==========================================================================
  function mountWeek17Lab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    let sub = 'thermo';
    let place = 'sun';
    let mins = 30;
    let wheelSpeed = 0;
    let didThermo = false;
    let didNewton = false;
    let awarded = false;
    let stopNewtonRaf = null;

    function checkDone() {
      if (didThermo && didNewton && !awarded) {
        awarded = true;
        onLabComplete({ labId: 'w17_absorb_newton', xp: 35, label: 'Soğurulma & Newton Çarkı Laboratuvarı' });
      }
      const badgeEl = container.querySelector('#w17-badge');
      if (badgeEl) {
        badgeEl.className = 'fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '');
        badgeEl.textContent = awarded ? '✓ Tamamlandı (+35 XP)' : ((didThermo ? 1 : 0) + (didNewton ? 1 : 0)) + ' / 2';
      }
      const tBtn = container.querySelector('[data-w17-sub="thermo"]');
      const nBtn = container.querySelector('[data-w17-sub="newton"]');
      if (tBtn) tBtn.textContent = '🌡️ 1. Termometreli Soğurulma' + (didThermo ? ' ✓' : '');
      if (nBtn) nBtn.textContent = '🎡 2. Newton Çarkı' + (didNewton ? ' ✓' : '');
    }

    function render() {
      if (stopNewtonRaf) { stopNewtonRaf(); stopNewtonRaf = null; }

      let body = '';
      if (sub === 'thermo') {
        body =
          '<div class="d1-control-grid" style="margin-bottom:10px;">' +
            '<div class="u1-moon-btnrow">' +
              '<button type="button" class="bookmark-pill' + (place === 'sun' ? ' bookmark-pill--accent' : '') + '" id="w17-sun">☀️ Güneşli Alan</button>' +
              '<button type="button" class="bookmark-pill' + (place === 'shade' ? ' bookmark-pill--accent' : '') + '" id="w17-shade">🌥️ Gölge Alan</button>' +
            '</div>' +
            '<label class="u1-slider-label">Bekleme Süresi: <strong id="w17-mins-val">' + mins + ' dakika</strong> (0–60 dk)' +
              '<input type="range" id="w17-mins" min="0" max="60" value="' + mins + '">' +
            '</label>' +
          '</div>' +
          '<div class="u1-coin-steps">' +
            '<div class="u34-thermo-card" style="border-top:5px solid #222;"><strong>⬛ Siyah Kutu</strong><div class="u34-temp-big" id="w17-t-black">20.0 °C</div><small>Işığı EN ÇOK soğurur!</small></div>' +
            '<div class="u34-thermo-card" style="border-top:5px solid #3498DB;"><strong>🟦 Mavi Kutu</strong><div class="u34-temp-big" id="w17-t-blue">20.0 °C</div><small>Orta düzeyde soğurur.</small></div>' +
            '<div class="u34-thermo-card" style="border-top:5px solid #E5DFCA;"><strong>⬜ Beyaz Kutu</strong><div class="u34-temp-big" id="w17-t-white">20.0 °C</div><small>Işığı en çok yansıtır (en serin)!</small></div>' +
          '</div>';
      } else {
        body =
          '<div style="display:flex;flex-direction:column;align-items:center;gap:10px;">' +
            '<canvas id="u34-newton-canvas" width="230" height="230" style="border-radius:50%;border:2px solid var(--paper-border);"></canvas>' +
            '<label class="u1-slider-label" style="width:100%;max-width:420px;">Newton Çarkı Dönüş Hızı: <strong id="w17-speed-val">%' + wheelSpeed + '</strong>' +
              '<input type="range" id="w17-speed" min="0" max="100" value="' + wheelSpeed + '">' +
            '</label>' +
            '<div class="fen-lab-result" id="w17-newton-res" style="width:100%;text-align:center;"></div>' +
          '</div>';
      }

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission">' +
            '<div class="u1-mission-top">' +
              '<strong>🎯 Görev: Hem Termometre Soğurulmasını hem Newton Çarkını (%80+ hız) Dene!</strong>' +
              '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '" id="w17-badge">' + (awarded ? '✓ Tamamlandı (+35 XP)' : ((didThermo ? 1 : 0) + (didNewton ? 1 : 0)) + ' / 2') + '</span>' +
            '</div>' +
            '<div class="u1-dual-switch" style="margin-bottom:0;">' +
              '<button type="button" class="fen-subtab-btn' + (sub === 'thermo' ? ' is-active' : '') + '" data-w17-sub="thermo">🌡️ 1. Termometreli Soğurulma' + (didThermo ? ' ✓' : '') + '</button>' +
              '<button type="button" class="fen-subtab-btn' + (sub === 'newton' ? ' is-active' : '') + '" data-w17-sub="newton">🎡 2. Newton Çarkı' + (didNewton ? ' ✓' : '') + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="d1-subbox">' + body + '</div>' +
        '</div>';

      container.querySelectorAll('[data-w17-sub]').forEach(function (b) {
        b.addEventListener('click', function () { sub = b.getAttribute('data-w17-sub'); render(); });
      });

      if (sub === 'thermo') {
        const sunBtn = container.querySelector('#w17-sun');
        const shadeBtn = container.querySelector('#w17-shade');
        const minSl = container.querySelector('#w17-mins');
        const minVal = container.querySelector('#w17-mins-val');
        const tB = container.querySelector('#w17-t-black');
        const tM = container.querySelector('#w17-t-blue');
        const tW = container.querySelector('#w17-t-white');

        function updateThermo() {
          const mult = place === 'sun' ? 1 : 0.25;
          tB.textContent = (20 + (mins / 60) * 26 * mult).toFixed(1) + ' °C';
          tM.textContent = (20 + (mins / 60) * 16 * mult).toFixed(1) + ' °C';
          tW.textContent = (20 + (mins / 60) * 6 * mult).toFixed(1) + ' °C';
          minVal.textContent = mins + ' dakika';
          sunBtn.classList.toggle('bookmark-pill--accent', place === 'sun');
          shadeBtn.classList.toggle('bookmark-pill--accent', place === 'shade');
          checkDone();
        }

        sunBtn.addEventListener('click', function () { place = 'sun'; didThermo = true; updateThermo(); });
        shadeBtn.addEventListener('click', function () { place = 'shade'; didThermo = true; updateThermo(); });
        minSl.addEventListener('input', function () { mins = Number(minSl.value) || 0; if (mins >= 40) didThermo = true; updateThermo(); });
        updateThermo();
      } else {
        const sp = container.querySelector('#w17-speed');
        const spVal = container.querySelector('#w17-speed-val');
        const nRes = container.querySelector('#w17-newton-res');
        const c = container.querySelector('#u34-newton-canvas');
        const ctx = c.getContext('2d');
        const segs = ['#E74C3C', '#F39C12', '#F1C40F', '#2ECC71', '#3498DB', '#283593', '#8E44AD'];
        let ang = 0;

        function updateNewtonText() {
          spVal.textContent = '%' + wheelSpeed;
          nRes.innerHTML = wheelSpeed >= 80
            ? '✨ Çark çok hızlı döndüğünde 7 renk gözümüzde birleşir ve <strong>BEYAZ</strong> görünür! (Beyaz ışık tüm renklerin birleşimidir!)'
            : 'Hız kaydırıcısını %80 üzerine çıkararak 7 rengin nasıl beyaza dönüştüğünü gözlemle!';
          checkDone();
        }

        sp.addEventListener('input', function () {
          wheelSpeed = Number(sp.value) || 0;
          if (wheelSpeed >= 80) didNewton = true;
          updateNewtonText();
        });

        updateNewtonText();
        stopNewtonRaf = startRaf(function () {
          if (!c.isConnected) return false;
          ctx.clearRect(0, 0, 230, 230);
          ang += (wheelSpeed / 100) * 0.65;
          const step = (Math.PI * 2) / segs.length;
          segs.forEach(function (hex, i) {
            ctx.fillStyle = hex;
            ctx.beginPath();
            ctx.moveTo(115, 115);
            ctx.arc(115, 115, 110, ang + i * step, ang + (i + 1) * step);
            ctx.closePath();
            ctx.fill();
          });
          if (wheelSpeed > 25) {
            const blend = Math.min(0.92, (wheelSpeed - 25) / 80);
            ctx.fillStyle = 'rgba(252, 250, 242, ' + blend.toFixed(2) + ')';
            ctx.beginPath(); ctx.arc(115, 115, 110, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = '#3A3428';
          ctx.beginPath(); ctx.arc(115, 115, 10, 0, Math.PI * 2); ctx.fill();
          return true;
        });
      }
    }
    render();
  }

  // ==========================================================================
  // HAFTA 18 — KONU GÖRSELİ: RGB Ana/Ara Renkler + Kırmızı Elma Işın Animasyonu
  // ==========================================================================
  function mountWeek18Visual(container) {
    if (!container) return;
    container.innerHTML =
      '<div class="d1-subbox">' +
        '<h4 class="fen-stage-title" style="margin-bottom:8px;">🎨 Işığın Ana Renkleri (Kırmızı–Yeşil–Mavi) &amp; Cisimlerin Renkli Görünmesi</h4>' +
        '<svg viewBox="0 0 720 230" class="u1-space-svg" role="img" aria-label="Işığın ana renkleri ve elmanın kırmızı görünmesi">' +
          '<rect x="0" y="0" width="720" height="230" rx="14" fill="#101B28"/>' +
          // Sol: RGB Kesişim Kümesi
          '<g style="mix-blend-mode:screen">' +
            '<circle cx="155" cy="95" r="56" fill="#FF3B30" opacity="0.82"/>' +
            '<circle cx="115" cy="155" r="56" fill="#2ECC71" opacity="0.82"/>' +
            '<circle cx="195" cy="155" r="56" fill="#2980B9" opacity="0.82"/>' +
          '</g>' +
          '<text x="155" y="64" text-anchor="middle" fill="#FFF" font-weight="800" font-size="11">Kırmızı</text>' +
          '<text x="86" y="176" text-anchor="middle" fill="#FFF" font-weight="800" font-size="11">Yeşil</text>' +
          '<text x="224" y="176" text-anchor="middle" fill="#FFF" font-weight="800" font-size="11">Mavi</text>' +
          '<text x="122" y="122" text-anchor="middle" fill="#FFF7A8" font-weight="800" font-size="10">Sarı</text>' +
          '<text x="188" y="122" text-anchor="middle" fill="#FFB8F0" font-weight="800" font-size="10">Magenta</text>' +
          '<text x="155" y="172" text-anchor="middle" fill="#A8F5FF" font-weight="800" font-size="10">Cyan</text>' +
          '<text x="155" y="136" text-anchor="middle" fill="#111" font-weight="800" font-size="11">BEYAZ</text>' +
          // Sağ: Beyaz ışık altında kırmızı elma
          '<line x1="340" y1="20" x2="340" y2="210" stroke="rgba(255,255,255,0.18)" stroke-dasharray="5 5"/>' +
          '<text x="530" y="28" text-anchor="middle" class="u1-svg-zone">Kırmızı Elma Neden Kırmızı Görünür?</text>' +
          '<line x1="370" y1="75" x2="505" y2="128" stroke="#FF3B30" stroke-width="4"/>' +
          '<line x1="370" y1="90" x2="505" y2="134" stroke="#2ECC71" stroke-width="4"/>' +
          '<line x1="370" y1="105" x2="505" y2="140" stroke="#3498DB" stroke-width="4"/>' +
          '<text x="415" y="64" text-anchor="middle" class="u1-svg-label">Beyaz Işık (K+Y+M)</text>' +
          '<circle cx="525" cy="142" r="32" fill="#D93829" stroke="#FF857A" stroke-width="2"/>' +
          '<path d="M525,110 Q532,96 544,98" stroke="#6F854C" stroke-width="4" fill="none"/>' +
          '<line x1="546" y1="126" x2="655" y2="75" stroke="#FF3B30" stroke-width="5"/>' +
          '<text x="670" y="76" font-size="22">👁️</text>' +
          '<text x="530" y="200" text-anchor="middle" class="u1-svg-label">Yeşil ve Mavi SOĞURULUR • Yalnız Kırmızı YANSIR!</text>' +
        '</svg>' +
      '</div>';
  }

  // ==========================================================================
  // HAFTA 18 — DENEY: Karanlık Oda Fener & Renk Laboratuvarı
  // ==========================================================================
  function mountWeek18Lab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    const LIGHTS = {
      white: { name: 'Beyaz Fener', hex: '#FFFDF5', comps: ['red', 'green', 'blue'] },
      red: { name: 'Kırmızı Fener', hex: '#E74C3C', comps: ['red'] },
      green: { name: 'Yeşil Fener', hex: '#2ECC71', comps: ['green'] },
      blue: { name: 'Mavi Fener', hex: '#3498DB', comps: ['blue'] }
    };
    const OBJECTS = {
      pencil: { name: 'Kırmızı Kalem', icon: '✏️', reflects: ['red'], baseHex: '#E74C3C' },
      leaf: { name: 'Yeşil Yaprak', icon: '🍃', reflects: ['green'], baseHex: '#2ECC71' },
      book: { name: 'Mavi Defter', icon: '📘', reflects: ['blue'], baseHex: '#3498DB' },
      ball: { name: 'Beyaz Top', icon: '⚪', reflects: ['red', 'green', 'blue'], baseHex: '#F4F4F4' },
      slipper: { name: 'Siyah Terlik', icon: '🩴', reflects: [], baseHex: '#181818' }
    };
    let lightKey = 'red';
    let objKey = 'leaf';
    const tested = {};
    let awarded = false;

    function computeSeen(lk, ok) {
      const l = LIGHTS[lk];
      const o = OBJECTS[ok];
      const common = l.comps.filter(function (c) { return o.reflects.indexOf(c) >= 0; });
      if (common.length === 0) return { label: 'SİYAH', hex: '#141414', reflectsRay: false, why: o.name + ', ' + l.name + ' ışığını soğurduğu için göze ışık ulaşmaz ve cisim SİYAH görünür!' };
      if (common.length === 3) return { label: 'BEYAZ', hex: '#F7F7F7', reflectsRay: true, why: 'Beyaz cisim üzerine düşen tüm renkleri yansıttığı için BEYAZ görünür!' };
      const map = { red: { label: 'KIRMIZI', hex: '#E74C3C' }, green: { label: 'YEŞİL', hex: '#2ECC71' }, blue: { label: 'MAVİ', hex: '#3498DB' } };
      const m = map[common[0]];
      return { label: m.label, hex: m.hex, reflectsRay: true, why: o.name + ', ' + l.name + ' içindeki ' + m.label + ' ışığı göze yansıttığı için ' + m.label + ' görünür!' };
    }

    function render() {
      const l = LIGHTS[lightKey];
      const o = OBJECTS[objKey];
      const res = computeSeen(lightKey, objKey);
      tested[lightKey + '_' + objKey] = true;
      const tCount = Object.keys(tested).length;
      if (tCount >= 5 && !awarded) {
        awarded = true;
        onLabComplete({ labId: 'w18_darkroom_color', xp: 35, label: 'Karanlık Oda Fener & Renk Laboratuvarı' });
      }

      const svg =
        '<svg viewBox="0 0 680 205" class="u1-space-svg" aria-label="Karanlık oda fener ve renk deneyi">' +
          '<rect x="0" y="0" width="680" height="205" rx="14" fill="#0B1119"/>' +
          // Fener
          '<rect x="28" y="84" width="68" height="32" rx="6" fill="#625A48" stroke="#DFC97B" stroke-width="2"/>' +
          '<polygon points="96,86 310,68 310,142 96,114" fill="' + l.hex + '" opacity="0.32"/>' +
          '<line x1="96" y1="100" x2="310" y2="108" stroke="' + l.hex + '" stroke-width="4.5"/>' +
          '<text x="62" y="138" text-anchor="middle" class="u1-svg-label">' + esc(l.name) + '</text>' +
          // Masadaki Cisim (Görünen renkte!)
          '<rect x="275" y="148" width="130" height="12" rx="4" fill="#5A4B38"/>' +
          '<circle cx="340" cy="112" r="34" fill="' + res.hex + '" stroke="rgba(255,255,255,0.45)" stroke-width="2.5"/>' +
          '<text x="340" y="119" text-anchor="middle" font-size="24">' + o.icon + '</text>' +
          '<text x="340" y="182" text-anchor="middle" class="u1-svg-zone">Görünen Renk: ' + res.label + '</text>' +
          // Göze giden yansıyan ışın (varsa)
          (res.reflectsRay
            ? '<line x1="374" y1="104" x2="575" y2="66" stroke="' + res.hex + '" stroke-width="5"/><text x="598" y="72" font-size="26">👁️</text><text x="500" y="120" text-anchor="middle" class="u1-svg-label">Yansıyan Işık Göze Ulaştı!</text>'
            : '<text x="598" y="72" font-size="26">👁️</text><text x="510" y="110" text-anchor="middle" fill="#F5A58E" font-weight="800" font-size="12">✕ Işık Soğuruldu (Yansıma Yok)</text>') +
        '</svg>';

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-moon-mission">' +
            '<div class="u1-mission-top">' +
              '<strong>🎯 Görev: En az 5 farklı Fener–Cisim kombinasyonu test et (' + Math.min(5, tCount) + ' / 5)</strong>' +
              '<span class="fen-unit-badge ' + (awarded ? 'fen-unit-badge--ready' : '') + '">' + (awarded ? '✓ Tamamlandı (+35 XP)' : 'Karanlık Oda') + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="d1-control-grid">' +
            '<div><strong style="font-size:0.8rem;">🔦 Fener Rengi:</strong><div class="u1-moon-btnrow" style="margin-top:4px;">' +
              Object.keys(LIGHTS).map(function (k) {
                return '<button type="button" class="bookmark-pill' + (lightKey === k ? ' bookmark-pill--accent' : '') + '" data-w18-l="' + k + '">' + esc(LIGHTS[k].name) + '</button>';
              }).join('') +
            '</div></div>' +
            '<div><strong style="font-size:0.8rem;">📦 Masadaki Cisim:</strong><div class="u1-moon-btnrow" style="margin-top:4px;">' +
              Object.keys(OBJECTS).map(function (k) {
                return '<button type="button" class="bookmark-pill' + (objKey === k ? ' bookmark-pill--accent' : '') + '" data-w18-o="' + k + '">' + OBJECTS[k].icon + ' ' + esc(OBJECTS[k].name) + '</button>';
              }).join('') +
            '</div></div>' +
          '</div>' +
          svg +
          '<div class="fen-lab-result">🔦 <strong>Sonuç:</strong> ' + esc(res.why) + '</div>' +
        '</div>';

      container.querySelectorAll('[data-w18-l]').forEach(function (b) {
        b.addEventListener('click', function () { lightKey = b.getAttribute('data-w18-l'); render(); });
      });
      container.querySelectorAll('[data-w18-o]').forEach(function (b) {
        b.addEventListener('click', function () { objKey = b.getAttribute('data-w18-o'); render(); });
      });
    }
    render();
  }

  // ==================== HAFTA 10–18 MERKEZİ BAĞLAMA ====================
  function mountAnimForWeek(weekNum, container) {
    if (!container) return false;
    const w = Number(weekNum);
    if (w === 10) { mountWeek10Visual(container); return true; }
    if (w === 11) { mountWeek11Visual(container); return true; }
    if (w === 12) { mountWeek12Visual(container); return true; }
    if (w === 13) { mountWeek13Visual(container); return true; }
    if (w === 14) { mountWeek14Visual(container); return true; }
    if (w === 15) { mountWeek15Visual(container); return true; }
    if (w === 16) { mountWeek16Visual(container); return true; }
    if (w === 17) { mountWeek17Visual(container); return true; }
    if (w === 18) { mountWeek18Visual(container); return true; }
    return false;
  }

  function mountExperimentForWeek(weekNum, container, opts) {
    if (!container) return false;
    const w = Number(weekNum);
    if (w === 10) { mountWeek10Lab(container, opts); return true; }
    if (w === 11) { mountWeek11Lab(container, opts); return true; }
    if (w === 12) { mountWeek12Lab(container, opts); return true; }
    if (w === 13) { mountWeek13Lab(container, opts); return true; }
    if (w === 14) { mountWeek14Lab(container, opts); return true; }
    if (w === 15) { mountWeek15Lab(container, opts); return true; }
    if (w === 16) { mountWeek16Lab(container, opts); return true; }
    if (w === 17) { mountWeek17Lab(container, opts); return true; }
    if (w === 18) { mountWeek18Lab(container, opts); return true; }
    return false;
  }

  global.FenDonem1U34 = {
    mountAnimForWeek: mountAnimForWeek,
    mountExperimentForWeek: mountExperimentForWeek
  };
})(window);
