/**
 * ASIES — 6. Sınıf Matematik Etkileşimli Uygulama Motoru
 */
(function () {
  'use strict';

  const PROGRESS_KEY = 'asies_v1_math_progress';
  const DATA = window.ASIES_MATH_DATA;
  if (!DATA) return;

  const state = {
    activeTab: 'topics',
    activeUnitId: DATA.units[0].id,
    activeTopicId: DATA.units[0].topics[0].id,
    completedTopics: loadCompleted(),
    quizFilter: 'all',
    quizQuestions: [],
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    cardFilter: 'all'
  };

  function loadCompleted() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCompleted() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(state.completedTopics));
    } catch (e) {
      // yoksay
    }
  }

  function getAllTopics() {
    const list = [];
    DATA.units.forEach(function (u) {
      u.topics.forEach(function (t) {
        list.push({ unit: u, topic: t });
      });
    });
    return list;
  }

  function findTopic(topicId) {
    return getAllTopics().find(function (item) {
      return item.topic.id === topicId;
    }) || getAllTopics()[0];
  }

  function showToast(msg) {
    const el = document.getElementById('math-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      el.classList.remove('is-visible');
    }, 2600);
  }

  function initStudentBanner() {
    if (window.AsiesDB) {
      window.AsiesDB.progress.recordVisit('math');
      const student = window.AsiesDB.student.get();
      const greet = document.getElementById('math-welcome');
      if (greet && student && student.name) {
        greet.innerHTML = 'Hoş geldin <strong>' + escapeHtml(student.name) + '</strong>! 6. Sınıf Matematik çalışma kitabında kaldığın yerden devam edebilirsin.';
      }
      updateNoteCountBadge();
    }
  }

  function updateNoteCountBadge() {
    const badge = document.getElementById('math-notes-count');
    if (badge && window.AsiesDB) {
      const count = window.AsiesDB.notes.count('math');
      badge.textContent = count > 0 ? ' (' + count + ')' : '';
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ========================================================================
     1. SEKMELER
     ======================================================================== */
  function initTabs() {
    document.querySelectorAll('[data-math-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.getAttribute('data-math-tab');
        state.activeTab = target;
        document.querySelectorAll('[data-math-tab]').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        document.querySelectorAll('[data-math-panel]').forEach(function (p) {
          p.classList.toggle('is-active', p.getAttribute('data-math-panel') === target);
        });
      });
    });
  }

  /* ========================================================================
     2. KONU ANLATIMLARI & İLERLEME
     ======================================================================== */
  function renderProgress() {
    const all = getAllTopics();
    const total = all.length;
    const done = state.completedTopics.filter(function (id) {
      return all.some(function (x) { return x.topic.id === id; });
    }).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    const text = document.getElementById('math-progress-text');
    const bar = document.getElementById('math-progress-fill');
    if (text) text.textContent = done + ' / ' + total + ' konu tamamlandı (%' + pct + ')';
    if (bar) bar.style.width = pct + '%';
  }

  function renderSidebar() {
    const container = document.getElementById('math-sidebar');
    if (!container) return;

    container.innerHTML = DATA.units.map(function (unit) {
      const itemsHtml = unit.topics.map(function (topic) {
        const isActive = topic.id === state.activeTopicId;
        const isDone = state.completedTopics.includes(topic.id);
        return (
          '<li>' +
            '<button type="button" class="math-topic-btn' + (isActive ? ' is-active' : '') + '" data-topic-id="' + topic.id + '">' +
              '<span>' + escapeHtml(topic.title) + '</span>' +
              (isDone ? '<span class="math-topic-check" title="Tamamlandı">✓</span>' : '') +
            '</button>' +
          '</li>'
        );
      }).join('');

      return (
        '<div class="math-unit-box">' +
          '<button type="button" class="math-unit-toggle" data-unit-toggle="' + unit.id + '">' +
            '<div>' +
              '<span class="math-unit-badge">' + escapeHtml(unit.number) + '</span>' +
              '<span class="math-unit-name">' + escapeHtml(unit.title) + '</span>' +
            '</div>' +
          '</button>' +
          '<ul class="math-topic-list">' + itemsHtml + '</ul>' +
        '</div>'
      );
    }).join('');

    container.querySelectorAll('[data-topic-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeTopicId = btn.getAttribute('data-topic-id');
        renderSidebar();
        renderReader();
      });
    });
  }

  function renderReader() {
    const reader = document.getElementById('math-reader');
    if (!reader) return;

    const current = findTopic(state.activeTopicId);
    const unit = current.unit;
    const topic = current.topic;
    const isDone = state.completedTopics.includes(topic.id);

    const all = getAllTopics();
    const idx = all.findIndex(function (x) { return x.topic.id === topic.id; });
    const prevTopic = idx > 0 ? all[idx - 1].topic : null;
    const nextTopic = idx < all.length - 1 ? all[idx + 1].topic : null;

    const explanationHtml = topic.explanation.map(function (p) {
      return '<p>' + escapeHtml(p) + '</p>';
    }).join('');

    const formulasHtml = topic.formulas.map(function (f) {
      return '<li>' + escapeHtml(f) + '</li>';
    }).join('');

    const examplesHtml = topic.examples.map(function (ex, i) {
      const steps = ex.steps.map(function (s) {
        return '<li>' + escapeHtml(s) + '</li>';
      }).join('');
      return (
        '<div class="math-example-card">' +
          '<h3>Çözümlü Örnek ' + (i + 1) + '</h3>' +
          '<p class="math-example-question">' + escapeHtml(ex.question) + '</p>' +
          '<ol class="math-example-steps">' + steps + '</ol>' +
          '<span class="math-example-answer">Sonuç: ' + escapeHtml(ex.answer) + '</span>' +
        '</div>'
      );
    }).join('');

    reader.innerHTML =
      '<div class="math-reader__meta">' +
        '<span class="math-unit-badge">' + escapeHtml(unit.number + ' • ' + unit.title) + '</span>' +
        '<span class="math-topic-check">' + (isDone ? '✓ Tamamlandı' : 'Devam Ediyor') + '</span>' +
      '</div>' +
      '<h2 class="math-reader__title">' + escapeHtml(topic.title) + '</h2>' +
      '<p class="math-reader__summary">' + escapeHtml(topic.summary) + '</p>' +
      '<div class="math-reader__body">' + explanationHtml + '</div>' +
      '<div class="math-formula-box">' +
        '<h3>Önemli Kurallar &amp; Formüller</h3>' +
        '<ul class="math-formula-list">' + formulasHtml + '</ul>' +
      '</div>' +
      examplesHtml +
      '<div class="math-tip-box"><strong>Altın İpucu:</strong> ' + escapeHtml(topic.tip) + '</div>' +
      '<div class="math-reader__actions">' +
        '<div class="math-action-group">' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-toggle-complete">' +
            (isDone ? '✓ Tamamlandı (Geri Al)' : 'Konuyu Tamamla') +
          '</button>' +
          '<button type="button" class="bookmark-pill" id="btn-save-quick-note">' +
            'Notlarıma Ekle' +
          '</button>' +
        '</div>' +
        '<div class="math-action-group">' +
          (prevTopic ? '<button type="button" class="bookmark-pill" data-nav-topic="' + prevTopic.id + '">← Önceki</button>' : '') +
          (nextTopic ? '<button type="button" class="bookmark-pill" data-nav-topic="' + nextTopic.id + '">Sonraki →</button>' : '') +
        '</div>' +
      '</div>';

    document.getElementById('btn-toggle-complete').addEventListener('click', function () {
      if (state.completedTopics.includes(topic.id)) {
        state.completedTopics = state.completedTopics.filter(function (id) { return id !== topic.id; });
        showToast('Konu tamamlandı işareti kaldırıldı.');
      } else {
        state.completedTopics.push(topic.id);
        showToast('Harika! "' + topic.title + '" tamamlandı.');
      }
      saveCompleted();
      renderProgress();
      renderSidebar();
      renderReader();
    });

    document.getElementById('btn-save-quick-note').addEventListener('click', function () {
      if (!window.AsiesDB) return;
      window.AsiesDB.notes.save('math', {
        title: topic.quickNote.title,
        content: topic.quickNote.content,
        meta: { unit: unit.number, tag: 'Özet' }
      });
      updateNoteCountBadge();
      showToast('Konu özeti Matematik Notlarım defterine kaydedildi!');
    });

    reader.querySelectorAll('[data-nav-topic]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeTopicId = btn.getAttribute('data-nav-topic');
        renderSidebar();
        renderReader();
      });
    });
  }

  /* ========================================================================
     3. MATEMATİK LABORATUVARI (3 CANLI ARAÇ)
     ======================================================================== */
  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function initFractionLab() {
    const ids = ['frac-a-num', 'frac-a-den', 'frac-b-num', 'frac-b-den', 'frac-op'];
    const calc = function () {
      const n1 = parseInt(document.getElementById('frac-a-num').value, 10) || 0;
      const d1 = parseInt(document.getElementById('frac-a-den').value, 10) || 1;
      const n2 = parseInt(document.getElementById('frac-b-num').value, 10) || 0;
      const d2 = parseInt(document.getElementById('frac-b-den').value, 10) || 1;
      const op = document.getElementById('frac-op').value;
      const out = document.getElementById('frac-output');

      if (d1 === 0 || d2 === 0) {
        out.innerHTML = '<strong>Uyarı:</strong> Payda 0 olamaz!';
        return;
      }
      if (op === 'div' && n2 === 0) {
        out.innerHTML = '<strong>Uyarı:</strong> 0’a bölme yapılamaz!';
        return;
      }

      let rawN = 0;
      let rawD = 1;
      let stepText = '';

      if (op === 'add') {
        rawN = n1 * d2 + n2 * d1;
        rawD = d1 * d2;
        stepText = 'Paydaları eşitle: (' + (n1 * d2) + '/' + rawD + ') + (' + (n2 * d1) + '/' + rawD + ') = ' + rawN + '/' + rawD;
      } else if (op === 'sub') {
        rawN = n1 * d2 - n2 * d1;
        rawD = d1 * d2;
        stepText = 'Paydaları eşitle: (' + (n1 * d2) + '/' + rawD + ') − (' + (n2 * d1) + '/' + rawD + ') = ' + rawN + '/' + rawD;
      } else if (op === 'mul') {
        rawN = n1 * n2;
        rawD = d1 * d2;
        stepText = 'Pay×Pay / Payda×Payda: (' + n1 + '×' + n2 + ') / (' + d1 + '×' + d2 + ') = ' + rawN + '/' + rawD;
      } else {
        rawN = n1 * d2;
        rawD = d1 * n2;
        stepText = 'İkinciyi ters çevirip çarp: (' + n1 + '/' + d1 + ') × (' + d2 + '/' + n2 + ') = ' + rawN + '/' + rawD;
      }

      if (rawD < 0) {
        rawN = -rawN;
        rawD = -rawD;
      }
      const g = gcd(rawN, rawD);
      const simpN = rawN / g;
      const simpD = rawD / g;
      const decimal = (simpN / simpD).toFixed(3).replace(/\.?0+$/, '').replace('.', ',');

      let visualHtml = '';
      if (simpN >= 0 && simpD > 0 && simpD <= 24 && simpN <= simpD) {
        visualHtml = '<div class="math-frac-visual" aria-label="Kesir modeli">';
        for (let i = 0; i < simpD; i++) {
          visualHtml += '<span class="math-frac-cell' + (i < simpN ? ' is-filled' : '') + '"></span>';
        }
        visualHtml += '</div>';
      }

      out.innerHTML =
        '<div><strong>Adım:</strong> ' + escapeHtml(stepText) + '</div>' +
        '<div style="margin-top:6px;"><strong>En Sade Sonuç:</strong> ' + simpN + (simpD === 1 ? '' : '/' + simpD) + ' &nbsp;(Ondalık: ' + decimal + ')</div>' +
        visualHtml;
    };

    ids.forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', calc);
      if (el) el.addEventListener('change', calc);
    });
    calc();
  }

  function initDivisibilityLab() {
    const input = document.getElementById('div-number-input');
    const out = document.getElementById('div-output');
    if (!input || !out) return;

    const analyze = function () {
      const n = parseInt(input.value, 10);
      if (!Number.isFinite(n) || n < 2 || n > 1000000) {
        out.innerHTML = 'Lütfen 2 ile 1.000.000 arasında bir doğal sayı gir.';
        return;
      }

      const rules = [2, 3, 4, 5, 6, 9, 10];
      const badges = rules.map(function (r) {
        const ok = n % r === 0;
        return '<span class="math-div-badge ' + (ok ? 'math-div-badge--yes' : 'math-div-badge--no') + '">' + r + ': ' + (ok ? 'Evet' : 'Hayır') + '</span>';
      }).join('');

      // Asal çarpanlar
      let temp = n;
      const factors = [];
      let d = 2;
      while (d * d <= temp) {
        while (temp % d === 0) {
          factors.push(d);
          temp = temp / d;
        }
        d++;
      }
      if (temp > 1) factors.push(temp);

      const isPrime = factors.length === 1;
      const counts = {};
      factors.forEach(function (f) { counts[f] = (counts[f] || 0) + 1; });
      const factorStr = Object.keys(counts).map(function (k) {
        return counts[k] > 1 ? k + '^' + counts[k] : k;
      }).join(' × ');

      out.innerHTML =
        '<div><strong>Durum:</strong> ' + n + (isPrime ? ' bir <strong>ASAL SAYIDIR</strong>!' : ' asal sayı değildir.') + '</div>' +
        '<div style="margin-top:6px;"><strong>Asal Çarpanlarına Ayrılışı:</strong> ' + escapeHtml(factorStr) + '</div>' +
        '<div class="math-div-badges">' + badges + '</div>';
    };

    input.addEventListener('input', analyze);
    analyze();
  }

  function initGeometryLab() {
    const angleInput = document.getElementById('geo-angle-input');
    const angleOut = document.getElementById('geo-angle-output');
    const shapeSel = document.getElementById('geo-shape-select');
    const baseInput = document.getElementById('geo-base-input');
    const heightInput = document.getElementById('geo-height-input');
    const areaOut = document.getElementById('geo-area-output');
    const svgBox = document.getElementById('geo-svg-box');

    const updateAngle = function () {
      const a = parseFloat(angleInput.value);
      if (!Number.isFinite(a) || a <= 0 || a >= 180) {
        angleOut.innerHTML = '0° ile 180° arasında bir açı gir.';
        return;
      }
      const comp = a < 90 ? (90 - a) + '°' : 'Yok (90°’den büyük)';
      const supp = (180 - a) + '°';
      const type = a < 90 ? 'Dar Açı' : (a === 90 ? 'Dik Açı' : 'Geniş Açı');
      angleOut.innerHTML =
        '<strong>Tür:</strong> ' + type + ' &nbsp;|&nbsp; ' +
        '<strong>Tümleri:</strong> ' + comp + ' &nbsp;|&nbsp; ' +
        '<strong>Bütünleri:</strong> ' + supp;
    };

    const updateArea = function () {
      const shape = shapeSel.value;
      const b = parseFloat(baseInput.value) || 0;
      const h = parseFloat(heightInput.value) || 0;
      if (b <= 0 || h <= 0) {
        areaOut.innerHTML = 'Taban ve yükseklik 0’dan büyük olmalıdır.';
        return;
      }
      if (shape === 'triangle') {
        const area = (b * h) / 2;
        areaOut.innerHTML = '<strong>Üçgen Alanı:</strong> (' + b + ' × ' + h + ') ÷ 2 = <strong>' + area + ' cm²</strong>';
        svgBox.innerHTML =
          '<svg width="220" height="120" viewBox="0 0 220 120" aria-label="Üçgen çizimi">' +
            '<polygon points="30,100 190,100 120,20" fill="rgba(143,166,104,0.32)" stroke="#6F854C" stroke-width="2.5"/>' +
            '<line x1="120" y1="20" x2="120" y2="100" stroke="#B4533E" stroke-width="2" stroke-dasharray="4 3"/>' +
            '<text x="110" y="115" font-size="12" fill="currentColor" text-anchor="middle">taban = ' + b + ' cm</text>' +
            '<text x="128" y="64" font-size="12" fill="currentColor">h = ' + h + '</text>' +
          '</svg>';
      } else {
        const area = b * h;
        areaOut.innerHTML = '<strong>Paralelkenar Alanı:</strong> ' + b + ' × ' + h + ' = <strong>' + area + ' cm²</strong>';
        svgBox.innerHTML =
          '<svg width="220" height="120" viewBox="0 0 220 120" aria-label="Paralelkenar çizimi">' +
            '<polygon points="50,24 195,24 165,98 20,98" fill="rgba(143,166,104,0.32)" stroke="#6F854C" stroke-width="2.5"/>' +
            '<line x1="50" y1="24" x2="50" y2="98" stroke="#B4533E" stroke-width="2" stroke-dasharray="4 3"/>' +
            '<text x="95" y="114" font-size="12" fill="currentColor" text-anchor="middle">taban = ' + b + ' cm</text>' +
            '<text x="58" y="64" font-size="12" fill="currentColor">h = ' + h + '</text>' +
          '</svg>';
      }
    };

    if (angleInput) {
      angleInput.addEventListener('input', updateAngle);
      updateAngle();
    }
    if (shapeSel && baseInput && heightInput) {
      shapeSel.addEventListener('change', updateArea);
      baseInput.addEventListener('input', updateArea);
      heightInput.addEventListener('input', updateArea);
      updateArea();
    }
  }

  /* ========================================================================
     4. KONU TESTLERİ
     ======================================================================== */
  function startQuiz(unitFilter) {
    state.quizFilter = unitFilter || 'all';
    state.quizQuestions = DATA.quiz.filter(function (q) {
      return state.quizFilter === 'all' || q.unitId === state.quizFilter;
    });
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    renderQuiz();
  }

  function renderQuiz() {
    const box = document.getElementById('math-quiz-box');
    const scoreEl = document.getElementById('math-quiz-score');
    if (!box) return;

    const total = state.quizQuestions.length;
    if (scoreEl) {
      scoreEl.textContent = 'Doğru: ' + state.quizScore + ' / ' + total;
    }

    if (state.quizIndex >= total) {
      const pct = total ? Math.round((state.quizScore / total) * 100) : 0;
      box.innerHTML =
        '<div class="math-quiz-card">' +
          '<h3 class="math-quiz-question">Test Tamamlandı! 🎉</h3>' +
          '<p>Toplam <strong>' + total + '</strong> sorudan <strong>' + state.quizScore + '</strong> doğru yaptın (Başarı: <strong>%' + pct + '</strong>).</p>' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-quiz-restart">Testi Tekrar Çöz</button>' +
        '</div>';
      document.getElementById('btn-quiz-restart').addEventListener('click', function () {
        startQuiz(state.quizFilter);
      });
      return;
    }

    const q = state.quizQuestions[state.quizIndex];
    const unit = DATA.units.find(function (u) { return u.id === q.unitId; });
    const letters = ['A', 'B', 'C', 'D'];

    const optsHtml = q.options.map(function (opt, i) {
      return (
        '<button type="button" class="math-quiz-opt" data-opt-index="' + i + '">' +
          '<strong>' + letters[i] + ')</strong> ' + escapeHtml(opt) +
        '</button>'
      );
    }).join('');

    box.innerHTML =
      '<div class="math-quiz-card">' +
        '<div class="math-reader__meta">' +
          '<span class="math-unit-badge">' + escapeHtml(unit ? unit.number : 'Matematik') + '</span>' +
          '<span>Soru ' + (state.quizIndex + 1) + ' / ' + total + '</span>' +
        '</div>' +
        '<h3 class="math-quiz-question">' + escapeHtml(q.question) + '</h3>' +
        '<div class="math-quiz-options">' + optsHtml + '</div>' +
        '<div id="math-quiz-feedback"></div>' +
      '</div>';

    box.querySelectorAll('[data-opt-index]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.quizAnswered) return;
        state.quizAnswered = true;
        const chosen = parseInt(btn.getAttribute('data-opt-index'), 10);
        const isCorrect = chosen === q.correctIndex;
        if (isCorrect) state.quizScore++;

        box.querySelectorAll('[data-opt-index]').forEach(function (b) {
          b.disabled = true;
          const idx = parseInt(b.getAttribute('data-opt-index'), 10);
          if (idx === q.correctIndex) b.classList.add('is-correct');
          else if (idx === chosen) b.classList.add('is-wrong');
        });

        const fb = document.getElementById('math-quiz-feedback');
        fb.innerHTML =
          '<div class="math-quiz-feedback">' +
            '<strong>' + (isCorrect ? '✓ Doğru!' : '✗ Yanlış.') + '</strong> ' + escapeHtml(q.explanation) +
            '<div style="margin-top:12px;">' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-quiz-next">' +
                (state.quizIndex + 1 < total ? 'Sonraki Soru →' : 'Sonucu Gör') +
              '</button>' +
            '</div>' +
          '</div>';

        if (scoreEl) scoreEl.textContent = 'Doğru: ' + state.quizScore + ' / ' + total;

        document.getElementById('btn-quiz-next').addEventListener('click', function () {
          state.quizIndex++;
          state.quizAnswered = false;
          renderQuiz();
        });
      });
    });
  }

  function initQuiz() {
    const sel = document.getElementById('math-quiz-filter');
    if (sel) {
      DATA.units.forEach(function (u) {
        const opt = document.createElement('option');
        opt.value = u.id;
        opt.textContent = u.number + ' — ' + u.title;
        sel.appendChild(opt);
      });
      sel.addEventListener('change', function () {
        startQuiz(sel.value);
      });
    }
    startQuiz('all');
  }

  /* ========================================================================
     5. KAVRAM KARTLARI
     ======================================================================== */
  function renderFlashcards() {
    const grid = document.getElementById('math-cards-grid');
    if (!grid) return;

    const list = DATA.flashcards.filter(function (c) {
      return state.cardFilter === 'all' || c.unitId === state.cardFilter;
    });

    grid.innerHTML = list.map(function (c) {
      const unit = DATA.units.find(function (u) { return u.id === c.unitId; });
      return (
        '<div class="math-flashcard" tabindex="0" role="button" aria-label="Kavram kartını çevir: ' + escapeHtml(c.term) + '">' +
          '<div class="math-flashcard__inner">' +
            '<div class="math-flashcard__face math-flashcard__front">' +
              '<span class="math-unit-badge">' + escapeHtml(unit ? unit.number : '') + '</span>' +
              '<h3>' + escapeHtml(c.term) + '</h3>' +
              '<span class="math-flashcard__hint">Çevirmek için tıkla</span>' +
            '</div>' +
            '<div class="math-flashcard__face math-flashcard__back">' +
              '<p style="margin:0;">' + escapeHtml(c.definition) + '</p>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    grid.querySelectorAll('.math-flashcard').forEach(function (card) {
      const toggle = function () { card.classList.toggle('is-flipped'); };
      card.addEventListener('click', toggle);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
    });
  }

  function initFlashcards() {
    const sel = document.getElementById('math-cards-filter');
    if (sel) {
      DATA.units.forEach(function (u) {
        const opt = document.createElement('option');
        opt.value = u.id;
        opt.textContent = u.number + ' — ' + u.title;
        sel.appendChild(opt);
      });
      sel.addEventListener('change', function () {
        state.cardFilter = sel.value;
        renderFlashcards();
      });
    }
    renderFlashcards();
  }

  /* Başlat */
  document.addEventListener('DOMContentLoaded', function () {
    initStudentBanner();
    initTabs();
    renderProgress();
    renderSidebar();
    renderReader();
    initFractionLab();
    initDivisibilityLab();
    initGeometryLab();
    initQuiz();
    initFlashcards();
  });
})();
