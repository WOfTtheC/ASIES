/**
 * ASIES — 6. Sınıf Matematik 36 Haftalık Oyunlaştırılmış Öğrenme Motoru
 * Özellikler:
 *  - 36 Haftalık Görsel Yol Haritası (kilitli/aktif/tamamlandı + serbest gezinme)
 *  - Mikro-öğrenme kartları + canlı SVG görselleri
 *  - 4 soru tipi (MCQ, Doğru/Yanlış, Boşluk Doldurma, Eşleştirme) + Kademeli İpucu (Scaffolding)
 *  - Akıllı Hata Kutusu & Aralıklı Tekrar (Leitner kutuları)
 *  - Oyunlaştırma: XP, Seviye, Günlük Seri + Seri Dondurma, 5 Kalp + Yenileme, 8 Rozet, Haftalık Lig
 *  - 4 Canlı MEB 1. Kitap Matematik Laboratuvarı Aracı
 */
(function () {
  'use strict';

  const DATA = window.ASIES_MATH_36;
  if (!DATA) return;

  const STATE_KEY = 'asies_v1_math_36_state';
  const DAILY_XP_GOAL = 100;
  const MAX_HEARTS = 5;

  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function defaultState() {
    return {
      xp: 0,
      dailyXp: 0,
      lastActiveDate: todayKey(),
      streak: 1,
      freezeTokens: 1,
      hearts: MAX_HEARTS,
      freeBrowse: false,
      selectedWeek: 1,
      completedWeeks: [],
      unlockedBadges: [],
      labUsed: false,
      themeStats: {}, // { t1: { correct: 0, total: 0 }, ... }
      mistakes: {}    // { qId: { week, qId, box: 1, nextReviewTs, wrongCount } }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      const st = Object.assign(defaultState(), parsed);
      const today = todayKey();
      if (st.lastActiveDate !== today) {
        const last = new Date(st.lastActiveDate);
        const now = new Date(today);
        const diffDays = Math.round((now - last) / 86400000);
        if (diffDays === 1) {
          st.streak = (st.streak || 1) + 1;
        } else if (diffDays > 1) {
          if (st.freezeTokens > 0) {
            st.freezeTokens -= 1;
          } else {
            st.streak = 1;
          }
        }
        st.dailyXp = 0;
        st.lastActiveDate = today;
      }
      return st;
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();
  let quizSession = { week: 1, index: 0, hintLevel: 0, answered: false, hadError: false };

  function saveState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch (e) {
      // yoksay
    }
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const el = document.getElementById('math-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () {
      el.classList.remove('is-visible');
    }, 2700);
  }

  function getLevel(xp) {
    return Math.floor(xp / 120) + 1;
  }

  function addXp(amount, reason) {
    state.xp += amount;
    state.dailyXp += amount;
    checkBadges();
    saveState();
    renderHud();
    if (reason) showToast('+' + amount + ' XP • ' + reason);
  }

  function unlockBadge(id) {
    if (!state.unlockedBadges.includes(id)) {
      state.unlockedBadges.push(id);
      const b = DATA.badges.find(function (x) { return x.id === id; });
      if (b) showToast('Yeni Rozet Kazandın: ' + b.icon + ' ' + b.title + '!');
    }
  }

  function checkBadges() {
    if (state.completedWeeks.length >= 1) unlockBadge('first-step');
    if (state.streak >= 3) unlockBadge('streak-3');
    if (state.xp >= 300) unlockBadge('xp-300');
    if (state.labUsed) unlockBadge('lab-explorer');
    const term1Done = state.completedWeeks.filter(function (w) { return w <= 18; }).length;
    if (term1Done >= 5) unlockBadge('term1-master');
    if (state.completedWeeks.includes(36)) unlockBadge('math-master');
  }

  function isWeekUnlocked(weekNum) {
    if (state.freeBrowse || weekNum === 1) return true;
    const maxDone = state.completedWeeks.length ? Math.max.apply(null, state.completedWeeks) : 0;
    return weekNum <= maxDone + 1;
  }

  function getWeekObj(weekNum) {
    return DATA.weeks.find(function (w) { return w.week === weekNum; }) || DATA.weeks[0];
  }

  function getThemeObj(themeId) {
    return DATA.themes.find(function (t) { return t.id === themeId; }) || DATA.themes[0];
  }

  function findQuestionById(qId) {
    for (let i = 0; i < DATA.weeks.length; i++) {
      const w = DATA.weeks[i];
      for (let j = 0; j < w.quiz.length; j++) {
        if (w.quiz[j].id === qId) return { week: w, q: w.quiz[j] };
      }
    }
    return null;
  }

  /* ========================================================================
     1. HUD & ÖĞRENCİ BİLGİSİ
     ======================================================================== */
  function initStudentBanner() {
    if (window.AsiesDB) {
      window.AsiesDB.progress.recordVisit('math');
      const st = window.AsiesDB.student.get();
      const greet = document.getElementById('math-welcome');
      if (greet && st && st.name) {
        greet.innerHTML = 'Hoş geldin <strong>' + escapeHtml(st.name) + '</strong>! 36 haftalık 6. Sınıf Matematik yolculuğunda bugün de harika işler çıkaralım.';
      }
      updateNoteCountBadge();
    }
  }

  function updateNoteCountBadge() {
    const badge = document.getElementById('math-notes-count');
    if (badge && window.AsiesDB) {
      const c = window.AsiesDB.notes.count('math');
      badge.textContent = c > 0 ? ' (' + c + ')' : '';
    }
  }

  function renderHud() {
    const streakEl = document.getElementById('hud-streak');
    const streakSub = document.getElementById('hud-streak-sub');
    const xpEl = document.getElementById('hud-xp');
    const xpBar = document.getElementById('hud-xp-bar');
    const heartsEl = document.getElementById('hud-hearts');
    const pathEl = document.getElementById('hud-path');
    const pathBar = document.getElementById('hud-path-bar');
    const mistakeCountPill = document.getElementById('mistakes-count-pill');

    if (streakEl) streakEl.textContent = state.streak + ' Günlük Seri';
    if (streakSub) streakSub.textContent = '❄️ ' + state.freezeTokens + ' Seri Dondurma Hakkı';

    const lvl = getLevel(state.xp);
    const dailyPct = Math.min(100, Math.round((state.dailyXp / DAILY_XP_GOAL) * 100));
    if (xpEl) xpEl.textContent = state.xp + ' XP • Sv. ' + lvl;
    if (xpBar) xpBar.style.width = dailyPct + '%';

    if (heartsEl) {
      let h = '';
      for (let i = 0; i < MAX_HEARTS; i++) {
        h += i < state.hearts ? '❤️' : '🤍';
      }
      heartsEl.textContent = h;
    }

    const doneCount = state.completedWeeks.length;
    const totalPct = Math.round((doneCount / DATA.weeks.length) * 100);
    if (pathEl) pathEl.textContent = doneCount + ' / 36 Hafta (%' + totalPct + ')';
    if (pathBar) pathBar.style.width = totalPct + '%';

    const mCount = Object.keys(state.mistakes).length;
    if (mistakeCountPill) {
      mistakeCountPill.textContent = mCount;
      mistakeCountPill.style.display = mCount > 0 ? 'inline-block' : 'none';
    }
  }

  /* ========================================================================
     2. SEKMELER
     ======================================================================== */
  function initTabs() {
    document.querySelectorAll('[data-math-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.getAttribute('data-math-tab');
        document.querySelectorAll('[data-math-tab]').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        document.querySelectorAll('[data-math-panel]').forEach(function (p) {
          p.classList.toggle('is-active', p.getAttribute('data-math-panel') === target);
        });
        if (target === 'mistakes') renderMistakes();
        if (target === 'gamify') renderGamifyPanel();
        if (target === 'lab' && !state.labUsed) {
          state.labUsed = true;
          checkBadges();
          saveState();
        }
      });
    });
  }

  /* ========================================================================
     3. 36 HAFTALIK GÖRSEL YOL HARİTASI
     ======================================================================== */
  function renderPath() {
    const rail = document.getElementById('path-rail');
    if (!rail) return;

    const maxDone = state.completedWeeks.length ? Math.max.apply(null, state.completedWeeks) : 0;
    const currentWeek = Math.min(36, maxDone + 1);

    rail.innerHTML = DATA.themes.map(function (theme) {
      const themeWeeks = DATA.weeks.filter(function (w) { return w.themeId === theme.id; });
      const nodesHtml = themeWeeks.map(function (w) {
        const isDone = state.completedWeeks.includes(w.week);
        const unlocked = isWeekUnlocked(w.week);
        const isCurrent = w.week === currentWeek && !isDone;
        const isSelected = w.week === state.selectedWeek;
        const cls = [
          'week-node',
          isDone ? 'is-done' : '',
          isCurrent ? 'is-current' : '',
          !unlocked ? 'is-locked' : '',
          isSelected ? 'is-selected' : ''
        ].join(' ');
        const dotText = isDone ? '✓' : (!unlocked ? '🔒' : w.week);
        return (
          '<button type="button" class="' + cls + '" data-week-node="' + w.week + '"' + (!unlocked ? ' disabled' : '') + '>' +
            '<span class="week-node__dot">' + dotText + '</span>' +
            '<span class="week-node__text">' +
              '<span class="week-node__title">' + w.week + '. Hafta: ' + escapeHtml(w.title) + '</span>' +
              '<span class="week-node__meta">' + escapeHtml(w.bookPages + ' • ' + w.duration) + '</span>' +
            '</span>' +
          '</button>'
        );
      }).join('');

      return (
        '<div class="theme-path-card">' +
          '<div class="theme-path-header">' +
            '<div>' +
              '<span class="theme-chip" style="background:' + theme.color + ';">' + escapeHtml(theme.badge + ' • ' + theme.term + '. Dönem') + '</span>' +
              '<h3 class="theme-path-title">' + escapeHtml(theme.title) + '</h3>' +
            '</div>' +
          '</div>' +
          '<div class="nodes-map">' + nodesHtml + '</div>' +
        '</div>'
      );
    }).join('');

    rail.querySelectorAll('[data-week-node]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const wNum = parseInt(btn.getAttribute('data-week-node'), 10);
        selectWeek(wNum);
      });
    });
  }

  function selectWeek(weekNum) {
    state.selectedWeek = weekNum;
    quizSession = { week: weekNum, index: 0, hintLevel: 0, answered: false, hadError: false };
    saveState();
    renderPath();
    renderLessonStage();
  }

  /* ========================================================================
     4. GÖRSEL SVG ŞEMALAR (HER KONUYA ÖZEL)
     ======================================================================== */
  function buildVisualSvg(type) {
    if (type === 'factors' || type === 'primes' || type === 'common') {
      return (
        '<svg width="320" height="90" viewBox="0 0 320 90" aria-label="Çarpan ağacı görseli">' +
          '<circle cx="160" cy="20" r="16" fill="rgba(143,166,104,0.35)" stroke="#6F854C" stroke-width="2"/>' +
          '<text x="160" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">24</text>' +
          '<line x1="148" y1="32" x2="105" y2="58" stroke="#6F854C" stroke-width="2"/>' +
          '<line x1="172" y1="32" x2="215" y2="58" stroke="#6F854C" stroke-width="2"/>' +
          '<circle cx="100" cy="66" r="15" fill="rgba(223,201,123,0.4)" stroke="#B9922F" stroke-width="2"/>' +
          '<text x="100" y="71" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">4</text>' +
          '<circle cx="220" cy="66" r="15" fill="rgba(223,201,123,0.4)" stroke="#B9922F" stroke-width="2"/>' +
          '<text x="220" y="71" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">6</text>' +
          '<text x="160" y="71" text-anchor="middle" font-size="12" fill="currentColor">4 × 6 = 24</text>' +
        '</svg>'
      );
    }
    if (type === 'probability') {
      return (
        '<svg width="340" height="72" viewBox="0 0 340 72" aria-label="Olasılık spektrumu">' +
          '<defs><linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#C97461"/><stop offset="50%" stop-color="#DFC97B"/><stop offset="100%" stop-color="#6F854C"/></linearGradient></defs>' +
          '<rect x="20" y="22" width="300" height="14" rx="7" fill="url(#pg)"/>' +
          '<text x="20" y="54" font-size="11" font-weight="700" fill="currentColor">0 (İmkânsız)</text>' +
          '<text x="170" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">1/2 (Eş Olası)</text>' +
          '<text x="320" y="54" text-anchor="end" font-size="11" font-weight="700" fill="currentColor">1 (Kesin)</text>' +
        '</svg>'
      );
    }
    if (type === 'length') {
      return (
        '<svg width="340" height="76" viewBox="0 0 340 76" aria-label="Uzunluk ölçme merdiveni">' +
          '<text x="170" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Aşağı ×10  |  Yukarı ÷10</text>' +
          '<g font-size="11" font-weight="700" fill="currentColor">' +
            '<rect x="8" y="28" width="40" height="28" rx="6" fill="rgba(143,166,104,0.28)" stroke="#6F854C"/><text x="28" y="46" text-anchor="middle">km</text>' +
            '<rect x="55" y="28" width="40" height="28" rx="6" fill="rgba(143,166,104,0.28)" stroke="#6F854C"/><text x="75" y="46" text-anchor="middle">hm</text>' +
            '<rect x="102" y="28" width="40" height="28" rx="6" fill="rgba(143,166,104,0.28)" stroke="#6F854C"/><text x="122" y="46" text-anchor="middle">dam</text>' +
            '<rect x="149" y="28" width="42" height="28" rx="6" fill="rgba(223,201,123,0.45)" stroke="#B9922F"/><text x="170" y="46" text-anchor="middle">m</text>' +
            '<rect x="198" y="28" width="40" height="28" rx="6" fill="rgba(143,166,104,0.28)" stroke="#6F854C"/><text x="218" y="46" text-anchor="middle">dm</text>' +
            '<rect x="245" y="28" width="40" height="28" rx="6" fill="rgba(143,166,104,0.28)" stroke="#6F854C"/><text x="265" y="46" text-anchor="middle">cm</text>' +
            '<rect x="292" y="28" width="40" height="28" rx="6" fill="rgba(143,166,104,0.28)" stroke="#6F854C"/><text x="312" y="46" text-anchor="middle">mm</text>' +
          '</g>' +
        '</svg>'
      );
    }
    if (type === 'area' || type === 'angles') {
      return (
        '<svg width="260" height="90" viewBox="0 0 260 90" aria-label="Geometri görseli">' +
          '<polygon points="35,76 215,76 135,14" fill="rgba(143,166,104,0.3)" stroke="#6F854C" stroke-width="2.2"/>' +
          '<line x1="135" y1="14" x2="135" y2="76" stroke="#B4533E" stroke-width="2" stroke-dasharray="4 3"/>' +
          '<text x="125" y="88" font-size="11" font-weight="700" fill="currentColor" text-anchor="middle">taban (a)</text>' +
          '<text x="142" y="50" font-size="11" font-weight="700" fill="currentColor">h</text>' +
        '</svg>'
      );
    }
    return (
      '<svg width="300" height="70" viewBox="0 0 300 70" aria-label="Matematik mikro ders görseli">' +
        '<rect x="14" y="16" width="80" height="36" rx="10" fill="rgba(143,166,104,0.28)" stroke="#6F854C"/>' +
        '<text x="54" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">1. Keşfet</text>' +
        '<rect x="110" y="16" width="80" height="36" rx="10" fill="rgba(223,201,123,0.38)" stroke="#B9922F"/>' +
        '<text x="150" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">2. Örnek</text>' +
        '<rect x="206" y="16" width="80" height="36" rx="10" fill="rgba(143,166,104,0.28)" stroke="#6F854C"/>' +
        '<text x="246" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">3. Quiz</text>' +
      '</svg>'
    );
  }

  /* ========================================================================
     5. MİKRO-DERS & ÇOKLU TİPLİ MİNİ QUİZ (SCAFFOLDING İPUÇLU)
     ======================================================================== */
  function renderLessonStage() {
    const stage = document.getElementById('lesson-stage');
    if (!stage) return;

    const w = getWeekObj(state.selectedWeek);
    const theme = getThemeObj(w.themeId);
    const isDone = state.completedWeeks.includes(w.week);

    const bulletsHtml = w.microBullets.map(function (b) {
      return '<li>' + escapeHtml(b) + '</li>';
    }).join('');

    const stepsHtml = w.example.steps.map(function (s) {
      return '<li>' + escapeHtml(s) + '</li>';
    }).join('');

    stage.innerHTML =
      '<div class="lesson-header">' +
        '<span class="math-unit-badge">' + escapeHtml(theme.badge + ' • ' + w.week + '. Hafta • ' + w.bookPages) + '</span>' +
        '<span class="math-unit-badge">' + (isDone ? '✓ Tamamlandı' : '⏱ ' + w.duration + ' Mikro-Ders') + '</span>' +
      '</div>' +
      '<h2 class="lesson-title">' + escapeHtml(w.title) + '</h2>' +
      '<p class="lesson-summary">' + escapeHtml(w.summary) + '</p>' +
      '<div class="lesson-visual-box">' + buildVisualSvg(w.visualType) + '</div>' +
      '<ul class="micro-bullets">' + bulletsHtml + '</ul>' +
      '<div class="math-formula-box"><strong>Bilgi Kutusu:</strong> ' + escapeHtml(w.infoBox) + '</div>' +
      '<div class="math-example-card">' +
        '<h3>Adım Adım Çözümlü Örnek</h3>' +
        '<p style="margin:0 0 8px;font-weight:700;">' + escapeHtml(w.example.q) + '</p>' +
        '<ol style="margin:0 0 10px;padding-left:18px;">' + stepsHtml + '</ol>' +
        '<span class="math-unit-badge">Sonuç: ' + escapeHtml(w.example.ans) + '</span>' +
      '</div>' +
      '<div class="math-tip-box"><strong>Altın İpucu:</strong> ' + escapeHtml(w.tip) + '</div>' +
      '<div class="math-action-group" style="margin-bottom:8px;">' +
        '<button type="button" class="bookmark-pill" id="btn-week-save-note">Notlarıma Ekle</button>' +
        (w.week < 36 && isWeekUnlocked(w.week + 1) ? '<button type="button" class="bookmark-pill" id="btn-week-next">Sonraki Hafta →</button>' : '') +
      '</div>' +
      '<div class="mini-quiz-section">' +
        '<h3 style="margin:0 0 12px;font-family:var(--font-book);">Etkileşimli Mini Quiz (' + w.quiz.length + ' Soru)</h3>' +
        '<div id="mini-quiz-container"></div>' +
      '</div>';

    document.getElementById('btn-week-save-note').addEventListener('click', function () {
      if (!window.AsiesDB) return;
      window.AsiesDB.notes.save('math', {
        title: w.week + '. Hafta: ' + w.title,
        content: w.microBullets.join('\n') + '\n\nBilgi Kutusu: ' + w.infoBox,
        meta: { unit: theme.badge, tag: 'Özet' }
      });
      updateNoteCountBadge();
      showToast('Mikro-ders özeti Matematik Notlarım defterine eklendi!');
    });

    const nextBtn = document.getElementById('btn-week-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () { selectWeek(w.week + 1); });
    }

    renderMiniQuiz();
  }

  function recordThemeStat(themeId, isCorrect) {
    if (!state.themeStats[themeId]) state.themeStats[themeId] = { correct: 0, total: 0 };
    state.themeStats[themeId].total += 1;
    if (isCorrect) state.themeStats[themeId].correct += 1;
  }

  function registerMistake(weekNum, qId) {
    const existing = state.mistakes[qId];
    state.mistakes[qId] = {
      week: weekNum,
      qId: qId,
      box: 1,
      nextReviewTs: Date.now(), // Bugün tekrar kutusu
      wrongCount: existing ? existing.wrongCount + 1 : 1
    };
  }

  function renderMiniQuiz() {
    const box = document.getElementById('mini-quiz-container');
    if (!box) return;

    const w = getWeekObj(quizSession.week);
    if (quizSession.index >= w.quiz.length) {
      const firstCompletion = !state.completedWeeks.includes(w.week);
      if (firstCompletion) {
        state.completedWeeks.push(w.week);
        addXp(30, w.week + '. Hafta Tamamlandı!');
      }
      if (!quizSession.hadError) {
        unlockBadge('flawless');
        if (firstCompletion) addXp(20, 'Hatasız Hafta Bonusu!');
      }
      checkBadges();
      saveState();
      renderHud();
      renderPath();

      box.innerHTML =
        '<div class="mini-quiz-card">' +
          '<h4 style="margin:0 0 8px;font-family:var(--font-book);">Tebrikler! ' + w.week + '. Hafta Mini Quizi Bitti 🎉</h4>' +
          '<p style="margin:0 0 12px;">' + (quizSession.hadError ? 'Hatalı çözdüğün sorular <strong>Hatalarım &amp; Tekrar</strong> kutusuna eklendi; tekrar çözerek kalp ve XP kazanabilirsin!' : 'Hiç hata yapmadan tamamladın! Bu konuda çok iyisin!') + '</p>' +
          '<div class="math-action-group">' +
            '<button type="button" class="bookmark-pill" id="btn-retry-week-quiz">Tekrar Çöz</button>' +
            (w.week < 36 ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-go-next-week">' + (w.week + 1) + '. Haftaya Geç →</button>' : '') +
          '</div>' +
        '</div>';

      document.getElementById('btn-retry-week-quiz').addEventListener('click', function () {
        quizSession = { week: w.week, index: 0, hintLevel: 0, answered: false, hadError: false };
        renderMiniQuiz();
      });
      const goNext = document.getElementById('btn-go-next-week');
      if (goNext) {
        goNext.addEventListener('click', function () { selectWeek(w.week + 1); });
      }
      return;
    }

    const q = w.quiz[quizSession.index];
    const typeLabels = { mcq: 'Çoktan Seçmeli', tf: 'Doğru / Yanlış', fill: 'Boşluk Doldurma', match: 'Eşleştirme' };

    let bodyHtml = '';
    if (q.type === 'mcq') {
      const letters = ['A', 'B', 'C', 'D'];
      bodyHtml = '<div class="quiz-options-grid">' +
        q.options.map(function (opt, i) {
          return '<button type="button" class="quiz-opt-btn" data-mcq="' + i + '"><strong>' + letters[i] + ')</strong> ' + escapeHtml(opt) + '</button>';
        }).join('') + '</div>';
    } else if (q.type === 'tf') {
      bodyHtml =
        '<div class="quiz-options-grid">' +
          '<button type="button" class="quiz-opt-btn" data-tf="true">✓ Doğru</button>' +
          '<button type="button" class="quiz-opt-btn" data-tf="false">✗ Yanlış</button>' +
        '</div>';
    } else if (q.type === 'fill') {
      bodyHtml =
        '<div class="math-input-row">' +
          '<input type="text" id="quiz-fill-input" class="math-num-input" placeholder="Cevabını yaz...">' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-check-fill">Kontrol Et</button>' +
        '</div>';
    } else if (q.type === 'match') {
      const rights = q.pairs.map(function (p) { return p.right; }).slice().sort();
      bodyHtml = '<div class="match-grid">' +
        q.pairs.map(function (p, idx) {
          const opts = rights.map(function (r) {
            return '<option value="' + escapeHtml(r) + '">' + escapeHtml(r) + '</option>';
          }).join('');
          return (
            '<div class="match-row">' +
              '<strong>' + escapeHtml(p.left) + '</strong>' +
              '<select class="math-select" data-match-idx="' + idx + '">' +
                '<option value="">Seçiniz...</option>' + opts +
              '</select>' +
            '</div>'
          );
        }).join('') +
        '</div><div style="margin-top:10px;"><button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-check-match">Eşleştirmeyi Kontrol Et</button></div>';
    }

    const hintBtnHtml = (q.hints && q.hints.length)
      ? '<button type="button" class="bookmark-pill" id="btn-show-hint">💡 İpucu Al</button>'
      : '';

    box.innerHTML =
      '<div class="mini-quiz-card">' +
        '<div class="lesson-header">' +
          '<span class="quiz-type-badge">' + typeLabels[q.type] + ' • Soru ' + (quizSession.index + 1) + '/' + w.quiz.length + '</span>' +
          hintBtnHtml +
        '</div>' +
        '<p class="quiz-prompt">' + escapeHtml(q.prompt) + '</p>' +
        bodyHtml +
        '<div id="quiz-hint-area"></div>' +
        '<div id="quiz-feedback-area"></div>' +
      '</div>';

    const hintBtn = document.getElementById('btn-show-hint');
    if (hintBtn) {
      hintBtn.addEventListener('click', function () {
        if (quizSession.hintLevel < q.hints.length) {
          const area = document.getElementById('quiz-hint-area');
          const hText = q.hints[quizSession.hintLevel];
          quizSession.hintLevel += 1;
          area.innerHTML += '<div class="hint-box"><strong>İpucu ' + quizSession.hintLevel + ':</strong> ' + escapeHtml(hText) + '</div>';
          if (quizSession.hintLevel >= q.hints.length) hintBtn.disabled = true;
        }
      });
    }

    function finishQuestion(isCorrect) {
      if (quizSession.answered) return;
      quizSession.answered = true;
      recordThemeStat(w.themeId, isCorrect);

      if (isCorrect) {
        addXp(15, 'Doğru Cevap!');
      } else {
        quizSession.hadError = true;
        if (state.hearts > 0) state.hearts -= 1;
        registerMistake(w.week, q.id);
        saveState();
        renderHud();
      }

      const fb = document.getElementById('quiz-feedback-area');
      const praise = isCorrect
        ? 'Harika gidiyorsun! ✓ '
        : 'Yaklaştın, üzülme! Bu soruyu Hatalarım kutusuna ekledim. ✗ ';

      fb.innerHTML =
        '<div class="quiz-feedback-box ' + (isCorrect ? 'is-ok' : 'is-bad') + '">' +
          '<strong>' + praise + '</strong>' + escapeHtml(q.explanation) +
          '<div style="margin-top:10px;">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-next-q">' +
              (quizSession.index + 1 < w.quiz.length ? 'Sonraki Soru →' : 'Haftayı Tamamla 🎉') +
            '</button>' +
          '</div>' +
        '</div>';

      document.getElementById('btn-next-q').addEventListener('click', function () {
        quizSession.index += 1;
        quizSession.hintLevel = 0;
        quizSession.answered = false;
        renderMiniQuiz();
      });
    }

    if (q.type === 'mcq') {
      box.querySelectorAll('[data-mcq]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (quizSession.answered) return;
          const chosen = parseInt(btn.getAttribute('data-mcq'), 10);
          box.querySelectorAll('[data-mcq]').forEach(function (b) {
            b.disabled = true;
            const i = parseInt(b.getAttribute('data-mcq'), 10);
            if (i === q.correct) b.classList.add('is-correct');
            else if (i === chosen) b.classList.add('is-wrong');
          });
          finishQuestion(chosen === q.correct);
        });
      });
    } else if (q.type === 'tf') {
      box.querySelectorAll('[data-tf]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (quizSession.answered) return;
          const chosen = btn.getAttribute('data-tf') === 'true';
          box.querySelectorAll('[data-tf]').forEach(function (b) {
            b.disabled = true;
            const v = b.getAttribute('data-tf') === 'true';
            if (v === q.correct) b.classList.add('is-correct');
            else if (v === chosen) b.classList.add('is-wrong');
          });
          finishQuestion(chosen === q.correct);
        });
      });
    } else if (q.type === 'fill') {
      document.getElementById('btn-check-fill').addEventListener('click', function () {
        const val = (document.getElementById('quiz-fill-input').value || '').trim().replace('.', ',');
        const expected = String(q.answer).trim().replace('.', ',');
        finishQuestion(val.toLowerCase() === expected.toLowerCase());
      });
    } else if (q.type === 'match') {
      document.getElementById('btn-check-match').addEventListener('click', function () {
        let allOk = true;
        box.querySelectorAll('[data-match-idx]').forEach(function (sel) {
          const idx = parseInt(sel.getAttribute('data-match-idx'), 10);
          if (sel.value !== q.pairs[idx].right) allOk = false;
          sel.disabled = true;
        });
        finishQuestion(allOk);
      });
    }
  }

  /* ========================================================================
     6. AKILLI HATA KUTUSU & ARALIKLI TEKRAR (LEITNER + KALP YENİLEME)
     ======================================================================== */
  function renderMistakes() {
    const container = document.getElementById('mistakes-container');
    if (!container) return;

    const keys = Object.keys(state.mistakes);
    if (!keys.length) {
      container.innerHTML =
        '<div class="math-lab-card">' +
          '<h2>Hata Kutun Tertemiz! 🌟</h2>' +
          '<p>Şu an yanlış yaptığın bekleyen soru yok. Yol Haritam sekmesinden yeni haftaları çözmeye devam edebilirsin.</p>' +
          (state.hearts < MAX_HEARTS ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-refill-heart-free">❤️ Kalpleri Yenile</button>' : '') +
        '</div>';
      const freeBtn = document.getElementById('btn-refill-heart-free');
      if (freeBtn) {
        freeBtn.addEventListener('click', function () {
          state.hearts = MAX_HEARTS;
          saveState();
          renderHud();
          renderMistakes();
          showToast('Tüm kalplerin yenilendi! ❤️');
        });
      }
      return;
    }

    const boxLabels = { 1: 'Kutu 1 (Bugün)', 2: 'Kutu 2 (+1 Gün)', 3: 'Kutu 3 (+3 Gün)', 4: 'Kutu 4 (+1 Hafta)' };

    container.innerHTML = '<div class="mistakes-grid">' +
      keys.map(function (qId) {
        const rec = state.mistakes[qId];
        const found = findQuestionById(qId);
        if (!found) return '';
        const q = found.q;
        let quickInput = '';
        if (q.type === 'mcq') {
          quickInput = '<div class="math-action-group">' + q.options.map(function (o, i) {
            return '<button type="button" class="bookmark-pill" data-rev-q="' + qId + '" data-rev-val="' + i + '">' + escapeHtml(o) + '</button>';
          }).join('') + '</div>';
        } else if (q.type === 'tf') {
          quickInput =
            '<div class="math-action-group">' +
              '<button type="button" class="bookmark-pill" data-rev-q="' + qId + '" data-rev-val="true">Doğru</button>' +
              '<button type="button" class="bookmark-pill" data-rev-q="' + qId + '" data-rev-val="false">Yanlış</button>' +
            '</div>';
        } else if (q.type === 'fill') {
          quickInput =
            '<div class="math-input-row">' +
              '<input type="text" class="math-num-input" id="rev-fill-' + qId + '" placeholder="Cevap">' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" data-rev-fill="' + qId + '">Tekrar Çöz</button>' +
            '</div>';
        } else {
          quickInput = '<button type="button" class="bookmark-pill bookmark-pill--accent" data-rev-goto="' + rec.week + '">Hafta ' + rec.week + '’de Tekrar Çöz</button>';
        }

        return (
          '<article class="mistake-card">' +
            '<div class="lesson-header">' +
              '<span class="math-unit-badge">' + rec.week + '. Hafta</span>' +
              '<span class="leitner-pill">🔁 ' + (boxLabels[rec.box] || 'Tekrar') + '</span>' +
            '</div>' +
            '<p style="margin:0;font-weight:700;">' + escapeHtml(q.prompt) + '</p>' +
            quickInput +
          '</article>'
        );
      }).join('') + '</div>';

    function handleReviewResult(qId, ok) {
      if (ok) {
        delete state.mistakes[qId];
        if (state.hearts < MAX_HEARTS) state.hearts += 1;
        unlockBadge('bug-hunter');
        addXp(20, 'Hata Avcısı! +1 Kalp ❤️');
      } else {
        showToast('Tekrar dene! İpucu: Konu özetine göz atabilirsin.');
      }
      saveState();
      renderHud();
      renderMistakes();
    }

    container.querySelectorAll('[data-rev-q]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const qId = btn.getAttribute('data-rev-q');
        const val = btn.getAttribute('data-rev-val');
        const found = findQuestionById(qId);
        if (!found) return;
        const ok = found.q.type === 'mcq'
          ? parseInt(val, 10) === found.q.correct
          : (val === 'true') === found.q.correct;
        handleReviewResult(qId, ok);
      });
    });

    container.querySelectorAll('[data-rev-fill]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const qId = btn.getAttribute('data-rev-fill');
        const found = findQuestionById(qId);
        const inp = document.getElementById('rev-fill-' + qId);
        if (!found || !inp) return;
        const ok = inp.value.trim().replace('.', ',').toLowerCase() === String(found.q.answer).trim().replace('.', ',').toLowerCase();
        handleReviewResult(qId, ok);
      });
    });

    container.querySelectorAll('[data-rev-goto]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const wNum = parseInt(btn.getAttribute('data-rev-goto'), 10);
        document.querySelector('[data-math-tab="path"]').click();
        selectWeek(wNum);
      });
    });
  }

  /* ========================================================================
     7. BAŞARIM, LİG & GÜÇLÜ/GÜÇSÜZ KONU ANALİZ RAPORU
     ======================================================================== */
  function renderGamifyPanel() {
    const badgesEl = document.getElementById('badges-grid');
    const leagueEl = document.getElementById('league-tbody');
    const reportEl = document.getElementById('theme-report');

    if (badgesEl) {
      badgesEl.innerHTML = DATA.badges.map(function (b) {
        const unlocked = state.unlockedBadges.includes(b.id);
        return (
          '<div class="badge-card' + (unlocked ? ' is-unlocked' : '') + '">' +
            '<span class="badge-card__icon">' + b.icon + '</span>' +
            '<div><strong>' + escapeHtml(b.title) + '</strong><div style="font-size:0.78rem;">' + escapeHtml(b.desc) + '</div></div>' +
          '</div>'
        );
      }).join('');
    }

    if (leagueEl) {
      const student = window.AsiesDB ? window.AsiesDB.student.get() : null;
      const myName = (student && student.name) ? student.name + ' (Sen)' : 'Sen';
      const rows = DATA.leaguePeers.concat([{ name: myName, xp: state.xp, streak: state.streak, isMe: true }]);
      rows.sort(function (a, b) { return b.xp - a.xp; });

      leagueEl.innerHTML = rows.map(function (r, idx) {
        const medal = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : (idx + 1) + '.'));
        return (
          '<tr class="' + (r.isMe ? 'league-row--me' : '') + '">' +
            '<td>' + medal + '</td>' +
            '<td>' + escapeHtml(r.name) + '</td>' +
            '<td>' + r.xp + ' XP</td>' +
            '<td>🔥 ' + r.streak + '</td>' +
          '</tr>'
        );
      }).join('');
    }

    if (reportEl) {
      reportEl.innerHTML = DATA.themes.map(function (t) {
        const st = state.themeStats[t.id] || { correct: 0, total: 0 };
        const pct = st.total ? Math.round((st.correct / st.total) * 100) : 0;
        const status = st.total === 0 ? 'Henüz çözülmedi' : (pct >= 75 ? 'Güçlü Konu ✓' : 'Tekrar Önerilir');
        return (
          '<div class="report-row">' +
            '<div class="report-row__top"><span>' + escapeHtml(t.badge + ': ' + t.title) + '</span><span>' + (st.total ? '%' + pct + ' (' + status + ')' : status) + '</span></div>' +
            '<div class="hud-bar"><div class="hud-bar__fill" style="width:' + pct + '%;background:' + t.color + ';"></div></div>' +
          '</div>'
        );
      }).join('');
    }
  }

  /* ========================================================================
     8. 4 CANLI MATEMATİK LABORATUVARI ARACI (MEB 1. KİTAP TEMALARI)
     ======================================================================== */
  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const t = b; b = a % b; a = t; }
    return a || 1;
  }

  function initLabTools() {
    // 1. Bölünebilme, Asal Çarpan & Aralarında Asal
    const divA = document.getElementById('lab-div-a');
    const divB = document.getElementById('lab-div-b');
    const divOut = document.getElementById('lab-div-out');
    if (divA && divB && divOut) {
      const runDiv = function () {
        const a = parseInt(divA.value, 10);
        const b = parseInt(divB.value, 10);
        if (!Number.isFinite(a) || a < 2) { divOut.textContent = '2 veya daha büyük bir sayı gir.'; return; }
        const rules = [2, 3, 4, 5, 6, 9, 10].map(function (r) {
          const ok = a % r === 0;
          return '<span class="math-div-badge ' + (ok ? 'math-div-badge--yes' : 'math-div-badge--no') + '">' + r + ': ' + (ok ? '✓' : '✗') + '</span>';
        }).join('');
        let tmp = a, d = 2, f = [];
        while (d * d <= tmp) { while (tmp % d === 0) { f.push(d); tmp /= d; } d++; }
        if (tmp > 1) f.push(tmp);
        const g = (Number.isFinite(b) && b > 0) ? gcd(a, b) : null;
        divOut.innerHTML =
          '<div><strong>' + a + ':</strong> ' + (f.length === 1 ? 'ASAL SAYI!' : 'Asal Çarpanlar → ' + f.join(' × ')) + '</div>' +
          (g ? '<div style="margin-top:5px;"><strong>' + a + ' ve ' + b + ':</strong> En Büyük Ortak Bölen = ' + g + (g === 1 ? ' → <strong>ARALARINDA ASAL!</strong>' : '') + '</div>' : '') +
          '<div class="math-div-badges">' + rules + '</div>';
      };
      divA.addEventListener('input', runDiv);
      divB.addEventListener('input', runDiv);
      runDiv();
    }

    // 2. Deneysel Olasılık Simülatörü (2. Tema)
    let expTotal = 0, expTarget = 0;
    const probOut = document.getElementById('lab-prob-out');
    const probMarker = document.getElementById('lab-prob-marker');
    const updateProbUi = function () {
      const ratio = expTotal ? (expTarget / expTotal) : 0.5;
      if (probMarker) probMarker.style.left = Math.round(ratio * 100) + '%';
      if (probOut) {
        probOut.innerHTML =
          '<strong>Toplam Deney:</strong> ' + expTotal + ' &nbsp;|&nbsp; ' +
          '<strong>Tura Sayısı:</strong> ' + expTarget + ' &nbsp;|&nbsp; ' +
          '<strong>Göreli Sıklık (Deneysel Olasılık):</strong> ' + (expTotal ? (expTarget + '/' + expTotal + ' ≈ ' + ratio.toFixed(2).replace('.', ',')) : 'Henüz deney yapılmadı');
      }
    };
    document.querySelectorAll('[data-prob-run]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const n = parseInt(btn.getAttribute('data-prob-run'), 10);
        for (let i = 0; i < n; i++) {
          expTotal++;
          if (Math.random() < 0.5) expTarget++;
        }
        updateProbUi();
      });
    });
    const probReset = document.getElementById('lab-prob-reset');
    if (probReset) probReset.addEventListener('click', function () { expTotal = 0; expTarget = 0; updateProbUi(); });
    updateProbUi();

    // 3. Kesir -> Devirli Ondalık & Uzunluk Dönüştürücü (3. Tema)
    const frN = document.getElementById('lab-dec-n');
    const frD = document.getElementById('lab-dec-d');
    const frOut = document.getElementById('lab-dec-out');
    if (frN && frD && frOut) {
      const runDec = function () {
        const n = parseInt(frN.value, 10) || 0;
        const d = parseInt(frD.value, 10) || 1;
        if (d <= 0) { frOut.textContent = 'Payda 0’dan büyük olmalıdır.'; return; }
        let rem = n % d;
        const intPart = Math.floor(n / d);
        const seen = {};
        let dec = '';
        let repeatAt = -1;
        while (rem !== 0 && dec.length < 18) {
          if (seen[rem] !== undefined) { repeatAt = seen[rem]; break; }
          seen[rem] = dec.length;
          rem *= 10;
          dec += Math.floor(rem / d);
          rem = rem % d;
        }
        let formatted = String(intPart);
        let kind = 'Tam Sayı';
        if (dec.length > 0) {
          if (repeatAt >= 0) {
            formatted = intPart + ',' + dec.slice(0, repeatAt) + '<span style="text-decoration:overline;">' + dec.slice(repeatAt) + '</span>';
            kind = 'Devirli Ondalık Gösterim';
          } else {
            formatted = intPart + ',' + dec;
            kind = 'Sonlu Ondalık Gösterim';
          }
        }
        frOut.innerHTML = '<strong>' + n + '/' + d + ' = ' + formatted + '</strong> (' + kind + ')';
      };
      frN.addEventListener('input', runDec);
      frD.addEventListener('input', runDec);
      runDec();
    }

    const lenVal = document.getElementById('lab-len-val');
    const lenFrom = document.getElementById('lab-len-from');
    const lenTo = document.getElementById('lab-len-to');
    const lenOut = document.getElementById('lab-len-out');
    const unitMeters = { km: 1000, hm: 100, dam: 10, m: 1, dm: 0.1, cm: 0.01, mm: 0.001 };
    if (lenVal && lenFrom && lenTo && lenOut) {
      const runLen = function () {
        const v = parseFloat(lenVal.value) || 0;
        const res = (v * unitMeters[lenFrom.value]) / unitMeters[lenTo.value];
        const str = Number(res.toFixed(6)).toString().replace('.', ',');
        lenOut.innerHTML = '<strong>Sonuç:</strong> ' + v + ' ' + lenFrom.value + ' = <strong>' + str + ' ' + lenTo.value + '</strong>';
      };
      lenVal.addEventListener('input', runLen);
      lenFrom.addEventListener('change', runLen);
      lenTo.addEventListener('change', runLen);
      runLen();
    }

    // 4. Kök-Yaprak & Merkezî Eğilim Laboratuvarı (4. Tema)
    const statInput = document.getElementById('lab-stat-input');
    const statOut = document.getElementById('lab-stat-out');
    if (statInput && statOut) {
      const runStat = function () {
        const nums = statInput.value.split(/[\s,;]+/).map(Number).filter(function (x) { return Number.isFinite(x) && x >= 0; });
        if (nums.length < 2) { statOut.textContent = 'En az 2 doğal sayı gir (virgülle ayır).'; return; }
        nums.sort(function (a, b) { return a - b; });
        const sum = nums.reduce(function (a, b) { return a + b; }, 0);
        const mean = (sum / nums.length).toFixed(2).replace('.', ',');
        const mid = Math.floor(nums.length / 2);
        const median = nums.length % 2 === 1 ? nums[mid] : ((nums[mid - 1] + nums[mid]) / 2);
        const freq = {};
        let maxF = 0;
        nums.forEach(function (x) { freq[x] = (freq[x] || 0) + 1; if (freq[x] > maxF) maxF = freq[x]; });
        const modes = maxF > 1 ? Object.keys(freq).filter(function (k) { return freq[k] === maxF; }).join(', ') : 'Yok';

        // Kök-yaprak
        const stems = {};
        nums.forEach(function (x) {
          const s = Math.floor(x / 10);
          const l = Math.floor(x % 10);
          if (!stems[s]) stems[s] = [];
          stems[s].push(l);
        });
        const rows = Object.keys(stems).sort(function (a, b) { return a - b; }).map(function (s) {
          return '<tr><td>' + s + '</td><td>' + stems[s].join('  ') + '</td></tr>';
        }).join('');

        statOut.innerHTML =
          '<div><strong>Aritmetik Ortalama:</strong> ' + mean + ' &nbsp;|&nbsp; <strong>Ortanca:</strong> ' + String(median).replace('.', ',') + ' &nbsp;|&nbsp; <strong>Tepe Değer:</strong> ' + modes + '</div>' +
          '<table class="stem-leaf-table"><thead><tr><th>Kök</th><th>Yaprak</th></tr></thead><tbody>' + rows + '</tbody></table>';
      };
      statInput.addEventListener('input', runStat);
      runStat();
    }
  }

  /* Başlat */
  document.addEventListener('DOMContentLoaded', function () {
    initStudentBanner();
    initTabs();

    const freeToggle = document.getElementById('toggle-free-browse');
    if (freeToggle) {
      freeToggle.checked = !!state.freeBrowse;
      freeToggle.addEventListener('change', function () {
        state.freeBrowse = freeToggle.checked;
        saveState();
        renderPath();
        renderLessonStage();
      });
    }

    renderHud();
    renderPath();
    renderLessonStage();
    initLabTools();
  });
})();
