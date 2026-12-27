/**
 * ASIES — 6. Sınıf Fen Bilimleri Veri Adaptörü ve Çocuk Dostu Oyunlaştırma Motoru
 *
 * Mimari Not:
 * - Mevcut AsiesDB ('fen') katmanı ile %100 geriye dönük uyumludur.
 * - Tüm yerel okuma/yazma işlemleri tek bir temiz FenStorageAdapter üzerinden geçer;
 *   ileride PostgreSQL (/api/v1/fen/state) ve Redis (Sorted Set Haftalık Fen Ligi + 48 saat seri TTL)
 *   uç noktalarına yalnızca bu adaptör güncellenerek bağlanabilir.
 * - Çocuk dostu tasarım gereği CAN / KALP SİSTEMİ YOKTUR; yanlış cevapta ceza veya can kaybı uygulanmaz.
 */
(function (global) {
  'use strict';

  const STATE_KEY = 'asies_v1_fen_state';
  const STREAK_WINDOW_MS = 48 * 60 * 60 * 1000; // 48 saat (2 günde 1 girişle seri korunur)

  // Seviye 1 → 36 Ünvanları
  const FEN_LEVEL_TITLES = [
    { min: 1, max: 4, title: 'Meraklı Gözlemci', icon: '🔍' },
    { min: 5, max: 8, title: 'Genç Deneyci', icon: '🧪' },
    { min: 9, max: 13, title: 'Doğa Kaşifi', icon: '🌱' },
    { min: 14, max: 19, title: 'Işık ve Hareket Ustası', icon: '🌈' },
    { min: 20, max: 26, title: 'Madde Bilgini', icon: '⚗️' },
    { min: 27, max: 31, title: 'Enerji Mühendisi', icon: '⚡' },
    { min: 32, max: 35, title: 'Gezegen Koruyucusu', icon: '🌍' },
    { min: 36, max: 36, title: 'Fen Bilimleri Profesörü', icon: '🎓' }
  ];

  // 12 Başarı Rozeti (5 Çalışma Alışkanlığı + 7 Ünite Uzmanlığı)
  const FEN_BADGES = [
    {
      id: 'ilk_kivilcim',
      name: 'İlk Kıvılcım',
      icon: '✨',
      category: 'habit',
      desc: 'İlk haftanın deney tüpünü %100 doldurarak Fen yolculuğunu ateşledin!',
      hint: 'İlk haftayı %100 tamamla'
    },
    {
      id: 'alev_serisi',
      name: 'Alev Serisi',
      icon: '🔥',
      category: 'habit',
      desc: 'Esnek günlük seride 5 veya daha fazla güne ulaştın!',
      hint: '5+ günlük esnek seri (🔥) yakala'
    },
    {
      id: 'kart_ustasi',
      name: 'Kart Ustası',
      icon: '🃏',
      category: 'habit',
      desc: 'Çevirmeli bilgi kartlarında en az 25 tekrar tamamladın!',
      hint: '25+ çevirmeli bilgi kartı tekrar et'
    },
    {
      id: 'deney_kasifi',
      name: 'Deney Kaşifi',
      icon: '🔬',
      category: 'habit',
      desc: 'En az 10 uygulamalı fen deneyini başarıyla tamamladın!',
      hint: '10+ uygulamalı deney tamamla'
    },
    {
      id: 'hata_avcisi',
      name: 'Hata Avcısı',
      icon: '🎯',
      category: 'habit',
      desc: 'Hatalarımı Tekrar Çöz kutusundan en az 3 soruyu doğru çözüp temizledin!',
      hint: 'Tekrar kutusundan en az 3 hatayı doğru çöz'
    },
    {
      id: 'uzay_kasifi',
      name: 'Uzay Kaşifi',
      icon: '🪐',
      category: 'unit',
      unitRange: [1, 4],
      desc: '1. Ünite (Güneş Sistemi ve Tutulmalar) haftalarının tamamını %100 bitirdin!',
      hint: '1. Ünite’yi tamamla (Hafta 1–4)'
    },
    {
      id: 'kuvvet_ustasi',
      name: 'Kuvvet Ustası',
      icon: '⚖️',
      category: 'unit',
      unitRange: [5, 9],
      desc: '2. Ünite (Kuvvetin Etkisinde Hareket) haftalarının tamamını %100 bitirdin!',
      hint: '2. Ünite’yi tamamla (Hafta 5–9)'
    },
    {
      id: 'yasam_bilimcisi',
      name: 'Yaşam Bilimcisi',
      icon: '🧬',
      category: 'unit',
      unitRange: [10, 14],
      desc: '3. Ünite (Canlılarda Sistemler) haftalarının tamamını %100 bitirdin!',
      hint: '3. Ünite’yi tamamla (Hafta 10–14)'
    },
    {
      id: 'optik_dehasi',
      name: 'Optik Dehası',
      icon: '🔦',
      category: 'unit',
      unitRange: [15, 18],
      desc: '4. Ünite (Işığın Yansıması ve Renkler) haftalarının tamamını %100 bitirdin!',
      hint: '4. Ünite’yi tamamla (Hafta 15–18)'
    },
    {
      id: 'madde_dedektifi',
      name: 'Madde Dedektifi',
      icon: '⚗️',
      category: 'unit',
      unitRange: [19, 25],
      desc: '5. Ünite (Maddenin Ayırt Edici Özellikleri) haftalarının tamamını %100 bitirdin!',
      hint: '5. Ünite’yi tamamla (Hafta 19–25)'
    },
    {
      id: 'devre_muhendisi',
      name: 'Devre Mühendisi',
      icon: '⚡',
      category: 'unit',
      unitRange: [26, 30],
      desc: '6. Ünite (Elektriğin İletimi ve Direnç) haftalarının tamamını %100 bitirdin!',
      hint: '6. Ünite’yi tamamla (Hafta 26–30)'
    },
    {
      id: 'doga_koruyucusu',
      name: 'Doğa Koruyucusu',
      icon: '🌍',
      category: 'unit',
      unitRange: [31, 36],
      desc: '7. Ünite (Sürdürülebilir Yaşam ve Etkileşim) haftalarının tamamını %100 bitirdin!',
      hint: '7. Ünite’yi tamamla (Hafta 31–36)'
    }
  ];

  /**
   * Haftalık Fen Ligi — 6. Sınıf Örnek Arkadaş Listesi
   * Backend Hazırlığı: İleride Redis Sorted Set ile doğrudan değiştirilmeye hazırdır:
   *   ZADD fen:league:weekly <weeklyXp> <studentId>
   *   ZREVRANGE fen:league:weekly 0 19 WITHSCORES
   */
  const FEN_LEAGUE_PEERS = [
    { id: 'peer_zeynep', name: 'Zeynep K.', avatar: '🔭', weeklyXp: 420, level: 5 },
    { id: 'peer_emir', name: 'Emir T.', avatar: '🚀', weeklyXp: 345, level: 4 },
    { id: 'peer_defne', name: 'Defne A.', avatar: '🌿', weeklyXp: 280, level: 4 },
    { id: 'peer_kerem', name: 'Kerem Y.', avatar: '⚡', weeklyXp: 215, level: 3 },
    { id: 'peer_elif', name: 'Elif N.', avatar: '🔬', weeklyXp: 155, level: 3 },
    { id: 'peer_arda', name: 'Arda S.', avatar: '🪐', weeklyXp: 95, level: 2 },
    { id: 'peer_yagmur', name: 'Yağmur B.', avatar: '🧲', weeklyXp: 50, level: 1 }
  ];

  function createEmptyWeekProgress() {
    return {
      recallDone: false,       // %25 — Geçmiş Haftayı Hatırla
      coreLessonDone: false,   // %50 içinde: Mikro Konu (+15%)
      coreCardsDone: false,    // %50 içinde: Bu Haftanın Kartları (+15%)
      coreQuizDone: false,     // %50 içinde: Bölüm Sonu Soruları (+20%)
      previewDone: false,      // %25 — Gelecek Haftaya Ön Bakış
      xpAwarded: {
        recall: false,
        core: false,
        preview: false,
        fullWeek: false
      }
    };
  }

  function createDefaultState() {
    return {
      schemaVersion: 2,
      subject: 'fen',
      activeWeek: 1,
      activeTermFilter: 'all',
      activeView: 'week',          // 'week' | 'flashcards' | 'mistakes' | 'league'
      activePhase: 'recall',       // 'recall' | 'core' | 'preview'
      activeCoreTab: 'lesson',     // 'lesson' | 'cards' | 'experiment' | 'quiz'
      sequentialLockMode: false,   // false => Demo Modu AÇIK (36 hafta serbest); true => Gerçek öğrenci akışı (hafta hafta kilitli)
      completedWeeks: [],
      completedLabs: [],
      weekProgress: {},            // { [weekNum]: createEmptyWeekProgress() }
      quizScores: {},              // { [weekNum]: { correct, total } }
      xp: 0,
      weeklyXp: 0,
      level: 1,
      keys: 0,
      knownCardsCount: 0,
      resolvedMistakesCount: 0,
      streak: {
        count: 0,
        best: 0,
        lastActiveAt: null,        // ISO timestamp (48 saatlik esnek pencere)
        lastActiveDay: null        // YYYY-MM-DD (yerel gün)
      },
      badges: [],                  // kazanılan rozet id'leri
      mistakes: [],                // Akıllı Tekrar Kutusu
      updatedAt: null
    };
  }

  function getLocalDayKey(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function ensureWeekProgress(state, weekNum) {
    const key = String(weekNum);
    if (!state.weekProgress) state.weekProgress = {};
    if (!state.weekProgress[key]) {
      state.weekProgress[key] = createEmptyWeekProgress();
    } else {
      const base = createEmptyWeekProgress();
      const cur = state.weekProgress[key];
      state.weekProgress[key] = Object.assign({}, base, cur, {
        xpAwarded: Object.assign({}, base.xpAwarded, cur.xpAwarded || {})
      });
    }
    return state.weekProgress[key];
  }

  function computeWeekBreakdown(state, weekNum) {
    const wp = ensureWeekProgress(state, weekNum);
    const recallPct = wp.recallDone ? 25 : 0;

    // %50 Bu Haftanın Görevi: Mikro Konu (%15) + Bilgi Kartları (%15) + Bölüm Sonu Soruları (%20)
    let corePct = 0;
    if (wp.coreLessonDone) corePct += 15;
    if (wp.coreCardsDone) corePct += 15;
    if (wp.coreQuizDone) corePct += 20;
    if (corePct > 50) corePct = 50;

    const previewPct = wp.previewDone ? 25 : 0;
    const totalPct = Math.min(100, recallPct + corePct + previewPct);

    return {
      recallPct: recallPct,
      corePct: corePct,
      previewPct: previewPct,
      totalPct: totalPct,
      coreDone: corePct === 50,
      isComplete: totalPct === 100
    };
  }

  function migrateState(rawState) {
    const def = createDefaultState();
    if (!rawState || typeof rawState !== 'object') return def;

    const merged = Object.assign({}, def, rawState, {
      subject: 'fen',
      schemaVersion: 2,
      sequentialLockMode: rawState.sequentialLockMode === true,
      streak: Object.assign({}, def.streak, rawState.streak || {}),
      completedWeeks: Array.isArray(rawState.completedWeeks) ? rawState.completedWeeks.slice() : [],
      completedLabs: Array.isArray(rawState.completedLabs) ? rawState.completedLabs.slice() : [],
      badges: Array.isArray(rawState.badges) ? rawState.badges.slice() : [],
      mistakes: Array.isArray(rawState.mistakes) ? rawState.mistakes.slice() : [],
      quizScores: Object.assign({}, rawState.quizScores || {}),
      weekProgress: Object.assign({}, rawState.weekProgress || {})
    });

    // Eski sürümdeki tamamlanan haftaları yeni %25/%50/%25 yapısına geriye dönük uyumlu geçir
    merged.completedWeeks.forEach(function (wNum) {
      const wp = ensureWeekProgress(merged, wNum);
      if (!wp.recallDone && !wp.coreLessonDone && !wp.coreCardsDone && !wp.coreQuizDone && !wp.previewDone) {
        wp.recallDone = true;
        wp.coreLessonDone = true;
        wp.coreCardsDone = true;
        wp.coreQuizDone = true;
        wp.previewDone = true;
        wp.xpAwarded = { recall: true, core: true, preview: true, fullWeek: true };
      }
    });

    // Eski state'te activeTab varsa makul eşleştirme yap
    if (!rawState.activeView && rawState.activeTab) {
      if (rawState.activeTab === 'quiz') {
        merged.activeView = 'week';
        merged.activePhase = 'core';
        merged.activeCoreTab = 'quiz';
      } else if (rawState.activeTab === 'lab') {
        merged.activeView = 'week';
        merged.activePhase = 'core';
        merged.activeCoreTab = 'experiment';
      }
    }

    // Seviye ve Anahtar tutarlılığı (Seviye 1 → 36)
    merged.keys = merged.completedWeeks.length;
    merged.level = Math.min(36, 1 + merged.completedWeeks.length);
    if (merged.xp < merged.completedWeeks.length * 100) {
      merged.xp = Math.max(merged.xp, merged.completedWeeks.length * 140);
      merged.weeklyXp = Math.max(merged.weeklyXp, merged.xp);
    }

    // 12 rozet şemasına temiz geçiş: geçersiz/eski rozet ID'lerini ayıkla ve yeniden değerlendir
    const validBadgeIds = FEN_BADGES.map(function (b) { return b.id; });
    merged.badges = merged.badges.filter(function (id, idx, arr) {
      return validBadgeIds.indexOf(id) >= 0 && arr.indexOf(id) === idx;
    });
    evaluateBadges(merged);

    return merged;
  }

  /**
   * Tek ve Temiz Depolama Adaptörü (PostgreSQL + Redis Backend Hazır)
   */
  const FenStorageAdapter = {
    // İleride backend açıldığında bu bayraklar API uç noktalarına yönlendirilir
    backendConfig: {
      mode: 'localStorage', // 'localStorage' | 'hybrid-api'
      postgresStateEndpoint: '/api/v1/fen/state',
      postgresNotesEndpoint: '/api/v1/notes/fen',
      redisLeagueEndpoint: '/api/v1/fen/league/weekly',
      redisStreakEndpoint: '/api/v1/fen/streak'
    },

    loadState() {
      try {
        const raw = global.localStorage.getItem(STATE_KEY);
        if (!raw) return createDefaultState();
        return migrateState(JSON.parse(raw));
      } catch (err) {
        return createDefaultState();
      }
    },

    saveState(state) {
      try {
        state.subject = 'fen';
        state.schemaVersion = 2;
        state.updatedAt = new Date().toISOString();
        global.localStorage.setItem(STATE_KEY, JSON.stringify(state));
        this.recordVisit();
        return true;
      } catch (err) {
        return false;
      }
    },

    recordVisit() {
      try {
        if (global.AsiesDB && global.AsiesDB.progress && global.AsiesDB.progress.recordVisit) {
          global.AsiesDB.progress.recordVisit('fen');
        }
      } catch (err) {
        // yoksay
      }
    },

    getStudent() {
      try {
        if (global.AsiesDB && global.AsiesDB.student && global.AsiesDB.student.get) {
          return global.AsiesDB.student.get();
        }
      } catch (err) {
        // yoksay
      }
      return null;
    },

    listNotes() {
      try {
        if (global.AsiesDB && global.AsiesDB.notes && global.AsiesDB.notes.list) {
          return global.AsiesDB.notes.list('fen');
        }
      } catch (err) {
        // yoksay
      }
      return [];
    },

    countNotes() {
      try {
        if (global.AsiesDB && global.AsiesDB.notes && global.AsiesDB.notes.count) {
          return global.AsiesDB.notes.count('fen');
        }
      } catch (err) {
        // yoksay
      }
      return 0;
    },

    saveNote(note) {
      try {
        if (global.AsiesDB && global.AsiesDB.notes && global.AsiesDB.notes.save) {
          return global.AsiesDB.notes.save('fen', note);
        }
      } catch (err) {
        // yoksay
      }
      return null;
    },

    removeNote(noteId) {
      try {
        if (global.AsiesDB && global.AsiesDB.notes && global.AsiesDB.notes.remove) {
          global.AsiesDB.notes.remove('fen', noteId);
        }
      } catch (err) {
        // yoksay
      }
    },

    /**
     * Yanlış yapılan soruyu AsiesDB ('fen') not defterine otomatik kaydeder.
     * Aynı soru (aynı mistakeKey veya aynı başlık+soru) iki kez üst üste kaydedilmez.
     */
    saveMistakeNote(payload) {
      const notes = this.listNotes();
      const mistakeKey = String(payload.mistakeKey || '');
      const titlePrefix = '[Hata Notu • Hafta ' + payload.week + ']';

      const alreadyExists = notes.some(function (n) {
        if (n.meta && n.meta.mistakeKey && mistakeKey && n.meta.mistakeKey === mistakeKey) {
          return true;
        }
        return (
          String(n.title || '').indexOf(titlePrefix) === 0 &&
          String(n.content || '').indexOf(String(payload.question || '')) >= 0
        );
      });

      if (alreadyExists) {
        return { saved: false, duplicate: true };
      }

      const unitMatch = String(payload.unitName || '').match(/^(\d+)\.\s*Ünite/);
      const unitLabel = unitMatch ? unitMatch[1] + '. Ünite' : 'Genel';
      const shortTopic = String(payload.topic || 'Konu Tekrarı').slice(0, 60);

      const contentLines = [
        'Soru: ' + payload.question,
        'Verdiğim Cevap: ' + payload.wrongAnswer,
        'Doğru Cevap: ' + payload.correctAnswer,
        'Açıklama: ' + (payload.explain || 'Konu özetini tekrar inceleyerek pekiştirebilirsin.')
      ];

      const saved = this.saveNote({
        title: titlePrefix + ' ' + shortTopic,
        content: contentLines.join('\n'),
        meta: {
          unit: unitLabel,
          tag: 'Hata Notu',
          isMistakeNote: true,
          mistakeKey: mistakeKey,
          week: Number(payload.week) || 1
        }
      });

      return { saved: Boolean(saved), duplicate: false, note: saved };
    }
  };

  /**
   * Esnek Günlük Seri (Chess.com Tarzı — 48 Saat Toleranslı)
   * 1 gün girmemekle seri hemen sıfırlanmaz; son aktiflikten itibaren 48 saat içinde
   * herhangi bir adım tamamlandığında alev serisi korunur ve yeni günde +1 artar.
   */
  function getEffectiveStreak(state, nowDate) {
    const now = nowDate ? nowDate.getTime() : Date.now();
    const s = state.streak || { count: 0, best: 0, lastActiveAt: null, lastActiveDay: null };

    if (!s.lastActiveAt || !s.count) {
      return {
        count: 0,
        best: s.best || 0,
        active: false,
        hoursLeft: 0,
        hint: '2 günde 1 girişle seri korunur'
      };
    }

    const lastMs = new Date(s.lastActiveAt).getTime();
    if (isNaN(lastMs)) {
      return { count: 0, best: s.best || 0, active: false, hoursLeft: 0, hint: '2 günde 1 girişle seri korunur' };
    }

    const diff = now - lastMs;
    if (diff > STREAK_WINDOW_MS) {
      return {
        count: 0,
        best: s.best || 0,
        active: false,
        hoursLeft: 0,
        hint: '2 günde 1 girişle seri korunur'
      };
    }

    const hoursLeft = Math.max(1, Math.ceil((STREAK_WINDOW_MS - diff) / (60 * 60 * 1000)));
    return {
      count: s.count,
      best: Math.max(s.best || 0, s.count),
      active: true,
      hoursLeft: hoursLeft,
      hint: '2 günde 1 girişle seri korunur'
    };
  }

  function touchStreak(state, nowDate) {
    const now = nowDate || new Date();
    const nowMs = now.getTime();
    const todayKey = getLocalDayKey(now);

    if (!state.streak) {
      state.streak = { count: 0, best: 0, lastActiveAt: null, lastActiveDay: null };
    }

    const prevAt = state.streak.lastActiveAt ? new Date(state.streak.lastActiveAt).getTime() : 0;
    const prevDay = state.streak.lastActiveDay;

    if (!prevAt || isNaN(prevAt) || (nowMs - prevAt) > STREAK_WINDOW_MS) {
      // Yeni seri başlangıcı
      state.streak.count = 1;
    } else if (prevDay !== todayKey) {
      // 48 saat penceresi içinde yeni takvim günü → seri artar!
      state.streak.count = (state.streak.count || 0) + 1;
    } else if (!state.streak.count) {
      state.streak.count = 1;
    }

    state.streak.lastActiveAt = now.toISOString();
    state.streak.lastActiveDay = todayKey;
    state.streak.best = Math.max(state.streak.best || 0, state.streak.count);

    return getEffectiveStreak(state, now);
  }

  function getLevelInfo(levelNum) {
    const lv = Math.max(1, Math.min(36, Number(levelNum) || 1));
    const found = FEN_LEVEL_TITLES.find(function (t) {
      return lv >= t.min && lv <= t.max;
    }) || FEN_LEVEL_TITLES[0];
    return {
      level: lv,
      maxLevel: 36,
      title: found.title,
      icon: found.icon
    };
  }

  function addXp(state, amount) {
    const val = Math.max(0, Number(amount) || 0);
    state.xp = (state.xp || 0) + val;
    state.weeklyXp = (state.weeklyXp || 0) + val;
    return state.xp;
  }

  function countCompletedInRange(completedSet, startW, endW) {
    let count = 0;
    for (let w = startW; w <= endW; w++) {
      if (completedSet.indexOf(w) >= 0) count++;
    }
    return count;
  }

  function isUnitRangeComplete(completedSet, startW, endW) {
    return countCompletedInRange(completedSet, startW, endW) === (endW - startW + 1);
  }

  function getBadgeProgress(state, badge) {
    const completedSet = Array.isArray(state.completedWeeks) ? state.completedWeeks : [];
    const streakInfo = getEffectiveStreak(state);
    if (badge.unitRange && badge.unitRange.length === 2) {
      const total = badge.unitRange[1] - badge.unitRange[0] + 1;
      const cur = countCompletedInRange(completedSet, badge.unitRange[0], badge.unitRange[1]);
      return { current: cur, target: total, label: cur + ' / ' + total + ' hafta' };
    }
    if (badge.id === 'ilk_kivilcim') {
      const c = Math.min(1, completedSet.length);
      return { current: c, target: 1, label: c + ' / 1 hafta' };
    }
    if (badge.id === 'alev_serisi') {
      const s = Math.min(5, Math.max(streakInfo.count || 0, (state.streak && state.streak.best) || 0));
      return { current: s, target: 5, label: s + ' / 5 gün' };
    }
    if (badge.id === 'kart_ustasi') {
      const k = Math.min(25, state.knownCardsCount || 0);
      return { current: k, target: 25, label: k + ' / 25 kart' };
    }
    if (badge.id === 'deney_kasifi') {
      const l = Math.min(10, (state.completedLabs || []).length);
      return { current: l, target: 10, label: l + ' / 10 deney' };
    }
    if (badge.id === 'hata_avcisi') {
      const m = Math.min(3, state.resolvedMistakesCount || 0);
      return { current: m, target: 3, label: m + ' / 3 hata' };
    }
    return { current: 0, target: 1, label: '' };
  }

  /**
   * 12 Başarı Rozetini değerlendirir ve yeni açılan rozetleri döndürür.
   */
  function evaluateBadges(state, weeksData, unitsData) {
    if (!Array.isArray(state.badges)) state.badges = [];
    const newlyEarned = [];

    function unlock(badgeId) {
      if (state.badges.indexOf(badgeId) < 0) {
        state.badges.push(badgeId);
        const def = FEN_BADGES.find(function (b) { return b.id === badgeId; });
        if (def) newlyEarned.push(def);
      }
    }

    const completedSet = Array.isArray(state.completedWeeks) ? state.completedWeeks : [];
    const streakInfo = getEffectiveStreak(state);

    // 1. İlk Kıvılcım: ilk haftayı %100 tamamla
    if (completedSet.length >= 1) {
      unlock('ilk_kivilcim');
    }

    // 2. Alev Serisi: 5+ esnek günlük seri
    if (streakInfo.count >= 5 || (state.streak && state.streak.best >= 5)) {
      unlock('alev_serisi');
    }

    // 3. Kart Ustası: 25+ çevirmeli bilgi kartı tekrar et
    if ((state.knownCardsCount || 0) >= 25) {
      unlock('kart_ustasi');
    }

    // 4. Deney Kaşifi: 10+ uygulamalı deney tamamla
    if ((state.completedLabs || []).length >= 10) {
      unlock('deney_kasifi');
    }

    // 5. Hata Avcısı: Hatalarımı Tekrar Çöz kutusundan en az 3 soruyu doğru çözüp temizle
    if ((state.resolvedMistakesCount || 0) >= 3) {
      unlock('hata_avcisi');
    }

    // 6–12. Ünite Uzmanlığı Rozetleri (1–7. Üniteler)
    FEN_BADGES.forEach(function (b) {
      if (b.unitRange && b.unitRange.length === 2) {
        if (isUnitRangeComplete(completedSet, b.unitRange[0], b.unitRange[1])) {
          unlock(b.id);
        }
      }
    });

    return newlyEarned;
  }

  /**
   * Haftalık bir adımı işaretler, XP + Seviye + Anahtar + Seri + Rozet günceller.
   */
  function markWeekStep(state, weekNum, stepName, weeksData, unitsData) {
    const wp = ensureWeekProgress(state, weekNum);
    const events = {
      xpGained: 0,
      weekJustCompleted: false,
      levelUpTo: null,
      keyUnlockedWeek: null,
      newBadges: []
    };

    if (stepName === 'recall') {
      wp.recallDone = true;
      if (!wp.xpAwarded.recall) {
        wp.xpAwarded.recall = true;
        addXp(state, 25);
        events.xpGained += 25;
      }
    } else if (stepName === 'coreLesson') {
      wp.coreLessonDone = true;
    } else if (stepName === 'coreCards') {
      wp.coreCardsDone = true;
    } else if (stepName === 'coreQuiz') {
      wp.coreQuizDone = true;
    } else if (stepName === 'preview') {
      wp.previewDone = true;
      if (!wp.xpAwarded.preview) {
        wp.xpAwarded.preview = true;
        addXp(state, 25);
        events.xpGained += 25;
      }
    }

    const breakdown = computeWeekBreakdown(state, weekNum);
    if (breakdown.coreDone && !wp.xpAwarded.core) {
      wp.xpAwarded.core = true;
      addXp(state, 50);
      events.xpGained += 50;
    }

    // Esnek 48 saatlik seriyi güncelle
    touchStreak(state);

    // Hafta %100 olduysa +1 Seviye ve +1 Anahtar!
    if (breakdown.isComplete && state.completedWeeks.indexOf(weekNum) < 0) {
      state.completedWeeks.push(weekNum);
      state.completedWeeks.sort(function (a, b) { return a - b; });
      if (!wp.xpAwarded.fullWeek) {
        wp.xpAwarded.fullWeek = true;
        addXp(state, 40);
        events.xpGained += 40;
      }
      state.keys = state.completedWeeks.length;
      state.level = Math.min(36, 1 + state.completedWeeks.length);
      events.weekJustCompleted = true;
      events.levelUpTo = state.level;
      events.keyUnlockedWeek = weekNum < 36 ? weekNum + 1 : null;
    }

    events.newBadges = evaluateBadges(state, weeksData, unitsData);
    FenStorageAdapter.saveState(state);
    return events;
  }

  /**
   * 36 Haftalık Yol Haritası Durum Hesabı:
   * Varsayılan (sequentialLockMode = false — Serbest Erişim):
   * - 'completed': Hafta %100 tamamlandı (yeşil tik)
   * - 'active': Aktif / Devam Ediyor (seçili hafta veya kısmen başlanmış hafta — vurgulu)
   * - 'open': Başlanmadı (kilit olmadan doğrudan açık ve tıklanabilir)
   *
   * İsteğe Bağlı Sıralı Kilit Modu (sequentialLockMode = true):
   * - 'completed': Hafta %100 tamamlandı
   * - 'active': Aktif çalışma haftası (tamamlanan en yüksek ardışık haftanın +1'i)
   * - 'preview': Aktif haftadan hemen sonraki (+1) hafta — yalnızca konu ön izlemesi açık
   * - 'locked': Sonraki haftalar kilitli
   */
  function getWeekAccessStatus(state, weekNum) {
    const completed = state.completedWeeks || [];
    const isCompleted = completed.indexOf(weekNum) >= 0;
    if (isCompleted) return 'completed';

    if (!state.sequentialLockMode) {
      const bd = computeWeekBreakdown(state, weekNum);
      if (bd.totalPct > 0 || Number(state.activeWeek) === Number(weekNum)) {
        return 'active';
      }
      return 'open';
    }

    // Sıralı Kilit Modu açıkken: En küçük tamamlanmamış hafta = ana aktif hafta
    let frontier = 1;
    for (let w = 1; w <= 36; w++) {
      if (completed.indexOf(w) < 0) {
        frontier = w;
        break;
      }
      frontier = 37;
    }

    if (weekNum <= frontier) return 'active';
    if (weekNum === frontier + 1) return 'preview';
    return 'locked';
  }

  /**
   * Hata kaydetme: Hem Akıllı Tekrar Kutusuna hem Not Defterine (mükerrer korumalı) kaydeder.
   */
  function recordMistake(state, payload) {
    if (!Array.isArray(state.mistakes)) state.mistakes = [];
    const mistakeKey = 'w' + payload.week + '_q' + payload.qIndex;

    const existingIdx = state.mistakes.findIndex(function (m) {
      return m.mistakeKey === mistakeKey;
    });

    const record = {
      id: 'err_' + mistakeKey,
      mistakeKey: mistakeKey,
      week: Number(payload.week),
      unitName: payload.unitName || '',
      topic: payload.topic || '',
      qIndex: Number(payload.qIndex),
      type: payload.type || 'mcq',
      question: payload.question || '',
      wrongAnswer: payload.wrongAnswer || '',
      correctAnswer: payload.correctAnswer || '',
      explain: payload.explain || '',
      updatedAt: new Date().toISOString()
    };

    if (existingIdx >= 0) {
      state.mistakes[existingIdx] = record;
    } else {
      state.mistakes.unshift(record);
    }

    const noteResult = FenStorageAdapter.saveMistakeNote(Object.assign({}, record));
    FenStorageAdapter.saveState(state);

    return {
      mistake: record,
      noteSaved: noteResult.saved,
      noteDuplicate: noteResult.duplicate
    };
  }

  function resolveMistake(state, mistakeKey, weeksData, unitsData) {
    if (!Array.isArray(state.mistakes)) state.mistakes = [];
    const beforeLen = state.mistakes.length;
    state.mistakes = state.mistakes.filter(function (m) {
      return m.mistakeKey !== mistakeKey;
    });

    const cleared = state.mistakes.length < beforeLen;
    let newBadges = [];
    if (cleared) {
      state.resolvedMistakesCount = (state.resolvedMistakesCount || 0) + 1;
      addXp(state, 15);
      touchStreak(state);
      newBadges = evaluateBadges(state, weeksData, unitsData);
      FenStorageAdapter.saveState(state);
    }
    return { cleared: cleared, xpGained: cleared ? 15 : 0, newBadges: newBadges };
  }

  /**
   * Haftalık Fen Ligi Sıralaması (Redis Sorted Set uyumlu model)
   */
  function getLeagueStandings(state) {
    const student = FenStorageAdapter.getStudent();
    const studentName = (student && student.name) ? student.name : 'Sen (6. Sınıf)';
    const lvInfo = getLevelInfo(state.level);

    const rows = FEN_LEAGUE_PEERS.map(function (p) {
      return Object.assign({}, p, { isSelf: false });
    });

    rows.push({
      id: 'self_student',
      name: studentName,
      avatar: lvInfo.icon,
      weeklyXp: state.weeklyXp || state.xp || 0,
      level: state.level || 1,
      isSelf: true
    });

    rows.sort(function (a, b) {
      if (b.weeklyXp !== a.weeklyXp) return b.weeklyXp - a.weeklyXp;
      return a.isSelf ? -1 : 1;
    });

    return rows.map(function (row, idx) {
      return Object.assign({}, row, { rank: idx + 1 });
    });
  }

  /**
   * Türkçe karakter, kesir/ondalık (0,9 ↔ 0.9), derece (°) ve noktalama toleranslı
   * metin karşılaştırma (Boşluk Doldurma & Eşleştirme için)
   */
  function normalizeTrText(str) {
    return String(str || '')
      .trim()
      .replace(/(\d)\s*,\s*(\d)/g, '$1.$2')
      .replace(/İ/g, 'i')
      .replace(/I/g, 'ı')
      .toLocaleLowerCase('tr-TR')
      .replace(/i\u0307/g, 'i')
      .replace(/ç/g, 'c')
      .replace(/ğ/g, 'g')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ş/g, 's')
      .replace(/ü/g, 'u')
      .replace(/[°]/g, '')
      .replace(/[,!?;:'"’‘“”()\-–—]/g, ' ')
      .replace(/\.(?!\d)/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Merkezi Animasyon & Zamanlayıcı Temizleyici (FenCleanup)
   * Hafta, sekme veya görünüm değiştirildiğinde önceki sahnenin
   * requestAnimationFrame / setInterval / setTimeout döngülerini kesin biçimde durdurur.
   */
  const _cleanupFns = new Set();
  const FenCleanup = {
    add(fn) {
      if (typeof fn === 'function') _cleanupFns.add(fn);
      return fn;
    },
    remove(fn) {
      _cleanupFns.delete(fn);
    },
    raf(cb) {
      let id = 0;
      let stopped = false;
      const stop = function () {
        stopped = true;
        if (id) global.cancelAnimationFrame(id);
        _cleanupFns.delete(stop);
      };
      _cleanupFns.add(stop);
      const tick = function (now) {
        if (stopped) return;
        const cont = cb(now, stop);
        if (!stopped && cont !== false) {
          id = global.requestAnimationFrame(tick);
        } else {
          _cleanupFns.delete(stop);
        }
      };
      id = global.requestAnimationFrame(tick);
      return stop;
    },
    interval(cb, ms) {
      const id = global.setInterval(cb, ms);
      const stop = function () {
        global.clearInterval(id);
        _cleanupFns.delete(stop);
      };
      _cleanupFns.add(stop);
      return stop;
    },
    timeout(cb, ms) {
      let id = 0;
      const stop = function () {
        global.clearTimeout(id);
        _cleanupFns.delete(stop);
      };
      _cleanupFns.add(stop);
      id = global.setTimeout(function () {
        _cleanupFns.delete(stop);
        cb();
      }, ms);
      return stop;
    },
    clearAll() {
      const fns = Array.from(_cleanupFns);
      _cleanupFns.clear();
      fns.forEach(function (fn) {
        try { fn(); } catch (e) { /* yoksay */ }
      });
    },
    activeCount() {
      return _cleanupFns.size;
    }
  };

  function completeLab(state, labId, xpAmount, weeksData, unitsData) {
    if (!Array.isArray(state.completedLabs)) state.completedLabs = [];
    const firstTime = state.completedLabs.indexOf(labId) < 0;
    let newBadges = [];
    if (firstTime) {
      state.completedLabs.push(labId);
      addXp(state, xpAmount || 35);
      touchStreak(state);
      newBadges = evaluateBadges(state, weeksData, unitsData);
      FenStorageAdapter.saveState(state);
    }
    return { firstTime: firstTime, xpGained: firstTime ? (xpAmount || 35) : 0, newBadges: newBadges };
  }

  global.FEN_BADGES = FEN_BADGES;
  global.FEN_LEAGUE_PEERS = FEN_LEAGUE_PEERS;
  global.FEN_LEVEL_TITLES = FEN_LEVEL_TITLES;
  global.FenStorageAdapter = FenStorageAdapter;
  global.FenCleanup = FenCleanup;
  global.FenGamification = {
    ensureWeekProgress: ensureWeekProgress,
    computeWeekBreakdown: computeWeekBreakdown,
    getEffectiveStreak: getEffectiveStreak,
    touchStreak: touchStreak,
    getLevelInfo: getLevelInfo,
    addXp: addXp,
    evaluateBadges: evaluateBadges,
    getBadgeProgress: getBadgeProgress,
    markWeekStep: markWeekStep,
    completeLab: completeLab,
    getWeekAccessStatus: getWeekAccessStatus,
    recordMistake: recordMistake,
    resolveMistake: resolveMistake,
    getLeagueStandings: getLeagueStandings,
    normalizeTrText: normalizeTrText
  };
})(window);
