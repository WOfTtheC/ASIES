/**
 * ASIES — 6. Sınıf Fen Bilimleri Çekirdek Uygulama Motoru
 * - %25 / %50 / %25 Haftalık Öğrenme Döngüsü & SVG Dolan Deney Tüpü
 * - Kademeli Açılan 36 Haftalık Görsel Yol Haritası (+ Önizleme Modu)
 * - 3D Çevirmeli Bilgi Kartları & "Kartlarla Hızlı Tekrar" Modu
 * - 4 Soru Tipli Quiz Motoru (mcq, tf, fill, match), Kademeli İpucu & Çift Hata Kaydı
 * - Çocuk Dostu, Cezasız Oyunlaştırma (Can/Kalp YOK), Esnek 48s Seri, Seviye/Anahtar & Fen Ligi
 */
(function (global) {
  'use strict';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const el = document.getElementById('fen-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () {
      el.classList.remove('is-visible');
    }, 3000);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function deterministicOrder(len, seed) {
    const idxs = [];
    for (let i = 0; i < len; i++) idxs.push(i);
    if (len <= 1) return idxs;
    let s = (seed || 7) * 31 + 17;
    for (let i = len - 1; i > 0; i--) {
      s = (s * 48271) % 2147483647;
      const j = s % (i + 1);
      const tmp = idxs[i];
      idxs[i] = idxs[j];
      idxs[j] = tmp;
    }
    // Tamamen aynı sırada kalmasını önle
    const same = idxs.every(function (v, idx) { return v === idx; });
    if (same && len > 1) {
      const first = idxs.shift();
      idxs.push(first);
    }
    return idxs;
  }

  document.addEventListener('DOMContentLoaded', function () {
    const Adapter = global.FenStorageAdapter;
    const Gamify = global.FenGamification;
    const Cleanup = global.FenCleanup || { clearAll: function () {} };
    const weeks = global.FEN_WEEKS || [];
    const units = global.FEN_UNITS || [];
    const holidays = global.FEN_HOLIDAYS || [];
    const warmupCards = global.FEN_WARMUP_CARDS || [];
    const getWeekCards = global.getFenWeekFlashcards || function () { return []; };

    if (!Adapter || !Gamify) return;

    function clearActiveStageLoops() {
      if (Cleanup && typeof Cleanup.clearAll === 'function') {
        Cleanup.clearAll();
      }
    }

    const state = Adapter.loadState();
    Adapter.recordVisit();

    // Oturum içi geçici etkileşim durumları
    const quizSession = {};      // { [weekNum]: { [qIdx]: { answered, isCorrect, userLabel, hintStep, matchPairs, selectedLeft } } }
    const mistakeSession = {};   // { [mistakeKey]: { answered, isCorrect, hintStep, matchPairs, selectedLeft } }
    const deckStates = {};       // { [deckKey]: { cards, queue, knownCount, flipped } }
    let quickReviewUnitFilter = 'all';
    let quickReviewDeck = [];

    // DOM Referansları
    const roadmapListEl = document.getElementById('fen-roadmap-list');
    const viewWeekEl = document.getElementById('view-week');
    const viewFlashcardsEl = document.getElementById('view-flashcards');
    const viewMistakesEl = document.getElementById('view-mistakes');
    const viewLeagueEl = document.getElementById('view-league');
    const demoToggleEl = document.getElementById('toggle-demo-mode');
    const demoRibbonEl = document.getElementById('fen-demo-ribbon');
    const demoStatusEl = document.getElementById('fen-demo-status-text');
    const demoStateLabelEl = document.getElementById('fen-demo-state-label');

    // Öğrenci karşılama mesajı
    const student = Adapter.getStudent();
    if (student && student.name) {
      const welcomeEl = document.getElementById('fen-welcome');
      if (welcomeEl) {
        welcomeEl.innerHTML =
          'Hoş geldin <strong>' + escapeHtml(student.name) + '</strong>! Haftalık deney tüpünü %100 doldur, <strong>🔑 Anahtar</strong> ve seviye kazan, hata yapmaktan korkmadan bilimi keşfet!';
      }
    }

    function syncDemoModeUi() {
      const isDemoOn = !state.sequentialLockMode;
      if (demoToggleEl) demoToggleEl.checked = isDemoOn;
      if (demoRibbonEl) demoRibbonEl.classList.toggle('is-student-flow', !isDemoOn);
      if (demoStateLabelEl) demoStateLabelEl.textContent = isDemoOn ? 'AÇIK' : 'KAPALI';
      if (demoStatusEl) {
        demoStatusEl.textContent = isDemoOn
          ? 'Sunum ve inceleme için tüm 36 hafta açık'
          : 'Gerçek öğrenci akışı aktif — haftalar sırayla %100 tamamlanarak açılır';
      }
    }

    syncDemoModeUi();

    if (demoToggleEl) {
      demoToggleEl.addEventListener('change', function () {
        const isDemoOn = Boolean(demoToggleEl.checked);
        state.sequentialLockMode = !isDemoOn;
        Adapter.saveState(state);
        syncDemoModeUi();
        showToast(isDemoOn
          ? '🧪 Demo Modu AÇIK: Sunum ve inceleme için tüm 36 hafta serbest erişime açıldı!'
          : '🔒 Demo Modu KAPALI: Gerçek öğrenci akışı (hafta hafta kilitli ilerleme) devrede.');
        renderAll();
      });
    }

    function playFlipSound() {
      if (global.AsiesAudio && global.AsiesAudio.playPageFlip) {
        global.AsiesAudio.playPageFlip();
      }
    }

    function getWeekByNumber(num) {
      return weeks.find(function (w) { return w.week === Number(num); }) || weeks[0];
    }

    function updateNotesCount() {
      const countEl = document.getElementById('fen-notes-count');
      if (!countEl) return;
      const count = Adapter.countNotes();
      countEl.textContent = count > 0 ? ' (' + count + ')' : '';
    }

    function announceStepEvents(events, fallbackMsg) {
      if (events && events.weekJustCompleted) {
        const keyTxt = events.keyUnlockedWeek
          ? ' 🔑 ' + events.keyUnlockedWeek + '. Hafta anahtarı açıldı!'
          : ' 🎓 Tüm 36 haftayı tamamladın!';
        showToast('🎉 Hafta %100! Seviye ' + events.levelUpTo + ' oldun!' + keyTxt);
      } else if (events && events.newBadges && events.newBadges.length > 0) {
        const b = events.newBadges[0];
        showToast('🏅 Yeni Rozet Kazandın: ' + b.icon + ' ' + b.name + '!');
      } else if (fallbackMsg) {
        showToast(fallbackMsg);
      }
    }

    // ==================== ÜST OYUNLAŞTIRMA ŞERİDİ ====================
    function renderGamifyStrip() {
      const lvInfo = Gamify.getLevelInfo(state.level);
      const streakInfo = Gamify.getEffectiveStreak(state);
      const badges = global.FEN_BADGES || [];
      const earned = state.badges || [];
      const standings = Gamify.getLeagueStandings(state);
      const selfRow = standings.find(function (r) { return r.isSelf; });

      const iconEl = document.getElementById('fen-level-icon');
      const lvBadgeEl = document.getElementById('fen-level-badge');
      const lvTitleEl = document.getElementById('fen-level-title');
      const xpPillEl = document.getElementById('fen-xp-pill');
      const keysSubEl = document.getElementById('fen-keys-sub');

      if (iconEl) iconEl.textContent = lvInfo.icon;
      if (lvBadgeEl) lvBadgeEl.textContent = 'Seviye ' + lvInfo.level + ' / 36';
      if (lvTitleEl) lvTitleEl.textContent = lvInfo.title;
      if (xpPillEl) xpPillEl.textContent = '⭐ ' + (state.xp || 0) + ' XP';
      if (keysSubEl) {
        keysSubEl.textContent = '🔑 ' + (state.keys || 0) + ' Anahtar kazanıldı • Hata yapmak serbest!';
      }

      const streakCountEl = document.getElementById('fen-streak-count');
      const streakBestEl = document.getElementById('fen-streak-best');
      const streakHintEl = document.getElementById('fen-streak-hint');
      if (streakCountEl) {
        streakCountEl.textContent = streakInfo.count + ' Günlük Seri';
      }
      if (streakBestEl) {
        streakBestEl.textContent = 'En İyi: ' + streakInfo.best;
      }
      if (streakHintEl) {
        streakHintEl.textContent = streakInfo.active
          ? '2 günde 1 girişle seri korunur (' + streakInfo.hoursLeft + ' sa kaldı)'
          : '2 günde 1 girişle seri korunur';
      }

      const badgesCountEl = document.getElementById('fen-badges-count');
      const miniBadgesEl = document.getElementById('fen-mini-badges');
      const leagueMiniEl = document.getElementById('fen-league-mini');
      if (badgesCountEl) badgesCountEl.textContent = earned.length + ' / ' + badges.length;
      if (miniBadgesEl) {
        miniBadgesEl.innerHTML = badges.map(function (b) {
          const has = earned.indexOf(b.id) >= 0;
          const tip = has ? (b.name + ' ✓ — ' + b.desc) : (b.name + ' (Kilitli) — ' + (b.hint || b.desc));
          return '<span class="fen-mini-badge' + (has ? ' is-earned' : '') + '" title="' + escapeHtml(tip) + '">' + b.icon + '</span>';
        }).join('');
      }
      if (leagueMiniEl && selfRow) {
        leagueMiniEl.textContent = '🏆 Fen Ligi’nde #' + selfRow.rank + '. sıradasın • Detayları gör →';
      }

      // Hata kutusu rozet sayacı
      const mistakesBadgeEl = document.getElementById('fen-mistakes-badge');
      const mCount = (state.mistakes || []).length;
      if (mistakesBadgeEl) {
        mistakesBadgeEl.textContent = String(mCount);
        mistakesBadgeEl.hidden = mCount === 0;
      }

      // Yol haritası küçük genel bilgi
      const roadmapCounterEl = document.getElementById('fen-roadmap-counter');
      if (roadmapCounterEl) {
        roadmapCounterEl.textContent = 'Tamamlanan: ' + (state.completedWeeks || []).length + ' / ' + (weeks.length || 36) + ' Hafta';
      }
    }

    // ==================== 36 HAFTALIK GÖRSEL YOL HARİTASI ====================
    function renderRoadmap() {
      if (!roadmapListEl) return;
      const filter = state.activeTermFilter || 'all';
      const filtered = weeks.filter(function (w) {
        return filter === 'all' || String(w.term) === String(filter);
      });

      const htmlParts = [];
      let lastUnitId = null;

      filtered.forEach(function (w) {
        if (w.unitId !== lastUnitId) {
          lastUnitId = w.unitId;
          const unitMeta = units.find(function (u) { return u.id === w.unitId; });
          const unitLabel = unitMeta ? (unitMeta.number + '. Ünite: ' + unitMeta.title) : w.unitName;
          htmlParts.push(
            '<div class="fen-unit-divider">' +
              '<span>' + escapeHtml(unitLabel) + '</span>' +
              '<span>' + w.term + '. Dönem</span>' +
            '</div>'
          );
        }

        const status = Gamify.getWeekAccessStatus(state, w.week);
        const breakdown = Gamify.computeWeekBreakdown(state, w.week);
        const isSelected = w.week === state.activeWeek && state.activeView === 'week';

        let nodeCls = 'fen-path-node';
        let dotText = String(w.week);
        let statusText = '%' + breakdown.totalPct;

        if (status === 'completed') {
          nodeCls += ' is-completed';
          dotText = '✓';
          statusText = 'Tamamlandı';
        } else if (status === 'active') {
          nodeCls += ' is-current-frontier';
          dotText = '▶';
          statusText = breakdown.totalPct > 0 ? 'Devam Ediyor (%' + breakdown.totalPct + ')' : 'Aktif';
        } else if (status === 'open') {
          nodeCls += ' is-open-ready';
          dotText = String(w.week);
          statusText = 'Başlanmadı';
        } else if (status === 'preview') {
          nodeCls += ' is-preview-only';
          dotText = '👁';
          statusText = 'Ön İzleme';
        } else {
          nodeCls += ' is-locked';
          dotText = '🔒';
          statusText = 'Kilitli';
        }

        if (isSelected) nodeCls += ' is-selected';

        htmlParts.push(
          '<button type="button" class="' + nodeCls + '" data-roadmap-week="' + w.week + '" data-access="' + status + '">' +
            '<span class="fen-path-node__dot" aria-hidden="true">' + dotText + '</span>' +
            '<span class="fen-path-node__body">' +
              '<span class="fen-path-node__top">' +
                '<span class="fen-path-node__week">' + w.week + '. Hafta • ' + escapeHtml(w.dateRange) + '</span>' +
                '<span class="fen-path-node__status">' + statusText + '</span>' +
              '</span>' +
              '<span class="fen-path-node__title">' + escapeHtml(w.topic) + '</span>' +
            '</span>' +
          '</button>'
        );

        const hol = holidays.find(function (h) { return h.afterWeek === w.week; });
        if (hol) {
          htmlParts.push(
            '<div class="fen-holiday-pill">📅 ' + escapeHtml(hol.label) + ' (' + escapeHtml(hol.dates) + ')</div>'
          );
        }
      });

      roadmapListEl.innerHTML = htmlParts.join('');

      roadmapListEl.querySelectorAll('[data-roadmap-week]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const wNum = Number(btn.getAttribute('data-roadmap-week'));
          const access = btn.getAttribute('data-access');
          if (access === 'locked') {
            showToast('🔒 ' + wNum + '. hafta kilitli! Önceki haftayı %100 tamamla veya üst şeritten Demo Modu’nu aç.');
            return;
          }
          state.activeWeek = wNum;
          state.activeView = 'week';
          Adapter.saveState(state);
          playFlipSound();
          renderAll();
        });
      });

      document.querySelectorAll('[data-term]').forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-term') === filter);
      });
    }

    // ==================== SVG DOLAN DENEY TÜPÜ (ERLENMAYER) ====================
    function buildFlaskSvg(pct) {
      const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
      const liqH = clamped; // 0..100 arası yükseklik (y=150 taban, y=50 boyun başı)
      const liqY = 150 - liqH;

      let colorTop = '#8FA668';
      let colorBot = '#566A3A';
      if (clamped >= 100) {
        colorTop = '#DFC97B';
        colorBot = '#6F854C';
      } else if (clamped >= 75) {
        colorTop = '#77B27B';
        colorBot = '#47764D';
      } else if (clamped >= 25) {
        colorTop = '#98B46E';
        colorBot = '#5D7440';
      }

      const bubbles = clamped > 0
        ? (
          '<circle cx="56" cy="' + Math.min(140, liqY + 22) + '" r="3.2" fill="rgba(255,253,242,0.75)" class="fen-flask-bubble"/>' +
          '<circle cx="78" cy="' + Math.min(142, liqY + 30) + '" r="2.4" fill="rgba(255,253,242,0.7)" class="fen-flask-bubble fen-flask-bubble--2"/>' +
          '<circle cx="67" cy="' + Math.min(138, liqY + 18) + '" r="2" fill="rgba(255,253,242,0.8)" class="fen-flask-bubble fen-flask-bubble--3"/>'
        )
        : '';

      const sparkles = clamped >= 100
        ? '<text x="114" y="34" font-size="16">✨</text><text x="18" y="42" font-size="14">🔑</text>'
        : '';

      return (
        '<svg viewBox="0 0 140 165" class="fen-flask-svg" role="img" aria-label="Haftalık dolan deney tüpü: yüzde ' + clamped + '">' +
          '<defs>' +
            '<clipPath id="fen-erlen-clip">' +
              '<path d="M55,22 L85,22 L85,56 L120,132 Q125,148 109,150 L31,150 Q15,148 20,132 L55,56 Z"/>' +
            '</clipPath>' +
            '<linearGradient id="fen-liq-grad" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="' + colorTop + '"/>' +
              '<stop offset="100%" stop-color="' + colorBot + '"/>' +
            '</linearGradient>' +
          '</defs>' +
          sparkles +
          // Cam arka plan
          '<path d="M55,22 L85,22 L85,56 L120,132 Q125,148 109,150 L31,150 Q15,148 20,132 L55,56 Z" fill="rgba(199,211,155,0.14)"/>' +
          // Sıvı dolumu (Erlenmayer içine maskelenmiş)
          '<g clip-path="url(#fen-erlen-clip)">' +
            '<rect class="fen-flask-liquid-rect" x="10" y="' + liqY + '" width="120" height="' + (liqH + 8) + '" fill="url(#fen-liq-grad)"/>' +
            (clamped > 0 ? '<ellipse cx="70" cy="' + liqY + '" rx="48" ry="4.2" fill="rgba(255,252,232,0.42)"/>' : '') +
            bubbles +
          '</g>' +
          // Ölçü çizgileri (%25 / %50 / %75 / %100)
          '<line x1="88" y1="125" x2="99" y2="125" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>' +
          '<line x1="82" y1="100" x2="94" y2="100" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>' +
          '<line x1="76" y1="75" x2="88" y2="75" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>' +
          '<line x1="72" y1="54" x2="84" y2="54" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>' +
          // Erlenmayer dış cam çizgisi ve ağızlığı
          '<path d="M55,22 L85,22 L85,56 L120,132 Q125,148 109,150 L31,150 Q15,148 20,132 L55,56 Z" fill="none" stroke="currentColor" stroke-opacity="0.72" stroke-width="2.6" stroke-linejoin="round"/>' +
          '<rect x="49" y="16" width="42" height="7" rx="3.5" fill="rgba(143,166,104,0.35)" stroke="currentColor" stroke-opacity="0.72" stroke-width="2"/>' +
          // Cam parıltı yansıması
          '<path d="M50,74 L30,128" stroke="rgba(255,255,255,0.45)" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>'
      );
    }

    // ==================== 3D ÇEVİRMELİ BİLGİ KARTI BİLEŞENİ ====================
    function renderFlashcardDeck(container, opts) {
      const deckKey = opts.deckKey;
      const cards = opts.cards || [];
      if (!cards.length) {
        container.innerHTML = '<div class="fen-qa-item">Bu bölüm için kart hazırlanıyor.</div>';
        return;
      }

      if (!deckStates[deckKey] || deckStates[deckKey].sourceCount !== cards.length || opts.forceReset) {
        const initQueue = cards.map(function (_, i) { return i; });
        deckStates[deckKey] = {
          sourceCount: cards.length,
          queue: initQueue,
          knownIndices: [],
          flipped: false
        };
      }

      const ds = deckStates[deckKey];

      function draw() {
        const total = cards.length;
        const doneCount = ds.knownIndices.length;

        if (ds.queue.length === 0) {
          container.innerHTML =
            '<div class="fen-fc-done-box">' +
              '<h3 style="margin:0 0 6px;font-family:var(--font-book);">🎉 Kart Setini Tamamladın!</h3>' +
              '<p style="margin:0 0 12px;">Toplam <strong>' + total + '</strong> bilgi kartının tamamını gözden geçirdin.</p>' +
              '<div class="fen-fc-actions">' +
                '<button type="button" class="bookmark-pill" id="btn-fc-restart-' + escapeHtml(deckKey) + '">↻ Kartları Tekrar Çalış</button>' +
                (opts.nextActionLabel
                  ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-fc-next-' + escapeHtml(deckKey) + '">' + escapeHtml(opts.nextActionLabel) + '</button>'
                  : '') +
              '</div>' +
            '</div>';

          const restartBtn = document.getElementById('btn-fc-restart-' + deckKey);
          if (restartBtn) {
            restartBtn.addEventListener('click', function () {
              ds.queue = cards.map(function (_, i) { return i; });
              ds.knownIndices = [];
              ds.flipped = false;
              draw();
            });
          }
          const nextBtn = document.getElementById('btn-fc-next-' + deckKey);
          if (nextBtn && opts.onNextAction) {
            nextBtn.addEventListener('click', opts.onNextAction);
          }
          return;
        }

        const currentIdx = ds.queue[0];
        const card = cards[currentIdx];

        const dotsHtml = cards.map(function (_, i) {
          let cls = 'fen-fc-dot';
          if (ds.knownIndices.indexOf(i) >= 0) cls += ' is-known';
          else if (i === currentIdx) cls += ' is-current';
          return '<span class="' + cls + '" aria-hidden="true"></span>';
        }).join('');

        container.innerHTML =
          '<div class="fen-fc-wrap">' +
            '<div class="fen-fc-topbar">' +
              '<span class="fen-unit-badge fen-unit-badge--ready">Bilinen: ' + doneCount + ' / ' + total + ' Kart</span>' +
              '<div class="fen-fc-dots">' + dotsHtml + '</div>' +
            '</div>' +
            '<div class="fen-fc-scene" role="button" tabindex="0" aria-label="Bilgi kartını çevir">' +
              '<div class="fen-fc-card' + (ds.flipped ? ' is-flipped' : '') + '">' +
                '<div class="fen-fc-face fen-fc-face--front">' +
                  '<span class="fen-fc-tag">' + escapeHtml(opts.frontTag || 'Soru / Kavram') + (card.week ? ' • ' + card.week + '. Hafta' : '') + '</span>' +
                  '<div class="fen-fc-text">' + escapeHtml(card.front) + '</div>' +
                  '<div class="fen-fc-hint">👆 Cevabı görmek için karta tıkla</div>' +
                '</div>' +
                '<div class="fen-fc-face fen-fc-face--back">' +
                  '<span class="fen-fc-tag">Cevap &amp; Açıklama</span>' +
                  '<div class="fen-fc-text">' + escapeHtml(card.back) + '</div>' +
                  (card.detail ? '<p class="fen-fc-detail">' + escapeHtml(card.detail) + '</p>' : '') +
                  '<div class="fen-fc-hint">Aşağıdan durumunu seç 👇</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="fen-fc-actions">' +
              '<button type="button" class="bookmark-pill" data-fc-act="flip">🔄 Kartı Çevir</button>' +
              '<button type="button" class="bookmark-pill" data-fc-act="again">Tekrar Sor ↻</button>' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" data-fc-act="know">Bunu Bildim ✓</button>' +
            '</div>' +
          '</div>';

        const scene = container.querySelector('.fen-fc-scene');
        function toggleFlip() {
          ds.flipped = !ds.flipped;
          const cardEl = container.querySelector('.fen-fc-card');
          if (cardEl) cardEl.classList.toggle('is-flipped', ds.flipped);
          playFlipSound();
        }

        if (scene) {
          scene.addEventListener('click', toggleFlip);
          scene.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleFlip();
            }
          });
        }

        const flipBtn = container.querySelector('[data-fc-act="flip"]');
        if (flipBtn) flipBtn.addEventListener('click', toggleFlip);

        const againBtn = container.querySelector('[data-fc-act="again"]');
        if (againBtn) {
          againBtn.addEventListener('click', function () {
            const shifted = ds.queue.shift();
            ds.queue.push(shifted);
            ds.flipped = false;
            playFlipSound();
            showToast('Kart sıranın sonuna alındı, birazdan tekrar sorulacak! ↻');
            draw();
          });
        }

        const knowBtn = container.querySelector('[data-fc-act="know"]');
        if (knowBtn) {
          knowBtn.addEventListener('click', function () {
            const shifted = ds.queue.shift();
            if (ds.knownIndices.indexOf(shifted) < 0) {
              ds.knownIndices.push(shifted);
            }
            ds.flipped = false;
            state.knownCardsCount = (state.knownCardsCount || 0) + 1;
            if (opts.xpPerCard) {
              Gamify.addXp(state, opts.xpPerCard);
              Gamify.touchStreak(state);
            }
            const newBadges = Gamify.evaluateBadges(state, weeks, units);
            Adapter.saveState(state);
            renderGamifyStrip();

            if (newBadges.length > 0) {
              showToast('🏅 Yeni Rozet Kazandın: ' + newBadges[0].icon + ' ' + newBadges[0].name + '!');
            }

            playFlipSound();
            if (ds.queue.length === 0 && opts.onComplete) {
              opts.onComplete();
            }
            draw();
          });
        }
      }

      draw();
    }

    // ==================== 4 SORU TİPLİ SORU MOTORU ====================
    function getHintsForQuestion(q, weekObj) {
      if (Array.isArray(q.hints) && q.hints.length > 0) return q.hints;
      const list = [];
      if (weekObj && weekObj.topic) {
        list.push('Bu soruda "' + weekObj.topic + '" konusunun temel neden–sonuç ilişkisini düşün.');
      }
      if (weekObj && weekObj.outcomes && weekObj.outcomes[0]) {
        list.push('Kazanım ipucu: ' + weekObj.outcomes[0].text + '.');
      }
      if (!list.length) {
        list.push('Konu özetindeki anahtar kavramları tekrar gözden geçir.');
      }
      return list;
    }

    function getQuestionTypeLabel(type) {
      if (type === 'tf') return 'Doğru / Yanlış';
      if (type === 'fill') return 'Boşluk Doldurma';
      if (type === 'match') return 'Eşleştirme';
      return 'Çoktan Seçmeli';
    }

    function getCorrectAnswerText(q) {
      const type = q.type || 'mcq';
      if (type === 'tf') return q.answer ? 'Doğru' : 'Yanlış';
      if (type === 'fill') return Array.isArray(q.accepted) ? q.accepted[0] : String(q.accepted || '');
      if (type === 'match') {
        return (q.pairs || []).map(function (p) { return p.left + ' → ' + p.right; }).join(' | ');
      }
      return (q.options && q.options[q.answer]) ? q.options[q.answer] : '';
    }

    function renderQuestionCard(q, qIdx, weekObj, sessionMap, keyId, callbacks) {
      const type = q.type || 'mcq';
      if (!sessionMap[keyId]) {
        sessionMap[keyId] = {
          answered: false,
          isCorrect: false,
          userLabel: '',
          hintStep: 0,
          selectedLeft: null,
          matchPairs: {} // { [leftIdx]: rightOriginalIdx }
        };
      }
      const qs = sessionMap[keyId];
      const hints = getHintsForQuestion(q, weekObj);
      const shownHints = hints.slice(0, qs.hintStep);

      const hintHtml = shownHints.length > 0
        ? '<div class="fen-hint-box">' + shownHints.map(function (h, i) {
            return '<div><strong>💡 İpucu ' + (i + 1) + ':</strong> ' + escapeHtml(h) + '</div>';
          }).join('') + '</div>'
        : '';

      let bodyHtml = '';

      if (type === 'mcq') {
        bodyHtml = '<div class="fen-quiz-options">' +
          (q.options || []).map(function (opt, oIdx) {
            let cls = 'fen-opt-btn';
            if (qs.answered) {
              if (oIdx === q.answer) cls += ' is-correct';
              else if (oIdx === qs.chosenIdx) cls += ' is-wrong';
            }
            return '<button type="button" class="' + cls + '" data-qkey="' + escapeHtml(keyId) + '" data-mcq-opt="' + oIdx + '"' + (qs.answered ? ' disabled' : '') + '>' + escapeHtml(opt) + '</button>';
          }).join('') +
        '</div>';
      } else if (type === 'tf') {
        const tfOpts = [
          { val: true, label: '✓ Doğru' },
          { val: false, label: '✕ Yanlış' }
        ];
        bodyHtml = '<div class="fen-quiz-options">' +
          tfOpts.map(function (opt) {
            let cls = 'fen-opt-btn';
            if (qs.answered) {
              if (opt.val === q.answer) cls += ' is-correct';
              else if (opt.val === qs.chosenVal) cls += ' is-wrong';
            }
            return '<button type="button" class="' + cls + '" data-qkey="' + escapeHtml(keyId) + '" data-tf-val="' + opt.val + '"' + (qs.answered ? ' disabled' : '') + '>' + opt.label + '</button>';
          }).join('') +
        '</div>';
      } else if (type === 'fill') {
        bodyHtml =
          '<div class="fen-fill-row">' +
            '<input type="text" class="fen-fill-input" data-fill-input="' + escapeHtml(keyId) + '" value="' + escapeHtml(qs.inputValue || '') + '" placeholder="' + escapeHtml(q.placeholder || 'Cevabını buraya yaz...') + '"' + (qs.answered ? ' disabled' : '') + '>' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" data-fill-submit="' + escapeHtml(keyId) + '"' + (qs.answered ? ' disabled' : '') + '>Kontrol Et</button>' +
          '</div>';
      } else if (type === 'match') {
        const pairs = q.pairs || [];
        const rightOrder = deterministicOrder(pairs.length, (weekObj ? weekObj.week : 1) * 13 + qIdx);
        const allPaired = Object.keys(qs.matchPairs).length === pairs.length;

        const leftHtml = pairs.map(function (p, lIdx) {
          const pairedRight = qs.matchPairs[lIdx];
          const isPaired = pairedRight !== undefined;
          let cls = 'fen-match-item';
          if (qs.selectedLeft === lIdx) cls += ' is-selected';
          if (isPaired) cls += ' is-paired';
          if (qs.answered && pairedRight !== lIdx) cls += ' is-wrong';
          return (
            '<button type="button" class="' + cls + '" data-match-left="' + lIdx + '" data-qkey="' + escapeHtml(keyId) + '"' + (qs.answered ? ' disabled' : '') + '>' +
              '<span>' + escapeHtml(p.left) + '</span>' +
              '<span class="fen-match-tag">' + (lIdx + 1) + '</span>' +
            '</button>'
          );
        }).join('');

        const rightHtml = rightOrder.map(function (origIdx) {
          let matchedLeft = null;
          Object.keys(qs.matchPairs).forEach(function (lk) {
            if (qs.matchPairs[lk] === origIdx) matchedLeft = Number(lk);
          });
          let cls = 'fen-match-item';
          if (matchedLeft !== null) cls += ' is-paired';
          if (qs.answered && matchedLeft !== origIdx) cls += ' is-wrong';
          return (
            '<button type="button" class="' + cls + '" data-match-right="' + origIdx + '" data-qkey="' + escapeHtml(keyId) + '"' + (qs.answered ? ' disabled' : '') + '>' +
              '<span>' + escapeHtml(pairs[origIdx].right) + '</span>' +
              (matchedLeft !== null ? '<span class="fen-match-tag">' + (matchedLeft + 1) + '</span>' : '') +
            '</button>'
          );
        }).join('');

        bodyHtml =
          '<p style="margin:0 0 8px;font-size:0.8rem;color:var(--ink-muted);">Soldan bir kavram seç, sonra sağdaki eşleşmesine tıkla.</p>' +
          '<div class="fen-match-grid">' +
            '<div class="fen-match-col">' + leftHtml + '</div>' +
            '<div class="fen-match-col">' + rightHtml + '</div>' +
          '</div>' +
          (!qs.answered
            ? '<div class="fen-action-row" style="margin-top:10px;">' +
                '<button type="button" class="bookmark-pill bookmark-pill--accent" data-match-submit="' + escapeHtml(keyId) + '"' + (allPaired ? '' : ' disabled') + '>Eşleştirmeyi Kontrol Et</button>' +
                '<button type="button" class="bookmark-pill" data-match-clear="' + escapeHtml(keyId) + '">Seçimleri Temizle</button>' +
              '</div>'
            : '');
      }

      let explainHtml = '';
      if (qs.answered) {
        if (qs.isCorrect) {
          explainHtml =
            '<div class="fen-quiz-explain">' +
              '<strong>🌟 Harika, doğru cevap! </strong>' + escapeHtml(q.explain || '') +
            '</div>';
        } else {
          explainHtml =
            '<div class="fen-quiz-explain is-warm-fix">' +
              '<strong>🌱 Sorun değil, birlikte öğrenelim! </strong>' +
              'Doğru cevap: <strong>' + escapeHtml(getCorrectAnswerText(q)) + '</strong>. ' +
              escapeHtml(q.explain || '') +
              (callbacks.isMistakeMode
                ? '<div style="margin-top:6px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">' +
                    '<span style="font-size:0.8rem;">📌 Açıklamayı inceleyip tekrar çözebilirsin; doğru yaptığında kutudan temizlenecek!</span>' +
                    '<button type="button" class="bookmark-pill" data-mistake-retry="' + escapeHtml(keyId) + '">↻ Bu Soruyu Tekrar Dene</button>' +
                  '</div>'
                : '<div style="margin-top:5px;font-size:0.8rem;">📌 Bu soru <strong>Hatalarımı Tekrar Çöz</strong> kutuna ve <strong>Not Defterine</strong> otomatik eklendi.</div>') +
            '</div>';
        }
      }

      const canMoreHints = !qs.answered && qs.hintStep < hints.length;

      return (
        '<div class="fen-quiz-q">' +
          '<div class="fen-quiz-q__head">' +
            '<span class="fen-qtype-badge">' + escapeHtml(getQuestionTypeLabel(type)) + '</span>' +
            (canMoreHints
              ? '<button type="button" class="fen-hint-btn" data-hint-key="' + escapeHtml(keyId) + '">💡 İpucu Al (' + qs.hintStep + '/' + hints.length + ')</button>'
              : (qs.hintStep > 0 && !qs.answered ? '<span class="fen-unit-badge">Tüm ipuçları açıldı</span>' : '')) +
          '</div>' +
          '<h4>' + (callbacks.prefixLabel || ((qIdx + 1) + '. ')) + escapeHtml(q.q) + '</h4>' +
          hintHtml +
          bodyHtml +
          explainHtml +
        '</div>'
      );
    }

    function bindQuestionEvents(container, items, sessionMap, callbacks) {
      // İpucu butonları
      container.querySelectorAll('[data-hint-key]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const keyId = btn.getAttribute('data-hint-key');
          if (sessionMap[keyId]) {
            sessionMap[keyId].hintStep += 1;
            callbacks.rerender();
          }
        });
      });

      // MCQ
      container.querySelectorAll('[data-mcq-opt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const keyId = btn.getAttribute('data-qkey');
          const oIdx = Number(btn.getAttribute('data-mcq-opt'));
          const item = items.find(function (it) { return it.keyId === keyId; });
          if (!item) return;
          const qs = sessionMap[keyId];
          qs.answered = true;
          qs.chosenIdx = oIdx;
          qs.isCorrect = oIdx === item.q.answer;
          qs.userLabel = item.q.options[oIdx] || '';
          callbacks.onAnswer(item, qs);
        });
      });

      // TF
      container.querySelectorAll('[data-tf-val]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const keyId = btn.getAttribute('data-qkey');
          const val = btn.getAttribute('data-tf-val') === 'true';
          const item = items.find(function (it) { return it.keyId === keyId; });
          if (!item) return;
          const qs = sessionMap[keyId];
          qs.answered = true;
          qs.chosenVal = val;
          qs.isCorrect = val === item.q.answer;
          qs.userLabel = val ? 'Doğru' : 'Yanlış';
          callbacks.onAnswer(item, qs);
        });
      });

      // FILL
      container.querySelectorAll('[data-fill-submit]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const keyId = btn.getAttribute('data-fill-submit');
          const inputEl = container.querySelector('[data-fill-input="' + keyId + '"]');
          const item = items.find(function (it) { return it.keyId === keyId; });
          if (!item || !inputEl) return;
          const rawVal = inputEl.value.trim();
          if (!rawVal) {
            showToast('Lütfen boşluğa cevabını yaz.');
            inputEl.focus();
            return;
          }
          const normUser = Gamify.normalizeTrText(rawVal);
          const accepted = Array.isArray(item.q.accepted) ? item.q.accepted : [item.q.accepted];
          const isMatch = accepted.some(function (acc) {
            return Gamify.normalizeTrText(acc) === normUser;
          });
          const qs = sessionMap[keyId];
          qs.answered = true;
          qs.inputValue = rawVal;
          qs.isCorrect = isMatch;
          qs.userLabel = rawVal;
          callbacks.onAnswer(item, qs);
        });
      });

      container.querySelectorAll('[data-fill-input]').forEach(function (inp) {
        inp.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') {
            e.preventDefault();
            const keyId = inp.getAttribute('data-fill-input');
            const submitBtn = container.querySelector('[data-fill-submit="' + keyId + '"]');
            if (submitBtn) submitBtn.click();
          }
        });
      });

      // MATCH
      container.querySelectorAll('[data-match-left]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const keyId = btn.getAttribute('data-qkey');
          const lIdx = Number(btn.getAttribute('data-match-left'));
          const qs = sessionMap[keyId];
          if (!qs || qs.answered) return;
          qs.selectedLeft = (qs.selectedLeft === lIdx) ? null : lIdx;
          callbacks.rerender();
        });
      });

      container.querySelectorAll('[data-match-right]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const keyId = btn.getAttribute('data-qkey');
          const rOrigIdx = Number(btn.getAttribute('data-match-right'));
          const qs = sessionMap[keyId];
          if (!qs || qs.answered) return;
          if (qs.selectedLeft === null) {
            showToast('Önce sol sütundan bir kavram seç!');
            return;
          }
          // Aynı sağ öğeye bağlı eski eşleştirmeyi temizle
          Object.keys(qs.matchPairs).forEach(function (lk) {
            if (qs.matchPairs[lk] === rOrigIdx) delete qs.matchPairs[lk];
          });
          qs.matchPairs[qs.selectedLeft] = rOrigIdx;
          qs.selectedLeft = null;
          callbacks.rerender();
        });
      });

      container.querySelectorAll('[data-match-clear]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const keyId = btn.getAttribute('data-match-clear');
          const qs = sessionMap[keyId];
          if (!qs || qs.answered) return;
          qs.matchPairs = {};
          qs.selectedLeft = null;
          callbacks.rerender();
        });
      });

      container.querySelectorAll('[data-match-submit]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const keyId = btn.getAttribute('data-match-submit');
          const item = items.find(function (it) { return it.keyId === keyId; });
          const qs = sessionMap[keyId];
          if (!item || !qs) return;
          const pairs = item.q.pairs || [];
          const allCorrect = pairs.every(function (p, lIdx) {
            const chosenIdx = qs.matchPairs[lIdx];
            if (chosenIdx === lIdx) return true;
            const chosenPair = pairs[chosenIdx];
            return Boolean(chosenPair && Gamify.normalizeTrText(chosenPair.right) === Gamify.normalizeTrText(p.right));
          });
          qs.answered = true;
          qs.isCorrect = allCorrect;
          qs.userLabel = pairs.map(function (p, lIdx) {
            const chosenR = pairs[qs.matchPairs[lIdx]];
            return p.left + ' → ' + (chosenR ? chosenR.right : '?');
          }).join(' | ');
          callbacks.onAnswer(item, qs);
        });
      });
    }

    // ==================== UYGULAMALI DENEY ARAYÜZÜ ====================
    function renderEclipseSimulatorHtml(prefix) {
      return (
        '<div class="fen-lab-box">' +
          '<h4>🌓 Canlı Deney: Tutulma Hizası Simülatörü</h4>' +
          '<div class="fen-lab-controls">' +
            '<label>Ay Evresi' +
              '<select id="' + prefix + '-eclipse-phase" class="fen-input">' +
                '<option value="new">Yeni Ay (Güneş – Ay – Dünya)</option>' +
                '<option value="full">Dolunay (Güneş – Dünya – Ay)</option>' +
              '</select>' +
            '</label>' +
            '<label>Ay Yörünge Eğikliği (~5°)' +
              '<select id="' + prefix + '-eclipse-tilt" class="fen-input">' +
                '<option value="aligned">Aynı Doğrultuda (0° hizalı)</option>' +
                '<option value="tilted">Eğik (Gölge üstten/alttan geçer)</option>' +
              '</select>' +
            '</label>' +
          '</div>' +
          '<div class="fen-lab-result" id="' + prefix + '-eclipse-out"></div>' +
        '</div>'
      );
    }

    function renderForceSimulatorHtml(prefix) {
      return (
        '<div class="fen-lab-box">' +
          '<h4>⚖️ Canlı Deney: Bileşke Kuvvet &amp; Sürat Laboratuvarı</h4>' +
          '<div class="fen-lab-controls">' +
            '<label>Batı Kuvveti (N) <input type="number" id="' + prefix + '-f-west" class="fen-input" value="15" min="0" max="200"></label>' +
            '<label>Doğu Kuvveti (N) <input type="number" id="' + prefix + '-f-east" class="fen-input" value="25" min="0" max="200"></label>' +
            '<label>Alınan Yol (m) <input type="number" id="' + prefix + '-dist" class="fen-input" value="120" min="0" max="5000"></label>' +
            '<label>Geçen Zaman (s) <input type="number" id="' + prefix + '-time" class="fen-input" value="10" min="1" max="1000"></label>' +
          '</div>' +
          '<div class="fen-lab-result" id="' + prefix + '-force-out"></div>' +
        '</div>'
      );
    }

    function bindSimulators(prefix) {
      const phaseEl = document.getElementById(prefix + '-eclipse-phase');
      const tiltEl = document.getElementById(prefix + '-eclipse-tilt');
      const eclOut = document.getElementById(prefix + '-eclipse-out');
      if (phaseEl && tiltEl && eclOut) {
        const updEcl = function () {
          if (tiltEl.value === 'tilted') {
            eclOut.textContent = 'Tutulma Olmaz: Ay’ın ~5°’lik yörünge eğikliği nedeniyle gölge diğer gök cisminin üzerine düşmez.';
          } else {
            eclOut.textContent = phaseEl.value === 'new'
              ? '☀️ Güneş Tutulması! Gündüz vakti Ay’ın gölgesi Dünya’daki dar bir şeride düşer.'
              : '🌕 Ay Tutulması! Gece tarafında Dünya’nın geniş gölgesi Ay’ı örter.';
          }
        };
        phaseEl.addEventListener('change', updEcl);
        tiltEl.addEventListener('change', updEcl);
        updEcl();
      }

      const fwEl = document.getElementById(prefix + '-f-west');
      const feEl = document.getElementById(prefix + '-f-east');
      const distEl = document.getElementById(prefix + '-dist');
      const timeEl = document.getElementById(prefix + '-time');
      const fOut = document.getElementById(prefix + '-force-out');
      if (fwEl && feEl && distEl && timeEl && fOut) {
        const updForce = function () {
          const fw = Number(fwEl.value) || 0;
          const fe = Number(feEl.value) || 0;
          const dist = Number(distEl.value) || 0;
          const time = Math.max(1, Number(timeEl.value) || 1);
          const diff = Math.abs(fe - fw);
          const dir = fe === fw
            ? 'Dengelenmiş Kuvvet (R = 0 N)'
            : (fe > fw ? diff + ' N Doğu (Dengelenmemiş)' : diff + ' N Batı (Dengelenmemiş)');
          const speed = (dist / time).toFixed(1);
          fOut.innerHTML = 'Bileşke Kuvvet: ' + dir + '<br>Sabit Sürat: v = ' + dist + ' / ' + time + ' = ' + speed + ' m/s';
        };
        [fwEl, feEl, distEl, timeEl].forEach(function (el) { el.addEventListener('input', updForce); });
        updForce();
      }
    }

    // ==================== GÖRÜNÜM 1: HAFTALIK ÖĞRENME DÖNGÜSÜ ====================
    function renderWeekView() {
      clearActiveStageLoops();
      if (!viewWeekEl) return;
      const w = getWeekByNumber(state.activeWeek);
      if (!w) return;

      const access = Gamify.getWeekAccessStatus(state, w.week);
      const wp = Gamify.ensureWeekProgress(state, w.week);
      const bd = Gamify.computeWeekBreakdown(state, w.week);

      // Demo Modu kapalıyken (Gerçek Öğrenci Akışı) kilitli bir haftadaysa bilgilendirme ekranı göster
      if (access === 'locked') {
        let frontierWeek = 1;
        for (let i = 1; i <= 36; i++) {
          if ((state.completedWeeks || []).indexOf(i) < 0) {
            frontierWeek = i;
            break;
          }
        }
        viewWeekEl.innerHTML =
          '<article class="fen-card">' +
            '<div class="fen-preview-banner">' +
              '<strong>🔒 Gerçek Öğrenci Akışı Aktif!</strong> ' +
              w.week + '. hafta şu an kilitli. Önce <strong>' + frontierWeek + '. haftayı %100 tamamlayarak</strong> anahtarlarla ilerleyebilir veya inceleme için <strong>Demo Modu</strong>’nu açabilirsin.' +
            '</div>' +
            '<div class="fen-unit-header">' +
              '<div>' +
                '<h2>' + w.week + '. Hafta: ' + escapeHtml(w.topic) + '</h2>' +
                '<p>' + w.term + '. Dönem • ' + escapeHtml(w.dateRange) + ' • ' + escapeHtml(w.unitName) + '</p>' +
              '</div>' +
              '<span class="fen-unit-badge">🔒 Kilitli</span>' +
            '</div>' +
            '<div class="fen-action-row">' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-go-frontier">▶ Aktif Haftaya Git (' + frontierWeek + '. Hafta)</button>' +
              '<button type="button" class="bookmark-pill" id="btn-unlock-free">🧪 Demo Modu’nu Aç (Tüm Haftalar)</button>' +
            '</div>' +
          '</article>';

        const goFrontBtn = document.getElementById('btn-go-frontier');
        if (goFrontBtn) {
          goFrontBtn.addEventListener('click', function () {
            state.activeWeek = frontierWeek;
            Adapter.saveState(state);
            renderAll();
          });
        }
        const freeBtn = document.getElementById('btn-unlock-free');
        if (freeBtn) {
          freeBtn.addEventListener('click', function () {
            state.sequentialLockMode = false;
            Adapter.saveState(state);
            syncDemoModeUi();
            showToast('🧪 Demo Modu AÇIK: Sunum ve inceleme için tüm 36 hafta açıldı!');
            renderAll();
          });
        }
        return;
      }

      // Eğer "+1 Ön İzlemeye Açık" haftadaysa yalnızca konu ön izlemesi açık, test & deney anahtar bekler
      if (access === 'preview') {
        const outcomesHtml = (w.outcomes || []).map(function (o) {
          return '<div class="fen-outcome-item"><span class="fen-outcome-code">' + escapeHtml(o.code) + '</span>' + escapeHtml(o.text) + '</div>';
        }).join('');

        viewWeekEl.innerHTML =
          '<article class="fen-card">' +
            '<div class="fen-preview-banner">' +
              '<strong>👁️ Ön İzlemeye Açık Hafta!</strong> ' +
              w.week + '. haftanın konu özetine dersten önce göz atabilirsin. Bilgi kartları, uygulamalı deney ve bölüm sonu soruları için <strong>' + (w.week - 1) + '. haftayı %100 tamamlayıp 🔑 Anahtar</strong> kazanman yeterli!' +
            '</div>' +
            '<div class="fen-unit-header">' +
              '<div>' +
                '<h2>' + w.week + '. Hafta Ön İzleme: ' + escapeHtml(w.topic) + '</h2>' +
                '<p>' + w.term + '. Dönem • ' + escapeHtml(w.dateRange) + ' • ' + escapeHtml(w.unitName) + '</p>' +
              '</div>' +
              '<span class="fen-unit-badge">🔑 Anahtar Bekliyor</span>' +
            '</div>' +
            '<div class="fen-outcomes">' + outcomesHtml + '</div>' +
            '<p style="margin-top:0;"><strong>Konu Özeti:</strong> ' + escapeHtml(w.summary) + '</p>' +
            '<div class="fen-action-row">' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-go-prev-active">&larr; ' + (w.week - 1) + '. Haftaya Dön ve Anahtar Kazan</button>' +
            '</div>' +
          '</article>';

        const backBtn = document.getElementById('btn-go-prev-active');
        if (backBtn) {
          backBtn.addEventListener('click', function () {
            state.activeWeek = Math.max(1, w.week - 1);
            Adapter.saveState(state);
            renderAll();
          });
        }
        return;
      }

      const activePhase = state.activePhase || 'recall';
      const activeCoreTab = state.activeCoreTab || 'lesson';

      // Kahraman Dolan Deney Tüpü + 3 Parçalı %25 / %50 / %25 Seçici
      const heroHtml =
        '<section class="fen-flask-hero" aria-label="Haftalık tamamlanma göstergesi">' +
          '<div class="fen-flask-col">' +
            '<div class="fen-flask-pct-top">%' + bd.totalPct + '</div>' +
            '<div class="fen-flask-pct-label">Haftalık Doluluk</div>' +
            buildFlaskSvg(bd.totalPct) +
          '</div>' +
          '<div class="fen-hero-info">' +
            '<h2>' + w.week + '. Hafta: ' + escapeHtml(w.topic) + '</h2>' +
            '<p class="fen-hero-meta">' + w.term + '. Dönem • ' + escapeHtml(w.dateRange) + ' • ' + escapeHtml(w.unitName) + '</p>' +
            '<div class="fen-cycle-grid" role="tablist" aria-label="Haftalık 3 aşamalı döngü">' +
              '<button type="button" class="fen-phase-btn' + (activePhase === 'recall' ? ' is-active' : '') + (wp.recallDone ? ' is-done' : '') + '" data-phase="recall">' +
                '<span class="fen-phase-btn__top"><span>🔄 1. Aşama</span><span class="fen-phase-btn__pct">' + (wp.recallDone ? '%25 ✓' : '%0 / %25') + '</span></span>' +
                '<span class="fen-phase-btn__title">Geçmiş Haftayı Hatırla</span>' +
                '<span class="fen-phase-btn__sub">' + (w.week === 1 ? '5. Sınıf ısınma kartları' : (w.week - 1) + '. hafta çevirmeli kartlar') + '</span>' +
              '</button>' +
              '<button type="button" class="fen-phase-btn' + (activePhase === 'core' ? ' is-active' : '') + (bd.coreDone ? ' is-done' : '') + '" data-phase="core">' +
                '<span class="fen-phase-btn__top"><span>🚀 2. Aşama</span><span class="fen-phase-btn__pct">%' + bd.corePct + ' / %50</span></span>' +
                '<span class="fen-phase-btn__title">Bu Haftanın Görevi</span>' +
                '<span class="fen-phase-btn__sub">Konu • Kartlar • Deney • Sorular</span>' +
              '</button>' +
              '<button type="button" class="fen-phase-btn' + (activePhase === 'preview' ? ' is-active' : '') + (wp.previewDone ? ' is-done' : '') + '" data-phase="preview">' +
                '<span class="fen-phase-btn__top"><span>🔭 3. Aşama</span><span class="fen-phase-btn__pct">' + (wp.previewDone ? '%25 ✓' : '%0 / %25') + '</span></span>' +
                '<span class="fen-phase-btn__title">Gelecek Haftaya Ön Bakış</span>' +
                '<span class="fen-phase-btn__sub">' + (w.week === 36 ? 'Yıl sonu genel özet' : (w.week + 1) + '. hafta ön hazırlık') + '</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</section>' +
        '<div id="fen-phase-stage"></div>';

      viewWeekEl.innerHTML = heroHtml;

      viewWeekEl.querySelectorAll('[data-phase]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.activePhase = btn.getAttribute('data-phase');
          Adapter.saveState(state);
          playFlipSound();
          renderWeekView();
        });
      });

      const stageEl = document.getElementById('fen-phase-stage');
      if (!stageEl) return;

      // ---------- AŞAMA 1: %25 GEÇMİŞ HAFTAYI HATIRLA ----------
      if (activePhase === 'recall') {
        const isFirstWeek = w.week === 1;
        const prevWeek = isFirstWeek ? null : getWeekByNumber(w.week - 1);
        const recallCards = isFirstWeek ? warmupCards : getWeekCards(prevWeek);

        stageEl.innerHTML =
          '<article class="fen-card">' +
            '<div class="fen-unit-header">' +
              '<div>' +
                '<h3>🔄 %25 — Geçmiş Haftayı Hatırla</h3>' +
                '<p>' + (isFirstWeek
                  ? '6. sınıfa keyifli bir başlangıç! 5. sınıf Fen Bilimleri ısınma kartlarını çevirerek başla.'
                  : 'Geçen haftanın (' + prevWeek.week + '. Hafta — ' + escapeHtml(prevWeek.topic) + ') çevirmeli kartlarını hızla hatırla.') + '</p>' +
              '</div>' +
              '<span class="fen-unit-badge ' + (wp.recallDone ? 'fen-unit-badge--ready' : '') + '">' + (wp.recallDone ? '✓ %25 Tamamlandı' : 'Bekliyor (%25)') + '</span>' +
            '</div>' +
            '<div id="fen-recall-deck"></div>' +
          '</article>';

        const deckContainer = document.getElementById('fen-recall-deck');
        renderFlashcardDeck(deckContainer, {
          deckKey: 'recall_w' + w.week,
          cards: recallCards,
          frontTag: isFirstWeek ? '5. Sınıf Isınma' : (prevWeek.week + '. Hafta Tekrar'),
          nextActionLabel: '🚀 2. Aşamaya Geç: Bu Haftanın Görevi →',
          onNextAction: function () {
            state.activePhase = 'core';
            Adapter.saveState(state);
            renderWeekView();
          },
          onComplete: function () {
            const events = Gamify.markWeekStep(state, w.week, 'recall', weeks, units);
            announceStepEvents(events, '🎉 Geçmiş haftayı hatırladın! Deney tüpüne +%25 doldu (+25 XP)!');
            renderGamifyStrip();
            renderRoadmap();
            renderWeekView();
          }
        });
        return;
      }

      // ---------- AŞAMA 3: %25 GELECEK HAFTAYA ÖN BAKIŞ ----------
      if (activePhase === 'preview') {
        const isLastWeek = w.week >= 36;
        const nextW = isLastWeek ? null : getWeekByNumber(w.week + 1);

        let previewBody = '';
        if (isLastWeek) {
          const allUnitsHtml = units.map(function (u) {
            return '<li><strong>' + u.number + '. Ünite:</strong> ' + escapeHtml(u.title) + ' (Hafta ' + u.weeks[0] + '–' + u.weeks[1] + ')</li>';
          }).join('');
          previewBody =
            '<div class="fen-unit-header">' +
              '<div>' +
                '<h3>🎓 %25 — Yıl Sonu Genel Özet (36. Hafta)</h3>' +
                '<p>6. sınıf boyunca 7 ünitede yaptığın tüm bilimsel yolculuğun özeti!</p>' +
              '</div>' +
              '<span class="fen-unit-badge ' + (wp.previewDone ? 'fen-unit-badge--ready' : '') + '">' + (wp.previewDone ? '✓ %25 Tamamlandı' : 'Bekliyor (%25)') + '</span>' +
            '</div>' +
            '<div class="fen-outcomes"><ul style="margin:0;padding-left:18px;">' + allUnitsHtml + '</ul></div>' +
            '<p>Güneş Sistemi’nden kuvvet ve harekete, canlılarda sistemlerden ışık, madde, elektrik ve sürdürülebilir yaşama kadar 6. sınıf Fen Bilimleri yolculuğunu tamamladın!</p>';
        } else {
          const nextOutcomes = (nextW.outcomes || []).map(function (o) {
            return '<div class="fen-outcome-item"><span class="fen-outcome-code">' + escapeHtml(o.code) + '</span>' + escapeHtml(o.text) + '</div>';
          }).join('');
          previewBody =
            '<div class="fen-unit-header">' +
              '<div>' +
                '<h3>🔭 %25 — Gelecek Haftaya Ön Bakış: ' + nextW.week + '. Hafta</h3>' +
                '<p>' + escapeHtml(nextW.topic) + ' • ' + escapeHtml(nextW.dateRange) + ' • ' + escapeHtml(nextW.unitName) + '</p>' +
              '</div>' +
              '<span class="fen-unit-badge ' + (wp.previewDone ? 'fen-unit-badge--ready' : '') + '">' + (wp.previewDone ? '✓ %25 Tamamlandı' : 'Bekliyor (%25)') + '</span>' +
            '</div>' +
            '<div class="fen-preview-banner">💡 <strong>Neden Ön Bakış?</strong> Derse gitmeden önce gelecek haftanın konusuna 1 dakika göz atmak derste çok daha rahat anlamanı sağlar!</div>' +
            '<div class="fen-outcomes">' + nextOutcomes + '</div>' +
            '<div class="fen-qa-item"><strong>📌 Gelecek Haftanın Konu Özeti:</strong><p>' + escapeHtml(nextW.summary) + '</p></div>';
        }

        stageEl.innerHTML =
          '<article class="fen-card">' +
            previewBody +
            '<div class="fen-action-row">' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-complete-preview">' +
                (wp.previewDone ? '✓ Ön İzleme Tamamlandı (%25)' : '✓ Ön İzlemeyi Tamamladım (+%25)') +
              '</button>' +
            '</div>' +
          '</article>';

        const prevDoneBtn = document.getElementById('btn-complete-preview');
        if (prevDoneBtn) {
          prevDoneBtn.addEventListener('click', function () {
            const events = Gamify.markWeekStep(state, w.week, 'preview', weeks, units);
            announceStepEvents(events, '🔭 Ön izleme tamamlandı! Deney tüpüne +%25 doldu (+25 XP)!');
            playFlipSound();
            renderAll();
          });
        }
        return;
      }

      // ---------- AŞAMA 2: %50 BU HAFTANIN GÖREVİ ----------
      stageEl.innerHTML =
        '<article class="fen-card">' +
          '<div class="fen-subtabs" role="tablist" aria-label="Bu haftanın görev alt sekmeleri">' +
            '<button type="button" class="fen-subtab-btn' + (activeCoreTab === 'lesson' ? ' is-active' : '') + '" data-core-tab="lesson">' +
              '📖 Mikro Konu <span class="fen-subtab-check">' + (wp.coreLessonDone ? '✓' : '+%15') + '</span>' +
            '</button>' +
            '<button type="button" class="fen-subtab-btn' + (activeCoreTab === 'cards' ? ' is-active' : '') + '" data-core-tab="cards">' +
              '🃏 Bilgi Kartları <span class="fen-subtab-check">' + (wp.coreCardsDone ? '✓' : '+%15') + '</span>' +
            '</button>' +
            '<button type="button" class="fen-subtab-btn' + (activeCoreTab === 'experiment' ? ' is-active' : '') + '" data-core-tab="experiment">' +
              '🔬 Uygulamalı Deney' +
            '</button>' +
            '<button type="button" class="fen-subtab-btn' + (activeCoreTab === 'quiz' ? ' is-active' : '') + '" data-core-tab="quiz">' +
              '📝 Bölüm Sonu Soruları <span class="fen-subtab-check">' + (wp.coreQuizDone ? '✓' : '+%20') + '</span>' +
            '</button>' +
          '</div>' +
          '<div id="fen-core-stage"></div>' +
        '</article>';

      stageEl.querySelectorAll('[data-core-tab]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.activeCoreTab = btn.getAttribute('data-core-tab');
          Adapter.saveState(state);
          playFlipSound();
          renderWeekView();
        });
      });

      const coreStage = document.getElementById('fen-core-stage');
      if (!coreStage) return;

      // (a) Mikro Konu Anlatımı + Canlı Animasyon Yuvası
      if (activeCoreTab === 'lesson') {
        const outcomesHtml = (w.outcomes || []).map(function (o) {
          return '<div class="fen-outcome-item"><span class="fen-outcome-code">' + escapeHtml(o.code) + '</span>' + escapeHtml(o.text) + '</div>';
        }).join('');

        let richHtml = '';
        if (w.rich) {
          const causesHtml = (w.causes || []).map(function (c) {
            return (
              '<div class="fen-cause-row">' +
                '<div class="fen-cause-step"><strong>Neden / Koşul</strong>' + escapeHtml(c.cause) + '</div>' +
                '<div class="fen-cause-arrow" aria-hidden="true">→</div>' +
                '<div class="fen-cause-step"><strong>Süreç / Etki</strong>' + escapeHtml(c.process) + '</div>' +
                '<div class="fen-cause-arrow" aria-hidden="true">→</div>' +
                '<div class="fen-cause-step"><strong>Sonuç</strong>' + escapeHtml(c.effect) + '</div>' +
              '</div>'
            );
          }).join('');

          const qaHtml = (w.qa || []).map(function (item) {
            return (
              '<details class="fen-qa-item">' +
                '<summary>❓ ' + escapeHtml(item.q) + '</summary>' +
                '<p>' + escapeHtml(item.a) + '</p>' +
              '</details>'
            );
          }).join('');

          const scientistsHtml = (w.scientists && w.scientists.length > 0)
            ? '<h4 style="margin:16px 0 6px;font-family:var(--font-book);">🌟 Çağını Aşanlar (Bilim İnsanları)</h4>' +
              '<div class="u1-scientists-grid">' +
                w.scientists.map(function (sc) {
                  return (
                    '<div class="u1-scientist-card">' +
                      '<div class="u1-scientist-era">' + escapeHtml(sc.era) + '</div>' +
                      '<h5 class="u1-scientist-name">' + escapeHtml(sc.name) + '</h5>' +
                      '<p class="u1-scientist-note">' + escapeHtml(sc.note) + '</p>' +
                    '</div>'
                  );
                }).join('') +
              '</div>'
            : '';

          const sectionsHtml = (w.sections && w.sections.length > 0)
            ? '<div class="d1-sections-grid">' +
                w.sections.map(function (sec) {
                  const bullets = (sec.bullets || []).map(function (b) {
                    return '<li>' + escapeHtml(b) + '</li>';
                  }).join('');
                  return (
                    '<div class="d1-lesson-card">' +
                      '<h4>' + escapeHtml(sec.title) + '</h4>' +
                      (sec.text ? '<p>' + escapeHtml(sec.text) + '</p>' : '') +
                      (bullets ? '<ul>' + bullets + '</ul>' : '') +
                    '</div>'
                  );
                }).join('') +
              '</div>'
            : '';

          const bridgeHtml = w.bridgeStation
            ? '<div class="d1-bridge-box">' +
                '<h4>🌉 ' + escapeHtml(w.bridgeStation.title) + '</h4>' +
                '<p>' + escapeHtml(w.bridgeStation.text) + '</p>' +
              '</div>'
            : '';

          const hasLiveVisual = Boolean(
            (global.FenDonem1U12 && w.week <= 9) ||
            (global.FenDonem1U34 && w.week >= 10 && w.week <= 18) ||
            (global.FenDonem2U5 && w.week >= 19 && w.week <= 25) ||
            (global.FenDonem2U67 && w.week >= 26 && w.week <= 36) ||
            (global.FenUnit1Uzay && w.week <= 3)
          );

          richHtml =
            sectionsHtml +
            bridgeHtml +
            '<h4 style="margin:14px 0 6px;font-family:var(--font-book);">Neden – Sonuç Zinciri</h4>' +
            '<div class="fen-cause-grid">' + causesHtml + '</div>' +
            (!hasLiveVisual && w.svg ? '<div class="fen-diagram-box">' + w.svg + '<p class="fen-diagram-caption">' + escapeHtml(w.svgCaption) + '</p></div>' : '') +
            '<h4 style="margin:16px 0 6px;font-family:var(--font-book);">Soru – Cevap (Merak Kutusu)</h4>' +
            '<div class="fen-qa-list">' + qaHtml + '</div>' +
            scientistsHtml;
        } else {
          richHtml =
            '<div class="fen-qa-item" style="margin-top:10px;">' +
              '<strong>📌 Mikro Konu Özeti:</strong>' +
              '<p>' + escapeHtml(w.summary) + '</p>' +
            '</div>';
        }

        const hasLiveAnim = Boolean(
          (global.FenDonem1U12 && w.week <= 9) ||
          (global.FenDonem1U34 && w.week >= 10 && w.week <= 18) ||
          (global.FenDonem2U5 && w.week >= 19 && w.week <= 25) ||
          (global.FenDonem2U67 && w.week >= 26 && w.week <= 36) ||
          (global.FenUnit1Uzay && w.week <= 3)
        );

        coreStage.innerHTML =
          '<div class="fen-outcomes">' + outcomesHtml + '</div>' +
          (w.rich ? '<p style="margin-top:0;">' + escapeHtml(w.summary) + '</p>' : '') +
          // Canlı animasyon / etkileşimli görsel sahne yuvası
          '<div class="fen-anim-stage" data-anim-week="' + w.week + '">' +
            '<div class="fen-stage-head">' +
              '<h4 class="fen-stage-title">🎬 ' + (hasLiveAnim ? 'Etkileşimli Görsel &amp; Animasyon Sahnesi' : 'Canlı Animasyon Sahnesi') + ' (Hafta ' + w.week + ')</h4>' +
              '<span class="fen-unit-badge ' + (hasLiveAnim ? 'fen-unit-badge--ready' : '') + '">' + (hasLiveAnim ? 'MEB 2025 Canlı Sahne' : 'Görsel Sahne Yuvası') + '</span>' +
            '</div>' +
            '<div class="fen-stage-slot' + (hasLiveAnim ? ' is-live-stage' : '') + '" id="fen-anim-slot-' + w.week + '">' +
              '<strong>' + escapeHtml(w.topic) + '</strong> için etkileşimli canlı animasyon bu sahneye bağlanmaya hazırdır.' +
            '</div>' +
          '</div>' +
          richHtml +
          '<div class="fen-action-row">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-core-lesson-done">' +
              (wp.coreLessonDone ? '✓ Mikro Konu Tamamlandı (+%15)' : '✓ Mikro Konuyu Anladım (+%15)') +
            '</button>' +
            '<button type="button" class="bookmark-pill" id="btn-save-week-note">📝 Özeti Notlarıma Ekle</button>' +
            '<button type="button" class="bookmark-pill" id="btn-go-core-cards">🃏 Bilgi Kartlarına Geç →</button>' +
          '</div>';

        if (hasLiveAnim) {
          const animSlot = document.getElementById('fen-anim-slot-' + w.week);
          if (global.FenDonem1U12 && w.week <= 9) {
            global.FenDonem1U12.mountAnimForWeek(w.week, animSlot);
          } else if (global.FenDonem1U34 && w.week >= 10 && w.week <= 18) {
            global.FenDonem1U34.mountAnimForWeek(w.week, animSlot);
          } else if (global.FenDonem2U5 && w.week >= 19 && w.week <= 25) {
            global.FenDonem2U5.mountAnimForWeek(w.week, animSlot);
          } else if (global.FenDonem2U67 && w.week >= 26 && w.week <= 36) {
            global.FenDonem2U67.mountAnimForWeek(w.week, animSlot);
          } else if (global.FenUnit1Uzay && w.week <= 3) {
            global.FenUnit1Uzay.mountAnimForWeek(w.week, animSlot);
          }
        }

        const lessonDoneBtn = document.getElementById('btn-core-lesson-done');
        if (lessonDoneBtn) {
          lessonDoneBtn.addEventListener('click', function () {
            const events = Gamify.markWeekStep(state, w.week, 'coreLesson', weeks, units);
            announceStepEvents(events, '📖 Harika! Mikro konu tamamlandı, deney tüpü doluyor!');
            renderAll();
          });
        }

        const noteBtn = document.getElementById('btn-save-week-note');
        if (noteBtn) {
          noteBtn.addEventListener('click', function () {
            const unitNumMatch = (w.unitName || '').match(/^(\d+)\.\s*Ünite/);
            const unitLabel = unitNumMatch ? unitNumMatch[1] + '. Ünite' : 'Genel';
            const outcomeText = (w.outcomes || []).map(function (o) { return o.code + ': ' + o.text; }).join('\n');
            Adapter.saveNote({
              title: w.week + '. Hafta — ' + w.topic,
              content: w.summary + '\n\nKazanımlar:\n' + outcomeText,
              meta: { unit: unitLabel, tag: 'Neden-Sonuç', isMistakeNote: false }
            });
            updateNotesCount();
            showToast('Hafta özeti Fen Notlarıma kaydedildi! 📝');
          });
        }

        const goCardsBtn = document.getElementById('btn-go-core-cards');
        if (goCardsBtn) {
          goCardsBtn.addEventListener('click', function () {
            state.activeCoreTab = 'cards';
            Adapter.saveState(state);
            renderWeekView();
          });
        }
        return;
      }

      // (b) Bu Haftanın Çevirmeli Bilgi Kartları
      if (activeCoreTab === 'cards') {
        const weekCards = getWeekCards(w);
        coreStage.innerHTML =
          '<div class="fen-unit-header">' +
            '<div>' +
              '<h3>🃏 ' + w.week + '. Hafta Çevirmeli Bilgi Kartları</h3>' +
              '<p>Ön yüzü oku, kartı çevir ve <strong>Bunu Bildim ✓</strong> veya <strong>Tekrar Sor ↻</strong> seç!</p>' +
            '</div>' +
            '<span class="fen-unit-badge ' + (wp.coreCardsDone ? 'fen-unit-badge--ready' : '') + '">' + (wp.coreCardsDone ? '✓ +%15 Tamamlandı' : weekCards.length + ' Kart') + '</span>' +
          '</div>' +
          '<div id="fen-core-deck"></div>';

        renderFlashcardDeck(document.getElementById('fen-core-deck'), {
          deckKey: 'core_w' + w.week,
          cards: weekCards,
          frontTag: w.week + '. Hafta Kavram Kartı',
          nextActionLabel: '📝 Bölüm Sonu Sorularına Geç →',
          onNextAction: function () {
            state.activeCoreTab = 'quiz';
            Adapter.saveState(state);
            renderWeekView();
          },
          onComplete: function () {
            const events = Gamify.markWeekStep(state, w.week, 'coreCards', weeks, units);
            announceStepEvents(events, '🃏 Bu haftanın tüm kartlarını bitirdin! Deney tüpüne +%15 eklendi!');
            renderGamifyStrip();
            renderRoadmap();
            renderWeekView();
          }
        });
        return;
      }

      // (c) Uygulamalı Deney Arayüzü
      if (activeCoreTab === 'experiment') {
        const hasDedicatedLab = Boolean(
          (global.FenDonem1U12 && w.week <= 9) ||
          (global.FenDonem1U34 && w.week >= 10 && w.week <= 18) ||
          (global.FenDonem2U5 && w.week >= 19 && w.week <= 25) ||
          (global.FenDonem2U67 && w.week >= 26 && w.week <= 36)
        );

        if (hasDedicatedLab) {
          coreStage.innerHTML =
            '<div class="fen-experiment-stage" data-experiment-week="' + w.week + '">' +
              '<div class="fen-stage-head">' +
                '<h4 class="fen-stage-title">🔬 Uygulamalı Deney Arayüzü — ' + w.week + '. Hafta</h4>' +
                '<span class="fen-unit-badge fen-unit-badge--ready">' + escapeHtml(w.unitName) + '</span>' +
              '</div>' +
              '<div id="fen-unit1-exp-body"></div>' +
            '</div>';

          const labOpts = {
            completedLabs: state.completedLabs || [],
            onLabComplete: function (info) {
              const res = Gamify.completeLab(state, info.labId, info.xp, weeks, units);
              if (res.newBadges && res.newBadges.length > 0) {
                const nb = res.newBadges[0];
                showToast('🏅 Yeni Rozet Kazandın: ' + nb.icon + ' ' + nb.name + '! (+' + res.xpGained + ' XP)');
              } else if (res.firstTime) {
                showToast('🎉 ' + info.label + ' tamamlandı! +' + res.xpGained + ' XP kazandın!');
              } else {
                showToast('🌟 ' + info.label + ' tekrar başarıyla tamamlandı!');
              }
              renderGamifyStrip();
            }
          };

          if (w.week <= 9 && global.FenDonem1U12) {
            global.FenDonem1U12.mountExperimentForWeek(w.week, document.getElementById('fen-unit1-exp-body'), labOpts);
          } else if (w.week >= 10 && w.week <= 18 && global.FenDonem1U34) {
            global.FenDonem1U34.mountExperimentForWeek(w.week, document.getElementById('fen-unit1-exp-body'), labOpts);
          } else if (w.week >= 19 && w.week <= 25 && global.FenDonem2U5) {
            global.FenDonem2U5.mountExperimentForWeek(w.week, document.getElementById('fen-unit1-exp-body'), labOpts);
          } else if (w.week >= 26 && w.week <= 36 && global.FenDonem2U67) {
            global.FenDonem2U67.mountExperimentForWeek(w.week, document.getElementById('fen-unit1-exp-body'), labOpts);
          }
          return;
        }

        let expContent = '';
        if (w.week <= 7) {
          expContent = renderForceSimulatorHtml('exp-w' + w.week);
        } else {
          expContent =
            '<div class="fen-stage-slot" id="fen-exp-slot-' + w.week + '">' +
              '<strong>🧪 ' + w.week + '. Hafta Uygulamalı Deney Yuvası:</strong> ' +
              escapeHtml(w.topic) + ' için etkileşimli deney simülasyonu bu kabın içine doğrudan eklenecek.' +
            '</div>' +
            '<details class="fen-qa-item" style="margin-top:12px;">' +
              '<summary>🔬 1. ve 2. Ünite Hazır Mini Laboratuvar Simülatörlerini Aç</summary>' +
              '<div class="fen-lab-grid" style="margin-top:12px;">' +
                renderEclipseSimulatorHtml('exp-w' + w.week) +
                renderForceSimulatorHtml('exp-w' + w.week) +
              '</div>' +
            '</details>';
        }

        coreStage.innerHTML =
          '<div class="fen-experiment-stage" data-experiment-week="' + w.week + '">' +
            '<div class="fen-stage-head">' +
              '<h4 class="fen-stage-title">🔬 Uygulamalı Deney Arayüzü — ' + w.week + '. Hafta</h4>' +
              '<span class="fen-unit-badge fen-unit-badge--ready">' + escapeHtml(w.unitName) + '</span>' +
            '</div>' +
            expContent +
          '</div>';

        bindSimulators('exp-w' + w.week);
        return;
      }

      // (d) Bölüm Sonu Soruları (4 Soru Tipi + Kademeli İpucu + Çift Hata Kaydı)
      if (activeCoreTab === 'quiz') {
        const questions = w.quiz || [];
        if (!quizSession[w.week]) quizSession[w.week] = {};
        const wSess = quizSession[w.week];

        let answeredCount = 0;
        let correctCount = 0;
        const items = questions.map(function (q, qIdx) {
          const keyId = 'w' + w.week + '_q' + qIdx;
          if (wSess[keyId] && wSess[keyId].answered) {
            answeredCount++;
            if (wSess[keyId].isCorrect) correctCount++;
          }
          return { keyId: keyId, q: q, qIdx: qIdx, weekObj: w };
        });

        const listHtml = items.map(function (it) {
          return renderQuestionCard(it.q, it.qIdx, w, wSess, it.keyId, {});
        }).join('');

        coreStage.innerHTML =
          '<div class="fen-unit-header">' +
            '<div>' +
              '<h3>📝 ' + w.week + '. Hafta Bölüm Sonu Soruları (' + questions.length + ' Soru)</h3>' +
              '<p>Hata yapmaktan korkma! Yanlış cevapta can kaybı yok; takıldığında <strong>💡 İpucu Al</strong> kullanabilirsin.</p>' +
            '</div>' +
            '<div class="fen-action-row" style="margin-top:0;">' +
              '<span class="fen-unit-badge fen-unit-badge--ready">Doğru: ' + correctCount + ' / ' + questions.length + '</span>' +
              '<button type="button" class="bookmark-pill" id="btn-reset-week-quiz">↻ Soruları Yenile</button>' +
            '</div>' +
          '</div>' +
          listHtml;

        bindQuestionEvents(coreStage, items, wSess, {
          rerender: function () { renderWeekView(); },
          onAnswer: function (item, qs) {
            if (qs.isCorrect) {
              Gamify.addXp(state, 10);
              Gamify.touchStreak(state);
              Adapter.saveState(state);
            } else {
              // Cezasız sıcak geri bildirim + ÇİFT OTOMATİK HATA KAYDI (Tekrar Kutusu + Not Defteri)
              Gamify.recordMistake(state, {
                week: w.week,
                unitName: w.unitName,
                topic: w.topic,
                qIndex: item.qIdx,
                type: item.q.type || 'mcq',
                question: item.q.q,
                wrongAnswer: qs.userLabel,
                correctAnswer: getCorrectAnswerText(item.q),
                explain: item.q.explain || ''
              });
              updateNotesCount();
            }

            // Tüm sorular cevaplandı mı?
            const nowAnswered = items.filter(function (it) {
              return wSess[it.keyId] && wSess[it.keyId].answered;
            }).length;

            if (nowAnswered === items.length) {
              const nowCorrect = items.filter(function (it) {
                return wSess[it.keyId] && wSess[it.keyId].isCorrect;
              }).length;
              state.quizScores[w.week] = { correct: nowCorrect, total: items.length };
              const events = Gamify.markWeekStep(state, w.week, 'coreQuiz', weeks, units);
              announceStepEvents(events, '🧪 Bölüm sonu soruları tamamlandı (' + nowCorrect + '/' + items.length + ')! Deney tüpü doluyor!');
              renderGamifyStrip();
              renderRoadmap();
            } else {
              renderGamifyStrip();
            }

            renderWeekView();
          }
        });

        const resetBtn = document.getElementById('btn-reset-week-quiz');
        if (resetBtn) {
          resetBtn.addEventListener('click', function () {
            quizSession[w.week] = {};
            renderWeekView();
          });
        }
      }
    }

    // ==================== GÖRÜNÜM 2: KARTLARLA HIZLI TEKRAR ====================
    function buildQuickReviewPool() {
      const completed = state.completedWeeks || [];
      let sourceWeeks;
      if (!state.sequentialLockMode) {
        sourceWeeks = weeks.slice();
      } else if (completed.length > 0) {
        sourceWeeks = weeks.filter(function (w) { return completed.indexOf(w.week) >= 0; });
      } else {
        sourceWeeks = [getWeekByNumber(state.activeWeek)];
      }

      if (quickReviewUnitFilter !== 'all') {
        sourceWeeks = sourceWeeks.filter(function (w) { return w.unitId === quickReviewUnitFilter; });
      }

      const pool = [];
      sourceWeeks.forEach(function (w) {
        getWeekCards(w).forEach(function (c) {
          pool.push(c);
        });
      });
      return pool;
    }

    function renderFlashcardsView(forceShuffle) {
      const completedCount = (state.completedWeeks || []).length;
      const pool = buildQuickReviewPool();

      if (forceShuffle || quickReviewDeck.length === 0 || quickReviewDeck.length !== pool.length) {
        quickReviewDeck = shuffleArray(pool);
      }

      const unitOptions = ['<option value="all">Tüm Açık Üniteler</option>'].concat(
        units.map(function (u) {
          return '<option value="' + escapeHtml(u.id) + '"' + (quickReviewUnitFilter === u.id ? ' selected' : '') + '>' + u.number + '. Ünite: ' + escapeHtml(u.title) + '</option>';
        })
      ).join('');

      viewFlashcardsEl.innerHTML =
        '<article class="fen-card">' +
          '<div class="fen-unit-header">' +
            '<div>' +
              '<h2>🃏 Kartlarla Hızlı Tekrar Modu</h2>' +
              '<p>' + (!state.sequentialLockMode
                ? 'Demo Modu açık: Sunum ve inceleme için tüm 36 haftanın ve istediğin ünitenin çevirmeli kartlarını karıştırıp hemen çalış!'
                : (completedCount > 0
                  ? 'Tamamladığın ' + completedCount + ' haftanın tüm çevirmeli kartlarını karıştırıp sınav öncesi tek seferde çalış!'
                  : 'Gerçek öğrenci akışı aktif; şu an aktif haftanın kartlarıyla pratik yapabilirsin. Haftaları tamamladıkça havuz büyüyecek!')) + '</p>' +
            '</div>' +
            '<div class="fen-action-row" style="margin-top:0;">' +
              '<select id="quick-fc-unit" class="fen-input" aria-label="Ünite filtresi">' + unitOptions + '</select>' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-quick-fc-shuffle">🔀 Karıştır (' + quickReviewDeck.length + ' Kart)</button>' +
            '</div>' +
          '</div>' +
          '<div id="fen-quick-fc-deck"></div>' +
        '</article>';

      const unitSelect = document.getElementById('quick-fc-unit');
      if (unitSelect) {
        unitSelect.addEventListener('change', function () {
          quickReviewUnitFilter = unitSelect.value;
          quickReviewDeck = shuffleArray(buildQuickReviewPool());
          renderFlashcardsView(true);
        });
      }

      const shuffleBtn = document.getElementById('btn-quick-fc-shuffle');
      if (shuffleBtn) {
        shuffleBtn.addEventListener('click', function () {
          quickReviewDeck = shuffleArray(buildQuickReviewPool());
          playFlipSound();
          showToast('Kartlar yeniden karıştırıldı! 🔀');
          renderFlashcardsView(true);
        });
      }

      const deckEl = document.getElementById('fen-quick-fc-deck');
      if (!quickReviewDeck.length) {
        deckEl.innerHTML = '<div class="fen-qa-item">Bu ünite filtresinde henüz açık kart yok. Başka bir ünite seç veya yeni haftalar tamamla!</div>';
        return;
      }

      renderFlashcardDeck(deckEl, {
        deckKey: 'quick_review_' + quickReviewUnitFilter,
        cards: quickReviewDeck,
        frontTag: 'Hızlı Tekrar',
        xpPerCard: 5,
        forceReset: Boolean(forceShuffle),
        onComplete: function () {
          showToast('🎉 Hızlı tekrar turunu tamamladın! Sınavlara hazırsın!');
        }
      });
    }

    // ==================== GÖRÜNÜM 3: HATALARIMI TEKRAR ÇÖZ (AKILLI TEKRAR KUTUSU) ====================
    function renderMistakesView() {
      const mistakes = state.mistakes || [];

      if (!mistakes.length) {
        viewMistakesEl.innerHTML =
          '<article class="fen-card">' +
            '<div class="fen-unit-header">' +
              '<div>' +
                '<h2>🩹 Hatalarımı Tekrar Çöz (Akıllı Tekrar Kutusu)</h2>' +
                '<p>Yanlış yaptığın sorular burada toplanır; doğru çözdüğünde kutudan temizlenir ve +15 XP kazanırsın.</p>' +
              '</div>' +
              '<a class="bookmark-pill" href="fennotes.html">📝 Not Defterindeki Hata Notları</a>' +
            '</div>' +
            '<div class="fen-fc-done-box">' +
              '<h3 style="margin:0 0 6px;font-family:var(--font-book);">✨ Şu An Tekrar Kutun Tertemiz!</h3>' +
              '<p style="margin:0;">Yanlış yapılan sorular olduğunda burada otomatik birikir ve dilediğin zaman tekrar çözebilirsin.</p>' +
            '</div>' +
          '</article>';
        return;
      }

      const items = [];
      mistakes.forEach(function (m) {
        const w = getWeekByNumber(m.week);
        const origQ = w && w.quiz && w.quiz[m.qIndex] ? w.quiz[m.qIndex] : null;
        if (origQ) {
          items.push({
            keyId: m.mistakeKey,
            mistake: m,
            q: origQ,
            qIdx: m.qIndex,
            weekObj: w
          });
        }
      });

      const cardsHtml = items.map(function (it) {
        return renderQuestionCard(it.q, it.qIdx, it.weekObj, mistakeSession, it.keyId, {
          prefixLabel: '[' + it.mistake.week + '. Hafta] ',
          isMistakeMode: true
        });
      }).join('');

      viewMistakesEl.innerHTML =
        '<article class="fen-card">' +
          '<div class="fen-unit-header">' +
            '<div>' +
              '<h2>🩹 Hatalarımı Tekrar Çöz (' + items.length + ' Soru)</h2>' +
              '<p>Her doğru çözümde soru kutudan temizlenir, <strong>+15 XP</strong> kazanırsın ve <strong>🎯 Hata Avcısı</strong> rozetine yaklaşırsın!</p>' +
            '</div>' +
            '<a class="bookmark-pill" href="fennotes.html">📝 Hata Notlarımı Gör</a>' +
          '</div>' +
          cardsHtml +
        '</article>';

      viewMistakesEl.querySelectorAll('[data-mistake-retry]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const rKey = btn.getAttribute('data-mistake-retry');
          delete mistakeSession[rKey];
          renderMistakesView();
        });
      });

      bindQuestionEvents(viewMistakesEl, items, mistakeSession, {
        rerender: function () { renderMistakesView(); },
        onAnswer: function (item, qs) {
          if (qs.isCorrect) {
            const res = Gamify.resolveMistake(state, item.keyId, weeks, units);
            delete mistakeSession[item.keyId];
            if (res.newBadges && res.newBadges.length > 0) {
              showToast('🏅 ' + res.newBadges[0].icon + ' ' + res.newBadges[0].name + ' rozetini kazandın! (+15 XP)');
            } else {
              showToast('🎯 Süper! Hata kutusundan temizlendi ve +15 XP kazandın!');
            }
            renderGamifyStrip();
            renderMistakesView();
          } else {
            showToast('Sorun değil! Açıklamayı oku ve karttaki "Tekrar Dene" butonuyla yeniden dene 🌱');
            renderMistakesView();
          }
        }
      });
    }

    // ==================== GÖRÜNÜM 4: HAFTALIK FEN LİGİ & 12 BAŞARI ROZETİ ====================
    function renderLeagueView() {
      const standings = Gamify.getLeagueStandings(state);
      const badges = global.FEN_BADGES || [];
      const earned = state.badges || [];

      const medals = { 1: '🥇', 2: '🥈', 3: '🥉' };

      const leagueRowsHtml = standings.map(function (r) {
        const rankDisplay = medals[r.rank] || ('#' + r.rank);
        return (
          '<div class="fen-league-row' + (r.isSelf ? ' is-self' : '') + '">' +
            '<div class="fen-league-left">' +
              '<span class="fen-league-rank">' + rankDisplay + '</span>' +
              '<span aria-hidden="true" style="font-size:1.25rem;">' + escapeHtml(r.avatar) + '</span>' +
              '<div>' +
                '<strong>' + escapeHtml(r.name) + (r.isSelf ? ' (Sen)' : '') + '</strong>' +
                '<div style="font-size:0.76rem;color:var(--ink-muted);">Seviye ' + r.level + '</div>' +
              '</div>' +
            '</div>' +
            '<span class="fen-league-xp">⭐ ' + r.weeklyXp + ' XP</span>' +
          '</div>'
        );
      }).join('');

      function renderBadgeCard(b) {
        const isEarned = earned.indexOf(b.id) >= 0;
        const prog = Gamify.getBadgeProgress ? Gamify.getBadgeProgress(state, b) : { current: 0, target: 1, label: '' };
        const pct = prog.target > 0 ? Math.min(100, Math.round((prog.current / prog.target) * 100)) : 0;
        return (
          '<div class="fen-badge-card' + (isEarned ? ' is-earned' : ' is-locked') + '" data-badge-id="' + escapeHtml(b.id) + '">' +
            '<div class="fen-badge-card__top">' +
              '<span class="fen-badge-card__icon" aria-hidden="true">' + b.icon + '</span>' +
              '<span class="fen-badge-card__status">' + (isEarned ? '✓ Kazanıldı' : '🔒 ' + escapeHtml(prog.label || 'Kilitli')) + '</span>' +
            '</div>' +
            '<h3 class="fen-badge-card__name">' + escapeHtml(b.name) + '</h3>' +
            '<p class="fen-badge-card__desc">' + escapeHtml(isEarned ? b.desc : (b.hint || b.desc)) + '</p>' +
            (!isEarned
              ? '<div class="fen-badge-card__bar" aria-hidden="true"><span style="width:' + pct + '%;"></span></div>'
              : '') +
          '</div>'
        );
      }

      const habitBadges = badges.filter(function (b) { return b.category === 'habit'; });
      const unitBadges = badges.filter(function (b) { return b.category === 'unit'; });

      viewLeagueEl.innerHTML =
        '<article class="fen-card">' +
          '<div class="fen-unit-header">' +
            '<div>' +
              '<h2>🏆 Haftalık 6. Sınıf Fen Ligi</h2>' +
              '<p>Haftalık görevleri tamamladıkça ve hatalarını çözdükçe XP kazanıp Fen Ligi’nde yüksel!</p>' +
            '</div>' +
            '<span class="fen-unit-badge fen-unit-badge--ready">6. Sınıf Fen Ligi</span>' +
          '</div>' +
          '<div class="fen-league-list">' + leagueRowsHtml + '</div>' +
        '</article>' +
        '<article class="fen-card">' +
          '<div class="fen-unit-header">' +
            '<div>' +
              '<h2>🏅 Başarı Rozetlerim (' + earned.length + ' / ' + badges.length + ')</h2>' +
              '<p>5 çalışma alışkanlığı ve 7 ünite uzmanlığı rozeti — kilitli rozetlerde hedefini görebilirsin!</p>' +
            '</div>' +
            '<span class="fen-unit-badge fen-unit-badge--ready">' + earned.length + ' / ' + badges.length + ' Açıldı</span>' +
          '</div>' +
          '<h3 class="fen-badges-group-title">🌟 Çalışma Alışkanlığı Rozetleri (5)</h3>' +
          '<div class="fen-badges-grid">' + habitBadges.map(renderBadgeCard).join('') + '</div>' +
          '<h3 class="fen-badges-group-title">🧭 Ünite Uzmanlığı Rozetleri (7)</h3>' +
          '<div class="fen-badges-grid">' + unitBadges.map(renderBadgeCard).join('') + '</div>' +
        '</article>';
    }

    // ==================== GENEL RENDER & SEKME YÖNETİMİ ====================
    function renderViews() {
      const v = state.activeView || 'week';
      if (v !== 'week') clearActiveStageLoops();
      document.querySelectorAll('[data-fen-view]').forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-fen-view') === v);
      });

      if (viewWeekEl) viewWeekEl.hidden = v !== 'week';
      if (viewFlashcardsEl) viewFlashcardsEl.hidden = v !== 'flashcards';
      if (viewMistakesEl) viewMistakesEl.hidden = v !== 'mistakes';
      if (viewLeagueEl) viewLeagueEl.hidden = v !== 'league';

      if (v === 'week') renderWeekView();
      else if (v === 'flashcards') renderFlashcardsView(false);
      else if (v === 'mistakes') renderMistakesView();
      else if (v === 'league') renderLeagueView();
    }

    function renderAll() {
      renderGamifyStrip();
      renderRoadmap();
      renderViews();
      updateNotesCount();
    }

    // Üst ana sekme geçişleri
    document.querySelectorAll('[data-fen-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeView = btn.getAttribute('data-fen-view');
        Adapter.saveState(state);
        playFlipSound();
        renderAll();
      });
    });

    // Rozet kutusuna tıklayınca Fen Ligi & Rozetler sekmesine git
    const jumpBadgesBtn = document.getElementById('btn-jump-badges');
    if (jumpBadgesBtn) {
      jumpBadgesBtn.addEventListener('click', function () {
        state.activeView = 'league';
        Adapter.saveState(state);
        playFlipSound();
        renderAll();
      });
    }

    // Dönem filtresi
    document.querySelectorAll('[data-term]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeTermFilter = btn.getAttribute('data-term');
        Adapter.saveState(state);
        renderRoadmap();
      });
    });

    renderAll();
  });
})(window);
