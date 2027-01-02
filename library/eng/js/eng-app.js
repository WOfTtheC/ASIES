/**
 * ASIES İngilizce — Ana Etkileşimli Uygulama Motoru
 * Özellikler:
 *  - 8 Tema (MEB 2026-2027 + ÇKÇKL + Downtown)
 *  - İlerleme barı (localStorage kalıcı)
 *  - Global arama çubuğu (konular, özetler, kelimeler ve ASIES siteleri)
 *  - Aydınlık / Karanlık mod (engnotes.html ile senkron)
 *  - Yan kenar animasyonlu figürler ve dönen İngilizce kelimeler
 *  - Tıklanabilir kelimeli paragraf + İnteraktif paragraf oluşturucu
 *  - Konu bazlı 4×10 soruluk kontrol + çözümler (320 soru)
 *  - Sıralı kilitli 4 etkinlik (Boşluk Doldurma, Kelime Sürükleme, Seçenekli, Açık Uçlu — 280 madde)
 *  - 20 soruluk 15 dakikalık 4 can / ara vermeli / bomba patlamalı konu sonu testi (160 soru)
 *  - Ana menü (AsiesDB) ile canlı senkronize Not Defteri çekmecesi
 */
(function () {
  'use strict';

  const PROGRESS_KEY = 'asies_v1_eng_progress';
  const WEEKS_KEY = 'asies_v1_eng_weeks';
  const MISTAKES_KEY = 'asies_v1_eng_mistakes';
  const STREAK_KEY = 'asies_v1_eng_streak';
  const FREE_EXPLORE_KEY = 'asies_v1_eng_free_explore';
  const PAUSED_QUIZ_KEY = 'asies_v1_eng_paused_quizzes';
  const TOPIC_QC_KEY = 'asies_v1_eng_topic_qc';
  const THEME_MODE_KEY = 'asies_v1_eng_theme';
  const MILESTONES = ['quickCheck', 'act1', 'act2', 'act3', 'act4', 'timedTest'];

  const ENG_RANKS = [
    { id: 'r1', minPoints: 0, icon: '🌱', title: 'Kelime Kâşifi', en: 'Word Seeker', desc: 'İngilizce yolculuğunun ilk adımı' },
    { id: 'r2', minPoints: 25, icon: '📖', title: 'Sayfa Gezgini', en: 'Page Explorer', desc: 'İlk haftalarını ve günlük serini başlattın' },
    { id: 'r3', minPoints: 65, icon: '✍️', title: 'Cümle Ustası', en: 'Sentence Builder', desc: 'Düzenli çalışmayla cümle kurmada ustalaşıyorsun' },
    { id: 'r4', minPoints: 120, icon: '🧭', title: 'Gramer Kılavuzu', en: 'Grammar Navigator', desc: 'Zamanları ve kuralları güvenle yönetiyorsun' },
    { id: 'r5', minPoints: 190, icon: '🦉', title: 'Hikâye Bilgini', en: 'Story Scholar', desc: '1. Dönem düzeyinde güçlü bir birikim oluşturdun' },
    { id: 'r6', minPoints: 270, icon: '🌍', title: 'Kültür Elçisi', en: 'Culture Ambassador', desc: 'Dünya kültürleri ve geçmiş zaman sende tam!' },
    { id: 'r7', minPoints: 350, icon: '🌟', title: 'Akıcılık Kaptanı', en: 'Fluency Captain', desc: 'Neredeyse tüm yılın müfredatını fethettin' },
    { id: 'r8', minPoints: 430, icon: '👑', title: 'İngilizce Baş Bilgesi', en: 'ASIES English Master', desc: '36 hafta + yüksek seri ile zirve ünvanı!' }
  ];

  const ASIES_SITES = [
    { name: 'ASIES Ana Kitap (Ana Menü)', sub: 'Tüm dersler ve Notlarım paneli', url: '../../web_sitesi/index.html', tag: 'Ana Site' },
    { name: 'İngilizce Not Defterim (Tam Sayfa)', sub: 'Ana menüyle bağlantılı İngilizce notları', url: 'engnotes.html', tag: 'Not Defteri' },
    { name: 'Öğrenci Kitap Kartı (Profil)', sub: 'Ad, sınıf ve okul bilgilerini düzenle', url: '../../web_sitesi/register.html', tag: 'Profil' },
    { name: 'Türkçe Dersi (I. Bölüm)', sub: 'ASIES Türkçe çalışma alanı', url: '../tr/index.html', tag: 'Ders' },
    { name: 'Matematik Dersi (II. Bölüm)', sub: 'ASIES Matematik çalışma alanı', url: '../math/index.html', tag: 'Ders' },
    { name: 'Fen Bilimleri Dersi (III. Bölüm)', sub: 'ASIES Fen Bilimleri çalışma alanı', url: '../fen/index.html', tag: 'Ders' },
    { name: 'Sosyal Bilgiler Dersi (IV. Bölüm)', sub: 'ASIES Sosyal Bilgiler çalışma alanı', url: '../sosyal/index.html', tag: 'Ders' }
  ];

  const FIGURE_SVGS = {
    book: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    quill: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>',
    bell: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    star: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    compass: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    bulb: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',
    owl: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4l2 2h8l2-2v7a6 6 0 0 1-12 0V4z"/><circle cx="9.5" cy="10" r="1.5"/><circle cx="14.5" cy="10" r="1.5"/><path d="M12 12l-1 1.5h2L12 12z"/><path d="M8 19l1 3"/><path d="M16 19l-1 3"/></svg>',
    heart: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    house: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    tea: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="2" x2="6" y2="5"/><line x1="10" y1="2" x2="10" y2="5"/><line x1="14" y1="2" x2="14" y2="5"/></svg>',
    globe: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    leaf: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    planet: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="6"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-22 12 12)"/></svg>',
    rocket: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>'
  };

  const state = {
    role: 'student',       // 'student' | 'teacher' | 'parent'
    freeExplore: false,    // Serbest Gezinme Modu (aktifse tüm kilitler açılır)
    themes: [],
    weeks: [],
    seals: [],
    activeThemeIdx: 0,
    activeTab: 'lesson',
    activeSummaryIdx: 0,
    activeQcTopicIdx: 0,
    activeActivityStep: 1, // 1..4
    activeWeek: 1,         // 1..36
    weekFilter: 'all',     // 'all' | 'term1' | 'term2' | 'theme' | 'special'
    weekQuizState: {},     // { [weekNum]: { answers: {}, submitted: false } }
    weeksDone: {},         // { [weekNum]: true }
    mistakes: [],          // [{ id, source, q, options, answer, explanation, lastWrong, addedAt }]
    mistakeTries: {},      // { [mistakeId]: chosenIdx }
    streak: { currentStreak: 1, bestStreak: 1, totalDays: 1, lastActiveDate: '' },
    lastRankId: null,
    storyChoices: {},      // { [themeId]: [optIdx, optIdx, optIdx] }
    quickAnswers: {},      // { [topicKey]: { answers: {}, submitted: false } }
    topicQcDone: {},       // { [topicId]: { score, total } }
    activityState: {},     // transient per-session input state
    progress: {},          // { [themeId]: { quickCheck: bool, act1..4: bool, timedTest: bool } }
    sideWordOffset: 0,
    sideFigOffset: 0,
    sideTimer: null,
    motionPaused: false,
    soundEnabled: true,
    quiz: null             // active timed quiz state
  };

  /* ========================================================================
     YARDIMCILAR: Depolama, Ses, HTML Güvenliği, Toast
     ======================================================================== */

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      state.progress = raw ? JSON.parse(raw) : {};
    } catch (e) {
      state.progress = {};
    }
    try {
      const rawW = localStorage.getItem(WEEKS_KEY);
      state.weeksDone = rawW ? JSON.parse(rawW) : {};
    } catch (e) {
      state.weeksDone = {};
    }
    try {
      const rawM = localStorage.getItem(MISTAKES_KEY);
      const parsedM = rawM ? JSON.parse(rawM) : [];
      state.mistakes = Array.isArray(parsedM) ? parsedM : [];
    } catch (e) {
      state.mistakes = [];
    }
    try {
      state.freeExplore = localStorage.getItem(FREE_EXPLORE_KEY) === 'true';
    } catch (e) {
      state.freeExplore = false;
    }
    try {
      const rawTqc = localStorage.getItem(TOPIC_QC_KEY);
      state.topicQcDone = rawTqc ? JSON.parse(rawTqc) : {};
    } catch (e) {
      state.topicQcDone = {};
    }
    loadAndUpdateStreak();
  }

  function applyFreeExploreUI() {
    const btn = document.getElementById('free-explore-btn');
    const icon = document.getElementById('free-explore-icon');
    const label = document.getElementById('free-explore-label');
    if (btn) {
      btn.classList.toggle('is-active', Boolean(state.freeExplore));
      btn.setAttribute('aria-pressed', String(Boolean(state.freeExplore)));
    }
    if (icon) icon.textContent = state.freeExplore ? '🔓' : '🔒';
    if (label) label.textContent = state.freeExplore ? 'Serbest Gezinme: Açık' : 'Serbest Gezinme: Kapalı';
  }

  function toggleFreeExplore(forceVal) {
    state.freeExplore = typeof forceVal === 'boolean' ? forceVal : !state.freeExplore;
    try {
      localStorage.setItem(FREE_EXPLORE_KEY, String(state.freeExplore));
    } catch (e) {
      // yoksay
    }
    applyFreeExploreUI();
    showToast(state.freeExplore
      ? '🔓 Serbest Gezinme Modu AÇIK! Tüm üniteler, haftalar ve etkinlikler serbestçe gezilebilir.'
      : '🔒 Serbest Gezinme Modu KAPALI! Normal sıralı kilit sistemi devrede.');
    renderAll();
  }

  function saveMistakes() {
    try {
      localStorage.setItem(MISTAKES_KEY, JSON.stringify(state.mistakes));
    } catch (e) {
      // yoksay
    }
  }

  function getLocalDateKey(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function loadAndUpdateStreak() {
    let saved = null;
    try {
      const raw = localStorage.getItem(STREAK_KEY);
      saved = raw ? JSON.parse(raw) : null;
    } catch (e) {
      saved = null;
    }

    const today = getLocalDateKey();
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterday = getLocalDateKey(yesterdayDate);

    if (!saved || !saved.lastActiveDate) {
      state.streak = { currentStreak: 1, bestStreak: 1, totalDays: 1, lastActiveDate: today };
    } else if (saved.lastActiveDate === today) {
      state.streak = {
        currentStreak: Math.max(1, Number(saved.currentStreak) || 1),
        bestStreak: Math.max(1, Number(saved.bestStreak) || 1),
        totalDays: Math.max(1, Number(saved.totalDays) || 1),
        lastActiveDate: today
      };
    } else if (saved.lastActiveDate === yesterday) {
      const next = (Number(saved.currentStreak) || 1) + 1;
      state.streak = {
        currentStreak: next,
        bestStreak: Math.max(next, Number(saved.bestStreak) || 1),
        totalDays: (Number(saved.totalDays) || 1) + 1,
        lastActiveDate: today
      };
    } else {
      state.streak = {
        currentStreak: 1,
        bestStreak: Math.max(1, Number(saved.bestStreak) || 1),
        totalDays: (Number(saved.totalDays) || 1) + 1,
        lastActiveDate: today
      };
    }

    try {
      localStorage.setItem(STREAK_KEY, JSON.stringify(state.streak));
    } catch (e) {
      // yoksay
    }
  }

  function countTopicQcDone() {
    return Object.keys(state.topicQcDone || {}).filter(function (k) {
      const rec = state.topicQcDone[k];
      return rec && rec.score >= 7;
    }).length;
  }

  function saveTopicQcDone() {
    try {
      localStorage.setItem(TOPIC_QC_KEY, JSON.stringify(state.topicQcDone));
    } catch (e) {
      // yoksay
    }
  }

  function computeRankStatus() {
    const weeksCompleted = countWeeksDone();
    let totalMilestones = 0;
    state.themes.forEach(function (t) {
      totalMilestones += countThemeDone(t.id);
    });
    const vocabGatesDone = window.EngPortals ? window.EngPortals.countVocabGatesDone() : 0;
    const examsDone = window.EngPortals ? window.EngPortals.countExamsDone() : 0;
    const tasksDone = window.EngPortals ? window.EngPortals.countTasksDone() : 0;
    const popBonusRank = window.EngPopQuiz ? window.EngPopQuiz.getBonusRankPoints() : 0;
    const topicQcRank = countTopicQcDone() * 3;
    const curStreak = state.streak ? (state.streak.currentStreak || 1) : 1;
    const bestStreak = state.streak ? (state.streak.bestStreak || 1) : 1;

    // Haftalar (+10p) + Kelime Etkinlikleri (+15p) + Yazılı Provaları (+15p) + Tema Adımları (+2p) + Görevler (+1p) + Konu Testleri (+3p) + Sürpriz Pop Quiz Bonus + Günlük Seri (+5p/+2p)
    const points = weeksCompleted * 10
      + vocabGatesDone * 15
      + examsDone * 15
      + totalMilestones * 2
      + tasksDone
      + topicQcRank
      + popBonusRank
      + curStreak * 5
      + bestStreak * 2;

    let currentIdx = 0;
    for (let i = 0; i < ENG_RANKS.length; i++) {
      if (points >= ENG_RANKS[i].minPoints) {
        currentIdx = i;
      }
    }

    const current = ENG_RANKS[currentIdx];
    const next = ENG_RANKS[currentIdx + 1] || null;
    let pctToNext = 100;
    if (next) {
      const span = Math.max(1, next.minPoints - current.minPoints);
      pctToNext = Math.min(100, Math.max(0, Math.round(((points - current.minPoints) / span) * 100)));
    }

    return {
      points: points,
      weeksCompleted: weeksCompleted,
      vocabGatesDone: vocabGatesDone,
      examsDone: examsDone,
      tasksDone: tasksDone,
      popBonusRank: popBonusRank,
      topicQcRank: topicQcRank,
      totalMilestones: totalMilestones,
      curStreak: curStreak,
      bestStreak: bestStreak,
      currentIdx: currentIdx,
      current: current,
      next: next,
      pctToNext: pctToNext
    };
  }

  function renderGamifyUI(checkLevelUp) {
    const status = computeRankStatus();

    const streakDaysEl = document.getElementById('eng-streak-days');
    const streakBestEl = document.getElementById('eng-streak-best');
    if (streakDaysEl) streakDaysEl.textContent = status.curStreak + ' Günlük Seri';
    if (streakBestEl) {
      streakBestEl.textContent = 'En iyi seri: ' + status.bestStreak + ' gün • Toplam ' + (state.streak.totalDays || 1) + ' aktif gün';
    }

    const rankIconEl = document.getElementById('eng-rank-icon');
    const rankTitleEl = document.getElementById('eng-rank-title');
    const rankSubEl = document.getElementById('eng-rank-sub');
    const rankFillEl = document.getElementById('eng-rank-fill');
    const rankNextEl = document.getElementById('eng-rank-next');

    if (rankIconEl) rankIconEl.textContent = status.current.icon;
    if (rankTitleEl) rankTitleEl.textContent = status.current.title + ' (' + status.current.en + ')';
    if (rankSubEl) {
      rankSubEl.textContent = status.weeksCompleted + '/36 hafta • ' + status.curStreak + ' gün seri • ' + status.points + ' Ünvan Puanı';
    }
    if (rankFillEl) rankFillEl.style.width = status.pctToNext + '%';
    if (rankNextEl) {
      if (status.next) {
        const remain = Math.max(0, status.next.minPoints - status.points);
        rankNextEl.textContent = 'Sonraki ünvan: ' + status.next.icon + ' ' + status.next.title + ' (' + remain + ' puan kaldı)';
      } else {
        rankNextEl.textContent = '👑 En yüksek İngilizce ünvanına ulaştın! Harikasın!';
      }
    }

    if (checkLevelUp && state.lastRankId && state.lastRankId !== status.current.id) {
      const prevIdx = ENG_RANKS.findIndex(function (r) { return r.id === state.lastRankId; });
      if (status.currentIdx > prevIdx) {
        playSfx('ok');
        showToast('🎉 Yeni Ünvan Kazandın: ' + status.current.icon + ' ' + status.current.title + '!');
      }
    }
    state.lastRankId = status.current.id;

    // Prestij & Örnek Öğrenci kartını güncelle
    if (window.EngPortals) {
      const pTotal = window.EngPortals.state.prestige.total || 0;
      const board = window.EngPortals.getPrestigeLeaderboard();
      const myPos = board.findIndex(function (e) { return e.student.id === 'active_student'; }) + 1;
      const model = board[0] && board[0].isModelStudent ? board[0] : null;
      const pEl = document.getElementById('eng-prestige-total');
      const mEl = document.getElementById('eng-model-student-sub');
      if (pEl) pEl.textContent = pTotal + ' Prestij Puanı (Sıra #' + (myPos || 1) + ')';
      if (mEl) {
        mEl.textContent = model
          ? ('👑 Örnek Öğrenci: ' + model.student.name + ' (⭐ ' + model.prestige + ' • Sv.' + model.rankLevel + '/8)')
          : '👑 İlk Örnek Öğrenci sen olabilirsin!';
      }
    }
  }

  function recordMistake(entry) {
    if (!entry || !entry.q || !Array.isArray(entry.options)) return;
    const id = entry.id || ('m_' + entry.q.slice(0, 40).replace(/\W+/g, '_'));
    const existingIdx = state.mistakes.findIndex(function (m) { return m.id === id; });
    const item = {
      id: id,
      source: entry.source || 'İngilizce Alıştırması',
      q: entry.q,
      options: entry.options.slice(),
      answer: entry.answer,
      explanation: entry.explanation || entry.explain || '',
      lastWrong: entry.chosen,
      addedAt: new Date().toISOString()
    };
    if (existingIdx >= 0) {
      state.mistakes[existingIdx] = item;
    } else {
      state.mistakes.unshift(item);
    }
    delete state.mistakeTries[id];
    saveMistakes();
    renderMistakesUI();
  }

  function removeMistake(id) {
    state.mistakes = state.mistakes.filter(function (m) { return m.id !== id; });
    delete state.mistakeTries[id];
    saveMistakes();
    renderMistakesUI();
  }

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(state.progress));
    } catch (e) {
      // yoksay
    }
  }

  function saveWeeksDone() {
    try {
      localStorage.setItem(WEEKS_KEY, JSON.stringify(state.weeksDone));
    } catch (e) {
      // yoksay
    }
  }

  function countWeeksDone() {
    return state.weeks.filter(function (w) { return Boolean(state.weeksDone[w.week]); }).length;
  }

  function getThemeProgress(themeId) {
    if (!state.progress[themeId]) {
      state.progress[themeId] = {};
    }
    return state.progress[themeId];
  }

  function markMilestone(themeId, key) {
    const tp = getThemeProgress(themeId);
    const wasNew = !tp[key];
    tp[key] = true;
    saveProgress();
    if (wasNew && window.EngPortals) {
      const labels = {
        quickCheck: 'Konu Öğrenme Kontrolü (10 Soru)',
        act1: 'Etkinlik 1 (Boşluk Doldurma)',
        act2: 'Etkinlik 2 (Kelime Sürükleme)',
        act3: 'Etkinlik 3 (Seçenekli)',
        act4: 'Etkinlik 4 (Açık Uçlu)',
        timedTest: 'Konu Sonu Testi (20 Soru / 15 dk)'
      };
      window.EngPortals.logActivity('Ünite İlerlemesi', themeId.toUpperCase().replace('-', ' ') + ' • ' + (labels[key] || key) + ' tamamlandı', '✅');
    }
    renderProgressUI();
    renderThemeStrip();
    renderGamifyUI(true);
    if (wasNew) {
      if (countThemeDone(themeId) >= MILESTONES.length) {
        showToast('🎉 Ünite tamamlandı! Kelime Listesi & Etkinlik sekmesinden kelimelerini pekiştir!');
      } else {
        showToast('İlerleme kaydedildi! 🎉');
      }
    }
  }

  function countThemeDone(themeId) {
    const tp = getThemeProgress(themeId);
    return MILESTONES.filter(function (k) { return Boolean(tp[k]); }).length;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('eng-toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 2800);
  }

  function speakEnglish(text) {
    if (!('speechSynthesis' in window)) {
      showToast('Tarayıcın sesli okumayı desteklemiyor.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-GB';
      utter.rate = 0.94;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      // sessiz geç
    }
  }

  // Basit Web Audio sentezleyici (Bomba patlaması + uyarı + başarı sesi)
  function playSfx(type) {
    if (!state.soundEnabled) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      if (type === 'ok') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523, now);
        osc.frequency.exponentialRampToValueAtTime(784, now + 0.14);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === 'wrong') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(140, now + 0.22);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.26);
      } else if (type === 'boom') {
        // Beyaz gürültü + derin bas patlaması
        const bufferSize = ctx.sampleRate * 0.7;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.18));
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(700, now);
        filter.frequency.exponentialRampToValueAtTime(80, now + 0.65);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.32, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
        noise.connect(filter).connect(gain).connect(ctx.destination);
        noise.start(now);
      }
    } catch (e) {
      // ses kapalıysa yoksay
    }
  }

  /* ========================================================================
     KARANLIK / AYDINLIK MOD
     ======================================================================== */

  function applyThemeMode(mode) {
    const isDark = mode === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    try {
      localStorage.setItem(THEME_MODE_KEY, isDark ? 'dark' : 'light');
    } catch (e) {
      // yoksay
    }
    const btn = document.getElementById('theme-toggle-btn');
    const icon = document.getElementById('theme-toggle-icon');
    const label = document.getElementById('theme-toggle-label');
    if (btn) btn.setAttribute('aria-pressed', String(isDark));
    if (icon) icon.textContent = isDark ? '☀️' : '🌙';
    if (label) label.textContent = isDark ? 'Aydınlık' : 'Karanlık';
  }

  function initThemeMode() {
    let saved = 'light';
    try {
      saved = localStorage.getItem(THEME_MODE_KEY) || 'light';
    } catch (e) {
      saved = 'light';
    }
    applyThemeMode(saved);
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        const cur = document.documentElement.getAttribute('data-theme');
        applyThemeMode(cur === 'dark' ? 'light' : 'dark');
      });
    }
  }

  /* ========================================================================
     YAN KENAR ANİMASYONLU FİGÜRLER & DÖNEN İNGİLİZCE KELİMELER
     (Aşağıdan yukarı giriş + değişirken yukarı çıkış & alttan yeni farklı kelimeler)
     ======================================================================== */

  function getActiveTheme() {
    return state.themes[state.activeThemeIdx] || state.themes[0];
  }

  function getDiverseSideWordPool() {
    const extraWords = (window.ENG_EXTRA_SIDE_WORDS || []).map(function (w) {
      return Object.assign({ source: 'Genel İngilizce (Kenar)' }, w);
    });
    const unitWords = [];
    const seenUnit = {};
    const active = getActiveTheme();

    function addFromTheme(t) {
      if (!t || !t.keywords) return;
      t.keywords.forEach(function (w) {
        const key = String(w.word || '').toLowerCase();
        if (key && !seenUnit[key]) {
          seenUnit[key] = true;
          unitWords.push(Object.assign({ source: t.code + ' Kelimesi' }, w));
        }
      });
    }

    addFromTheme(active);
    state.themes.forEach(function (t) {
      if (!active || t.id !== active.id) addFromTheme(t);
    });

    // Çoğunlukla farklı/ekstra kelimeler (her 4 kelimenin 3'ü ekstra, 1'i ünite kelimesi)
    const pool = [];
    const seenAll = {};
    let ei = 0;
    let ui = 0;
    while (ei < extraWords.length || ui < unitWords.length) {
      for (let k = 0; k < 3 && ei < extraWords.length; k++) {
        const ew = extraWords[ei++];
        const ek = ew.word.toLowerCase();
        if (!seenAll[ek]) { seenAll[ek] = true; pool.push(ew); }
      }
      if (ui < unitWords.length) {
        const uw = unitWords[ui++];
        const uk = uw.word.toLowerCase();
        if (!seenAll[uk]) { seenAll[uk] = true; pool.push(uw); }
      }
    }
    return pool;
  }

  function renderSideRails() {
    const theme = getActiveTheme();
    if (!theme) return;
    const leftRail = document.getElementById('side-rail-left');
    const rightRail = document.getElementById('side-rail-right');
    const words = getDiverseSideWordPool();
    if (!words.length) return;

    const allFigKeys = Object.keys(FIGURE_SVGS);
    const baseFigs = (theme.sideFigures || ['book', 'quill', 'globe', 'star']).concat(
      allFigKeys.filter(function (k) { return !(theme.sideFigures || []).includes(k); })
    );

    function pickDistinctWords(startIdx, count) {
      const out = [];
      for (let i = 0; i < count; i++) {
        out.push(words[(startIdx + i) % words.length]);
      }
      return out;
    }

    // Sol ve sağ kenar için birbirinden tamamen farklı 8 kelime seç (4 sol + 4 sağ)
    const batch = pickDistinctWords(state.sideWordOffset, Math.min(8, words.length));
    const leftWords = batch.slice(0, 4);
    const rightWords = batch.slice(4, 8);

    const fig0 = baseFigs[state.sideFigOffset % baseFigs.length];
    const fig1 = baseFigs[(state.sideFigOffset + 1) % baseFigs.length];
    const fig2 = baseFigs[(state.sideFigOffset + 2) % baseFigs.length];
    const fig3 = baseFigs[(state.sideFigOffset + 3) % baseFigs.length];

    function buildRailHtml(figTop, railWords, figBottom, footerBtnHtml) {
      const chipsHtml = railWords.map(function (w) {
        return (
          '<button type="button" class="side-word-chip" data-side-word="' + escapeHtml(w.word) + '" title="Anlamı ve örneği gör">' +
            '<span class="side-word-chip__en">' + escapeHtml(w.word) + '</span>' +
            '<span class="side-word-chip__tr">' + escapeHtml(w.tr) + '</span>' +
          '</button>'
        );
      }).join('');

      return (
        '<div class="side-figure-card" aria-hidden="true">' + (FIGURE_SVGS[figTop] || FIGURE_SVGS.book) + '</div>' +
        '<div class="side-word-carousel">' + chipsHtml + '</div>' +
        '<div class="side-figure-card" aria-hidden="true">' + (FIGURE_SVGS[figBottom] || FIGURE_SVGS.star) + '</div>' +
        footerBtnHtml
      );
    }

    const leftFooterBtn = '<button type="button" class="side-rail-toggle" id="toggle-side-motion">' + (state.motionPaused ? '▶ Oynat' : '⏸ Duraklat') + '</button>';
    const rightFooterBtn = '<button type="button" class="side-rail-toggle" id="refresh-side-words" title="Yeni kelimeler getir">↻ Yeni Kelime</button>';

    if (leftRail) leftRail.innerHTML = buildRailHtml(fig0, leftWords, fig1, leftFooterBtn);
    if (rightRail) rightRail.innerHTML = buildRailHtml(fig2, rightWords, fig3, rightFooterBtn);

    // Mobil kompakt şeridi güncelle
    const w0 = batch[0] || words[0];
    const miniEn = document.getElementById('mini-ticker-en');
    const miniTr = document.getElementById('mini-ticker-tr');
    if (w0 && miniEn && miniTr) {
      miniEn.textContent = w0.word;
      miniTr.textContent = w0.tr;
    }

    // Duraklatma ve sağ simetrik "Yeni Kelime" düğmesi
    const toggleBtn = document.getElementById('toggle-side-motion');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        state.motionPaused = !state.motionPaused;
        document.body.classList.toggle('eng-motion-paused', state.motionPaused);
        renderSideRails();
      });
    }
    const refreshSideBtn = document.getElementById('refresh-side-words');
    if (refreshSideBtn) {
      refreshSideBtn.addEventListener('click', function () {
        state.sideWordOffset += 8;
        state.sideFigOffset += 2;
        renderSideRails();
      });
    }

    // Kenardaki kelimelere tıklayınca sözlük & Kelime Kutusuna ekleme kartını aç
    document.querySelectorAll('.side-word-chip').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        const wordName = btn.getAttribute('data-side-word');
        const found = words.find(function (w) { return w.word === wordName; });
        if (found) {
          openWordPopover(btn, found.word, { tr: found.tr, pos: found.pos, ex: found.ex, source: found.source || 'Yan Kenar' });
        }
        e.stopPropagation();
      });
    });
  }

  function startSideWordRotation() {
    clearInterval(state.sideTimer);
    state.sideTimer = setInterval(function () {
      if (state.motionPaused) return;
      const chips = document.querySelectorAll('.side-word-chip');
      const figs = document.querySelectorAll('.side-figure-card');
      chips.forEach(function (c) { c.classList.add('is-leaving-up'); });
      figs.forEach(function (f) { f.classList.add('is-leaving-up'); });
      setTimeout(function () {
        state.sideWordOffset += 8; // 8 tamamen yeni ve farklı kelime alttan gelsin (4 sol + 4 sağ)
        state.sideFigOffset += 2;
        renderSideRails();
      }, 360);
    }, 4800);
  }

  /* ========================================================================
     ARAMA ÇUBUĞU (Konular, Özetler, Kelimeler ve ASIES Siteleri)
     ======================================================================== */

  function initSearch() {
    const input = document.getElementById('eng-search-input');
    const clearBtn = document.getElementById('eng-search-clear');
    const dropdown = document.getElementById('eng-search-dropdown');
    if (!input || !dropdown) return;

    function runSearch() {
      const q = input.value.trim().toLowerCase();
      clearBtn.hidden = q.length === 0;
      if (q.length === 0) {
        dropdown.hidden = true;
        return;
      }

      const themeHits = [];
      const wordHits = [];
      const weekHits = [];
      const siteHits = [];

      state.themes.forEach(function (t, idx) {
        const hay = (t.code + ' ' + t.title + ' ' + t.trTitle + ' ' + t.shortDesc + ' ' + t.subThemes.join(' ')).toLowerCase();
        if (hay.includes(q)) {
          themeHits.push({ title: t.code + ': ' + t.title, sub: t.trTitle, themeIdx: idx, tab: 'lesson', tag: 'Tema' });
        }
        t.lesson.sections.forEach(function (sec) {
          if ((sec.title + ' ' + sec.body).toLowerCase().includes(q)) {
            themeHits.push({ title: sec.title, sub: t.code + ' • Konu Anlatımı', themeIdx: idx, tab: 'lesson', tag: 'Konu' });
          }
        });
        t.summaries.forEach(function (sum, sIdx) {
          if ((sum.topic + ' ' + sum.points.join(' ')).toLowerCase().includes(q)) {
            themeHits.push({ title: sum.topic, sub: t.code + ' • Özet Bilgi', themeIdx: idx, tab: 'summary', summaryIdx: sIdx, tag: 'Özet' });
          }
        });
        t.keywords.forEach(function (kw) {
          if (kw.word.toLowerCase().includes(q) || kw.tr.toLowerCase().includes(q)) {
            wordHits.push({ title: kw.word + ' — ' + kw.tr, sub: t.code + ' • ' + kw.ex, themeIdx: idx, tab: 'summary', tag: 'Kelime' });
          }
        });
      });

      state.weeks.forEach(function (w) {
        const wHay = ('hafta ' + w.week + ' ' + w.week + '. hafta ' + w.title + ' ' + w.focus + ' ' + w.badge + ' ' + (w.term === 1 ? '1. dönem' : '2. dönem')).toLowerCase();
        if (wHay.includes(q)) {
          weekHits.push(w);
        }
      });

      ASIES_SITES.forEach(function (s) {
        if ((s.name + ' ' + s.sub + ' ' + s.tag).toLowerCase().includes(q)) {
          siteHits.push(s);
        }
      });

      let html = '';
      if (themeHits.length) {
        html += '<div class="eng-search-group-title">Temalar ve Konular</div>';
        themeHits.slice(0, 6).forEach(function (item) {
          html +=
            '<button type="button" class="eng-search-item" data-jump-theme="' + item.themeIdx + '" data-jump-tab="' + item.tab + '"' +
            (item.summaryIdx != null ? ' data-jump-sum="' + item.summaryIdx + '"' : '') + '>' +
              '<span><strong>' + escapeHtml(item.title) + '</strong><span class="eng-search-item__sub">' + escapeHtml(item.sub) + '</span></span>' +
              '<span class="eng-search-item__tag">' + escapeHtml(item.tag) + '</span>' +
            '</button>';
        });
      }
      if (wordHits.length) {
        html += '<div class="eng-search-group-title">Anahtar Kelimeler</div>';
        wordHits.slice(0, 5).forEach(function (item) {
          html +=
            '<button type="button" class="eng-search-item" data-jump-theme="' + item.themeIdx + '" data-jump-tab="summary">' +
              '<span><strong>' + escapeHtml(item.title) + '</strong><span class="eng-search-item__sub">' + escapeHtml(item.sub) + '</span></span>' +
              '<span class="eng-search-item__tag">Kelime</span>' +
            '</button>';
        });
      }
      if (weekHits.length) {
        html += '<div class="eng-search-group-title">36 Haftalık Çalışma Planı</div>';
        weekHits.slice(0, 5).forEach(function (w) {
          html +=
            '<button type="button" class="eng-search-item" data-jump-week="' + w.week + '">' +
              '<span><strong>' + w.week + '. Hafta: ' + escapeHtml(w.title) + '</strong><span class="eng-search-item__sub">' + w.term + '. Dönem • ' + escapeHtml(w.focus) + '</span></span>' +
              '<span class="eng-search-item__tag">' + escapeHtml(w.badge) + '</span>' +
            '</button>';
        });
      }
      if (siteHits.length) {
        html += '<div class="eng-search-group-title">ASIES Siteleri &amp; Dersler</div>';
        siteHits.forEach(function (s) {
          html +=
            '<a class="eng-search-item" href="' + escapeHtml(s.url) + '">' +
              '<span><strong>' + escapeHtml(s.name) + '</strong><span class="eng-search-item__sub">' + escapeHtml(s.sub) + '</span></span>' +
              '<span class="eng-search-item__tag">' + escapeHtml(s.tag) + ' &rarr;</span>' +
            '</a>';
        });
      }

      if (!html) {
        html = '<div style="padding:14px;text-align:center;color:var(--ink-muted);font-size:0.88rem;">"' + escapeHtml(input.value) + '" için sonuç bulunamadı.</div>';
      }

      dropdown.innerHTML = html;
      dropdown.hidden = false;

      dropdown.querySelectorAll('button[data-jump-theme]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const tIdx = Number(btn.getAttribute('data-jump-theme'));
          const targetTheme = state.themes[tIdx];
          if (targetTheme && window.EngPortals && !window.EngPortals.isThemeUnlocked(targetTheme.number)) {
            showToast('🔒 ' + targetTheme.code + ' kilitli! Önce önceki üniteyi tamamla veya Serbest Gezinme Modunu aç.');
            dropdown.hidden = true;
            return;
          }
          const tab = btn.getAttribute('data-jump-tab') || 'lesson';
          const sIdx = btn.getAttribute('data-jump-sum');
          stopActiveQuizTimer();
          state.activeThemeIdx = tIdx;
          state.activeTab = tab;
          state.activeSummaryIdx = sIdx != null ? Number(sIdx) : 0;
          state.activeActivityStep = getFirstUnlockedActivityStep(state.themes[tIdx].id);
          dropdown.hidden = true;
          input.value = '';
          clearBtn.hidden = true;
          renderAll();
        });
      });

      dropdown.querySelectorAll('button[data-jump-week]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const wNum = Number(btn.getAttribute('data-jump-week'));
          stopActiveQuizTimer();
          state.activeWeek = wNum;
          state.weekFilter = 'all';
          state.activeTab = 'roadmap';
          dropdown.hidden = true;
          input.value = '';
          clearBtn.hidden = true;
          renderAll();
        });
      });
    }

    input.addEventListener('input', runSearch);
    input.addEventListener('focus', function () {
      if (input.value.trim()) runSearch();
    });
    clearBtn.addEventListener('click', function () {
      input.value = '';
      clearBtn.hidden = true;
      dropdown.hidden = true;
      input.focus();
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.eng-search-wrap')) {
        dropdown.hidden = true;
      }
    });
  }

  /* ========================================================================
     DASHBOARD, İLERLEME BARI & TEMA ŞERİDİ
     ======================================================================== */

  function getRecommendedCurrentWeek() {
    if (!state.weeks.length) return 1;
    for (let i = 0; i < state.weeks.length; i++) {
      const w = state.weeks[i];
      if (!state.weeksDone[w.week]) {
        return w.week;
      }
    }
    return state.weeks[state.weeks.length - 1].week;
  }

  function renderProgressUI() {
    // 1. Dönem: Theme 1–4 (24 adım) + Hafta 1–18 (18) + 4 Kelime Etkinliği + 2 Yazılı (H8, H17) = 48
    // 2. Dönem: Theme 5–8 (24 adım) + Hafta 19–36 (18) + 4 Kelime Etkinliği + 2 Yazılı (H26, H35) = 48
    // Yıllık Toplam: 96 adım
    let t1Done = 0;
    let t2Done = 0;
    const t1Total = 48;
    const t2Total = 48;

    state.themes.forEach(function (t) {
      const d = countThemeDone(t.id);
      if (t.number <= 4) t1Done += d;
      else t2Done += d;
    });
    state.weeks.forEach(function (w) {
      if (state.weeksDone[w.week]) {
        if (w.term === 1) t1Done += 1;
        else t2Done += 1;
      }
    });
    if (window.EngPortals) {
      const vg = window.EngPortals.state.vocabGates || {};
      const ex = window.EngPortals.state.examsDone || {};
      ['theme-1', 'theme-2', 'theme-3', 'theme-4'].forEach(function (id) { if (vg[id]) t1Done += 1; });
      ['theme-5', 'theme-6', 'theme-7', 'theme-8'].forEach(function (id) { if (vg[id]) t2Done += 1; });
      if (ex[8]) t1Done += 1;
      if (ex[17]) t1Done += 1;
      if (ex[26]) t2Done += 1;
      if (ex[35]) t2Done += 1;
    }

    const totalDone = t1Done + t2Done;
    const totalAll = t1Total + t2Total;
    const pct = totalAll ? Math.round((totalDone / totalAll) * 100) : 0;
    const t1Pct = Math.round((t1Done / t1Total) * 100);
    const t2Pct = Math.round((t2Done / t2Total) * 100);

    const detailEl = document.getElementById('global-progress-detail');
    const pctEl = document.getElementById('global-progress-pct');
    const fillEl = document.getElementById('global-progress-fill');
    const barEl = document.getElementById('global-progress-bar');

    if (detailEl) detailEl.textContent = 'Yıllık İlerleme (' + totalDone + ' / ' + totalAll + ' adım)';
    if (pctEl) pctEl.textContent = '%' + pct;
    if (fillEl) fillEl.style.width = pct + '%';
    if (barEl) barEl.setAttribute('aria-valuenow', String(pct));

    const t1PctEl = document.getElementById('term1-progress-pct');
    const t1FillEl = document.getElementById('term1-progress-fill');
    const t2PctEl = document.getElementById('term2-progress-pct');
    const t2FillEl = document.getElementById('term2-progress-fill');
    if (t1PctEl) t1PctEl.textContent = '%' + t1Pct;
    if (t1FillEl) t1FillEl.style.width = t1Pct + '%';
    if (t2PctEl) t2PctEl.textContent = '%' + t2Pct;
    if (t2FillEl) t2FillEl.style.width = t2Pct + '%';

    // Haftaya Başla butonunu dinamik güncelle
    const startWeekBtn = document.getElementById('start-current-week-btn');
    if (startWeekBtn) {
      const curW = getRecommendedCurrentWeek();
      startWeekBtn.textContent = '🚀 Haftaya Başla (' + curW + '. Hafta)';
    }

    // Aktif ünite ilerlemesi
    const active = getActiveTheme();
    if (active) {
      const uDone = countThemeDone(active.id);
      const uPct = Math.round((uDone / MILESTONES.length) * 100);
      const uPctEl = document.getElementById('unit-progress-pct');
      const uStepsEl = document.getElementById('unit-progress-steps');
      if (uPctEl) uPctEl.textContent = '%' + uPct + ' Tamamlandı';
      if (uStepsEl) uStepsEl.textContent = uDone + ' / ' + MILESTONES.length + ' görev bitti';

      const tp = getThemeProgress(active.id);
      const tabLesson = document.querySelector('.eng-tab[data-tab="lesson"]');
      const tabAct = document.querySelector('.eng-tab[data-tab="activities"]');
      const tabTest = document.querySelector('.eng-tab[data-tab="test"]');
      const tabRoadmap = document.querySelector('.eng-tab[data-tab="roadmap"]');
      const tabVocab = document.querySelector('.eng-tab[data-tab="vocab"]');
      if (tabLesson) tabLesson.classList.toggle('is-done', Boolean(tp.quickCheck));
      if (tabAct) tabAct.classList.toggle('is-done', Boolean(tp.act1 && tp.act2 && tp.act3 && tp.act4));
      if (tabTest) tabTest.classList.toggle('is-done', Boolean(tp.timedTest));
      if (tabRoadmap) tabRoadmap.classList.toggle('is-done', state.weeks.length > 0 && countWeeksDone() === state.weeks.length);
      if (tabVocab && window.EngPortals) {
        tabVocab.classList.toggle('is-done', Boolean(window.EngPortals.state.vocabGates[active.id]));
      }
    }
  }

  function renderThemeStrip() {
    const strip = document.getElementById('eng-theme-strip');
    if (!strip) return;
    strip.innerHTML = state.themes.map(function (t, idx) {
      const done = countThemeDone(t.id);
      const pct = Math.round((done / MILESTONES.length) * 100);
      const unlocked = !window.EngPortals || window.EngPortals.isThemeUnlocked(t.number);
      const activeCls = idx === state.activeThemeIdx ? ' is-active' : '';
      const lockCls = !unlocked ? ' is-locked-theme' : '';
      const badgeStr = !unlocked ? '🔒' : (done === MILESTONES.length ? '✅' : done + '/6');
      return (
        '<button type="button" class="theme-pill' + activeCls + lockCls + '" data-theme-idx="' + idx + '" role="tab" aria-selected="' + (idx === state.activeThemeIdx) + '">' +
          '<span class="theme-pill__icon" aria-hidden="true">' + (unlocked ? t.icon : '🔒') + '</span>' +
          '<span class="theme-pill__info">' +
            '<span class="theme-pill__code"><span>' + escapeHtml(t.code) + '</span><span>' + badgeStr + '</span></span>' +
            '<span class="theme-pill__title">' + escapeHtml(t.trTitle) + '</span>' +
            '<span class="theme-pill__mini-bar"><span style="width:' + pct + '%"></span></span>' +
          '</span>' +
        '</button>'
      );
    }).join('');

    strip.querySelectorAll('.theme-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = Number(btn.getAttribute('data-theme-idx'));
        const target = state.themes[idx];
        if (target && window.EngPortals && !window.EngPortals.isThemeUnlocked(target.number)) {
          const reasons = window.EngPortals.getUnitMissingReasons(target.number - 1);
          showToast('🔒 ' + target.code + ' kilitli! Eksikler: ' + (reasons.join(' • ') || 'Önceki üniteyi tamamla') + ' (veya Serbest Gezinme Modunu aç).');
          return;
        }
        if (idx === state.activeThemeIdx) return;
        stopActiveQuizTimer();
        state.activeThemeIdx = idx;
        state.activeSummaryIdx = 0;
        state.activeQcTopicIdx = 0;
        state.activeActivityStep = getFirstUnlockedActivityStep(state.themes[idx].id);
        state.quiz = null;
        renderAll();
      });
    });
  }

  function renderUnitHero() {
    const t = getActiveTheme();
    if (!t) return;
    document.getElementById('unit-code').textContent = t.code;
    document.getElementById('unit-source-badge').textContent = t.badge;
    document.getElementById('unit-title').textContent = t.icon + ' ' + t.title + ' — ' + t.trTitle;
    document.getElementById('unit-desc').textContent = t.shortDesc;

    document.querySelectorAll('.eng-tab').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-tab') === state.activeTab);
    });
  }

  /* ========================================================================
     KELİME SÖZLÜK POPOVER'I (Tıklanabilir Paragraf & Yan Kenar)
     ======================================================================== */

  function openWordPopover(anchorEl, word, info) {
    const pop = document.getElementById('word-popover');
    if (!pop) return;
    const inBox = window.EngPortals && window.EngPortals.isInWordBox(word);
    pop.innerHTML =
      '<div class="word-popover__top">' +
        '<div>' +
          '<h4 class="word-popover__word">' + escapeHtml(word) + '</h4>' +
          '<span class="word-popover__pos">' + escapeHtml(info.pos || 'kelime') + (info.source ? ' • ' + escapeHtml(info.source) : '') + '</span>' +
        '</div>' +
        '<button type="button" class="mini-action-btn" id="close-word-pop" aria-label="Kapat">&times;</button>' +
      '</div>' +
      '<p class="word-popover__tr">🇹🇷 ' + escapeHtml(info.tr) + '</p>' +
      (info.ex ? '<p class="word-popover__ex"><em>"' + escapeHtml(info.ex) + '"</em></p>' : '') +
      '<div class="keyword-card__btns" style="flex-wrap:wrap;">' +
        '<button type="button" class="mini-action-btn" id="pop-speak-btn">🔊 Dinle</button>' +
        '<button type="button" class="mini-action-btn' + (inBox ? ' is-saved' : '') + '" id="pop-save-box-btn">' + (inBox ? '📦 Kelime Kutunda ✓' : '📦 Kelime Kutusuna Ekle') + '</button>' +
        '<button type="button" class="mini-action-btn" id="pop-save-note-btn">📓 Notlarıma Ekle</button>' +
      '</div>';

    pop.hidden = false;

    const rect = anchorEl.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    let top = rect.bottom + 10;
    if (top + popRect.height > window.innerHeight - 12) {
      top = Math.max(12, rect.top - popRect.height - 10);
    }
    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - popRect.width - 12));
    pop.style.top = top + 'px';
    pop.style.left = left + 'px';

    document.getElementById('close-word-pop').addEventListener('click', function () {
      pop.hidden = true;
    });
    document.getElementById('pop-speak-btn').addEventListener('click', function () {
      speakEnglish(word);
    });
    document.getElementById('pop-save-box-btn').addEventListener('click', function () {
      if (window.EngPortals) {
        if (window.EngPortals.isInWordBox(word)) {
          window.EngPortals.removeFromWordBox(word);
        } else {
          window.EngPortals.addToWordBox({
            word: word,
            tr: info.tr,
            pos: info.pos || 'kelime',
            ex: info.ex || '',
            source: info.source || (getActiveTheme() ? getActiveTheme().code : 'İngilizce')
          });
        }
      }
      pop.hidden = true;
    });
    document.getElementById('pop-save-note-btn').addEventListener('click', function () {
      quickSaveWordToNotes(word, info.tr, info.ex);
      pop.hidden = true;
    });
  }

  function renderClickableText(rawText, dict) {
    // {word} kalıplarını tıklanabilir .dict-word butonlarına dönüştür
    const safe = escapeHtml(rawText);
    return safe.replace(/\{([^}]+)\}/g, function (_, token) {
      const clean = token.trim();
      const hasInfo = dict && (dict[clean] || dict[clean.toLowerCase()]);
      if (!hasInfo) return '<strong>' + clean + '</strong>';
      return '<button type="button" class="dict-word" data-dict-key="' + escapeHtml(clean) + '">' + clean + '</button>';
    });
  }

  function bindClickableWords(container, dict, keywords) {
    container.querySelectorAll('.dict-word').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        const key = btn.getAttribute('data-dict-key');
        let info = dict && (dict[key] || dict[key.toLowerCase()]);
        if (!info && keywords) {
          const kw = keywords.find(function (k) { return k.word.toLowerCase() === key.toLowerCase(); });
          if (kw) info = { tr: kw.tr, pos: kw.pos, ex: kw.ex };
        }
        if (info) {
          openWordPopover(btn, key, info);
        }
        e.stopPropagation();
      });
    });
  }

  /* ========================================================================
     SEKME 1: ZENGİN KONU ANLATIMI + KONU BAZLI "KONUYU ÖĞRENDİM Mİ?" (4×10 SORU)
     ======================================================================== */

  function renderLessonTab(ws, theme) {
    const sectionsHtml = theme.lesson.sections.map(function (sec) {
      const exHtml = sec.examples.map(function (ex) {
        return (
          '<li>' +
            '<span class="example-en">' + escapeHtml(ex.en) + '</span>' +
            '<span class="example-tr">' + escapeHtml(ex.tr) + '</span>' +
          '</li>'
        );
      }).join('');

      let tableHtml = '';
      if (Array.isArray(sec.tableHeaders) && Array.isArray(sec.tableRows) && sec.tableRows.length) {
        tableHtml =
          '<div class="lesson-table-wrap">' +
            '<table class="lesson-mini-table">' +
              '<thead><tr>' + sec.tableHeaders.map(function (h) { return '<th>' + escapeHtml(h) + '</th>'; }).join('') + '</tr></thead>' +
              '<tbody>' + sec.tableRows.map(function (row) {
                return '<tr>' + row.map(function (c) { return '<td>' + escapeHtml(c) + '</td>'; }).join('') + '</tr>';
              }).join('') + '</tbody>' +
            '</table>' +
          '</div>';
      }

      let dialogueHtml = '';
      if (Array.isArray(sec.dialogue) && sec.dialogue.length) {
        dialogueHtml =
          '<div class="lesson-dialogue">' +
            '<div class="lesson-dialogue__label">🗣️ Gerçek Hayat Örnek Diyalogu</div>' +
            sec.dialogue.map(function (d) {
              return (
                '<div class="lesson-dialogue__row">' +
                  '<strong>' + escapeHtml(d.spk) + ':</strong> ' +
                  '<span>' + escapeHtml(d.en) + '</span>' +
                  '<small>' + escapeHtml(d.tr) + '</small>' +
                '</div>'
              );
            }).join('') +
          '</div>';
      }

      const watchOutHtml = sec.watchOut
        ? '<div class="lesson-watchout"><strong>⚠️ Sık Yapılan Hata:</strong> ' + escapeHtml(sec.watchOut) + '</div>'
        : '';

      return (
        '<article class="grammar-block">' +
          '<h4>' + escapeHtml(sec.title) + '</h4>' +
          '<p>' + sec.body + '</p>' +
          '<div class="grammar-formula">' + escapeHtml(sec.formula) + '</div>' +
          tableHtml +
          '<ul class="example-list">' + exHtml + '</ul>' +
          dialogueHtml +
          '<div class="grammar-tip"><strong>💡 İpucu:</strong> ' + escapeHtml(sec.tip) + '</div>' +
          watchOutHtml +
        '</article>'
      );
    }).join('');

    // Konu bazlı 10'ar soruluk kontrol listesi (her konu sade bir sekme/hap olarak seçilir)
    const topics = (Array.isArray(theme.quickCheckTopics) && theme.quickCheckTopics.length)
      ? theme.quickCheckTopics
      : [{ id: theme.id + '_all', shortTitle: 'Genel Konu Kontrolü', icon: '🎯', questions: theme.quickCheck || [] }];

    if (state.activeQcTopicIdx < 0 || state.activeQcTopicIdx >= topics.length) {
      state.activeQcTopicIdx = 0;
    }
    const activeTopic = topics[state.activeQcTopicIdx];
    const topicKey = activeTopic.id;
    const qcQuestions = activeTopic.questions || [];
    const qcState = state.quickAnswers[topicKey] || { answers: {}, submitted: false };
    const letters = ['A', 'B', 'C', 'D'];

    const completedTopicsInTheme = topics.filter(function (tp) {
      const rec = state.topicQcDone[tp.id];
      return rec && rec.score >= 7;
    }).length;

    const topicSelectorHtml = topics.map(function (tp, tIdx) {
      const isActive = tIdx === state.activeQcTopicIdx;
      const saved = state.topicQcDone[tp.id];
      const passed = saved && saved.score >= 7;
      const badge = saved ? (saved.score + '/' + saved.total + (passed ? ' ✅' : '')) : (tp.questions.length + ' Soru');
      return (
        '<button type="button" class="qc-topic-card' + (isActive ? ' is-active' : '') + (passed ? ' is-done' : '') + '" data-qc-topic="' + tIdx + '">' +
          '<span class="qc-topic-card__top">' +
            '<span>' + (tp.icon || '🎯') + ' Konu ' + (tIdx + 1) + '</span>' +
            '<span class="qc-topic-card__badge">' + escapeHtml(badge) + '</span>' +
          '</span>' +
          '<span class="qc-topic-card__title">' + escapeHtml(tp.shortTitle) + '</span>' +
        '</button>'
      );
    }).join('');

    const qcHtml = qcQuestions.map(function (item, qIdx) {
      const chosen = qcState.answers[qIdx];
      const optsHtml = item.options.map(function (opt, oIdx) {
        let cls = 'q-opt';
        if (qcState.submitted) {
          if (oIdx === item.answer) cls += ' is-correct';
          else if (chosen === oIdx) cls += ' is-wrong';
        } else if (chosen === oIdx) {
          cls += ' is-selected';
        }
        return (
          '<button type="button" class="' + cls + '" data-qc-q="' + qIdx + '" data-qc-o="' + oIdx + '"' + (qcState.submitted ? ' disabled' : '') + '>' +
            '<span class="q-opt__letter">' + letters[oIdx] + '</span>' +
            '<span>' + escapeHtml(opt) + '</span>' +
          '</button>'
        );
      }).join('');

      return (
        '<div class="q-item">' +
          '<p class="q-item__text">' + (qIdx + 1) + '. ' + escapeHtml(item.q) + '</p>' +
          '<div class="q-options">' + optsHtml + '</div>' +
        '</div>'
      );
    }).join('');

    const totalQc = qcQuestions.length;
    let reviewHtml = '';
    if (qcState.submitted) {
      let correctCount = 0;
      const details = qcQuestions.map(function (item, idx) {
        const isOk = qcState.answers[idx] === item.answer;
        if (isOk) correctCount++;
        return (
          '<div class="review-item' + (isOk ? ' review-item--ok' : '') + '">' +
            '<strong>' + (isOk ? '✅ Doğru' : '❌ Yanlış') + ' — Soru ' + (idx + 1) + ':</strong> ' +
            'Doğru cevap: <strong>' + letters[item.answer] + ') ' + escapeHtml(item.options[item.answer]) + '</strong><br>' +
            '<span>Çözüm: ' + escapeHtml(item.explanation) + '</span>' +
          '</div>'
        );
      }).join('');
      const boxCls = correctCount >= 7 ? 'review-box review-box--success' : 'review-box';
      const wrongCount = totalQc - correctCount;
      reviewHtml =
        '<div class="' + boxCls + '">' +
          '<strong>' + escapeHtml(activeTopic.shortTitle) + ' Sonucu: ' + correctCount + ' / ' + totalQc + ' Doğru!</strong> ' +
          (wrongCount === 0
            ? 'Bu konuyu kusursuz öğrendin! 🎉'
            : wrongCount + ' yanlış sorun yukarıdaki <strong>⚠️ Hata Kutusu</strong>\'na da eklendi; istediğin zaman tekrar çözebilirsin:') +
          details +
        '</div>';
    }

    ws.innerHTML =
      '<section class="eng-card">' +
        '<h3>📖 Konu Anlatımı — ' + escapeHtml(theme.trTitle) + '</h3>' +
        '<p class="eng-card__lead">' + escapeHtml(theme.lesson.intro) + '</p>' +
        sectionsHtml +
      '</section>' +
      '<section class="eng-card" id="quick-check-card">' +
        '<div class="roadmap-head" style="margin-bottom:10px;">' +
          '<div>' +
            '<h3 style="margin-bottom:4px;">🎯 Konuyu Öğrendim mi? (Konu Seç • Her Konuda 10 Soru)</h3>' +
            '<p class="eng-card__lead" style="margin-bottom:0;">Aşağıdan test etmek istediğin konuyu seç; yalnızca seçtiğin konunun 10 sorusu sade şekilde açılır.</p>' +
          '</div>' +
          '<span class="unit-badge unit-badge--gold">✅ Tamamlanan: ' + completedTopicsInTheme + ' / ' + topics.length + ' Konu</span>' +
        '</div>' +
        '<div class="qc-topic-grid">' + topicSelectorHtml + '</div>' +
        '<div class="qc-active-banner">' +
          '<strong>' + (activeTopic.icon || '🎯') + ' Seçili Konu (' + (state.activeQcTopicIdx + 1) + '/' + topics.length + '): ' + escapeHtml(activeTopic.shortTitle) + '</strong>' +
          '<span>' + totalQc + ' Soru • Doğru başına +10 Prestij ⭐</span>' +
        '</div>' +
        qcHtml +
        '<div class="eng-btn-row">' +
          (!qcState.submitted
            ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="qc-submit-btn">Cevapları Kontrol Et (' + totalQc + ' Soru)</button>'
            : '<button type="button" class="bookmark-pill" id="qc-retry-btn">🔄 Bu Konuyu Tekrar Çöz</button>' +
              (state.activeQcTopicIdx < topics.length - 1
                ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="qc-next-topic-btn">Sonraki Konuya Geç &rarr;</button>'
                : '<button type="button" class="bookmark-pill bookmark-pill--accent" id="qc-next-tab-btn">Özet ve Kelimelere Geç &rarr;</button>')) +
        '</div>' +
        reviewHtml +
      '</section>';

    ws.querySelectorAll('[data-qc-topic]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeQcTopicIdx = Number(btn.getAttribute('data-qc-topic'));
        renderWorkspace();
      });
    });

    ws.querySelectorAll('.q-opt[data-qc-q]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!state.quickAnswers[topicKey]) {
          state.quickAnswers[topicKey] = { answers: {}, submitted: false };
        }
        const q = Number(btn.getAttribute('data-qc-q'));
        const o = Number(btn.getAttribute('data-qc-o'));
        state.quickAnswers[topicKey].answers[q] = o;
        renderWorkspace();
      });
    });

    const submitBtn = document.getElementById('qc-submit-btn');
    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        const cur = state.quickAnswers[topicKey] || { answers: {}, submitted: false };
        if (Object.keys(cur.answers).length < qcQuestions.length) {
          showToast('Lütfen bu konudaki ' + qcQuestions.length + ' sorunun tamamını işaretle!');
          return;
        }
        cur.submitted = true;
        state.quickAnswers[topicKey] = cur;
        let okQc = 0;
        let gainedP = 0;
        qcQuestions.forEach(function (item, idx) {
          const qid = 'qc_' + topicKey + '_' + idx;
          if (cur.answers[idx] === item.answer) {
            okQc++;
            if (window.EngPortals) gainedP += window.EngPortals.awardDirectPrestige(qid, false);
          } else {
            recordMistake({
              id: qid,
              source: theme.code + ' • ' + activeTopic.shortTitle,
              q: item.q,
              options: item.options,
              answer: item.answer,
              explanation: item.explanation,
              chosen: cur.answers[idx]
            });
          }
        });
        const prevBest = state.topicQcDone[topicKey] ? state.topicQcDone[topicKey].score : 0;
        state.topicQcDone[topicKey] = { score: Math.max(prevBest, okQc), total: qcQuestions.length };
        saveTopicQcDone();
        if (window.EngPortals) {
          window.EngPortals.recordQuestionAccuracy(okQc, qcQuestions.length);
          window.EngPortals.logActivity('Konu Kontrolü', theme.code + ' — ' + activeTopic.shortTitle, okQc + '/' + qcQuestions.length + (gainedP ? ' (+' + gainedP + 'P)' : ''));
        }
        playSfx(okQc >= 7 ? 'ok' : 'wrong');
        markMilestone(theme.id, 'quickCheck');
        if (gainedP > 0) showToast('+' + gainedP + ' Prestij Puanı kazandın! ⭐');
        renderGamifyUI(true);
        renderWorkspace();
      });
    }

    const retryBtn = document.getElementById('qc-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        state.quickAnswers[topicKey] = { answers: {}, submitted: false };
        renderWorkspace();
      });
    }

    const nextTopicBtn = document.getElementById('qc-next-topic-btn');
    if (nextTopicBtn) {
      nextTopicBtn.addEventListener('click', function () {
        state.activeQcTopicIdx = Math.min(topics.length - 1, state.activeQcTopicIdx + 1);
        renderWorkspace();
      });
    }

    const nextTabBtn = document.getElementById('qc-next-tab-btn');
    if (nextTabBtn) {
      nextTabBtn.addEventListener('click', function () {
        state.activeTab = 'summary';
        renderAll();
      });
    }
  }

  /* ========================================================================
     SEKME 2: SADE & ZENGİN ÖZET BİLGİ (KONU SEÇMELİ) & ANAHTAR KELİMELER
     ======================================================================== */

  function renderSummaryTab(ws, theme) {
    const activeSum = theme.summaries[state.activeSummaryIdx] || theme.summaries[0];

    const cheatHtml = (Array.isArray(theme.quickCheat) && theme.quickCheat.length)
      ? '<div class="summary-cheat-box">' +
          '<div class="summary-cheat-box__title">⚡ 1 Dakikada ' + escapeHtml(theme.code) + ' Özeti (En Basit Hâliyle)</div>' +
          '<ul>' + theme.quickCheat.map(function (c) { return '<li>' + escapeHtml(c) + '</li>'; }).join('') + '</ul>' +
        '</div>'
      : '';

    const pillsHtml = theme.summaries.map(function (s, idx) {
      return (
        '<button type="button" class="summary-pill' + (idx === state.activeSummaryIdx ? ' is-active' : '') + '" data-sum-idx="' + idx + '">' +
          escapeHtml(s.topic) +
        '</button>'
      );
    }).join('');

    const simpleRuleHtml = activeSum.simpleRule
      ? '<div class="summary-simple-rule"><strong>✨ Basit Kural:</strong> ' + escapeHtml(activeSum.simpleRule) + '</div>'
      : '';

    const pointsHtml = activeSum.points.map(function (pt) {
      return '<li>' + escapeHtml(pt) + '</li>';
    }).join('');

    const miniCardsHtml = (Array.isArray(activeSum.miniCards) && activeSum.miniCards.length)
      ? '<div class="summary-mini-cards">' +
          activeSum.miniCards.map(function (mc) {
            return (
              '<div class="summary-mini-card">' +
                '<strong>' + escapeHtml(mc.en) + '</strong>' +
                '<span>' + escapeHtml(mc.tr) + '</span>' +
              '</div>'
            );
          }).join('') +
        '</div>'
      : '';

    const kwHtml = theme.keywords.map(function (kw, idx) {
      return (
        '<div class="keyword-card">' +
          '<div class="keyword-card__head">' +
            '<span class="keyword-card__en">' + escapeHtml(kw.word) + '</span>' +
            '<span class="keyword-card__pos">' + escapeHtml(kw.pos) + '</span>' +
          '</div>' +
          '<div class="keyword-card__tr">🇹🇷 ' + escapeHtml(kw.tr) + '</div>' +
          '<p class="keyword-card__ex"><em>' + escapeHtml(kw.ex) + '</em></p>' +
          '<div class="keyword-card__btns" style="flex-wrap:wrap;">' +
            '<button type="button" class="mini-action-btn" data-kw-speak="' + idx + '">🔊 Dinle</button>' +
            '<button type="button" class="mini-action-btn' + (window.EngPortals && window.EngPortals.isInWordBox(kw.word) ? ' is-saved' : '') + '" data-kw-box="' + idx + '">' + (window.EngPortals && window.EngPortals.isInWordBox(kw.word) ? '📦 Kutuda ✓' : '📦 Kelime Kutusu') + '</button>' +
            '<button type="button" class="mini-action-btn" data-kw-save="' + idx + '">📓 Not Al</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    ws.innerHTML =
      '<section class="eng-card">' +
        '<h3>📌 Sade ve Akılda Kalıcı Özet Bilgiler (Konu Seç)</h3>' +
        '<p class="eng-card__lead">Karmaşık cümleler olmadan, tek bakışta öğreneceğin sade kurallar ve hızlı hatırlatma kartları!</p>' +
        cheatHtml +
        '<div class="summary-topic-pills">' + pillsHtml + '</div>' +
        '<div class="grammar-block" style="margin-bottom:0;">' +
          '<h4>' + escapeHtml(activeSum.topic) + '</h4>' +
          simpleRuleHtml +
          '<ul class="summary-points">' + pointsHtml + '</ul>' +
          miniCardsHtml +
        '</div>' +
      '</section>' +
      '<section class="eng-card">' +
        '<h3>🔑 Anahtar Kelimeler (' + theme.keywords.length + ' Kelime)</h3>' +
        '<p class="eng-card__lead">Ünitedeki temel kelimeleri telaffuzuyla dinleyebilir veya tek tıkla İngilizce Not Defterine kaydedebilirsin.</p>' +
        '<div class="keyword-grid">' + kwHtml + '</div>' +
      '</section>';

    ws.querySelectorAll('.summary-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeSummaryIdx = Number(btn.getAttribute('data-sum-idx'));
        renderWorkspace();
      });
    });

    ws.querySelectorAll('[data-kw-speak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const kw = theme.keywords[Number(btn.getAttribute('data-kw-speak'))];
        if (kw) speakEnglish(kw.word + '. ' + kw.ex);
      });
    });

    ws.querySelectorAll('[data-kw-save]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const kw = theme.keywords[Number(btn.getAttribute('data-kw-save'))];
        if (kw) quickSaveWordToNotes(kw.word, kw.tr, kw.ex);
      });
    });

    ws.querySelectorAll('[data-kw-box]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const kw = theme.keywords[Number(btn.getAttribute('data-kw-box'))];
        if (kw && window.EngPortals) {
          if (window.EngPortals.isInWordBox(kw.word)) {
            window.EngPortals.removeFromWordBox(kw.word);
          } else {
            window.EngPortals.addToWordBox({
              word: kw.word,
              tr: kw.tr,
              pos: kw.pos,
              ex: kw.ex,
              source: theme.code + ' Anahtar Kelime'
            });
          }
          renderWorkspace();
        }
      });
    });
  }

  /* ========================================================================
     SEKME 3: TIKLANABİLİR KELİMELİ PARAGRAF & İNTERAKTİF PARAGRAF OLUŞTURUCU
     ======================================================================== */

  function renderParagraphTab(ws, theme) {
    const p = theme.paragraph;
    const ip = theme.interactiveParagraph;

    // Tüm sözlük girişlerini birleştir (paragraf + keywords)
    const combinedDict = Object.assign({}, p.dictionary);
    theme.keywords.forEach(function (kw) {
      if (!combinedDict[kw.word]) {
        combinedDict[kw.word] = { tr: kw.tr, pos: kw.pos, ex: kw.ex };
      }
    });

    if (!state.storyChoices[theme.id]) {
      state.storyChoices[theme.id] = ip.slots.map(function () { return -1; });
    }
    const choices = state.storyChoices[theme.id];

    const slotsHtml = ip.slots.map(function (slot, sIdx) {
      const opts = slot.options.map(function (optText, oIdx) {
        const plain = optText.replace(/[{}]/g, '');
        const sel = choices[sIdx] === oIdx ? ' is-selected' : '';
        return (
          '<button type="button" class="story-opt-btn' + sel + '" data-slot="' + sIdx + '" data-opt="' + oIdx + '">' +
            (oIdx + 1) + ') ' + escapeHtml(plain) +
          '</button>'
        );
      }).join('');
      return (
        '<div class="story-slot">' +
          '<div class="story-slot__label">' + escapeHtml(slot.label) + '</div>' +
          '<div class="story-options">' + opts + '</div>' +
        '</div>'
      );
    }).join('');

    const allChosen = choices.every(function (c) { return c >= 0; });
    const builtRaw =
      ip.intro + ' ' +
      ip.slots.map(function (slot, sIdx) {
        return choices[sIdx] >= 0 ? slot.options[choices[sIdx]] : '[ ... ' + slot.label + ' seç ... ]';
      }).join(' ') + ' ' + ip.outro;

    ws.innerHTML =
      '<section class="eng-card">' +
        '<h3>📄 Ünite Paragrafı: ' + escapeHtml(p.title) + '</h3>' +
        '<p class="eng-card__lead">' + escapeHtml(p.subtitle) + '</p>' +
        '<div class="reading-box" id="main-reading-box">' + renderClickableText(p.text, combinedDict) + '</div>' +
        '<div class="eng-btn-row">' +
          '<button type="button" class="bookmark-pill" id="read-main-paragraph-btn">🔊 Paragrafı Dinle</button>' +
        '</div>' +
      '</section>' +
      '<section class="eng-card">' +
        '<h3>✍️ ' + escapeHtml(ip.title) + '</h3>' +
        '<p class="eng-card__lead">' + escapeHtml(ip.instruction) + '</p>' +
        '<div class="grammar-formula">Giriş: "' + escapeHtml(ip.intro) + '"</div>' +
        slotsHtml +
        '<div class="story-result" id="interactive-story-result">' +
          '<h4>' + (allChosen ? '🎉 Senin Oluşturduğun Paragraf (Kelimelere Tıklayabilirsin!):' : '📝 Paragraf Önizlemesi (Tüm boşlukları seç):') + '</h4>' +
          '<p class="story-result__text" id="built-story-text">' + renderClickableText(builtRaw, combinedDict) + '</p>' +
          '<div class="eng-btn-row">' +
            '<button type="button" class="bookmark-pill" id="speak-built-story-btn">🔊 Paragrafımı Dinle</button>' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="save-built-story-btn"' + (allChosen ? '' : ' disabled') + '>📓 Paragrafımı Not Defterine Kaydet</button>' +
            '<button type="button" class="bookmark-pill" id="reset-built-story-btn">Sıfırla</button>' +
          '</div>' +
        '</div>' +
      '</section>';

    bindClickableWords(ws, combinedDict, theme.keywords);

    document.getElementById('read-main-paragraph-btn').addEventListener('click', function () {
      speakEnglish(p.text.replace(/[{}]/g, ''));
    });

    ws.querySelectorAll('.story-opt-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const sIdx = Number(btn.getAttribute('data-slot'));
        const oIdx = Number(btn.getAttribute('data-opt'));
        state.storyChoices[theme.id][sIdx] = oIdx;
        renderWorkspace();
      });
    });

    document.getElementById('speak-built-story-btn').addEventListener('click', function () {
      speakEnglish(builtRaw.replace(/[{}]/g, ''));
    });

    const saveStoryBtn = document.getElementById('save-built-story-btn');
    if (saveStoryBtn) {
      saveStoryBtn.addEventListener('click', function () {
        if (!window.AsiesDB) return;
        window.AsiesDB.notes.save('eng', {
          title: theme.code + ' — Kendi Paragrafım',
          content: builtRaw.replace(/[{}]/g, ''),
          meta: { unit: theme.code + ': ' + theme.trTitle, type: 'Paragraf' }
        });
        let storyP = 0;
        if (window.EngPortals) {
          storyP = window.EngPortals.awardDirectPrestige('story_' + theme.id, true);
          window.EngPortals.logActivity('İnteraktif Paragraf', theme.code + ' kendi paragrafını oluşturup kaydetti', storyP ? ('+' + storyP + 'P') : '📓');
          renderGamifyUI(true);
        }
        refreshNotesUI();
        showToast('Kendi paragrafın Not Defterine kaydedildi! 📓' + (storyP ? (' +' + storyP + ' Prestij ⭐') : ''));
      });
    }

    document.getElementById('reset-built-story-btn').addEventListener('click', function () {
      state.storyChoices[theme.id] = ip.slots.map(function () { return -1; });
      renderWorkspace();
    });
  }

  /* ========================================================================
     SEKME 4: SIRALI KİLİTLİ 4 ETKİNLİK (Serbest Gezinme Modunda Tümü Açık!)
     1) Boşluk Doldurma  2) Kelime Sürükleme  3) Seçenekli  4) Açık Uçlu
     ======================================================================== */

  function isStepUnlocked(themeId, stepNum) {
    if (state.freeExplore) return true;
    if (stepNum === 1) return true;
    const tp = getThemeProgress(themeId);
    if (stepNum === 2) return Boolean(tp.act1);
    if (stepNum === 3) return Boolean(tp.act1 && tp.act2);
    if (stepNum === 4) return Boolean(tp.act1 && tp.act2 && tp.act3);
    return false;
  }

  function getFirstUnlockedActivityStep(themeId) {
    const tp = getThemeProgress(themeId);
    if (!tp.act1) return 1;
    if (!tp.act2) return 2;
    if (!tp.act3) return 3;
    return 4;
  }

  function getActSession(themeId, stepKey) {
    const k = themeId + '_' + stepKey;
    if (!state.activityState[k]) {
      state.activityState[k] = { submitted: false, data: {} };
    }
    return state.activityState[k];
  }

  function renderActivitiesTab(ws, theme) {
    const tp = getThemeProgress(theme.id);
    const stepsMeta = [
      { num: 1, key: 'act1', name: '1. Boşluk Doldurma', icon: '✏️' },
      { num: 2, key: 'act2', name: '2. Kelime Sürükleme', icon: '🧩' },
      { num: 3, key: 'act3', name: '3. Seçenekli', icon: '☑️' },
      { num: 4, key: 'act4', name: '4. Açık Uçlu', icon: '📝' }
    ];

    if (!isStepUnlocked(theme.id, state.activeActivityStep)) {
      state.activeActivityStep = getFirstUnlockedActivityStep(theme.id);
    }

    const stepperHtml = stepsMeta.map(function (s) {
      const unlocked = isStepUnlocked(theme.id, s.num);
      const done = Boolean(tp[s.key]);
      const active = state.activeActivityStep === s.num;
      const cls = 'step-card' + (active ? ' is-active' : '') + (done ? ' is-done' : '') + (!unlocked ? ' is-locked' : '');
      const statusText = done ? '✅ Bitti' : (unlocked ? (state.freeExplore ? '🔓 Serbest' : '🔓 Açık') : '🔒 Kilitli');
      return (
        '<button type="button" class="' + cls + '" data-act-step="' + s.num + '">' +
          '<div class="step-card__top"><span>' + s.icon + ' Adım ' + s.num + '</span><span>' + statusText + '</span></div>' +
          '<div class="step-card__name">' + escapeHtml(s.name) + '</div>' +
        '</button>'
      );
    }).join('');

    ws.innerHTML =
      '<div class="activity-stepper">' + stepperHtml + '</div>' +
      '<section class="eng-card" id="activity-stage"></section>';

    ws.querySelectorAll('.step-card').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const num = Number(btn.getAttribute('data-act-step'));
        if (!isStepUnlocked(theme.id, num)) {
          showToast('🔒 Önce Adım ' + (num - 1) + ' etkinliğini tamamla (veya üstten Serbest Gezinme Modunu aç)!');
          return;
        }
        state.activeActivityStep = num;
        renderWorkspace();
      });
    });

    const stage = document.getElementById('activity-stage');
    if (state.activeActivityStep === 1) renderFillBlankActivity(stage, theme);
    else if (state.activeActivityStep === 2) renderDragDropActivity(stage, theme);
    else if (state.activeActivityStep === 3) renderChoiceActivity(stage, theme);
    else renderOpenEndedActivity(stage, theme);
  }

  // Adım 1: Boşluk Doldurma
  function renderFillBlankActivity(stage, theme) {
    const act = theme.activities.fillBlank;
    const sess = getActSession(theme.id, 'act1');

    const rowsHtml = act.items.map(function (item, idx) {
      const val = sess.data[idx] || '';
      return (
        '<div class="q-item">' +
          '<div class="blank-row">' +
            '<strong>' + (idx + 1) + '.</strong> ' +
            '<span>' + escapeHtml(item.before) + '</span>' +
            '<input type="text" class="blank-input" data-fb-idx="' + idx + '" value="' + escapeHtml(val) + '" placeholder="cevabı yaz..."' + (sess.submitted ? ' disabled' : '') + '>' +
            '<span>' + escapeHtml(item.after) + '</span>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    let reviewHtml = '';
    if (sess.submitted) {
      let okCount = 0;
      const list = act.items.map(function (item, idx) {
        const userVal = String(sess.data[idx] || '').trim().toLowerCase();
        const isOk = item.answers.some(function (a) { return a.toLowerCase() === userVal; });
        if (isOk) okCount++;
        return (
          '<div class="review-item' + (isOk ? ' review-item--ok' : '') + '">' +
            '<strong>' + (isOk ? '✅ Doğru' : '❌ Yanlış') + ' — Madde ' + (idx + 1) + ':</strong> ' +
            'Senin cevabın: <em>' + escapeHtml(sess.data[idx] || '(boş)') + '</em> • ' +
            'Doğru cevap: <strong>' + escapeHtml(item.answers[0]) + '</strong><br>' +
            '<span>Çözüm: ' + escapeHtml(item.explanation) + '</span>' +
          '</div>'
        );
      }).join('');
      reviewHtml =
        '<div class="review-box' + (okCount === act.items.length ? ' review-box--success' : '') + '">' +
          '<strong>Etkinlik 1 Tamamlandı! (' + okCount + ' / ' + act.items.length + ' Doğru)</strong> — Adım 2 (Kelime Sürükleme) kilidi açıldı! 🔓' +
          list +
        '</div>';
    }

    stage.innerHTML =
      '<h3>✏️ ' + escapeHtml(act.title) + '</h3>' +
      '<p class="eng-card__lead">' + escapeHtml(act.instruction) + '</p>' +
      rowsHtml +
      '<div class="eng-btn-row">' +
        (!sess.submitted
          ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="fb-check-btn">Kontrol Et ve Adım 2\'yi Aç</button>'
          : '<button type="button" class="bookmark-pill" id="fb-retry-btn">🔄 Tekrar Yap</button>' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="fb-next-btn">Adım 2: Kelime Sürüklemeye Geç &rarr;</button>') +
      '</div>' +
      reviewHtml;

    stage.querySelectorAll('.blank-input').forEach(function (inp) {
      inp.addEventListener('input', function () {
        sess.data[Number(inp.getAttribute('data-fb-idx'))] = inp.value;
      });
    });

    const checkBtn = document.getElementById('fb-check-btn');
    if (checkBtn) {
      checkBtn.addEventListener('click', function () {
        const allFilled = act.items.every(function (_, i) {
          return String(sess.data[i] || '').trim().length > 0;
        });
        if (!allFilled) {
          showToast('Lütfen tüm boşlukları doldur!');
          return;
        }
        sess.submitted = true;
        let okFb = 0;
        let gainedFb = 0;
        act.items.forEach(function (item, idx) {
          const val = String(sess.data[idx] || '').trim().toLowerCase();
          const ok = item.answers.some(function (a) { return a.toLowerCase() === val; });
          if (ok) {
            okFb++;
            if (window.EngPortals) gainedFb += window.EngPortals.awardDirectPrestige('fb_' + theme.id + '_' + idx, true);
          }
        });
        if (window.EngPortals) window.EngPortals.recordActivityAccuracy(okFb, act.items.length);
        playSfx('ok');
        markMilestone(theme.id, 'act1');
        if (gainedFb > 0) showToast('Boşluk Doldurma tamamlandı! +' + gainedFb + ' Prestij ⭐');
        renderWorkspace();
      });
    }
    const retryBtn = document.getElementById('fb-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        sess.submitted = false;
        sess.data = {};
        renderWorkspace();
      });
    }
    const nextBtn = document.getElementById('fb-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        state.activeActivityStep = 2;
        renderWorkspace();
      });
    }
  }

  // Adım 2: Kelime Sürükleme (Hem gerçek Drag & Drop hem tıklayarak yerleştirme!)
  function renderDragDropActivity(stage, theme) {
    const act = theme.activities.dragDrop;
    const sess = getActSession(theme.id, 'act2');

    act.puzzles.forEach(function (puz, pIdx) {
      if (!sess.data[pIdx]) {
        sess.data[pIdx] = {
          bank: puz.words.slice(),
          placed: []
        };
      }
    });

    const puzzlesHtml = act.puzzles.map(function (puz, pIdx) {
      const ps = sess.data[pIdx];
      const placedHtml = ps.placed.length
        ? ps.placed.map(function (w, wIdx) {
            return (
              '<button type="button" class="dnd-token is-placed" draggable="' + (!sess.submitted) + '" data-dnd-p="' + pIdx + '" data-dnd-from="placed" data-dnd-i="' + wIdx + '"' + (sess.submitted ? ' disabled' : '') + '>' +
                escapeHtml(w) +
              '</button>'
            );
          }).join('')
        : '<span style="color:var(--ink-muted);font-size:0.86rem;">Kelimeleri buraya sürükle veya aşağıdaki kelimelere tıkla...</span>';

      const bankHtml = ps.bank.map(function (w, wIdx) {
        return (
          '<button type="button" class="dnd-token" draggable="' + (!sess.submitted) + '" data-dnd-p="' + pIdx + '" data-dnd-from="bank" data-dnd-i="' + wIdx + '"' + (sess.submitted ? ' disabled' : '') + '>' +
            escapeHtml(w) +
          '</button>'
        );
      }).join('');

      return (
        '<div class="q-item">' +
          '<p class="q-item__text">' + (pIdx + 1) + '. ' + escapeHtml(puz.prompt) + '</p>' +
          '<div class="dnd-zone" data-drop-zone="' + pIdx + '">' + placedHtml + '</div>' +
          '<div class="dnd-bank">' + bankHtml + '</div>' +
        '</div>'
      );
    }).join('');

    let reviewHtml = '';
    if (sess.submitted) {
      let okCount = 0;
      const list = act.puzzles.map(function (puz, pIdx) {
        const userSentence = sess.data[pIdx].placed.join(' ');
        const correctSentence = puz.correct.join(' ');
        const isOk = userSentence === correctSentence;
        if (isOk) okCount++;
        return (
          '<div class="review-item' + (isOk ? ' review-item--ok' : '') + '">' +
            '<strong>' + (isOk ? '✅ Doğru' : '❌ Yanlış') + ' — Cümle ' + (pIdx + 1) + ':</strong> ' +
            'Doğru dizilim: <strong>' + escapeHtml(correctSentence) + '</strong><br>' +
            '<span>Çözüm: ' + escapeHtml(puz.explanation) + '</span>' +
          '</div>'
        );
      }).join('');
      reviewHtml =
        '<div class="review-box' + (okCount === act.puzzles.length ? ' review-box--success' : '') + '">' +
          '<strong>Etkinlik 2 Tamamlandı! (' + okCount + ' / ' + act.puzzles.length + ' Doğru)</strong> — Adım 3 (Seçenekli Etkinlik) kilidi açıldı! 🔓' +
          list +
        '</div>';
    }

    stage.innerHTML =
      '<h3>🧩 ' + escapeHtml(act.title) + '</h3>' +
      '<p class="eng-card__lead">' + escapeHtml(act.instruction) + ' (Hem sürükleyip bırakabilir hem de tıklayarak yerleştirebilirsin!)</p>' +
      puzzlesHtml +
      '<div class="eng-btn-row">' +
        (!sess.submitted
          ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="dnd-check-btn">Kontrol Et ve Adım 3\'ü Aç</button>'
          : '<button type="button" class="bookmark-pill" id="dnd-retry-btn">🔄 Tekrar Yap</button>' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="dnd-next-btn">Adım 3: Seçenekli Etkinliğe Geç &rarr;</button>') +
      '</div>' +
      reviewHtml;

    if (!sess.submitted) {
      let dragPayload = null;
      stage.querySelectorAll('.dnd-token').forEach(function (tok) {
        const pIdx = Number(tok.getAttribute('data-dnd-p'));
        const from = tok.getAttribute('data-dnd-from');
        const idx = Number(tok.getAttribute('data-dnd-i'));

        tok.addEventListener('click', function () {
          const ps = sess.data[pIdx];
          if (from === 'bank') {
            ps.placed.push(ps.bank.splice(idx, 1)[0]);
          } else {
            ps.bank.push(ps.placed.splice(idx, 1)[0]);
          }
          renderWorkspace();
        });

        tok.addEventListener('dragstart', function (e) {
          dragPayload = { pIdx: pIdx, from: from, idx: idx };
          if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', JSON.stringify(dragPayload));
          }
        });
      });

      stage.querySelectorAll('.dnd-zone').forEach(function (zone) {
        const targetP = Number(zone.getAttribute('data-drop-zone'));
        zone.addEventListener('dragover', function (e) {
          e.preventDefault();
          zone.classList.add('is-over');
        });
        zone.addEventListener('dragleave', function () {
          zone.classList.remove('is-over');
        });
        zone.addEventListener('drop', function (e) {
          e.preventDefault();
          zone.classList.remove('is-over');
          if (!dragPayload || dragPayload.pIdx !== targetP) return;
          const ps = sess.data[targetP];
          if (dragPayload.from === 'bank') {
            ps.placed.push(ps.bank.splice(dragPayload.idx, 1)[0]);
          }
          dragPayload = null;
          renderWorkspace();
        });
      });
    }

    const checkBtn = document.getElementById('dnd-check-btn');
    if (checkBtn) {
      checkBtn.addEventListener('click', function () {
        const allPlaced = act.puzzles.every(function (_, pIdx) {
          return sess.data[pIdx].bank.length === 0;
        });
        if (!allPlaced) {
          showToast('Lütfen her bulmacadaki tüm kelimeleri yerleştir!');
          return;
        }
        sess.submitted = true;
        let okDnd = 0;
        let gainedDnd = 0;
        act.puzzles.forEach(function (puz, pIdx) {
          const ok = sess.data[pIdx].placed.join(' ') === puz.correct.join(' ');
          if (ok) {
            okDnd++;
            if (window.EngPortals) gainedDnd += window.EngPortals.awardDirectPrestige('dnd_' + theme.id + '_' + pIdx, true);
          }
        });
        if (window.EngPortals) window.EngPortals.recordActivityAccuracy(okDnd, act.puzzles.length);
        playSfx('ok');
        markMilestone(theme.id, 'act2');
        if (gainedDnd > 0) showToast('Kelime Sürükleme tamamlandı! +' + gainedDnd + ' Prestij ⭐');
        renderWorkspace();
      });
    }
    const retryBtn = document.getElementById('dnd-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        sess.submitted = false;
        sess.data = {};
        renderWorkspace();
      });
    }
    const nextBtn = document.getElementById('dnd-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        state.activeActivityStep = 3;
        renderWorkspace();
      });
    }
  }

  // Adım 3: Seçenekli Etkinlik
  function renderChoiceActivity(stage, theme) {
    const act = theme.activities.multipleChoice;
    const sess = getActSession(theme.id, 'act3');
    const letters = ['A', 'B', 'C', 'D'];

    const itemsHtml = act.items.map(function (item, qIdx) {
      const chosen = sess.data[qIdx];
      const opts = item.options.map(function (opt, oIdx) {
        let cls = 'q-opt';
        if (sess.submitted) {
          if (oIdx === item.answer) cls += ' is-correct';
          else if (chosen === oIdx) cls += ' is-wrong';
        } else if (chosen === oIdx) {
          cls += ' is-selected';
        }
        return (
          '<button type="button" class="' + cls + '" data-mc-q="' + qIdx + '" data-mc-o="' + oIdx + '"' + (sess.submitted ? ' disabled' : '') + '>' +
            '<span class="q-opt__letter">' + letters[oIdx] + '</span>' +
            '<span>' + escapeHtml(opt) + '</span>' +
          '</button>'
        );
      }).join('');
      return (
        '<div class="q-item">' +
          '<p class="q-item__text">' + (qIdx + 1) + '. ' + escapeHtml(item.q) + '</p>' +
          '<div class="q-options">' + opts + '</div>' +
        '</div>'
      );
    }).join('');

    let reviewHtml = '';
    if (sess.submitted) {
      let okCount = 0;
      const list = act.items.map(function (item, idx) {
        const isOk = sess.data[idx] === item.answer;
        if (isOk) okCount++;
        return (
          '<div class="review-item' + (isOk ? ' review-item--ok' : '') + '">' +
            '<strong>' + (isOk ? '✅ Doğru' : '❌ Yanlış') + ' — Soru ' + (idx + 1) + ':</strong> ' +
            'Doğru cevap: <strong>' + letters[item.answer] + ') ' + escapeHtml(item.options[item.answer]) + '</strong><br>' +
            '<span>Çözüm: ' + escapeHtml(item.explanation) + '</span>' +
          '</div>'
        );
      }).join('');
      reviewHtml =
        '<div class="review-box' + (okCount === act.items.length ? ' review-box--success' : '') + '">' +
          '<strong>Etkinlik 3 Tamamlandı! (' + okCount + ' / ' + act.items.length + ' Doğru)</strong> — Adım 4 (Açık Uçlu Yazma) kilidi açıldı! 🔓' +
          list +
        '</div>';
    }

    stage.innerHTML =
      '<h3>☑️ ' + escapeHtml(act.title) + '</h3>' +
      '<p class="eng-card__lead">' + escapeHtml(act.instruction) + '</p>' +
      itemsHtml +
      '<div class="eng-btn-row">' +
        (!sess.submitted
          ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="mc-check-btn">Kontrol Et ve Adım 4\'ü Aç</button>'
          : '<button type="button" class="bookmark-pill" id="mc-retry-btn">🔄 Tekrar Yap</button>' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="mc-next-btn">Adım 4: Açık Uçlu Etkinliğe Geç &rarr;</button>') +
      '</div>' +
      reviewHtml;

    stage.querySelectorAll('.q-opt[data-mc-q]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sess.data[Number(btn.getAttribute('data-mc-q'))] = Number(btn.getAttribute('data-mc-o'));
        renderWorkspace();
      });
    });

    const checkBtn = document.getElementById('mc-check-btn');
    if (checkBtn) {
      checkBtn.addEventListener('click', function () {
        if (Object.keys(sess.data).length < act.items.length) {
          showToast('Lütfen tüm soruları işaretle!');
          return;
        }
        sess.submitted = true;
        let okMc = 0;
        let gainedMc = 0;
        act.items.forEach(function (item, idx) {
          const mid = 'mc_' + theme.id + '_' + idx;
          if (sess.data[idx] === item.answer) {
            okMc++;
            if (window.EngPortals) gainedMc += window.EngPortals.awardDirectPrestige(mid, false);
          } else {
            recordMistake({
              id: mid,
              source: theme.code + ' • Etkinlik 3 (Seçenekli)',
              q: item.q,
              options: item.options,
              answer: item.answer,
              explanation: item.explanation,
              chosen: sess.data[idx]
            });
          }
        });
        if (window.EngPortals) window.EngPortals.recordActivityAccuracy(okMc, act.items.length);
        playSfx('ok');
        markMilestone(theme.id, 'act3');
        if (gainedMc > 0) showToast('Seçenekli Etkinlik bitti! +' + gainedMc + ' Prestij ⭐');
        renderWorkspace();
      });
    }
    const retryBtn = document.getElementById('mc-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        sess.submitted = false;
        sess.data = {};
        renderWorkspace();
      });
    }
    const nextBtn = document.getElementById('mc-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        state.activeActivityStep = 4;
        renderWorkspace();
      });
    }
  }

  // Adım 4: Açık Uçlu Yazma
  function renderOpenEndedActivity(stage, theme) {
    const act = theme.activities.openEnded;
    const sess = getActSession(theme.id, 'act4');

    const itemsHtml = act.items.map(function (item, idx) {
      const val = sess.data[idx] || '';
      return (
        '<div class="q-item">' +
          '<p class="q-item__text">' + escapeHtml(item.prompt) + '</p>' +
          '<p style="margin:0 0 8px;font-size:0.83rem;color:var(--ink-muted);">💡 ' + escapeHtml(item.hint) + '</p>' +
          '<textarea class="open-textarea" data-oe-idx="' + idx + '" placeholder="İngilizce cümleni buraya yaz..."' + (sess.submitted ? ' disabled' : '') + '>' + escapeHtml(val) + '</textarea>' +
        '</div>'
      );
    }).join('');

    let reviewHtml = '';
    if (sess.submitted) {
      let goodCount = 0;
      const list = act.items.map(function (item, idx) {
        const text = String(sess.data[idx] || '').trim();
        const lower = text.toLowerCase();
        const words = text.split(/\s+/).filter(Boolean);
        const hasKeyword = item.mustIncludeAny.some(function (k) { return lower.includes(k.toLowerCase()); });
        const isOk = words.length >= (item.minWords || 3) && hasKeyword;
        if (isOk) goodCount++;
        return (
          '<div class="review-item' + (isOk ? ' review-item--ok' : '') + '">' +
            '<strong>' + (isOk ? '✅ Harika Cümle!' : '⚠️ Geliştirilebilir') + ' — Madde ' + (idx + 1) + ':</strong><br>' +
            'Örnek Doğru Çözüm: <strong>' + escapeHtml(item.modelAnswer) + '</strong><br>' +
            '<span>Açıklama: ' + escapeHtml(item.explanation) + '</span>' +
          '</div>'
        );
      }).join('');
      reviewHtml =
        '<div class="review-box review-box--success">' +
          '<strong>🎉 Açık Uçlu Etkinlik Tamamlandı! (' + goodCount + ' / ' + act.items.length + ' hedef yapı sağlandı)</strong> — Şimdi 20 Soruluk Konu Sonu Testine geçebilirsin!' +
          list +
        '</div>';
    }

    stage.innerHTML =
      '<h3>📝 ' + escapeHtml(act.title) + '</h3>' +
      '<p class="eng-card__lead">' + escapeHtml(act.instruction) + '</p>' +
      itemsHtml +
      '<div class="eng-btn-row">' +
        (!sess.submitted
          ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="oe-check-btn">Değerlendir ve Örnek Çözümleri Gör</button>'
          : '<button type="button" class="bookmark-pill" id="oe-retry-btn">🔄 Yeniden Yaz</button>' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="oe-to-test-btn">Konu Sonu Testine Geç (20 Soru) &rarr;</button>') +
      '</div>' +
      reviewHtml;

    stage.querySelectorAll('.open-textarea').forEach(function (ta) {
      ta.addEventListener('input', function () {
        sess.data[Number(ta.getAttribute('data-oe-idx'))] = ta.value;
      });
    });

    const checkBtn = document.getElementById('oe-check-btn');
    if (checkBtn) {
      checkBtn.addEventListener('click', function () {
        const allWritten = act.items.every(function (_, idx) {
          return String(sess.data[idx] || '').trim().length >= 5;
        });
        if (!allWritten) {
          showToast('Lütfen ' + act.items.length + ' açık uçlu soruya da en az bir kısa cümle yaz!');
          return;
        }
        sess.submitted = true;
        let okOe = 0;
        let gainedOe = 0;
        act.items.forEach(function (item, idx) {
          const text = String(sess.data[idx] || '').trim();
          const lower = text.toLowerCase();
          const words = text.split(/\s+/).filter(Boolean);
          const hasKeyword = item.mustIncludeAny.some(function (k) { return lower.includes(k.toLowerCase()); });
          if (words.length >= (item.minWords || 3) && hasKeyword) {
            okOe++;
            if (window.EngPortals) gainedOe += window.EngPortals.awardDirectPrestige('oe_' + theme.id + '_' + idx, true);
          }
        });
        if (window.EngPortals) window.EngPortals.recordActivityAccuracy(okOe, act.items.length);
        playSfx('ok');
        markMilestone(theme.id, 'act4');
        if (gainedOe > 0) showToast('Açık Uçlu Etkinlik tamamlandı! +' + gainedOe + ' Prestij ⭐');
        renderWorkspace();
      });
    }
    const retryBtn = document.getElementById('oe-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        sess.submitted = false;
        sess.data = {};
        renderWorkspace();
      });
    }
    const toTestBtn = document.getElementById('oe-to-test-btn');
    if (toTestBtn) {
      toTestBtn.addEventListener('click', function () {
        state.activeTab = 'test';
        renderAll();
      });
    }
  }

  /* ========================================================================
     SEKME 5: 20 SORULUK SÜRELİ KONU SONU TESTİ (15 DK + 4 CAN + ARA VERME)
     ======================================================================== */

  function readPausedQuizzes() {
    try {
      const raw = localStorage.getItem(PAUSED_QUIZ_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function writePausedQuizzes(map) {
    try {
      localStorage.setItem(PAUSED_QUIZ_KEY, JSON.stringify(map));
    } catch (e) {
      // yoksay
    }
  }

  function getPausedQuiz(themeId) {
    const map = readPausedQuizzes();
    const rec = map[themeId];
    if (!rec || typeof rec !== 'object') return null;
    if (!rec.timeLeft || rec.timeLeft <= 0) return null;
    return rec;
  }

  function savePausedQuiz(quizObj) {
    if (!quizObj || !quizObj.themeId || quizObj.status !== 'running') return;
    const map = readPausedQuizzes();
    map[quizObj.themeId] = {
      themeId: quizObj.themeId,
      index: quizObj.index,
      wrongCount: quizObj.wrongCount,
      maxWrong: quizObj.maxWrong || 4,
      timeLeft: Math.max(1, quizObj.timeLeft),
      answers: Array.isArray(quizObj.answers) ? quizObj.answers.slice() : [],
      lastFeedback: quizObj.lastFeedback || null,
      savedAt: new Date().toISOString()
    };
    writePausedQuizzes(map);
  }

  function clearPausedQuiz(themeId) {
    if (!themeId) return;
    const map = readPausedQuizzes();
    if (themeId in map) {
      delete map[themeId];
      writePausedQuizzes(map);
    }
  }

  function stopActiveQuizTimer() {
    if (state.quiz) {
      const wasRunning = state.quiz.status === 'running';
      if (wasRunning) {
        savePausedQuiz(state.quiz);
      }
      if (state.quiz.timerId) {
        clearInterval(state.quiz.timerId);
        state.quiz.timerId = null;
      }
      if (wasRunning) {
        state.quiz = null;
      }
    }
  }

  function pauseAndExitTimedQuiz(theme) {
    if (!state.quiz || state.quiz.status !== 'running') return;
    const savedTime = state.quiz.timeLeft;
    const answeredCount = state.quiz.answers.length;
    savePausedQuiz(state.quiz);
    if (state.quiz.timerId) {
      clearInterval(state.quiz.timerId);
      state.quiz.timerId = null;
    }
    state.quiz = null;
    if (window.EngPortals && theme) {
      window.EngPortals.logActivity('Süreli Test (Ara)', theme.code + ' testine ara verildi (' + answeredCount + ' soru kayıtlı)', 'Kalan: ' + formatMMSS(savedTime));
    }
    showToast('⏸️ Teste ara verildi! Kalan süren (' + formatMMSS(savedTime) + ') ve cevapların kaydedildi.');
    renderWorkspace();
  }

  function formatMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function startTimedQuiz(theme, resumeSaved) {
    if (state.quiz && state.quiz.timerId) {
      clearInterval(state.quiz.timerId);
      state.quiz.timerId = null;
    }
    const paused = resumeSaved ? getPausedQuiz(theme.id) : null;
    if (!paused) {
      clearPausedQuiz(theme.id);
    }

    state.quiz = paused
      ? {
          themeId: theme.id,
          status: 'running',
          index: Math.min(paused.index || 0, Math.max(0, theme.timedTest.length - 1)),
          wrongCount: paused.wrongCount || 0,
          maxWrong: 4,
          timeLeft: Math.max(1, paused.timeLeft),
          answers: Array.isArray(paused.answers) ? paused.answers.slice() : [],
          lastFeedback: paused.lastFeedback || { ok: true, text: '▶️ Kaldığın yerden devam ediyorsun! Kalan süre: ' + formatMMSS(paused.timeLeft) },
          showExplodedReview: false,
          reason: '',
          timerId: null
        }
      : {
          themeId: theme.id,
          status: 'running', // running | exploded | finished
          index: 0,
          wrongCount: 0,
          maxWrong: 4,       // 4. yanlışta (4 can bitince) bomba patlar!
          timeLeft: 900,     // 15 dakika = 900 sn
          answers: [],       // [{ qIdx, chosen, correct, isOk }]
          lastFeedback: null,
          showExplodedReview: false,
          reason: '',
          timerId: null
        };

    savePausedQuiz(state.quiz);

    state.quiz.timerId = setInterval(function () {
      if (!state.quiz || state.quiz.status !== 'running') {
        stopActiveQuizTimer();
        return;
      }
      state.quiz.timeLeft -= 1;
      const timerEl = document.getElementById('quiz-timer-val');
      const timerWrap = document.getElementById('quiz-timer-wrap');
      if (timerEl) timerEl.textContent = formatMMSS(state.quiz.timeLeft);
      if (timerWrap && state.quiz.timeLeft <= 60) {
        timerWrap.classList.add('is-urgent');
      }
      if (state.quiz.timeLeft % 5 === 0 && state.quiz.timeLeft > 0) {
        savePausedQuiz(state.quiz);
      }
      if (state.quiz.timeLeft <= 0) {
        triggerBombExplosion('Süre doldu! 15 dakikanın sonuna geldik ve bomba patladı.');
      }
    }, 1000);

    renderWorkspace();
  }

  function triggerBombExplosion(reasonText) {
    if (state.quiz && state.quiz.timerId) {
      clearInterval(state.quiz.timerId);
      state.quiz.timerId = null;
    }
    if (!state.quiz) return;
    clearPausedQuiz(state.quiz.themeId);
    state.quiz.status = 'exploded';
    state.quiz.reason = reasonText;
    playSfx('boom');
    renderWorkspace();

    // Arena sallama ve parçacık patlaması
    const arena = document.getElementById('quiz-arena');
    const overlay = document.getElementById('explosion-overlay');
    if (arena) {
      arena.classList.remove('is-exploding');
      void arena.offsetWidth;
      arena.classList.add('is-exploding');
    }
    if (overlay) {
      const colors = ['#FFE17D', '#FF9F43', '#FF5733', '#FFF6D6', '#8FA668', '#E74C3C'];
      for (let i = 0; i < 28; i++) {
        const p = document.createElement('span');
        p.className = 'explosion-particle';
        const angle = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.3;
        const dist = 110 + Math.random() * 190;
        p.style.setProperty('--dx', Math.round(Math.cos(angle) * dist) + 'px');
        p.style.setProperty('--dy', Math.round(Math.sin(angle) * dist) + 'px');
        p.style.setProperty('--rot', Math.round((Math.random() - 0.5) * 720) + 'deg');
        p.style.background = colors[i % colors.length];
        overlay.appendChild(p);
      }
    }
  }

  function renderTestTab(ws, theme) {
    const qz = state.quiz && state.quiz.themeId === theme.id ? state.quiz : null;
    const letters = ['A', 'B', 'C', 'D'];

    // Başlangıç ekranı
    if (!qz) {
      const alreadyDone = Boolean(getThemeProgress(theme.id).timedTest);
      const paused = getPausedQuiz(theme.id);
      const qCount = theme.timedTest.length;
      const pausedBannerHtml = paused
        ? '<div class="review-box review-box--success" style="margin-top:0;margin-bottom:14px;">' +
            '<strong>⏸️ Ara Verilmiş Testin Kayıtlı!</strong><br>' +
            'Kaldığın Soru: <strong>' + (Math.min(paused.index + 1, qCount)) + ' / ' + qCount + '</strong> • ' +
            'Cevaplanan: <strong>' + (paused.answers ? paused.answers.length : 0) + '</strong> • ' +
            'Kalan Süre: <strong>' + formatMMSS(paused.timeLeft) + '</strong> • ' +
            'Kalan Can: <strong>' + Math.max(0, 4 - (paused.wrongCount || 0)) + '/4</strong>' +
          '</div>'
        : '';

      ws.innerHTML =
        '<section class="quiz-arena" id="quiz-arena">' +
          '<h3 style="margin-top:0;font-family:var(--font-book);font-size:1.35rem;">💣 Konu Sonu Süreli Test — ' + escapeHtml(theme.code) + '</h3>' +
          '<p class="eng-card__lead">Bu testte <strong>' + qCount + ' çoktan seçmeli soru</strong> ve toplam <strong>15 dakika</strong> süren var. Dikkatli ol: <strong>4 canın</strong> var — 4. yanlışı yaptığında bomba animasyonla patlar! İstersen test sırasında <strong>⏸️ Teste Ara Ver ve Çık</strong> butonuna basıp kaldığın süre ve cevapları kaydedebilirsin.</p>' +
          pausedBannerHtml +
          '<div class="grammar-formula">' +
            '⏱️ Süre: 15:00  •  ❤️ Hak: 4 Can (4. yanlışta patlar!)  •  📝 Soru: ' + qCount + ' Adet  •  ' +
            (alreadyDone ? '✅ Bu testi daha önce geçtin!' : '🎯 Geçince Yıllık İlerleme & Ünvan Barı artar!') +
          '</div>' +
          '<div class="eng-btn-row">' +
            (paused
              ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="start-quiz-btn">▶️ Testi Başlat — Kaldığın Yerden Devam Et (' + formatMMSS(paused.timeLeft) + ')</button>' +
                '<button type="button" class="bookmark-pill" id="start-fresh-quiz-btn">🔄 Baştan Başla (15:00)</button>'
              : '<button type="button" class="bookmark-pill bookmark-pill--accent" id="start-quiz-btn">🚀 Testi Başlat (15:00)</button>') +
            '<button type="button" class="bookmark-pill" id="toggle-sound-btn">' + (state.soundEnabled ? '🔊 Sesler: Açık' : '🔇 Sesler: Kapalı') + '</button>' +
          '</div>' +
        '</section>';

      document.getElementById('start-quiz-btn').addEventListener('click', function () {
        startTimedQuiz(theme, Boolean(paused));
      });
      const freshBtn = document.getElementById('start-fresh-quiz-btn');
      if (freshBtn) {
        freshBtn.addEventListener('click', function () {
          startTimedQuiz(theme, false);
        });
      }
      document.getElementById('toggle-sound-btn').addEventListener('click', function () {
        state.soundEnabled = !state.soundEnabled;
        renderWorkspace();
      });
      return;
    }

    // Canlı test veya patlamış / bitmiş durum
    const total = theme.timedTest.length;
    const livesLeft = Math.max(0, qz.maxWrong - qz.wrongCount);
    const bombStageCls = qz.wrongCount === 1 || qz.wrongCount === 2 ? ' stage-1' : (qz.wrongCount >= 3 ? ' stage-2' : '');

    const heartsHtml = [0, 1, 2, 3].map(function (i) {
      const lost = i >= livesLeft ? ' is-lost' : '';
      return '<span class="bomb-life' + lost + '" aria-hidden="true">❤️</span>';
    }).join('');

    // Test başarıyla bitti!
    if (qz.status === 'finished') {
      const correctNum = qz.answers.filter(function (a) { return a.isOk; }).length;
      const reviewList = qz.answers.map(function (a) {
        const qObj = theme.timedTest[a.qIdx];
        return (
          '<div class="review-item' + (a.isOk ? ' review-item--ok' : '') + '">' +
            '<strong>' + (a.isOk ? '✅ Doğru' : '❌ Yanlış') + ' — Soru ' + (a.qIdx + 1) + ':</strong> ' + escapeHtml(qObj.q) + '<br>' +
            'Senin cevabın: <em>' + letters[a.chosen] + ') ' + escapeHtml(qObj.options[a.chosen]) + '</em> • ' +
            'Doğru cevap: <strong>' + letters[qObj.answer] + ') ' + escapeHtml(qObj.options[qObj.answer]) + '</strong><br>' +
            '<span>Çözüm: ' + escapeHtml(qObj.explanation) + '</span>' +
          '</div>'
        );
      }).join('');

      ws.innerHTML =
        '<section class="quiz-arena">' +
          '<div class="review-box review-box--success" style="margin-top:0;">' +
            '<h3 style="margin:0 0 6px;font-family:var(--font-book);">🏆 Tebrikler! Bomba Patlamadan ' + total + ' Soruluk Testi Bitirdin!</h3>' +
            '<p style="margin:0;">Skorun: <strong>' + correctNum + ' / ' + total + '</strong> • Kalan Süre: <strong>' + formatMMSS(qz.timeLeft) + '</strong> • Kalan Can: <strong>' + livesLeft + '/4</strong></p>' +
          '</div>' +
          '<div class="eng-btn-row">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="quiz-to-vocab-btn">📚 Ünite Kelime Listesi &amp; Etkinliğine Geç &rarr;</button>' +
            '<button type="button" class="bookmark-pill" id="quiz-restart-btn">🔄 Testi Tekrar Çöz</button>' +
            (state.activeThemeIdx < state.themes.length - 1
              ? '<button type="button" class="bookmark-pill" id="quiz-next-theme-btn">Sonraki Temaya Geç &rarr;</button>'
              : '') +
          '</div>' +
          '<div class="review-box" style="margin-top:16px;">' +
            '<strong>📋 Soru Çözümleri ve Doğru Cevaplar:</strong>' +
            reviewList +
          '</div>' +
        '</section>';

      const tvBtn = document.getElementById('quiz-to-vocab-btn');
      if (tvBtn) {
        tvBtn.addEventListener('click', function () {
          state.activeTab = 'vocab';
          renderAll();
        });
      }
      document.getElementById('quiz-restart-btn').addEventListener('click', function () {
        startTimedQuiz(theme, false);
      });
      const ntBtn = document.getElementById('quiz-next-theme-btn');
      if (ntBtn) {
        ntBtn.addEventListener('click', function () {
          const nextTheme = state.themes[state.activeThemeIdx + 1];
          if (nextTheme && window.EngPortals && !window.EngPortals.isThemeUnlocked(nextTheme.number)) {
            showToast('🔒 ' + nextTheme.code + ' açılmadan önce ' + theme.code + ' haftaları ve Kelime Etkinliğini tamamlamalısın!');
            return;
          }
          state.activeThemeIdx += 1;
          state.activeTab = 'lesson';
          state.activeSummaryIdx = 0;
          state.activeActivityStep = getFirstUnlockedActivityStep(state.themes[state.activeThemeIdx].id);
          state.quiz = null;
          renderAll();
        });
      }
      return;
    }

    // Aktif soru görünümü (patladıysa üzerine patlama katmanı veya çözüm ekranı gelir)
    const curQ = theme.timedTest[Math.min(qz.index, total - 1)];
    const optsHtml = curQ.options.map(function (opt, oIdx) {
      return (
        '<button type="button" class="q-opt" data-quiz-opt="' + oIdx + '"' + (qz.status !== 'running' ? ' disabled' : '') + '>' +
          '<span class="q-opt__letter">' + letters[oIdx] + '</span>' +
          '<span>' + escapeHtml(opt) + '</span>' +
        '</button>'
      );
    }).join('');

    let feedbackBanner = '';
    if (qz.lastFeedback && qz.status === 'running') {
      feedbackBanner =
        '<div class="review-box ' + (qz.lastFeedback.ok ? 'review-box--success' : 'review-box--warn') + '" style="margin-top:0;margin-bottom:14px;padding:10px 14px;">' +
          escapeHtml(qz.lastFeedback.text) +
        '</div>';
    }

    let overlayHtml = '';
    if (qz.status === 'exploded' && !qz.showExplodedReview) {
      overlayHtml =
        '<div class="explosion-overlay" id="explosion-overlay">' +
          '<div class="explosion-ring"></div>' +
          '<div class="explosion-ring explosion-ring--2"></div>' +
          '<div style="font-size:3.5rem;position:relative;z-index:2;margin-bottom:4px;">💥💣💥</div>' +
          '<h3 class="explosion-title">BOOM! BOMBA PATLADI!</h3>' +
          '<p class="explosion-sub">' + escapeHtml(qz.reason) + ' Hiç üzülme — yanlışlarının çözümlerine bakıp hemen baştan başlayabilirsin!</p>' +
          '<div class="explosion-actions">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="exploded-restart-btn" style="font-size:0.98rem;">🔄 Baştan Başla</button>' +
            '<button type="button" class="bookmark-pill" id="exploded-review-btn" style="background:#FFFDF7;color:#3A3428;">📖 Yanlışlarımın Çözümlerini Gör</button>' +
          '</div>' +
        '</div>';
    }

    if (qz.status === 'exploded' && qz.showExplodedReview) {
      const wrongItems = qz.answers.filter(function (a) { return !a.isOk; });
      const wrongHtml = wrongItems.length
        ? wrongItems.map(function (a) {
            const qObj = theme.timedTest[a.qIdx];
            return (
              '<div class="review-item">' +
                '<strong>❌ Soru ' + (a.qIdx + 1) + ':</strong> ' + escapeHtml(qObj.q) + '<br>' +
                'Senin cevabın: <em>' + letters[a.chosen] + ') ' + escapeHtml(qObj.options[a.chosen]) + '</em> • ' +
                'Doğru cevap: <strong>' + letters[qObj.answer] + ') ' + escapeHtml(qObj.options[qObj.answer]) + '</strong><br>' +
                '<span>Çözüm: ' + escapeHtml(qObj.explanation) + '</span>' +
              '</div>'
            );
          }).join('')
        : '<p>Henüz yanlış işaretlenen soru yok (süre doldu).</p>';

      ws.innerHTML =
        '<section class="quiz-arena">' +
          '<div class="review-box review-box--warn" style="margin-top:0;">' +
            '<strong>💥 Bomba Patladı — Yanlış Yaptığın Soruların Çözümleri:</strong>' +
            wrongHtml +
          '</div>' +
          '<div class="eng-btn-row">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="exploded-restart-btn">🔄 Şimdi Baştan Başla (15:00)</button>' +
          '</div>' +
        '</section>';

      document.getElementById('exploded-restart-btn').addEventListener('click', function () {
        startTimedQuiz(theme, false);
      });
      return;
    }

    ws.innerHTML =
      '<section class="quiz-arena" id="quiz-arena" style="min-height:360px;">' +
        '<div class="quiz-hud">' +
          '<div><strong>Soru ' + (qz.index + 1) + ' / ' + total + '</strong></div>' +
          '<div class="quiz-timer' + (qz.timeLeft <= 60 ? ' is-urgent' : '') + '" id="quiz-timer-wrap">' +
            '<span aria-hidden="true">⏱️</span><span id="quiz-timer-val">' + formatMMSS(qz.timeLeft) + '</span>' +
          '</div>' +
          '<div class="quiz-bomb-meter" title="4. yanlışta bomba patlar!">' +
            '<div class="bomb-icon-wrap' + bombStageCls + '" aria-hidden="true">💣</div>' +
            '<div class="bomb-lives" aria-label="Kalan can: ' + livesLeft + '">' + heartsHtml + '</div>' +
          '</div>' +
        '</div>' +
        feedbackBanner +
        '<div class="q-item">' +
          '<p class="q-item__text">' + (qz.index + 1) + '. ' + escapeHtml(curQ.q) + '</p>' +
          '<div class="q-options">' + optsHtml + '</div>' +
        '</div>' +
        '<div class="eng-btn-row" style="align-items:center;">' +
          '<button type="button" class="bookmark-pill" id="quiz-pause-exit-btn">⏸️ Teste Ara Ver ve Çık (Kaydet)</button>' +
          '<button type="button" class="mini-action-btn" id="quiz-abort-restart-btn">🔄 Baştan Sıfırla</button>' +
          '<button type="button" class="mini-action-btn" id="quiz-toggle-sfx">' + (state.soundEnabled ? '🔊 Ses Açık' : '🔇 Ses Kapalı') + '</button>' +
        '</div>' +
        overlayHtml +
      '</section>';

    ws.querySelectorAll('.q-opt[data-quiz-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!state.quiz || state.quiz.status !== 'running') return;
        const chosen = Number(btn.getAttribute('data-quiz-opt'));
        const isOk = chosen === curQ.answer;
        state.quiz.answers.push({ qIdx: state.quiz.index, chosen: chosen, correct: curQ.answer, isOk: isOk });

        if (isOk) {
          let gp = 0;
          if (window.EngPortals) {
            gp = window.EngPortals.awardDirectPrestige('test_' + theme.id + '_' + state.quiz.index, false);
            window.EngPortals.recordQuestionAccuracy(1, 1);
            renderGamifyUI(false);
          }
          playSfx('ok');
          state.quiz.lastFeedback = { ok: true, text: '✅ Soru ' + (state.quiz.index + 1) + ' doğru!' + (gp ? ' (+' + gp + ' Prestij ⭐)' : '') };
        } else {
          if (window.EngPortals) window.EngPortals.recordQuestionAccuracy(0, 1);
          recordMistake({
            id: 'test_' + theme.id + '_' + state.quiz.index,
            source: theme.code + ' • Süreli Test',
            q: curQ.q,
            options: curQ.options,
            answer: curQ.answer,
            explanation: curQ.explanation,
            chosen: chosen
          });
          state.quiz.wrongCount += 1;
          if (state.quiz.wrongCount >= state.quiz.maxWrong) {
            triggerBombExplosion('4. yanlışı yaptın ve 4 canın bitti! Bomba patladı.');
            return;
          }
          playSfx('wrong');
          state.quiz.lastFeedback = {
            ok: false,
            text: '⚠️ Dikkat! Yanlış cevap (' + state.quiz.wrongCount + '/4 yanlış). Soru Hata Kutusuna eklendi!'
          };
        }

        if (state.quiz.index + 1 >= total) {
          if (state.quiz.timerId) {
            clearInterval(state.quiz.timerId);
            state.quiz.timerId = null;
          }
          clearPausedQuiz(theme.id);
          state.quiz.status = 'finished';
          markMilestone(theme.id, 'timedTest');
          renderWorkspace();
        } else {
          state.quiz.index += 1;
          savePausedQuiz(state.quiz);
          renderWorkspace();
        }
      });
    });

    const pauseExitBtn = document.getElementById('quiz-pause-exit-btn');
    if (pauseExitBtn) {
      pauseExitBtn.addEventListener('click', function () {
        pauseAndExitTimedQuiz(theme);
      });
    }
    const restartExploded = document.getElementById('exploded-restart-btn');
    if (restartExploded) {
      restartExploded.addEventListener('click', function () { startTimedQuiz(theme, false); });
    }
    const reviewExploded = document.getElementById('exploded-review-btn');
    if (reviewExploded) {
      reviewExploded.addEventListener('click', function () {
        state.quiz.showExplodedReview = true;
        renderWorkspace();
      });
    }
    const abortBtn = document.getElementById('quiz-abort-restart-btn');
    if (abortBtn) {
      abortBtn.addEventListener('click', function () { startTimedQuiz(theme, false); });
    }
    const sfxBtn = document.getElementById('quiz-toggle-sfx');
    if (sfxBtn) {
      sfxBtn.addEventListener('click', function () {
        state.soundEnabled = !state.soundEnabled;
        renderWorkspace();
      });
    }
  }

  /* ========================================================================
     NOT DEFTERİ ÇEKMECESİ (AsiesDB.notes 'eng' ile Canlı Bağlantılı)
     ======================================================================== */

  function quickSaveWordToNotes(word, tr, ex) {
    if (!window.AsiesDB) return;
    const t = getActiveTheme();
    window.AsiesDB.notes.save('eng', {
      title: 'Kelime: ' + word + ' (' + tr + ')',
      content: word + ' = ' + tr + (ex ? '\nÖrnek: ' + ex : ''),
      meta: { unit: t ? (t.code + ': ' + t.trTitle) : 'Genel', type: 'Kelime' }
    });
    refreshNotesUI();
    showToast('"' + word + '" İngilizce Not Defterine eklendi! 📓');
  }

  function refreshNotesUI() {
    if (!window.AsiesDB) return;
    const list = window.AsiesDB.notes.list('eng');
    const badge = document.getElementById('eng-notes-count');
    if (badge) badge.textContent = String(list.length);

    const listEl = document.getElementById('drawer-notes-list');
    if (!listEl) return;
    if (!list.length) {
      listEl.innerHTML = '<p style="text-align:center;color:var(--ink-muted);font-size:0.88rem;padding:18px 8px;">Henüz kayıtlı İngilizce notun yok. Yukarıdan yeni not ekleyebilir veya paragraftaki kelimeleri tek tıkla kaydedebilirsin!</p>';
      return;
    }

    listEl.innerHTML = list.map(function (n) {
      const unitLabel = (n.meta && n.meta.unit) ? n.meta.unit : 'İngilizce Notu';
      const dateStr = n.updatedAt ? new Date(n.updatedAt).toLocaleDateString('tr-TR') : '';
      return (
        '<div class="note-card">' +
          '<div class="note-card__top">' +
            '<span class="note-card__title">' + escapeHtml(n.title || 'Başlıksız Not') + '</span>' +
            '<button type="button" class="mini-action-btn" data-del-note="' + escapeHtml(n.id) + '" title="Notu sil">🗑️</button>' +
          '</div>' +
          '<div class="note-card__meta">' + escapeHtml(unitLabel) + (dateStr ? ' • ' + dateStr : '') + '</div>' +
          '<p class="note-card__body">' + escapeHtml(n.content || '') + '</p>' +
        '</div>'
      );
    }).join('');

    listEl.querySelectorAll('[data-del-note]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-del-note');
        window.AsiesDB.notes.remove('eng', id);
        refreshNotesUI();
        showToast('Not silindi.');
      });
    });
  }

  function initNotesDrawer() {
    const openBtn = document.getElementById('open-notes-drawer-btn');
    const closeBtn = document.getElementById('close-notes-drawer-btn');
    const backdrop = document.getElementById('notes-drawer-backdrop');
    const drawer = document.getElementById('notes-drawer');
    const form = document.getElementById('drawer-note-form');
    const unitSelect = document.getElementById('drawer-note-unit');

    if (unitSelect) {
      unitSelect.innerHTML = state.themes.map(function (t) {
        return '<option value="' + escapeHtml(t.code + ': ' + t.trTitle) + '">' + escapeHtml(t.code + ' — ' + t.trTitle) + '</option>';
      }).join('') + '<option value="Genel İngilizce">Genel İngilizce</option>';
    }

    function openDrawer() {
      if (unitSelect) {
        const active = getActiveTheme();
        if (active) unitSelect.value = active.code + ': ' + active.trTitle;
      }
      refreshNotesUI();
      if (backdrop) backdrop.hidden = false;
      if (drawer) drawer.hidden = false;
    }

    function closeDrawer() {
      if (backdrop) backdrop.hidden = true;
      if (drawer) drawer.hidden = true;
    }

    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (drawer && !drawer.hidden) {
          closeDrawer();
        }
        const pop = document.getElementById('word-popover');
        if (pop && !pop.hidden) {
          pop.hidden = true;
        }
      }
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!window.AsiesDB) return;
        const titleEl = document.getElementById('drawer-note-title');
        const contentEl = document.getElementById('drawer-note-content');
        const titleVal = titleEl.value.trim();
        const contentVal = contentEl.value.trim();
        window.AsiesDB.notes.save('eng', {
          title: titleVal,
          content: contentVal,
          meta: { unit: unitSelect ? unitSelect.value : 'Genel İngilizce', type: 'Ders Notu' }
        });
        if (window.EngPortals) {
          window.EngPortals.logActivity('Not Defteri', '"' + titleVal + '" notu kaydedildi', '📓');
        }
        titleEl.value = '';
        contentEl.value = '';
        refreshNotesUI();
        showToast('Notun kaydedildi ve ana menüyle senkronlandı! 📓');
      });
    }

    // Başka sekmeden (engnotes.html) değişiklik olursa canlı senkronla
    window.addEventListener('storage', function () {
      refreshNotesUI();
    });
  }

  /* ========================================================================
     SEKME 6: 36 HAFTALIK DERS VE ÇALIŞMA PLANI (ROADMAP)
     ======================================================================== */

  function isSealEarned(seal) {
    const themeWeeks = state.weeks.filter(function (w) { return w.themeId === seal.themeId; });
    if (!themeWeeks.length) return false;
    return Boolean(state.weeksDone[seal.sealWeek]) || themeWeeks.every(function (w) { return Boolean(state.weeksDone[w.week]); });
  }

  function renderRoadmapTab(ws) {
    if (!state.weeks.length) {
      ws.innerHTML = '<section class="eng-card"><p>36 haftalık çalışma planı verisi yüklenemedi.</p></section>';
      return;
    }

    const totalWeeks = state.weeks.length;
    const doneWeeks = countWeeksDone();
    const pct = Math.round((doneWeeks / totalWeeks) * 100);
    const activeTheme = getActiveTheme();

    const filteredWeeks = state.weeks.filter(function (w) {
      if (state.weekFilter === 'term1') return w.term === 1;
      if (state.weekFilter === 'term2') return w.term === 2;
      if (state.weekFilter === 'theme' && activeTheme) return w.themeId === activeTheme.id;
      if (state.weekFilter === 'special') return w.badgeType !== 'normal';
      return true;
    });

    const curWeek = state.weeks.find(function (w) { return w.week === state.activeWeek; }) || filteredWeeks[0] || state.weeks[0];
    state.activeWeek = curWeek.week;
    const curWeekDone = Boolean(state.weeksDone[curWeek.week]);
    const linkedThemeIdx = state.themes.findIndex(function (t) { return t.id === curWeek.themeId; });
    const linkedTheme = linkedThemeIdx >= 0 ? state.themes[linkedThemeIdx] : null;

    if (!state.weekQuizState[curWeek.week]) {
      state.weekQuizState[curWeek.week] = { answers: {}, submitted: false };
    }
    const wqState = state.weekQuizState[curWeek.week];

    const sealsHtml = state.seals.map(function (s) {
      const earned = isSealEarned(s);
      return (
        '<div class="roadmap-seal' + (earned ? ' is-earned' : '') + '" title="' + escapeHtml(s.motto) + '">' +
          '<span class="roadmap-seal__icon" aria-hidden="true">' + s.icon + '</span>' +
          '<div>' +
            '<span class="roadmap-seal__name">' + escapeHtml(s.name) + '</span>' +
            '<span class="roadmap-seal__meta">' + (earned ? '✅ Kazanıldı' : s.sealWeek + '. Hafta Hedefi') + '</span>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    const filters = [
      { id: 'all', label: 'Tümü (36 Hafta)' },
      { id: 'term1', label: '1. Dönem (1–18)' },
      { id: 'term2', label: '2. Dönem (19–36)' },
      { id: 'theme', label: activeTheme ? ('Aktif Tema (' + activeTheme.code + ')') : 'Aktif Tema' },
      { id: 'special', label: '⭐ Yazılı, Ara Tatil & Mühürler' }
    ];

    const filtersHtml = filters.map(function (f) {
      return '<button type="button" class="summary-pill' + (state.weekFilter === f.id ? ' is-active' : '') + '" data-week-filter="' + f.id + '">' + escapeHtml(f.label) + '</button>';
    }).join('');

    const gridHtml = filteredWeeks.map(function (w) {
      const isDone = Boolean(state.weeksDone[w.week]);
      const isUnlocked = !window.EngPortals || window.EngPortals.isWeekUnlockedByVocab(w);
      const isActive = w.week === curWeek.week;
      const typeCls = (w.badgeType === 'exam' ? ' is-exam' : (w.badgeType === 'seal' ? ' is-seal' : '')) + (!isUnlocked ? ' is-locked-week' : '');
      const statusIcon = !isUnlocked ? '🔒' : (isDone ? '✅' : (w.badgeType === 'exam' ? '📝' : (w.badgeType === 'seal' ? '🏅' : (w.badgeType === 'break' ? '🌿' : '•'))));
      return (
        '<button type="button" class="week-tile' + (isActive ? ' is-active' : '') + (isDone ? ' is-done' : '') + typeCls + '" data-select-week="' + w.week + '">' +
          '<span class="week-tile__top"><span>' + w.week + '. Hafta</span><span>' + statusIcon + '</span></span>' +
          '<span class="week-tile__title">' + escapeHtml(w.title) + '</span>' +
          '<span class="week-tile__tag">T' + w.themeNumber + ' • ' + (!isUnlocked ? 'Kilitli' : escapeHtml(w.badge)) + '</span>' +
        '</button>'
      );
    }).join('');

    const curWeekUnlocked = !window.EngPortals || window.EngPortals.isWeekUnlockedByVocab(curWeek);
    const badgeExtraCls = curWeek.badgeType === 'exam'
      ? ' week-badge--exam'
      : (curWeek.badgeType === 'seal' ? ' week-badge--seal' : (curWeek.badgeType === 'break' ? ' week-badge--break' : ''));

    const tasksArr = curWeek.tasks || (curWeek.goals || []).map(function (g, i) {
      return { id: 'w' + curWeek.week + '_t' + (i + 1), text: g, isNotebook: false };
    });
    const tasksHtml = tasksArr.map(function (task) {
      const checked = window.EngPortals && window.EngPortals.isTaskDone(task.id);
      return (
        '<div class="week-task-item' + (checked ? ' is-checked' : '') + '">' +
          '<label class="week-task-item__label">' +
            '<input type="checkbox" data-task-check="' + escapeHtml(task.id) + '" data-task-text="' + escapeHtml(task.text) + '"' + (checked ? ' checked' : '') + '>' +
            '<span>' + escapeHtml(task.text) + '</span>' +
          '</label>' +
          (task.isNotebook
            ? '<button type="button" class="mini-action-btn" data-task-write="' + escapeHtml(curWeek.week + '. Hafta — ' + curWeek.title) + '">✍️ Defterde Yaz</button>'
            : '') +
        '</div>'
      );
    }).join('');

    const wordsHtml = (curWeek.words || []).map(function (item, idx) {
      const inBox = window.EngPortals && window.EngPortals.isInWordBox(item.word);
      return (
        '<div class="week-word-pill">' +
          '<strong>' + escapeHtml(item.word) + '</strong>' +
          '<span>— ' + escapeHtml(item.tr) + '</span>' +
          '<button type="button" class="mini-action-btn" data-w-speak="' + idx + '" title="Dinle">🔊</button>' +
          '<button type="button" class="mini-action-btn' + (inBox ? ' is-saved' : '') + '" data-w-box="' + idx + '" title="Kelime Kutusuna Ekle">' + (inBox ? '📦 ✓' : '📦') + '</button>' +
          '<button type="button" class="mini-action-btn" data-w-note="' + idx + '" title="Not Defterine Ekle">📓</button>' +
        '</div>'
      );
    }).join('');

    const letters = ['A', 'B', 'C', 'D'];
    const quizHtml = (curWeek.miniCheck || []).map(function (qItem, qIdx) {
      const chosen = wqState.answers[qIdx];
      const optsHtml = qItem.options.map(function (opt, oIdx) {
        let cls = 'q-opt';
        if (wqState.submitted) {
          if (oIdx === qItem.answer) cls += ' is-correct';
          else if (chosen === oIdx) cls += ' is-wrong';
        } else if (chosen === oIdx) {
          cls += ' is-selected';
        }
        return (
          '<button type="button" class="' + cls + '" data-wq="' + qIdx + '" data-wo="' + oIdx + '"' + (wqState.submitted ? ' disabled' : '') + '>' +
            '<span class="q-opt__letter">' + letters[oIdx] + '</span>' +
            '<span>' + escapeHtml(opt) + '</span>' +
          '</button>'
        );
      }).join('');

      return (
        '<div class="q-item">' +
          '<p class="q-item__text">' + (qIdx + 1) + '. ' + escapeHtml(qItem.q) + '</p>' +
          '<div class="q-options">' + optsHtml + '</div>' +
        '</div>'
      );
    }).join('');

    let reviewHtml = '';
    if (wqState.submitted) {
      let correctCount = 0;
      const itemsHtml = curWeek.miniCheck.map(function (qItem, qIdx) {
        const ok = wqState.answers[qIdx] === qItem.answer;
        if (ok) correctCount += 1;
        return (
          '<div class="review-item' + (ok ? ' review-item--ok' : '') + '">' +
            '<strong>' + (ok ? '✅ Doğru' : '❌ Yanlış') + ' — Soru ' + (qIdx + 1) + ':</strong> ' +
            'Doğru cevap: <strong>' + letters[qItem.answer] + ') ' + escapeHtml(qItem.options[qItem.answer]) + '</strong>. ' +
            escapeHtml(qItem.explain) +
          '</div>'
        );
      }).join('');
      const allOk = correctCount === curWeek.miniCheck.length;
      reviewHtml =
        '<div class="review-box ' + (allOk ? 'review-box--success' : 'review-box--warn') + '">' +
          '<strong>' + (allOk
            ? '🎉 Mükemmel! ' + curWeek.week + '. Hafta kontrolünü ' + curWeek.miniCheck.length + '/' + curWeek.miniCheck.length + ' geçtin ve hafta tamamlandı olarak işaretlendi!'
            : 'Sonuç: ' + correctCount + ' / ' + curWeek.miniCheck.length + ' doğru. Yanlışların Hata Kutusuna eklendi; çözümleri inceleyip tekrar deneyebilirsin.') +
          '</strong>' +
          itemsHtml +
        '</div>';
    }

    const tabNames = {
      lesson: 'Konu Anlatımına Git',
      summary: 'Özet & Kelimelere Git',
      paragraph: 'Paragraf & Hikâyeye Git',
      activities: 'Etkinliklere Git',
      test: '20 Soruluk Süreli Teste Git'
    };

    const examBlockHtml = (curWeekUnlocked && window.EngPortals) ? window.EngPortals.getExamBlockHtml(curWeek.week) : '';
    const prevThemeNum = curWeek.themeNumber - 1;
    const lockReasons = [];
    if (curWeek.week > 1 && !state.weeksDone[curWeek.week - 1]) {
      lockReasons.push('Önce <strong>' + (curWeek.week - 1) + '. Hafta</strong> tamamlanmalı.');
    }
    if (prevThemeNum >= 1 && window.EngPortals && !window.EngPortals.isThemeUnlocked(curWeek.themeNumber)) {
      window.EngPortals.getUnitMissingReasons(prevThemeNum).forEach(function (r) {
        lockReasons.push(escapeHtml(r) + ' tamamlanmalı.');
      });
    }
    const lockedNoticeHtml =
      '<div class="review-box review-box--warn" style="margin-top:0;">' +
        '<h4 style="margin:0 0 6px;font-family:var(--font-book);">🔒 ' + curWeek.week + '. Hafta Henüz Kilitli!</h4>' +
        '<p style="margin:0 0 8px;">Bu haftanın içeriklerine geçebilmek için aşağıdaki adımları tamamlamalısın:</p>' +
        '<ul style="margin:0 0 12px;padding-left:20px;">' + lockReasons.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>' +
        '<div class="eng-btn-row" style="margin-top:0;">' +
          (curWeek.week > 1 && !state.weeksDone[curWeek.week - 1]
            ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="unlock-prev-week-btn">&larr; ' + (curWeek.week - 1) + '. Haftaya Git</button>'
            : '') +
          (prevThemeNum >= 1 && window.EngPortals && !window.EngPortals.isThemeUnlocked(curWeek.themeNumber)
            ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="unlock-prev-vocab-btn">🧩 THEME ' + prevThemeNum + ' Kelime Etkinliğine Git &rarr;</button>'
            : '') +
          '<button type="button" class="bookmark-pill" id="unlock-free-mode-btn">🔓 Serbest Gezinme Modunu Aç</button>' +
        '</div>' +
      '</div>';

    const detailInnerHtml = !curWeekUnlocked
      ? lockedNoticeHtml
      : (
        examBlockHtml +
        '<div class="grammar-tip" style="margin-bottom:16px;">💡 <strong>Altın Hatırlatma:</strong> ' + escapeHtml(curWeek.remember) + '</div>' +
        '<h4 style="margin:0 0 8px;font-family:var(--font-book);color:var(--nature-moss);">🎯 Bu Haftanın Çalışma Görevleri (' + tasksArr.length + ' Görev — İşaretleyerek Takip Et)</h4>' +
        '<div class="week-task-list">' + tasksHtml + '</div>' +
        '<h4 style="margin:0 0 6px;font-family:var(--font-book);color:var(--nature-moss);">🔤 Haftanın Hedef Kelimeleri</h4>' +
        '<div class="week-word-chips">' + wordsHtml + '</div>' +
        '<div class="eng-btn-row" style="margin-top:4px;margin-bottom:20px;">' +
          (linkedThemeIdx >= 0
            ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="week-jump-theme-btn">📖 ' + escapeHtml(linkedTheme.code) + ' — ' + escapeHtml(tabNames[curWeek.actionTab] || 'Derse Git') + ' &rarr;</button>'
            : '') +
          '<button type="button" class="bookmark-pill" id="week-toggle-done-btn">' + (curWeekDone ? '↩️ Tamamlandı İşaretini Kaldır' : '✅ Bu Haftayı Tamamlandı İşaretle') + '</button>' +
        '</div>' +
        '<div style="padding-top:16px;border-top:1.5px dashed var(--eng-border);">' +
          '<h3>⚡ ' + curWeek.week + '. Hafta Hızlı Kontrol (' + curWeek.miniCheck.length + ' Soru)</h3>' +
          '<p class="eng-card__lead">En az ' + Math.ceil(curWeek.miniCheck.length * 0.7) + '/' + curWeek.miniCheck.length + ' doğru yanıtla; haftan otomatik tamamlandı olarak kaydedilsin, Prestij ve Ünvan Barın dolsun!</p>' +
          quizHtml +
          '<div class="eng-btn-row">' +
            (!wqState.submitted
              ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="week-quiz-submit">Cevapları Kontrol Et</button>'
              : '<button type="button" class="bookmark-pill" id="week-quiz-retry">Tekrar Çöz</button>') +
          '</div>' +
          reviewHtml +
        '</div>'
      );

    ws.innerHTML =
      '<section class="eng-card">' +
        '<div class="roadmap-head">' +
          '<div>' +
            '<h3>📅 6. Sınıf İngilizce — 36 Haftalık Ders &amp; Çalışma Planı</h3>' +
            '<p class="eng-card__lead" style="margin-bottom:0;">1. Dönem (Hafta 1–18: Theme 1–4) ve 2. Dönem (Hafta 19–36: Theme 5–8) boyunca adım adım ilerle, yazılı provalarını çöz ve 8 mührü topla!</p>' +
          '</div>' +
          '<div class="roadmap-progress-wrap">' +
            '<div class="eng-progress-box__row">' +
              '<span>Haftalık Plan (' + doneWeeks + ' / ' + totalWeeks + ' hafta)</span>' +
              '<span class="eng-progress-box__pct">%' + pct + '</span>' +
            '</div>' +
            '<div class="eng-progress-track">' +
              '<div class="eng-progress-fill" style="width:' + pct + '%"></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="roadmap-seals">' + sealsHtml + '</div>' +
        '<div class="roadmap-filters">' + filtersHtml + '</div>' +
        '<div class="roadmap-grid">' + gridHtml + '</div>' +
      '</section>' +

      '<section class="eng-card" id="week-detail-card">' +
        '<div class="week-detail__top">' +
          '<div>' +
            '<div class="unit-hero__meta">' +
              '<span class="unit-badge">' + curWeek.week + '. HAFTA • ' + curWeek.term + '. DÖNEM</span>' +
              '<span class="unit-badge' + badgeExtraCls + '">' + escapeHtml(curWeek.badge) + '</span>' +
              '<span class="unit-badge unit-badge--gold">⏱️ ' + escapeHtml(curWeek.duration) + '</span>' +
              (curWeekDone ? '<span class="unit-badge" style="background:var(--eng-success-soft);border-color:var(--eng-success);color:var(--eng-success);">✅ Tamamlandı</span>' : '') +
            '</div>' +
            '<h3 style="margin-top:6px;">' + (linkedTheme ? linkedTheme.icon + ' ' : '') + escapeHtml(curWeek.title) + '</h3>' +
            '<p class="eng-card__lead" style="margin-bottom:0;"><strong>Odak Konu:</strong> ' + escapeHtml(curWeek.focus) + (linkedTheme ? (' • <em>' + escapeHtml(linkedTheme.code + ': ' + linkedTheme.trTitle) + '</em>') : '') + '</p>' +
          '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            '<button type="button" class="mini-action-btn" id="week-prev-btn"' + (curWeek.week <= 1 ? ' disabled' : '') + '>&larr; Önceki Hafta</button>' +
            '<button type="button" class="mini-action-btn" id="week-next-btn"' + (curWeek.week >= totalWeeks ? ' disabled' : '') + '>Sonraki Hafta &rarr;</button>' +
          '</div>' +
        '</div>' +
        detailInnerHtml +
      '</section>';

    // Kilitli hafta → önceki hafta / önceki ünite Kelime Etkinliği / Serbest Gezinme
    const unlockPrevWeekBtn = document.getElementById('unlock-prev-week-btn');
    if (unlockPrevWeekBtn && curWeek.week > 1) {
      unlockPrevWeekBtn.addEventListener('click', function () {
        state.activeWeek = curWeek.week - 1;
        renderWorkspace();
      });
    }
    const unlockFreeBtn = document.getElementById('unlock-free-mode-btn');
    if (unlockFreeBtn) {
      unlockFreeBtn.addEventListener('click', function () {
        toggleFreeExplore(true);
      });
    }
    const unlockVocabBtn = document.getElementById('unlock-prev-vocab-btn');
    if (unlockVocabBtn && prevThemeNum >= 1) {
      unlockVocabBtn.addEventListener('click', function () {
        const pIdx = state.themes.findIndex(function (t) { return t.number === prevThemeNum; });
        if (pIdx >= 0) {
          state.activeThemeIdx = pIdx;
          state.activeTab = 'vocab';
          renderAll();
        }
      });
    }

    // Yazılı provası olaylarını bağla
    if (curWeekUnlocked && window.EngPortals) {
      window.EngPortals.bindExamEvents(ws, curWeek.week);
    }

    // Haftalık görev checkbox'ları ve "Defterde Yaz" kısa yolu
    ws.querySelectorAll('[data-task-check]').forEach(function (chk) {
      chk.addEventListener('change', function () {
        if (window.EngPortals) {
          window.EngPortals.toggleTaskDone(chk.getAttribute('data-task-check'), chk.getAttribute('data-task-text') || '');
        }
      });
    });
    ws.querySelectorAll('[data-task-write]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const titleInput = document.getElementById('drawer-note-title');
        const unitSel = document.getElementById('drawer-note-unit');
        const openNotesBtn = document.getElementById('open-notes-drawer-btn');
        if (openNotesBtn) openNotesBtn.click();
        if (titleInput) {
          titleInput.value = btn.getAttribute('data-task-write');
          titleInput.focus();
        }
        if (unitSel && linkedTheme) {
          unitSel.value = linkedTheme.code + ': ' + linkedTheme.trTitle;
        }
      });
    });

    // Haftanın kelimelerini Kelime Kutusuna ekle
    ws.querySelectorAll('[data-w-box]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const wObj = curWeek.words[Number(btn.getAttribute('data-w-box'))];
        if (wObj && window.EngPortals) {
          if (window.EngPortals.isInWordBox(wObj.word)) {
            window.EngPortals.removeFromWordBox(wObj.word);
          } else {
            window.EngPortals.addToWordBox({
              word: wObj.word,
              tr: wObj.tr,
              source: curWeek.week + '. Hafta (' + (linkedTheme ? linkedTheme.code : 'İngilizce') + ')'
            });
          }
          renderWorkspace();
        }
      });
    });

    // Filtre düğmeleri
    ws.querySelectorAll('[data-week-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.weekFilter = btn.getAttribute('data-week-filter');
        const nextList = state.weeks.filter(function (w) {
          if (state.weekFilter === 'term1') return w.term === 1;
          if (state.weekFilter === 'term2') return w.term === 2;
          if (state.weekFilter === 'theme' && activeTheme) return w.themeId === activeTheme.id;
          if (state.weekFilter === 'special') return w.badgeType !== 'normal';
          return true;
        });
        if (nextList.length && !nextList.some(function (w) { return w.week === state.activeWeek; })) {
          state.activeWeek = nextList[0].week;
        }
        renderWorkspace();
      });
    });

    // Hafta seçimi
    ws.querySelectorAll('[data-select-week]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeWeek = Number(btn.getAttribute('data-select-week'));
        renderWorkspace();
        const detail = document.getElementById('week-detail-card');
        if (detail) detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });

    const prevBtn = document.getElementById('week-prev-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (state.activeWeek > 1) {
          state.activeWeek -= 1;
          renderWorkspace();
        }
      });
    }
    const nextBtn = document.getElementById('week-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (state.activeWeek < totalWeeks) {
          state.activeWeek += 1;
          renderWorkspace();
        }
      });
    }

    // Haftanın kelimelerini dinle / not defterine ekle
    ws.querySelectorAll('[data-w-speak]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const wObj = curWeek.words[Number(btn.getAttribute('data-w-speak'))];
        if (wObj) speakEnglish(wObj.word);
      });
    });
    ws.querySelectorAll('[data-w-note]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const wObj = curWeek.words[Number(btn.getAttribute('data-w-note'))];
        if (wObj) quickSaveWordToNotes(wObj.word, wObj.tr, curWeek.week + '. Hafta Hedef Kelimesi — ' + curWeek.title);
      });
    });

    // İlgili temaya hızlı geçiş
    const jumpThemeBtn = document.getElementById('week-jump-theme-btn');
    if (jumpThemeBtn && linkedThemeIdx >= 0) {
      jumpThemeBtn.addEventListener('click', function () {
        stopActiveQuizTimer();
        state.activeThemeIdx = linkedThemeIdx;
        state.activeTab = curWeek.actionTab || 'lesson';
        state.activeSummaryIdx = 0;
        state.activeActivityStep = getFirstUnlockedActivityStep(state.themes[linkedThemeIdx].id);
        renderAll();
      });
    }

    // Manuel tamamlandı aç/kapat
    const toggleDoneBtn = document.getElementById('week-toggle-done-btn');
    if (toggleDoneBtn) {
      toggleDoneBtn.addEventListener('click', function () {
        if (state.weeksDone[curWeek.week]) {
          delete state.weeksDone[curWeek.week];
          showToast(curWeek.week + '. hafta tamamlandı işareti kaldırıldı.');
        } else {
          state.weeksDone[curWeek.week] = true;
          playSfx('ok');
          showToast(curWeek.week + '. hafta tamamlandı olarak işaretlendi! 🎉');
        }
        saveWeeksDone();
        renderThemeStrip();
        renderProgressUI();
        renderGamifyUI(true);
        renderWorkspace();
      });
    }

    // Haftalık 10 soruluk hızlı kontrol
    ws.querySelectorAll('[data-wq]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (wqState.submitted) return;
        const qi = Number(btn.getAttribute('data-wq'));
        const oi = Number(btn.getAttribute('data-wo'));
        wqState.answers[qi] = oi;
        renderWorkspace();
      });
    });

    const wSubmit = document.getElementById('week-quiz-submit');
    if (wSubmit) {
      wSubmit.addEventListener('click', function () {
        if (Object.keys(wqState.answers).length < curWeek.miniCheck.length) {
          showToast('Lütfen önce tüm ' + curWeek.miniCheck.length + ' soruyu işaretle.');
          return;
        }
        wqState.submitted = true;
        let okN = 0;
        let gainedW = 0;
        curWeek.miniCheck.forEach(function (qItem, qIdx) {
          const wqid = 'week_' + curWeek.week + '_' + qIdx;
          if (wqState.answers[qIdx] === qItem.answer) {
            okN++;
            if (window.EngPortals) gainedW += window.EngPortals.awardDirectPrestige(wqid, false);
          } else {
            recordMistake({
              id: wqid,
              source: curWeek.week + '. Hafta Kontrolü',
              q: qItem.q,
              options: qItem.options,
              answer: qItem.answer,
              explanation: qItem.explain,
              chosen: wqState.answers[qIdx]
            });
          }
        });
        if (window.EngPortals) window.EngPortals.recordQuestionAccuracy(okN, curWeek.miniCheck.length);
        const passScore = Math.ceil(curWeek.miniCheck.length * 0.7);
        const passedWeek = okN >= passScore;
        if (passedWeek) {
          state.weeksDone[curWeek.week] = true;
          saveWeeksDone();
          if (window.EngPortals) {
            window.EngPortals.logActivity('Hafta Kontrolü', curWeek.week + '. Hafta Hızlı Kontrolü (' + curWeek.miniCheck.length + ' soru) geçildi', okN + '/' + curWeek.miniCheck.length + (gainedW ? ' (+' + gainedW + 'P)' : ''));
          }
          playSfx('ok');
          renderThemeStrip();
          renderProgressUI();
          renderGamifyUI(true);
          if (window.EngPopQuiz && window.EngPopQuiz.checkAutoTrigger) {
            window.EngPopQuiz.checkAutoTrigger();
          }
          showToast('Harika! ' + curWeek.week + '. Hafta tamamlandı (' + okN + '/' + curWeek.miniCheck.length + ')!' + (gainedW ? ' +' + gainedW + ' Prestij ⭐' : ' 🎉'));
        } else {
          playSfx('wrong');
          showToast('Haftayı geçmek için en az ' + passScore + '/' + curWeek.miniCheck.length + ' doğru yapmalısın (' + okN + '/' + curWeek.miniCheck.length + ').');
          renderGamifyUI(false);
        }
        renderWorkspace();
      });
    }

    const wRetry = document.getElementById('week-quiz-retry');
    if (wRetry) {
      wRetry.addEventListener('click', function () {
        state.weekQuizState[curWeek.week] = { answers: {}, submitted: false };
        renderWorkspace();
      });
    }
  }

  /* ========================================================================
     HATA KUTUSU, ÜNVAN YOLCULUĞU & ANA SİTE SES/MELODİ ENTEGRASYONU
     ======================================================================== */

  function renderMistakesUI() {
    const countBadge = document.getElementById('eng-mistakes-count');
    const summaryEl = document.getElementById('mistakes-summary-text');
    const listEl = document.getElementById('mistakes-list');
    const clearAllBtn = document.getElementById('clear-all-mistakes-btn');
    const count = state.mistakes.length;

    if (countBadge) countBadge.textContent = String(count);
    if (summaryEl) summaryEl.textContent = count + ' kayıtlı hata';
    if (clearAllBtn) clearAllBtn.hidden = count === 0;
    if (!listEl) return;

    if (!count) {
      listEl.innerHTML =
        '<div class="mistake-empty">' +
          '<div style="font-size:2rem;margin-bottom:6px;">🎉</div>' +
          '<strong>Hata Kutun tertemiz!</strong><br>' +
          'Alıştırmalarda veya testlerde yanlış yaptığın sorular otomatik buraya eklenir.' +
        '</div>';
      return;
    }

    const letters = ['A', 'B', 'C', 'D'];
    listEl.innerHTML = state.mistakes.map(function (m) {
      const tried = state.mistakeTries[m.id];
      const hasTried = tried !== undefined;
      const isSolved = hasTried && tried === m.answer;

      const optsHtml = m.options.map(function (opt, oIdx) {
        let cls = 'q-opt';
        if (hasTried) {
          if (oIdx === m.answer) cls += ' is-correct';
          else if (oIdx === tried) cls += ' is-wrong';
        }
        return (
          '<button type="button" class="' + cls + '" data-mk-id="' + escapeHtml(m.id) + '" data-mk-opt="' + oIdx + '">' +
            '<span class="q-opt__letter">' + letters[oIdx] + '</span>' +
            '<span>' + escapeHtml(opt) + '</span>' +
          '</button>'
        );
      }).join('');

      let feedbackHtml = '';
      if (hasTried) {
        feedbackHtml =
          '<div class="mistake-card__feedback">' +
            '<strong>' + (isSolved ? '✅ Harika! Bu soruyu doğru çözdün!' : '❌ Tekrar dene veya çözümü incele:') + '</strong><br>' +
            (m.explanation ? '<span>' + escapeHtml(m.explanation) + '</span>' : '') +
            (isSolved
              ? '<div style="margin-top:8px;"><button type="button" class="bookmark-pill bookmark-pill--accent" style="padding:5px 12px;font-size:0.8rem;" data-mk-remove="' + escapeHtml(m.id) + '">✅ Kaldır (Öğrendim)</button></div>'
              : '') +
          '</div>';
      }

      return (
        '<article class="mistake-card' + (isSolved ? ' is-solved' : '') + '">' +
          '<div class="mistake-card__head">' +
            '<span class="mistake-card__source">' + escapeHtml(m.source) + '</span>' +
            '<button type="button" class="mini-action-btn" data-mk-remove="' + escapeHtml(m.id) + '" title="Soruyu Hata Kutusundan Kaldır">🗑️ Kaldır</button>' +
          '</div>' +
          '<p class="mistake-card__q">' + escapeHtml(m.q) + '</p>' +
          '<div class="q-options">' + optsHtml + '</div>' +
          feedbackHtml +
        '</article>'
      );
    }).join('');

    listEl.querySelectorAll('[data-mk-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-mk-id');
        const oIdx = Number(btn.getAttribute('data-mk-opt'));
        const item = state.mistakes.find(function (x) { return x.id === id; });
        if (!item) return;
        state.mistakeTries[id] = oIdx;
        if (oIdx === item.answer) {
          const gainedFix = window.EngPortals ? window.EngPortals.awardMistakeFixPrestige(item.id) : 0;
          playSfx('ok');
          renderGamifyUI(true);
          showToast('Doğru çözdün!' + (gainedFix ? ' +' + gainedFix + ' Prestij Puanı kazandın! ⭐' : ' İstersen Kaldır butonuyla silebilirsin. ✅'));
        } else {
          playSfx('wrong');
        }
        renderMistakesUI();
      });
    });

    listEl.querySelectorAll('[data-mk-remove]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-mk-remove');
        removeMistake(id);
        showToast('Soru Hata Kutusundan kaldırıldı.');
      });
    });
  }

  function initMistakesDrawer() {
    const openBtn = document.getElementById('open-mistakes-btn');
    const closeBtn = document.getElementById('close-mistakes-btn');
    const backdrop = document.getElementById('mistakes-backdrop');
    const drawer = document.getElementById('mistakes-drawer');
    const clearAllBtn = document.getElementById('clear-all-mistakes-btn');

    function openMistakes() {
      renderMistakesUI();
      if (backdrop) backdrop.hidden = false;
      if (drawer) drawer.hidden = false;
    }

    function closeMistakes() {
      if (backdrop) backdrop.hidden = true;
      if (drawer) drawer.hidden = true;
    }

    if (openBtn) openBtn.addEventListener('click', openMistakes);
    if (closeBtn) closeBtn.addEventListener('click', closeMistakes);
    if (backdrop) backdrop.addEventListener('click', closeMistakes);
    if (clearAllBtn) {
      clearAllBtn.addEventListener('click', function () {
        state.mistakes = [];
        state.mistakeTries = {};
        saveMistakes();
        renderMistakesUI();
        showToast('Hata Kutusu temizlendi.');
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer && !drawer.hidden) {
        closeMistakes();
      }
    });
  }

  function renderRanksModal() {
    const body = document.getElementById('ranks-modal-body');
    if (!body) return;
    const st = computeRankStatus();

    const tiersHtml = ENG_RANKS.map(function (r, idx) {
      const unlocked = st.points >= r.minPoints;
      const isCurrent = idx === st.currentIdx;
      return (
        '<div class="rank-tier-item' + (unlocked ? ' is-unlocked' : '') + (isCurrent ? ' is-current' : '') + '">' +
          '<div class="rank-tier-item__left">' +
            '<span class="rank-tier-item__icon" aria-hidden="true">' + r.icon + '</span>' +
            '<div>' +
              '<span class="rank-tier-item__title">' + escapeHtml(r.title) + ' (' + escapeHtml(r.en) + ')</span>' +
              '<span class="rank-tier-item__desc">' + escapeHtml(r.desc) + '</span>' +
            '</div>' +
          '</div>' +
          '<span class="unit-badge' + (isCurrent ? ' unit-badge--gold' : '') + '">' +
            (isCurrent ? 'Aktif Ünvan' : (unlocked ? '✅ Açıldı' : r.minPoints + ' puan')) +
          '</span>' +
        '</div>'
      );
    }).join('');

    body.innerHTML =
      '<div class="grammar-formula" style="margin-top:0;margin-bottom:14px;">' +
        '📊 Puanın: <strong>' + st.points + '</strong> • ' +
        '📅 Haftalar: <strong>' + st.weeksCompleted + '/36</strong> (+' + (st.weeksCompleted * 10) + 'p) • ' +
        '🧩 Kelime Etk.: <strong>' + (st.vocabGatesDone || 0) + '/8</strong> (+' + ((st.vocabGatesDone || 0) * 15) + 'p) • ' +
        '📝 Yazılılar: <strong>' + (st.examsDone || 0) + '/4</strong> (+' + ((st.examsDone || 0) * 15) + 'p) • ' +
        '🎯 Tema &amp; Görev: <strong>+' + (st.totalMilestones * 2 + (st.tasksDone || 0) + (st.topicQcRank || 0)) + 'p</strong> • ' +
        '🎁 Pop Quiz: <strong>+' + (st.popBonusRank || 0) + 'p</strong> • ' +
        '🔥 Seri: <strong>' + st.curStreak + ' gün</strong> (+' + (st.curStreak * 5 + st.bestStreak * 2) + 'p)' +
      '</div>' +
      '<div class="rank-tier-list">' + tiersHtml + '</div>';
  }

  function initRanksModal() {
    const openBtn = document.getElementById('open-ranks-btn');
    const closeBtn = document.getElementById('close-ranks-btn');
    const backdrop = document.getElementById('ranks-backdrop');
    const modal = document.getElementById('ranks-modal');

    function openRanks() {
      renderRanksModal();
      if (backdrop) backdrop.hidden = false;
      if (modal) modal.hidden = false;
    }

    function closeRanks() {
      if (backdrop) backdrop.hidden = true;
      if (modal) modal.hidden = true;
    }

    if (openBtn) openBtn.addEventListener('click', openRanks);
    if (closeBtn) closeBtn.addEventListener('click', closeRanks);
    if (backdrop) backdrop.addEventListener('click', closeRanks);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && !modal.hidden) {
        closeRanks();
      }
    });
  }

  function initAudioMenu() {
    if (!window.AsiesAudio) return;

    const btn = document.getElementById('sound-toggle-btn');
    const label = document.getElementById('sound-toggle-label');
    if (btn) {
      const syncSoundLabel = function () {
        const on = window.AsiesAudio.isEnabled();
        if (label) label.textContent = on ? 'Sayfa Sesi: Açık' : 'Sayfa Sesi: Kapalı';
      };
      syncSoundLabel();
      btn.addEventListener('click', function () {
        window.AsiesAudio.toggle();
        syncSoundLabel();
      });
    }

    const musicBtn = document.getElementById('music-toggle-btn');
    const musicLabel = document.getElementById('music-toggle-label');
    if (musicBtn) {
      const syncMusicLabel = function () {
        const on = window.AsiesAudio.isMusicEnabled();
        if (musicLabel) musicLabel.textContent = on ? 'Müzik: Açık' : 'Müzik: Kapalı';
      };
      syncMusicLabel();
      musicBtn.addEventListener('click', function () {
        window.AsiesAudio.toggleMusic();
        syncMusicLabel();
      });
    }

    const slider = document.getElementById('music-volume-slider');
    const volumeValue = document.getElementById('music-volume-value');
    if (slider) {
      const initialPct = Math.round(window.AsiesAudio.getMusicVolume() * 100);
      slider.value = String(initialPct);
      if (volumeValue) volumeValue.textContent = '%' + initialPct;
      slider.addEventListener('input', function () {
        const pct = Number(slider.value);
        if (volumeValue) volumeValue.textContent = '%' + pct;
        window.AsiesAudio.setMusicVolume(pct / 100);
      });
    }

    const modeButtons = document.querySelectorAll('[data-music-mode]');
    const syncModeButtons = function () {
      const activeMode = window.AsiesAudio.getMusicMode();
      modeButtons.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-music-mode') === activeMode);
      });
    };
    syncModeButtons();
    modeButtons.forEach(function (b) {
      b.addEventListener('click', function () {
        window.AsiesAudio.setMusicMode(b.getAttribute('data-music-mode'));
        syncModeButtons();
      });
    });

    const trackLabel = document.getElementById('current-track-label');
    const updateTrackLabel = function (track) {
      if (trackLabel && track) {
        trackLabel.textContent = 'Çalan: ' + track.name;
      }
    };
    updateTrackLabel(window.AsiesAudio.getCurrentTrack());
    window.AsiesAudio.onTrackChange(updateTrackLabel);

    if (window.AsiesAudio.isMusicEnabled()) {
      window.AsiesAudio.startMusic();
    }
  }

  /* ========================================================================
     ANA ÇİZİM VE BAŞLATMA
     ======================================================================== */

  function setRole(nextRole) {
    state.role = nextRole || 'student';
    stopActiveQuizTimer();
    if (window.EngPortals) window.EngPortals.stopExamTimer();

    document.querySelectorAll('[data-role-switch]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-role-switch') === state.role);
    });

    const studentView = document.getElementById('student-main-view');
    const portalView = document.getElementById('eng-portal-view');
    if (!studentView || !portalView) return;

    if (state.role === 'student') {
      portalView.hidden = true;
      studentView.hidden = false;
      renderAll();
    } else if (state.role === 'teacher' && window.EngPortals) {
      studentView.hidden = true;
      portalView.hidden = false;
      window.EngPortals.renderTeacherPortal(portalView);
    } else if (state.role === 'parent' && window.EngPortals) {
      studentView.hidden = true;
      portalView.hidden = false;
      window.EngPortals.renderParentPortal(portalView);
    }
  }

  function renderWorkspace() {
    const ws = document.getElementById('eng-workspace');
    const theme = getActiveTheme();
    if (!ws || !theme) return;
    const pop = document.getElementById('word-popover');
    if (pop) pop.hidden = true;

    if (state.activeTab === 'lesson') renderLessonTab(ws, theme);
    else if (state.activeTab === 'summary') renderSummaryTab(ws, theme);
    else if (state.activeTab === 'paragraph') renderParagraphTab(ws, theme);
    else if (state.activeTab === 'activities') renderActivitiesTab(ws, theme);
    else if (state.activeTab === 'test') renderTestTab(ws, theme);
    else if (state.activeTab === 'roadmap') renderRoadmapTab(ws);
    else if (state.activeTab === 'vocab' && window.EngPortals) window.EngPortals.renderVocabTab(ws, theme);
  }

  function renderAll() {
    renderThemeStrip();
    renderUnitHero();
    renderProgressUI();
    renderGamifyUI(false);
    renderSideRails();
    renderWorkspace();
  }

  function init() {
    state.themes = (window.ENG_THEMES || []).slice().sort(function (a, b) {
      return a.number - b.number;
    });
    state.weeks = (window.ENG_WEEKS || []).slice().sort(function (a, b) {
      return a.week - b.week;
    });
    state.seals = (window.ENG_WEEK_SEALS || []).slice();
    if (!state.themes.length) return;

    loadProgress();

    // Kelime Kutusu, Ünite Kelime Etkinliği, Yazılı Provası, Öğretmen & Veli Modüllerini Bağla
    if (window.EngPortals) {
      window.EngPortals.init({
        state: state,
        ENG_RANKS: ENG_RANKS,
        showToast: showToast,
        playSfx: playSfx,
        speakEnglish: speakEnglish,
        formatMMSS: formatMMSS,
        countThemeDone: countThemeDone,
        countTopicQcDone: countTopicQcDone,
        recordMistake: recordMistake,
        renderThemeStrip: renderThemeStrip,
        renderProgressUI: renderProgressUI,
        renderGamifyUI: renderGamifyUI,
        renderWorkspace: renderWorkspace,
        renderAll: renderAll,
        setRole: setRole
      });
    }

    initThemeMode();
    initAudioMenu();
    initSearch();
    initNotesDrawer();
    initMistakesDrawer();
    initRanksModal();
    if (window.EngPopQuiz) {
      window.EngPopQuiz.init({
        state: state,
        showToast: showToast,
        playSfx: playSfx,
        countThemeDone: countThemeDone,
        recordMistake: recordMistake,
        renderProgressUI: renderProgressUI,
        renderGamifyUI: renderGamifyUI
      });
    }

    // Rol Değiştirme Butonları (Öğrenci / Öğretmen / Veli)
    document.querySelectorAll('[data-role-switch]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setRole(btn.getAttribute('data-role-switch'));
      });
    });

    // Serbest Gezinme Modu düğmesi
    applyFreeExploreUI();
    const freeExploreBtn = document.getElementById('free-explore-btn');
    if (freeExploreBtn) {
      freeExploreBtn.addEventListener('click', function () {
        toggleFreeExplore();
      });
    }

    // "🚀 Haftaya Başla" Butonu — Doğrudan öğrencinin bulunduğu haftaya götürür
    const startCurrentWeekBtn = document.getElementById('start-current-week-btn');
    if (startCurrentWeekBtn) {
      startCurrentWeekBtn.addEventListener('click', function () {
        stopActiveQuizTimer();
        if (window.EngPortals) window.EngPortals.stopExamTimer();
        const targetWeek = getRecommendedCurrentWeek();
        state.activeWeek = targetWeek;
        state.weekFilter = 'all';
        state.activeTab = 'roadmap';
        const wObj = state.weeks.find(function (w) { return w.week === targetWeek; });
        if (wObj) {
          const tIdx = state.themes.findIndex(function (t) { return t.id === wObj.themeId; });
          if (tIdx >= 0) state.activeThemeIdx = tIdx;
        }
        renderAll();
        const detail = document.getElementById('week-detail-card');
        if (detail) detail.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // ASIES ortak veri tabanına ziyareti ve öğrenci adını bağla
    if (window.AsiesDB) {
      window.AsiesDB.progress.recordVisit('eng');
      const student = window.AsiesDB.student.get();
      const greetEl = document.getElementById('eng-student-greeting');
      if (student && student.name && greetEl) {
        greetEl.textContent = 'Hoş geldin ' + student.name + '! Bugün hangi İngilizce temasını keşfedelim?';
      }
    }

    refreshNotesUI();
    renderMistakesUI();
    renderGamifyUI(false);

    // Sekme düğmeleri
    document.querySelectorAll('.eng-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const nextTab = btn.getAttribute('data-tab');
        if (nextTab === state.activeTab) return;
        stopActiveQuizTimer();
        state.activeTab = nextTab;
        if (nextTab === 'activities') {
          state.activeActivityStep = getFirstUnlockedActivityStep(getActiveTheme().id);
        }
        renderUnitHero();
        renderWorkspace();
      });
    });

    // Kompakt kelime şeridi sonraki düğmesi
    const miniNext = document.getElementById('mini-ticker-next');
    if (miniNext) {
      miniNext.addEventListener('click', function () {
        state.sideWordOffset += 1;
        renderSideRails();
      });
    }

    // Dışarı tıklayınca kelime popover'ını kapat
    document.addEventListener('click', function (e) {
      const pop = document.getElementById('word-popover');
      if (pop && !pop.hidden && !e.target.closest('#word-popover') && !e.target.closest('.dict-word') && !e.target.closest('.side-word-chip')) {
        pop.hidden = true;
      }
    });

    // URL hash ile doğrudan tema veya hafta seçme desteği (#theme-5, #week-12 vb.)
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      if (hash === 'popquiz' && window.EngPopQuiz) {
        setTimeout(function () { window.EngPopQuiz.openPopQuizModal(false); }, 300);
      } else if (hash.startsWith('week-')) {
        const wNum = Number(hash.replace('week-', ''));
        if (wNum >= 1 && wNum <= state.weeks.length) {
          state.activeWeek = wNum;
          state.activeTab = 'roadmap';
        }
      } else {
        const idx = state.themes.findIndex(function (t) { return t.id === hash; });
        if (idx >= 0) state.activeThemeIdx = idx;
      }
    }

    state.activeActivityStep = getFirstUnlockedActivityStep(getActiveTheme().id);
    renderAll();
    startSideWordRotation();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
