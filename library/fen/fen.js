/**
 * ASIES — 6. Sınıf Fen Bilimleri 36 Haftalık Çalışma Kitabı Motoru
 */
(function (global) {
  'use strict';

  const STATE_KEY = 'asies_v1_fen_state';

  const defaultState = {
    subject: 'fen',
    activeWeek: 1,
    activeTermFilter: 'all',
    activeTab: 'lesson',
    completedWeeks: [],
    quizScores: {}
  };

  function loadState() {
    try {
      const raw = global.localStorage.getItem(STATE_KEY);
      if (!raw) return Object.assign({}, defaultState);
      return Object.assign({}, defaultState, JSON.parse(raw), { subject: 'fen' });
    } catch (e) {
      return Object.assign({}, defaultState);
    }
  }

  function saveState(state) {
    try {
      state.subject = 'fen';
      state.updatedAt = new Date().toISOString();
      global.localStorage.setItem(STATE_KEY, JSON.stringify(state));
      if (global.AsiesDB && global.AsiesDB.progress && global.AsiesDB.progress.recordVisit) {
        global.AsiesDB.progress.recordVisit('fen');
      }
    } catch (e) {
      // yoksay
    }
  }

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
    }, 2400);
  }

  document.addEventListener('DOMContentLoaded', function () {
    const weeks = global.FEN_WEEKS || [];
    const holidays = global.FEN_HOLIDAYS || [];
    const state = loadState();
    const quizAnswers = {}; // { [weekNum]: { [qIdx]: chosenIdx } }

    const weekListEl = document.getElementById('fen-week-list');
    const panelLesson = document.getElementById('panel-lesson');
    const panelQuiz = document.getElementById('panel-quiz');
    const panelLab = document.getElementById('panel-lab');

    if (global.AsiesDB) {
      if (global.AsiesDB.progress && global.AsiesDB.progress.recordVisit) {
        global.AsiesDB.progress.recordVisit('fen');
      }
      const student = global.AsiesDB.student.get();
      if (student && student.name) {
        const welcomeEl = document.getElementById('fen-welcome');
        if (welcomeEl) {
          welcomeEl.innerHTML =
            'Hoş geldin <strong>' + escapeHtml(student.name) + '</strong>! <strong>36 haftalık Fen Bilimleri</strong> planında okulunla paralel ilerle, neden-sonuç kur ve bilgini ölç.';
        }
      }
    }

    function updateNotesCount() {
      const countEl = document.getElementById('fen-notes-count');
      if (!countEl || !global.AsiesDB) return;
      const count = global.AsiesDB.notes.count('fen');
      countEl.textContent = count > 0 ? ' (' + count + ')' : '';
    }

    let smartTargetWeek = 1;

    function updateProgress() {
      const total = weeks.length || 36;
      const done = state.completedWeeks.length;
      const pct = Math.round((done / total) * 100);

      const bar = document.getElementById('fen-progress-bar');
      const pctEl = document.getElementById('fen-progress-pct');
      const dashCompPct = document.getElementById('fen-dash-comp-pct');
      const detailEl = document.getElementById('fen-progress-detail');

      if (bar) bar.style.width = pct + '%';
      if (pctEl) pctEl.textContent = '%' + pct + ' Tamamlandı';
      if (dashCompPct) dashCompPct.textContent = '%' + pct;
      if (detailEl) detailEl.textContent = done + ' / ' + total + ' Hafta';

      // Başarı Yüzdesi (çözülen testlerdeki toplam doğru / yanlış)
      let totalCorrect = 0;
      let totalQuestions = 0;
      let weakWeek = null;

      weeks.forEach(function (w) {
        const sc = state.quizScores[w.week];
        if (sc && sc.total > 0) {
          totalCorrect += sc.correct;
          totalQuestions += sc.total;
          const rate = Math.round((sc.correct / sc.total) * 100);
          if (!weakWeek && rate < 70) {
            weakWeek = { week: w.week, rate: rate };
          }
        }
      });

      const totalWrong = Math.max(0, totalQuestions - totalCorrect);
      const accPct = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

      const accPctEl = document.getElementById('fen-dash-acc-pct');
      const accDetailEl = document.getElementById('fen-dash-acc-detail');
      const accSubEl = document.getElementById('fen-dash-acc-sub');

      if (accPctEl) accPctEl.textContent = totalQuestions > 0 ? '%' + accPct : '%0';
      if (accDetailEl) accDetailEl.textContent = totalCorrect + ' Doğru • ' + totalWrong + ' Yanlış';
      if (accSubEl) {
        const solvedCount = Object.keys(state.quizScores).length;
        accSubEl.textContent = solvedCount > 0 ? solvedCount + ' haftalık test çözüldü' : 'Henüz çözülen test yok';
      }

      // Akıllı Yönlendirme ("Sıradaki Adım")
      const smartCard = document.getElementById('fen-smart-card');
      const smartText = document.getElementById('fen-smart-text');
      const smartBtn = document.getElementById('btn-smart-action');

      if (weakWeek) {
        smartTargetWeek = weakWeek.week;
        if (smartCard) smartCard.classList.add('is-warning');
        if (smartText) smartText.textContent = 'Tekrar Önerisi: ' + weakWeek.week + '. Hafta (%' + weakWeek.rate + ' başarı)';
        if (smartBtn) smartBtn.textContent = 'Tekrar Et';
      } else {
        if (smartCard) smartCard.classList.remove('is-warning');
        const nextWeekObj = weeks.find(function (w) { return state.completedWeeks.indexOf(w.week) < 0; });
        if (nextWeekObj) {
          smartTargetWeek = nextWeekObj.week;
          if (smartText) smartText.textContent = 'Sıradaki: ' + nextWeekObj.week + '. Hafta — ' + nextWeekObj.topic;
          if (smartBtn) smartBtn.textContent = 'Çalışmaya Devam Et';
        } else {
          smartTargetWeek = 1;
          if (smartText) smartText.textContent = 'Tebrikler! 36 haftanın tamamını bitirdin.';
          if (smartBtn) smartBtn.textContent = '1. Haftaya Dön';
        }
      }
    }

    const smartActionBtn = document.getElementById('btn-smart-action');
    if (smartActionBtn) {
      smartActionBtn.addEventListener('click', function () {
        state.activeWeek = smartTargetWeek || 1;
        state.activeTermFilter = 'all';
        state.activeTab = 'lesson';
        saveState(state);
        if (global.AsiesAudio) global.AsiesAudio.playPageFlip();
        renderAll();
      });
    }

    function getActiveWeek() {
      return weeks.find(function (w) { return w.week === state.activeWeek; }) || weeks[0];
    }

    function renderWeekList() {
      const filter = state.activeTermFilter;
      const filtered = weeks.filter(function (w) {
        return filter === 'all' || String(w.term) === String(filter);
      });

      const htmlParts = [];
      filtered.forEach(function (w) {
        const isActive = w.week === state.activeWeek;
        const isDone = state.completedWeeks.indexOf(w.week) >= 0;
        const badgeCls = w.rich ? 'fen-unit-badge fen-unit-badge--ready' : 'fen-unit-badge';
        const badgeText = w.rich ? 'Tam İçerik' : 'Kazanım';

        htmlParts.push(
          '<button type="button" class="fen-unit-btn' + (isActive ? ' is-active' : '') + (isDone ? ' is-done' : '') + '" data-week="' + w.week + '">' +
            '<div class="fen-unit-btn__top">' +
              '<span class="fen-unit-btn__num">' + w.week + '. Hafta • ' + escapeHtml(w.dateRange) + (isDone ? ' ✓' : '') + '</span>' +
              '<span class="' + badgeCls + '">' + badgeText + '</span>' +
            '</div>' +
            '<span class="fen-unit-btn__name">' + escapeHtml(w.topic) + '</span>' +
            '<span class="fen-unit-btn__sub">' + escapeHtml(w.unitName) + '</span>' +
          '</button>'
        );

        const hol = holidays.find(function (h) { return h.afterWeek === w.week; });
        if (hol) {
          htmlParts.push(
            '<div class="fen-holiday-pill">📅 ' + escapeHtml(hol.label) + ' (' + escapeHtml(hol.dates) + ')</div>'
          );
        }
      });

      weekListEl.innerHTML = htmlParts.join('');

      weekListEl.querySelectorAll('[data-week]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.activeWeek = Number(btn.getAttribute('data-week')) || 1;
          saveState(state);
          if (global.AsiesAudio) global.AsiesAudio.playPageFlip();
          renderAll();
        });
      });

      document.querySelectorAll('[data-term]').forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-term') === state.activeTermFilter);
      });
    }

    function renderTabs() {
      document.querySelectorAll('[data-fen-tab]').forEach(function (btn) {
        const tab = btn.getAttribute('data-fen-tab');
        btn.classList.toggle('is-active', tab === state.activeTab);
      });
      panelLesson.hidden = state.activeTab !== 'lesson';
      panelQuiz.hidden = state.activeTab !== 'quiz';
      panelLab.hidden = state.activeTab !== 'lab';
    }

    function renderLesson() {
      const w = getActiveWeek();
      if (!w) return;
      const isDone = state.completedWeeks.indexOf(w.week) >= 0;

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

        richHtml =
          '<h3 style="margin:14px 0 6px;font-family:var(--font-book);">Neden – Sonuç Zinciri</h3>' +
          '<div class="fen-cause-grid">' + causesHtml + '</div>' +
          (w.svg ? '<div class="fen-diagram-box">' + w.svg + '<p class="fen-diagram-caption">' + escapeHtml(w.svgCaption) + '</p></div>' : '') +
          '<h3 style="margin:16px 0 6px;font-family:var(--font-book);">Soru – Cevap (Merak Kutusu)</h3>' +
          '<div class="fen-qa-list">' + qaHtml + '</div>';
      } else {
        richHtml =
          '<div class="fen-qa-item" style="margin-top:12px;">' +
            '<strong>📌 Haftalık Özet:</strong> ' + escapeHtml(w.summary) +
            '<p style="margin-top:6px;">Bu haftanın kontrol sorularını çözmek için üstteki <strong>🧪 Haftalık Kontrol Testi</strong> sekmesine geçebilirsin.</p>' +
          '</div>';
      }

      panelLesson.innerHTML =
        '<article class="fen-card">' +
          '<div class="fen-unit-header">' +
            '<div>' +
              '<h2>' + w.week + '. Hafta: ' + escapeHtml(w.topic) + '</h2>' +
              '<p>' + w.term + '. Dönem • ' + escapeHtml(w.dateRange) + ' • ' + escapeHtml(w.unitName) + '</p>' +
            '</div>' +
            '<span class="fen-unit-badge ' + (w.rich ? 'fen-unit-badge--ready' : '') + '">' + (w.rich ? 'Neden–Sonuç + Şema' : 'MEB Kazanım Planı') + '</span>' +
          '</div>' +
          '<div class="fen-outcomes">' + outcomesHtml + '</div>' +
          (w.rich ? '<p style="margin-top:0;">' + escapeHtml(w.summary) + '</p>' : '') +
          richHtml +
          '<div class="fen-action-row">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-complete-week">' +
              (isDone ? '✓ Hafta Tamamlandı (Geri Al)' : '✓ Bu Haftayı Tamamladım') +
            '</button>' +
            '<button type="button" class="bookmark-pill" id="btn-save-week-note">📝 Özeti Notlarıma Ekle</button>' +
          '</div>' +
        '</article>';

      const completeBtn = document.getElementById('btn-complete-week');
      if (completeBtn) {
        completeBtn.addEventListener('click', function () {
          const idx = state.completedWeeks.indexOf(w.week);
          if (idx >= 0) {
            state.completedWeeks.splice(idx, 1);
            showToast(w.week + '. hafta tamamlandı işareti kaldırıldı.');
          } else {
            state.completedWeeks.push(w.week);
            showToast('Harika! ' + w.week + '. hafta tamamlandı.');
          }
          saveState(state);
          updateProgress();
          renderWeekList();
          renderLesson();
        });
      }

      const noteBtn = document.getElementById('btn-save-week-note');
      if (noteBtn) {
        noteBtn.addEventListener('click', function () {
          if (!global.AsiesDB) return;
          const unitNumMatch = (w.unitName || '').match(/^(\d+)\.\s*Ünite/);
          const unitLabel = unitNumMatch ? unitNumMatch[1] + '. Ünite' : 'Genel';
          const outcomeText = (w.outcomes || []).map(function (o) { return o.code + ': ' + o.text; }).join('\n');
          global.AsiesDB.notes.save('fen', {
            title: w.week + '. Hafta — ' + w.topic,
            content: w.summary + '\n\nKazanımlar:\n' + outcomeText,
            meta: { unit: unitLabel, tag: 'Neden-Sonuç' }
          });
          updateNotesCount();
          showToast('Hafta özeti Fen Notlarıma kaydedildi!');
        });
      }
    }

    function renderQuiz() {
      const w = getActiveWeek();
      if (!w) return;

      const questions = w.quiz || [];
      const wAns = quizAnswers[w.week] || {};
      let correctCount = 0;

      const qHtml = questions.map(function (q, qIdx) {
        const chosen = wAns[qIdx];
        const isAnswered = chosen !== undefined;
        if (isAnswered && chosen === q.answer) correctCount++;

        const optsHtml = q.options.map(function (opt, oIdx) {
          let cls = 'fen-opt-btn';
          if (isAnswered) {
            if (oIdx === q.answer) cls += ' is-correct';
            else if (oIdx === chosen) cls += ' is-wrong';
          }
          return '<button type="button" class="' + cls + '" data-q="' + qIdx + '" data-o="' + oIdx + '"' + (isAnswered ? ' disabled' : '') + '>' + escapeHtml(opt) + '</button>';
        }).join('');

        const explainHtml = isAnswered
          ? '<div class="fen-quiz-explain"><strong>' + (chosen === q.answer ? '✅ Doğru! ' : '❌ Yanlış. ') + '</strong>' + escapeHtml(q.explain) + '</div>'
          : '';

        return (
          '<div class="fen-quiz-q">' +
            '<h4>' + (qIdx + 1) + '. ' + escapeHtml(q.q) + '</h4>' +
            '<div class="fen-quiz-options">' + optsHtml + '</div>' +
            explainHtml +
          '</div>'
        );
      }).join('');

      panelQuiz.innerHTML =
        '<article class="fen-card">' +
          '<div class="fen-unit-header">' +
            '<div>' +
              '<h2>' + w.week + '. Hafta Kontrol Testi (' + questions.length + ' Soru)</h2>' +
              '<p>' + escapeHtml(w.topic) + ' • ' + escapeHtml(w.dateRange) + '</p>' +
            '</div>' +
            '<div class="fen-action-row" style="margin-top:0;">' +
              '<span class="fen-unit-badge fen-unit-badge--ready">Skor: ' + correctCount + ' / ' + questions.length + '</span>' +
              '<button type="button" class="bookmark-pill" id="btn-reset-quiz">Testi Sıfırla</button>' +
            '</div>' +
          '</div>' +
          qHtml +
        '</article>';

      panelQuiz.querySelectorAll('.fen-opt-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const qIdx = Number(btn.getAttribute('data-q'));
          const oIdx = Number(btn.getAttribute('data-o'));
          if (!quizAnswers[w.week]) quizAnswers[w.week] = {};
          quizAnswers[w.week][qIdx] = oIdx;

          if (Object.keys(quizAnswers[w.week]).length === questions.length) {
            let finalCorrect = 0;
            questions.forEach(function (q, i) {
              if (quizAnswers[w.week][i] === q.answer) finalCorrect++;
            });
            state.quizScores[w.week] = { correct: finalCorrect, total: questions.length };
            if (state.completedWeeks.indexOf(w.week) < 0) {
              state.completedWeeks.push(w.week);
            }
            saveState(state);
            updateProgress();
            renderWeekList();
            showToast(w.week + '. hafta testi tamamlandı! Skor: ' + finalCorrect + '/' + questions.length);
          }
          renderQuiz();
        });
      });

      const resetBtn = document.getElementById('btn-reset-quiz');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          quizAnswers[w.week] = {};
          renderQuiz();
        });
      }
    }

    function renderLab() {
      panelLab.innerHTML =
        '<article class="fen-card">' +
          '<div class="fen-unit-header">' +
            '<div>' +
              '<h2>🔬 Fen Mini Laboratuvarı</h2>' +
              '<p>Tutulma hizalanmasını ve bileşke kuvvet–sürat hesaplamalarını canlı dene.</p>' +
            '</div>' +
          '</div>' +
          '<div class="fen-lab-grid">' +
            '<div class="fen-lab-box">' +
              '<h3>1. Ünite: Tutulma Hizası Simülatörü</h3>' +
              '<div class="fen-lab-controls">' +
                '<label>Evre Seçimi' +
                  '<select id="lab-eclipse-phase" class="fen-input">' +
                    '<option value="new">Yeni Ay (Güneş – Ay – Dünya)</option>' +
                    '<option value="full">Dolunay (Güneş – Dünya – Ay)</option>' +
                  '</select>' +
                '</label>' +
                '<label>Ay Yörünge Eğikliği (~5°)' +
                  '<select id="lab-eclipse-tilt" class="fen-input">' +
                    '<option value="aligned">Aynı Doğrultuda (0° hizalı)</option>' +
                    '<option value="tilted">Eğik (Gölge üstten/alttan geçer)</option>' +
                  '</select>' +
                '</label>' +
              '</div>' +
              '<div class="fen-lab-result" id="lab-eclipse-out"></div>' +
            '</div>' +
            '<div class="fen-lab-box">' +
              '<h3>2. Ünite: Bileşke Kuvvet &amp; Sürat</h3>' +
              '<div class="fen-lab-controls">' +
                '<label>Batı Kuvveti (N) <input type="number" id="lab-f-west" class="fen-input" value="15" min="0" max="200"></label>' +
                '<label>Doğu Kuvveti (N) <input type="number" id="lab-f-east" class="fen-input" value="15" min="0" max="200"></label>' +
                '<label>Alınan Yol (m) <input type="number" id="lab-dist" class="fen-input" value="120" min="0" max="5000"></label>' +
                '<label>Geçen Zaman (s) <input type="number" id="lab-time" class="fen-input" value="10" min="1" max="1000"></label>' +
              '</div>' +
              '<div class="fen-lab-result" id="lab-force-out"></div>' +
            '</div>' +
          '</div>' +
        '</article>';

      function updateEclipseLab() {
        const phase = document.getElementById('lab-eclipse-phase').value;
        const tilt = document.getElementById('lab-eclipse-tilt').value;
        const out = document.getElementById('lab-eclipse-out');
        if (tilt === 'tilted') {
          out.textContent = 'Tutulma Olmaz: Ay yörüngesi ~5° eğik olduğu için gölge diğer gök cisminin üzerine düşmez.';
          return;
        }
        out.textContent = phase === 'new'
          ? 'Güneş Tutulması! Gündüz vakti Ay’ın gölgesi Dünya’daki dar bir alana düşer.'
          : 'Ay Tutulması! Gece tarafında Dünya’nın büyük gölgesi Ay’ı örter.';
      }

      function updateForceLab() {
        const fw = Number(document.getElementById('lab-f-west').value) || 0;
        const fe = Number(document.getElementById('lab-f-east').value) || 0;
        const dist = Number(document.getElementById('lab-dist').value) || 0;
        const time = Math.max(1, Number(document.getElementById('lab-time').value) || 1);

        const diff = Math.abs(fe - fw);
        const dir = fe === fw ? 'Dengelenmiş Kuvvet (R = 0 N)' : (fe > fw ? diff + ' N Doğu (Dengelenmemiş)' : diff + ' N Batı (Dengelenmemiş)');
        const speed = (dist / time).toFixed(1);

        document.getElementById('lab-force-out').innerHTML =
          'Bileşke Kuvvet: ' + dir + '<br>Sabit Sürat: v = ' + dist + ' / ' + time + ' = ' + speed + ' m/s';
      }

      document.getElementById('lab-eclipse-phase').addEventListener('change', updateEclipseLab);
      document.getElementById('lab-eclipse-tilt').addEventListener('change', updateEclipseLab);
      ['lab-f-west', 'lab-f-east', 'lab-dist', 'lab-time'].forEach(function (id) {
        document.getElementById(id).addEventListener('input', updateForceLab);
      });

      updateEclipseLab();
      updateForceLab();
    }

    function renderAll() {
      renderWeekList();
      renderTabs();
      renderLesson();
      renderQuiz();
      renderLab();
      updateProgress();
      updateNotesCount();
    }

    document.querySelectorAll('[data-fen-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeTab = btn.getAttribute('data-fen-tab');
        saveState(state);
        if (global.AsiesAudio) global.AsiesAudio.playPageFlip();
        renderTabs();
      });
    });

    document.querySelectorAll('[data-term]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeTermFilter = btn.getAttribute('data-term');
        saveState(state);
        renderWeekList();
      });
    });

    renderAll();
  });
})(window);
