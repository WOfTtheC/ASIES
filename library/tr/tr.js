/**
 * ASIES — 6. Sınıf Türkçe Etkileşimli Uygulama Motoru (tr.js)
 */
(function () {
  'use strict';

  const STATE_KEY = 'asies_v1_tr_state';

  const DEFAULT_STATE = {
    completedLessons: [],
    completedWeeks: [],
    weekBest: {},
    earnedSeals: [],
    quizBest: {},
    mistakes: [],
    xp: 0
  };

  let state = loadState();
  let activeTermFilter = 'all';
  let activeRefView = 'vocab';
  let activeLab = 'sound';
  let activeSoundFilter = 'all';
  let activeRootWordIdx = 0;
  let activeGame = 'equiv';

  // Oyun geçici durumları
  let gameSession = null;

  // Test geçici durumu
  let quizSession = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      return {
        completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
        completedWeeks: Array.isArray(parsed.completedWeeks) ? parsed.completedWeeks : [],
        weekBest: parsed.weekBest && typeof parsed.weekBest === 'object' ? parsed.weekBest : {},
        earnedSeals: Array.isArray(parsed.earnedSeals) ? parsed.earnedSeals : [],
        quizBest: parsed.quizBest && typeof parsed.quizBest === 'object' ? parsed.quizBest : {},
        mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
        xp: Number(parsed.xp) || 0
      };
    } catch (e) {
      return cloneDefault();
    }
  }

  function cloneDefault() {
    return {
      completedLessons: [],
      completedWeeks: [],
      weekBest: {},
      earnedSeals: [],
      quizBest: {},
      mistakes: [],
      xp: 0
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch (e) {
      // yoksay
    }
    updateHud();
  }

  function addXp(points) {
    if (!points || points <= 0) return;
    state.xp += points;
    saveState();
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('tr-toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 2800);
  }

  function playFlip() {
    if (window.AsiesAudio) window.AsiesAudio.playPageFlip();
  }

  function saveToNotes(title, content, meta) {
    if (!window.AsiesDB || !window.AsiesDB.notes) return;
    window.AsiesDB.notes.save('tr', {
      title: title,
      content: content,
      meta: Object.assign({ category: 'Konu Özeti', color: 'sage' }, meta || {})
    });
    updateNotesBadge();
    playFlip();
    showToast('Türkçe Notlarım defterine kaydedildi!');
  }

  function updateNotesBadge() {
    const el = document.getElementById('tr-notes-count');
    if (el && window.AsiesDB && window.AsiesDB.notes) {
      el.textContent = String(window.AsiesDB.notes.count('tr'));
    }
  }

  function initAudioControls() {
    const audio = window.AsiesAudio;
    if (!audio) return;

    const slider = document.getElementById('music-volume-slider');
    const valEl = document.getElementById('music-volume-value');
    if (slider) {
      const pct = Math.round(audio.getMusicVolume() * 100);
      slider.value = String(pct);
      if (valEl) valEl.textContent = '%' + pct;
      slider.addEventListener('input', function () {
        const next = Number(slider.value);
        if (valEl) valEl.textContent = '%' + next;
        audio.setMusicVolume(next / 100);
      });
    }

    const modeButtons = document.querySelectorAll('[data-music-mode]');
    const syncModes = function () {
      const active = audio.getMusicMode();
      modeButtons.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-music-mode') === active);
      });
    };
    syncModes();
    modeButtons.forEach(function (b) {
      b.addEventListener('click', function () {
        audio.setMusicMode(b.getAttribute('data-music-mode'));
        syncModes();
      });
    });

    const trackLabel = document.getElementById('current-track-label');
    const updateTrack = function (t) {
      if (trackLabel && t) trackLabel.textContent = 'Çalan: ' + t.name;
    };
    updateTrack(audio.getCurrentTrack());
    audio.onTrackChange(updateTrack);

    const mBtn = document.getElementById('music-toggle-btn');
    const mLbl = document.getElementById('music-toggle-label');
    if (mBtn) {
      const syncM = function () {
        if (mLbl) mLbl.textContent = audio.isMusicEnabled() ? 'Müzik: Açık' : 'Müzik: Kapalı';
      };
      syncM();
      mBtn.addEventListener('click', function () {
        audio.toggleMusic();
        syncM();
      });
    }

    const sBtn = document.getElementById('sound-toggle-btn');
    const sLbl = document.getElementById('sound-toggle-label');
    if (sBtn) {
      const syncS = function () {
        if (sLbl) sLbl.textContent = audio.isEnabled() ? 'Sayfa Sesi: Açık' : 'Sayfa Sesi: Kapalı';
      };
      syncS();
      sBtn.addEventListener('click', function () {
        audio.toggle();
        syncS();
      });
    }

    if (audio.isMusicEnabled()) audio.startMusic();
  }

  /* ==========================================================================
     HUD & İLERLEME GÜNCELLEME
     ========================================================================== */
  function getRank(xp) {
    const ranks = window.ASIES_TR_DATA.ranks;
    let current = ranks[0];
    for (let i = 0; i < ranks.length; i++) {
      if (xp >= ranks[i].minXp) current = ranks[i];
    }
    return current;
  }

  function getActiveWeekNumber() {
    for (let w = 1; w <= 36; w++) {
      if (!state.completedWeeks.includes(w)) return w;
    }
    return 36;
  }

  function isWeekUnlocked(weekNum) {
    if (weekNum <= 1) return true;
    return state.completedWeeks.includes(weekNum - 1);
  }

  function getEarnedSealsList() {
    const seals = window.ASIES_TR_SEALS || [];
    return seals.filter(function (s) {
      return state.completedWeeks.includes(s.sealWeek);
    });
  }

  function updateHud() {
    const data = window.ASIES_TR_DATA;
    if (!data) return;

    const totalWeeks = (window.ASIES_TR_WEEKS || []).length || 36;
    const doneWeeks = state.completedWeeks.length;
    const term1Done = state.completedWeeks.filter(function (w) { return w >= 1 && w <= 18; }).length;
    const term2Done = state.completedWeeks.filter(function (w) { return w >= 19 && w <= 36; }).length;
    const seals = window.ASIES_TR_SEALS || [];
    const earnedSeals = getEarnedSealsList().length;
    const pct = totalWeeks > 0 ? Math.round((doneWeeks / totalWeeks) * 100) : 0;
    const rank = getRank(state.xp);

    const rankEl = document.getElementById('tr-rank-badge');
    const progText = document.getElementById('tr-progress-text');
    const termsSummary = document.getElementById('tr-terms-summary');
    const progFill = document.getElementById('tr-progress-fill');
    const progTrack = document.getElementById('tr-progress-track');

    if (rankEl) rankEl.textContent = rank.badge + ' • ' + rank.title;
    if (progText) progText.textContent = doneWeeks + ' / ' + totalWeeks + ' Hafta (%' + pct + ')';
    if (termsSummary) termsSummary.textContent = '1. Dönem: ' + term1Done + '/18 • 2. Dönem: ' + term2Done + '/18';
    if (progFill) progFill.style.width = pct + '%';
    if (progTrack) progTrack.setAttribute('aria-valuenow', String(pct));

    const statSeals = document.getElementById('stat-seals');
    const statXp = document.getElementById('stat-xp');
    const statMistakes = document.getElementById('stat-mistakes');
    const mistakesBtnCount = document.getElementById('mistakes-btn-count');

    if (statSeals) statSeals.textContent = earnedSeals + '/6';
    if (statXp) statXp.textContent = state.xp + ' XP';
    if (statMistakes) statMistakes.textContent = String(state.mistakes.length);
    if (mistakesBtnCount) mistakesBtnCount.textContent = String(state.mistakes.length);

    // 6 Kompakt Tema Mührü madalyonu
    const sealsRow = document.getElementById('tr-compact-seals');
    if (sealsRow && seals.length) {
      sealsRow.innerHTML = seals.map(function (seal) {
        const earned = state.completedWeeks.includes(seal.sealWeek);
        return (
          '<span class="tr-mini-seal ' + (earned ? 'is-earned' : '') + '" title="' +
            escapeHtml(seal.name + ' (' + seal.sealWeek + '. Hafta — ' + (earned ? 'Kazanıldı!' : 'Kilitli') + ')') + '">' +
            '<span class="tr-mini-seal__dot" aria-hidden="true">' + (earned ? '★' : seal.themeNumber) + '</span>' +
            '<span>H.' + seal.sealWeek + '</span>' +
          '</span>'
        );
      }).join('');
    }

    const contBtn = document.getElementById('roadmap-continue-btn');
    if (contBtn) {
      const nextW = getActiveWeekNumber();
      contBtn.textContent = doneWeeks >= 36
        ? '36. Haftayı Tekrar Gör →'
        : 'Aktif Haftaya Git (' + nextW + '. Hafta) →';
    }

    const certBtn = document.getElementById('open-certificate-btn');
    if (certBtn) {
      certBtn.hidden = doneWeeks < 36;
    }
  }

  /* ==========================================================================
     ANA SEKME YÖNETİMİ (5 Ferah Sekme)
     ========================================================================== */
  function switchTab(tabName) {
    document.querySelectorAll('.tr-tab').forEach(function (btn) {
      const active = btn.getAttribute('data-tab') === tabName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    document.querySelectorAll('.tr-panel').forEach(function (panel) {
      panel.hidden = panel.id !== 'panel-' + tabName;
    });

    if (tabName === 'roadmap') showRoadmapOverview();
    if (tabName === 'labs') renderLab(activeLab);
    if (tabName === 'games') startGame(activeGame);
    if (tabName === 'quiz') showQuizHub();
    if (tabName === 'reference') switchReferenceView(activeRefView);

    playFlip();
  }

  function switchReferenceView(viewName) {
    activeRefView = viewName === 'quick' ? 'quick' : 'vocab';
    document.querySelectorAll('[data-ref-view]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-ref-view') === activeRefView);
    });
    const vocabView = document.getElementById('ref-vocab-view');
    const quickView = document.getElementById('ref-quick-view');
    if (vocabView) vocabView.hidden = activeRefView !== 'vocab';
    if (quickView) quickView.hidden = activeRefView !== 'quick';

    if (activeRefView === 'vocab') renderVocab();
    else renderQuickCards();
  }

  function handleWeekShortcut(action, target) {
    if (action === 'lab') {
      activeLab = target || 'sound';
      switchTab('labs');
    } else if (action === 'game') {
      activeGame = target || 'equiv';
      switchTab('games');
    } else if (action === 'quiz') {
      switchTab('quiz');
      if (target === 'mixed') startMixedQuiz();
      else if (target) startThemeQuiz(target);
    } else if (action === 'vocab') {
      activeRefView = 'vocab';
      const themeSel = document.getElementById('vocab-theme-filter');
      if (themeSel) themeSel.value = target || 'all';
      switchTab('reference');
    } else if (action === 'quick') {
      activeRefView = 'quick';
      switchTab('reference');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==========================================================================
     1. SEKME: KELİME SEYYAHI — 36 HAFTALIK SVG YOL HARİTASI
     ========================================================================== */
  function showRoadmapOverview() {
    const ov = document.getElementById('roadmap-overview-view');
    const wd = document.getElementById('week-detail-view');
    const cv = document.getElementById('certificate-view');
    if (ov) ov.hidden = false;
    if (wd) wd.hidden = true;
    if (cv) cv.hidden = true;
    renderRoadmapPaths();
  }

  function renderRoadmapPaths() {
    const container = document.getElementById('tr-roadmap-container');
    const allWeeks = window.ASIES_TR_WEEKS || [];
    const seals = window.ASIES_TR_SEALS || [];
    if (!container || !allWeeks.length) return;

    const activeWeek = getActiveWeekNumber();
    const themes = window.ASIES_TR_DATA.themes.filter(function (t) {
      if (activeTermFilter === 'all') return true;
      return String(t.book) === activeTermFilter;
    });

    let html = '';
    let lastTermShown = 0;

    themes.forEach(function (theme) {
      if (theme.book !== lastTermShown) {
        lastTermShown = theme.book;
        html +=
          '<div class="tr-term-divider">' +
            (theme.book === 1
              ? '1. DÖNEM • 1. DERS KİTABI (HAFTA 1–18)'
              : '2. DÖNEM • 2. DERS KİTABI (HAFTA 19–36)') +
          '</div>';
      }

      const themeWeeks = allWeeks.filter(function (w) { return w.themeId === theme.id; });
      const doneInTheme = themeWeeks.filter(function (w) { return state.completedWeeks.includes(w.week); }).length;
      const sealInfo = seals.find(function (s) { return s.themeId === theme.id; });
      const sealEarned = sealInfo && state.completedWeeks.includes(sealInfo.sealWeek);

      // SVG patika doluluk yüzdesi (0..100)
      const pathFillPct = doneInTheme <= 0 ? 0 : Math.min(100, Math.round((doneInTheme / themeWeeks.length) * 100));
      const dashOffset = 100 - pathFillPct;

      const nodesHtml = themeWeeks.map(function (w) {
        const isDone = state.completedWeeks.includes(w.week);
        const isUnlocked = isWeekUnlocked(w.week);
        const isActive = !isDone && w.week === activeWeek;
        const statusCls = isDone ? 'is-done' : (isActive ? 'is-active' : (isUnlocked ? 'is-active' : 'is-locked'));
        const sealCls = w.isSealWeek ? ' is-seal' : '';
        const orbContent = isDone ? '✓' : (isUnlocked ? (w.isSealWeek ? '★' : String(w.week)) : '🔒');
        const bestScore = state.weekBest[w.week];
        const statusText = isDone
          ? (bestScore ? bestScore + '/4 Geçildi' : 'Tamam')
          : (isUnlocked ? (w.isSealWeek ? 'Mühür Haftası' : 'Aktif Durak') : 'Kilitli');

        return (
          '<button type="button" class="tr-week-node ' + statusCls + sealCls + '" data-week-num="' + w.week + '">' +
            '<span class="tr-week-orb" aria-hidden="true">' + orbContent + '</span>' +
            '<span class="tr-week-node__num">' + w.week + '. Hafta</span>' +
            '<span class="tr-week-node__title">' + escapeHtml(w.title) + '</span>' +
            '<span class="tr-week-node__status">' + escapeHtml(statusText) + '</span>' +
          '</button>'
        );
      }).join('');

      html +=
        '<section class="tr-roadmap-theme-card" data-term="' + theme.book + '">' +
          '<div class="tr-roadmap-theme-head">' +
            '<div>' +
              '<span class="tr-badge ' + (theme.book === 2 ? 'tr-badge--sun' : '') + '">' + escapeHtml(theme.bookLabel + ' • ' + theme.pages) + '</span>' +
              '<h3>' + theme.number + '. Tema: ' + escapeHtml(theme.title) + '</h3>' +
            '</div>' +
            '<div class="tr-filter-group">' +
              '<span class="tr-mini-tag">' + doneInTheme + ' / 6 Hafta</span>' +
              '<span class="tr-badge ' + (sealEarned ? 'tr-badge--sun' : '') + '">' +
                (sealEarned ? '★ ' + escapeHtml(sealInfo.short) + ' Kazanıldı' : 'Mühür: ' + (sealInfo ? sealInfo.sealWeek + '. Hafta' : '')) +
              '</span>' +
            '</div>' +
          '</div>' +
          '<div class="tr-path-stage">' +
            '<svg class="tr-path-svg" viewBox="0 0 1000 92" preserveAspectRatio="none" aria-hidden="true">' +
              '<path class="tr-path-rail" d="M 83 30 C 166 30, 166 64, 250 64 C 333 64, 333 30, 416 30 C 500 30, 500 64, 583 64 C 666 64, 666 30, 750 30 C 833 30, 833 64, 916 64" />' +
              '<path class="tr-path-progress" pathLength="100" stroke-dasharray="100" stroke-dashoffset="' + dashOffset + '" d="M 83 30 C 166 30, 166 64, 250 64 C 333 64, 333 30, 416 30 C 500 30, 500 64, 583 64 C 666 64, 666 30, 750 30 C 833 30, 833 64, 916 64" />' +
            '</svg>' +
            '<div class="tr-path-nodes">' + nodesHtml + '</div>' +
          '</div>' +
        '</section>';
    });

    container.innerHTML = html;

    container.querySelectorAll('.tr-week-node').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const wNum = Number(btn.getAttribute('data-week-num'));
        if (!isWeekUnlocked(wNum)) {
          showToast('Kilitli! ' + wNum + '. Haftayı açmak için önce ' + (wNum - 1) + '. Haftanın mini testinde en az 3/4 doğru yapmalısın.');
          return;
        }
        openWeekDetail(wNum);
      });
    });
  }

  function openWeekDetail(weekNum) {
    const weeks = window.ASIES_TR_WEEKS || [];
    const w = weeks.find(function (item) { return item.week === weekNum; });
    if (!w) return;

    if (!isWeekUnlocked(weekNum)) {
      showToast('Önce ' + (weekNum - 1) + '. Haftayı tamamlamalısın!');
      return;
    }

    document.getElementById('roadmap-overview-view').hidden = true;
    document.getElementById('week-detail-view').hidden = false;
    document.getElementById('certificate-view').hidden = true;

    const crumb = document.getElementById('week-detail-crumb');
    if (crumb) crumb.textContent = w.term + '. Dönem • ' + w.themeNumber + '. Tema: ' + w.themeTitle + ' • ' + w.week + '. Hafta';

    const alreadyDone = state.completedWeeks.includes(w.week);
    const sealInfo = w.isSealWeek ? (window.ASIES_TR_SEALS || []).find(function (s) { return s.sealWeek === w.week; }) : null;
    const letters = ['A', 'B', 'C', 'D'];

    const pointsHtml = (w.points || []).map(function (pt) {
      return '<li>' + escapeHtml(pt) + '</li>';
    }).join('');

    const examplesHtml = (w.examples || []).map(function (ex) {
      return '<div class="tr-example-card"><p class="tr-example-card__quote" style="margin:0; font-weight:600;">' + escapeHtml(ex) + '</p></div>';
    }).join('');

    const tableHtml = w.table
      ? '<div class="tr-table-wrap" style="margin-top:14px;"><table class="tr-table"><thead><tr>' +
          w.table.headers.map(function (h) { return '<th>' + escapeHtml(h) + '</th>'; }).join('') +
        '</tr></thead><tbody>' +
          w.table.rows.map(function (row) {
            return '<tr>' + row.map(function (cell) { return '<td>' + escapeHtml(cell) + '</td>'; }).join('') + '</tr>';
          }).join('') +
        '</tbody></table></div>'
      : '';

    const shortcutsHtml = (w.shortcuts && w.shortcuts.length)
      ? '<div class="tr-week-shortcuts">' +
          '<div class="tr-week-shortcuts__head">' +
            '<h3 class="tr-week-shortcuts__title">Bu Haftayı Uygulamalı Pekiştir (İlgili Atölye &amp; Oyun Kısayolları)</h3>' +
          '</div>' +
          '<div class="tr-filter-group">' +
            w.shortcuts.map(function (sc, idx) {
              return '<button type="button" class="tr-shortcut-btn" data-wsc="' + idx + '">' + escapeHtml(sc.label) + ' &rarr;</button>';
            }).join('') +
          '</div>' +
        '</div>'
      : '';

    const article = document.getElementById('week-detail-content');
    article.innerHTML =
      '<div class="tr-lesson-header">' +
        '<div>' +
          '<span class="tr-badge ' + (w.term === 2 ? 'tr-badge--sun' : '') + '">' + w.week + '. Hafta • ' + w.term + '. Dönem</span> ' +
          '<span class="tr-mini-tag">' + escapeHtml(w.duration) + '</span> ' +
          (w.isSealWeek ? '<span class="tr-badge tr-badge--sun">★ Tema Mührü Haftası</span> ' : '') +
          (alreadyDone ? '<span class="tr-badge">✓ Tamamlandı</span>' : '') +
          '<h2>' + escapeHtml(w.title) + '</h2>' +
          '<p class="tr-section-desc"><strong>MEB Ders Kitabı:</strong> ' + escapeHtml(w.textRef) + ' • <strong>Odak:</strong> ' + escapeHtml(w.focus) + '</p>' +
        '</div>' +
        '<button type="button" class="bookmark-pill" id="save-week-note-btn">+ Bu Haftayı Notlarıma Ekle</button>' +
      '</div>' +
      '<div class="tr-callout">' +
        '<span class="tr-callout__title">Hatırlayalım / Haftanın Temel Bilgisi</span>' +
        '<div>' + escapeHtml(w.remember) + '</div>' +
      '</div>' +
      '<section class="tr-lesson-block">' +
        '<h3>Haftalık Mikro Konu Anlatımı ve Özet Tablo</h3>' +
        '<ul class="tr-bullet-list">' + pointsHtml + '</ul>' +
        tableHtml +
        (examplesHtml ? '<div class="tr-example-list" style="margin-top:12px;">' + examplesHtml + '</div>' : '') +
      '</section>' +
      shortcutsHtml +
      '<div class="tr-callout tr-callout--tip">' +
        '<span class="tr-callout__title">Doğrusunu Bilelim / Haftanın Altın İpucu</span>' +
        '<div>' + escapeHtml(w.tip) + '</div>' +
      '</div>' +
      '<div class="tr-mini-check" id="week-quiz-box">' +
        '<div class="tr-game-hud" style="margin-bottom:14px;">' +
          '<div><h3 style="margin:0;">Hafta Kilidini Açma Mini Testi (4 Soru)</h3><p class="tr-example-card__note" style="margin:3px 0 0;">Sonraki haftayı açmak için en az <strong>3 / 4 (%75)</strong> doğru yapmalısın.</p></div>' +
          '<span class="tr-badge" id="week-quiz-counter">Cevaplanan: 0/4 • Doğru: 0</span>' +
        '</div>' +
        '<div id="week-quiz-questions"></div>' +
        '<div id="week-quiz-outcome" hidden></div>' +
      '</div>';

    // Haftalık kısayol butonları
    article.querySelectorAll('[data-wsc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const sc = w.shortcuts && w.shortcuts[Number(btn.getAttribute('data-wsc'))];
        if (sc) handleWeekShortcut(sc.action, sc.target);
      });
    });

    document.getElementById('save-week-note-btn').addEventListener('click', function () {
      const content =
        'MEB Referans: ' + w.textRef + '\n\n' +
        'Temel Bilgi: ' + w.remember + '\n\n' +
        (w.points || []).map(function (p) { return '• ' + p; }).join('\n') +
        '\n\nAltın İpucu: ' + w.tip;
      saveToNotes(w.week + '. Hafta — ' + w.title, content, {
        category: w.themeNumber + '. Tema: ' + w.themeTitle,
        color: w.term === 1 ? 'sage' : 'sun'
      });
    });

    function mountWeekQuiz() {
      const qContainer = document.getElementById('week-quiz-questions');
      const outcomeEl = document.getElementById('week-quiz-outcome');
      const counterEl = document.getElementById('week-quiz-counter');
      if (!qContainer || !outcomeEl) return;

      outcomeEl.hidden = true;
      outcomeEl.innerHTML = '';

      let answered = 0;
      let correctCount = 0;

      qContainer.innerHTML = w.quiz.map(function (q, qIdx) {
        return (
          '<div class="tr-mini-q" data-wq="' + qIdx + '">' +
            '<div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:8px;">' +
              '<p class="tr-mini-q__stem" style="margin:0;">' + (qIdx + 1) + '. ' + escapeHtml(q.q) + '</p>' +
              '<button type="button" class="tr-mini-btn" data-wq-hint="' + qIdx + '" style="flex-shrink:0;">İpucu</button>' +
            '</div>' +
            '<div class="tr-hint-box" data-wq-hbox="' + qIdx + '" hidden><strong>İpucu:</strong> ' + escapeHtml(q.hint) + '</div>' +
            '<div class="tr-options-grid">' +
              q.options.map(function (opt, oIdx) {
                return '<button type="button" class="tr-option-btn" data-wqo="' + oIdx + '"><strong>' + letters[oIdx] + ')</strong> ' + escapeHtml(opt) + '</button>';
              }).join('') +
            '</div>' +
            '<div class="tr-feedback" hidden></div>' +
          '</div>'
        );
      }).join('');

      qContainer.querySelectorAll('[data-wq-hint]').forEach(function (hBtn) {
        hBtn.addEventListener('click', function () {
          const idx = hBtn.getAttribute('data-wq-hint');
          const hb = qContainer.querySelector('[data-wq-hbox="' + idx + '"]');
          if (hb) hb.hidden = false;
        });
      });

      qContainer.querySelectorAll('.tr-mini-q').forEach(function (box) {
        const qIdx = Number(box.getAttribute('data-wq'));
        const qObj = w.quiz[qIdx];
        const fb = box.querySelector('.tr-feedback');
        const btns = box.querySelectorAll('[data-wqo]');

        btns.forEach(function (btn) {
          btn.addEventListener('click', function () {
            const chosen = Number(btn.getAttribute('data-wqo'));
            btns.forEach(function (b) { b.disabled = true; });
            btns[qObj.answer].classList.add('is-correct');
            answered++;

            if (chosen === qObj.answer) {
              correctCount++;
              fb.className = 'tr-feedback tr-feedback--ok';
              fb.textContent = 'Doğru! ' + qObj.explain;
            } else {
              btn.classList.add('is-wrong');
              fb.className = 'tr-feedback tr-feedback--err';
              fb.textContent = 'Doğru cevap ' + letters[qObj.answer] + ' şıkkı. ' + qObj.explain;
            }
            fb.hidden = false;
            if (counterEl) counterEl.textContent = 'Cevaplanan: ' + answered + '/4 • Doğru: ' + correctCount;

            if (answered === w.quiz.length) {
              const prevBest = state.weekBest[w.week] || 0;
              if (correctCount > prevBest) state.weekBest[w.week] = correctCount;

              if (correctCount >= 3) {
                const isFirstPass = !state.completedWeeks.includes(w.week);
                let bonusMsg = '';
                if (isFirstPass) {
                  state.completedWeeks.push(w.week);
                  state.completedWeeks.sort(function (a, b) { return a - b; });
                  let reward = 25;
                  if (w.isSealWeek && sealInfo) {
                    if (!state.earnedSeals.includes(sealInfo.themeId)) {
                      state.earnedSeals.push(sealInfo.themeId);
                    }
                    reward += 40;
                    bonusMsg = ' ★ "' + sealInfo.name + '" açıldı! (+40 Mühür Bonusu)';
                  }
                  addXp(reward);
                } else {
                  saveState();
                }

                const isFinalWeek = w.week === 36;
                outcomeEl.className = 'tr-unlock-banner';
                outcomeEl.innerHTML =
                  '<span class="tr-badge">' + correctCount + ' / 4 Doğru • Başarılı!</span>' +
                  '<h4>' +
                    (isFinalWeek
                      ? 'Tebrikler! 36 Haftanın Tamamını Başarıyla Bitirdin!'
                      : 'Tebrikler! ' + w.week + '. Haftayı Geçtin ve ' + (w.week + 1) + '. Haftanın Kilidi Açıldı!') +
                  '</h4>' +
                  '<p style="margin:0 0 14px;">' +
                    (isFirstPass ? '+25 XP kazandın!' : 'Harika bir tekrar oldu!') + escapeHtml(bonusMsg) +
                  '</p>' +
                  '<div class="tr-filter-group" style="justify-content:center;">' +
                    (isFinalWeek
                      ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="week-go-cert-btn">Türkçe Baş Bilgesi Belgeni Aç &rarr;</button>'
                      : '<button type="button" class="bookmark-pill bookmark-pill--accent" id="week-go-next-btn">' + (w.week + 1) + '. Haftaya Geç &rarr;</button>') +
                    '<button type="button" class="bookmark-pill" id="week-back-map-btn">Yol Haritasına Dön</button>' +
                  '</div>';
                outcomeEl.hidden = false;
                playFlip();

                const nextBtn = document.getElementById('week-go-next-btn');
                if (nextBtn) nextBtn.addEventListener('click', function () { openWeekDetail(w.week + 1); });

                const certBtn = document.getElementById('week-go-cert-btn');
                if (certBtn) certBtn.addEventListener('click', openCertificateView);

                const backBtn = document.getElementById('week-back-map-btn');
                if (backBtn) backBtn.addEventListener('click', showRoadmapOverview);
              } else {
                saveState();
                outcomeEl.className = 'tr-unlock-banner tr-unlock-banner--fail';
                outcomeEl.innerHTML =
                  '<span class="tr-badge tr-badge--sun">' + correctCount + ' / 4 Doğru • Kilidi Açmak İçin En Az 3 Doğru Gerekli</span>' +
                  '<h4>Çok Yaklaştın! Bir Kez Daha Deneyelim</h4>' +
                  '<p style="margin:0 0 14px;">Yukarıdaki çözümlü açıklamaları incele ve mini testi hemen tekrar çözerek ' + (w.week < 36 ? (w.week + 1) + '. Haftanın kilidini aç.' : 'finali tamamla.') + '</p>' +
                  '<button type="button" class="bookmark-pill bookmark-pill--accent" id="week-retry-quiz-btn">Mini Testi Tekrar Dene</button>';
                outcomeEl.hidden = false;
                document.getElementById('week-retry-quiz-btn').addEventListener('click', mountWeekQuiz);
              }
            }
          });
        });
      });
    }

    mountWeekQuiz();
    playFlip();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openCertificateView() {
    document.getElementById('roadmap-overview-view').hidden = true;
    document.getElementById('week-detail-view').hidden = true;
    const cv = document.getElementById('certificate-view');
    const content = document.getElementById('certificate-content');
    if (!cv || !content) return;
    cv.hidden = false;

    const student = window.AsiesDB && window.AsiesDB.student ? window.AsiesDB.student.get() : null;
    const studentName = (student && student.name) ? student.name : 'Değerli Kelime Seyyahı';
    const todayStr = new Date().toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' });
    const seals = window.ASIES_TR_SEALS || [];

    content.innerHTML =
      '<div class="tr-certificate-frame">' +
        '<div class="tr-certificate__crest" aria-hidden="true">★</div>' +
        '<span class="tr-badge tr-badge--sun">ASIES • 6. SINIF TÜRKÇE BAŞARI BELGESİ</span>' +
        '<h2 class="tr-certificate__title" style="margin-top:10px;">Türkçe Baş Bilgesi</h2>' +
        '<p class="tr-section-desc" style="margin:8px auto 0;">MEB 6. Sınıf Türkçe 1. ve 2. Ders Kitabı’ndaki <strong>36 haftalık Kelime Seyyahı Yol Haritası</strong>nı ve <strong>6 Tema Mührü</strong>nü üstün gayretle tamamladığı için</p>' +
        '<div class="tr-certificate__student">' + escapeHtml(studentName) + '</div>' +
        '<p style="margin:6px 0 0; font-size:0.95rem;"><strong>“6. Sınıf Türkçe Baş Bilgesi”</strong> unvanını almaya hak kazanmıştır.</p>' +
        '<div class="tr-certificate__seals">' +
          seals.map(function (s) {
            return '<span class="tr-badge tr-badge--sun">★ ' + escapeHtml(s.short) + '</span>';
          }).join('') +
        '</div>' +
        '<p class="tr-example-card__note" style="margin-bottom:20px;">Tarih: ' + escapeHtml(todayStr) + ' • Toplam Seyyah Puanı: <strong>' + state.xp + ' XP</strong></p>' +
        '<div class="tr-filter-group" style="justify-content:center;">' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="print-cert-btn">Belgeyi Yazdır / PDF Kaydet</button>' +
          '<button type="button" class="bookmark-pill" id="cert-to-map-btn">Yol Haritasına Dön</button>' +
        '</div>' +
      '</div>';

    document.getElementById('print-cert-btn').addEventListener('click', function () { window.print(); });
    document.getElementById('cert-to-map-btn').addEventListener('click', showRoadmapOverview);
    playFlip();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==========================================================================
     2. SEKME: 4 CANLI DİL ATÖLYESİ
     ========================================================================== */
  function renderLab(labKey) {
    activeLab = labKey;
    document.querySelectorAll('[data-lab]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-lab') === labKey);
    });

    const stage = document.getElementById('tr-lab-stage');
    if (!stage) return;

    if (labKey === 'sound') renderSoundLab(stage);
    else if (labKey === 'root') renderRootLab(stage);
    else if (labKey === 'abbr') renderAbbrLab(stage);
    else if (labKey === 'rhetoric') renderRhetoricLab(stage);
  }

  function renderSoundLab(stage) {
    const events = window.ASIES_TR_DATA.labs.soundEvents;
    const filters = [
      { id: 'all', label: 'Tümü (7 Ses Olayı)' },
      { id: 'ünlü-düşmesi', label: 'Ünlü Düşmesi' },
      { id: 'ünlü-daralması', label: 'Ünlü Daralması' },
      { id: 'ünlü-türemesi', label: 'Ünlü Türemesi' },
      { id: 'ünsüz-yumuşaması', label: 'Ünsüz Yumuşaması' },
      { id: 'ünsüz-benzeşmesi', label: 'Ünsüz Benzeşmesi' },
      { id: 'ünsüz-türemesi', label: 'Ünsüz Türemesi' },
      { id: 'kaynaştırma', label: 'Kaynaştırma (y, ş, s, n)' }
    ];

    const shown = activeSoundFilter === 'all'
      ? events
      : events.filter(function (e) { return e.type === activeSoundFilter; });

    const errorWords = [
      { wrong: 'başlıyacaktım', right: 'başlayacaktım', why: 'Gereksiz ünlü daralması yapılmaz.' },
      { wrong: 'sevinçimi', right: 'sevincimi', why: 'Ünsüz yumuşaması: ç → c.' },
      { wrong: 'kitapdaki', right: 'kitaptaki', why: 'Ünsüz benzeşmesi: p + d → t.' },
      { wrong: 'çaldıkdan', right: 'çaldıktan', why: 'Ünsüz benzeşmesi: k + d → t.' },
      { wrong: 'hisediyordum', right: 'hissediyordum', why: 'Ünsüz türemesi: his + etmek.' },
      { wrong: 'bircik', right: 'biricik', why: 'Ünlü türemesi: bir + cik.' },
      { wrong: 'dinleyordu', right: 'dinliyordu', why: 'Ünlü daralması: dinle- + yor.' }
    ];

    stage.innerHTML =
      '<div class="tr-section-bar">' +
        '<div>' +
          '<h3 class="tr-section-title">Ses Olayları Dedektörü (3., 4. &amp; 5. Tema)</h3>' +
          '<p class="tr-section-desc">Kök ve eklerin birleşirken nasıl ses değişimine uğradığını filtreleyerek incele, ardından alttaki paragraftaki 7 yazım hatasını tıklayarak düzelt!</p>' +
        '</div>' +
      '</div>' +
      '<div class="tr-filter-group">' +
        filters.map(function (f) {
          return '<button type="button" class="tr-chip ' + (activeSoundFilter === f.id ? 'is-active' : '') + '" data-sf="' + f.id + '">' + escapeHtml(f.label) + '</button>';
        }).join('') +
      '</div>' +
      '<div class="tr-lab-grid">' +
        shown.map(function (item) {
          return (
            '<div class="tr-transform-card">' +
              '<span class="tr-badge">' + escapeHtml(item.label) + '</span>' +
              '<div class="tr-transform-eq">' +
                '<span class="tr-pill-part tr-pill-part--root">' + escapeHtml(item.root) + '</span>' +
                '<span>+</span>' +
                '<span class="tr-pill-part tr-pill-part--yapim">' + escapeHtml(item.suffix) + '</span>' +
                '<span>&rarr;</span>' +
                '<span class="tr-pill-part tr-pill-part--res">' + escapeHtml(item.result) + '</span>' +
              '</div>' +
              '<p class="tr-example-card__note">' + escapeHtml(item.rule) + '</p>' +
            '</div>'
          );
        }).join('') +
      '</div>' +
      '<div class="tr-mini-check" style="margin-top:22px;">' +
        '<h3>Canlı Düzeltme Atölyesi (2. Kitap s. 21): Yanlış Kelimelere Tıkla ve Düzelt!</h3>' +
        '<p style="line-height:2.1; font-family:var(--font-book); font-size:1.02rem;" id="sound-fix-para">' +
          'Okuldaki ilk günümdü. Aylarca merak ettiğim okula nihayet ' +
          '<button type="button" class="tr-mini-btn" data-fix="0">başlıyacaktım</button>. ' +
          '<button type="button" class="tr-mini-btn" data-fix="1">Sevinçimi</button> gizleyebilmem mümkün değildi. ' +
          'Okul binası, okuduğum <button type="button" class="tr-mini-btn" data-fix="2">kitapdaki</button> bina gibi kocamandı. ' +
          'Zil <button type="button" class="tr-mini-btn" data-fix="3">çaldıkdan</button> sonra arkadaşlara sıra gelmişti. ' +
          'Yeni arkadaşlarımı çok seveceğimi <button type="button" class="tr-mini-btn" data-fix="4">hisediyordum</button>. ' +
          'Yeni arkadaşlarım <button type="button" class="tr-mini-btn" data-fix="5">bircik</button> öğretmenimizi ' +
          '<button type="button" class="tr-mini-btn" data-fix="6">dinleyordu</button>.' +
        '</p>' +
        '<div id="sound-fix-info" class="tr-feedback tr-feedback--ok" hidden></div>' +
      '</div>';

    stage.querySelectorAll('[data-sf]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeSoundFilter = btn.getAttribute('data-sf');
        renderSoundLab(stage);
      });
    });

    const infoBox = document.getElementById('sound-fix-info');
    stage.querySelectorAll('[data-fix]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = Number(btn.getAttribute('data-fix'));
        const obj = errorWords[idx];
        if (btn.getAttribute('data-fixed') === '1') return;
        btn.setAttribute('data-fixed', '1');
        btn.textContent = (idx === 1 ? 'Sevincimi' : obj.right) + ' ✓';
        btn.style.background = 'rgba(143, 166, 104, 0.32)';
        btn.style.borderColor = 'var(--nature-olive)';
        infoBox.textContent = 'Düzeltildi: "' + obj.wrong + '" → "' + obj.right + '" (' + obj.why + ')';
        infoBox.hidden = false;
        addXp(3);
      });
    });
  }

  function renderRootLab(stage) {
    const words = window.ASIES_TR_DATA.labs.rootSuffixWords;
    const item = words[activeRootWordIdx] || words[0];

    const pillsHtml = item.parts.map(function (p) {
      const cls = p.type === 'yapim' ? 'tr-pill-part--yapim' : 'tr-pill-part--cekim';
      return '<span class="tr-pill-part ' + cls + '">' + escapeHtml(p.text) + '</span>';
    }).join(' <span>+</span> ');

    const rowsHtml = item.parts.map(function (p) {
      const lbl = p.type === 'yapim' ? 'Yapım Eki (Anlamı değiştirir)' : 'Çekim Eki (Anlamı değiştirmez)';
      return '<tr><td><strong>' + escapeHtml(p.text) + '</strong></td><td>' + escapeHtml(lbl) + '</td><td>' + escapeHtml(p.info) + '</td></tr>';
    }).join('');

    stage.innerHTML =
      '<div class="tr-section-bar">' +
        '<div>' +
          '<h3 class="tr-section-title">Kök &amp; Ek Çözümleyici (2. &amp; 3. Tema)</h3>' +
          '<p class="tr-section-desc">Bir sözcük seçerek kökünü (İsim / Fiil), yapım eklerini (sarı) ve çekim eklerini (mavi) ayrıntılı biçimde incele.</p>' +
        '</div>' +
      '</div>' +
      '<div class="tr-filter-group" style="margin-bottom:18px;">' +
        words.map(function (w, i) {
          return '<button type="button" class="tr-chip ' + (i === activeRootWordIdx ? 'is-active' : '') + '" data-rw="' + i + '">' + escapeHtml(w.word) + '</button>';
        }).join('') +
      '</div>' +
      '<div class="tr-game-prompt">' +
        '<p class="tr-game-word">' + escapeHtml(item.word) + '</p>' +
        '<div class="tr-transform-eq" style="justify-content:center;">' +
          '<span class="tr-pill-part tr-pill-part--root">' + escapeHtml(item.root) + ' (' + escapeHtml(item.rootKind) + ')</span>' +
          '<span>+</span>' +
          pillsHtml +
        '</div>' +
      '</div>' +
      '<div class="tr-table-wrap"><table class="tr-table"><thead><tr><th>Ek</th><th>Ek Türü</th><th>Görevi</th></tr></thead><tbody>' +
        rowsHtml +
      '</tbody></table></div>';

    stage.querySelectorAll('[data-rw]').forEach(function (b) {
      b.addEventListener('click', function () {
        activeRootWordIdx = Number(b.getAttribute('data-rw'));
        renderRootLab(stage);
      });
    });
  }

  function renderAbbrLab(stage) {
    const list = window.ASIES_TR_DATA.labs.abbreviations;
    stage.innerHTML =
      '<div class="tr-section-bar">' +
        '<div>' +
          '<h3 class="tr-section-title">Kısaltma Ek Makinesi (5. Tema, s. 84)</h3>' +
          '<p class="tr-section-desc">Her kısaltmanın doğru ek almış hâlini seç ve kuralını anında gör! Unutma: Büyük "K" harfi "ka" değil "ke" okunur.</p>' +
        '</div>' +
      '</div>' +
      '<div class="tr-lab-grid">' +
        list.map(function (item, idx) {
          return (
            '<div class="tr-transform-card" data-abbr-card="' + idx + '">' +
              '<span class="tr-badge">' + escapeHtml(item.kind) + '</span>' +
              '<h4 style="margin:8px 0 2px; font-family:var(--font-book); font-size:1.25rem;">' + escapeHtml(item.abbr) + '</h4>' +
              '<p class="tr-example-card__note" style="margin-bottom:10px;">' + escapeHtml(item.full) + '</p>' +
              '<div class="tr-filter-group">' +
                item.options.map(function (opt) {
                  return '<button type="button" class="tr-mini-btn" data-abbr-opt="' + escapeHtml(opt) + '">' + escapeHtml(opt) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tr-feedback" hidden></div>' +
            '</div>'
          );
        }).join('') +
      '</div>';

    stage.querySelectorAll('[data-abbr-card]').forEach(function (card) {
      const idx = Number(card.getAttribute('data-abbr-card'));
      const item = list[idx];
      const fb = card.querySelector('.tr-feedback');
      const btns = card.querySelectorAll('[data-abbr-opt]');

      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const val = btn.getAttribute('data-abbr-opt');
          if (val === item.correct) {
            fb.className = 'tr-feedback tr-feedback--ok';
            fb.textContent = 'Doğru! ' + item.rule;
            addXp(3);
          } else {
            fb.className = 'tr-feedback tr-feedback--err';
            fb.textContent = 'Doğrusu: ' + item.correct + '. ' + item.rule;
          }
          fb.hidden = false;
        });
      });
    });
  }

  function renderRhetoricLab(stage) {
    const cards = window.ASIES_TR_DATA.labs.rhetoricCards;
    const sanatOptions = ['Benzetme', 'Kişileştirme', 'Konuşturma', 'Abartma'];
    const dusunceOptions = ['Tanımlama', 'Karşılaştırma', 'Örneklendirme', 'Sayısal Veriler', 'Tanık Gösterme', 'Benzetme'];

    stage.innerHTML =
      '<div class="tr-section-bar">' +
        '<div>' +
          '<h3 class="tr-section-title">Söz Sanatları &amp; Düşünceyi Geliştirme Analizörü</h3>' +
          '<p class="tr-section-desc">Kitaplarımızdaki örnek cümleleri incele, hangi söz sanatı veya düşünceyi geliştirme yolu kullanıldığını tahmin et!</p>' +
        '</div>' +
      '</div>' +
      '<div class="tr-lesson-grid">' +
        cards.map(function (c, idx) {
          const opts = c.group === 'sanat' ? sanatOptions : dusunceOptions;
          const badgeLbl = c.group === 'sanat' ? 'Söz Sanatı' : 'Düşünceyi Geliştirme Yolu';
          return (
            '<div class="tr-transform-card" data-rh-card="' + idx + '">' +
              '<span class="tr-badge ' + (c.group === 'dusunce' ? 'tr-badge--sun' : '') + '">' + badgeLbl + '</span>' +
              '<p class="tr-example-card__quote" style="margin:10px 0;">“' + escapeHtml(c.sentence) + '”</p>' +
              '<div class="tr-filter-group">' +
                opts.map(function (o) {
                  return '<button type="button" class="tr-mini-btn" data-rh-opt="' + escapeHtml(o) + '">' + escapeHtml(o) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tr-feedback" hidden></div>' +
            '</div>'
          );
        }).join('') +
      '</div>';

    stage.querySelectorAll('[data-rh-card]').forEach(function (card) {
      const idx = Number(card.getAttribute('data-rh-card'));
      const item = cards[idx];
      const fb = card.querySelector('.tr-feedback');
      card.querySelectorAll('[data-rh-opt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const val = btn.getAttribute('data-rh-opt');
          if (val === item.tag) {
            fb.className = 'tr-feedback tr-feedback--ok';
            fb.textContent = 'Doğru (' + item.tag + ')! ' + item.clue;
            addXp(3);
          } else {
            fb.className = 'tr-feedback tr-feedback--err';
            fb.textContent = 'Tekrar dene! İpucu: ' + item.clue;
          }
          fb.hidden = false;
        });
      });
    });
  }

  /* ==========================================================================
     3. SEKME: 4 ETKİLEŞİMLİ TÜRKÇE OYUNU
     ========================================================================== */
  function startGame(gameKey) {
    activeGame = gameKey;
    document.querySelectorAll('[data-game]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-game') === gameKey);
    });

    const data = window.ASIES_TR_DATA.games;
    if (gameKey === 'equiv') {
      gameSession = { key: 'equiv', items: shuffle(data.turkishEquivalents).slice(0, 10), idx: 0, score: 0, streak: 0 };
      renderChoiceGame('Türkçe Karşılığını Bul (“Dilimiz Türkçe”)', 'Yabancı sözcüğün TDK Türkçe karşılığını seç:');
    } else if (gameKey === 'bom') {
      gameSession = { key: 'bom', items: shuffle(data.spellingBom).slice(0, 10), idx: 0, score: 0, streak: 0 };
      renderBomGame();
    } else if (gameKey === 'sound') {
      gameSession = { key: 'sound', items: shuffle(data.soundHunter).slice(0, 10), idx: 0, score: 0, streak: 0 };
      renderChoiceGame('Ses Olayı Avcısı', 'Aşağıdaki sözcükte gerçekleşen ses olayını seç:');
    } else if (gameKey === 'match') {
      gameSession = { key: 'match', roundIdx: 0, score: 0, selectedLeft: null, matched: [] };
      renderMatchGame();
    }
  }

  function renderChoiceGame(title, subtitle) {
    const stage = document.getElementById('tr-game-stage');
    if (!stage || !gameSession) return;

    if (gameSession.idx >= gameSession.items.length) {
      renderGameFinish(stage, title, gameSession.score, gameSession.items.length);
      return;
    }

    const item = gameSession.items[gameSession.idx];
    const promptWord = gameSession.key === 'equiv' ? item.foreign : item.word;
    const hintText = item.hint;
    const opts = shuffle(item.options);

    stage.innerHTML =
      '<div class="tr-game-hud">' +
        '<div><strong>' + escapeHtml(title) + '</strong> • Soru ' + (gameSession.idx + 1) + '/' + gameSession.items.length + '</div>' +
        '<div><span class="tr-badge">Puan: ' + gameSession.score + '</span> <span class="tr-badge tr-badge--sun">Seri: ' + gameSession.streak + '</span></div>' +
      '</div>' +
      '<div class="tr-game-prompt">' +
        '<p class="tr-section-desc" style="margin:0 auto 8px;">' + escapeHtml(subtitle) + '</p>' +
        '<p class="tr-game-word">' + escapeHtml(promptWord) + '</p>' +
        '<p class="tr-example-card__note">İpucu: ' + escapeHtml(hintText) + '</p>' +
      '</div>' +
      '<div class="tr-options-grid">' +
        opts.map(function (o) {
          return '<button type="button" class="tr-option-btn" data-gopt="' + escapeHtml(o) + '">' + escapeHtml(o) + '</button>';
        }).join('') +
      '</div>' +
      '<div id="game-fb" class="tr-feedback" hidden></div>' +
      '<div style="margin-top:14px; text-align:right;"><button type="button" class="bookmark-pill bookmark-pill--accent" id="game-next-btn" hidden>Sonraki &rarr;</button></div>';

    const fb = document.getElementById('game-fb');
    const nextBtn = document.getElementById('game-next-btn');
    const btns = stage.querySelectorAll('[data-gopt]');

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const val = btn.getAttribute('data-gopt');
        btns.forEach(function (b) {
          b.disabled = true;
          if (b.getAttribute('data-gopt') === item.correct) b.classList.add('is-correct');
        });
        if (val === item.correct) {
          gameSession.score++;
          gameSession.streak++;
          addXp(5);
          fb.className = 'tr-feedback tr-feedback--ok';
          fb.textContent = 'Süper! Doğru cevap: ' + item.correct + ' (+5 XP)';
        } else {
          btn.classList.add('is-wrong');
          gameSession.streak = 0;
          fb.className = 'tr-feedback tr-feedback--err';
          fb.textContent = 'Doğru cevap: ' + item.correct;
        }
        fb.hidden = false;
        nextBtn.hidden = false;
      });
    });

    nextBtn.addEventListener('click', function () {
      gameSession.idx++;
      renderChoiceGame(title, subtitle);
    });
  }

  function renderBomGame() {
    const stage = document.getElementById('tr-game-stage');
    if (!stage || !gameSession) return;

    if (gameSession.idx >= gameSession.items.length) {
      renderGameFinish(stage, 'Hızlı Yazım & BOM Avı', gameSession.score, gameSession.items.length);
      return;
    }

    const item = gameSession.items[gameSession.idx];

    stage.innerHTML =
      '<div class="tr-game-hud">' +
        '<div><strong>Hızlı Yazım &amp; BOM Avı</strong> • Cümle ' + (gameSession.idx + 1) + '/' + gameSession.items.length + '</div>' +
        '<div><span class="tr-badge">Puan: ' + gameSession.score + '</span> <span class="tr-badge tr-badge--sun">Seri: ' + gameSession.streak + '</span></div>' +
      '</div>' +
      '<div class="tr-game-prompt">' +
        '<p class="tr-section-desc" style="margin:0 auto 8px;">Bu cümlede yazım kuralları doğru uygulanmış mı?</p>' +
        '<p class="tr-game-word" style="font-size:1.35rem;">“' + escapeHtml(item.text) + '”</p>' +
      '</div>' +
      '<div class="tr-options-grid">' +
        '<button type="button" class="tr-option-btn" data-bom="true" style="text-align:center;">DOĞRU YAZILMIŞ</button>' +
        '<button type="button" class="tr-option-btn" data-bom="false" style="text-align:center;">YANLIŞ (BOM!)</button>' +
      '</div>' +
      '<div id="game-fb" class="tr-feedback" hidden></div>' +
      '<div style="margin-top:14px; text-align:right;"><button type="button" class="bookmark-pill bookmark-pill--accent" id="game-next-btn" hidden>Sonraki Cümle &rarr;</button></div>';

    const fb = document.getElementById('game-fb');
    const nextBtn = document.getElementById('game-next-btn');
    const btns = stage.querySelectorAll('[data-bom]');

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const picked = btn.getAttribute('data-bom') === 'true';
        btns.forEach(function (b) { b.disabled = true; });
        if (picked === item.isCorrect) {
          btn.classList.add('is-correct');
          gameSession.score++;
          gameSession.streak++;
          addXp(5);
          fb.className = 'tr-feedback tr-feedback--ok';
          fb.textContent = 'Doğru bildin! ' + item.explain + ' (+5 XP)';
        } else {
          btn.classList.add('is-wrong');
          gameSession.streak = 0;
          fb.className = 'tr-feedback tr-feedback--err';
          fb.textContent = 'Dikkat! ' + item.explain;
        }
        fb.hidden = false;
        nextBtn.hidden = false;
      });
    });

    nextBtn.addEventListener('click', function () {
      gameSession.idx++;
      renderBomGame();
    });
  }

  function renderMatchGame() {
    const stage = document.getElementById('tr-game-stage');
    const rounds = window.ASIES_TR_DATA.games.matchRounds;
    if (!stage || !gameSession) return;

    if (gameSession.roundIdx >= rounds.length) {
      renderGameFinish(stage, 'Deyim, Atasözü & Kavram Eşleştirme', gameSession.score, rounds.length * 4);
      return;
    }

    const round = rounds[gameSession.roundIdx];
    const leftList = round.pairs.map(function (p, i) { return { idx: i, text: p.left }; });
    if (!gameSession.rightOrder || gameSession.rightOrderRound !== gameSession.roundIdx) {
      gameSession.rightOrder = shuffle(round.pairs.map(function (p, i) { return { idx: i, text: p.right }; }));
      gameSession.rightOrderRound = gameSession.roundIdx;
    }

    stage.innerHTML =
      '<div class="tr-game-hud">' +
        '<div><strong>' + escapeHtml(round.title) + '</strong> (' + (gameSession.roundIdx + 1) + '/' + rounds.length + ' Tur)</div>' +
        '<div><span class="tr-badge">Eşleşen: ' + gameSession.matched.length + '/4</span></div>' +
      '</div>' +
      '<p class="tr-section-desc" style="margin-bottom:14px;">Soldan bir ifade, ardından sağdan doğru anlamını seçerek tüm çiftleri eşleştir.</p>' +
      '<div class="tr-match-board">' +
        '<div class="tr-match-col">' +
          leftList.map(function (item) {
            const matched = gameSession.matched.includes(item.idx);
            const selected = gameSession.selectedLeft === item.idx;
            return '<button type="button" class="tr-match-btn ' + (matched ? 'is-matched' : '') + ' ' + (selected ? 'is-selected' : '') + '" data-ml="' + item.idx + '" ' + (matched ? 'disabled' : '') + '>' + escapeHtml(item.text) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="tr-match-col">' +
          gameSession.rightOrder.map(function (item) {
            const matched = gameSession.matched.includes(item.idx);
            return '<button type="button" class="tr-match-btn ' + (matched ? 'is-matched' : '') + '" data-mr="' + item.idx + '" ' + (matched ? 'disabled' : '') + '>' + escapeHtml(item.text) + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div id="match-fb" class="tr-feedback" hidden></div>';

    stage.querySelectorAll('[data-ml]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        gameSession.selectedLeft = Number(btn.getAttribute('data-ml'));
        renderMatchGame();
      });
    });

    stage.querySelectorAll('[data-mr]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const fb = document.getElementById('match-fb');
        if (gameSession.selectedLeft === null) {
          fb.className = 'tr-feedback tr-feedback--err';
          fb.textContent = 'Önce soldaki sütundan bir ifade seç!';
          fb.hidden = false;
          return;
        }
        const rightIdx = Number(btn.getAttribute('data-mr'));
        if (rightIdx === gameSession.selectedLeft) {
          gameSession.matched.push(rightIdx);
          gameSession.score++;
          gameSession.selectedLeft = null;
          addXp(5);
          if (gameSession.matched.length === 4) {
            gameSession.roundIdx++;
            gameSession.matched = [];
            showToast('Tur tamamlandı! +20 XP');
          }
          renderMatchGame();
        } else {
          btn.classList.add('is-wrong');
          fb.className = 'tr-feedback tr-feedback--err';
          fb.textContent = 'Bu eşleşme uymadı, tekrar dene!';
          fb.hidden = false;
        }
      });
    });
  }

  function renderGameFinish(stage, title, score, total) {
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    stage.innerHTML =
      '<div class="tr-game-prompt">' +
        '<span class="tr-badge">Oyun Tamamlandı</span>' +
        '<p class="tr-game-word" style="margin-top:10px;">' + escapeHtml(title) + '</p>' +
        '<p style="font-size:1.1rem; font-weight:700; margin:8px 0;">Skorun: ' + score + ' / ' + total + ' (%' + pct + ')</p>' +
        '<button type="button" class="bookmark-pill bookmark-pill--accent" id="replay-game-btn">Tekrar Oyna</button>' +
      '</div>';

    document.getElementById('replay-game-btn').addEventListener('click', function () {
      startGame(activeGame);
    });
  }

  /* ==========================================================================
     4. SEKME: 90 SORULUK TEST BANKASI + KARMA DENEME + HATA DEFTERİ
     ========================================================================== */
  function getAllQuestionsFlat() {
    const bank = window.ASIES_TR_QUIZ;
    const all = [];
    Object.keys(bank).forEach(function (tKey) {
      bank[tKey].forEach(function (q) {
        all.push(Object.assign({ theme: tKey }, q));
      });
    });
    return all;
  }

  function showQuizHub() {
    document.getElementById('quiz-hub-view').hidden = false;
    document.getElementById('quiz-play-view').hidden = true;
    document.getElementById('quiz-result-view').hidden = true;

    const grid = document.getElementById('tr-quiz-grid');
    if (!grid) return;

    grid.innerHTML = window.ASIES_TR_DATA.themes.map(function (theme) {
      const questions = window.ASIES_TR_QUIZ[theme.id] || [];
      const best = state.quizBest[theme.id];
      const bestTxt = best
        ? 'En İyi Skor: ' + best.best + ' / ' + best.total + ' (%' + Math.round((best.best / best.total) * 100) + ')'
        : 'Henüz çözülmedi';

      return (
        '<div class="tr-quiz-card">' +
          '<div>' +
            '<div class="tr-theme-card__top">' +
              '<span class="tr-badge ' + (theme.book === 2 ? 'tr-badge--sun' : '') + '">' + escapeHtml(theme.bookLabel) + '</span>' +
              '<span class="tr-mini-tag">' + questions.length + ' Soru</span>' +
            '</div>' +
            '<h3>' + theme.number + '. Tema: ' + escapeHtml(theme.title) + '</h3>' +
            '<p class="tr-example-card__note" style="margin-bottom:14px;">' + escapeHtml(bestTxt) + '</p>' +
          '</div>' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" data-start-quiz="' + theme.id + '">Testi Başlat &rarr;</button>' +
        '</div>'
      );
    }).join('');

    grid.querySelectorAll('[data-start-quiz]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        startThemeQuiz(btn.getAttribute('data-start-quiz'));
      });
    });
  }

  function startThemeQuiz(themeId) {
    const theme = window.ASIES_TR_DATA.themes.find(function (t) { return t.id === themeId; });
    const list = (window.ASIES_TR_QUIZ[themeId] || []).map(function (q) {
      return Object.assign({ theme: themeId }, q);
    });
    if (!theme || !list.length) return;
    beginQuizSession(theme.id, theme.number + '. Tema: ' + theme.title + ' Testi', list, false);
  }

  function startMixedQuiz() {
    const picked = [];
    window.ASIES_TR_DATA.themes.forEach(function (theme) {
      const qs = shuffle(window.ASIES_TR_QUIZ[theme.id] || []).slice(0, 3).map(function (q) {
        return Object.assign({ theme: theme.id }, q);
      });
      picked.push.apply(picked, qs);
    });
    beginQuizSession('mixed', 'Karma 6. Sınıf Türkçe Denemesi (18 Soru)', shuffle(picked), false);
  }

  function startMistakesQuiz() {
    if (!state.mistakes.length) {
      showToast('Harika! Hata Defterin şu an tertemiz.');
      return;
    }
    const all = getAllQuestionsFlat();
    const list = state.mistakes
      .map(function (id) { return all.find(function (q) { return q.id === id; }); })
      .filter(Boolean);
    if (!list.length) {
      state.mistakes = [];
      saveState();
      showToast('Hata Defteri temizlendi!');
      return;
    }
    beginQuizSession('mistakes', 'Akıllı Hata Defteri Tekrarı', list, true);
  }

  function beginQuizSession(modeKey, title, questions, isMistakeMode) {
    quizSession = {
      modeKey: modeKey,
      title: title,
      questions: questions,
      idx: 0,
      answers: [],
      xpEarned: 0,
      isMistakeMode: isMistakeMode
    };
    document.getElementById('quiz-hub-view').hidden = true;
    document.getElementById('quiz-play-view').hidden = false;
    document.getElementById('quiz-result-view').hidden = true;
    renderQuizQuestion();
    playFlip();
  }

  function renderQuizQuestion() {
    const view = document.getElementById('quiz-play-view');
    if (!view || !quizSession) return;

    if (quizSession.idx >= quizSession.questions.length) {
      finishQuizSession();
      return;
    }

    const q = quizSession.questions[quizSession.idx];
    const letters = ['A', 'B', 'C', 'D'];

    view.innerHTML =
      '<div class="tr-breadcrumb">' +
        '<button type="button" class="bookmark-pill" id="abort-quiz-btn">&larr; Test Listesine Dön</button>' +
        '<span class="tr-breadcrumb__crumb">' + escapeHtml(quizSession.title) + '</span>' +
      '</div>' +
      '<div class="tr-quiz-play-card">' +
        '<div class="tr-game-hud">' +
          '<div><span class="tr-badge">Soru ' + (quizSession.idx + 1) + ' / ' + quizSession.questions.length + '</span> <span class="tr-badge tr-badge--sun">' + escapeHtml(q.topic) + '</span></div>' +
          '<button type="button" class="tr-mini-btn" id="quiz-hint-btn">İpucu Göster</button>' +
        '</div>' +
        '<p class="tr-quiz-stem">' + escapeHtml(q.q) + '</p>' +
        '<div id="quiz-hint-box" class="tr-hint-box" hidden><strong>İpucu:</strong> ' + escapeHtml(q.hint) + '</div>' +
        '<div class="tr-options-grid">' +
          q.options.map(function (opt, i) {
            return '<button type="button" class="tr-option-btn" data-qo="' + i + '"><strong>' + letters[i] + ')</strong> ' + escapeHtml(opt) + '</button>';
          }).join('') +
        '</div>' +
        '<div id="quiz-fb" class="tr-feedback" hidden></div>' +
        '<div style="margin-top:16px; display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap;">' +
          '<button type="button" class="tr-mini-btn" id="quiz-save-note-btn" hidden>+ Çözümü Notlarıma Ekle</button>' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="quiz-next-btn" hidden>' +
            (quizSession.idx + 1 === quizSession.questions.length ? 'Sonuçları Gör &rarr;' : 'Sonraki Soru &rarr;') +
          '</button>' +
        '</div>' +
      '</div>';

    document.getElementById('abort-quiz-btn').addEventListener('click', showQuizHub);

    document.getElementById('quiz-hint-btn').addEventListener('click', function () {
      document.getElementById('quiz-hint-box').hidden = false;
    });

    const fb = document.getElementById('quiz-fb');
    const nextBtn = document.getElementById('quiz-next-btn');
    const saveNoteBtn = document.getElementById('quiz-save-note-btn');
    const btns = view.querySelectorAll('[data-qo]');

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const chosen = Number(btn.getAttribute('data-qo'));
        const correct = chosen === q.answer;
        btns.forEach(function (b) { b.disabled = true; });
        btns[q.answer].classList.add('is-correct');

        if (correct) {
          const reward = quizSession.isMistakeMode ? 10 : 5;
          quizSession.xpEarned += reward;
          addXp(reward);
          // Hata defterinden çıkar
          if (state.mistakes.includes(q.id)) {
            state.mistakes = state.mistakes.filter(function (id) { return id !== q.id; });
            saveState();
          }
          fb.className = 'tr-feedback tr-feedback--ok';
          fb.textContent = 'Doğru! ' + q.explain + ' (+' + reward + ' XP)';
        } else {
          btn.classList.add('is-wrong');
          if (!state.mistakes.includes(q.id)) {
            state.mistakes.push(q.id);
            saveState();
          }
          fb.className = 'tr-feedback tr-feedback--err';
          fb.textContent = 'Yanlış! Doğru cevap ' + letters[q.answer] + ' şıkkı. ' + q.explain + ' (Hata Defterine eklendi)';
        }

        quizSession.answers.push({ q: q, chosen: chosen, correct: correct });
        fb.hidden = false;
        nextBtn.hidden = false;
        saveNoteBtn.hidden = false;
      });
    });

    saveNoteBtn.addEventListener('click', function () {
      saveToNotes('Soru Notu — ' + q.topic, 'Soru: ' + q.q + '\nDoğru Cevap: ' + q.options[q.answer] + '\nAçıklama: ' + q.explain, {
        category: 'Test Çözümü',
        color: 'sun'
      });
    });

    nextBtn.addEventListener('click', function () {
      quizSession.idx++;
      renderQuizQuestion();
    });
  }

  function finishQuizSession() {
    document.getElementById('quiz-play-view').hidden = true;
    const resView = document.getElementById('quiz-result-view');
    resView.hidden = false;

    const total = quizSession.answers.length;
    const correctCount = quizSession.answers.filter(function (a) { return a.correct; }).length;
    const wrongCount = total - correctCount;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    if (/^t[1-6]$/.test(quizSession.modeKey)) {
      const prev = state.quizBest[quizSession.modeKey];
      if (!prev || correctCount > prev.best) {
        state.quizBest[quizSession.modeKey] = { best: correctCount, total: total };
        saveState();
      }
    }

    const letters = ['A', 'B', 'C', 'D'];
    const reviewHtml = quizSession.answers.map(function (a, i) {
      return (
        '<div class="tr-review-item ' + (a.correct ? '' : 'tr-review-item--wrong') + '">' +
          '<p style="margin:0 0 4px; font-weight:700;">' + (i + 1) + '. [' + escapeHtml(a.q.topic) + '] ' + escapeHtml(a.q.q) + '</p>' +
          '<p style="margin:0 0 4px; font-size:0.88rem;">' +
            'Senin Cevabın: <strong>' + letters[a.chosen] + ') ' + escapeHtml(a.q.options[a.chosen]) + '</strong> • ' +
            'Doğru Cevap: <strong>' + letters[a.q.answer] + ') ' + escapeHtml(a.q.options[a.q.answer]) + '</strong>' +
          '</p>' +
          '<p class="tr-example-card__note">' + escapeHtml(a.q.explain) + '</p>' +
        '</div>'
      );
    }).join('');

    resView.innerHTML =
      '<div class="tr-quiz-play-card">' +
        '<span class="tr-badge">Değerlendirme Tamamlandı</span>' +
        '<h2 class="tr-section-title" style="margin-top:8px;">' + escapeHtml(quizSession.title) + '</h2>' +
        '<div class="tr-result-stats">' +
          '<div class="tr-stat-box"><span class="tr-stat-box__val">' + correctCount + '</span><span class="tr-stat-box__lbl">Doğru</span></div>' +
          '<div class="tr-stat-box tr-stat-box--warn"><span class="tr-stat-box__val">' + wrongCount + '</span><span class="tr-stat-box__lbl">Yanlış</span></div>' +
          '<div class="tr-stat-box"><span class="tr-stat-box__val">%' + pct + '</span><span class="tr-stat-box__lbl">Başarı</span></div>' +
          '<div class="tr-stat-box"><span class="tr-stat-box__val">+' + quizSession.xpEarned + ' XP</span><span class="tr-stat-box__lbl">Kazanılan Puan</span></div>' +
        '</div>' +
        '<div class="tr-filter-group" style="margin-bottom:16px;">' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="res-back-hub-btn">Test Listesine Dön</button>' +
          '<button type="button" class="bookmark-pill" id="res-retry-btn">Bu Testi Tekrar Çöz</button>' +
        '</div>' +
        '<h3 style="font-family:var(--font-book); margin:16px 0 8px;">Soru Bazlı Çözümlü İnceleme</h3>' +
        '<div class="tr-review-list">' + reviewHtml + '</div>' +
      '</div>';

    document.getElementById('res-back-hub-btn').addEventListener('click', showQuizHub);
    document.getElementById('res-retry-btn').addEventListener('click', function () {
      if (quizSession.modeKey === 'mixed') startMixedQuiz();
      else if (quizSession.modeKey === 'mistakes') startMistakesQuiz();
      else startThemeQuiz(quizSession.modeKey);
    });

    playFlip();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==========================================================================
     5. SEKME: KAŞGARLI MAHMUT'UN HAZİNE SANDIĞI (54 SÖZ VARLIĞI KARTI)
     ========================================================================== */
  function renderVocab() {
    const grid = document.getElementById('tr-vocab-grid');
    if (!grid) return;

    const q = (document.getElementById('vocab-search').value || '').trim().toLocaleLowerCase('tr');
    const themeFilter = document.getElementById('vocab-theme-filter').value;
    const typeFilter = document.getElementById('vocab-type-filter').value;

    const list = window.ASIES_TR_DATA.vocab.filter(function (v) {
      if (themeFilter !== 'all' && v.theme !== themeFilter) return false;
      if (typeFilter !== 'all' && v.type !== typeFilter) return false;
      if (q) {
        const hay = (v.word + ' ' + v.meaning + ' ' + v.example + ' ' + v.source).toLocaleLowerCase('tr');
        return hay.indexOf(q) !== -1;
      }
      return true;
    });

    if (!list.length) {
      grid.innerHTML = '<div class="tr-transform-card"><p>Aradığın ölçüte uygun söz varlığı kartı bulunamadı.</p></div>';
      return;
    }

    grid.innerHTML = list.map(function (v) {
      const themeNum = v.theme.replace('t', '');
      return (
        '<div class="tr-vocab-card">' +
          '<div>' +
            '<div class="tr-theme-card__top">' +
              '<span class="tr-badge">' + escapeHtml(v.type) + '</span>' +
              '<span class="tr-mini-tag">' + escapeHtml(themeNum + '. Tema') + '</span>' +
            '</div>' +
            '<h3 class="tr-vocab-card__word">' + escapeHtml(v.word) + '</h3>' +
            '<p class="tr-vocab-card__meaning">' + escapeHtml(v.meaning) + '</p>' +
            '<p class="tr-vocab-card__example">“' + escapeHtml(v.example) + '”</p>' +
          '</div>' +
          '<div class="tr-vocab-card__foot">' +
            '<span>' + escapeHtml(v.source) + '</span>' +
            '<button type="button" class="tr-mini-btn" data-save-vocab="' + v.id + '">+ Notlara Ekle</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    grid.querySelectorAll('[data-save-vocab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const vid = btn.getAttribute('data-save-vocab');
        const v = window.ASIES_TR_DATA.vocab.find(function (x) { return x.id === vid; });
        if (!v) return;
        saveToNotes(v.word + ' (' + v.type + ')', 'Anlamı: ' + v.meaning + '\nÖrnek: ' + v.example + '\nKaynak Metin: ' + v.source, {
          category: 'Söz Varlığı',
          color: 'sun'
        });
      });
    });
  }

  /* ==========================================================================
     6. SEKME: SINAV ÖNCESİ HIZLI TEKRAR (12 HAP BİLGİ KARTI)
     ========================================================================== */
  function renderQuickCards() {
    const grid = document.getElementById('tr-quick-grid');
    if (!grid) return;

    grid.innerHTML = window.ASIES_TR_DATA.quickCards.map(function (c, idx) {
      return (
        '<article class="tr-quick-card">' +
          '<div>' +
            '<span class="tr-badge tr-badge--sun">' + escapeHtml(c.theme) + '</span>' +
            '<h3>' + escapeHtml(c.title) + '</h3>' +
            '<ul>' + c.bullets.map(function (b) { return '<li>' + escapeHtml(b) + '</li>'; }).join('') + '</ul>' +
          '</div>' +
          '<div style="text-align:right;">' +
            '<button type="button" class="tr-mini-btn" data-save-quick="' + idx + '">+ Notlarıma Kaydet</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('[data-save-quick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = Number(btn.getAttribute('data-save-quick'));
        const card = window.ASIES_TR_DATA.quickCards[idx];
        if (!card) return;
        saveToNotes('Hızlı Tekrar: ' + card.title, card.bullets.map(function (b) { return '• ' + b; }).join('\n'), {
          category: 'Hızlı Tekrar',
          color: 'sage'
        });
      });
    });
  }

  /* ==========================================================================
     BAŞLATMA
     ========================================================================== */
  function init() {
    initAudioControls();

    if (window.AsiesDB) {
      window.AsiesDB.progress.recordVisit('tr');
      const student = window.AsiesDB.student.get();
      const greetEl = document.getElementById('tr-greeting');
      if (student && student.name && greetEl) {
        greetEl.innerHTML = 'Hoş geldin <strong>' + escapeHtml(student.name) + '</strong>!';
      }
      updateNotesBadge();
    }

    // Ana sekmeler
    document.querySelectorAll('.tr-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTab(btn.getAttribute('data-tab'));
      });
    });

    // Kompakt HUD Hata Defteri kısayolu
    const hudMistakesBtn = document.getElementById('hud-mistakes-shortcut');
    if (hudMistakesBtn) {
      hudMistakesBtn.addEventListener('click', function () {
        switchTab('quiz');
        startMistakesQuiz();
      });
    }

    // 36 Haftalık Yol Haritası kontrolleri
    document.querySelectorAll('[data-term-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeTermFilter = btn.getAttribute('data-term-filter');
        document.querySelectorAll('[data-term-filter]').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        renderRoadmapPaths();
      });
    });

    const continueWeekBtn = document.getElementById('roadmap-continue-btn');
    if (continueWeekBtn) {
      continueWeekBtn.addEventListener('click', function () {
        openWeekDetail(getActiveWeekNumber());
      });
    }

    const openCertBtn = document.getElementById('open-certificate-btn');
    if (openCertBtn) openCertBtn.addEventListener('click', openCertificateView);

    const backRoadmapBtn = document.getElementById('back-to-roadmap-btn');
    if (backRoadmapBtn) backRoadmapBtn.addEventListener('click', showRoadmapOverview);

    const backFromCertBtn = document.getElementById('back-from-cert-btn');
    if (backFromCertBtn) backFromCertBtn.addEventListener('click', showRoadmapOverview);

    // Sözlük & Hızlı Tekrar alt görünüm geçişi
    document.querySelectorAll('[data-ref-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchReferenceView(btn.getAttribute('data-ref-view'));
      });
    });

    // Dil atölyesi alt sekmeleri
    document.querySelectorAll('[data-lab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderLab(btn.getAttribute('data-lab'));
      });
    });

    // Oyun alt sekmeleri
    document.querySelectorAll('[data-game]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        startGame(btn.getAttribute('data-game'));
      });
    });

    // Karma test & Hata defteri
    const mixedBtn = document.getElementById('start-mixed-quiz-btn');
    if (mixedBtn) mixedBtn.addEventListener('click', startMixedQuiz);

    const mistakesBtn = document.getElementById('start-mistakes-quiz-btn');
    if (mistakesBtn) mistakesBtn.addEventListener('click', startMistakesQuiz);

    // Söz varlığı filtreleri
    ['vocab-search', 'vocab-theme-filter', 'vocab-type-filter'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', renderVocab);
      if (el && el.tagName === 'SELECT') el.addEventListener('change', renderVocab);
    });

    // İlerlemeyi sıfırla
    const resetBtn = document.getElementById('tr-reset-progress-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (confirm('Türkçe dersindeki 36 haftalık ilerleme, mühürler, test skorları ve XP puanı sıfırlansın mı? (Notlarım defterin silinmez.)')) {
          state = cloneDefault();
          saveState();
          showRoadmapOverview();
          showToast('Türkçe ilerlemen sıfırlandı.');
        }
      });
    }

    updateHud();
    showRoadmapOverview();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
