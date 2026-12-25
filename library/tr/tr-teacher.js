/**
 * ASIES — 6. Sınıf Türkçe Öğretmen & Veli Modu Motoru (tr-teacher.js)
 * Öğrenci görünümünü ve verilerini bozmadan PIN korumalı Öğretmen/Veli araçları sunar:
 * - Canlı Cevap Anahtarı görünümü (öğrenci XP/puanını değiştirmeden)
 * - Akıllı Tahta Sunum Modu (büyük okuma puntoları ve geniş görünürlük)
 * - 4 Sekmeli Panel: Gelişim ve Veli Raporu, MEB Müfredat ve 252 Soru Cevap Anahtarı,
 *   A4 Çalışma Kâğıdı (PDF) Üreticisi ve Yönetim / PIN / JSON Yedekleme.
 */
(function () {
  'use strict';

  const PIN_KEY = 'asies_v1_tr_teacher_pin';
  const SESSION_KEY = 'asies_v1_tr_teacher_active';
  const DEFAULT_PIN = '1923';

  let isTeacherActive = false;
  let showKeys = false;
  let boardMode = false;
  let activePanelTab = 'report';

  // Sekme 2 filtre durumu
  let ansSource = 'weeks'; // 'weeks' | 'quiz'
  let ansTheme = 'all';
  let ansSearch = '';

  // Sekme 3 çalışma kâğıdı durumu
  let wsScope = 't1';
  let wsIncludeKey = true;
  let wsIncludeHints = false;

  function bridge() {
    return window.AsiesTrBridge;
  }

  function esc(str) {
    const b = bridge();
    if (b && b.escapeHtml) return b.escapeHtml(str);
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getSavedPin() {
    try {
      const p = localStorage.getItem(PIN_KEY);
      return p && p.trim() ? p.trim() : DEFAULT_PIN;
    } catch (e) {
      return DEFAULT_PIN;
    }
  }

  function isCustomPin() {
    return getSavedPin() !== DEFAULT_PIN;
  }

  function setSavedPin(newPin) {
    try {
      localStorage.setItem(PIN_KEY, newPin);
      return true;
    } catch (e) {
      return false;
    }
  }

  function formatToday() {
    return new Date().toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  }

  function getStudentMeta() {
    const st = window.AsiesDB && window.AsiesDB.student ? window.AsiesDB.student.get() : null;
    return {
      name: (st && st.name) ? st.name : '6. Sınıf Öğrencisi',
      grade: (st && st.grade) ? st.grade : '6. Sınıf',
      school: (st && st.school) ? st.school : ''
    };
  }

  function applyTeacherUiState() {
    const bar = document.getElementById('tr-teacher-bar');
    const trigger = document.getElementById('teacher-mode-trigger');
    const keysBtn = document.getElementById('teacher-keys-toggle');
    const boardBtn = document.getElementById('teacher-board-toggle');

    if (bar) bar.hidden = !isTeacherActive;
    if (trigger) {
      trigger.classList.toggle('is-active-teacher', isTeacherActive);
      trigger.setAttribute('aria-expanded', isTeacherActive ? 'true' : 'false');
    }

    document.documentElement.classList.toggle('tr-teacher-active', isTeacherActive);
    document.documentElement.classList.toggle('tr-show-keys', isTeacherActive && showKeys);
    document.documentElement.classList.toggle('tr-board-mode', isTeacherActive && boardMode);

    if (keysBtn) {
      keysBtn.classList.toggle('is-active-toggle', showKeys);
      keysBtn.setAttribute('aria-pressed', showKeys ? 'true' : 'false');
      keysBtn.textContent = showKeys ? 'Cevap Anahtarı: Açık' : 'Cevap Anahtarı: Kapalı';
    }

    if (boardBtn) {
      boardBtn.classList.toggle('is-active-toggle', boardMode);
      boardBtn.setAttribute('aria-pressed', boardMode ? 'true' : 'false');
      boardBtn.textContent = boardMode ? 'Tahta Modu: Açık' : 'Tahta Modu: Kapalı';
    }

    const b = bridge();
    if (b && b.setTeacherMode) b.setTeacherMode(isTeacherActive);
  }

  function enterTeacherMode(openPanelNow) {
    isTeacherActive = true;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch (e) {
      // yoksay
    }
    applyTeacherUiState();
    const b = bridge();
    if (b && b.showToast) b.showToast('Öğretmen / Veli Modu aktif edildi.');
    if (openPanelNow) openTeacherDialog('report');
  }

  function exitTeacherMode() {
    isTeacherActive = false;
    showKeys = false;
    boardMode = false;
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch (e) {
      // yoksay
    }
    const dlg = document.getElementById('tr-teacher-dialog');
    if (dlg && dlg.open) dlg.close();
    applyTeacherUiState();
    const b = bridge();
    if (b && b.showToast) b.showToast('Öğrenci görünümüne dönüldü.');
  }

  function openPinDialog() {
    const dlg = document.getElementById('tr-teacher-pin-dialog');
    const input = document.getElementById('tr-pin-input');
    const err = document.getElementById('tr-pin-error');
    const hint = document.getElementById('tr-pin-default-hint');
    if (!dlg) return;

    if (input) input.value = '';
    if (err) {
      err.hidden = true;
      err.textContent = '';
    }
    if (hint) {
      hint.hidden = isCustomPin();
    }
    if (!dlg.open) dlg.showModal();
    if (input) setTimeout(function () { input.focus(); }, 40);
  }

  function openTeacherDialog(tabName) {
    const dlg = document.getElementById('tr-teacher-dialog');
    if (!dlg) return;
    if (tabName) activePanelTab = tabName;
    syncPanelTabs();
    renderPanelStage();
    if (!dlg.open) dlg.showModal();
    const b = bridge();
    if (b && b.playFlip) b.playFlip();
  }

  function syncPanelTabs() {
    document.querySelectorAll('[data-tp-tab]').forEach(function (btn) {
      const active = btn.getAttribute('data-tp-tab') === activePanelTab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function renderPanelStage() {
    const stage = document.getElementById('tr-teacher-stage');
    if (!stage) return;

    if (activePanelTab === 'report') renderReportTab(stage);
    else if (activePanelTab === 'answers') renderAnswersTab(stage);
    else if (activePanelTab === 'worksheet') renderWorksheetTab(stage);
    else if (activePanelTab === 'manage') renderManageTab(stage);
  }

  /* ==========================================================================
     YAZDIRMA YARDIMCISI (Rapor ve Çalışma Kâğıdı için A4 İzole Çıktı)
     ========================================================================== */
  function printCustomSheet(htmlContent) {
    const sheet = document.getElementById('tr-print-sheet');
    const dlg = document.getElementById('tr-teacher-dialog');
    if (!sheet) return;

    const wasOpen = Boolean(dlg && dlg.open);
    if (wasOpen) dlg.close();

    sheet.innerHTML = htmlContent;
    document.body.setAttribute('data-print-target', 'sheet');

    const cleanup = function () {
      document.body.removeAttribute('data-print-target');
      sheet.innerHTML = '';
      window.removeEventListener('afterprint', cleanup);
      if (wasOpen && isTeacherActive && dlg && !dlg.open) {
        dlg.showModal();
      }
    };
    window.addEventListener('afterprint', cleanup);

    setTimeout(function () {
      window.print();
      // Bazı tarayıcılarda afterprint gecikirse emniyet temizliği
      setTimeout(function () {
        if (document.body.getAttribute('data-print-target') === 'sheet') {
          cleanup();
        }
      }, 1500);
    }, 80);
  }

  /* ==========================================================================
     1. SEKME: ÖĞRENCİ GELİŞİM & VELİ RAPORU
     ========================================================================== */
  function buildAnalytics() {
    const b = bridge();
    const st = b ? b.getState() : { completedWeeks: [], quizBest: {}, gameBest: {}, solvedLabs: [], mistakes: [], xp: 0 };
    const themes = (window.ASIES_TR_DATA && window.ASIES_TR_DATA.themes) || [];
    const weeks = window.ASIES_TR_WEEKS || [];
    const quizBank = window.ASIES_TR_QUIZ || {};
    const allFlat = b && b.getAllQuestionsFlat ? b.getAllQuestionsFlat() : [];
    const notesCount = window.AsiesDB && window.AsiesDB.notes ? window.AsiesDB.notes.count('tr') : 0;

    const totalLabs =
      7 + // Ses olayları düzeltme paragrafı
      ((window.ASIES_TR_DATA && window.ASIES_TR_DATA.labs && window.ASIES_TR_DATA.labs.abbreviations.length) || 0) +
      ((window.ASIES_TR_DATA && window.ASIES_TR_DATA.labs && window.ASIES_TR_DATA.labs.rhetoricCards.length) || 0);

    const seals = window.ASIES_TR_SEALS || [];
    const earnedSeals = seals.filter(function (s) { return st.completedWeeks.includes(s.sealWeek); }).length;

    const mistakeObjs = st.mistakes
      .map(function (id) { return allFlat.find(function (q) { return q.id === id; }); })
      .filter(Boolean);

    const topicCounts = {};
    mistakeObjs.forEach(function (q) {
      const key = q.topic || 'Genel';
      topicCounts[key] = (topicCounts[key] || 0) + 1;
    });
    const topMistakeTopics = Object.keys(topicCounts)
      .map(function (k) { return { topic: k, count: topicCounts[k] }; })
      .sort(function (a, b2) { return b2.count - a.count; })
      .slice(0, 3);

    const themeRows = themes.map(function (theme) {
      const tWeeks = weeks.filter(function (w) { return w.themeId === theme.id; });
      const doneW = tWeeks.filter(function (w) { return st.completedWeeks.includes(w.week); }).length;
      const qTotal = (quizBank[theme.id] || []).length || 18;
      const best = st.quizBest[theme.id];
      const quizPct = best && best.total ? Math.round((best.best / best.total) * 100) : null;
      const tMistakes = mistakeObjs.filter(function (q) { return q.theme === theme.id; }).length;

      let status = 'Başlanmadı';
      let statusCls = 'tr-status-pill--idle';
      if (doneW > 0 || quizPct !== null) {
        if ((quizPct !== null && quizPct < 60) || tMistakes >= 4) {
          status = 'Tekrar Önerilir';
          statusCls = 'tr-status-pill--warn';
        } else if (doneW >= 6 && (quizPct === null || quizPct >= 80)) {
          status = 'Çok İyi';
          statusCls = 'tr-status-pill--ok';
        } else if (doneW >= 3 || (quizPct !== null && quizPct >= 70)) {
          status = 'İyi Gidiyor';
          statusCls = 'tr-status-pill--good';
        } else {
          status = 'Devam Ediyor';
          statusCls = 'tr-status-pill--good';
        }
      }

      return {
        theme: theme,
        doneW: doneW,
        totalW: tWeeks.length || 6,
        quizBest: best,
        qTotal: qTotal,
        quizPct: quizPct,
        mistakes: tMistakes,
        status: status,
        statusCls: statusCls
      };
    });

    // Akıllı Veli / Öğretmen Önerileri
    const advice = [];
    if (st.completedWeeks.length === 0) {
      advice.push('Öğrenci 36 haftalık Türkçe planına henüz başlamamış. 1. Hafta (Tahmin Stratejisi ve Sözlük Kültürü) ile günde 10–15 dakikalık düzenli çalışma önerilir.');
    } else if (st.completedWeeks.length >= 36) {
      advice.push('Tüm 36 haftalık MEB 6. sınıf Türkçe müfredatı ve 6 Tema Mührü başarıyla tamamlandı! Karma 18 soruluk denemelerle pekiştirme yapılabilir.');
    } else {
      let nextW = 1;
      for (let i = 1; i <= 36; i++) {
        if (!st.completedWeeks.includes(i)) { nextW = i; break; }
      }
      const nextObj = weeks.find(function (w) { return w.week === nextW; });
      if (nextObj) {
        advice.push('Sıradaki çalışma durağı: ' + nextObj.week + '. Hafta — "' + nextObj.title + '" (' + nextObj.textRef + ').');
      }
    }

    if (topMistakeTopics.length > 0) {
      const topicStr = topMistakeTopics.map(function (x) { return x.topic + ' (' + x.count + ' soru)'; }).join(', ');
      advice.push('Hata Defterinde öne çıkan tekrar alanları: ' + topicStr + '. Testler sekmesindeki "Hata Defterini Çöz" ile bu konuların pekiştirilmesi önerilir.');
    } else if (st.completedWeeks.length > 0) {
      advice.push('Hata Defteri şu an temiz; öğrenci çözdüğü sorularda yüksek doğruluk sağlıyor.');
    }

    const weakestTheme = themeRows
      .filter(function (r) { return r.quizPct !== null; })
      .sort(function (a, b2) { return a.quizPct - b2.quizPct; })[0];
    if (weakestTheme && weakestTheme.quizPct < 75) {
      advice.push(weakestTheme.theme.number + '. Tema (' + weakestTheme.theme.title + ') test başarısı %' + weakestTheme.quizPct + '. Bu temanın Hızlı Tekrar kartları ve ilgili Dil Atölyeleri ile tekrar yapılması faydalı olacaktır.');
    }

    if (notesCount === 0) {
      advice.push('Öğrenci henüz Türkçe Not Defterine kayıt eklememiş. Haftalık özetlerdeki "+ Bu Haftayı Notlarıma Ekle" butonunu kullanmaya teşvik edebilirsiniz.');
    }

    return {
      student: getStudentMeta(),
      state: st,
      rank: b && b.getRank ? b.getRank(st.xp) : { badge: 'Sayfa I', title: 'Çırak Okur' },
      pct: Math.round((st.completedWeeks.length / 36) * 100),
      earnedSeals: earnedSeals,
      totalLabs: totalLabs,
      solvedLabsCount: st.solvedLabs.length,
      notesCount: notesCount,
      themeRows: themeRows,
      advice: advice
    };
  }

  function renderReportTab(stage) {
    const an = buildAnalytics();
    const st = an.state;

    const rowsHtml = an.themeRows.map(function (r) {
      const quizTxt = r.quizBest
        ? r.quizBest.best + ' / ' + r.quizBest.total + ' (%' + r.quizPct + ')'
        : 'Çözülmedi';
      return (
        '<tr>' +
          '<td><strong>' + r.theme.number + '. Tema: ' + esc(r.theme.title) + '</strong><br><span class="tr-example-card__note">' + esc(r.theme.bookLabel + ' • ' + r.theme.pages) + '</span></td>' +
          '<td>' + r.doneW + ' / ' + r.totalW + ' Hafta</td>' +
          '<td>' + esc(quizTxt) + '</td>' +
          '<td>' + r.mistakes + ' soru</td>' +
          '<td><span class="tr-status-pill ' + r.statusCls + '">' + esc(r.status) + '</span></td>' +
        '</tr>'
      );
    }).join('');

    stage.innerHTML =
      '<div class="tr-teacher-report-head">' +
        '<div>' +
          '<h3 style="margin:0 0 4px; font-family:var(--font-book); font-size:1.25rem;">' + esc(an.student.name) + ' — 6. Sınıf Türkçe Gelişim Raporu</h3>' +
          '<p class="tr-example-card__note">' + esc(an.student.grade + (an.student.school ? ' • ' + an.student.school : '') + ' • Rapor Tarihi: ' + formatToday()) + '</p>' +
        '</div>' +
        '<div class="tr-filter-group">' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="tp-print-report-btn">Yazdır / PDF</button>' +
          '<button type="button" class="bookmark-pill" id="tp-export-report-btn">.txt İndir</button>' +
        '</div>' +
      '</div>' +
      '<div class="tr-teacher-kpis">' +
        '<div class="tr-stat-box"><span class="tr-stat-box__val">' + st.completedWeeks.length + '/36</span><span class="tr-stat-box__lbl">Tamamlanan Hafta (%' + an.pct + ')</span></div>' +
        '<div class="tr-stat-box"><span class="tr-stat-box__val">' + an.earnedSeals + '/6</span><span class="tr-stat-box__lbl">Tema Mührü</span></div>' +
        '<div class="tr-stat-box"><span class="tr-stat-box__val">' + st.xp + ' XP</span><span class="tr-stat-box__lbl">' + esc(an.rank.title) + '</span></div>' +
        '<div class="tr-stat-box ' + (st.mistakes.length > 0 ? 'tr-stat-box--warn' : '') + '"><span class="tr-stat-box__val">' + st.mistakes.length + '</span><span class="tr-stat-box__lbl">Aktif Hata Defteri</span></div>' +
        '<div class="tr-stat-box"><span class="tr-stat-box__val">' + an.solvedLabsCount + '/' + an.totalLabs + '</span><span class="tr-stat-box__lbl">Dil Atölyeleri</span></div>' +
        '<div class="tr-stat-box"><span class="tr-stat-box__val">' + an.notesCount + '</span><span class="tr-stat-box__lbl">Türkçe Notu</span></div>' +
      '</div>' +
      '<div class="tr-callout" style="margin-top:16px;">' +
        '<span class="tr-callout__title">Veli &amp; Öğretmen İçin Akıllı Değerlendirme Önerileri</span>' +
        '<ul class="tr-bullet-list" style="margin-top:6px;">' +
          an.advice.map(function (line) { return '<li>' + esc(line) + '</li>'; }).join('') +
        '</ul>' +
      '</div>' +
      '<h4 style="margin:18px 0 8px; font-family:var(--font-book); font-size:1.08rem;">6 Tema Bazlı Başarı &amp; İlerleme Tablosu</h4>' +
      '<div class="tr-table-wrap"><table class="tr-table"><thead><tr><th>Tema</th><th>Haftalık İlerleme</th><th>Tema Testi (18 Soru)</th><th>Hata Defteri</th><th>Durum</th></tr></thead><tbody>' +
        rowsHtml +
      '</tbody></table></div>';

    document.getElementById('tp-print-report-btn').addEventListener('click', function () {
      const printHtml =
        '<div class="tr-print-doc">' +
          '<div class="tr-print-doc__head">' +
            '<div>' +
              '<h1>ASIES — 6. Sınıf Türkçe Öğrenci Gelişim &amp; Veli Raporu</h1>' +
              '<p>MEB Türkiye Yüzyılı Maarif Modeli (1. ve 2. Ders Kitabı • 36 Haftalık Plan)</p>' +
            '</div>' +
            '<div class="tr-print-doc__meta">' +
              '<div><strong>Öğrenci:</strong> ' + esc(an.student.name) + '</div>' +
              (an.student.school ? '<div><strong>Okul:</strong> ' + esc(an.student.school) + '</div>' : '') +
              '<div><strong>Tarih:</strong> ' + esc(formatToday()) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="tr-print-kpi-row">' +
            '<div><strong>Hafta:</strong> ' + st.completedWeeks.length + '/36 (%' + an.pct + ')</div>' +
            '<div><strong>Mühür:</strong> ' + an.earnedSeals + '/6</div>' +
            '<div><strong>Rütbe / XP:</strong> ' + esc(an.rank.title) + ' (' + st.xp + ' XP)</div>' +
            '<div><strong>Hata Defteri:</strong> ' + st.mistakes.length + ' soru</div>' +
            '<div><strong>Atölyeler:</strong> ' + an.solvedLabsCount + '/' + an.totalLabs + '</div>' +
            '<div><strong>Notlar:</strong> ' + an.notesCount + '</div>' +
          '</div>' +
          '<h2>6 Tema Bazlı İlerleme ve Başarı Özeti</h2>' +
          '<table class="tr-print-table"><thead><tr><th>Tema</th><th>Hafta</th><th>Tema Testi</th><th>Hata</th><th>Durum</th></tr></thead><tbody>' +
            an.themeRows.map(function (r) {
              const qt = r.quizBest ? r.quizBest.best + '/' + r.quizBest.total + ' (%' + r.quizPct + ')' : 'Çözülmedi';
              return '<tr><td>' + r.theme.number + '. Tema: ' + esc(r.theme.title) + '</td><td>' + r.doneW + '/' + r.totalW + '</td><td>' + esc(qt) + '</td><td>' + r.mistakes + '</td><td>' + esc(r.status) + '</td></tr>';
            }).join('') +
          '</tbody></table>' +
          '<h2>Öğretmen / Veli Önerileri</h2>' +
          '<ul>' + an.advice.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul>' +
        '</div>';
      printCustomSheet(printHtml);
    });

    document.getElementById('tp-export-report-btn').addEventListener('click', function () {
      const lines = [
        'ASIES — 6. SINIF TÜRKÇE ÖĞRENCİ GELİŞİM & VELİ RAPORU',
        '======================================================',
        'Öğrenci : ' + an.student.name + ' (' + an.student.grade + (an.student.school ? ' — ' + an.student.school : '') + ')',
        'Tarih   : ' + formatToday(),
        '',
        'GENEL ÖZET',
        '- Tamamlanan Hafta : ' + st.completedWeeks.length + ' / 36 (%' + an.pct + ')',
        '- Tema Mühürleri   : ' + an.earnedSeals + ' / 6',
        '- Rütbe & Puan     : ' + an.rank.badge + ' • ' + an.rank.title + ' (' + st.xp + ' XP)',
        '- Aktif Hata Sayısı: ' + st.mistakes.length,
        '- Dil Atölyeleri   : ' + an.solvedLabsCount + ' / ' + an.totalLabs,
        '- Türkçe Notları   : ' + an.notesCount,
        '',
        '6 TEMA BAZLI DURUM'
      ];
      an.themeRows.forEach(function (r) {
        const qt = r.quizBest ? r.quizBest.best + '/' + r.quizBest.total + ' (%' + r.quizPct + ')' : 'Çözülmedi';
        lines.push('- ' + r.theme.number + '. Tema (' + r.theme.title + '): ' + r.doneW + '/' + r.totalW + ' hafta | Test: ' + qt + ' | Hata: ' + r.mistakes + ' | Durum: ' + r.status);
      });
      lines.push('', 'ÖNERİLER');
      an.advice.forEach(function (a) { lines.push('* ' + a); });

      const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'asies-turkce-veli-raporu.txt';
      a.click();
      URL.revokeObjectURL(url);
      const b = bridge();
      if (b && b.showToast) b.showToast('Veli/Öğretmen raporu .txt olarak indirildi!');
    });
  }

  /* ==========================================================================
     2. SEKME: MEB MÜFREDAT & 252 SORULUK TAM CEVAP ANAHTARI
     ========================================================================== */
  function renderAnswersTab(stage) {
    const themes = (window.ASIES_TR_DATA && window.ASIES_TR_DATA.themes) || [];
    const weeks = window.ASIES_TR_WEEKS || [];
    const quizBank = window.ASIES_TR_QUIZ || {};
    const letters = ['A', 'B', 'C', 'D'];
    const qNorm = ansSearch.trim().toLocaleLowerCase('tr');

    let bodyHtml = '';
    if (ansSource === 'weeks') {
      const filteredWeeks = weeks.filter(function (w) {
        if (ansTheme !== 'all' && w.themeId !== ansTheme) return false;
        if (!qNorm) return true;
        const hay = (w.week + ' ' + w.title + ' ' + w.textRef + ' ' + w.focus + ' ' +
          (w.quiz || []).map(function (q) { return q.q + ' ' + q.explain; }).join(' ')).toLocaleLowerCase('tr');
        return hay.indexOf(qNorm) !== -1;
      });

      bodyHtml = filteredWeeks.length
        ? filteredWeeks.map(function (w) {
            return (
              '<article class="tr-tp-card">' +
                '<div class="tr-tp-card__head">' +
                  '<div>' +
                    '<span class="tr-badge ' + (w.term === 2 ? 'tr-badge--sun' : '') + '">' + w.week + '. Hafta • ' + w.themeNumber + '. Tema</span> ' +
                    '<span class="tr-mini-tag">' + esc(w.textRef) + '</span>' +
                    '<h4 style="margin:6px 0 2px; font-family:var(--font-book); font-size:1.08rem;">' + esc(w.title) + '</h4>' +
                    '<p class="tr-example-card__note"><strong>Kazanım / Odak:</strong> ' + esc(w.focus) + '</p>' +
                  '</div>' +
                  '<button type="button" class="tr-mini-btn" data-tp-open-week="' + w.week + '">Tahtada Aç &rarr;</button>' +
                '</div>' +
                '<ol class="tr-tp-ans-list">' +
                  (w.quiz || []).map(function (q) {
                    return (
                      '<li>' +
                        '<div><strong>Soru:</strong> ' + esc(q.q) + '</div>' +
                        '<div class="tr-tp-ans-key"><strong>Cevap:</strong> ' + letters[q.answer] + ') ' + esc(q.options[q.answer]) + ' — <span>' + esc(q.explain) + '</span></div>' +
                      '</li>'
                    );
                  }).join('') +
                '</ol>' +
              '</article>'
            );
          }).join('')
        : '<div class="tr-transform-card"><p>Aramaya uygun hafta bulunamadı.</p></div>';
    } else {
      const targetThemes = themes.filter(function (t) { return ansTheme === 'all' || t.id === ansTheme; });
      const blocks = [];
      targetThemes.forEach(function (t) {
        const list = (quizBank[t.id] || []).filter(function (q) {
          if (!qNorm) return true;
          const hay = (q.topic + ' ' + (q.passage || '') + ' ' + q.q + ' ' + q.explain).toLocaleLowerCase('tr');
          return hay.indexOf(qNorm) !== -1;
        });
        if (!list.length) return;
        blocks.push(
          '<article class="tr-tp-card">' +
            '<div class="tr-tp-card__head">' +
              '<div>' +
                '<span class="tr-badge ' + (t.book === 2 ? 'tr-badge--sun' : '') + '">' + esc(t.bookLabel + ' • ' + t.pages) + '</span>' +
                '<h4 style="margin:6px 0 0; font-family:var(--font-book); font-size:1.12rem;">' + t.number + '. Tema: ' + esc(t.title) + ' (' + list.length + ' Soru)</h4>' +
              '</div>' +
            '</div>' +
            '<ol class="tr-tp-ans-list">' +
              list.map(function (q) {
                const ansTxt = q.type === 'fill'
                  ? (q.accepted || []).join(' / ')
                  : (q.type === 'tf' ? q.options[q.answer] : letters[q.answer] + ') ' + q.options[q.answer]);
                const typeTag = q.type === 'fill' ? 'Boşluk Doldurma' : (q.type === 'tf' ? 'Doğru/Yanlış' : (q.passage ? 'Paragraf' : 'Ç. Seçmeli'));
                return (
                  '<li>' +
                    '<div><span class="tr-mini-tag">' + esc(q.topic + ' • ' + typeTag) + '</span> ' + esc(q.q) + '</div>' +
                    '<div class="tr-tp-ans-key"><strong>Cevap:</strong> ' + esc(ansTxt) + ' — <span>' + esc(q.explain) + '</span></div>' +
                  '</li>'
                );
              }).join('') +
            '</ol>' +
          '</article>'
        );
      });
      bodyHtml = blocks.length ? blocks.join('') : '<div class="tr-transform-card"><p>Aramaya uygun soru bulunamadı.</p></div>';
    }

    stage.innerHTML =
      '<div class="tr-vocab-controls" style="margin-bottom:14px;">' +
        '<button type="button" class="tr-chip ' + (ansSource === 'weeks' ? 'is-active' : '') + '" data-ans-src="weeks">36 Hafta Soruları (144)</button>' +
        '<button type="button" class="tr-chip ' + (ansSource === 'quiz' ? 'is-active' : '') + '" data-ans-src="quiz">Tema Testleri (108)</button>' +
        '<select id="tp-ans-theme" class="tr-select-input" aria-label="Tema filtresi">' +
          '<option value="all"' + (ansTheme === 'all' ? ' selected' : '') + '>Tüm Temalar</option>' +
          themes.map(function (t) {
            return '<option value="' + t.id + '"' + (ansTheme === t.id ? ' selected' : '') + '>' + t.number + '. Tema: ' + esc(t.title) + '</option>';
          }).join('') +
        '</select>' +
        '<input type="search" id="tp-ans-search" class="tr-search-input" value="' + esc(ansSearch) + '" placeholder="Konu, metin veya soru ara..." style="flex:1;">' +
      '</div>' +
      '<div class="tr-tp-list">' + bodyHtml + '</div>';

    stage.querySelectorAll('[data-ans-src]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        ansSource = btn.getAttribute('data-ans-src');
        renderAnswersTab(stage);
      });
    });

    const themeSel = document.getElementById('tp-ans-theme');
    if (themeSel) {
      themeSel.addEventListener('change', function () {
        ansTheme = themeSel.value;
        renderAnswersTab(stage);
      });
    }

    const searchInput = document.getElementById('tp-ans-search');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        ansSearch = searchInput.value;
        renderAnswersTab(stage);
        const refocus = document.getElementById('tp-ans-search');
        if (refocus) {
          refocus.focus();
          refocus.setSelectionRange(refocus.value.length, refocus.value.length);
        }
      });
    }

    stage.querySelectorAll('[data-tp-open-week]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const wNum = Number(btn.getAttribute('data-tp-open-week'));
        const dlg = document.getElementById('tr-teacher-dialog');
        if (dlg && dlg.open) dlg.close();
        const b = bridge();
        if (b && b.openWeek) b.openWeek(wNum);
      });
    });
  }

  /* ==========================================================================
     3. SEKME: YAZDIRILABİLİR MEB ÇALIŞMA KÂĞIDI (PDF) ÜRETİCİSİ
     ========================================================================== */
  function getWorksheetBundle(scope) {
    const themes = (window.ASIES_TR_DATA && window.ASIES_TR_DATA.themes) || [];
    const quizBank = window.ASIES_TR_QUIZ || {};
    const weeks = window.ASIES_TR_WEEKS || [];

    if (/^t[1-6]$/.test(scope)) {
      const t = themes.find(function (x) { return x.id === scope; });
      return {
        title: (t ? t.number + '. Tema: ' + t.title : 'Türkçe') + ' — Değerlendirme Çalışma Kâğıdı',
        subtitle: t ? (t.bookLabel + ' • ' + t.pages) : 'MEB 6. Sınıf Türkçe',
        questions: (quizBank[scope] || []).slice()
      };
    }

    if (scope === 'term1') {
      const qs = [];
      ['t1', 't2', 't3'].forEach(function (k) {
        qs.push.apply(qs, (quizBank[k] || []).slice(0, 6));
      });
      return {
        title: '1. Dönem Genel Değerlendirme Çalışma Kâğıdı (1–3. Tema)',
        subtitle: 'MEB 6. Sınıf Türkçe 1. Ders Kitabı • 18 Soru',
        questions: qs
      };
    }

    if (scope === 'term2') {
      const qs = [];
      ['t4', 't5', 't6'].forEach(function (k) {
        qs.push.apply(qs, (quizBank[k] || []).slice(0, 6));
      });
      return {
        title: '2. Dönem Genel Değerlendirme Çalışma Kâğıdı (4–6. Tema)',
        subtitle: 'MEB 6. Sınıf Türkçe 2. Ders Kitabı • 18 Soru',
        questions: qs
      };
    }

    if (scope === 'year') {
      const qs = [];
      ['t1', 't2', 't3', 't4', 't5', 't6'].forEach(function (k) {
        qs.push.apply(qs, (quizBank[k] || []).slice(0, 3));
      });
      return {
        title: '6. Sınıf Türkçe Yıl Sonu Karma Değerlendirme Kâğıdı',
        subtitle: 'MEB 1. ve 2. Ders Kitabı (6 Tema) • 18 Soru',
        questions: qs
      };
    }

    if (/^w(\d+)$/.test(scope)) {
      const wNum = Number(scope.slice(1));
      const wObj = weeks.find(function (x) { return x.week === wNum; });
      if (wObj) {
        return {
          title: wObj.week + '. Hafta Çalışma Kâğıdı — ' + wObj.title,
          subtitle: wObj.textRef + ' • ' + wObj.themeNumber + '. Tema: ' + wObj.themeTitle,
          summary: wObj.remember,
          questions: (wObj.quiz || []).map(function (q) { return Object.assign({ type: 'mcq', topic: wObj.themeTitle }, q); })
        };
      }
    }

    return { title: 'Türkçe Çalışma Kâğıdı', subtitle: 'MEB 6. Sınıf', questions: [] };
  }

  function renderWorksheetTab(stage) {
    const themes = (window.ASIES_TR_DATA && window.ASIES_TR_DATA.themes) || [];
    const weeks = window.ASIES_TR_WEEKS || [];
    const bundle = getWorksheetBundle(wsScope);
    const letters = ['A', 'B', 'C', 'D'];

    const previewItems = bundle.questions.slice(0, 4).map(function (q, idx) {
      const ansTxt = q.type === 'fill'
        ? (q.accepted || [])[0] || ''
        : (q.type === 'tf' ? q.options[q.answer] : letters[q.answer] + ') ' + q.options[q.answer]);
      return (
        '<li>' +
          '<strong>' + (idx + 1) + '.</strong> ' + esc(q.q) +
          (wsIncludeKey ? ' <span class="tr-badge" style="margin-left:4px;">Cevap: ' + esc(ansTxt) + '</span>' : '') +
        '</li>'
      );
    }).join('');

    stage.innerHTML =
      '<div class="tr-tp-card">' +
        '<h3 style="margin:0 0 6px; font-family:var(--font-book); font-size:1.2rem;">A4 Çalışma Kâğıdı ve Sınav Üreticisi</h3>' +
        '<p class="tr-section-desc" style="margin-bottom:16px;">Sınıf içi uygulama veya ev çalışması için MEB sorularından A4 çalışma kâğıdı (PDF) hazırlayın.</p>' +
        '<div class="tr-vocab-controls" style="margin-bottom:14px;">' +
          '<select id="tp-ws-scope" class="tr-select-input" style="flex:1; min-width:260px;" aria-label="Çalışma kâğıdı kapsamı">' +
            '<optgroup label="Tema Değerlendirme Testleri (18 Soru)">' +
              themes.map(function (t) {
                return '<option value="' + t.id + '"' + (wsScope === t.id ? ' selected' : '') + '>' + t.number + '. Tema: ' + esc(t.title) + ' (18 Soru)</option>';
              }).join('') +
            '</optgroup>' +
            '<optgroup label="Dönem ve Yıl Sonu Karma Sınavlar (18 Soru)">' +
              '<option value="term1"' + (wsScope === 'term1' ? ' selected' : '') + '>1. Dönem Karma Sınav (1–3. Tema • 18 Soru)</option>' +
              '<option value="term2"' + (wsScope === 'term2' ? ' selected' : '') + '>2. Dönem Karma Sınav (4–6. Tema • 18 Soru)</option>' +
              '<option value="year"' + (wsScope === 'year' ? ' selected' : '') + '>Yıl Sonu Karma Sınav (6 Tema • 18 Soru)</option>' +
            '</optgroup>' +
            '<optgroup label="Haftalık Mini Çalışma Kâğıtları (Özet + 4 Soru)">' +
              weeks.map(function (w) {
                const k = 'w' + w.week;
                return '<option value="' + k + '"' + (wsScope === k ? ' selected' : '') + '>' + w.week + '. Hafta — ' + esc(w.title) + '</option>';
              }).join('') +
            '</optgroup>' +
          '</select>' +
        '</div>' +
        '<div class="tr-tp-checks">' +
          '<label class="tr-tp-check-label"><input type="checkbox" id="tp-ws-key"' + (wsIncludeKey ? ' checked' : '') + '> Sayfa sonuna <strong>Cevap Anahtarı</strong> ekle (Öğretmen / Veli nüshası)</label>' +
          '<label class="tr-tp-check-label"><input type="checkbox" id="tp-ws-hints"' + (wsIncludeHints ? ' checked' : '') + '> Soruların altına kısa <strong>ipucu</strong> ekle</label>' +
        '</div>' +
        '<div class="tr-callout" style="margin:16px 0;">' +
          '<span class="tr-callout__title">Önizleme: ' + esc(bundle.title) + ' (' + bundle.questions.length + ' Soru)</span>' +
          '<p class="tr-example-card__note" style="margin-bottom:8px;">' + esc(bundle.subtitle) + '</p>' +
          '<ul class="tr-bullet-list" style="list-style:none; padding-left:0;">' + previewItems + '</ul>' +
          (bundle.questions.length > 4 ? '<p class="tr-example-card__note" style="margin-top:8px;">Toplam ' + bundle.questions.length + ' soru A4 biçiminde yazdırılacak.</p>' : '') +
        '</div>' +
        '<div class="tr-filter-group">' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="tp-print-ws-btn">Çalışma Kâğıdını Yazdır / PDF</button>' +
        '</div>' +
      '</div>';

    document.getElementById('tp-ws-scope').addEventListener('change', function (e) {
      wsScope = e.target.value;
      renderWorksheetTab(stage);
    });
    document.getElementById('tp-ws-key').addEventListener('change', function (e) {
      wsIncludeKey = e.target.checked;
      renderWorksheetTab(stage);
    });
    document.getElementById('tp-ws-hints').addEventListener('change', function (e) {
      wsIncludeHints = e.target.checked;
      renderWorksheetTab(stage);
    });

    document.getElementById('tp-print-ws-btn').addEventListener('click', function () {
      const qsHtml = bundle.questions.map(function (q, idx) {
        const qType = q.type || 'mcq';
        let optsHtml = '';
        if (qType === 'fill') {
          optsHtml = '<div class="tr-print-fill-line">Cevap: ____________________________________</div>';
        } else {
          optsHtml = '<div class="tr-print-opts">' +
            (q.options || []).map(function (opt, oIdx) {
              const pref = qType === 'tf' ? '(  ) ' : letters[oIdx] + ') ';
              return '<span>' + pref + esc(opt) + '</span>';
            }).join('') +
          '</div>';
        }
        return (
          '<div class="tr-print-q">' +
            (q.passage ? '<blockquote class="tr-print-passage">' + esc(q.passage) + '</blockquote>' : '') +
            '<p class="tr-print-q__stem"><strong>' + (idx + 1) + '.</strong> ' + esc(q.q) + '</p>' +
            optsHtml +
            (wsIncludeHints && q.hint ? '<p class="tr-print-hint"><em>İpucu: ' + esc(q.hint) + '</em></p>' : '') +
          '</div>'
        );
      }).join('');

      const keyHtml = wsIncludeKey
        ? '<div class="tr-print-key"><h2>Cevap Anahtarı (Öğretmen / Veli Nüshası)</h2><div class="tr-print-key__grid">' +
            bundle.questions.map(function (q, idx) {
              const ansTxt = q.type === 'fill'
                ? ((q.accepted && q.accepted[0]) || '')
                : (q.type === 'tf' ? q.options[q.answer] : letters[q.answer]);
              return '<span><strong>' + (idx + 1) + '.</strong> ' + esc(ansTxt) + '</span>';
            }).join('') +
          '</div></div>'
        : '';

      const printHtml =
        '<div class="tr-print-doc">' +
          '<div class="tr-print-doc__head">' +
            '<div>' +
              '<h1>' + esc(bundle.title) + '</h1>' +
              '<p>' + esc(bundle.subtitle) + ' • ASIES 6. Sınıf Türkçe</p>' +
            '</div>' +
            '<div class="tr-print-doc__meta">' +
              '<div><strong>Adı Soyadı:</strong> ______________________</div>' +
              '<div><strong>Sınıfı / No:</strong> 6 / ____ &nbsp; <strong>Tarih:</strong> ' + esc(formatToday()) + '</div>' +
            '</div>' +
          '</div>' +
          (bundle.summary ? '<div class="tr-print-summary"><strong>Haftanın Temel Bilgisi:</strong> ' + esc(bundle.summary) + '</div>' : '') +
          '<div class="tr-print-qs">' + qsHtml + '</div>' +
          keyHtml +
        '</div>';

      printCustomSheet(printHtml);
    });
  }

  /* ==========================================================================
     4. SEKME: YÖNETİM, PIN GÜVENLİĞİ & İLERLEME YEDEKLEME
     ========================================================================== */
  function renderManageTab(stage) {
    const b = bridge();
    const st = b ? b.getState() : { freeBrowse: false, completedWeeks: [], mistakes: [] };
    const weeks = window.ASIES_TR_WEEKS || [];

    stage.innerHTML =
      '<div class="tr-lesson-grid">' +
        '<div class="tr-tp-card">' +
          '<h4 style="margin:0 0 6px; font-family:var(--font-book);">Sınıf Haftasına Göre Kilit Eşitleme</h4>' +
          '<p class="tr-example-card__note" style="margin-bottom:12px;">Dönem ortasında başlayan öğrenciler için seçtiğiniz haftaya kadar olan tüm haftaları otomatik açabilirsiniz (mevcut notlar silinmez).</p>' +
          '<div class="tr-vocab-controls" style="margin-bottom:10px;">' +
            '<select id="tp-sync-week-sel" class="tr-select-input" style="flex:1;" aria-label="Hedef hafta">' +
              weeks.map(function (w) {
                return '<option value="' + w.week + '">' + w.week + '. Haftaya Kadar Aç (' + esc(w.title) + ')</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="tp-sync-week-btn">Seçili Haftaya Kadar Aç</button>' +
        '</div>' +

        '<div class="tr-tp-card">' +
          '<h4 style="margin:0 0 6px; font-family:var(--font-book);">Öğrenci Modu Ayarları</h4>' +
          '<p class="tr-example-card__note" style="margin-bottom:12px;">Öğrencinin kendi ekranında serbest gezinme hakkını veya yalnızca Hata Defteri kayıtlarını yönetebilirsiniz.</p>' +
          '<div class="tr-filter-group">' +
            '<button type="button" class="bookmark-pill" id="tp-toggle-student-free">' +
              (st.freeBrowse ? 'Öğrenci Serbest Gezinme: Açık' : 'Öğrenci Serbest Gezinme: Kapalı') +
            '</button>' +
            '<button type="button" class="bookmark-pill" id="tp-clear-mistakes-btn">Sadece Hata Defterini Temizle (' + st.mistakes.length + ')</button>' +
          '</div>' +
        '</div>' +

        '<div class="tr-tp-card">' +
          '<h4 style="margin:0 0 6px; font-family:var(--font-book);">Öğretmen / Veli PIN Ayarı</h4>' +
          '<p class="tr-example-card__note" style="margin-bottom:12px;">Öğrencinin cevap anahtarına yanlışlıkla girmemesi için 4–8 haneli kişisel PIN belirleyebilirsiniz.</p>' +
          '<form id="tp-pin-change-form" class="tr-vocab-controls">' +
            '<input type="password" id="tp-new-pin" class="tr-search-input" inputmode="numeric" minlength="4" maxlength="8" placeholder="Yeni PIN (4–8 rakam)" required style="flex:1; min-width:160px;">' +
            '<button type="submit" class="bookmark-pill bookmark-pill--accent">PIN Kaydet</button>' +
            '<button type="button" class="tr-mini-btn" id="tp-pin-reset-btn">Varsayılana Dön (1923)</button>' +
          '</form>' +
        '</div>' +

        '<div class="tr-tp-card">' +
          '<h4 style="margin:0 0 6px; font-family:var(--font-book);">İlerleme Yedekleme &amp; Geri Yükleme</h4>' +
          '<p class="tr-example-card__note" style="margin-bottom:12px;">Öğrencinin tüm Türkçe ilerlemesini JSON dosyası olarak yedekleyip başka bir bilgisayarda geri yükleyebilirsiniz.</p>' +
          '<div class="tr-filter-group">' +
            '<button type="button" class="bookmark-pill" id="tp-backup-export-btn">Yedek İndir (.json)</button>' +
            '<label class="bookmark-pill" style="cursor:pointer;">Yedek Yükle (.json)<input type="file" id="tp-backup-import-input" accept="application/json,.json" hidden></label>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById('tp-sync-week-btn').addEventListener('click', function () {
      const targetW = Number(document.getElementById('tp-sync-week-sel').value);
      if (targetW <= 1) {
        if (b && b.showToast) b.showToast('1. hafta zaten başlangıçtan itibaren açıktır.');
        return;
      }
      if (confirm('1. haftadan ' + (targetW - 1) + '. haftaya kadar olan haftalar tamamlandı olarak işaretlenip ' + targetW + '. hafta aktif edilsin mi?')) {
        if (b && b.unlockUpToWeek) b.unlockUpToWeek(targetW);
        if (b && b.showToast) b.showToast(targetW + '. haftaya kadar kilitler açıldı.');
        renderManageTab(stage);
      }
    });

    document.getElementById('tp-toggle-student-free').addEventListener('click', function () {
      if (b && b.setFreeBrowse) b.setFreeBrowse(!st.freeBrowse);
      renderManageTab(stage);
      if (b && b.showToast) b.showToast(!st.freeBrowse ? 'Öğrenci Serbest Gezinme açıldı.' : 'Öğrenci Serbest Gezinme kapatıldı.');
    });

    document.getElementById('tp-clear-mistakes-btn').addEventListener('click', function () {
      if (!st.mistakes.length) {
        if (b && b.showToast) b.showToast('Hata Defteri zaten boş.');
        return;
      }
      if (confirm('Hata Defterindeki ' + st.mistakes.length + ' soru temizlensin mi?')) {
        if (b && b.clearMistakes) b.clearMistakes();
        renderManageTab(stage);
        if (b && b.showToast) b.showToast('Hata Defteri temizlendi.');
      }
    });

    document.getElementById('tp-pin-change-form').addEventListener('submit', function (e) {
      e.preventDefault();
      const val = (document.getElementById('tp-new-pin').value || '').trim();
      if (!/^\d{4,8}$/.test(val)) {
        if (b && b.showToast) b.showToast('PIN yalnızca 4 ile 8 arasında rakamdan oluşmalıdır.');
        return;
      }
      setSavedPin(val);
      document.getElementById('tp-new-pin').value = '';
      if (b && b.showToast) b.showToast('Yeni Öğretmen / Veli PIN kodu kaydedildi!');
    });

    document.getElementById('tp-pin-reset-btn').addEventListener('click', function () {
      setSavedPin(DEFAULT_PIN);
      if (b && b.showToast) b.showToast('PIN varsayılan değere (1923) sıfırlandı.');
    });

    document.getElementById('tp-backup-export-btn').addEventListener('click', function () {
      const payload = {
        app: 'ASIES-TR',
        version: 1,
        exportedAt: new Date().toISOString(),
        student: getStudentMeta(),
        state: b ? b.getState() : {}
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'asies-turkce-ilerleme-yedegi.json';
      a.click();
      URL.revokeObjectURL(url);
      if (b && b.showToast) b.showToast('Türkçe ilerleme yedeği indirildi!');
    });

    document.getElementById('tp-backup-import-input').addEventListener('change', function (e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        try {
          const parsed = JSON.parse(String(reader.result || '{}'));
          const nextState = parsed && parsed.state ? parsed.state : parsed;
          if (!nextState || !Array.isArray(nextState.completedWeeks)) {
            throw new Error('Geçersiz yedek formatı');
          }
          if (b && b.replaceState && b.replaceState(nextState)) {
            if (b.showToast) b.showToast('Öğrenci ilerleme yedeği başarıyla geri yüklendi!');
            renderManageTab(stage);
          }
        } catch (err) {
          if (b && b.showToast) b.showToast('Yedek dosyası okunamadı. Geçerli bir ASIES JSON yedeği seçin.');
        }
      };
      reader.readAsText(file, 'utf-8');
    });
  }

  /* ==========================================================================
     BAŞLATMA
     ========================================================================== */
  function initTeacherMode() {
    const triggerBtn = document.getElementById('teacher-mode-trigger');
    const pinDlg = document.getElementById('tr-teacher-pin-dialog');
    const pinForm = document.getElementById('tr-pin-form');
    const pinInput = document.getElementById('tr-pin-input');
    const pinErr = document.getElementById('tr-pin-error');
    const pinCloseBtn = document.getElementById('tr-pin-close-btn');
    const pinCancelBtn = document.getElementById('tr-pin-cancel-btn');

    const teacherDlg = document.getElementById('tr-teacher-dialog');
    const teacherCloseBtn = document.getElementById('tr-teacher-close-btn');
    const openPanelBtn = document.getElementById('teacher-open-panel-btn');
    const keysToggleBtn = document.getElementById('teacher-keys-toggle');
    const boardToggleBtn = document.getElementById('teacher-board-toggle');
    const exitBtn = document.getElementById('teacher-exit-btn');

    if (triggerBtn) {
      triggerBtn.addEventListener('click', function () {
        if (isTeacherActive) {
          openTeacherDialog(activePanelTab);
        } else {
          openPinDialog();
        }
      });
    }

    if (pinCloseBtn && pinDlg) pinCloseBtn.addEventListener('click', function () { pinDlg.close(); });
    if (pinCancelBtn && pinDlg) pinCancelBtn.addEventListener('click', function () { pinDlg.close(); });

    if (pinForm) {
      pinForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const entered = (pinInput && pinInput.value ? pinInput.value : '').trim();
        if (entered === getSavedPin()) {
          if (pinDlg && pinDlg.open) pinDlg.close();
          enterTeacherMode(true);
        } else if (pinErr) {
          pinErr.textContent = 'PIN kodu hatalı. Lütfen tekrar deneyin.';
          pinErr.hidden = false;
          if (pinInput) {
            pinInput.select();
            pinInput.focus();
          }
        }
      });
    }

    if (teacherCloseBtn && teacherDlg) {
      teacherCloseBtn.addEventListener('click', function () { teacherDlg.close(); });
    }

    if (openPanelBtn) {
      openPanelBtn.addEventListener('click', function () { openTeacherDialog(activePanelTab); });
    }

    if (keysToggleBtn) {
      keysToggleBtn.addEventListener('click', function () {
        showKeys = !showKeys;
        applyTeacherUiState();
        const b = bridge();
        if (b && b.showToast) {
          b.showToast(showKeys
            ? 'Canlı Cevap Anahtarı açıldı (Hafta ve Tema testlerinde görünür).'
            : 'Canlı Cevap Anahtarı kapatıldı.');
        }
      });
    }

    if (boardToggleBtn) {
      boardToggleBtn.addEventListener('click', function () {
        boardMode = !boardMode;
        applyTeacherUiState();
        const b = bridge();
        if (b && b.showToast) {
          b.showToast(boardMode ? 'Akıllı Tahta Sunum Modu açıldı.' : 'Normal görünüm boyutuna dönüldü.');
        }
      });
    }

    if (exitBtn) {
      exitBtn.addEventListener('click', exitTeacherMode);
    }

    document.querySelectorAll('[data-tp-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activePanelTab = btn.getAttribute('data-tp-tab');
        syncPanelTabs();
        renderPanelStage();
      });
    });

    // Oturum içinde daha önce açıldıysa sayfa yenilemesinde koru
    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') {
        isTeacherActive = true;
        applyTeacherUiState();
      }
    } catch (e) {
      // yoksay
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTeacherMode);
  } else {
    initTeacherMode();
  }
})();
