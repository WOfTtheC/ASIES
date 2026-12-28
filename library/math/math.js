/**
 * ASIES — 6. Sınıf Matematik (12–13 Yaş) Ana Uygulama Motoru
 * - Sol Dikey Navigasyon + Sol Bağlamsal Bilgi Kutusu + Öğrenci Analitik Paneli
 * - 36 Haftalık Kıvrılan Yol Haritası (Kilitli / Aktif / Tamamlandı + Serbest Keşif)
 * - 3 Adımlı Mikro-Öğrenme Akışı + Kademeli 2 İpucu (Scaffolding) + İnteraktif Soru Eklentileri
 * - Leitner Aralıklı Tekrar (Bugün / +1 Gün / +3 Gün / +7 Gün) & Can (Kalp) Sistemi
 * - 4 Canlı Atölye, 6 Mini Oyun, 21 Bilgi Kartı, 12 Hızlı Özet, Ödül Mağazası & Haftalık Lig
 */
(function () {
  'use strict';

  const DATA = window.ASIES_MATH_36;
  const EXTRAS = window.ASIES_MATH_EXTRAS;
  const ACTS = window.ASIES_MATH_ACTIVITIES;
  if (!DATA || !EXTRAS || !ACTS) return;

  const STATE_KEY = 'asies_v1_math_36_state';
  const DAILY_XP_GOAL = 100;
  const MAX_HEARTS = 5;
  const DAY_MS = 86400000;
  const LEITNER_INTERVALS = { 1: 0, 2: DAY_MS, 3: 3 * DAY_MS, 4: 7 * DAY_MS };
  const LEITNER_LABELS = { 1: 'Kutu 1 • Bugün', 2: 'Kutu 2 • +1 Gün', 3: 'Kutu 3 • +3 Gün', 4: 'Kutu 4 • +1 Hafta' };
  const SEAL_ICONS = ['🔢', '🎲', '🍰', '📊', '⚖️', '📐', '🧊'];

  function todayKey() { return new Date().toISOString().slice(0, 10); }

  function defaultState() {
    return {
      xp: 0,
      dailyXp: 0,
      coins: 30,
      streak: 1,
      freezeTokens: 1,
      hearts: MAX_HEARTS,
      heartsEnabled: true,
      lastActiveDate: todayKey(),
      dailyMissionDate: todayKey(),
      dailyMissionInteractive: 0,
      dailyMissionCorrect: 0,
      dailyMissionClaimed: false,
      freeBrowse: false,
      completedWeeks: [],
      solvedInteractive: [],
      learnedCards: [],
      ownedRewards: [],
      activeTitle: '',
      unlockedBadges: [],
      totalCorrect: 0,
      totalWrong: 0,
      historyLog: [],
      themeStats: {},
      mistakes: {}
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      const st = Object.assign(defaultState(), raw ? JSON.parse(raw) : {});
      const today = todayKey();
      if (st.lastActiveDate !== today) {
        const diff = Math.round((new Date(today) - new Date(st.lastActiveDate)) / DAY_MS);
        if (diff === 1) st.streak = (st.streak || 1) + 1;
        else if (diff > 1) {
          if (st.freezeTokens > 0) st.freezeTokens -= 1;
          else st.streak = 1;
        }
        st.dailyXp = 0;
        st.lastActiveDate = today;
      }
      if (st.dailyMissionDate !== today) {
        st.dailyMissionDate = today;
        st.dailyMissionInteractive = 0;
        st.dailyMissionCorrect = 0;
        st.dailyMissionClaimed = false;
      }
      // Eski format hata kayıtlarını Leitner yapısına yükselt
      Object.keys(st.mistakes || {}).forEach(function (k) {
        const m = st.mistakes[k];
        if (!m.box) m.box = 1;
        if (!m.dueAt) m.dueAt = Date.now();
      });
      return st;
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();
  let termFilter = 'all';
  let activeWeek = 1;
  let quizSession = { week: 1, index: 0, hadError: false };
  let themeQuiz = null;

  function saveState() { try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch (e) {} }

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function toast(msg) {
    const el = document.getElementById('math-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('is-visible'); }, 2700);
  }

  function getRank(xp) {
    if (xp >= 900) return 'Düzey 5 • 6. Sınıf Matematik Uzmanı';
    if (xp >= 550) return 'Düzey 4 • Problem Çözücü';
    if (xp >= 300) return 'Düzey 3 • Analitik Düşünür';
    if (xp >= 120) return 'Düzey 2 • Gelişen Öğrenci';
    return 'Düzey 1 • Başlangıç';
  }

  function getWeekObj(n) { return DATA.weeks.find(function (w) { return w.week === n; }) || DATA.weeks[0]; }
  function getThemeObj(id) { return DATA.themes.find(function (t) { return t.id === id; }) || DATA.themes[0]; }

  function isWeekUnlocked(n) {
    if (state.freeBrowse || n === 1) return true;
    const maxDone = state.completedWeeks.length ? Math.max.apply(null, state.completedWeeks) : 0;
    return n <= maxDone + 1;
  }

  function findQuestion(qId) {
    for (let i = 0; i < DATA.weeks.length; i++) {
      const w = DATA.weeks[i];
      for (let j = 0; j < w.quiz.length; j++) {
        if (w.quiz[j].id === qId) return { week: w, q: w.quiz[j] };
      }
    }
    return null;
  }

  function isThemeSealed(theme) {
    const ws = DATA.weeks.filter(function (w) { return w.themeId === theme.id; });
    return ws.length > 0 && ws.every(function (w) { return state.completedWeeks.includes(w.week); });
  }

  function unlockBadge(id) {
    if (!state.unlockedBadges.includes(id)) {
      state.unlockedBadges.push(id);
      const b = DATA.badges.find(function (x) { return x.id === id; });
      if (b) toast('Yeni Rozet Kazanıldı: ' + b.icon + ' ' + b.title);
    }
  }

  function checkDailyMission() {
    const doneSteps = Math.min(1, state.dailyMissionInteractive) + Math.min(2, state.dailyMissionCorrect);
    const stEl = document.getElementById('daily-mission-status');
    if (stEl) stEl.textContent = state.dailyMissionClaimed ? '✓ Günlük Hedef Tamamlandı' : (doneSteps + ' / 3 Tamamlandı');
    if (doneSteps >= 3 && !state.dailyMissionClaimed) {
      state.dailyMissionClaimed = true;
      state.xp += 50;
      state.dailyXp += 50;
      state.coins += 30;
      saveState();
      toast('🎯 Günün Hedefi Tamamlandı! +50 XP & +30 🪙');
    }
  }

  function grantReward(xp, coins, msg) {
    state.xp += xp;
    state.dailyXp += xp;
    state.coins += coins;
    if (state.completedWeeks.length >= 1) unlockBadge('first-step');
    if (state.streak >= 3) unlockBadge('streak-3');
    if (state.xp >= 300) unlockBadge('xp-300');
    if (state.solvedInteractive.length >= 1) unlockBadge('lab-explorer');
    if (state.completedWeeks.filter(function (w) { return w <= 18; }).length >= 5) unlockBadge('term1-master');
    if (state.completedWeeks.includes(36)) unlockBadge('math-master');
    checkDailyMission();
    saveState();
    renderHud();
    if (msg) toast('+' + xp + ' XP, +' + coins + ' 🪙 • ' + msg);
  }

  /* ========================================================================
     1. ANA SAYFA SES & MELODİ SİSTEMİ
     ======================================================================== */
  function initAudio() {
    if (!window.AsiesAudio) return;
    const sBtn = document.getElementById('sound-toggle-btn'), sLbl = document.getElementById('sound-toggle-label');
    if (sBtn) {
      const sync = function () { if (sLbl) sLbl.textContent = window.AsiesAudio.isEnabled() ? 'Sayfa Sesi: Açık' : 'Sayfa Sesi: Kapalı'; };
      sync(); sBtn.addEventListener('click', function () { window.AsiesAudio.toggle(); sync(); });
    }
    const mBtn = document.getElementById('music-toggle-btn'), mLbl = document.getElementById('music-toggle-label');
    if (mBtn) {
      const sync = function () { if (mLbl) mLbl.textContent = window.AsiesAudio.isMusicEnabled() ? 'Müzik: Açık' : 'Müzik: Kapalı'; };
      sync(); mBtn.addEventListener('click', function () { window.AsiesAudio.toggleMusic(); sync(); });
    }
    const sl = document.getElementById('music-volume-slider'), vv = document.getElementById('music-volume-value');
    if (sl) {
      const pct = Math.round(window.AsiesAudio.getMusicVolume() * 100);
      sl.value = String(pct); if (vv) vv.textContent = '%' + pct;
      sl.addEventListener('input', function () { const v = Number(sl.value); if (vv) vv.textContent = '%' + v; window.AsiesAudio.setMusicVolume(v / 100); });
    }
    const modeBtns = document.querySelectorAll('[data-music-mode]');
    const syncModes = function () { const m = window.AsiesAudio.getMusicMode(); modeBtns.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-music-mode') === m); }); };
    syncModes();
    modeBtns.forEach(function (b) { b.addEventListener('click', function () { window.AsiesAudio.setMusicMode(b.getAttribute('data-music-mode')); syncModes(); }); });
    const tLbl = document.getElementById('current-track-label');
    const updT = function (t) { if (tLbl && t) tLbl.textContent = 'Çalan: ' + t.name; };
    updT(window.AsiesAudio.getCurrentTrack());
    window.AsiesAudio.onTrackChange(updT);
    if (window.AsiesAudio.isMusicEnabled()) window.AsiesAudio.startMusic();
  }

  /* ========================================================================
     2. SOL PANEL HUD, ÖĞRENCİ GİRİŞİ & BAĞLAMSAL BİLGİ KUTUSU
     ======================================================================== */
  function updateLeftInfoBox(weekNum) {
    const w = getWeekObj(weekNum);
    const t = getThemeObj(w.themeId);
    const bEl = document.getElementById('side-infobox-badge');
    const rEl = document.getElementById('side-infobox-rule');
    const tEl = document.getElementById('side-infobox-tip');
    if (bEl) bEl.textContent = w.week + '. Hafta • ' + t.badge;
    if (rEl) rEl.innerHTML = '<strong>' + esc(w.title) + ':</strong> ' + esc(w.infoBox);
    if (tEl) tEl.innerHTML = '<strong>💡 İpucu:</strong> ' + esc(w.tip);
  }

  function renderHud() {
    const st = window.AsiesDB ? window.AsiesDB.student.get() : null;
    const greet = document.getElementById('math-greeting');
    const hdrLabel = document.getElementById('header-student-label');
    const titleTag = state.activeTitle ? ' (' + state.activeTitle + ')' : '';
    if (st && st.name) {
      if (greet) greet.textContent = st.name + titleTag;
      if (hdrLabel) hdrLabel.textContent = st.name;
    } else {
      if (greet) greet.textContent = 'Misafir Öğrenci (6. Sınıf)';
      if (hdrLabel) hdrLabel.textContent = 'Öğrenci Girişi';
    }
    if (window.AsiesDB) {
      const nc = document.getElementById('math-notes-count');
      if (nc) nc.textContent = window.AsiesDB.notes.count('math');
    }

    document.getElementById('math-rank-badge').textContent = getRank(state.xp);
    document.getElementById('stat-xp-coins').textContent = state.xp + ' XP • 🪙 ' + state.coins;
    document.getElementById('stat-streak').textContent = '🔥 ' + state.streak + ' Gün • ❄️ ' + state.freezeTokens;

    const heartsEl = document.getElementById('stat-hearts');
    if (heartsEl) {
      if (!state.heartsEnabled) {
        heartsEl.textContent = '🛡️ Korumalı (Sınırsız)';
      } else {
        let h = '';
        for (let i = 0; i < MAX_HEARTS; i++) h += i < state.hearts ? '❤️' : '🤍';
        heartsEl.textContent = h + ' (' + state.hearts + '/' + MAX_HEARTS + ')';
      }
    }

    const dailyPct = Math.min(100, Math.round((state.dailyXp / DAILY_XP_GOAL) * 100));
    document.getElementById('stat-daily-xp').textContent = state.dailyXp + ' / ' + DAILY_XP_GOAL + ' XP';
    document.getElementById('daily-xp-fill').style.width = dailyPct + '%';

    const done = state.completedWeeks.length;
    const pct = Math.round((done / 36) * 100);
    const t1 = state.completedWeeks.filter(function (w) { return w <= 18; }).length;
    const t2 = state.completedWeeks.filter(function (w) { return w > 18; }).length;

    document.getElementById('math-progress-fill').style.width = pct + '%';
    document.getElementById('math-progress-text').textContent = done + ' / 36 Hafta (%' + pct + ')';
    document.getElementById('math-terms-summary').textContent = '1D:' + t1 + '/18 • 2D:' + t2 + '/18';
    document.getElementById('nav-path-pct').textContent = '%' + pct;
    const mobP = document.getElementById('mobile-progress-pill');
    if (mobP) mobP.textContent = done + ' / 36 Hafta (%' + pct + ')';

    const mCount = Object.keys(state.mistakes).length;
    document.getElementById('stat-mistakes').textContent = mCount;
    document.getElementById('nav-mistakes-count').textContent = mCount;

    let sealedCount = 0;
    const sealsRow = document.getElementById('math-compact-seals');
    sealsRow.innerHTML = DATA.themes.map(function (t, i) {
      const ok = isThemeSealed(t);
      if (ok) sealedCount++;
      return '<span class="seal-badge' + (ok ? ' is-earned' : '') + '" title="' + esc(t.badge + ': ' + t.title) + (ok ? ' (Tamamlandı!)' : ' (Henüz Açılmadı)') + '">' + SEAL_ICONS[i] + '</span>';
    }).join('');
    document.getElementById('stat-seals').textContent = sealedCount + '/7';

    checkDailyMission();
  }

  /* ========================================================================
     3. SOL DİKEY NAVİGASYON YÖNETİMİ
     ======================================================================== */
  function switchTab(tabName) {
    if (window.AsiesAudio) window.AsiesAudio.playPageFlip();
    document.querySelectorAll('.math-tab').forEach(function (b) {
      const on = b.getAttribute('data-tab') === tabName;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    ['roadmap', 'labs', 'games', 'quiz', 'reference'].forEach(function (p) {
      document.getElementById('panel-' + p).hidden = (p !== tabName);
    });
    if (tabName === 'labs') ACTS.renderLab(document.getElementById('math-lab-stage'), document.querySelector('[data-lab].is-active').getAttribute('data-lab'));
    if (tabName === 'games') ACTS.renderGame(document.getElementById('math-game-stage'), document.querySelector('[data-game].is-active').getAttribute('data-game'), grantReward);
    if (tabName === 'quiz') renderQuizHub();
    if (tabName === 'reference') { renderFlashcards(); renderQuickCards(); renderRewards(); }
  }

  /* ========================================================================
     4. 36 HAFTALIK KIVRILAN YOL HARİTASI + 3 ADIMLI DERS + SERTİFİKA
     ======================================================================== */
  function showRoadmapView(mode) {
    document.getElementById('roadmap-overview-view').hidden = (mode !== 'overview');
    document.getElementById('week-detail-view').hidden = (mode !== 'detail');
    document.getElementById('certificate-view').hidden = (mode !== 'cert');
  }

  function renderRoadmap() {
    const wrap = document.getElementById('math-roadmap-container');
    if (!wrap) return;

    const maxDone = state.completedWeeks.length ? Math.max.apply(null, state.completedWeeks) : 0;
    const nextW = Math.min(36, maxDone + 1);
    const contBtn = document.getElementById('roadmap-continue-btn');
    if (contBtn) contBtn.textContent = 'Aktif Hafta (' + nextW + '. Hafta) →';
    updateLeftInfoBox(activeWeek || nextW);

    const themes = DATA.themes.filter(function (t) { return termFilter === 'all' || String(t.term) === termFilter; });
    wrap.innerHTML = themes.map(function (t, tIdx) {
      const weeks = DATA.weeks.filter(function (w) { return w.themeId === t.id; });
      const doneInTheme = weeks.filter(function (w) { return state.completedWeeks.includes(w.week); }).length;
      const sealed = isThemeSealed(t);

      const nodesHtml = weeks.map(function (w, idx) {
        const done = state.completedWeeks.includes(w.week);
        const unlocked = isWeekUnlocked(w.week);
        const isAct = w.week === nextW && !done;
        const iaDone = state.solvedInteractive.includes(w.week);
        const side = idx % 2 === 0 ? 'trail-row--left' : 'trail-row--right';
        const rowState = done ? ' is-done' : (isAct ? ' is-active' : '');
        const badgeText = done ? '✓ Tamamlandı' : (isAct ? '📍 Aktif Durak' : (!unlocked ? '🔒 Kilitli' : (iaDone ? 'Etkinlik ✓' : 'Açık →')));
        const medText = done ? '✓' : (!unlocked ? '🔒' : w.week);

        return (
          '<div class="trail-row ' + side + rowState + '">' +
            '<button type="button" class="roadmap-node' + (done ? ' is-done' : '') + (isAct ? ' is-active' : '') + (!unlocked ? ' is-locked' : '') + '" data-open-week="' + w.week + '"' + (!unlocked ? ' disabled title="Önceki haftayı tamamlayarak veya Serbest Keşif modunu açarak ilerle"' : '') + '>' +
              '<span class="node-medallion">' + medText + '</span>' +
              '<span class="node-info">' +
                '<span class="roadmap-node__top"><span>' + w.week + '. Hafta</span><span>' + badgeText + '</span></span>' +
                '<span class="roadmap-node__title">' + esc(w.title) + '</span>' +
                '<span class="roadmap-node__meta">' + esc(w.bookPages + ' • ' + w.duration) + '</span>' +
              '</span>' +
            '</button>' +
          '</div>'
        );
      }).join('');

      return (
        '<div class="roadmap-theme-card">' +
          '<div class="roadmap-theme-head">' +
            '<div>' +
              '<span class="math-unit-badge" style="background:' + t.color + ';color:#FCF9EE;">' + SEAL_ICONS[tIdx % SEAL_ICONS.length] + ' ' + esc(t.badge + ' • ' + t.term + '. Dönem') + '</span>' +
              '<h3 style="margin:6px 0 0;font-family:var(--font-book);">' + esc(t.title) + '</h3>' +
            '</div>' +
            '<span class="math-unit-badge">' + doneInTheme + ' / ' + weeks.length + ' Hafta</span>' +
          '</div>' +
          '<div class="trail-canvas">' + nodesHtml + '</div>' +
          '<div class="trail-finish-flag' + (sealed ? ' is-sealed' : '') + '">' +
            (sealed ? '🏆 ' + esc(t.badge) + ' Mührü Kazanıldı!' : '🏁 ' + esc(t.badge) + ' Mührü için tüm durakları tamamla (' + doneInTheme + '/' + weeks.length + ')') +
          '</div>' +
        '</div>'
      );
    }).join('');

    wrap.querySelectorAll('[data-open-week]').forEach(function (b) {
      b.addEventListener('click', function () { openWeekDetail(parseInt(b.getAttribute('data-open-week'), 10)); });
    });
  }

  function openWeekDetail(wNum) {
    if (window.AsiesAudio) window.AsiesAudio.playPageFlip();
    activeWeek = wNum;
    quizSession = { week: wNum, index: 0, hadError: false };
    updateLeftInfoBox(wNum);
    showRoadmapView('detail');

    const w = getWeekObj(wNum), t = getThemeObj(w.themeId);
    document.getElementById('week-detail-crumb').textContent = t.badge + ' • ' + w.week + '. Hafta • ' + w.bookPages;

    const box = document.getElementById('week-detail-content');
    box.innerHTML =
      '<div class="lesson-header">' +
        '<span class="math-unit-badge">' + esc(t.badge + ' — ' + t.title) + '</span>' +
        '<div class="math-action-group">' +
          (w.week > 1 ? '<button type="button" class="bookmark-pill" id="w-prev">← ' + (w.week - 1) + '. Hafta</button>' : '') +
          (w.week < 36 && isWeekUnlocked(w.week + 1) ? '<button type="button" class="bookmark-pill" id="w-next">' + (w.week + 1) + '. Hafta →</button>' : '') +
        '</div>' +
      '</div>' +
      '<h2 class="lesson-title">' + w.week + '. Hafta: ' + esc(w.title) + '</h2>' +
      '<p class="lesson-summary">' + esc(w.summary) + '</p>' +
      '<div class="lesson-stepper" role="tablist" aria-label="Ders adımları">' +
        '<button type="button" class="step-pill is-active" data-step="1">1. Mikro-Ders</button>' +
        '<button type="button" class="step-pill" data-step="2">2. İnteraktif Uygulama</button>' +
        '<button type="button" class="step-pill" data-step="3">3. Mini Quiz (' + w.quiz.length + ' Soru)</button>' +
      '</div>' +
      '<div id="step-panel-1">' +
        '<ul class="micro-bullets">' + w.microBullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
        '<div class="math-formula-box"><strong>Bilgi Kutusu (Sol panelde de sabit):</strong> ' + esc(w.infoBox) + '</div>' +
        '<div class="math-example-card">' +
          '<h3 style="margin:0 0 6px;font-family:var(--font-book);">Adım Adım Çözümlü Örnek</h3>' +
          '<p style="margin:0 0 6px;font-weight:700;">' + esc(w.example.q) + '</p>' +
          '<ol style="margin:0 0 8px;padding-left:18px;">' + w.example.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
          '<span class="math-unit-badge">Sonuç: ' + esc(w.example.ans) + '</span>' +
        '</div>' +
        '<div class="math-tip-box"><strong>Analitik İpucu:</strong> ' + esc(w.tip) + '</div>' +
        '<div class="math-action-group">' +
          '<button type="button" class="bookmark-pill" id="btn-week-note">📝 Notlarıma Kaydet</button>' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-goto-step2">Adım 2: İnteraktif Uygulamaya Geç →</button>' +
        '</div>' +
      '</div>' +
      '<div id="step-panel-2" hidden>' +
        '<div id="week-interactive-slot"></div>' +
        '<div class="math-action-group" style="margin-top:12px;">' +
          '<button type="button" class="bookmark-pill" id="btn-back-step1">← Adım 1 (Ders)</button>' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-goto-step3">Adım 3: Mini Quizi Çöz →</button>' +
        '</div>' +
      '</div>' +
      '<div id="step-panel-3" hidden>' +
        '<div id="mini-quiz-container"></div>' +
      '</div>';

    function setLessonStep(n) {
      if (window.AsiesAudio) window.AsiesAudio.playPageFlip();
      box.querySelectorAll('[data-step]').forEach(function (b) { b.classList.toggle('is-active', Number(b.getAttribute('data-step')) === n); });
      [1, 2, 3].forEach(function (k) { document.getElementById('step-panel-' + k).hidden = (k !== n); });
    }
    box.querySelectorAll('[data-step]').forEach(function (b) {
      b.addEventListener('click', function () { setLessonStep(Number(b.getAttribute('data-step'))); });
    });
    document.getElementById('btn-goto-step2').addEventListener('click', function () { setLessonStep(2); });
    document.getElementById('btn-back-step1').addEventListener('click', function () { setLessonStep(1); });
    document.getElementById('btn-goto-step3').addEventListener('click', function () { setLessonStep(3); });

    const pBtn = document.getElementById('w-prev'), nBtn = document.getElementById('w-next');
    if (pBtn) pBtn.addEventListener('click', function () { openWeekDetail(w.week - 1); });
    if (nBtn) nBtn.addEventListener('click', function () { openWeekDetail(w.week + 1); });

    document.getElementById('btn-week-note').addEventListener('click', function () {
      saveWeekNote(w.week);
    });

    EXTRAS.renderInteractiveWidget(document.getElementById('week-interactive-slot'), w.week, state.solvedInteractive.includes(w.week), function (sw) {
      state.dailyMissionInteractive += 1;
      ACTS.burstConfetti();
      if (!state.solvedInteractive.includes(sw)) {
        state.solvedInteractive.push(sw);
        grantReward(25, 15, 'İnteraktif Etkinlik Tamamlandı!');
      } else {
        checkDailyMission(); saveState();
      }
    });

    renderMiniQuiz();
  }

  function saveWeekNote(weekNum) {
    if (!window.AsiesDB) return;
    const w = getWeekObj(weekNum), t = getThemeObj(w.themeId);
    window.AsiesDB.notes.save('math', {
      title: w.week + '. Hafta: ' + w.title,
      content: w.microBullets.join('\n') + '\n\nBilgi Kutusu: ' + w.infoBox,
      meta: { unit: t.badge, tag: 'Özet' }
    });
    renderHud();
    toast('Konu özeti Matematik Notlarım defterine kaydedildi!');
  }

  function recordAnswer(weekObj, qObj, ok) {
    if (!state.themeStats[weekObj.themeId]) state.themeStats[weekObj.themeId] = { correct: 0, total: 0 };
    state.themeStats[weekObj.themeId].total += 1;
    if (ok) {
      state.themeStats[weekObj.themeId].correct += 1;
      state.totalCorrect += 1;
      state.dailyMissionCorrect += 1;
    } else {
      state.totalWrong += 1;
      if (state.heartsEnabled && state.hearts > 0) state.hearts -= 1;
      const prev = state.mistakes[qObj.id];
      state.mistakes[qObj.id] = {
        week: weekObj.week,
        qId: qObj.id,
        box: 1,
        dueAt: Date.now(),
        wrongCount: prev ? prev.wrongCount + 1 : 1
      };
    }
    state.historyLog.unshift({ week: weekObj.week, prompt: qObj.prompt.slice(0, 62), ok: ok });
    if (state.historyLog.length > 25) state.historyLog.pop();
  }

  function renderMiniQuiz() {
    const box = document.getElementById('mini-quiz-container');
    if (!box) return;
    const w = getWeekObj(quizSession.week);

    if (quizSession.index >= w.quiz.length) {
      if (!state.completedWeeks.includes(w.week)) {
        state.completedWeeks.push(w.week);
        grantReward(30, 20, w.week + '. Hafta Tamamlandı!');
      }
      if (!quizSession.hadError) unlockBadge('flawless');
      saveState(); renderHud(); renderRoadmap();

      box.innerHTML =
        '<div class="mini-quiz-card">' +
          '<h4 style="margin:0 0 8px;font-family:var(--font-book);">Tebrikler! ' + w.week + '. Haftayı Tamamladın 🎉</h4>' +
          '<p style="margin:0 0 12px;">' + (quizSession.hadError ? 'Yanlış yaptığın sorular Aralıklı Tekrar (Hata) kutusuna eklendi; tekrar çözerek kalp ve XP kazanabilirsin.' : 'Bu haftayı hatasız tamamladın — çok iyi gidiyorsun!') + '</p>' +
          '<div class="math-action-group">' +
            '<button type="button" class="bookmark-pill" id="mq-retry">Tekrar Çöz</button>' +
            (w.week < 36 ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="mq-next">' + (w.week + 1) + '. Haftaya Geç →</button>' : '') +
          '</div>' +
        '</div>';
      document.getElementById('mq-retry').addEventListener('click', function () {
        quizSession = { week: w.week, index: 0, hadError: false };
        renderMiniQuiz();
      });
      const nB = document.getElementById('mq-next');
      if (nB) nB.addEventListener('click', function () { openWeekDetail(w.week + 1); });
      return;
    }

    const q = w.quiz[quizSession.index];
    renderQuestionCard(box, q, 'Soru ' + (quizSession.index + 1) + '/' + w.quiz.length, function (ok) {
      recordAnswer(w, q, ok);
      if (ok) { ACTS.burstConfetti(); grantReward(15, 10, 'Doğru Cevap!'); }
      else { quizSession.hadError = true; saveState(); renderHud(); }
    }, function () {
      quizSession.index += 1;
      renderMiniQuiz();
    }, quizSession.index + 1 < w.quiz.length ? 'Sonraki Soru →' : 'Haftayı Tamamla 🎉', w.themeId, w.week);
  }

  function renderNoHeartsNotice(container, retryFn) {
    container.innerHTML =
      '<div class="mini-quiz-card">' +
        '<h4 style="margin:0 0 8px;font-family:var(--font-book);">Canların Tükendi ❤️‍🩹 (Sorun Değil!)</h4>' +
        '<p style="margin:0 0 12px;">Hata yapmaktan çekinme: Hata Kutundaki 1 soruyu tekrar çözerek <strong>+1 ❤️</strong> kazanabilir veya Korumalı Mod’a geçebilirsin.</p>' +
        '<div class="math-action-group">' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="nh-review">🔁 Hata Kutusuna Git (+1 ❤️)</button>' +
          '<button type="button" class="bookmark-pill" id="nh-safe">🛡️ Korumalı Mod’u Aç (Sınırsız Can)</button>' +
        '</div>' +
      '</div>';
    document.getElementById('nh-review').addEventListener('click', function () { switchTab('quiz'); });
    document.getElementById('nh-safe').addEventListener('click', function () {
      state.heartsEnabled = false;
      document.getElementById('toggle-hearts-mode').checked = false;
      saveState(); renderHud();
      toast('Korumalı Mod aktif! Sınırsız canla devam edebilirsin.');
      if (retryFn) retryFn();
    });
  }

  function renderQuestionCard(container, q, label, onAnswer, onNext, nextText, themeId, weekNum, bypassHeartCheck) {
    if (weekNum) updateLeftInfoBox(weekNum);

    if (!bypassHeartCheck && state.heartsEnabled && state.hearts <= 0) {
      renderNoHeartsNotice(container, function () {
        renderQuestionCard(container, q, label, onAnswer, onNext, nextText, themeId, weekNum, true);
      });
      return;
    }

    let hintLvl = 0, answered = false;
    const typeLbl = { mcq: 'Çoktan Seçmeli', tf: 'Doğru / Yanlış', fill: 'Boşluk Doldurma', match: 'Eşleştirme' }[q.type] || 'Soru';
    let body = '';
    if (q.type === 'mcq') {
      const abc = ['A', 'B', 'C', 'D'];
      body = '<div class="quiz-options-grid">' + q.options.map(function (o, i) { return '<button type="button" class="quiz-opt-btn" data-q-mcq="' + i + '"><strong>' + abc[i] + ')</strong> ' + esc(o) + '</button>'; }).join('') + '</div>';
    } else if (q.type === 'tf') {
      body = '<div class="quiz-options-grid"><button type="button" class="quiz-opt-btn" data-q-tf="true">✓ Doğru</button><button type="button" class="quiz-opt-btn" data-q-tf="false">✗ Yanlış</button></div>';
    } else if (q.type === 'fill') {
      body = '<div class="math-input-row"><input type="text" class="math-num-input" id="q-fill-in" placeholder="Cevabını yaz..."><button type="button" class="bookmark-pill bookmark-pill--accent" id="q-fill-ok">Kontrol Et</button></div>';
    } else if (q.type === 'match') {
      const rights = q.pairs.map(function (p) { return p.right; }).slice().sort();
      body = q.pairs.map(function (p, i) {
        return '<div class="match-row"><strong>' + esc(p.left) + '</strong><select class="math-select" data-q-m="' + i + '"><option value="">Seçiniz...</option>' +
          rights.map(function (r) { return '<option value="' + esc(r) + '">' + esc(r) + '</option>'; }).join('') + '</select></div>';
      }).join('') + '<button type="button" class="bookmark-pill bookmark-pill--accent" id="q-match-ok">Kontrol Et</button>';
    }

    const totalHints = (q.hints && q.hints.length) || 0;
    container.innerHTML =
      '<div class="mini-quiz-card">' +
        '<div class="lesson-header">' +
          '<span class="math-unit-badge">' + typeLbl + ' • ' + label + '</span>' +
          (totalHints ? '<button type="button" class="bookmark-pill" id="q-hint-btn">💡 Kademeli İpucu (0/' + totalHints + ')</button>' : '') +
        '</div>' +
        '<p style="margin:0 0 12px;font-family:var(--font-book);font-size:1.06rem;">' + esc(q.prompt) + '</p>' +
        '<div id="q-addon-slot"></div>' +
        body +
        '<div id="q-hint-area"></div>' +
        '<div id="q-fb-area"></div>' +
      '</div>';

    ACTS.attachQuestionAddon(document.getElementById('q-addon-slot'), themeId || 't1');

    const hBtn = document.getElementById('q-hint-btn');
    if (hBtn) {
      hBtn.addEventListener('click', function () {
        if (hintLvl < totalHints) {
          document.getElementById('q-hint-area').innerHTML += '<div class="hint-box"><strong>İpucu ' + (hintLvl + 1) + ':</strong> ' + esc(q.hints[hintLvl]) + '</div>';
          hintLvl++;
          hBtn.textContent = hintLvl >= totalHints ? '💡 Tüm İpuçları Açık' : '💡 İpucu Al (' + hintLvl + '/' + totalHints + ')';
          if (hintLvl >= totalHints) hBtn.disabled = true;
        }
      });
    }

    function done(ok) {
      if (answered) return;
      answered = true;
      onAnswer(ok);
      const praise = ok
        ? '✓ Harika! '
        : 'Harika deneme — nedenine bakalım ve Aralıklı Tekrar kutusuna ekleyelim: ';
      document.getElementById('q-fb-area').innerHTML =
        '<div class="quiz-feedback-box ' + (ok ? 'is-ok' : 'is-bad') + '">' +
          '<strong>' + praise + '</strong>' + esc(q.explanation) +
          '<div style="margin-top:10px;"><button type="button" class="bookmark-pill bookmark-pill--accent" id="q-next-btn">' + nextText + '</button></div>' +
        '</div>';
      document.getElementById('q-next-btn').addEventListener('click', onNext);
    }

    if (q.type === 'mcq') {
      container.querySelectorAll('[data-q-mcq]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (answered) return;
          const c = parseInt(b.getAttribute('data-q-mcq'), 10);
          container.querySelectorAll('[data-q-mcq]').forEach(function (x) {
            x.disabled = true;
            const i = parseInt(x.getAttribute('data-q-mcq'), 10);
            if (i === q.correct) x.classList.add('is-correct'); else if (i === c) x.classList.add('is-wrong');
          });
          done(c === q.correct);
        });
      });
    } else if (q.type === 'tf') {
      container.querySelectorAll('[data-q-tf]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (answered) return;
          const c = b.getAttribute('data-q-tf') === 'true';
          container.querySelectorAll('[data-q-tf]').forEach(function (x) {
            x.disabled = true;
            const v = x.getAttribute('data-q-tf') === 'true';
            if (v === q.correct) x.classList.add('is-correct'); else if (v === c) x.classList.add('is-wrong');
          });
          done(c === q.correct);
        });
      });
    } else if (q.type === 'fill') {
      document.getElementById('q-fill-ok').addEventListener('click', function () {
        const val = (document.getElementById('q-fill-in').value || '').trim().replace('.', ',').toLowerCase();
        done(val === String(q.answer).trim().replace('.', ',').toLowerCase());
      });
    } else if (q.type === 'match') {
      document.getElementById('q-match-ok').addEventListener('click', function () {
        let allOk = true;
        container.querySelectorAll('[data-q-m]').forEach(function (s) {
          if (s.value !== q.pairs[parseInt(s.getAttribute('data-q-m'), 10)].right) allOk = false;
          s.disabled = true;
        });
        done(allOk);
      });
    }
  }

  function renderCertificate() {
    showRoadmapView('cert');
    const st = window.AsiesDB ? window.AsiesDB.student.get() : null;
    const name = (st && st.name) ? st.name : '6. Sınıf Öğrencimiz';
    const done = state.completedWeeks.length;
    document.getElementById('certificate-content').innerHTML =
      '<div class="cert-frame">' +
        '<div style="font-size:2.4rem;">🎓</div>' +
        '<span class="math-unit-badge">ASIES • 6. SINIF MATEMATİK</span>' +
        '<h2>' + (done >= 36 ? '6. Sınıf Matematik Uzmanı Sertifikası' : '6. Sınıf Matematik İlerleme Raporu') + '</h2>' +
        '<p style="font-size:1.15rem;font-weight:700;">' + esc(name) + '</p>' +
        '<p>36 haftalık MEB TYMM 6. Sınıf Matematik programında şu ana kadar <strong>' + done + ' / 36 hafta</strong> tamamladı, <strong>' + state.xp + ' XP</strong>, <strong>' + state.streak + ' günlük seri</strong> ve <strong>' + state.unlockedBadges.length + ' rozet</strong> kazandı.</p>' +
        '<button type="button" class="bookmark-pill bookmark-pill--accent" onclick="window.print()">🖨️ Raporu Yazdır / PDF Kaydet</button>' +
      '</div>';
  }

  /* ========================================================================
     5. TESTLER, GÜÇLÜ/ZAYIF ANALİZ & ARALIKLI TEKRAR (LEITNER)
     ======================================================================== */
  function renderQuizHub() {
    const total = state.totalCorrect + state.totalWrong;
    const rate = total ? Math.round((state.totalCorrect / total) * 100) : 0;

    document.getElementById('analytics-summary').innerHTML =
      '<div class="math-action-group" style="margin-bottom:10px;">' +
        '<span class="math-unit-badge">✓ Doğru: ' + state.totalCorrect + '</span>' +
        '<span class="math-unit-badge">✗ Yanlış: ' + state.totalWrong + '</span>' +
        '<span class="math-unit-badge">📊 Başarı: %' + rate + '</span>' +
      '</div>' +
      (state.historyLog.length
        ? '<ul style="margin:0;padding-left:18px;font-size:0.84rem;">' + state.historyLog.slice(0, 6).map(function (h) {
            return '<li>' + (h.ok ? '✓' : '✗') + ' <strong>' + h.week + '. Hafta:</strong> ' + esc(h.prompt) + '...</li>';
          }).join('') + '</ul>'
        : '<p style="margin:0;font-size:0.88rem;">Henüz soru çözülmedi. Aşağıdan bir tema testi başlatabilirsin!</p>');

    document.getElementById('analytics-themes').innerHTML = DATA.themes.map(function (t) {
      const st = state.themeStats[t.id] || { correct: 0, total: 0 };
      const p = st.total ? Math.round((st.correct / st.total) * 100) : 0;
      const diag = st.total === 0 ? '—' : (p >= 75 ? '%' + p + ' (Güçlü ✓)' : '%' + p + ' (Tekrar Önerilir)');
      return '<div class="report-row"><div class="report-row__top"><span>' + esc(t.badge + ': ' + t.title) + '</span><span>' + diag + '</span></div><div class="math-progress-track"><div class="math-progress-fill" style="width:' + p + '%;background:' + t.color + ';"></div></div></div>';
    }).join('');

    // Leitner Aralıklı Tekrar Kutusu Özeti
    const keys = Object.keys(state.mistakes);
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0 };
    const now = Date.now();
    keys.forEach(function (k) {
      const b = state.mistakes[k].box || 1;
      counts[b] = (counts[b] || 0) + 1;
    });
    document.getElementById('leitner-boxes-bar').innerHTML = [1, 2, 3, 4].map(function (b) {
      return '<div class="leitner-box-pill"><strong>' + counts[b] + ' Soru</strong><span>' + LEITNER_LABELS[b] + '</span></div>';
    }).join('');

    const mEl = document.getElementById('analytics-mistakes');
    if (!keys.length) {
      mEl.innerHTML = '<p style="margin:0;font-size:0.9rem;">Aralıklı tekrar kutun tertemiz! Şu an tekrar bekleyen yanlış sorun yok.</p>';
    } else {
      keys.sort(function (a, b) { return (state.mistakes[a].dueAt || 0) - (state.mistakes[b].dueAt || 0); });
      mEl.innerHTML = keys.map(function (qId) {
        const rec = state.mistakes[qId];
        const f = findQuestion(qId);
        if (!f) return '';
        const due = now >= (rec.dueAt || 0);
        const daysLeft = Math.max(1, Math.ceil(((rec.dueAt || now) - now) / DAY_MS));
        const tag = due
          ? '<span class="leitner-due-tag">Bugün Tekrar Et (' + LEITNER_LABELS[rec.box || 1] + ')</span>'
          : '<span class="leitner-wait-tag">' + daysLeft + ' Gün Sonra (' + LEITNER_LABELS[rec.box || 1] + ')</span>';
        return (
          '<div class="note-item" style="margin-bottom:10px;">' +
            '<div class="note-item__header"><strong>' + f.week.week + '. Hafta</strong>' + tag + '</div>' +
            '<p style="margin:6px 0 8px;">' + esc(f.q.prompt) + '</p>' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" data-fix-id="' + qId + '">' + (due ? 'Tekrar Çöz (+20 XP, +1 ❤️)' : 'Erken Tekrar Et') + '</button>' +
          '</div>'
        );
      }).join('');
      mEl.querySelectorAll('[data-fix-id]').forEach(function (b) {
        b.addEventListener('click', function () {
          const f = findQuestion(b.getAttribute('data-fix-id'));
          if (f) startCustomQuiz('Aralıklı Tekrar Kutusu', [f], true);
        });
      });
    }

    const hub = document.getElementById('math-quiz-hub');
    hub.innerHTML = DATA.themes.map(function (t) {
      const qs = [];
      DATA.weeks.filter(function (w) { return w.themeId === t.id; }).forEach(function (w) {
        w.quiz.forEach(function (q) { qs.push({ week: w, q: q }); });
      });
      return (
        '<div class="panel-card">' +
          '<span class="math-unit-badge" style="background:' + t.color + ';color:#FCF9EE;">' + esc(t.badge) + '</span>' +
          '<h3 style="margin:8px 0 6px;font-family:var(--font-book);">' + esc(t.title) + '</h3>' +
          '<p style="margin:0 0 12px;font-size:0.85rem;color:var(--ink-secondary);">' + qs.length + ' soru (2 ipuçlu &amp; açıklamalı)</p>' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" data-start-tquiz="' + t.id + '">Testi Başlat →</button>' +
        '</div>'
      );
    }).join('');

    hub.querySelectorAll('[data-start-tquiz]').forEach(function (b) {
      b.addEventListener('click', function () {
        const tid = b.getAttribute('data-start-tquiz');
        const t = getThemeObj(tid);
        const list = [];
        DATA.weeks.filter(function (w) { return w.themeId === tid; }).forEach(function (w) {
          w.quiz.forEach(function (q) { list.push({ week: w, q: q }); });
        });
        startCustomQuiz(t.badge + ' — ' + t.title, list, false);
      });
    });
  }

  function startCustomQuiz(title, items, isMistakeMode) {
    themeQuiz = { title: title, items: items, idx: 0, score: 0, isMistakeMode: isMistakeMode };
    const view = document.getElementById('quiz-play-view');
    view.hidden = false;
    view.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    renderCustomQuizStep();
  }

  function renderCustomQuizStep() {
    const view = document.getElementById('quiz-play-view');
    if (!themeQuiz || themeQuiz.idx >= themeQuiz.items.length) {
      const total = themeQuiz ? themeQuiz.items.length : 0;
      view.innerHTML =
        '<div class="panel-card">' +
          '<h3 style="margin:0 0 8px;font-family:var(--font-book);">' + esc(themeQuiz.title) + ' Tamamlandı 🎉</h3>' +
          '<p style="margin:0 0 12px;">Skorun: <strong>' + themeQuiz.score + ' / ' + total + '</strong></p>' +
          '<button type="button" class="bookmark-pill" id="close-tquiz">Testi Kapat</button>' +
        '</div>';
      document.getElementById('close-tquiz').addEventListener('click', function () { view.hidden = true; renderQuizHub(); });
      return;
    }

    const item = themeQuiz.items[themeQuiz.idx];
    renderQuestionCard(view, item.q, themeQuiz.title + ' • ' + (themeQuiz.idx + 1) + '/' + themeQuiz.items.length, function (ok) {
      if (themeQuiz.isMistakeMode) {
        const rec = state.mistakes[item.q.id];
        if (ok) {
          themeQuiz.score++;
          ACTS.burstConfetti();
          if (state.hearts < MAX_HEARTS) state.hearts += 1;
          unlockBadge('bug-hunter');
          const nextBox = (rec ? rec.box : 1) + 1;
          if (nextBox > 4) {
            delete state.mistakes[item.q.id];
            grantReward(30, 15, 'Tamamen Öğrenildi! +1 ❤️');
          } else {
            state.mistakes[item.q.id] = {
              week: item.week.week,
              qId: item.q.id,
              box: nextBox,
              dueAt: Date.now() + LEITNER_INTERVALS[nextBox],
              wrongCount: rec ? rec.wrongCount : 1
            };
            grantReward(20, 10, 'Kutu ' + nextBox + '’e Taşındı! +1 ❤️');
          }
        } else {
          state.mistakes[item.q.id] = { week: item.week.week, qId: item.q.id, box: 1, dueAt: Date.now(), wrongCount: (rec ? rec.wrongCount + 1 : 1) };
          saveState(); renderHud();
        }
      } else {
        recordAnswer(item.week, item.q, ok);
        if (ok) { themeQuiz.score++; ACTS.burstConfetti(); grantReward(15, 10, 'Doğru Cevap!'); }
        else { saveState(); renderHud(); }
      }
    }, function () {
      themeQuiz.idx++;
      renderCustomQuizStep();
    }, themeQuiz.idx + 1 < themeQuiz.items.length ? 'Sonraki Soru →' : 'Sonucu Gör', item.week.themeId, item.week.week, themeQuiz.isMistakeMode);
  }

  /* ========================================================================
     6. BİLGİ KARTLARI, HIZLI TEKRAR, ÖDÜL & LİG
     ======================================================================== */
  function renderFlashcards() {
    const grid = document.getElementById('cards-grid');
    if (!grid) return;
    const q = (document.getElementById('cards-search').value || '').trim().toLowerCase();
    const f = document.getElementById('cards-theme-filter').value;
    const list = EXTRAS.flashcards.filter(function (c) {
      return (f === 'all' || c.themeId === f) && (!q || c.term.toLowerCase().includes(q) || c.def.toLowerCase().includes(q));
    });
    grid.innerHTML = list.map(function (c) {
      const t = getThemeObj(c.themeId), ok = state.learnedCards.includes(c.id);
      return '<div class="flip-card" tabindex="0" role="button"><div class="flip-card__inner"><div class="flip-card__face"><span class="math-unit-badge">' + esc(t.badge) + (ok ? ' • ✓' : '') + '</span><h3 style="margin:8px 0 4px;font-family:var(--font-book);">' + esc(c.term) + '</h3><span style="font-size:0.78rem;color:var(--ink-muted);">Çevirmek için tıkla</span></div><div class="flip-card__face flip-card__back"><p style="margin:0 0 10px;">' + esc(c.def) + '</p><button type="button" class="bookmark-pill" data-learn-c="' + c.id + '">' + (ok ? '✓ Öğrendim' : 'Öğrendim (+5 XP)') + '</button></div></div></div>';
    }).join('');
    grid.querySelectorAll('.flip-card').forEach(function (card) {
      card.addEventListener('click', function (e) { if (!e.target.closest('[data-learn-c]')) { card.classList.toggle('is-flipped'); if (window.AsiesAudio) window.AsiesAudio.playPageFlip(); } });
    });
    grid.querySelectorAll('[data-learn-c]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        const id = b.getAttribute('data-learn-c');
        if (!state.learnedCards.includes(id)) { state.learnedCards.push(id); grantReward(5, 5, 'Bilgi Kartı Öğrenildi!'); renderFlashcards(); }
      });
    });
  }

  function renderQuickCards() {
    const g = document.getElementById('quick-grid');
    if (!g) return;
    g.innerHTML = ACTS.quickCards.map(function (c) {
      return '<article class="quick-card"><span class="math-unit-badge">' + esc(c.theme) + '</span><h3 style="margin:4px 0;font-family:var(--font-book);font-size:1.02rem;">' + esc(c.title) + '</h3><p style="margin:0;font-size:0.86rem;">' + esc(c.body) + '</p></article>';
    }).join('');
  }

  function renderRewards() {
    const shop = document.getElementById('reward-shop');
    if (shop) {
      shop.innerHTML = EXTRAS.rewardShop.map(function (it) {
        const owned = !it.repeatable && state.ownedRewards.includes(it.id);
        const txt = owned ? (state.activeTitle === it.title.replace('Unvan: ', '') ? '✓ Aktif' : 'Kullan') : (it.cost + ' 🪙 Al');
        return '<div class="shop-item"><div>' + it.icon + ' <strong>' + esc(it.title) + '</strong></div><div style="font-size:0.8rem;color:var(--ink-secondary);">' + esc(it.desc) + '</div><button type="button" class="bookmark-pill bookmark-pill--accent" data-buy="' + it.id + '">' + txt + '</button></div>';
      }).join('');
      shop.querySelectorAll('[data-buy]').forEach(function (b) {
        b.addEventListener('click', function () {
          const it = EXTRAS.rewardShop.find(function (x) { return x.id === b.getAttribute('data-buy'); });
          if (!it) return;
          if (!it.repeatable && state.ownedRewards.includes(it.id)) {
            state.activeTitle = it.title.replace('Unvan: ', ''); saveState(); renderHud(); renderRewards(); toast('Unvan aktif: ' + state.activeTitle); return;
          }
          if (state.coins < it.cost) { toast('Yeterli altının yok! Ders ve etkinliklerle 🪙 kazan.'); return; }
          state.coins -= it.cost;
          if (it.id === 'buy-heart') state.hearts = Math.min(MAX_HEARTS, state.hearts + 1);
          else if (it.id === 'buy-freeze') state.freezeTokens += 1;
          else { state.ownedRewards.push(it.id); state.activeTitle = it.title.replace('Unvan: ', ''); }
          saveState(); renderHud(); renderRewards(); toast('Ödül alındı: ' + it.title + ' 🎉');
        });
      });
    }

    const bg = document.getElementById('badges-grid');
    if (bg) {
      bg.innerHTML = DATA.badges.map(function (b) {
        const u = state.unlockedBadges.includes(b.id);
        return '<div class="badge-card' + (u ? ' is-unlocked' : '') + '"><span style="font-size:1.5rem;">' + b.icon + '</span><div><strong>' + esc(b.title) + '</strong><div style="font-size:0.78rem;">' + esc(b.desc) + '</div></div></div>';
      }).join('');
    }

    const lg = document.getElementById('league-tbody');
    if (lg) {
      const st = window.AsiesDB ? window.AsiesDB.student.get() : null;
      const me = (st && st.name ? st.name : 'Sen') + (state.activeTitle ? ' (' + state.activeTitle + ')' : '');
      const rows = DATA.leaguePeers.concat([{ name: me, xp: state.xp, streak: state.streak, isMe: true }]).sort(function (a, b) { return b.xp - a.xp; });
      lg.innerHTML = rows.map(function (r, i) {
        const m = i === 0 ? '🥇' : (i === 1 ? '🥈' : (i === 2 ? '🥉' : (i + 1) + '.'));
        return '<tr class="' + (r.isMe ? 'league-row--me' : '') + '"><td>' + m + '</td><td>' + esc(r.name) + '</td><td>' + r.xp + ' XP</td><td>🔥 ' + r.streak + '</td></tr>';
      }).join('');
    }
  }

  /* ========================================================================
     7. ÖĞRENCİ GİRİŞİ MODALI (AsiesDB.student + demo@demo.com Desteği)
     ======================================================================== */
  function initLoginDialog() {
    const dlg = document.getElementById('student-login-dialog');
    const openBtns = [document.getElementById('header-login-btn'), document.getElementById('side-login-btn')];
    const closeBtn = document.getElementById('close-login-dialog');
    const form = document.getElementById('math-login-form');
    const demoBtn = document.getElementById('demo-login-btn');
    const emailIn = document.getElementById('login-email');
    const nameIn = document.getElementById('login-name');
    const schoolIn = document.getElementById('login-school');

    function openDlg() {
      const cur = window.AsiesDB ? window.AsiesDB.student.get() : null;
      if (cur) {
        nameIn.value = cur.name || '';
        schoolIn.value = cur.school || '';
      }
      if (dlg && dlg.showModal) dlg.showModal();
    }

    openBtns.forEach(function (b) { if (b) b.addEventListener('click', openDlg); });
    if (closeBtn && dlg) closeBtn.addEventListener('click', function () { dlg.close(); });

    if (demoBtn) {
      demoBtn.addEventListener('click', function () {
        emailIn.value = 'demo@demo.com';
        nameIn.value = 'Demo Öğrenci';
        schoolIn.value = '6. Sınıf Demo Ortaokulu';
        if (window.AsiesDB) {
          window.AsiesDB.student.save({ name: nameIn.value, grade: '6. Sınıf', school: schoolIn.value });
        }
        renderHud();
        if (dlg) dlg.close();
        toast('Demo öğrenci hesabıyla giriş yapıldı!');
      });
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (window.AsiesDB) {
          window.AsiesDB.student.save({ name: nameIn.value, grade: '6. Sınıf', school: schoolIn.value });
        }
        renderHud();
        if (dlg) dlg.close();
        toast('Hoş geldin ' + nameIn.value.trim() + '! Profilin kaydedildi.');
      });
    }
  }

  /* ========================================================================
     BAŞLAT
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    if (window.AsiesDB) window.AsiesDB.progress.recordVisit('math');
    initAudio();
    initLoginDialog();

    document.querySelectorAll('.math-tab').forEach(function (b) {
      b.addEventListener('click', function () { switchTab(b.getAttribute('data-tab')); });
    });

    const mobToggle = document.getElementById('mobile-sidebar-toggle');
    const leftRail = document.getElementById('math-left-rail');
    if (mobToggle && leftRail) {
      mobToggle.addEventListener('click', function () { leftRail.classList.toggle('is-collapsed'); });
    }

    const heartsToggle = document.getElementById('toggle-hearts-mode');
    if (heartsToggle) {
      heartsToggle.checked = !!state.heartsEnabled;
      heartsToggle.addEventListener('change', function () {
        state.heartsEnabled = heartsToggle.checked;
        saveState(); renderHud();
      });
    }

    document.getElementById('side-save-note-btn').addEventListener('click', function () { saveWeekNote(activeWeek); });
    document.getElementById('hud-mistakes-shortcut').addEventListener('click', function () { switchTab('quiz'); });

    document.querySelectorAll('[data-term-filter]').forEach(function (b) {
      b.addEventListener('click', function () {
        termFilter = b.getAttribute('data-term-filter');
        document.querySelectorAll('[data-term-filter]').forEach(function (x) { x.classList.toggle('is-active', x === b); });
        renderRoadmap();
      });
    });

    const freeT = document.getElementById('toggle-free-browse');
    freeT.checked = !!state.freeBrowse;
    freeT.addEventListener('change', function () { state.freeBrowse = freeT.checked; saveState(); renderRoadmap(); });

    document.getElementById('roadmap-continue-btn').addEventListener('click', function () {
      const maxDone = state.completedWeeks.length ? Math.max.apply(null, state.completedWeeks) : 0;
      openWeekDetail(Math.min(36, maxDone + 1));
    });
    document.getElementById('open-certificate-btn').addEventListener('click', renderCertificate);
    document.getElementById('back-to-roadmap-btn').addEventListener('click', function () { showRoadmapView('overview'); renderRoadmap(); });
    document.getElementById('back-from-cert-btn').addEventListener('click', function () { showRoadmapView('overview'); });

    document.querySelectorAll('[data-lab]').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('[data-lab]').forEach(function (x) { x.classList.toggle('is-active', x === b); });
        ACTS.renderLab(document.getElementById('math-lab-stage'), b.getAttribute('data-lab'));
      });
    });

    document.querySelectorAll('[data-game]').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('[data-game]').forEach(function (x) { x.classList.toggle('is-active', x === b); });
        ACTS.renderGame(document.getElementById('math-game-stage'), b.getAttribute('data-game'), grantReward);
      });
    });

    document.getElementById('start-mixed-quiz-btn').addEventListener('click', function () {
      const all = [];
      DATA.weeks.forEach(function (w) { w.quiz.forEach(function (q) { all.push({ week: w, q: q }); }); });
      all.sort(function () { return Math.random() - 0.5; });
      startCustomQuiz('Karma 15 Soruluk Deneme', all.slice(0, 15), false);
    });

    document.querySelectorAll('[data-ref-view]').forEach(function (b) {
      b.addEventListener('click', function () {
        const v = b.getAttribute('data-ref-view');
        document.querySelectorAll('[data-ref-view]').forEach(function (x) { x.classList.toggle('is-active', x === b); });
        ['cards', 'quick', 'rewards'].forEach(function (k) { document.getElementById('ref-' + k + '-view').hidden = (k !== v); });
      });
    });

    const cSel = document.getElementById('cards-theme-filter');
    DATA.themes.forEach(function (t) { const o = document.createElement('option'); o.value = t.id; o.textContent = t.badge + ' — ' + t.title; cSel.appendChild(o); });
    cSel.addEventListener('change', renderFlashcards);
    document.getElementById('cards-search').addEventListener('input', renderFlashcards);

    document.getElementById('math-reset-btn').addEventListener('click', function () {
      if (confirm('Matematik ilerlemeni sıfırlamak istediğine emin misin?')) {
        state = defaultState(); saveState(); renderHud(); renderRoadmap(); toast('İlerleme sıfırlandı.');
      }
    });

    renderHud();
    renderRoadmap();
  });
})();
