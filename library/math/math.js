/**
 * ASIES — 6. Sınıf Matematik (II. Bölüm) Ana Uygulama Motoru
 * Ferah 5 sekmeli + kompakt HUD + 7 Tema Mührü + sertifika düzeni,
 * 36 haftalık interaktif görevler, 4 canlı atölye, 4 oyun, analiz/hata defteri,
 * bilgi kartları ve ödül mağazası motoru.
 */
(function () {
  'use strict';

  const DATA = window.ASIES_MATH_36;
  const EXTRAS = window.ASIES_MATH_EXTRAS;
  const ACTS = window.ASIES_MATH_ACTIVITIES;
  if (!DATA || !EXTRAS || !ACTS) return;

  const STATE_KEY = 'asies_v1_math_36_state';
  const SEAL_ICONS = ['🔢', '🎲', '🍰', '📊', '⚖️', '📐', '🧊'];

  function todayKey() { return new Date().toISOString().slice(0, 10); }

  function defaultState() {
    return {
      xp: 0,
      coins: 30,
      streak: 1,
      freezeTokens: 1,
      hearts: 5,
      lastActiveDate: todayKey(),
      dailyMissionDate: todayKey(),
      dailyMissionInteractive: 0,
      dailyMissionCorrect: 0,
      dailyMissionClaimed: false,
      freeBrowse: true,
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
        const diff = Math.round((new Date(today) - new Date(st.lastActiveDate)) / 86400000);
        if (diff === 1) st.streak = (st.streak || 1) + 1;
        else if (diff > 1) {
          if (st.freezeTokens > 0) st.freezeTokens -= 1;
          else st.streak = 1;
        }
        st.lastActiveDate = today;
      }
      if (st.dailyMissionDate !== today) {
        st.dailyMissionDate = today;
        st.dailyMissionInteractive = 0;
        st.dailyMissionCorrect = 0;
        st.dailyMissionClaimed = false;
      }
      return st;
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();
  let termFilter = 'all';
  let activeWeek = 1;
  let quizSession = { week: 1, index: 0, hintLevel: 0, answered: false, hadError: false };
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
    toast._t = setTimeout(function () { el.classList.remove('is-visible'); }, 2600);
  }

  function getRank(xp) {
    if (xp >= 900) return 'Seviye 5 • 6. Sınıf Matematik Efsanesi';
    if (xp >= 550) return 'Seviye 4 • Geometri & Problem Ustası';
    if (xp >= 300) return 'Seviye 3 • Formül Mühendisi';
    if (xp >= 120) return 'Seviye 2 • Sayı Stratejisti';
    return 'Seviye 1 • Çırak Kâşif';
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
      if (b) toast('Yeni Rozet: ' + b.icon + ' ' + b.title + '!');
    }
  }

  function checkDailyMission() {
    const doneSteps = Math.min(1, state.dailyMissionInteractive) + Math.min(2, state.dailyMissionCorrect);
    const stEl = document.getElementById('daily-mission-status');
    if (stEl) stEl.textContent = state.dailyMissionClaimed ? '✓ Günün Görevi Tamamlandı!' : (doneSteps + ' / 3 Tamamlandı');
    if (doneSteps >= 3 && !state.dailyMissionClaimed) {
      state.dailyMissionClaimed = true;
      state.xp += 50;
      state.coins += 30;
      saveState();
      toast('🎯 Günün Görevi Tamamlandı! +50 XP & +30 🪙');
    }
  }

  function grantReward(xp, coins, msg) {
    state.xp += xp;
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
     2. KOMPAKT ÜST HUD & 7 TEMA MÜHRÜ
     ======================================================================== */
  function renderHud() {
    if (window.AsiesDB) {
      const st = window.AsiesDB.student.get();
      const greet = document.getElementById('math-greeting');
      const titleTag = state.activeTitle ? ' • <em>' + esc(state.activeTitle) + '</em>' : '';
      if (greet && st && st.name) greet.innerHTML = 'Hoş geldin <strong>' + esc(st.name) + '</strong>' + titleTag + '!';
      const nc = document.getElementById('math-notes-count');
      if (nc) nc.textContent = window.AsiesDB.notes.count('math');
    }

    document.getElementById('math-rank-badge').textContent = getRank(state.xp);
    const mascotEl = document.getElementById('math-mascot');
    if (mascotEl) {
      mascotEl.textContent = state.xp >= 900 ? '👑' : (state.xp >= 550 ? '🦁' : (state.xp >= 300 ? '🦅' : (state.xp >= 120 ? '🦊' : '🦉')));
    }
    document.getElementById('stat-xp').textContent = state.xp + ' XP';
    document.getElementById('stat-coins').textContent = '🪙 ' + state.coins;
    document.getElementById('stat-streak').textContent = '🔥 ' + state.streak + ' Gün';

    const done = state.completedWeeks.length;
    const pct = Math.round((done / 36) * 100);
    const t1 = state.completedWeeks.filter(function (w) { return w <= 18; }).length;
    const t2 = state.completedWeeks.filter(function (w) { return w > 18; }).length;

    document.getElementById('math-progress-fill').style.width = pct + '%';
    document.getElementById('math-progress-text').textContent = done + ' / 36 Hafta (%' + pct + ')';
    document.getElementById('math-terms-summary').textContent = '1. Dönem: ' + t1 + '/18 • 2. Dönem: ' + t2 + '/18';
    document.getElementById('stat-mistakes').textContent = Object.keys(state.mistakes).length;

    let sealedCount = 0;
    const sealsRow = document.getElementById('math-compact-seals');
    sealsRow.innerHTML = DATA.themes.map(function (t, i) {
      const ok = isThemeSealed(t);
      if (ok) sealedCount++;
      return '<span class="seal-badge' + (ok ? ' is-earned' : '') + '" title="' + esc(t.badge + ': ' + t.title) + (ok ? ' (Mühür Kazanıldı!)' : ' (Henüz Açılmadı)') + '">' + SEAL_ICONS[i] + '</span>';
    }).join('');
    document.getElementById('stat-seals').textContent = sealedCount + '/7';

    checkDailyMission();
  }

  /* ========================================================================
     3. 5 ANA SEKME YÖNETİMİ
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
     4. 36 HAFTALIK PLAN (YOL HARİTASI + HAFTA DETAY + SERTİFİKA)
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
    if (contBtn) contBtn.textContent = 'Aktif Haftaya Git (' + nextW + '. Hafta) →';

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
        const badgeText = done ? '✓ Tamamlandı' : (isAct ? '📍 Sıradaki Görev' : (!unlocked ? '🔒 Kilitli' : (iaDone ? '🎮 Etkinlik ✓' : 'Görevi Aç →')));
        const medText = done ? '✓' : (!unlocked ? '🔒' : w.week);

        return (
          '<div class="trail-row ' + side + rowState + '">' +
            '<button type="button" class="roadmap-node' + (done ? ' is-done' : '') + (isAct ? ' is-active' : '') + (!unlocked ? ' is-locked' : '') + '" data-open-week="' + w.week + '"' + (!unlocked ? ' disabled' : '') + '>' +
              '<span class="node-medallion">' + medText + '</span>' +
              '<span class="node-info">' +
                '<span class="roadmap-node__top"><span>' + w.week + '. Hafta</span><span>' + badgeText + '</span></span>' +
                '<span class="roadmap-node__title">' + esc(w.title) + '</span>' +
                '<span class="roadmap-node__meta">' + esc(w.bookPages + ' • ' + w.duration + ' • İnteraktif + Quiz') + '</span>' +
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
            '<span class="math-unit-badge">' + doneInTheme + ' / ' + weeks.length + ' Durak</span>' +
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
    quizSession = { week: wNum, index: 0, hintLevel: 0, answered: false, hadError: false };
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
        '<button type="button" class="step-pill is-active" data-step="1">1. 📖 Keşfet (Mikro-Ders)</button>' +
        '<button type="button" class="step-pill" data-step="2">2. 🎮 Uygula (İnteraktif)</button>' +
        '<button type="button" class="step-pill" data-step="3">3. ✅ Pekiştir (Sorular)</button>' +
      '</div>' +
      '<div id="step-panel-1">' +
        '<ul class="micro-bullets">' + w.microBullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
        '<div class="math-formula-box"><strong>MEB Bilgi Kutusu:</strong> ' + esc(w.infoBox) + '</div>' +
        '<div class="math-example-card">' +
          '<h3 style="margin:0 0 6px;font-family:var(--font-book);">Adım Adım Çözümlü Örnek</h3>' +
          '<p style="margin:0 0 6px;font-weight:700;">' + esc(w.example.q) + '</p>' +
          '<ol style="margin:0 0 8px;padding-left:18px;">' + w.example.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
          '<span class="math-unit-badge">Sonuç: ' + esc(w.example.ans) + '</span>' +
        '</div>' +
        '<div class="math-tip-box"><strong>Altın İpucu:</strong> ' + esc(w.tip) + '</div>' +
        '<div class="math-action-group">' +
          '<button type="button" class="bookmark-pill" id="btn-week-note">📝 Notlarıma Kaydet</button>' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-goto-step2">Adım 2’ye Geç: İnteraktif Etkinlik →</button>' +
        '</div>' +
      '</div>' +
      '<div id="step-panel-2" hidden>' +
        '<div id="week-interactive-slot"></div>' +
        '<div class="math-action-group" style="margin-top:12px;">' +
          '<button type="button" class="bookmark-pill" id="btn-back-step1">← Adım 1 (Ders)</button>' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-goto-step3">Adım 3’e Geç: Soruları Çöz →</button>' +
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
      if (!window.AsiesDB) return;
      window.AsiesDB.notes.save('math', {
        title: w.week + '. Hafta: ' + w.title,
        content: w.microBullets.join('\n') + '\n\nBilgi Kutusu: ' + w.infoBox,
        meta: { unit: t.badge, tag: 'Özet' }
      });
      renderHud();
      toast('Konu özeti Matematik Notlarım defterine kaydedildi!');
    });

    EXTRAS.renderInteractiveWidget(document.getElementById('week-interactive-slot'), w.week, state.solvedInteractive.includes(w.week), function (sw) {
      state.dailyMissionInteractive += 1;
      ACTS.burstConfetti();
      if (!state.solvedInteractive.includes(sw)) {
        state.solvedInteractive.push(sw);
        grantReward(25, 15, 'İnteraktif Görev Tamamlandı!');
      } else {
        checkDailyMission(); saveState();
      }
    });

    renderMiniQuiz();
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
      state.mistakes[qObj.id] = { week: weekObj.week, qId: qObj.id, wrongCount: (state.mistakes[qObj.id] ? state.mistakes[qObj.id].wrongCount + 1 : 1) };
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
          '<p style="margin:0 0 12px;">' + (quizSession.hadError ? 'Yanlış yaptığın sorular Hata Defterine kaydedildi.' : 'Hiç hata yapmadan bitirdin, süpersin!') + '</p>' +
          '<div class="math-action-group">' +
            '<button type="button" class="bookmark-pill" id="mq-retry">Tekrar Çöz</button>' +
            (w.week < 36 ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="mq-next">' + (w.week + 1) + '. Haftaya Geç →</button>' : '') +
          '</div>' +
        '</div>';
      document.getElementById('mq-retry').addEventListener('click', function () {
        quizSession = { week: w.week, index: 0, hintLevel: 0, answered: false, hadError: false };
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
      quizSession.index += 1; quizSession.hintLevel = 0; quizSession.answered = false;
      renderMiniQuiz();
    }, quizSession.index + 1 < w.quiz.length ? 'Sonraki Soru →' : 'Haftayı Bitir 🎉', w.themeId);
  }

  function renderQuestionCard(container, q, label, onAnswer, onNext, nextText, themeId) {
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

    container.innerHTML =
      '<div class="mini-quiz-card">' +
        '<div class="lesson-header">' +
          '<span class="math-unit-badge">' + typeLbl + ' • ' + label + '</span>' +
          (q.hints && q.hints.length ? '<button type="button" class="bookmark-pill" id="q-hint-btn">💡 İpucu Al</button>' : '') +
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
        if (hintLvl < q.hints.length) {
          document.getElementById('q-hint-area').innerHTML += '<div class="hint-box"><strong>İpucu:</strong> ' + esc(q.hints[hintLvl++]) + '</div>';
          if (hintLvl >= q.hints.length) hBtn.disabled = true;
        }
      });
    }

    function done(ok) {
      if (answered) return;
      answered = true;
      onAnswer(ok);
      document.getElementById('q-fb-area').innerHTML =
        '<div class="quiz-feedback-box ' + (ok ? 'is-ok' : 'is-bad') + '">' +
          '<strong>' + (ok ? '✓ Harika! ' : '✗ Yanlış (Hata Defterine eklendi). ') + '</strong>' + esc(q.explanation) +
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
    const name = (st && st.name) ? st.name : 'Sayı Seyyahı Öğrencimiz';
    const done = state.completedWeeks.length;
    document.getElementById('certificate-content').innerHTML =
      '<div class="cert-frame">' +
        '<div style="font-size:2.4rem;">🏆</div>' +
        '<span class="math-unit-badge">ASIES • 6. SINIF MATEMATİK</span>' +
        '<h2>' + (done >= 36 ? 'Matematik Baş Bilgesi Sertifikası' : 'Sayı Seyyahı İlerleme Belgesi') + '</h2>' +
        '<p style="font-size:1.15rem;font-weight:700;">' + esc(name) + '</p>' +
        '<p>36 haftalık MEB 2025 TYMM 6. Sınıf Matematik yolculuğunda şu ana kadar <strong>' + done + ' / 36 hafta</strong> tamamladı, <strong>' + state.xp + ' XP</strong> ve <strong>' + state.unlockedBadges.length + ' rozet</strong> kazandı!</p>' +
        '<button type="button" class="bookmark-pill bookmark-pill--accent" onclick="window.print()">🖨️ Belgeyi Yazdır / PDF Kaydet</button>' +
      '</div>';
  }

  /* ========================================================================
     5. TESTLER, DOĞRU-YANLIŞ ANALİZİ & HATA DEFTERİ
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
        ? '<ul style="margin:0;padding-left:18px;font-size:0.85rem;">' + state.historyLog.slice(0, 6).map(function (h) {
            return '<li>' + (h.ok ? '✓' : '✗') + ' <strong>' + h.week + '. Hafta:</strong> ' + esc(h.prompt) + '...</li>';
          }).join('') + '</ul>'
        : '<p style="margin:0;font-size:0.9rem;">Henüz soru çözülmedi. Aşağıdan bir tema testi başlat!</p>');

    document.getElementById('analytics-themes').innerHTML = DATA.themes.map(function (t) {
      const st = state.themeStats[t.id] || { correct: 0, total: 0 };
      const p = st.total ? Math.round((st.correct / st.total) * 100) : 0;
      return '<div class="report-row"><div class="report-row__top"><span>' + esc(t.badge + ': ' + t.title) + '</span><span>' + (st.total ? '%' + p : '—') + '</span></div><div class="math-progress-track"><div class="math-progress-fill" style="width:' + p + '%;background:' + t.color + ';"></div></div></div>';
    }).join('');

    const mEl = document.getElementById('analytics-mistakes');
    const keys = Object.keys(state.mistakes);
    if (!keys.length) {
      mEl.innerHTML = '<p style="margin:0;">Hata defterin tertemiz! 🌟 Hiç bekleyen yanlış sorun yok.</p>';
    } else {
      mEl.innerHTML = keys.map(function (qId) {
        const f = findQuestion(qId);
        if (!f) return '';
        return '<div class="note-item" style="margin-bottom:10px;"><div class="note-item__header"><strong>' + f.week.week + '. Hafta</strong><span class="math-unit-badge">' + state.mistakes[qId].wrongCount + ' hata</span></div><p style="margin:6px 0 8px;">' + esc(f.q.prompt) + '</p><button type="button" class="bookmark-pill bookmark-pill--accent" data-fix-id="' + qId + '">Bu Soruyu Tekrar Çöz</button></div>';
      }).join('');
      mEl.querySelectorAll('[data-fix-id]').forEach(function (b) {
        b.addEventListener('click', function () {
          const f = findQuestion(b.getAttribute('data-fix-id'));
          if (f) startCustomQuiz('Hata Defteri Tekrarı', [f], true);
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
          '<p style="margin:0 0 12px;font-size:0.86rem;color:var(--ink-secondary);">' + qs.length + ' etkileşimli soru (ipuçlu &amp; çözümlü)</p>' +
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
      recordAnswer(item.week, item.q, ok);
      if (ok) {
        themeQuiz.score++;
        ACTS.burstConfetti();
        if (themeQuiz.isMistakeMode) {
          delete state.mistakes[item.q.id];
          unlockBadge('bug-hunter');
          grantReward(20, 10, 'Hata Düzeltildi!');
        } else {
          grantReward(15, 10, 'Doğru Cevap!');
        }
      } else { saveState(); renderHud(); }
    }, function () {
      themeQuiz.idx++;
      renderCustomQuizStep();
    }, themeQuiz.idx + 1 < themeQuiz.items.length ? 'Sonraki Soru →' : 'Sonucu Gör', item.week.themeId);
  }

  /* ========================================================================
     6. BİLGİ KARTLARI, HIZLI TEKRAR & ÖDÜL SANDIĞI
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
      return '<article class="quick-card"><span class="math-unit-badge">' + esc(c.theme) + '</span><h3 style="margin:4px 0;font-family:var(--font-book);font-size:1.02rem;">' + esc(c.title) + '</h3><p style="margin:0;font-size:0.88rem;">' + esc(c.body) + '</p></article>';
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
          if (state.coins < it.cost) { toast('Yeterli altının yok! Oyun ve derslerle 🪙 kazan.'); return; }
          state.coins -= it.cost;
          if (it.id === 'buy-heart') state.hearts = Math.min(5, state.hearts + 1);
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
     BAŞLAT
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    if (window.AsiesDB) window.AsiesDB.progress.recordVisit('math');
    initAudio();

    document.querySelectorAll('.math-tab').forEach(function (b) {
      b.addEventListener('click', function () { switchTab(b.getAttribute('data-tab')); });
    });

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
