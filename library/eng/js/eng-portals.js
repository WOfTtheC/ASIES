/**
 * ASIES İngilizce — Kelime Kutusu, Ünite Kelime Listesi/Etkinlikleri,
 * Yazılı Provaları, Öğretmen Paneli (PDF İndirme) & Veli Takip Paneli (eng-portals.js)
 */
(function (global) {
  'use strict';

  const WORDBOX_KEY = 'asies_v1_eng_wordbox';
  const VOCAB_GATE_KEY = 'asies_v1_eng_vocab_gates';
  const EXAMS_KEY = 'asies_v1_eng_exams';
  const TASKS_KEY = 'asies_v1_eng_tasks';
  const LOG_KEY = 'asies_v1_eng_activity_log';
  const PRESTIGE_KEY = 'asies_v1_eng_prestige';
  const STATS_KEY = 'asies_v1_eng_stats';

  const DIRECT_QUESTION_PRESTIGE = 10;
  const DIRECT_ACTIVITY_PRESTIGE = 5;
  const MISTAKE_FIX_PRESTIGE = 4;

  let ctx = null; // eng-app.js tarafından init(context) ile bağlanır

  const portalState = {
    wordBox: [],
    wordBoxFilter: 'all', // 'all' | 'learning' | 'mastered'
    vocabGates: {},       // { 'theme-1': true, ... }
    vocabSession: {},     // { 'theme-1': { answers: {}, submitted: false, questions: [...] } }
    examsDone: {},        // { 8: { score: 90, correct: 18, total: 20, date: '...' }, ... }
    activeExam: null,     // { week, answers: {}, timeLeft, timerId, submitted }
    tasksDone: {},        // { 'w1_t1': '2026-12-31 18:10', ... }
    activityLog: [],      // [{ time, action, detail, score }]
    prestige: { total: 0, directCorrect: 0, mistakeFixed: 0, awardedIds: {} },
    stats: { qCorrect: 0, qTotal: 0, actCorrect: 0, actTotal: 0 },
    selectedStudentId: 'active_student',
    teacherSubTab: 'log', // 'log' | 'notes' | 'wordbox' | 'tasks'
    selectedChildId: 'active_student'
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function nowFormatted() {
    const d = new Date();
    const pad = function (n) { return String(n).padStart(2, '0'); };
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      // yoksay
    }
  }

  function loadAllPortalData() {
    portalState.wordBox = readJson(WORDBOX_KEY, []);
    if (!Array.isArray(portalState.wordBox)) portalState.wordBox = [];
    portalState.vocabGates = readJson(VOCAB_GATE_KEY, {});
    portalState.examsDone = readJson(EXAMS_KEY, {});
    portalState.tasksDone = readJson(TASKS_KEY, {});
    portalState.activityLog = readJson(LOG_KEY, []);
    if (!Array.isArray(portalState.activityLog)) portalState.activityLog = [];

    const p = readJson(PRESTIGE_KEY, null);
    portalState.prestige = (p && typeof p === 'object')
      ? {
          total: Number(p.total) || 0,
          directCorrect: Number(p.directCorrect) || 0,
          mistakeFixed: Number(p.mistakeFixed) || 0,
          awardedIds: (p.awardedIds && typeof p.awardedIds === 'object') ? p.awardedIds : {}
        }
      : { total: 0, directCorrect: 0, mistakeFixed: 0, awardedIds: {} };

    const st = readJson(STATS_KEY, null);
    portalState.stats = (st && typeof st === 'object')
      ? {
          qCorrect: Number(st.qCorrect) || 0,
          qTotal: Number(st.qTotal) || 0,
          actCorrect: Number(st.actCorrect) || 0,
          actTotal: Number(st.actTotal) || 0
        }
      : { qCorrect: 0, qTotal: 0, actCorrect: 0, actTotal: 0 };
  }

  function savePrestige() {
    writeJson(PRESTIGE_KEY, portalState.prestige);
  }

  function saveStats() {
    writeJson(STATS_KEY, portalState.stats);
  }

  // İlk seferde doğru yapılan soru (+10) veya etkinlik maddesi (+5) için Prestij Puanı
  function awardDirectPrestige(itemId, isActivity) {
    if (!itemId) return 0;
    if (portalState.prestige.awardedIds[itemId]) return 0;
    const pts = isActivity ? DIRECT_ACTIVITY_PRESTIGE : DIRECT_QUESTION_PRESTIGE;
    portalState.prestige.awardedIds[itemId] = 'direct';
    portalState.prestige.total += pts;
    portalState.prestige.directCorrect += 1;
    savePrestige();
    return pts;
  }

  // Özel Gün Sürpriz Pop Quiz gibi etkinliklerden kazanılan ekstra Prestij Puanı
  function awardBonusPrestige(points, correctCount, label) {
    const pts = Number(points) || 0;
    if (pts <= 0) return 0;
    portalState.prestige.total += pts;
    portalState.prestige.directCorrect += Number(correctCount) || 0;
    savePrestige();
    return pts;
  }

  // Hata Kutusundan sonradan doğru çözülen soru için daha az (+4) Prestij Puanı
  function awardMistakeFixPrestige(mistakeId) {
    if (!mistakeId) return 0;
    if (portalState.prestige.awardedIds[mistakeId]) return 0;
    portalState.prestige.awardedIds[mistakeId] = 'mistake';
    portalState.prestige.total += MISTAKE_FIX_PRESTIGE;
    portalState.prestige.mistakeFixed += 1;
    savePrestige();
    logActivity('Hata Telafisi', 'Hata Kutusundan bir soru doğru çözüldü', '+' + MISTAKE_FIX_PRESTIGE + ' Prestij');
    return MISTAKE_FIX_PRESTIGE;
  }

  function recordQuestionAccuracy(correctDelta, totalDelta) {
    portalState.stats.qCorrect += Number(correctDelta) || 0;
    portalState.stats.qTotal += Number(totalDelta) || 0;
    saveStats();
  }

  function recordActivityAccuracy(correctDelta, totalDelta) {
    portalState.stats.actCorrect += Number(correctDelta) || 0;
    portalState.stats.actTotal += Number(totalDelta) || 0;
    saveStats();
  }

  function getAccuracyPct(correct, total) {
    if (!total || total <= 0) return null;
    return Math.round((correct / total) * 100);
  }

  function logActivity(action, detail, score) {
    portalState.activityLog.unshift({
      time: nowFormatted(),
      action: action,
      detail: detail,
      score: score || ''
    });
    if (portalState.activityLog.length > 120) {
      portalState.activityLog = portalState.activityLog.slice(0, 120);
    }
    writeJson(LOG_KEY, portalState.activityLog);
  }

  /* ========================================================================
     1. KELİME KUTUSU (WORD BOX)
     ======================================================================== */

  function isInWordBox(word) {
    const key = String(word || '').trim().toLowerCase();
    return portalState.wordBox.some(function (w) { return w.word.toLowerCase() === key; });
  }

  function addToWordBox(entry) {
    if (!entry || !entry.word) return false;
    const key = String(entry.word).trim().toLowerCase();
    const existing = portalState.wordBox.find(function (w) { return w.word.toLowerCase() === key; });
    if (existing) {
      if (ctx) ctx.showToast('"' + entry.word + '" zaten Kelime Kutunda var! 📦');
      return false;
    }
    portalState.wordBox.unshift({
      word: String(entry.word).trim(),
      tr: entry.tr || '',
      pos: entry.pos || 'kelime',
      ex: entry.ex || '',
      source: entry.source || 'İngilizce',
      mastered: false,
      addedAt: nowFormatted()
    });
    writeJson(WORDBOX_KEY, portalState.wordBox);
    logActivity('Kelime Kutusu', '"' + entry.word + '" (' + (entry.tr || '') + ') Kelime Kutusuna eklendi', '📦');
    renderWordBoxUI();
    if (ctx) {
      ctx.renderGamifyUI(true);
      ctx.showToast('"' + entry.word + '" Kelime Kutusuna kaydedildi! 📦');
    }
    return true;
  }

  function removeFromWordBox(word) {
    const key = String(word || '').toLowerCase();
    portalState.wordBox = portalState.wordBox.filter(function (w) { return w.word.toLowerCase() !== key; });
    writeJson(WORDBOX_KEY, portalState.wordBox);
    renderWordBoxUI();
    if (ctx) ctx.showToast('"' + word + '" Kelime Kutusundan kaldırıldı.');
  }

  function toggleMasteredWord(word) {
    const key = String(word || '').toLowerCase();
    const item = portalState.wordBox.find(function (w) { return w.word.toLowerCase() === key; });
    if (!item) return;
    item.mastered = !item.mastered;
    writeJson(WORDBOX_KEY, portalState.wordBox);
    renderWordBoxUI();
    if (ctx && item.mastered) {
      ctx.playSfx('ok');
      ctx.showToast('"' + item.word + '" öğrenildi olarak işaretlendi! ✅');
    }
  }

  function renderWordBoxUI() {
    const badge = document.getElementById('eng-wordbox-count');
    const summary = document.getElementById('wordbox-summary-text');
    const listEl = document.getElementById('wordbox-list');
    const count = portalState.wordBox.length;
    const masteredCount = portalState.wordBox.filter(function (w) { return w.mastered; }).length;

    if (badge) badge.textContent = String(count);
    if (summary) summary.textContent = count + ' kelime (' + masteredCount + ' öğrenildi)';
    if (!listEl) return;

    const filtered = portalState.wordBox.filter(function (w) {
      if (portalState.wordBoxFilter === 'mastered') return Boolean(w.mastered);
      if (portalState.wordBoxFilter === 'learning') return !w.mastered;
      return true;
    });

    document.querySelectorAll('[data-wb-filter]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-wb-filter') === portalState.wordBoxFilter);
    });

    if (!filtered.length) {
      listEl.innerHTML =
        '<div class="mistake-empty">' +
          '<div style="font-size:2rem;margin-bottom:6px;">📦</div>' +
          '<strong>' + (count === 0 ? 'Kelime Kutun henüz boş!' : 'Bu filtrede kelime yok.') + '</strong><br>' +
          'Sağ-sol kenardaki dönen kelimelere veya <strong>Kelime Listesi</strong>ndeki kelimelere tıklayarak merak ettiğin kelimeleri buraya kaydedebilirsin.' +
        '</div>';
      return;
    }

    listEl.innerHTML = filtered.map(function (w) {
      return (
        '<article class="wordbox-card' + (w.mastered ? ' is-mastered' : '') + '">' +
          '<div class="wordbox-card__top">' +
            '<div>' +
              '<strong class="wordbox-card__en">' + esc(w.word) + '</strong> ' +
              '<span class="keyword-card__pos">' + esc(w.pos || '') + '</span>' +
              '<div class="wordbox-card__tr">🇹🇷 ' + esc(w.tr) + '</div>' +
            '</div>' +
            '<span class="unit-badge">' + esc(w.source || 'İngilizce') + '</span>' +
          '</div>' +
          (w.ex ? '<p class="wordbox-card__ex"><em>"' + esc(w.ex) + '"</em></p>' : '') +
          '<div class="wordbox-card__btns">' +
            '<button type="button" class="mini-action-btn" data-wb-speak="' + esc(w.word) + '">🔊 Dinle</button>' +
            '<button type="button" class="mini-action-btn" data-wb-master="' + esc(w.word) + '">' + (w.mastered ? '↩️ Tekrar Et' : '✅ Öğrendim') + '</button>' +
            '<button type="button" class="mini-action-btn" data-wb-del="' + esc(w.word) + '">🗑️ Kaldır</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    listEl.querySelectorAll('[data-wb-speak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (ctx) ctx.speakEnglish(btn.getAttribute('data-wb-speak'));
      });
    });
    listEl.querySelectorAll('[data-wb-master]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleMasteredWord(btn.getAttribute('data-wb-master'));
      });
    });
    listEl.querySelectorAll('[data-wb-del]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        removeFromWordBox(btn.getAttribute('data-wb-del'));
      });
    });
  }

  function initWordBoxDrawer() {
    const openBtn = document.getElementById('open-wordbox-btn');
    const closeBtn = document.getElementById('close-wordbox-btn');
    const backdrop = document.getElementById('wordbox-backdrop');
    const drawer = document.getElementById('wordbox-drawer');

    function openBox() {
      renderWordBoxUI();
      if (backdrop) backdrop.hidden = false;
      if (drawer) drawer.hidden = false;
    }

    function closeBox() {
      if (backdrop) backdrop.hidden = true;
      if (drawer) drawer.hidden = true;
    }

    if (openBtn) openBtn.addEventListener('click', openBox);
    if (closeBtn) closeBtn.addEventListener('click', closeBox);
    if (backdrop) backdrop.addEventListener('click', closeBox);

    document.querySelectorAll('[data-wb-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        portalState.wordBoxFilter = btn.getAttribute('data-wb-filter');
        renderWordBoxUI();
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer && !drawer.hidden) {
        closeBox();
      }
    });
  }

  /* ========================================================================
     2. ÜNİTE & HAFTA SIRALI KİLİT KURALLARI + KELİME LİSTESİ & ETKİNLİKLERİ
     ======================================================================== */

  function isUnitFullyCompleted(themeNumber) {
    if (!ctx || themeNumber < 1) return true;
    const themeId = 'theme-' + themeNumber;
    const allMilestonesDone = ctx.countThemeDone(themeId) >= 6;
    const vocabDone = Boolean(portalState.vocabGates[themeId]);
    const themeWeeks = (ctx.state.weeks || []).filter(function (w) { return w.themeNumber === themeNumber; });
    const allWeeksDone = themeWeeks.length > 0 && themeWeeks.every(function (w) { return Boolean(ctx.state.weeksDone[w.week]); });
    return allMilestonesDone && vocabDone && allWeeksDone;
  }

  function getUnitMissingReasons(themeNumber) {
    if (!ctx || themeNumber < 1) return [];
    const themeId = 'theme-' + themeNumber;
    const missing = [];
    const doneSteps = ctx.countThemeDone(themeId);
    if (doneSteps < 6) missing.push('THEME ' + themeNumber + ' içerikleri (' + doneSteps + '/6 görev: Konu Kontrolü, 4 Etkinlik, Süreli Test)');
    if (!portalState.vocabGates[themeId]) missing.push('THEME ' + themeNumber + ' Kelime Etkinliği (7. Sekme)');
    const themeWeeks = (ctx.state.weeks || []).filter(function (w) { return w.themeNumber === themeNumber; });
    const doneWeeks = themeWeeks.filter(function (w) { return Boolean(ctx.state.weeksDone[w.week]); }).length;
    if (doneWeeks < themeWeeks.length) missing.push('THEME ' + themeNumber + ' haftaları (' + doneWeeks + '/' + themeWeeks.length + ' hafta)');
    return missing;
  }

  function isThemeUnlocked(themeNumber) {
    if (ctx && ctx.state.freeExplore) return true;
    if (!themeNumber || themeNumber <= 1) return true;
    return isUnitFullyCompleted(themeNumber - 1);
  }

  function isWeekUnlockedByVocab(weekObj) {
    if (!weekObj) return true;
    if (ctx && ctx.state.freeExplore) return true;
    if (weekObj.week <= 1) return true;
    const prevWeekDone = Boolean(ctx && ctx.state.weeksDone[weekObj.week - 1]);
    const themeOpen = isThemeUnlocked(weekObj.themeNumber);
    return prevWeekDone && themeOpen;
  }

  function getCumulativeWordsGrouped(upToThemeNumber) {
    const themes = (ctx && ctx.state.themes) || [];
    const weeks = (ctx && ctx.state.weeks) || [];
    const groups = [];

    themes.filter(function (t) { return t.number <= upToThemeNumber; }).forEach(function (t) {
      const themeWeeks = weeks.filter(function (w) { return w.themeId === t.id; });
      const entries = [];
      const seen = {};

      // Önce haftalarda geçen kelimeleri hafta sırasıyla ekle
      themeWeeks.forEach(function (w) {
        (w.words || []).forEach(function (ww) {
          const key = ww.word.toLowerCase();
          if (!seen[key]) {
            seen[key] = true;
            const kwMatch = (t.keywords || []).find(function (k) { return k.word.toLowerCase() === key; });
            entries.push({
              word: ww.word,
              tr: ww.tr,
              pos: kwMatch ? kwMatch.pos : 'kelime',
              ex: kwMatch ? kwMatch.ex : '',
              weekNum: w.week,
              weekLabel: w.week + '. Hafta',
              themeCode: t.code
            });
          }
        });
      });

      // Ardından ünitenin diğer anahtar kelimelerini (ünite sonu havuzu olarak) ekle
      const lastWeekNum = themeWeeks.length ? themeWeeks[themeWeeks.length - 1].week : t.number * 4;
      (t.keywords || []).forEach(function (kw) {
        const key = kw.word.toLowerCase();
        if (!seen[key]) {
          seen[key] = true;
          entries.push({
            word: kw.word,
            tr: kw.tr,
            pos: kw.pos || 'kelime',
            ex: kw.ex || '',
            weekNum: lastWeekNum,
            weekLabel: lastWeekNum + '. Hafta (' + t.code + ')',
            themeCode: t.code
          });
        }
      });

      entries.sort(function (a, b) { return a.weekNum - b.weekNum; });
      groups.push({ theme: t, entries: entries });
    });

    return groups;
  }

  function buildVocabGateQuestions(theme) {
    const groups = getCumulativeWordsGrouped(theme.number);
    const allWords = [];
    groups.forEach(function (g) {
      g.entries.forEach(function (e) { allWords.push(e); });
    });
    const currentEntries = groups[groups.length - 1] ? groups[groups.length - 1].entries : allWords;
    if (allWords.length < 4) return [];

    // Deterministik ama her ünite için özgün 10 soruluk karma kelime etkinliği (5 EN→TR + 5 TR→EN)
    const questions = [];
    const pickPool = currentEntries.slice(0, 6).concat(allWords.filter(function (w) {
      return !currentEntries.slice(0, 6).some(function (c) { return c.word === w.word; });
    }).slice(0, 4)).slice(0, 10);

    pickPool.forEach(function (target, idx) {
      const distractors = allWords.filter(function (x) {
        return x.word.toLowerCase() !== target.word.toLowerCase() && x.tr.toLowerCase() !== target.tr.toLowerCase();
      });
      // Deterministik seçim
      const chosenDist = [];
      for (let step = 0; step < distractors.length && chosenDist.length < 3; step++) {
        const pick = distractors[(idx * 5 + step * 3 + theme.number) % distractors.length];
        if (!chosenDist.some(function (d) { return d.word === pick.word; })) {
          chosenDist.push(pick);
        }
      }
      if (chosenDist.length < 3) return;

      const isEnToTr = idx < 5;
      const correctText = isEnToTr ? target.tr : target.word;
      const rawOpts = [correctText].concat(chosenDist.map(function (d) { return isEnToTr ? d.tr : d.word; }));
      // Deterministik karıştırma
      const shift = (idx + theme.number) % 4;
      const opts = rawOpts.slice(shift).concat(rawOpts.slice(0, shift));
      const answerIdx = opts.indexOf(correctText);

      questions.push({
        id: 'vg_' + theme.id + '_' + idx,
        type: isEnToTr ? 'Anlam Eşleştirme (EN → TR)' : 'Kelime Seçimi (TR → EN)',
        q: isEnToTr
          ? '"' + target.word + '" kelimesinin Türkçe anlamı hangisidir? (' + target.themeCode + ' • ' + target.weekLabel + ')'
          : '"' + target.tr + '" anlamındaki İngilizce kelime hangisidir?' + (target.ex ? ' (İpucu: ' + target.ex.replace(new RegExp(target.word, 'ig'), '______') + ')' : ''),
        options: opts,
        answer: answerIdx,
        explanation: target.word + ' = ' + target.tr + (target.ex ? ' • Örnek: ' + target.ex : '')
      });
    });

    return questions;
  }

  function isVocabWeekUnlocked(weekNum, themeNumber) {
    if (ctx && ctx.state.freeExplore) return true;
    if (!isThemeUnlocked(themeNumber)) return false;
    return Boolean(ctx && ctx.state.weeksDone && ctx.state.weeksDone[weekNum]);
  }

  function renderVocabTab(ws, theme) {
    const allGroups = getCumulativeWordsGrouped(8);
    const isFree = Boolean(ctx && ctx.state.freeExplore);
    const weeks = (ctx && ctx.state.weeks) || [];
    const gateDone = Boolean(portalState.vocabGates[theme.id]);
    const activeThemeWeeks = weeks.filter(function (w) { return w.themeId === theme.id; });
    const activeThemeWeeksDone = activeThemeWeeks.filter(function (w) { return Boolean(ctx && ctx.state.weeksDone && ctx.state.weeksDone[w.week]); }).length;
    const allActiveWeeksDone = isFree || (activeThemeWeeks.length > 0 && activeThemeWeeksDone === activeThemeWeeks.length);

    let unlockedWordCount = 0;
    let totalWordCount = 0;

    if (!portalState.vocabSession[theme.id]) {
      portalState.vocabSession[theme.id] = {
        questions: buildVocabGateQuestions(theme),
        answers: {},
        submitted: false
      };
    }
    const vSess = portalState.vocabSession[theme.id];
    const letters = ['A', 'B', 'C', 'D'];

    const groupsHtml = allGroups.map(function (g) {
      totalWordCount += g.entries.length;
      const unitOpen = isFree || isThemeUnlocked(g.theme.number);

      if (!unitOpen) {
        return (
          '<div class="vocab-locked-unit">' +
            '<span>🔒 <strong>' + esc(g.theme.code) + ' — ' + esc(g.theme.trTitle) + '</strong> (' + g.entries.length + ' kelime)</span>' +
            '<span>Önceki üniteyi ve haftalarını bitirdiğinde açılır</span>' +
          '</div>'
        );
      }

      // Ünite açık: kelimeleri haftalara göre grupla; tamamlanmamış haftalar kilitli kalsın!
      const byWeek = {};
      const weekOrder = [];
      g.entries.forEach(function (e) {
        if (!byWeek[e.weekNum]) {
          byWeek[e.weekNum] = [];
          weekOrder.push(e.weekNum);
        }
        byWeek[e.weekNum].push(e);
      });
      weekOrder.sort(function (a, b) { return a - b; });

      let unitUnlockedCount = 0;
      const rowsHtml = weekOrder.map(function (wkNum) {
        const list = byWeek[wkNum];
        const wkOpen = isVocabWeekUnlocked(wkNum, g.theme.number);
        if (!wkOpen) {
          return (
            '<div class="vocab-locked-week">' +
              '<span>🔒 <strong>' + wkNum + '. Hafta Kelimeleri</strong> (' + list.length + ' kelime kilitli)</span>' +
              '<span>36 Haftalık Plan’da ' + wkNum + '. Haftayı tamamladığında kelimeler açılır</span>' +
            '</div>'
          );
        }
        unitUnlockedCount += list.length;
        unlockedWordCount += list.length;
        return list.map(function (e) {
          const saved = isInWordBox(e.word);
          return (
            '<div class="vocab-list-row">' +
              '<div class="vocab-list-row__main">' +
                '<span class="unit-badge">' + esc(e.weekLabel) + '</span>' +
                '<strong>' + esc(e.word) + '</strong>' +
                '<span class="vocab-list-row__tr">— ' + esc(e.tr) + '</span>' +
              '</div>' +
              '<div class="vocab-list-row__actions">' +
                '<button type="button" class="mini-action-btn" data-vl-speak="' + esc(e.word) + '" title="Dinle">🔊</button>' +
                '<button type="button" class="mini-action-btn' + (saved ? ' is-saved' : '') + '" data-vl-box="' + esc(e.word) + '" data-vl-tr="' + esc(e.tr) + '" data-vl-pos="' + esc(e.pos) + '" data-vl-ex="' + esc(e.ex) + '" data-vl-src="' + esc(g.theme.code + ' • ' + e.weekLabel) + '">' +
                  (saved ? '📦 Kutuda ✓' : '📦 Kelime Kutusuna Ekle') +
                '</button>' +
              '</div>' +
            '</div>'
          );
        }).join('');
      }).join('');

      return (
        '<div class="vocab-unit-group">' +
          '<h4>' + g.theme.icon + ' ' + esc(g.theme.code) + ' — ' + esc(g.theme.trTitle) + ' (' + unitUnlockedCount + ' / ' + g.entries.length + ' kelime açık)</h4>' +
          '<div class="vocab-list-grid">' + rowsHtml + '</div>' +
        '</div>'
      );
    }).join('');

    const qHtml = vSess.questions.map(function (qItem, qIdx) {
      const chosen = vSess.answers[qIdx];
      const optsHtml = qItem.options.map(function (opt, oIdx) {
        let cls = 'q-opt';
        if (vSess.submitted) {
          if (oIdx === qItem.answer) cls += ' is-correct';
          else if (chosen === oIdx) cls += ' is-wrong';
        } else if (chosen === oIdx) {
          cls += ' is-selected';
        }
        return (
          '<button type="button" class="' + cls + '" data-vg-q="' + qIdx + '" data-vg-o="' + oIdx + '"' + (vSess.submitted ? ' disabled' : '') + '>' +
            '<span class="q-opt__letter">' + letters[oIdx] + '</span>' +
            '<span>' + esc(opt) + '</span>' +
          '</button>'
        );
      }).join('');

      return (
        '<div class="q-item">' +
          '<div style="font-size:0.75rem;font-weight:800;color:var(--nature-olive);margin-bottom:4px;">' + esc(qItem.type) + '</div>' +
          '<p class="q-item__text">' + (qIdx + 1) + '. ' + esc(qItem.q) + '</p>' +
          '<div class="q-options">' + optsHtml + '</div>' +
        '</div>'
      );
    }).join('');

    let reviewHtml = '';
    if (vSess.submitted) {
      let okCount = 0;
      const itemsHtml = vSess.questions.map(function (qItem, qIdx) {
        const ok = vSess.answers[qIdx] === qItem.answer;
        if (ok) okCount++;
        return (
          '<div class="review-item' + (ok ? ' review-item--ok' : '') + '">' +
            '<strong>' + (ok ? '✅ Doğru' : '❌ Yanlış') + ' — Soru ' + (qIdx + 1) + ':</strong> ' +
            'Doğru cevap: <strong>' + letters[qItem.answer] + ') ' + esc(qItem.options[qItem.answer]) + '</strong><br>' +
            '<span>' + esc(qItem.explanation) + '</span>' +
          '</div>'
        );
      }).join('');
      const passed = okCount >= 7;
      reviewHtml =
        '<div class="review-box ' + (passed ? 'review-box--success' : 'review-box--warn') + '">' +
          '<strong>' + (passed
            ? '🔓 Harika! (' + okCount + ' / ' + vSess.questions.length + ' Doğru) ' + theme.code + ' Kelime Etkinliği tamamlandı! ' + (theme.number < 8 ? ('Artık 36 Haftalık Plan’da THEME ' + (theme.number + 1) + ' haftalarına başlayabilirsin!') : 'Tüm ünite kelime etkinliklerini tamamladın!')
            : 'Sonuç: ' + okCount + ' / ' + vSess.questions.length + ' doğru. Sonraki ünitenin haftalarını açmak için en az 7 doğru yapmalısın; tekrar dene!') +
          '</strong>' +
          itemsHtml +
        '</div>';
    }

    const vocabGateBodyHtml = !allActiveWeeksDone
      ? '<div class="review-box review-box--warn" style="margin-top:0;">' +
          '<strong>🔒 ' + esc(theme.code) + ' Kelime Etkinliği Henüz Kilitli!</strong><br>' +
          'Bu ünitenin kelime etkinliğini açabilmek için önce <strong>' + esc(theme.code) + '</strong> haftalarının tamamını (' + activeThemeWeeksDone + ' / ' + activeThemeWeeks.length + ' hafta) bitirmelisin (veya üstten <strong>🔓 Serbest Gezinme Modu</strong>nu açabilirsin).' +
          '<div class="eng-btn-row"><button type="button" class="bookmark-pill bookmark-pill--accent" id="vg-to-roadmap-btn">📅 36 Haftalık Plana Git &rarr;</button></div>' +
        '</div>'
      : (
        qHtml +
        '<div class="eng-btn-row">' +
          (!vSess.submitted
            ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="vg-submit-btn">Kelime Etkinliğini Kontrol Et</button>'
            : '<button type="button" class="bookmark-pill" id="vg-retry-btn">🔄 Tekrar Çöz</button>' +
              (gateDone ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="vg-to-roadmap-btn">📅 36 Haftalık Plana Git &rarr;</button>' : '')) +
        '</div>' +
        reviewHtml
      );

    ws.innerHTML =
      '<section class="eng-card">' +
        '<div class="roadmap-head">' +
          '<div>' +
            '<h3>📚 Kümülatif Kelime Listesi — Açılan Kelimeler (' + unlockedWordCount + ' / ' + totalWordCount + ')</h3>' +
            '<p class="eng-card__lead" style="margin-bottom:0;">' +
              (isFree
                ? '🔓 <strong>Serbest Gezinme Modu açık:</strong> Tüm ünite ve haftaların kelimeleri ünite/hafta sırasına göre görüntüleniyor.'
                : 'Haftaları ve üniteleri tamamladıkça ilgili kelimelerin kilidi açılır; henüz geçmediğin hafta ve üniteler kilitli kalır. Açılan kelimeleri <strong>📦 Kelime Kutusu</strong>na ekleyebilirsin.') +
            '</p>' +
          '</div>' +
          '<span class="unit-badge' + (gateDone ? ' unit-badge--gold' : '') + '">' +
            (gateDone ? '🔓 Kelime Etkinliği Geçildi' : '🔒 Sonraki Ünite İçin Etkinliği Bitir') +
          '</span>' +
        '</div>' +
        groupsHtml +
      '</section>' +

      '<section class="eng-card" id="vocab-gate-card">' +
        '<h3>🧩 ' + esc(theme.code) + ' Ünite Sonu Kelime Etkinliği (10 Soru)</h3>' +
        '<p class="eng-card__lead">' +
          (theme.number < 8
            ? '36 Haftalık Plan’da <strong>THEME ' + (theme.number + 1) + '</strong> haftalarına başlayabilmek için bu kelime etkinliğinden en az <strong>7/10</strong> doğru yapmalısın! Tamamlandığında <strong>Ünvan Barın (+15 puan)</strong> da dolar.'
            : '8. Tema kümülatif kelime etkinliğini tamamlayarak <strong>Ünvan Barını (+15 puan)</strong> doldur!') +
        '</p>' +
        vocabGateBodyHtml +
      '</section>';

    ws.querySelectorAll('[data-vl-speak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (ctx) ctx.speakEnglish(btn.getAttribute('data-vl-speak'));
      });
    });

    ws.querySelectorAll('[data-vl-box]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const w = btn.getAttribute('data-vl-box');
        if (isInWordBox(w)) {
          removeFromWordBox(w);
        } else {
          addToWordBox({
            word: w,
            tr: btn.getAttribute('data-vl-tr'),
            pos: btn.getAttribute('data-vl-pos'),
            ex: btn.getAttribute('data-vl-ex'),
            source: btn.getAttribute('data-vl-src')
          });
        }
        if (ctx) ctx.renderWorkspace();
      });
    });

    ws.querySelectorAll('[data-vg-q]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (vSess.submitted) return;
        vSess.answers[Number(btn.getAttribute('data-vg-q'))] = Number(btn.getAttribute('data-vg-o'));
        if (ctx) ctx.renderWorkspace();
      });
    });

    const submitBtn = document.getElementById('vg-submit-btn');
    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        if (Object.keys(vSess.answers).length < vSess.questions.length) {
          if (ctx) ctx.showToast('Lütfen ' + vSess.questions.length + ' sorunun tamamını işaretle!');
          return;
        }
        vSess.submitted = true;
        let okCount = 0;
        let gainedPrestige = 0;
        vSess.questions.forEach(function (qItem, qIdx) {
          if (vSess.answers[qIdx] === qItem.answer) {
            okCount++;
            gainedPrestige += awardDirectPrestige(qItem.id, false);
          } else if (ctx) {
            ctx.recordMistake({
              id: qItem.id,
              source: theme.code + ' • Kelime Etkinliği',
              q: qItem.q,
              options: qItem.options,
              answer: qItem.answer,
              explanation: qItem.explanation,
              chosen: vSess.answers[qIdx]
            });
          }
        });
        recordQuestionAccuracy(okCount, vSess.questions.length);

        const passed = okCount >= 7;
        if (passed) {
          portalState.vocabGates[theme.id] = true;
          writeJson(VOCAB_GATE_KEY, portalState.vocabGates);
          logActivity('Kelime Etkinliği', theme.code + ' ünite kelime etkinliği geçildi', okCount + '/' + vSess.questions.length + (gainedPrestige ? ' (+' + gainedPrestige + 'P)' : ''));
          if (ctx) {
            ctx.playSfx('ok');
            ctx.renderThemeStrip();
            ctx.renderProgressUI();
            ctx.renderGamifyUI(true);
            ctx.showToast('🔓 Tebrikler! ' + theme.code + ' Kelime Etkinliği tamamlandı!' + (gainedPrestige ? ' +' + gainedPrestige + ' Prestij ⭐' : ''));
          }
        } else if (ctx) {
          ctx.playSfx('wrong');
          ctx.renderGamifyUI(false);
          ctx.showToast('En az 7 doğru gerekli — yanlışlarını Hata Kutusundan çözerek +4 Prestij kazanabilirsin.');
        }
        if (ctx) ctx.renderWorkspace();
      });
    }

    const retryBtn = document.getElementById('vg-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        portalState.vocabSession[theme.id] = {
          questions: buildVocabGateQuestions(theme),
          answers: {},
          submitted: false
        };
        if (ctx) ctx.renderWorkspace();
      });
    }

    const toRoadmapBtn = document.getElementById('vg-to-roadmap-btn');
    if (toRoadmapBtn) {
      toRoadmapBtn.addEventListener('click', function () {
        if (!ctx) return;
        ctx.state.activeTab = 'roadmap';
        ctx.renderAll();
      });
    }
  }

  /* ========================================================================
     3. YAZILI PROVALARI (HAFTA 8, 17, 26, 35 — 20 SORU / 25 DK / 100 PUAN)
     ======================================================================== */

  function stopExamTimer() {
    if (portalState.activeExam && portalState.activeExam.timerId) {
      clearInterval(portalState.activeExam.timerId);
      portalState.activeExam.timerId = null;
    }
  }

  function startExamRehearsal(weekNum) {
    const exam = global.ENG_EXAMS && global.ENG_EXAMS[weekNum];
    if (!exam) return;
    stopExamTimer();

    portalState.activeExam = {
      week: weekNum,
      answers: {},
      timeLeft: exam.durationSec || 1500,
      submitted: false,
      timerId: null
    };

    portalState.activeExam.timerId = setInterval(function () {
      const ae = portalState.activeExam;
      if (!ae || ae.submitted) {
        stopExamTimer();
        return;
      }
      ae.timeLeft -= 1;
      const el = document.getElementById('exam-timer-val');
      if (el && ctx) el.textContent = ctx.formatMMSS(Math.max(0, ae.timeLeft));
      if (ae.timeLeft <= 0) {
        finishExamRehearsal(true);
      }
    }, 1000);

    if (ctx) ctx.renderWorkspace();
  }

  function finishExamRehearsal(timedOut) {
    const ae = portalState.activeExam;
    if (!ae || ae.submitted) return;
    const exam = global.ENG_EXAMS && global.ENG_EXAMS[ae.week];
    if (!exam) return;

    stopExamTimer();
    ae.submitted = true;
    ae.timedOut = Boolean(timedOut);

    let correct = 0;
    let gainedPrestige = 0;
    exam.questions.forEach(function (qItem, idx) {
      const chosen = ae.answers[idx];
      const qId = exam.id + '_q' + idx;
      if (chosen === qItem.answer) {
        correct++;
        gainedPrestige += awardDirectPrestige(qId, false);
      } else if (ctx) {
        ctx.recordMistake({
          id: qId,
          source: exam.title + ' (Soru ' + (idx + 1) + ')',
          q: qItem.q,
          options: qItem.options,
          answer: qItem.answer,
          explanation: qItem.explain,
          chosen: chosen
        });
      }
    });
    recordQuestionAccuracy(correct, exam.questions.length);

    const score = Math.round((correct / exam.questions.length) * 100);
    const prevBest = portalState.examsDone[ae.week] ? portalState.examsDone[ae.week].score : 0;
    portalState.examsDone[ae.week] = {
      score: Math.max(score, prevBest),
      lastScore: score,
      correct: correct,
      total: exam.questions.length,
      date: nowFormatted()
    };
    writeJson(EXAMS_KEY, portalState.examsDone);
    logActivity('Yazılı Provası', exam.title + ' tamamlandı', score + '/100' + (gainedPrestige ? ' (+' + gainedPrestige + 'P)' : ''));

    if (ctx) {
      ctx.playSfx(score >= 70 ? 'ok' : 'wrong');
      ctx.renderProgressUI();
      ctx.renderGamifyUI(true);
      ctx.showToast(exam.title + ' bitti! Puanın: ' + score + '/100' + (gainedPrestige ? ' • +' + gainedPrestige + ' Prestij ⭐' : ''));
      ctx.renderWorkspace();
    }
  }

  function getExamBlockHtml(weekNum) {
    const exam = global.ENG_EXAMS && global.ENG_EXAMS[weekNum];
    if (!exam) return '';
    const saved = portalState.examsDone[weekNum];
    const ae = portalState.activeExam && portalState.activeExam.week === weekNum ? portalState.activeExam : null;
    const letters = ['A', 'B', 'C', 'D'];

    if (!ae) {
      return (
        '<div class="exam-banner">' +
          '<div>' +
            '<span class="unit-badge week-badge--exam">📝 YAZILI HAFTASI PROVASI</span>' +
            '<h4 style="margin:6px 0 4px;font-family:var(--font-book);font-size:1.15rem;">' + esc(exam.title) + '</h4>' +
            '<p style="margin:0;font-size:0.88rem;color:var(--ink-secondary);">Kapsam: <strong>' + esc(exam.scope) + '</strong> • 20 Soru • 25 Dakika • 100 Puan Üzerinden Karne</p>' +
            (saved ? '<p style="margin:6px 0 0;font-size:0.85rem;font-weight:700;color:var(--eng-success);">✅ En Yüksek Prova Notun: ' + saved.score + '/100 (' + esc(saved.date) + ')</p>' : '') +
          '</div>' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="start-exam-rehearsal-btn">📝 Yazılı Provasına Başla (25:00)</button>' +
        '</div>'
      );
    }

    const qListHtml = exam.questions.map(function (qItem, idx) {
      const chosen = ae.answers[idx];
      const optsHtml = qItem.options.map(function (opt, oIdx) {
        let cls = 'q-opt';
        if (ae.submitted) {
          if (oIdx === qItem.answer) cls += ' is-correct';
          else if (chosen === oIdx) cls += ' is-wrong';
        } else if (chosen === oIdx) {
          cls += ' is-selected';
        }
        return (
          '<button type="button" class="' + cls + '" data-ex-q="' + idx + '" data-ex-o="' + oIdx + '"' + (ae.submitted ? ' disabled' : '') + '>' +
            '<span class="q-opt__letter">' + letters[oIdx] + '</span>' +
            '<span>' + esc(opt) + '</span>' +
          '</button>'
        );
      }).join('');

      return (
        '<div class="q-item">' +
          '<p class="q-item__text">' + (idx + 1) + '. ' + esc(qItem.q) + ' <span style="font-size:0.78rem;color:var(--ink-muted);">(5 puan)</span></p>' +
          '<div class="q-options">' + optsHtml + '</div>' +
        '</div>'
      );
    }).join('');

    let resultHtml = '';
    if (ae.submitted) {
      let correct = 0;
      const detailsHtml = exam.questions.map(function (qItem, idx) {
        const ok = ae.answers[idx] === qItem.answer;
        if (ok) correct++;
        return (
          '<div class="review-item' + (ok ? ' review-item--ok' : '') + '">' +
            '<strong>' + (ok ? '✅ Doğru (+5p)' : '❌ Yanlış') + ' — Soru ' + (idx + 1) + ':</strong> ' +
            'Doğru cevap: <strong>' + letters[qItem.answer] + ') ' + esc(qItem.options[qItem.answer]) + '</strong><br>' +
            '<span>' + esc(qItem.explain) + '</span>' +
          '</div>'
        );
      }).join('');
      const score = Math.round((correct / exam.questions.length) * 100);
      const gradeLabel = score >= 85 ? '🏆 Pekiyi (Takdir Düzeyi)' : (score >= 70 ? '🌟 İyi' : (score >= 55 ? '📘 Orta' : '💪 Tekrar Gerekli'));
      resultHtml =
        '<div class="review-box ' + (score >= 70 ? 'review-box--success' : 'review-box--warn') + '">' +
          '<h4 style="margin:0 0 6px;font-family:var(--font-book);">📋 Yazılı Provası Karnen: ' + score + ' / 100 — ' + gradeLabel + '</h4>' +
          '<p style="margin:0 0 10px;">Doğru Sayısı: <strong>' + correct + ' / ' + exam.questions.length + '</strong> • Yanlış sorular otomatik <strong>⚠️ Hata Kutusu</strong>na eklendi.</p>' +
          detailsHtml +
        '</div>';
    }

    const answeredCount = Object.keys(ae.answers).length;
    return (
      '<div class="exam-arena">' +
        '<div class="quiz-hud">' +
          '<div><strong>📝 ' + esc(exam.title) + '</strong> <span style="font-size:0.84rem;color:var(--ink-secondary);">(' + answeredCount + '/20 işaretlendi)</span></div>' +
          '<div class="quiz-timer"><span aria-hidden="true">⏱️</span><span id="exam-timer-val">' + (ctx ? ctx.formatMMSS(ae.timeLeft) : '25:00') + '</span></div>' +
        '</div>' +
        qListHtml +
        '<div class="eng-btn-row">' +
          (!ae.submitted
            ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="finish-exam-rehearsal-btn">📋 Yazılı Provasını Bitir ve Puanla</button>' +
              '<button type="button" class="bookmark-pill" id="cancel-exam-rehearsal-btn">İptal</button>'
            : '<button type="button" class="bookmark-pill bookmark-pill--accent" id="restart-exam-rehearsal-btn">🔄 Yazılı Provasını Tekrar Çöz</button>' +
              '<button type="button" class="bookmark-pill" id="cancel-exam-rehearsal-btn">Kapat</button>') +
        '</div>' +
        resultHtml +
      '</div>'
    );
  }

  function bindExamEvents(ws, weekNum) {
    const startBtn = document.getElementById('start-exam-rehearsal-btn');
    if (startBtn) {
      startBtn.addEventListener('click', function () {
        startExamRehearsal(weekNum);
      });
    }
    const restartBtn = document.getElementById('restart-exam-rehearsal-btn');
    if (restartBtn) {
      restartBtn.addEventListener('click', function () {
        startExamRehearsal(weekNum);
      });
    }
    const cancelBtn = document.getElementById('cancel-exam-rehearsal-btn');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', function () {
        stopExamTimer();
        portalState.activeExam = null;
        if (ctx) ctx.renderWorkspace();
      });
    }
    const finishBtn = document.getElementById('finish-exam-rehearsal-btn');
    if (finishBtn) {
      finishBtn.addEventListener('click', function () {
        finishExamRehearsal(false);
      });
    }
    ws.querySelectorAll('[data-ex-q]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!portalState.activeExam || portalState.activeExam.submitted) return;
        portalState.activeExam.answers[Number(btn.getAttribute('data-ex-q'))] = Number(btn.getAttribute('data-ex-o'));
        if (ctx) ctx.renderWorkspace();
      });
    });
  }

  /* ========================================================================
     4. HAFTALIK ÇALIŞMA GÖREVLERİ (NOT DEFTERİ ODAKLI TAKİP)
     ======================================================================== */

  function isTaskDone(taskId) {
    return Boolean(portalState.tasksDone[taskId]);
  }

  function toggleTaskDone(taskId, taskText) {
    if (portalState.tasksDone[taskId]) {
      delete portalState.tasksDone[taskId];
    } else {
      portalState.tasksDone[taskId] = nowFormatted();
      const gainedT = awardDirectPrestige('task_' + taskId, true);
      logActivity('Çalışma Görevi', taskText.slice(0, 75), gainedT ? ('✅ +' + gainedT + 'P') : '✅');
      if (ctx) {
        ctx.playSfx('ok');
        if (gainedT > 0) ctx.showToast('Görev tamamlandı! +' + gainedT + ' Prestij ⭐ ve +1 Ünvan Puanı!');
      }
    }
    writeJson(TASKS_KEY, portalState.tasksDone);
    if (ctx) {
      ctx.renderProgressUI();
      ctx.renderGamifyUI(true);
      ctx.renderWorkspace();
    }
  }

  function countTasksDone() {
    return Object.keys(portalState.tasksDone).length;
  }

  /* ========================================================================
     5. ÖĞRETMEN PANELİ (TABLO + PDF İNDİRME + DETAYLI TAKİP) & VELİ PANELİ
     ======================================================================== */

  function buildStudentSnapshotList() {
    const activeStudentInfo = global.AsiesDB ? global.AsiesDB.student.get() : null;
    const activeName = (activeStudentInfo && activeStudentInfo.name) ? activeStudentInfo.name : 'Aktif Öğrenci (Sen)';
    const activeGrade = (activeStudentInfo && activeStudentInfo.grade) ? activeStudentInfo.grade : '6. Sınıf';
    const activeNotes = global.AsiesDB ? global.AsiesDB.notes.list('eng') : [];
    const weeks = (ctx && ctx.state.weeks) || [];
    const themes = (ctx && ctx.state.themes) || [];

    const activeWeeksDoneArr = weeks.filter(function (w) { return ctx && ctx.state.weeksDone[w.week]; }).map(function (w) { return w.week; });
    const activeVocabGatesArr = Object.keys(portalState.vocabGates).filter(function (k) { return portalState.vocabGates[k]; });
    let activeMilestones = 0;
    themes.forEach(function (t) {
      if (ctx) activeMilestones += ctx.countThemeDone(t.id);
    });

    const activeRecord = {
      id: 'active_student',
      isLive: true,
      name: activeName,
      grade: activeGrade,
      prestige: {
        total: portalState.prestige.total,
        directCorrect: portalState.prestige.directCorrect,
        mistakeFixed: portalState.prestige.mistakeFixed
      },
      stats: {
        qCorrect: portalState.stats.qCorrect,
        qTotal: portalState.stats.qTotal,
        actCorrect: portalState.stats.actCorrect,
        actTotal: portalState.stats.actTotal
      },
      streak: ctx ? ctx.state.streak : { currentStreak: 1, bestStreak: 1, totalDays: 1 },
      weeksDone: activeWeeksDoneArr,
      vocabGates: activeVocabGatesArr,
      examsDone: portalState.examsDone,
      milestonesDone: activeMilestones,
      tasksDone: Object.keys(portalState.tasksDone),
      bonusRankPoints: (global.EngPopQuiz ? global.EngPopQuiz.getBonusRankPoints() : 0) + (ctx && ctx.countTopicQcDone ? ctx.countTopicQcDone() * 3 : 0),
      notes: activeNotes.map(function (n) {
        return {
          title: n.title || 'Başlıksız Not',
          unit: (n.meta && n.meta.unit) ? n.meta.unit : 'Genel İngilizce',
          content: n.content || '',
          updatedAt: n.updatedAt || ''
        };
      }),
      wordBox: portalState.wordBox.slice(),
      activityLog: portalState.activityLog.slice()
    };

    const demos = (global.ENG_DEMO_STUDENTS || []).map(function (d) { return Object.assign({ isLive: false }, d); });
    return [activeRecord].concat(demos);
  }

  function getPrestigeLeaderboard() {
    const list = buildStudentSnapshotList().map(function (stu) {
      const m = calcStudentMetrics(stu);
      return {
        student: stu,
        metrics: m,
        prestige: m.prestigeTotal,
        rankLevel: m.rankLevel,
        modelScore: m.modelScore
      };
    });
    list.sort(function (a, b) {
      if (b.modelScore !== a.modelScore) return b.modelScore - a.modelScore;
      if (b.rankLevel !== a.rankLevel) return b.rankLevel - a.rankLevel;
      return b.prestige - a.prestige;
    });
    list.forEach(function (entry, idx) {
      entry.position = idx + 1;
      entry.isModelStudent = idx === 0 && entry.modelScore > 0;
    });
    return list;
  }

  function renderPrestigeModal() {
    const body = document.getElementById('prestige-modal-body');
    if (!body) return;
    const board = getPrestigeLeaderboard();
    const modelEntry = board[0];

    const rowsHtml = board.map(function (entry) {
      const stu = entry.student;
      const p = stu.prestige || { total: 0, directCorrect: 0, mistakeFixed: 0 };
      const medal = entry.position === 1 ? '👑' : (entry.position === 2 ? '🥈' : (entry.position === 3 ? '🥉' : '#' + entry.position));
      return (
        '<div class="rank-tier-item is-unlocked' + (entry.isModelStudent ? ' is-current' : '') + '">' +
          '<div class="rank-tier-item__left">' +
            '<span class="rank-tier-item__icon" aria-hidden="true">' + medal + '</span>' +
            '<div>' +
              '<span class="rank-tier-item__title">' + esc(stu.name) + ' (' + esc(stu.grade) + ')' +
                (stu.isLive ? ' <span class="unit-badge">Sen</span>' : '') +
                (entry.isModelStudent ? ' <span class="unit-badge unit-badge--gold">👑 Örnek Öğrenci</span>' : '') +
              '</span>' +
              '<span class="rank-tier-item__desc">⭐ ' + p.total + ' Prestij • 🏅 Seviye ' + entry.rankLevel + '/8 (' + entry.metrics.rank.icon + ' ' + esc(entry.metrics.rank.title) + ') • Direkt: ' + p.directCorrect + ' • Hata Telafi: ' + p.mistakeFixed + '</span>' +
            '</div>' +
          '</div>' +
          '<span class="unit-badge unit-badge--gold">🏆 ' + entry.modelScore + ' Skor</span>' +
        '</div>'
      );
    }).join('');

    body.innerHTML =
      '<div class="grammar-formula" style="margin-top:0;margin-bottom:14px;">' +
        '🏆 <strong>Örnek Öğrenci Skoru =</strong> Prestij Puanı (Doğru soru +10, Etkinlik/Görev +5, Hata Kutusu +4, Sürpriz Pop Quiz +15) + <strong>Ünvan Seviyesi × 100</strong>' +
      '</div>' +
      (modelEntry && modelEntry.isModelStudent
        ? '<div class="review-box review-box--success" style="margin-top:0;margin-bottom:14px;">👑 <strong>Sınıfın Örnek Öğrencisi:</strong> ' + esc(modelEntry.student.name) + ' — ⭐ ' + modelEntry.prestige + ' Prestij + 🏅 Seviye ' + modelEntry.rankLevel + '/8 (' + esc(modelEntry.metrics.rank.title) + ') = <strong>' + modelEntry.modelScore + ' Skor</strong></div>'
        : '') +
      '<div class="rank-tier-list">' + rowsHtml + '</div>';
  }

  function initPrestigeModal() {
    const openBtn = document.getElementById('open-prestige-btn');
    const closeBtn = document.getElementById('close-prestige-btn');
    const backdrop = document.getElementById('prestige-backdrop');
    const modal = document.getElementById('prestige-modal');

    function openM() {
      renderPrestigeModal();
      if (backdrop) backdrop.hidden = false;
      if (modal) modal.hidden = false;
    }

    function closeM() {
      if (backdrop) backdrop.hidden = true;
      if (modal) modal.hidden = true;
    }

    if (openBtn) openBtn.addEventListener('click', openM);
    if (closeBtn) closeBtn.addEventListener('click', closeM);
    if (backdrop) backdrop.addEventListener('click', closeM);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && !modal.hidden) {
        closeM();
      }
    });
  }

  function calcStudentMetrics(stu) {
    const t1Weeks = stu.weeksDone.filter(function (w) { return w >= 1 && w <= 18; }).length;
    const t2Weeks = stu.weeksDone.filter(function (w) { return w >= 19 && w <= 36; }).length;
    const term1Pct = Math.round((t1Weeks / 18) * 100);
    const term2Pct = Math.round((t2Weeks / 18) * 100);
    const annualPct = Math.round((stu.weeksDone.length / 36) * 100);

    const examKeys = Object.keys(stu.examsDone || {});
    const examAvg = examKeys.length
      ? Math.round(examKeys.reduce(function (s, k) { return s + (stu.examsDone[k].score || 0); }, 0) / examKeys.length)
      : null;

    const points = stu.weeksDone.length * 10
      + (stu.vocabGates ? stu.vocabGates.length * 15 : 0)
      + examKeys.length * 15
      + (stu.milestonesDone || 0) * 2
      + (stu.tasksDone ? stu.tasksDone.length : 0)
      + (Number(stu.bonusRankPoints) || 0)
      + ((stu.streak && stu.streak.currentStreak) || 1) * 5
      + ((stu.streak && stu.streak.bestStreak) || 1) * 2;

    const ranks = (ctx && ctx.ENG_RANKS) || [];
    let rank = ranks[0] || { icon: '🌱', title: 'Kelime Kâşifi' };
    let rankLevel = 1;
    ranks.forEach(function (r, idx) {
      if (points >= r.minPoints) {
        rank = r;
        rankLevel = idx + 1;
      }
    });

    const lastAct = (stu.activityLog && stu.activityLog[0]) ? stu.activityLog[0].time : 'Henüz yok';
    const st = stu.stats || { qCorrect: 0, qTotal: 0, actCorrect: 0, actTotal: 0 };
    const qAccPct = getAccuracyPct(st.qCorrect, st.qTotal);
    const actAccPct = getAccuracyPct(st.actCorrect, st.actTotal);
    const prestigeTotal = (stu.prestige && stu.prestige.total) || 0;
    const modelScore = prestigeTotal + rankLevel * 100;

    return {
      t1Weeks: t1Weeks,
      t2Weeks: t2Weeks,
      term1Pct: term1Pct,
      term2Pct: term2Pct,
      annualPct: annualPct,
      examCount: examKeys.length,
      examAvg: examAvg,
      points: points,
      rank: rank,
      rankLevel: rankLevel,
      modelScore: modelScore,
      lastAct: lastAct,
      prestigeTotal: prestigeTotal,
      qCorrect: st.qCorrect || 0,
      qTotal: st.qTotal || 0,
      qAccPct: qAccPct,
      actCorrect: st.actCorrect || 0,
      actTotal: st.actTotal || 0,
      actAccPct: actAccPct
    };
  }

  function exportTeacherReportPDF(students) {
    const nowStr = nowFormatted();
    const board = getPrestigeLeaderboard();
    const modelStuId = (board[0] && board[0].isModelStudent) ? board[0].student.id : null;

    const rowsHtml = students.map(function (stu) {
      const m = calcStudentMetrics(stu);
      const isModel = stu.id === modelStuId;
      const examSummary = Object.keys(stu.examsDone || {}).length
        ? Object.keys(stu.examsDone).map(function (wk) { return 'H' + wk + ': ' + stu.examsDone[wk].score; }).join(' | ')
        : '—';
      const qAccText = m.qAccPct !== null ? ('%' + m.qAccPct + ' (' + m.qCorrect + '/' + m.qTotal + ')') : '—';
      const actAccText = m.actAccPct !== null ? ('%' + m.actAccPct + ' (' + m.actCorrect + '/' + m.actTotal + ')') : '—';
      return (
        '<tr>' +
          '<td><strong>' + esc(stu.name) + '</strong>' + (stu.isLive ? ' (Aktif)' : '') + (isModel ? ' — 👑 Örnek Öğrenci' : '') + '</td>' +
          '<td>' + esc(stu.grade) + '</td>' +
          '<td><strong>' + m.prestigeTotal + '</strong></td>' +
          '<td>' + esc(qAccText) + '</td>' +
          '<td>' + esc(actAccText) + '</td>' +
          '<td>%' + m.annualPct + ' (' + stu.weeksDone.length + '/36)</td>' +
          '<td>%' + m.term1Pct + ' / %' + m.term2Pct + '</td>' +
          '<td>' + (stu.vocabGates ? stu.vocabGates.length : 0) + '/8</td>' +
          '<td>' + esc(examSummary) + '</td>' +
          '<td>' + (stu.tasksDone ? stu.tasksDone.length : 0) + '</td>' +
          '<td>' + (stu.notes ? stu.notes.length : 0) + ' / ' + (stu.wordBox ? stu.wordBox.length : 0) + '</td>' +
          '<td>' + ((stu.streak && stu.streak.currentStreak) || 1) + ' gün</td>' +
          '<td>' + esc(m.rank.title) + '</td>' +
          '<td>' + esc(m.lastAct) + '</td>' +
        '</tr>'
      );
    }).join('');

    const detailBlocks = students.map(function (stu) {
      const logs = (stu.activityLog || []).slice(0, 5).map(function (l) {
        return '<li><strong>' + esc(l.time) + '</strong> — ' + esc(l.action) + ': ' + esc(l.detail) + (l.score ? ' (' + esc(l.score) + ')' : '') + '</li>';
      }).join('') || '<li>Henüz kayıtlı aktivite yok.</li>';

      const notes = (stu.notes || []).slice(0, 4).map(function (n) {
        return '<li><strong>' + esc(n.title) + '</strong> [' + esc(n.unit) + ']: ' + esc(n.content) + '</li>';
      }).join('') || '<li>Henüz not kaydedilmemiş.</li>';

      const words = (stu.wordBox || []).map(function (w) {
        return esc(w.word) + ' (' + esc(w.tr) + ')';
      }).join(', ') || 'Henüz kelime eklenmemiş.';

      return (
        '<div class="stu-box">' +
          '<h3>' + esc(stu.name) + ' — ' + esc(stu.grade) + '</h3>' +
          '<p><strong>Kelime Kutusu:</strong> ' + words + '</p>' +
          '<p><strong>Son Aktiviteler (Neyi Ne Zaman Yaptı):</strong></p><ul>' + logs + '</ul>' +
          '<p><strong>Not Defteri Özeti:</strong></p><ul>' + notes + '</ul>' +
        '</div>'
      );
    }).join('');

    const reportHtml =
      '<!DOCTYPE html><html lang="tr"><head><meta charset="UTF-8">' +
      '<title>ASIES İngilizce — Öğretmen Öğrenci Takip Raporu (' + esc(nowStr) + ')</title>' +
      '<style>' +
        '@page { size: A4 landscape; margin: 12mm; }' +
        'body { font-family: "Segoe UI", Arial, sans-serif; color: #2b261d; margin: 0; padding: 18px; background: #fff; }' +
        'h1 { margin: 0 0 4px; font-size: 18pt; color: #3A3428; }' +
        '.meta { margin: 0 0 14px; font-size: 9.5pt; color: #625A48; }' +
        'table { width: 100%; border-collapse: collapse; font-size: 8.5pt; margin-bottom: 18px; }' +
        'th, td { border: 1px solid #cbbba0; padding: 6px 7px; text-align: left; vertical-align: top; }' +
        'th { background: #eae0c4; color: #3A3428; font-weight: 700; }' +
        'tr:nth-child(even) td { background: #faf7ee; }' +
        '.stu-box { border: 1px solid #cbbba0; border-radius: 8px; padding: 10px 12px; margin-bottom: 10px; page-break-inside: avoid; font-size: 9pt; }' +
        '.stu-box h3 { margin: 0 0 6px; color: #566A3A; font-size: 11pt; }' +
        '.stu-box ul { margin: 4px 0 8px; padding-left: 18px; }' +
        '.print-bar { margin-bottom: 14px; padding: 10px 14px; background: #f4eedb; border: 1px solid #8fa668; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; }' +
        '.print-bar button { padding: 8px 16px; border: none; border-radius: 999px; background: #6F854C; color: #fff; font-weight: 700; cursor: pointer; }' +
        '@media print { .print-bar { display: none; } body { padding: 0; } }' +
      '</style></head><body>' +
        '<div class="print-bar">' +
          '<span><strong>PDF Kaydetme İpucu:</strong> Yazdırma penceresinde Hedef olarak <em>"PDF olarak kaydet"</em> seçeneğini seç.</span>' +
          '<button onclick="window.print()">📄 PDF Olarak Kaydet / Yazdır</button>' +
        '</div>' +
        '<h1>ASIES 6. Sınıf İngilizce — Öğretmen Öğrenci Takip Tablosu</h1>' +
        '<p class="meta">Rapor Tarihi: ' + esc(nowStr) + ' • Toplam Öğrenci: ' + students.length + '</p>' +
        '<table><thead><tr>' +
          '<th>Öğrenci</th><th>Sınıf</th><th>Prestij</th><th>Soru Doğruluk</th><th>Etkinlik Doğruluk</th>' +
          '<th>Yıllık</th><th>1.D / 2.D</th><th>Kelime Etk.</th><th>Yazılılar</th>' +
          '<th>Görev</th><th>Not / K.Kutusu</th><th>Seri</th><th>Ünvan</th><th>Son Etkinlik</th>' +
        '</tr></thead><tbody>' + rowsHtml + '</tbody></table>' +
        '<h2 style="font-size:13pt;margin:14px 0 8px;color:#3A3428;">Öğrenci Bazlı Aktivite, Not Defteri ve Kelime Kutusu Detayları</h2>' +
        detailBlocks +
        '<script>window.addEventListener("load", function(){ setTimeout(function(){ window.print(); }, 350); });</script>' +
      '</body></html>';

    const win = global.open('', '_blank', 'width=1120,height=780');
    if (win) {
      win.document.open();
      win.document.write(reportHtml);
      win.document.close();
      if (ctx) ctx.showToast('PDF raporu hazırlandı! Açılan pencerede "PDF olarak kaydet" seçebilirsin. 📄');
    } else {
      // Popup engellendiyse HTML/yazdırılabilir rapor dosyasını indir
      const blob = new Blob([reportHtml], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ASIES-Ingilizce-Ogretmen-Raporu.html';
      a.click();
      URL.revokeObjectURL(url);
      if (ctx) ctx.showToast('Açılır pencere engellendi; rapor indirildi, açıp Ctrl+P ile PDF kaydedebilirsin!');
    }
  }

  function renderTeacherPortal(container) {
    const students = buildStudentSnapshotList();
    const board = getPrestigeLeaderboard();
    const modelEntry = board[0] && board[0].isModelStudent ? board[0] : null;
    const selected = students.find(function (s) { return s.id === portalState.selectedStudentId; }) || students[0];
    portalState.selectedStudentId = selected.id;
    const selMetrics = calcStudentMetrics(selected);
    const weeks = (ctx && ctx.state.weeks) || [];

    const rowsHtml = students.map(function (stu) {
      const m = calcStudentMetrics(stu);
      const isSel = stu.id === selected.id;
      const isModel = modelEntry && modelEntry.student.id === stu.id;
      const examText = m.examCount ? (m.examCount + '/4 (Ort: ' + m.examAvg + ')') : '0/4';
      const qAccTxt = m.qAccPct !== null ? ('%' + m.qAccPct + ' (' + m.qCorrect + '/' + m.qTotal + ')') : '—';
      const actAccTxt = m.actAccPct !== null ? ('%' + m.actAccPct + ' (' + m.actCorrect + '/' + m.actTotal + ')') : '—';
      return (
        '<tr class="' + (isSel ? 'is-selected-row' : '') + '" data-t-stu="' + esc(stu.id) + '">' +
          '<td><strong>' + esc(stu.name) + '</strong>' + (stu.isLive ? ' <span class="unit-badge">Canlı</span>' : '') + (isModel ? ' <span class="unit-badge unit-badge--gold">👑 Örnek</span>' : '') + '</td>' +
          '<td>' + esc(stu.grade) + '</td>' +
          '<td><strong>⭐ ' + m.prestigeTotal + '</strong></td>' +
          '<td><strong>' + esc(qAccTxt) + '</strong></td>' +
          '<td><strong>' + esc(actAccTxt) + '</strong></td>' +
          '<td><strong>%' + m.annualPct + '</strong> (' + stu.weeksDone.length + '/36)</td>' +
          '<td>%' + m.term1Pct + ' / %' + m.term2Pct + '</td>' +
          '<td>' + (stu.vocabGates ? stu.vocabGates.length : 0) + '/8</td>' +
          '<td>' + esc(examText) + '</td>' +
          '<td>' + (stu.tasksDone ? stu.tasksDone.length : 0) + '</td>' +
          '<td>' + (stu.notes ? stu.notes.length : 0) + ' / ' + (stu.wordBox ? stu.wordBox.length : 0) + '</td>' +
          '<td>🔥 ' + ((stu.streak && stu.streak.currentStreak) || 1) + '</td>' +
          '<td>' + m.rank.icon + ' ' + esc(m.rank.title) + '</td>' +
          '<td><button type="button" class="mini-action-btn" data-t-inspect="' + esc(stu.id) + '">İncele</button></td>' +
        '</tr>'
      );
    }).join('');

    let detailBodyHtml = '';
    if (portalState.teacherSubTab === 'log') {
      detailBodyHtml = (selected.activityLog && selected.activityLog.length)
        ? '<div class="portal-log-list">' + selected.activityLog.map(function (l) {
            return (
              '<div class="portal-log-item">' +
                '<span class="unit-badge">' + esc(l.time) + '</span>' +
                '<strong>' + esc(l.action) + '</strong>' +
                '<span>' + esc(l.detail) + '</span>' +
                (l.score ? '<span class="unit-badge unit-badge--gold">' + esc(l.score) + '</span>' : '') +
              '</div>'
            );
          }).join('') + '</div>'
        : '<p style="color:var(--ink-muted);">Bu öğrenci için henüz aktivite kaydı oluşmamış.</p>';
    } else if (portalState.teacherSubTab === 'notes') {
      detailBodyHtml = (selected.notes && selected.notes.length)
        ? '<div class="notes-grid">' + selected.notes.map(function (n) {
            return (
              '<div class="note-card">' +
                '<div class="note-card__top"><span class="note-card__title">📓 ' + esc(n.title) + '</span><span class="unit-badge">' + esc(n.unit) + '</span></div>' +
                '<p class="note-card__body">' + esc(n.content) + '</p>' +
              '</div>'
            );
          }).join('') + '</div>'
        : '<p style="color:var(--ink-muted);">Öğrencinin İngilizce not defterinde henüz kayıtlı not yok.</p>';
    } else if (portalState.teacherSubTab === 'wordbox') {
      detailBodyHtml = (selected.wordBox && selected.wordBox.length)
        ? '<div class="week-word-chips">' + selected.wordBox.map(function (w) {
            return (
              '<div class="week-word-pill">' +
                '<strong>' + esc(w.word) + '</strong>' +
                '<span>— ' + esc(w.tr) + '</span>' +
                '<span class="unit-badge">' + (w.mastered ? '✅ Öğrendi' : '📌 Çalışıyor') + '</span>' +
              '</div>'
            );
          }).join('') + '</div>'
        : '<p style="color:var(--ink-muted);">Öğrencinin Kelime Kutusunda henüz kayıtlı kelime yok.</p>';
    } else if (portalState.teacherSubTab === 'tasks') {
      const doneSet = {};
      (selected.tasksDone || []).forEach(function (id) { doneSet[id] = true; });
      const sampleWeeks = weeks.slice(0, 36);
      detailBodyHtml =
        '<div class="teacher-task-grid">' +
        sampleWeeks.map(function (w) {
          const tasks = w.tasks || [];
          const doneCount = tasks.filter(function (t) { return doneSet[t.id]; }).length;
          const weekCompleted = selected.weeksDone.includes(w.week);
          return (
            '<div class="teacher-task-card' + (weekCompleted ? ' is-done' : '') + '">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">' +
                '<strong>' + w.week + '. Hafta</strong>' +
                '<span class="unit-badge">' + doneCount + '/' + tasks.length + ' görev</span>' +
              '</div>' +
              '<div style="font-size:0.78rem;color:var(--ink-secondary);">' + esc(w.title) + '</div>' +
              '<div style="font-size:0.75rem;margin-top:4px;font-weight:700;color:' + (weekCompleted ? 'var(--eng-success)' : 'var(--ink-muted)') + ';">' +
                (weekCompleted ? '✅ Hafta Tamamlandı' : '⏳ Devam Ediyor / Bekliyor') +
              '</div>' +
            '</div>'
          );
        }).join('') +
        '</div>';
    }

    container.innerHTML =
      '<section class="eng-card">' +
        '<div class="roadmap-head">' +
          '<div>' +
            '<h3>👩‍🏫 Öğretmen Takip Paneli — İsim İsim Öğrenci İlerleme Tablosu</h3>' +
            '<p class="eng-card__lead" style="margin-bottom:0;">Tüm öğrencilerin yıllık/dönemlik ilerlemesini, neyi ne zaman yaptıklarını, not defterlerini, kelime kutularını ve çalışma görevlerini takip et.</p>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="teacher-export-pdf-btn">📄 Tabloyu PDF Olarak İndir</button>' +
            '<button type="button" class="bookmark-pill" id="teacher-back-student-btn">🎓 Öğrenci Görünümüne Dön</button>' +
          '</div>' +
        '</div>' +
        (modelEntry
          ? '<div class="review-box review-box--success" style="margin-top:0;margin-bottom:14px;">👑 <strong>Sınıfın Örnek Öğrencisi:</strong> ' + esc(modelEntry.student.name) + ' (' + esc(modelEntry.student.grade) + ') — ⭐ ' + modelEntry.prestige + ' Prestij + 🏅 Seviye ' + modelEntry.rankLevel + '/8 (<strong>' + modelEntry.modelScore + ' Örnek Skor</strong>)</div>'
          : '') +
        '<div class="teacher-table-wrap">' +
          '<table class="teacher-table">' +
            '<thead><tr>' +
              '<th>Öğrenci Adı</th><th>Sınıf</th><th>Prestij</th><th>Soru Doğruluk</th><th>Etkinlik Doğruluk</th>' +
              '<th>Yıllık</th><th>1.D / 2.D</th><th>Kelime Etk.</th><th>Yazılılar</th>' +
              '<th>Görev</th><th>Not / K.K.</th><th>Seri</th><th>Ünvan</th><th>Detay</th>' +
            '</tr></thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
      '</section>' +

      '<section class="eng-card">' +
        '<div class="roadmap-head">' +
          '<div>' +
            '<h3>🔎 Öğrenci Detayı: ' + esc(selected.name) + ' (' + esc(selected.grade) + ')</h3>' +
            '<p class="eng-card__lead" style="margin-bottom:0;">' +
              '⭐ <strong>' + selMetrics.prestigeTotal + ' Prestij</strong> • ' +
              'Soru Doğruluk: <strong>' + (selMetrics.qAccPct !== null ? ('%' + selMetrics.qAccPct + ' (' + selMetrics.qCorrect + '/' + selMetrics.qTotal + ')') : 'Henüz yok') + '</strong> • ' +
              'Etkinlik Doğruluk: <strong>' + (selMetrics.actAccPct !== null ? ('%' + selMetrics.actAccPct + ' (' + selMetrics.actCorrect + '/' + selMetrics.actTotal + ')') : 'Henüz yok') + '</strong>' +
            '</p>' +
          '</div>' +
        '</div>' +
        '<div class="roadmap-filters">' +
          '<button type="button" class="summary-pill' + (portalState.teacherSubTab === 'log' ? ' is-active' : '') + '" data-t-sub="log">🕒 Neyi Ne Zaman Yaptı (' + (selected.activityLog ? selected.activityLog.length : 0) + ')</button>' +
          '<button type="button" class="summary-pill' + (portalState.teacherSubTab === 'notes' ? ' is-active' : '') + '" data-t-sub="notes">📓 Not Defteri (' + (selected.notes ? selected.notes.length : 0) + ')</button>' +
          '<button type="button" class="summary-pill' + (portalState.teacherSubTab === 'wordbox' ? ' is-active' : '') + '" data-t-sub="wordbox">📦 Kelime Kutusu (' + (selected.wordBox ? selected.wordBox.length : 0) + ')</button>' +
          '<button type="button" class="summary-pill' + (portalState.teacherSubTab === 'tasks' ? ' is-active' : '') + '" data-t-sub="tasks">✅ Haftalık Görevler (' + (selected.tasksDone ? selected.tasksDone.length : 0) + ')</button>' +
        '</div>' +
        detailBodyHtml +
      '</section>';

    const pdfBtn = document.getElementById('teacher-export-pdf-btn');
    if (pdfBtn) {
      pdfBtn.addEventListener('click', function () {
        exportTeacherReportPDF(students);
      });
    }
    const backBtn = document.getElementById('teacher-back-student-btn');
    if (backBtn && ctx) {
      backBtn.addEventListener('click', function () {
        ctx.setRole('student');
      });
    }
    container.querySelectorAll('[data-t-inspect], tr[data-t-stu]').forEach(function (el) {
      el.addEventListener('click', function () {
        const sid = el.getAttribute('data-t-inspect') || el.getAttribute('data-t-stu');
        if (sid) {
          portalState.selectedStudentId = sid;
          renderTeacherPortal(container);
        }
      });
    });
    container.querySelectorAll('[data-t-sub]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        portalState.teacherSubTab = btn.getAttribute('data-t-sub');
        renderTeacherPortal(container);
      });
    });
  }

  function renderParentPortal(container) {
    const students = buildStudentSnapshotList();
    const board = getPrestigeLeaderboard();
    const modelEntry = board[0] && board[0].isModelStudent ? board[0] : null;
    const child = students.find(function (s) { return s.id === portalState.selectedChildId; }) || students[0];
    portalState.selectedChildId = child.id;
    const m = calcStudentMetrics(child);
    const childRankPos = board.findIndex(function (e) { return e.student.id === child.id; }) + 1;
    const isChildModel = modelEntry && modelEntry.student.id === child.id;

    const selectorHtml = students.map(function (s) {
      return '<option value="' + esc(s.id) + '"' + (s.id === child.id ? ' selected' : '') + '>' + esc(s.name) + ' (' + esc(s.grade) + ')' + (s.isLive ? ' — Canlı Öğrenci' : '') + '</option>';
    }).join('');

    const examsHtml = [8, 17, 26, 35].map(function (wk) {
      const ex = global.ENG_EXAMS && global.ENG_EXAMS[wk];
      const rec = child.examsDone && child.examsDone[wk];
      return (
        '<div class="teacher-task-card' + (rec ? ' is-done' : '') + '">' +
          '<strong>' + esc(ex ? ex.title : (wk + '. Hafta Yazılı')) + '</strong>' +
          '<div style="font-size:0.86rem;margin-top:4px;font-weight:700;color:' + (rec ? 'var(--eng-success)' : 'var(--ink-muted)') + ';">' +
            (rec ? ('✅ Puan: ' + rec.score + '/100 (' + esc(rec.date) + ')') : '⏳ Henüz çözülmedi') +
          '</div>' +
        '</div>'
      );
    }).join('');

    const logsHtml = (child.activityLog || []).slice(0, 8).map(function (l) {
      return (
        '<div class="portal-log-item">' +
          '<span class="unit-badge">' + esc(l.time) + '</span>' +
          '<strong>' + esc(l.action) + '</strong>' +
          '<span>' + esc(l.detail) + '</span>' +
          (l.score ? '<span class="unit-badge unit-badge--gold">' + esc(l.score) + '</span>' : '') +
        '</div>'
      );
    }).join('') || '<p style="color:var(--ink-muted);">Henüz kaydedilmiş çalışma etkinliği yok.</p>';

    const notesHtml = (child.notes || []).slice(0, 4).map(function (n) {
      return (
        '<div class="note-card">' +
          '<div class="note-card__top"><span class="note-card__title">📓 ' + esc(n.title) + '</span><span class="unit-badge">' + esc(n.unit) + '</span></div>' +
          '<p class="note-card__body">' + esc(n.content) + '</p>' +
        '</div>'
      );
    }).join('') || '<p style="color:var(--ink-muted);">Henüz not defteri kaydı yok.</p>';

    const wordsHtml = (child.wordBox || []).map(function (w) {
      return '<div class="week-word-pill"><strong>' + esc(w.word) + '</strong><span>— ' + esc(w.tr) + '</span><span>' + (w.mastered ? '✅' : '📌') + '</span></div>';
    }).join('') || '<p style="color:var(--ink-muted);">Kelime Kutusunda henüz kelime yok.</p>';

    container.innerHTML =
      '<section class="eng-card">' +
        '<div class="roadmap-head">' +
          '<div>' +
            '<h3>👨‍👩‍👧 Veli Öğrenci Takip Paneli</h3>' +
            '<p class="eng-card__lead" style="margin-bottom:0;">Çocuğunuzun yıllık ve dönemlik İngilizce ilerlemesini, günlük çalışma serisini, yazılı provalarını ve notlarını buradan takip edebilirsiniz.</p>' +
          '</div>' +
          '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
            '<select id="parent-child-select" class="parent-select" aria-label="Öğrenci seç">' + selectorHtml + '</select>' +
            '<button type="button" class="bookmark-pill" id="parent-back-student-btn">🎓 Öğrenci Görünümüne Dön</button>' +
          '</div>' +
        '</div>' +

        (modelEntry
          ? '<div class="review-box ' + (isChildModel ? 'review-box--success' : '') + '" style="margin-top:0;margin-bottom:14px;">👑 <strong>Sınıfın Örnek Öğrencisi:</strong> ' + esc(modelEntry.student.name) + ' (⭐ ' + modelEntry.prestige + ' Prestij + 🏅 Seviye ' + modelEntry.rankLevel + '/8 • Skor: ' + modelEntry.modelScore + ')' + (isChildModel ? ' — <strong>Tebrikler, çocuğunuz şu an Örnek Öğrenci!</strong>' : (' • Çocuğunuzun Sırası: <strong>#' + childRankPos + '</strong>')) + '</div>'
          : '') +

        '<div class="parent-kpi-grid">' +
          '<div class="parent-kpi-card"><span>⭐ Prestij Puanı</span><strong>' + m.prestigeTotal + ' Puan</strong><small>Sınıf sırası: #' + childRankPos + (isChildModel ? ' • 👑 Örnek Öğrenci' : '') + '</small></div>' +
          '<div class="parent-kpi-card"><span>🎯 Soru Doğruluk Oranı</span><strong>' + (m.qAccPct !== null ? ('%' + m.qAccPct) : '—') + '</strong><small>' + m.qCorrect + ' / ' + m.qTotal + ' soru doğru</small></div>' +
          '<div class="parent-kpi-card"><span>🧩 Etkinlik Doğruluk Oranı</span><strong>' + (m.actAccPct !== null ? ('%' + m.actAccPct) : '—') + '</strong><small>' + m.actCorrect + ' / ' + m.actTotal + ' madde doğru</small></div>' +
          '<div class="parent-kpi-card"><span>📅 Yıllık &amp; Dönemlik</span><strong>%' + m.annualPct + '</strong><small>1.D: %' + m.term1Pct + ' • 2.D: %' + m.term2Pct + ' (' + child.weeksDone.length + '/36 hafta)</small></div>' +
          '<div class="parent-kpi-card"><span>🔥 Seri &amp; Ünvan</span><strong>' + m.rank.icon + ' ' + esc(m.rank.title) + '</strong><small>🔥 ' + ((child.streak && child.streak.currentStreak) || 1) + ' gün seri • ' + (child.tasksDone ? child.tasksDone.length : 0) + ' görev</small></div>' +
        '</div>' +
      '</section>' +

      '<section class="eng-card">' +
        '<h3>📝 Yazılı Provası Durumu</h3>' +
        '<div class="teacher-task-grid">' + examsHtml + '</div>' +
      '</section>' +

      '<section class="eng-card">' +
        '<h3>🕒 Son Çalışma Hareketleri (Neyi Ne Zaman Yaptı?)</h3>' +
        '<div class="portal-log-list">' + logsHtml + '</div>' +
      '</section>' +

      '<section class="eng-card">' +
        '<h3>📓 Çocuğumun Not Defteri &amp; 📦 Kelime Kutusu</h3>' +
        '<div style="margin-bottom:14px;">' + notesHtml + '</div>' +
        '<div class="week-word-chips">' + wordsHtml + '</div>' +
      '</section>';

    const selEl = document.getElementById('parent-child-select');
    if (selEl) {
      selEl.addEventListener('change', function () {
        portalState.selectedChildId = selEl.value;
        renderParentPortal(container);
      });
    }
    const backBtn = document.getElementById('parent-back-student-btn');
    if (backBtn && ctx) {
      backBtn.addEventListener('click', function () {
        ctx.setRole('student');
      });
    }
  }

  /* ========================================================================
     DIŞA AÇILAN API (window.EngPortals)
     ======================================================================== */

  global.EngPortals = {
    state: portalState,
    init: function (appContext) {
      ctx = appContext;
      loadAllPortalData();
      initWordBoxDrawer();
      initPrestigeModal();
      renderWordBoxUI();
    },
    logActivity: logActivity,
    awardDirectPrestige: awardDirectPrestige,
    awardBonusPrestige: awardBonusPrestige,
    awardMistakeFixPrestige: awardMistakeFixPrestige,
    recordQuestionAccuracy: recordQuestionAccuracy,
    recordActivityAccuracy: recordActivityAccuracy,
    getPrestigeLeaderboard: getPrestigeLeaderboard,
    renderPrestigeModal: renderPrestigeModal,
    isInWordBox: isInWordBox,
    addToWordBox: addToWordBox,
    removeFromWordBox: removeFromWordBox,
    renderWordBoxUI: renderWordBoxUI,
    isUnitFullyCompleted: isUnitFullyCompleted,
    getUnitMissingReasons: getUnitMissingReasons,
    isThemeUnlocked: isThemeUnlocked,
    isWeekUnlockedByVocab: isWeekUnlockedByVocab,
    renderVocabTab: renderVocabTab,
    getExamBlockHtml: getExamBlockHtml,
    bindExamEvents: bindExamEvents,
    stopExamTimer: stopExamTimer,
    isTaskDone: isTaskDone,
    toggleTaskDone: toggleTaskDone,
    countTasksDone: countTasksDone,
    countVocabGatesDone: function () {
      return Object.keys(portalState.vocabGates).filter(function (k) { return portalState.vocabGates[k]; }).length;
    },
    countExamsDone: function () {
      return Object.keys(portalState.examsDone).length;
    },
    renderTeacherPortal: renderTeacherPortal,
    renderParentPortal: renderParentPortal
  };
})(window);
