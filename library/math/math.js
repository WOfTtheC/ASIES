/**
 * ASIES — 6. Sınıf Matematik Temiz, Akıcı & Oyunlaştırılmış Uygulama Motoru
 * - Ana sayfa Ses & Melodi sistemi (AsiesAudio)
 * - 36 Haftalık Yatay İlerleme Şeridi
 * - Her haftaya özel İnteraktif Görsel Görev (Pasta Kesme, Terazi, Tahta, Kavanoz vb.)
 * - Çoklu tipli Mini Test + Doğru–Yanlış Analiz & Hata Biriktirme Merkezi
 * - 21 Çevrilebilir Bilgi Kartı + Altın (🪙) Ödül Mağazası, Rozetler ve Lig
 */
(function () {
  'use strict';

  const DATA = window.ASIES_MATH_36;
  const EXTRAS = window.ASIES_MATH_EXTRAS;
  if (!DATA || !EXTRAS) return;

  const STATE_KEY = 'asies_v1_math_36_state';
  const DAILY_XP_GOAL = 100;
  const MAX_HEARTS = 5;

  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function defaultState() {
    return {
      xp: 0,
      coins: 30,
      dailyXp: 0,
      lastActiveDate: todayKey(),
      streak: 1,
      freezeTokens: 1,
      hearts: MAX_HEARTS,
      freeBrowse: true,
      selectedWeek: 1,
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
      const parsed = raw ? JSON.parse(raw) : {};
      const st = Object.assign(defaultState(), parsed);
      const today = todayKey();
      if (st.lastActiveDate !== today) {
        const diff = Math.round((new Date(today) - new Date(st.lastActiveDate)) / 86400000);
        if (diff === 1) st.streak = (st.streak || 1) + 1;
        else if (diff > 1) {
          if (st.freezeTokens > 0) st.freezeTokens -= 1;
          else st.streak = 1;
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
  let quizSession = { week: state.selectedWeek, index: 0, hintLevel: 0, answered: false, hadError: false };
  let cardFilter = 'all';

  function saveState() {
    try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const el = document.getElementById('math-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { el.classList.remove('is-visible'); }, 2600);
  }

  function getLevel(xp) { return Math.floor(xp / 120) + 1; }
  function getWeekObj(n) { return DATA.weeks.find(function (w) { return w.week === n; }) || DATA.weeks[0]; }
  function getThemeObj(id) { return DATA.themes.find(function (t) { return t.id === id; }) || DATA.themes[0]; }
  function isWeekUnlocked(n) {
    if (state.freeBrowse || n === 1) return true;
    const maxDone = state.completedWeeks.length ? Math.max.apply(null, state.completedWeeks) : 0;
    return n <= maxDone + 1;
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

  function unlockBadge(id) {
    if (!state.unlockedBadges.includes(id)) {
      state.unlockedBadges.push(id);
      const b = DATA.badges.find(function (x) { return x.id === id; });
      if (b) showToast('Yeni Rozet: ' + b.icon + ' ' + b.title + '!');
    }
  }

  function checkBadges() {
    if (state.completedWeeks.length >= 1) unlockBadge('first-step');
    if (state.streak >= 3) unlockBadge('streak-3');
    if (state.xp >= 300) unlockBadge('xp-300');
    if (state.solvedInteractive.length >= 1) unlockBadge('lab-explorer');
    if (state.completedWeeks.filter(function (w) { return w <= 18; }).length >= 5) unlockBadge('term1-master');
    if (state.completedWeeks.includes(36)) unlockBadge('math-master');
  }

  function grantReward(xpAmt, coinAmt, msg) {
    state.xp += xpAmt;
    state.dailyXp += xpAmt;
    state.coins += coinAmt;
    checkBadges();
    saveState();
    renderHud();
    if (msg) showToast('+' + xpAmt + ' XP, +' + coinAmt + ' 🪙 • ' + msg);
  }

  /* ========================================================================
     1. ANA SAYFA SES & MELODİ ENTEGRASYONU (AsiesAudio)
     ======================================================================== */
  function initAudioControls() {
    if (!window.AsiesAudio) return;

    const soundBtn = document.getElementById('sound-toggle-btn');
    const soundLabel = document.getElementById('sound-toggle-label');
    if (soundBtn) {
      const sync = function () { if (soundLabel) soundLabel.textContent = window.AsiesAudio.isEnabled() ? 'Sayfa Sesi: Açık' : 'Sayfa Sesi: Kapalı'; };
      sync();
      soundBtn.addEventListener('click', function () { window.AsiesAudio.toggle(); sync(); });
    }

    const musicBtn = document.getElementById('music-toggle-btn');
    const musicLabel = document.getElementById('music-toggle-label');
    if (musicBtn) {
      const sync = function () { if (musicLabel) musicLabel.textContent = window.AsiesAudio.isMusicEnabled() ? 'Müzik: Açık' : 'Müzik: Kapalı'; };
      sync();
      musicBtn.addEventListener('click', function () { window.AsiesAudio.toggleMusic(); sync(); });
    }

    const slider = document.getElementById('music-volume-slider');
    const volVal = document.getElementById('music-volume-value');
    if (slider) {
      const pct = Math.round(window.AsiesAudio.getMusicVolume() * 100);
      slider.value = String(pct);
      if (volVal) volVal.textContent = '%' + pct;
      slider.addEventListener('input', function () {
        const v = Number(slider.value);
        if (volVal) volVal.textContent = '%' + v;
        window.AsiesAudio.setMusicVolume(v / 100);
      });
    }

    const modeBtns = document.querySelectorAll('[data-music-mode]');
    const syncModes = function () {
      const active = window.AsiesAudio.getMusicMode();
      modeBtns.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-music-mode') === active); });
    };
    syncModes();
    modeBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        window.AsiesAudio.setMusicMode(b.getAttribute('data-music-mode'));
        syncModes();
      });
    });

    const trackLabel = document.getElementById('current-track-label');
    const updateTrack = function (t) { if (trackLabel && t) trackLabel.textContent = 'Çalan: ' + t.name; };
    updateTrack(window.AsiesAudio.getCurrentTrack());
    window.AsiesAudio.onTrackChange(updateTrack);

    if (window.AsiesAudio.isMusicEnabled()) window.AsiesAudio.startMusic();
  }

  /* ========================================================================
     2. HUD & 36 HAFTALIK YATAY İLERLEME ŞERİDİ
     ======================================================================== */
  function initStudentBanner() {
    if (window.AsiesDB) {
      window.AsiesDB.progress.recordVisit('math');
      const st = window.AsiesDB.student.get();
      const greet = document.getElementById('math-welcome');
      const titleBadge = state.activeTitle ? ' • <em>' + escapeHtml(state.activeTitle) + '</em>' : '';
      if (greet && st && st.name) {
        greet.innerHTML = 'Hoş geldin <strong>' + escapeHtml(st.name) + '</strong>' + titleBadge + '! Bugün hangi haftayı keşfedelim?';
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
    const coinsEl = document.getElementById('hud-coins');
    const heartsEl = document.getElementById('hud-hearts');
    const pctEl = document.getElementById('ribbon-pct');
    const mPill = document.getElementById('mistakes-count-pill');

    if (streakEl) streakEl.textContent = state.streak + ' Günlük Seri';
    if (streakSub) streakSub.textContent = '❄️ ' + state.freezeTokens + ' Dondurma';

    if (xpEl) xpEl.textContent = state.xp + ' XP • Sv. ' + getLevel(state.xp);
    if (xpBar) xpBar.style.width = Math.min(100, Math.round((state.dailyXp / DAILY_XP_GOAL) * 100)) + '%';
    if (coinsEl) coinsEl.textContent = state.coins + ' Altın';

    if (heartsEl) {
      let h = '';
      for (let i = 0; i < MAX_HEARTS; i++) h += i < state.hearts ? '❤️' : '🤍';
      heartsEl.textContent = h;
    }

    const pct = Math.round((state.completedWeeks.length / DATA.weeks.length) * 100);
    if (pctEl) pctEl.textContent = state.completedWeeks.length + ' / 36 Hafta • %' + pct;

    const mCount = Object.keys(state.mistakes).length;
    if (mPill) {
      mPill.textContent = mCount;
      mPill.style.display = mCount > 0 ? 'inline-block' : 'none';
    }
  }

  function renderRibbon() {
    const strip = document.getElementById('ribbon-strip');
    if (!strip) return;

    strip.innerHTML = DATA.weeks.map(function (w) {
      const done = state.completedWeeks.includes(w.week);
      const unlocked = isWeekUnlocked(w.week);
      const selected = w.week === state.selectedWeek;
      const cls = ['ribbon-dot', done ? 'is-done' : '', selected ? 'is-selected' : '', !unlocked ? 'is-locked' : ''].join(' ');
      return '<button type="button" class="' + cls + '" data-ribbon-w="' + w.week + '" title="' + w.week + '. Hafta: ' + escapeHtml(w.title) + '"' + (!unlocked ? ' disabled' : '') + '>' + (done ? '✓' : w.week) + '</button>';
    }).join('');

    strip.querySelectorAll('[data-ribbon-w]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (window.AsiesAudio) window.AsiesAudio.playPageFlip();
        selectWeek(parseInt(btn.getAttribute('data-ribbon-w'), 10));
      });
    });
  }

  function selectWeek(wNum) {
    state.selectedWeek = wNum;
    quizSession = { week: wNum, index: 0, hintLevel: 0, answered: false, hadError: false };
    saveState();
    renderRibbon();
    renderLessonStage();
  }

  /* ========================================================================
     3. SEKMELER
     ======================================================================== */
  function initTabs() {
    document.querySelectorAll('[data-math-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.getAttribute('data-math-tab');
        if (window.AsiesAudio) window.AsiesAudio.playPageFlip();
        document.querySelectorAll('[data-math-tab]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        document.querySelectorAll('[data-math-panel]').forEach(function (p) { p.classList.toggle('is-active', p.getAttribute('data-math-panel') === target); });
        if (target === 'cards') renderFlashcards();
        if (target === 'analytics') renderAnalyticsPanel();
        if (target === 'rewards') renderRewardsPanel();
      });
    });
  }

  /* ========================================================================
     4. RAHAT AKIŞLI DERS + İNTERAKTİF GÖREV + MİNİ TEST
     ======================================================================== */
  function renderLessonStage() {
    const stage = document.getElementById('lesson-stage');
    if (!stage) return;

    const w = getWeekObj(state.selectedWeek);
    const theme = getThemeObj(w.themeId);
    const isDone = state.completedWeeks.includes(w.week);

    stage.innerHTML =
      '<div class="lesson-header">' +
        '<span class="math-unit-badge">' + escapeHtml(theme.badge + ' • ' + w.week + '. Hafta • ' + w.bookPages) + '</span>' +
        '<div class="math-action-group">' +
          (w.week > 1 ? '<button type="button" class="bookmark-pill" id="btn-prev-w">← ' + (w.week - 1) + '. Hafta</button>' : '') +
          (w.week < 36 && isWeekUnlocked(w.week + 1) ? '<button type="button" class="bookmark-pill" id="btn-next-w">' + (w.week + 1) + '. Hafta →</button>' : '') +
        '</div>' +
      '</div>' +
      '<h2 class="lesson-title">' + escapeHtml(w.title) + (isDone ? ' ✓' : '') + '</h2>' +
      '<p class="lesson-summary">' + escapeHtml(w.summary) + '</p>' +
      '<ul class="micro-bullets">' + w.microBullets.map(function (b) { return '<li>' + escapeHtml(b) + '</li>'; }).join('') + '</ul>' +
      '<div class="math-formula-box"><strong>Bilgi Kutusu:</strong> ' + escapeHtml(w.infoBox) + '</div>' +
      '<div class="math-example-card">' +
        '<h3 style="margin:0 0 6px;font-family:var(--font-book);">Çözümlü Örnek</h3>' +
        '<p style="margin:0 0 6px;font-weight:700;">' + escapeHtml(w.example.q) + '</p>' +
        '<ol style="margin:0 0 8px;padding-left:18px;">' + w.example.steps.map(function (s) { return '<li>' + escapeHtml(s) + '</li>'; }).join('') + '</ol>' +
        '<span class="math-unit-badge">Sonuç: ' + escapeHtml(w.example.ans) + '</span>' +
      '</div>' +
      '<div class="math-tip-box"><strong>Altın İpucu:</strong> ' + escapeHtml(w.tip) + '</div>' +
      '<div class="math-action-group">' +
        '<button type="button" class="bookmark-pill" id="btn-save-note">📝 Bu Konuyu Notlarıma Ekle</button>' +
      '</div>' +
      '<div id="interactive-slot"></div>' +
      '<div class="mini-quiz-section">' +
        '<h3 style="margin:0 0 10px;font-family:var(--font-book);">Hafta Sonu Mini Testi (' + w.quiz.length + ' Soru)</h3>' +
        '<div id="mini-quiz-container"></div>' +
      '</div>';

    const prevB = document.getElementById('btn-prev-w');
    if (prevB) prevB.addEventListener('click', function () { selectWeek(w.week - 1); });
    const nextB = document.getElementById('btn-next-w');
    if (nextB) nextB.addEventListener('click', function () { selectWeek(w.week + 1); });

    document.getElementById('btn-save-note').addEventListener('click', function () {
      if (!window.AsiesDB) return;
      window.AsiesDB.notes.save('math', {
        title: w.week + '. Hafta: ' + w.title,
        content: w.microBullets.join('\n') + '\n\nBilgi Kutusu: ' + w.infoBox,
        meta: { unit: theme.badge, tag: 'Özet' }
      });
      updateNoteCountBadge();
      showToast('Konu özeti Matematik Notlarım defterine eklendi!');
    });

    // Konuya özel interaktif görsel görev (Pasta kesme, terazi, balon vb.)
    const iaSlot = document.getElementById('interactive-slot');
    EXTRAS.renderInteractiveWidget(iaSlot, w.week, state.solvedInteractive.includes(w.week), function (solvedW) {
      if (!state.solvedInteractive.includes(solvedW)) {
        state.solvedInteractive.push(solvedW);
        grantReward(25, 15, 'İnteraktif Görev Tamamlandı!');
      }
    });

    renderMiniQuiz();
  }

  function recordAnswer(weekObj, qObj, isCorrect) {
    if (!state.themeStats[weekObj.themeId]) state.themeStats[weekObj.themeId] = { correct: 0, total: 0 };
    state.themeStats[weekObj.themeId].total += 1;
    if (isCorrect) {
      state.themeStats[weekObj.themeId].correct += 1;
      state.totalCorrect += 1;
    } else {
      state.totalWrong += 1;
      state.mistakes[qObj.id] = { week: weekObj.week, qId: qObj.id, wrongCount: (state.mistakes[qObj.id] ? state.mistakes[qObj.id].wrongCount + 1 : 1) };
    }
    state.historyLog.unshift({
      week: weekObj.week,
      title: weekObj.title,
      prompt: qObj.prompt.slice(0, 65),
      ok: isCorrect,
      date: new Date().toLocaleDateString('tr-TR')
    });
    if (state.historyLog.length > 25) state.historyLog.pop();
  }

  function renderMiniQuiz() {
    const box = document.getElementById('mini-quiz-container');
    if (!box) return;

    const w = getWeekObj(quizSession.week);
    if (quizSession.index >= w.quiz.length) {
      const firstDone = !state.completedWeeks.includes(w.week);
      if (firstDone) {
        state.completedWeeks.push(w.week);
        grantReward(30, 20, w.week + '. Hafta Tamamlandı!');
      }
      if (!quizSession.hadError) unlockBadge('flawless');
      checkBadges();
      saveState();
      renderHud();
      renderRibbon();

      box.innerHTML =
        '<div class="mini-quiz-card">' +
          '<h4 style="margin:0 0 8px;font-family:var(--font-book);">Harika! ' + w.week + '. Hafta Tamamlandı 🎉</h4>' +
          '<p style="margin:0 0 12px;">' + (quizSession.hadError ? 'Yanlış yaptığın sorular <strong>Test &amp; Analiz</strong> sekmesinde biriktirildi.' : 'Hatasız tamamladın! Süpersin!') + '</p>' +
          '<div class="math-action-group">' +
            '<button type="button" class="bookmark-pill" id="btn-retry-q">Tekrar Çöz</button>' +
            (w.week < 36 ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-next-q-week">' + (w.week + 1) + '. Haftaya Geç →</button>' : '') +
          '</div>' +
        '</div>';

      document.getElementById('btn-retry-q').addEventListener('click', function () {
        quizSession = { week: w.week, index: 0, hintLevel: 0, answered: false, hadError: false };
        renderMiniQuiz();
      });
      const nBtn = document.getElementById('btn-next-q-week');
      if (nBtn) nBtn.addEventListener('click', function () { selectWeek(w.week + 1); });
      return;
    }

    const q = w.quiz[quizSession.index];
    const labels = { mcq: 'Çoktan Seçmeli', tf: 'Doğru / Yanlış', fill: 'Boşluk Doldurma', match: 'Eşleştirme' };

    let bodyHtml = '';
    if (q.type === 'mcq') {
      const abc = ['A', 'B', 'C', 'D'];
      bodyHtml = '<div class="quiz-options-grid">' + q.options.map(function (o, i) {
        return '<button type="button" class="quiz-opt-btn" data-mcq="' + i + '"><strong>' + abc[i] + ')</strong> ' + escapeHtml(o) + '</button>';
      }).join('') + '</div>';
    } else if (q.type === 'tf') {
      bodyHtml = '<div class="quiz-options-grid"><button type="button" class="quiz-opt-btn" data-tf="true">✓ Doğru</button><button type="button" class="quiz-opt-btn" data-tf="false">✗ Yanlış</button></div>';
    } else if (q.type === 'fill') {
      bodyHtml = '<div class="math-input-row"><input type="text" id="quiz-fill-inp" class="math-num-input" placeholder="Cevabını yaz..."><button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-fill-ok">Kontrol Et</button></div>';
    } else if (q.type === 'match') {
      const rights = q.pairs.map(function (p) { return p.right; }).slice().sort();
      bodyHtml = q.pairs.map(function (p, i) {
        return '<div class="match-row"><strong>' + escapeHtml(p.left) + '</strong><select class="math-select" data-m-idx="' + i + '"><option value="">Seçiniz...</option>' +
          rights.map(function (r) { return '<option value="' + escapeHtml(r) + '">' + escapeHtml(r) + '</option>'; }).join('') + '</select></div>';
      }).join('') + '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-match-ok">Eşleştirmeyi Kontrol Et</button>';
    }

    box.innerHTML =
      '<div class="mini-quiz-card">' +
        '<div class="lesson-header">' +
          '<span class="math-unit-badge">' + labels[q.type] + ' • Soru ' + (quizSession.index + 1) + '/' + w.quiz.length + '</span>' +
          (q.hints && q.hints.length ? '<button type="button" class="bookmark-pill" id="btn-hint">💡 İpucu Al</button>' : '') +
        '</div>' +
        '<p style="margin:0 0 12px;font-family:var(--font-book);font-size:1.05rem;">' + escapeHtml(q.prompt) + '</p>' +
        bodyHtml +
        '<div id="quiz-hint-slot"></div>' +
        '<div id="quiz-fb-slot"></div>' +
      '</div>';

    const hBtn = document.getElementById('btn-hint');
    if (hBtn) {
      hBtn.addEventListener('click', function () {
        if (quizSession.hintLevel < q.hints.length) {
          document.getElementById('quiz-hint-slot').innerHTML += '<div class="hint-box"><strong>İpucu:</strong> ' + escapeHtml(q.hints[quizSession.hintLevel++]) + '</div>';
          if (quizSession.hintLevel >= q.hints.length) hBtn.disabled = true;
        }
      });
    }

    function finishQ(ok) {
      if (quizSession.answered) return;
      quizSession.answered = true;
      recordAnswer(w, q, ok);
      if (ok) {
        grantReward(15, 10, 'Doğru Cevap!');
      } else {
        quizSession.hadError = true;
        if (state.hearts > 0) state.hearts -= 1;
        saveState();
        renderHud();
      }
      document.getElementById('quiz-fb-slot').innerHTML =
        '<div class="quiz-feedback-box ' + (ok ? 'is-ok' : 'is-bad') + '">' +
          '<strong>' + (ok ? '✓ Doğru! ' : '✗ Yanlış (Analize eklendi). ') + '</strong>' + escapeHtml(q.explanation) +
          '<div style="margin-top:10px;"><button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-next-item">' +
            (quizSession.index + 1 < w.quiz.length ? 'Sonraki Soru →' : 'Haftayı Bitir 🎉') +
          '</button></div>' +
        '</div>';
      document.getElementById('btn-next-item').addEventListener('click', function () {
        quizSession.index += 1; quizSession.hintLevel = 0; quizSession.answered = false;
        renderMiniQuiz();
      });
    }

    if (q.type === 'mcq') {
      box.querySelectorAll('[data-mcq]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (quizSession.answered) return;
          const c = parseInt(b.getAttribute('data-mcq'), 10);
          box.querySelectorAll('[data-mcq]').forEach(function (x) {
            x.disabled = true;
            const i = parseInt(x.getAttribute('data-mcq'), 10);
            if (i === q.correct) x.classList.add('is-correct'); else if (i === c) x.classList.add('is-wrong');
          });
          finishQ(c === q.correct);
        });
      });
    } else if (q.type === 'tf') {
      box.querySelectorAll('[data-tf]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (quizSession.answered) return;
          const c = b.getAttribute('data-tf') === 'true';
          box.querySelectorAll('[data-tf]').forEach(function (x) {
            x.disabled = true;
            const v = x.getAttribute('data-tf') === 'true';
            if (v === q.correct) x.classList.add('is-correct'); else if (v === c) x.classList.add('is-wrong');
          });
          finishQ(c === q.correct);
        });
      });
    } else if (q.type === 'fill') {
      document.getElementById('btn-fill-ok').addEventListener('click', function () {
        const val = (document.getElementById('quiz-fill-inp').value || '').trim().replace('.', ',').toLowerCase();
        finishQ(val === String(q.answer).trim().replace('.', ',').toLowerCase());
      });
    } else if (q.type === 'match') {
      document.getElementById('btn-match-ok').addEventListener('click', function () {
        let allOk = true;
        box.querySelectorAll('[data-m-idx]').forEach(function (s) {
          if (s.value !== q.pairs[parseInt(s.getAttribute('data-m-idx'), 10)].right) allOk = false;
          s.disabled = true;
        });
        finishQ(allOk);
      });
    }
  }

  /* ========================================================================
     5. BİLGİ KARTLARI (21 ÇEVRİLEBİLİR KART)
     ======================================================================== */
  function renderFlashcards() {
    const grid = document.getElementById('cards-grid');
    if (!grid) return;

    const list = EXTRAS.flashcards.filter(function (c) { return cardFilter === 'all' || c.themeId === cardFilter; });
    grid.innerHTML = list.map(function (c) {
      const t = getThemeObj(c.themeId);
      const learned = state.learnedCards.includes(c.id);
      return (
        '<div class="flip-card" data-fc="' + c.id + '" tabindex="0" role="button">' +
          '<div class="flip-card__inner">' +
            '<div class="flip-card__face">' +
              '<span class="math-unit-badge">' + escapeHtml(t.badge) + (learned ? ' • ✓' : '') + '</span>' +
              '<h3 style="margin:8px 0 4px;font-family:var(--font-book);">' + escapeHtml(c.term) + '</h3>' +
              '<span style="font-size:0.78rem;color:var(--ink-muted);">Çevirmek için tıkla</span>' +
            '</div>' +
            '<div class="flip-card__face flip-card__back">' +
              '<p style="margin:0 0 10px;">' + escapeHtml(c.def) + '</p>' +
              '<button type="button" class="bookmark-pill" data-learn-card="' + c.id + '">' + (learned ? '✓ Öğrendim' : 'Öğrendim (+5 XP)') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    grid.querySelectorAll('.flip-card').forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('[data-learn-card]')) return;
        card.classList.toggle('is-flipped');
        if (window.AsiesAudio) window.AsiesAudio.playPageFlip();
      });
    });

    grid.querySelectorAll('[data-learn-card]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const id = btn.getAttribute('data-learn-card');
        if (!state.learnedCards.includes(id)) {
          state.learnedCards.push(id);
          grantReward(5, 5, 'Bilgi Kartı Öğrenildi!');
          renderFlashcards();
        }
      });
    });
  }

  /* ========================================================================
     6. DOĞRU–YANLIŞ ANALİZ MERKEZİ & HATALARIMI TEKRAR ÇÖZ
     ======================================================================== */
  function renderAnalyticsPanel() {
    const summaryEl = document.getElementById('analytics-summary');
    const themesEl = document.getElementById('analytics-themes');
    const mistakesEl = document.getElementById('analytics-mistakes');

    const total = state.totalCorrect + state.totalWrong;
    const rate = total ? Math.round((state.totalCorrect / total) * 100) : 0;
    if (summaryEl) {
      summaryEl.innerHTML =
        '<div class="math-action-group" style="margin-bottom:12px;">' +
          '<span class="math-unit-badge">✓ Doğru: ' + state.totalCorrect + '</span>' +
          '<span class="math-unit-badge">✗ Yanlış: ' + state.totalWrong + '</span>' +
          '<span class="math-unit-badge">📊 Başarı: %' + rate + '</span>' +
        '</div>' +
        (state.historyLog.length
          ? '<ul style="margin:0;padding-left:18px;font-size:0.86rem;">' + state.historyLog.slice(0, 6).map(function (h) {
              return '<li>' + (h.ok ? '✓' : '✗') + ' <strong>' + h.week + '. Hafta:</strong> ' + escapeHtml(h.prompt) + '...</li>';
            }).join('') + '</ul>'
          : '<p style="margin:0;font-size:0.9rem;">Henüz soru çözülmedi. Ders &amp; İnteraktif sekmesinden ilk haftayı dene!</p>');
    }

    if (themesEl) {
      themesEl.innerHTML = DATA.themes.map(function (t) {
        const st = state.themeStats[t.id] || { correct: 0, total: 0 };
        const p = st.total ? Math.round((st.correct / st.total) * 100) : 0;
        const lbl = st.total === 0 ? 'Çözülmedi' : ('%' + p + (p >= 75 ? ' • Güçlü' : ' • Tekrar Et'));
        return (
          '<div class="report-row">' +
            '<div class="report-row__top"><span>' + escapeHtml(t.badge + ': ' + t.title) + '</span><span>' + lbl + '</span></div>' +
            '<div class="hud-bar"><div class="hud-bar__fill" style="width:' + p + '%;background:' + t.color + ';"></div></div>' +
          '</div>'
        );
      }).join('');
    }

    if (mistakesEl) {
      const keys = Object.keys(state.mistakes);
      if (!keys.length) {
        mistakesEl.innerHTML = '<p style="margin:0;">Hata kutun tertemiz! 🌟 Hiç bekleyen yanlış sorun yok.</p>';
      } else {
        mistakesEl.innerHTML = keys.map(function (qId) {
          const found = findQuestionById(qId);
          if (!found) return '';
          const q = found.q;
          let controls = '<button type="button" class="bookmark-pill bookmark-pill--accent" data-go-w="' + found.week.week + '">Hafta ' + found.week.week + '’de Çöz</button>';
          if (q.type === 'mcq') {
            controls = '<div class="math-action-group">' + q.options.map(function (o, i) {
              return '<button type="button" class="bookmark-pill" data-fix-q="' + qId + '" data-fix-v="' + i + '">' + escapeHtml(o) + '</button>';
            }).join('') + '</div>';
          } else if (q.type === 'tf') {
            controls = '<div class="math-action-group"><button type="button" class="bookmark-pill" data-fix-q="' + qId + '" data-fix-v="true">Doğru</button><button type="button" class="bookmark-pill" data-fix-q="' + qId + '" data-fix-v="false">Yanlış</button></div>';
          }
          return '<div class="note-item" style="margin-bottom:10px;"><div class="note-item__header"><strong>' + found.week.week + '. Hafta</strong><span class="math-unit-badge">' + state.mistakes[qId].wrongCount + ' kez hata</span></div><p style="margin:6px 0 8px;">' + escapeHtml(q.prompt) + '</p>' + controls + '</div>';
        }).join('');

        mistakesEl.querySelectorAll('[data-fix-q]').forEach(function (b) {
          b.addEventListener('click', function () {
            const qId = b.getAttribute('data-fix-q');
            const v = b.getAttribute('data-fix-v');
            const found = findQuestionById(qId);
            const ok = found.q.type === 'mcq' ? (parseInt(v, 10) === found.q.correct) : ((v === 'true') === found.q.correct);
            if (ok) {
              delete state.mistakes[qId];
              if (state.hearts < MAX_HEARTS) state.hearts += 1;
              unlockBadge('bug-hunter');
              grantReward(20, 10, 'Hata Düzeltildi! +1 Kalp ❤️');
              renderAnalyticsPanel();
            } else {
              showToast('Tekrar dene! Doğru şıkkı bulabilirsin.');
            }
          });
        });

        mistakesEl.querySelectorAll('[data-go-w]').forEach(function (b) {
          b.addEventListener('click', function () {
            document.querySelector('[data-math-tab="lesson"]').click();
            selectWeek(parseInt(b.getAttribute('data-go-w'), 10));
          });
        });
      }
    }
  }

  /* ========================================================================
     7. ÖDÜL MAĞAZASI (🪙 ALTIN), ROZETLER & HAFTALIK LİG
     ======================================================================== */
  function renderRewardsPanel() {
    const shopEl = document.getElementById('reward-shop');
    const badgesEl = document.getElementById('badges-grid');
    const leagueEl = document.getElementById('league-tbody');

    if (shopEl) {
      shopEl.innerHTML = EXTRAS.rewardShop.map(function (item) {
        const owned = !item.repeatable && state.ownedRewards.includes(item.id);
        const btnText = owned ? (state.activeTitle === item.title.replace('Unvan: ', '') ? '✓ Aktif' : 'Kullan') : (item.cost + ' 🪙 Al');
        return (
          '<div class="shop-item">' +
            '<div style="font-size:1.4rem;">' + item.icon + ' <strong>' + escapeHtml(item.title) + '</strong></div>' +
            '<div style="font-size:0.82rem;color:var(--ink-secondary);">' + escapeHtml(item.desc) + '</div>' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" data-buy="' + item.id + '">' + btnText + '</button>' +
          '</div>'
        );
      }).join('');

      shopEl.querySelectorAll('[data-buy]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const item = EXTRAS.rewardShop.find(function (x) { return x.id === btn.getAttribute('data-buy'); });
          if (!item) return;
          if (!item.repeatable && state.ownedRewards.includes(item.id)) {
            state.activeTitle = item.title.replace('Unvan: ', '');
            saveState(); initStudentBanner(); renderRewardsPanel();
            showToast('Profil unvanın güncellendi: ' + state.activeTitle);
            return;
          }
          if (state.coins < item.cost) { showToast('Yeterli altının yok! Ders ve interaktif görevlerle 🪙 kazan.'); return; }
          state.coins -= item.cost;
          if (item.id === 'buy-heart') state.hearts = Math.min(MAX_HEARTS, state.hearts + 1);
          else if (item.id === 'buy-freeze') state.freezeTokens += 1;
          else {
            state.ownedRewards.push(item.id);
            state.activeTitle = item.title.replace('Unvan: ', '');
          }
          saveState(); renderHud(); initStudentBanner(); renderRewardsPanel();
          showToast('Ödül alındı: ' + item.title + ' 🎉');
        });
      });
    }

    if (badgesEl) {
      badgesEl.innerHTML = DATA.badges.map(function (b) {
        const u = state.unlockedBadges.includes(b.id);
        return '<div class="badge-card' + (u ? ' is-unlocked' : '') + '"><span style="font-size:1.5rem;">' + b.icon + '</span><div><strong>' + escapeHtml(b.title) + '</strong><div style="font-size:0.78rem;">' + escapeHtml(b.desc) + '</div></div></div>';
      }).join('');
    }

    if (leagueEl) {
      const st = window.AsiesDB ? window.AsiesDB.student.get() : null;
      const myName = (st && st.name ? st.name : 'Sen') + (state.activeTitle ? ' (' + state.activeTitle + ')' : '');
      const rows = DATA.leaguePeers.concat([{ name: myName, xp: state.xp, streak: state.streak, isMe: true }]);
      rows.sort(function (a, b) { return b.xp - a.xp; });
      leagueEl.innerHTML = rows.map(function (r, idx) {
        const m = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : (idx + 1) + '.'));
        return '<tr class="' + (r.isMe ? 'league-row--me' : '') + '"><td>' + m + '</td><td>' + escapeHtml(r.name) + '</td><td>' + r.xp + ' XP</td><td>🔥 ' + r.streak + '</td></tr>';
      }).join('');
    }
  }

  /* Başlat */
  document.addEventListener('DOMContentLoaded', function () {
    initAudioControls();
    initStudentBanner();
    initTabs();

    const freeToggle = document.getElementById('toggle-free-browse');
    if (freeToggle) {
      freeToggle.checked = !!state.freeBrowse;
      freeToggle.addEventListener('change', function () {
        state.freeBrowse = freeToggle.checked;
        saveState(); renderRibbon(); renderLessonStage();
      });
    }

    const cardSel = document.getElementById('cards-theme-filter');
    if (cardSel) {
      DATA.themes.forEach(function (t) {
        const o = document.createElement('option');
        o.value = t.id; o.textContent = t.badge + ' — ' + t.title;
        cardSel.appendChild(o);
      });
      cardSel.addEventListener('change', function () { cardFilter = cardSel.value; renderFlashcards(); });
    }

    renderHud();
    renderRibbon();
    renderLessonStage();
  });
})();
