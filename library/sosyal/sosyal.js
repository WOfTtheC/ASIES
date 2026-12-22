/**
 * ASIES — Sosyal Bilgiler Etkileşimli Ders Motoru (sosyal.js)
 * Konu anlatımı, ilerleme takibi, tek tıkla notlara ekleme, tarih şeridi,
 * etkileşimli quiz, kavram kartları ve aranabilir sözlük.
 */
(function () {
  'use strict';

  const PROGRESS_KEY = 'asies_v1_sosyal_done_topics';
  const WEEKS_KEY = 'asies_v1_sosyal_done_weeks';

  // Görünür ışık dalga boyu durakları — Piramit SVG gradyanı ile birebir senkron (700 nm Kırmızı -> 380 nm Mor)
  const SPECTRUM_STOPS = [
    { t: 0.000, r: 220, g: 42,  b: 42,  name: 'Kırmızı' },
    { t: 0.188, r: 245, g: 98,  b: 22,  name: 'Kırmızı-Turuncu' },
    { t: 0.281, r: 252, g: 148, b: 12,  name: 'Turuncu' },
    { t: 0.375, r: 240, g: 204, b: 24,  name: 'Sarı' },
    { t: 0.500, r: 112, g: 194, b: 52,  name: 'Sarı-Yeşil' },
    { t: 0.578, r: 38,  g: 166, b: 86,  name: 'Yeşil' },
    { t: 0.672, r: 24,  g: 152, b: 198, name: 'Camgöbeği' },
    { t: 0.766, r: 34,  g: 108, b: 214, name: 'Mavi' },
    { t: 0.859, r: 66,  g: 68,  b: 184, name: 'Çivit' },
    { t: 1.000, r: 138, g: 42,  b: 178, name: 'Mor' }
  ];

  function getSpectrumColor(t) {
    const clamped = Math.max(0, Math.min(1, t));
    let s1 = SPECTRUM_STOPS[0];
    let s2 = SPECTRUM_STOPS[SPECTRUM_STOPS.length - 1];
    for (let i = 0; i < SPECTRUM_STOPS.length - 1; i++) {
      if (clamped >= SPECTRUM_STOPS[i].t && clamped <= SPECTRUM_STOPS[i + 1].t) {
        s1 = SPECTRUM_STOPS[i];
        s2 = SPECTRUM_STOPS[i + 1];
        break;
      }
    }
    const span = (s2.t - s1.t) || 1;
    const localT = (clamped - s1.t) / span;
    const r = Math.round(s1.r + (s2.r - s1.r) * localT);
    const g = Math.round(s1.g + (s2.g - s1.g) * localT);
    const b = Math.round(s1.b + (s2.b - s1.b) * localT);
    const nm = Math.round(700 - clamped * 320);
    const name = localT < 0.5 ? s1.name : s2.name;
    return {
      color: 'rgb(' + r + ', ' + g + ', ' + b + ')',
      soft: 'rgba(' + r + ', ' + g + ', ' + b + ', 0.28)',
      faint: 'rgba(' + r + ', ' + g + ', ' + b + ', 0.09)',
      border: 'rgba(' + r + ', ' + g + ', ' + b + ', 0.52)',
      nm: nm,
      name: name
    };
  }

  function loadWeekDoneSet() {
    try {
      const raw = localStorage.getItem(WEEKS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveWeekDoneSet(set) {
    try {
      localStorage.setItem(WEEKS_KEY, JSON.stringify(Array.from(set)));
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

  function loadDoneSet() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveDoneSet(set) {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(Array.from(set)));
    } catch (e) {
      // yoksay
    }
  }

  function showToast(msg) {
    const el = document.getElementById('asies-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      el.classList.remove('is-visible');
    }, 2600);
  }

  function init() {
    const data = window.SOSYAL_DATA;
    if (!data) return;

    const db = window.AsiesDB;
    if (db) {
      db.progress.recordVisit('sosyal');
      const student = db.student.get();
      const greetEl = document.getElementById('sosyal-greeting');
      if (student && student.name && greetEl) {
        greetEl.innerHTML =
          'Hoş geldin <strong>' + escapeHtml(student.name) + '</strong>! 6. Sınıf Sosyal Bilgiler kitabının 3 öğrenme alanını buradan adım adım keşfedebilirsin.';
      }
      updateNotesBadge();
    }

    const doneSet = loadDoneSet();
    const totalTopics = data.units.reduce(function (acc, u) { return acc + u.topics.length; }, 0);

    let activeUnitId = data.units[0].id;
    let activeTopicId = data.units[0].topics[0].id;

    // --- Mod Sekmeleri ---
    const tabs = document.querySelectorAll('.mode-tab[data-panel]');
    const panels = document.querySelectorAll('.mode-panel');
    function switchTab(targetPanelId) {
      tabs.forEach(function (t) {
        t.setAttribute('aria-selected', String(t.getAttribute('data-panel') === targetPanelId));
      });
      panels.forEach(function (p) {
        p.hidden = p.id !== targetPanelId;
      });
    }
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        switchTab(tab.getAttribute('data-panel'));
      });
    });

    // Üst "Tarih Şeridi ↓" ve alttaki "Yukarı Çık ↑" butonları
    const jumpTimelineBtn = document.getElementById('btn-jump-timeline');
    if (jumpTimelineBtn) {
      jumpTimelineBtn.addEventListener('click', function () {
        switchTab('panel-haftalar');
        const target = document.getElementById('tarih-seridi-bolumu');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
    const backTopBtn = document.getElementById('btn-back-top');
    if (backTopBtn) {
      backTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    function jumpToTopic(topicId) {
      const weeks = window.SOSYAL_WEEKS || [];
      const firstWeek = weeks.find(function (w) { return w.topicId === topicId; });
      switchTab('panel-haftalar');
      if (firstWeek) {
        openWeekWorkspace(firstWeek.week, 'lesson');
      }
    }

    // --- Not Sayacı ---
    function updateNotesBadge() {
      const badge = document.getElementById('sosyal-notes-count');
      if (!badge || !window.AsiesDB) return;
      const c = window.AsiesDB.notes.count('sosyal');
      badge.textContent = c > 0 ? 'Notlarım (' + c + ')' : 'Notlarım';
    }

    // --- İlerleme Çubuğu ---
    function updateProgressUI() {
      const count = doneSet.size;
      const pct = Math.round((count / totalTopics) * 100);
      const label = document.getElementById('progress-label');
      const fill = document.getElementById('progress-fill');
      if (label) label.textContent = count + ' / ' + totalTopics + ' konu tamamlandı (%' + pct + ')';
      if (fill) fill.style.width = pct + '%';
    }

    // --- Ünite Seçici ---
    function renderUnits() {
      const container = document.getElementById('unit-selector');
      if (!container) return;
      container.innerHTML = '';
      data.units.forEach(function (u) {
        const doneInUnit = u.topics.filter(function (t) { return doneSet.has(t.id); }).length;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'unit-pill' + (u.id === activeUnitId ? ' is-active' : '');
        btn.innerHTML =
          '<span class="unit-pill__tag">' + escapeHtml(u.tag) + '</span>' +
          '<span class="unit-pill__title">' + escapeHtml(u.title) + '</span>' +
          '<span class="unit-pill__meta">' + escapeHtml(u.pages) + ' &bull; ' + doneInUnit + '/' + u.topics.length + ' tamamlandı</span>';
        btn.addEventListener('click', function () {
          activeUnitId = u.id;
          activeTopicId = u.topics[0].id;
          renderUnits();
          renderTopicSidebar();
          renderLesson();
        });
        container.appendChild(btn);
      });
    }

    function getActiveUnit() {
      return data.units.find(function (u) { return u.id === activeUnitId; }) || data.units[0];
    }

    function getActiveTopic() {
      const unit = getActiveUnit();
      return unit.topics.find(function (t) { return t.id === activeTopicId; }) || unit.topics[0];
    }

    // --- Sol Konu Listesi ---
    function renderTopicSidebar() {
      const unit = getActiveUnit();
      const heading = document.getElementById('sidebar-unit-title');
      const list = document.getElementById('topic-list');
      if (heading) heading.textContent = unit.tag + ': ' + unit.title;
      if (!list) return;
      list.innerHTML = '';
      unit.topics.forEach(function (t, idx) {
        const isDone = doneSet.has(t.id);
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'topic-btn' + (t.id === activeTopicId ? ' is-active' : '') + (isDone ? ' is-done' : '');
        btn.innerHTML =
          '<span class="topic-btn__check" aria-hidden="true">' + (isDone ? '&#10003;' : (idx + 1)) + '</span>' +
          '<span>' + escapeHtml(t.title) + '<span class="topic-btn__pages">' + escapeHtml(t.pages) + '</span></span>';
        btn.addEventListener('click', function () {
          activeTopicId = t.id;
          renderTopicSidebar();
          renderLesson();
        });
        li.appendChild(btn);
        list.appendChild(li);
      });
    }

    // --- Sağ Konu Anlatımı ---
    function renderLesson() {
      const unit = getActiveUnit();
      const topic = getActiveTopic();
      const article = document.getElementById('lesson-article');
      if (!article) return;

      const isDone = doneSet.has(topic.id);
      const chipsHtml = topic.concepts.map(function (c) {
        return '<span class="concept-chip">' + escapeHtml(c) + '</span>';
      }).join('');

      const sectionsHtml = topic.sections.map(function (s) {
        let html = '<div class="lesson-card"><h3>' + escapeHtml(s.heading) + '</h3>';
        if (s.body) html += '<p>' + escapeHtml(s.body) + '</p>';
        if (s.bullets && s.bullets.length) {
          html += '<ul>' + s.bullets.map(function (b) {
            return '<li>' + escapeHtml(b) + '</li>';
          }).join('') + '</ul>';
        }
        html += '</div>';
        return html;
      }).join('');

      const infoHtml = topic.infoBox
        ? '<aside class="bilgi-kutusu"><p class="bilgi-kutusu__title">' + escapeHtml(topic.infoBox.title) + '</p><p>' + escapeHtml(topic.infoBox.text) + '</p></aside>'
        : '';

      article.innerHTML =
        '<div class="lesson-article__meta">' +
          '<span class="lesson-badge">' + escapeHtml(unit.tag) + ' &bull; ' + escapeHtml(topic.pages) + '</span>' +
        '</div>' +
        '<h2>' + escapeHtml(topic.title) + '</h2>' +
        '<p class="lesson-lead">' + escapeHtml(topic.lead) + '</p>' +
        '<div class="concept-chips" aria-label="Anahtar kavramlar">' + chipsHtml + '</div>' +
        '<div class="lesson-sections">' + sectionsHtml + '</div>' +
        infoHtml +
        '<div class="lesson-actions">' +
          '<div class="lesson-actions__group">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-toggle-done">' +
              (isDone ? '&#10003; Tamamlandı (Geri Al)' : 'Konuyu Tamamlandı İşaretle') +
            '</button>' +
            '<button type="button" class="bookmark-pill" id="btn-save-summary-note">' +
              'Bu Özeti Notlarıma Ekle' +
            '</button>' +
            '<button type="button" class="bookmark-pill" id="btn-go-topic-quiz">' +
              'Konu Testini Çöz (20 Soru)' +
            '</button>' +
          '</div>' +
          '<a class="bookmark-pill" href="sosyalnotes.html">Not Defterini Aç &rarr;</a>' +
        '</div>';

      const goQuizBtn = document.getElementById('btn-go-topic-quiz');
      if (goQuizBtn) {
        goQuizBtn.addEventListener('click', function () {
          switchTab('panel-quiz');
          openTopicQuizDirectly(topic.id);
          const qBox = document.getElementById('quiz-box');
          if (qBox) qBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }

      const toggleBtn = document.getElementById('btn-toggle-done');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
          if (doneSet.has(topic.id)) {
            doneSet.delete(topic.id);
            showToast('Konu tamamlandı işareti kaldırıldı.');
          } else {
            doneSet.add(topic.id);
            showToast('Tebrikler! "' + topic.title + '" tamamlandı.');
          }
          saveDoneSet(doneSet);
          updateProgressUI();
          renderUnits();
          renderTopicSidebar();
          renderLesson();
        });
      }

      const saveNoteBtn = document.getElementById('btn-save-summary-note');
      if (saveNoteBtn) {
        saveNoteBtn.addEventListener('click', function () {
          if (!window.AsiesDB) return;
          const summaryLines = [topic.lead];
          topic.sections.forEach(function (s) {
            summaryLines.push('\n• ' + s.heading);
            if (s.bullets && s.bullets.length) {
              s.bullets.forEach(function (b) { summaryLines.push('  - ' + b); });
            } else if (s.body) {
              summaryLines.push('  ' + s.body);
            }
          });
          window.AsiesDB.notes.save('sosyal', {
            title: topic.title + ' (Konu Özeti)',
            content: summaryLines.join('\n'),
            meta: { unit: unit.tag + ' — ' + unit.title, color: 'sage' }
          });
          updateNotesBadge();
          showToast('Özet, Sosyal Bilgiler Notlarım defterine eklendi!');
        });
      }
    }

    // --- Tarih Şeridi ---
    let activeEra = 'Tümü';
    function renderTimeline() {
      const filtersEl = document.getElementById('timeline-filters');
      const listEl = document.getElementById('timeline-list');
      if (!filtersEl || !listEl) return;

      const eras = ['Tümü', 'İlk Türk Devletleri', 'İslam Medeniyeti', 'Türk-İslam', 'Anadolu'];
      filtersEl.innerHTML = '';
      eras.forEach(function (era) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'filter-chip' + (era === activeEra ? ' is-active' : '');
        b.textContent = era;
        b.addEventListener('click', function () {
          activeEra = era;
          renderTimeline();
        });
        filtersEl.appendChild(b);
      });

      const items = activeEra === 'Tümü'
        ? data.timeline
        : data.timeline.filter(function (i) { return i.era === activeEra; });

      listEl.innerHTML = items.map(function (item) {
        return (
          '<article class="timeline-item">' +
            '<div class="timeline-item__top">' +
              '<span class="timeline-year">' + escapeHtml(item.year) + '</span>' +
              '<span class="timeline-era">' + escapeHtml(item.era) + '</span>' +
            '</div>' +
            '<h3>' + escapeHtml(item.title) + '</h3>' +
            '<p>' + escapeHtml(item.desc) + '</p>' +
          '</article>'
        );
      }).join('');
    }

    // --- Konu Bazlı Testler (Açılır-Kapanır: Ünite -> Konular -> 20 Soruluk Test; Tersiyle Geri Kapanır) ---
    let quizOpenUnitId = null;
    let quizTopicId = null;
    let quizQuestions = [];
    let quizIdx = 0;
    let quizScore = 0;
    let quizAnswered = false;

    function prepareShuffledQuestion(rawQ) {
      const pairs = rawQ.options.map(function (text, idx) {
        return { text: text, isCorrect: idx === rawQ.answer };
      });
      const shuffled = shuffleArray(pairs);
      const newAnswer = shuffled.findIndex(function (p) { return p.isCorrect; });
      return Object.assign({}, rawQ, {
        options: shuffled.map(function (p) { return p.text; }),
        answer: newAnswer
      });
    }

    function getTopicMeta(topicId) {
      for (let i = 0; i < data.units.length; i++) {
        const u = data.units[i];
        const t = u.topics.find(function (x) { return x.id === topicId; });
        if (t) return { unit: u, topic: t };
      }
      return { unit: data.units[0], topic: data.units[0].topics[0] };
    }

    function toggleQuizUnit(unitId) {
      if (quizOpenUnitId === unitId) {
        quizOpenUnitId = null;
        quizTopicId = null;
        quizQuestions = [];
      } else {
        quizOpenUnitId = unitId;
        quizTopicId = null;
        quizQuestions = [];
      }
      renderQuizFilters();
      renderQuizQuestion();
    }

    function toggleQuizTopic(topicId) {
      if (quizTopicId === topicId) {
        quizTopicId = null;
        quizQuestions = [];
        renderQuizFilters();
        renderQuizQuestion();
        return;
      }
      startQuiz(topicId);
    }

    function openTopicQuizDirectly(topicId) {
      const meta = getTopicMeta(topicId);
      quizOpenUnitId = meta.unit.id;
      startQuiz(topicId);
    }

    function startQuiz(topicId) {
      const bank = window.SOSYAL_TOPIC_QUIZZES || {};
      if (!bank[topicId]) return;
      const meta = getTopicMeta(topicId);
      quizOpenUnitId = meta.unit.id;
      quizTopicId = topicId;
      quizQuestions = bank[topicId].map(prepareShuffledQuestion);
      quizIdx = 0;
      quizScore = 0;
      quizAnswered = false;
      renderQuizFilters();
      renderQuizQuestion();
    }

    function renderQuizFilters() {
      const el = document.getElementById('quiz-filters');
      if (!el) return;
      el.className = 'quiz-accordion';
      el.innerHTML = '';
      const bank = window.SOSYAL_TOPIC_QUIZZES || {};

      data.units.forEach(function (u) {
        const isOpen = quizOpenUnitId === u.id;
        const item = document.createElement('div');
        item.className = 'quiz-unit-item' + (isOpen ? ' is-open' : '');

        const uBtn = document.createElement('button');
        uBtn.type = 'button';
        uBtn.className = 'quiz-unit-toggle';
        uBtn.setAttribute('aria-expanded', String(isOpen));
        uBtn.innerHTML =
          '<div>' +
            '<span class="unit-pill__tag" style="margin-bottom:4px;">' + escapeHtml(u.tag) + '</span>' +
            '<div class="quiz-unit-toggle__title">' + escapeHtml(u.title) + '</div>' +
          '</div>' +
          '<span class="quiz-unit-toggle__hint">' +
            (isOpen ? 'Konuları Gizle &#9652;' : u.topics.length + ' Konu Göster &#9662;') +
          '</span>';
        uBtn.addEventListener('click', function () { toggleQuizUnit(u.id); });
        item.appendChild(uBtn);

        if (isOpen) {
          const topicsWrap = document.createElement('div');
          topicsWrap.className = 'quiz-unit-topics';
          u.topics.forEach(function (t, idx) {
            const count = (bank[t.id] || []).length;
            const isTopicActive = quizTopicId === t.id;
            const tBtn = document.createElement('button');
            tBtn.type = 'button';
            tBtn.className = 'quiz-topic-toggle' + (isTopicActive ? ' is-active' : '');
            tBtn.setAttribute('aria-expanded', String(isTopicActive));
            tBtn.innerHTML =
              '<span>' + (idx + 1) + '. ' + escapeHtml(t.title) + '</span>' +
              '<span class="quiz-topic-toggle__meta">' +
                (isTopicActive ? 'Testi Kapat &#9652;' : count + ' Soruluk Testi Aç &#9662;') +
              '</span>';
            tBtn.addEventListener('click', function () { toggleQuizTopic(t.id); });
            topicsWrap.appendChild(tBtn);
          });
          item.appendChild(topicsWrap);
        }

        el.appendChild(item);
      });
    }

    function renderQuizQuestion() {
      const box = document.getElementById('quiz-box');
      if (!box) return;

      if (!quizTopicId || !quizQuestions.length) {
        box.hidden = true;
        box.innerHTML = '';
        return;
      }

      box.hidden = false;
      const meta = getTopicMeta(quizTopicId);

      if (quizIdx >= quizQuestions.length) {
        const pct = quizQuestions.length ? Math.round((quizScore / quizQuestions.length) * 100) : 0;
        box.innerHTML =
          '<div class="quiz-header">' +
            '<span class="lesson-badge">' + escapeHtml(meta.topic.title) + '</span>' +
            '<strong>Başarı: %' + pct + '</strong>' +
          '</div>' +
          '<h3 class="quiz-question">Sonucun: ' + quizScore + ' / ' + quizQuestions.length + ' Doğru</h3>' +
          '<p>' + (pct >= 80 ? 'Harika iş çıkardın! Bu konuya çok iyi hâkimsin.' : pct >= 50 ? 'Güzel gidiyorsun, eksik kalan noktaları konu anlatımından tekrar edebilirsin.' : 'Konu anlatımına veya Kırmızı Alan özetine göz atıp testi tekrar çözebilirsin.') + '</p>' +
          '<div class="form-actions">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="quiz-restart">Bu Konu Testini Tekrar Çöz</button>' +
            '<button type="button" class="bookmark-pill" id="quiz-close-btn">Testi Kapat</button>' +
            '<button type="button" class="bookmark-pill" id="quiz-go-lesson">Konu Anlatımına Dön</button>' +
          '</div>';
        document.getElementById('quiz-restart').addEventListener('click', function () {
          startQuiz(quizTopicId);
        });
        document.getElementById('quiz-close-btn').addEventListener('click', function () {
          toggleQuizTopic(quizTopicId);
        });
        document.getElementById('quiz-go-lesson').addEventListener('click', function () {
          jumpToTopic(quizTopicId);
        });
        return;
      }

      const item = quizQuestions[quizIdx];
      const letters = ['A', 'B', 'C', 'D'];
      box.innerHTML =
        '<div class="quiz-header">' +
          '<span class="lesson-badge">' + escapeHtml(meta.topic.title) + ' &bull; Soru ' + (quizIdx + 1) + ' / ' + quizQuestions.length + '</span>' +
          '<strong>Doğru: ' + quizScore + '</strong>' +
        '</div>' +
        '<p class="quiz-question">' + escapeHtml(item.q) + '</p>' +
        '<div class="quiz-options" id="quiz-options">' +
          item.options.map(function (opt, i) {
            return '<button type="button" class="quiz-option" data-idx="' + i + '"><strong>' + letters[i] + ')</strong> ' + escapeHtml(opt) + '</button>';
          }).join('') +
        '</div>' +
        '<div id="quiz-feedback-slot"></div>';

      quizAnswered = false;
      box.querySelectorAll('.quiz-option').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (quizAnswered) return;
          quizAnswered = true;
          const chosen = Number(btn.getAttribute('data-idx'));
          const isCorrect = chosen === item.answer;
          if (isCorrect) quizScore++;

          box.querySelectorAll('.quiz-option').forEach(function (ob) {
            const idx = Number(ob.getAttribute('data-idx'));
            ob.disabled = true;
            if (idx === item.answer) ob.classList.add('is-correct');
            else if (idx === chosen) ob.classList.add('is-wrong');
          });

          const slot = document.getElementById('quiz-feedback-slot');
          slot.innerHTML =
            '<div class="quiz-feedback' + (isCorrect ? '' : ' is-wrong') + '">' +
              '<strong>' + (isCorrect ? 'Doğru!' : 'Yanlış cevap.') + '</strong> ' + escapeHtml(item.explain) +
            '</div>' +
            '<div class="form-actions"><button type="button" class="bookmark-pill bookmark-pill--accent" id="quiz-next">' +
              (quizIdx + 1 < quizQuestions.length ? 'Sonraki Soru &rarr;' : 'Sonucu Gör') +
            '</button></div>';

          document.getElementById('quiz-next').addEventListener('click', function () {
            quizIdx++;
            renderQuizQuestion();
          });
        });
      });
    }

    // --- Kavram Kartları & Sözlük ---
    let cardIdx = 0;
    let cardFlipped = false;

    function renderFlashcard() {
      const card = document.getElementById('flashcard-btn');
      const counter = document.getElementById('flashcard-counter');
      if (!card) return;
      const item = data.glossary[cardIdx];
      card.innerHTML =
        '<span class="flashcard__label">' + (cardFlipped ? 'Tanım (Çevirmek için tıkla)' : 'Kavram (Tanımı görmek için tıkla)') + '</span>' +
        (cardFlipped
          ? '<p class="flashcard__def">' + escapeHtml(item.def) + '</p>'
          : '<p class="flashcard__term">' + escapeHtml(item.term) + '</p>');
      if (counter) counter.textContent = (cardIdx + 1) + ' / ' + data.glossary.length;
    }

    function renderGlossary(query) {
      const grid = document.getElementById('glossary-grid');
      if (!grid) return;
      const q = (query || '').trim().toLocaleLowerCase('tr-TR');
      const filtered = q
        ? data.glossary.filter(function (g) {
            return g.term.toLocaleLowerCase('tr-TR').includes(q) || g.def.toLocaleLowerCase('tr-TR').includes(q);
          })
        : data.glossary;

      if (!filtered.length) {
        grid.innerHTML = '<div class="empty-state">Aradığın kavrama uygun sonuç bulunamadı.</div>';
        return;
      }

      grid.innerHTML = filtered.map(function (g) {
        return '<dl class="glossary-card"><dt>' + escapeHtml(g.term) + '</dt><dd>' + escapeHtml(g.def) + '</dd></dl>';
      }).join('');
    }

    const fcBtn = document.getElementById('flashcard-btn');
    const fcPrev = document.getElementById('fc-prev');
    const fcNext = document.getElementById('fc-next');
    const searchInput = document.getElementById('glossary-search');

    if (fcBtn) {
      fcBtn.addEventListener('click', function () {
        cardFlipped = !cardFlipped;
        renderFlashcard();
      });
    }
    if (fcPrev) {
      fcPrev.addEventListener('click', function () {
        cardIdx = (cardIdx - 1 + data.glossary.length) % data.glossary.length;
        cardFlipped = false;
        renderFlashcard();
      });
    }
    if (fcNext) {
      fcNext.addEventListener('click', function () {
        cardIdx = (cardIdx + 1) % data.glossary.length;
        cardFlipped = false;
        renderFlashcard();
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        renderGlossary(searchInput.value);
      });
    }

    // --- Etkinlik 1: Türkiye & Dünya Başkentleri Koordinat Hesaplayıcı ---
    function initCoordinateCalculator() {
      const presets = data.coordinatePresets || [];
      const selA = document.getElementById('coord-preset-a');
      const selB = document.getElementById('coord-preset-b');
      const latA = document.getElementById('lat-a');
      const lonA = document.getElementById('lon-a');
      const latB = document.getElementById('lat-b');
      const lonB = document.getElementById('lon-b');
      if (!selA || !selB || !latA || !lonA || !latB || !lonB) return;

      function fmtLat(v) { return Math.abs(v) + '°' + (v >= 0 ? 'K' : 'G'); }
      function fmtLon(v) { return Math.abs(v) + '°' + (v >= 0 ? 'D' : 'B'); }
      function fmtHemi(la, lo) { return (la >= 0 ? 'Kuzey' : 'Güney') + ' & ' + (lo >= 0 ? 'Doğu' : 'Batı') + ' Y.K.'; }
      function fmtMin(m) {
        if (m < 60) return m + ' dakika';
        const h = Math.floor(m / 60);
        const rem = m % 60;
        return m + ' dk (' + h + ' sa' + (rem ? ' ' + rem + ' dk' : '') + ')';
      }

      const optionsHtml = '<option value="">— Özel Koordinat —</option>' + presets.map(function (p, i) {
        return '<option value="' + i + '">' + escapeHtml(p.name) + ' (' + fmtLat(p.lat) + ', ' + fmtLon(p.lon) + ')</option>';
      }).join('');
      selA.innerHTML = optionsHtml;
      selB.innerHTML = optionsHtml;
      selA.value = '4';  // Ankara
      selB.value = '12'; // Londra
      latA.value = presets[4].lat;
      lonA.value = presets[4].lon;
      latB.value = presets[12].lat;
      lonB.value = presets[12].lon;

      function updateCoordUI() {
        const la = Number(latA.value);
        const loa = Number(lonA.value);
        const lb = Number(latB.value);
        const lob = Number(lonB.value);

        document.getElementById('lat-a-val').textContent = fmtLat(la);
        document.getElementById('lon-a-val').textContent = fmtLon(loa);
        document.getElementById('lat-b-val').textContent = fmtLat(lb);
        document.getElementById('lon-b-val').textContent = fmtLon(lob);

        const latDiff = Math.abs(la - lb);
        const kmDist = latDiff * 111;
        const lonDiff = Math.abs(loa - lob);
        const minDiff = lonDiff * 4;

        const resEl = document.getElementById('coord-results');
        if (resEl) {
          resEl.innerHTML =
            '<div class="coord-metric">' +
              '<span class="coord-metric__label">Kuzey–Güney Paralel Mesafesi</span>' +
              '<span class="coord-metric__val">' + kmDist.toLocaleString('tr-TR') + ' km</span>' +
              '<span class="coord-metric__formula">' + latDiff + ' paralel &times; 111 km</span>' +
            '</div>' +
            '<div class="coord-metric coord-metric--sun">' +
              '<span class="coord-metric__label">Yerel Saat Farkı</span>' +
              '<span class="coord-metric__val">' + fmtMin(minDiff) + '</span>' +
              '<span class="coord-metric__formula">' + lonDiff + ' meridyen &times; 4 dk</span>' +
            '</div>' +
            '<div class="coord-metric">' +
              '<span class="coord-metric__label">A Noktası Koordinatı</span>' +
              '<span class="coord-metric__val">' + fmtLat(la) + ' — ' + fmtLon(loa) + '</span>' +
              '<span class="coord-metric__formula">' + fmtHemi(la, loa) + '</span>' +
            '</div>' +
            '<div class="coord-metric coord-metric--sun">' +
              '<span class="coord-metric__label">B Noktası Koordinatı</span>' +
              '<span class="coord-metric__val">' + fmtLat(lb) + ' — ' + fmtLon(lob) + '</span>' +
              '<span class="coord-metric__formula">' + fmtHemi(lb, lob) + '</span>' +
            '</div>';
        }

        // Dünya Koordinat Izgarası (-120°B..155°D -> x: 45..395, -60°G..70°K -> y: 195..25)
        const svg = document.getElementById('coord-svg');
        if (svg) {
          const isDark = document.documentElement.classList.contains('theme-dark-forest') || document.body.classList.contains('theme-dark-forest');
          const bgFill = isDark ? '#12221B' : '#F4EEDB';
          const gridStroke = isDark ? 'rgba(183,212,122,0.28)' : '#D8CAA6';
          const txtFill = isDark ? '#DCE6D8' : '#625A48';
          const ptTxtFill = isDark ? '#F6F8F0' : '#3A3428';
          const mapX = function (lon) { return 45 + ((lon + 120) / 275) * 350; };
          const mapY = function (lat) { return 195 - ((lat + 60) / 130) * 170; };
          let grid = '<rect x="45" y="25" width="350" height="170" rx="8" fill="' + bgFill + '" stroke="#8FA668" stroke-width="1.5"/>';
          [-60, -30, 0, 30, 60].forEach(function (lat) {
            const y = mapY(lat);
            const isEq = lat === 0;
            grid += '<line x1="45" y1="' + y + '" x2="395" y2="' + y + '" stroke="' + (isEq ? '#D46A5E' : gridStroke) + '" stroke-width="' + (isEq ? '1.4' : '1') + '" stroke-dasharray="' + (isEq ? '' : '3 3') + '"/>';
            grid += '<text x="6" y="' + (y + 4) + '" font-size="9.5" fill="' + txtFill + '" font-family="Nunito, sans-serif">' + (isEq ? '0° Ekv.' : fmtLat(lat)) + '</text>';
          });
          [-100, -50, 0, 50, 100, 150].forEach(function (lon) {
            const x = mapX(lon);
            const isPm = lon === 0;
            grid += '<line x1="' + x + '" y1="25" x2="' + x + '" y2="195" stroke="' + (isPm ? '#8FA668' : gridStroke) + '" stroke-width="' + (isPm ? '1.4' : '1') + '" stroke-dasharray="' + (isPm ? '' : '3 3') + '"/>';
            grid += '<text x="' + (x - 14) + '" y="213" font-size="9.5" fill="' + txtFill + '" font-family="Nunito, sans-serif">' + (isPm ? '0° Grn' : fmtLon(lon)) + '</text>';
          });
          const ax = mapX(loa), ay = mapY(la), bx = mapX(lob), by = mapY(lb);
          grid += '<line x1="' + ax + '" y1="' + ay + '" x2="' + bx + '" y2="' + by + '" stroke="#8FA668" stroke-width="2.2" stroke-dasharray="5 4"/>';
          grid += '<circle cx="' + ax + '" cy="' + ay + '" r="7" fill="#6F854C" stroke="#FCF9EE" stroke-width="2"/>';
          grid += '<text x="' + (ax + 9) + '" y="' + (ay + 4) + '" font-size="11" font-weight="700" fill="' + ptTxtFill + '">A</text>';
          grid += '<circle cx="' + bx + '" cy="' + by + '" r="7" fill="#C49A3A" stroke="#FCF9EE" stroke-width="2"/>';
          grid += '<text x="' + (bx + 9) + '" y="' + (by + 4) + '" font-size="11" font-weight="700" fill="' + ptTxtFill + '">B</text>';
          svg.innerHTML = grid;
        }
      }

      selA.addEventListener('change', function () {
        if (selA.value !== '') {
          const p = presets[Number(selA.value)];
          latA.value = p.lat;
          lonA.value = p.lon;
          updateCoordUI();
        }
      });
      selB.addEventListener('change', function () {
        if (selB.value !== '') {
          const p = presets[Number(selB.value)];
          latB.value = p.lat;
          lonB.value = p.lon;
          updateCoordUI();
        }
      });
      [latA, lonA].forEach(function (inp) {
        inp.addEventListener('input', function () { selA.value = ''; updateCoordUI(); });
      });
      [latB, lonB].forEach(function (inp) {
        inp.addEventListener('input', function () { selB.value = ''; updateCoordUI(); });
      });

      updateCoordUI();

      // Tema değiştiğinde koordinat SVG renklerini de güncelle
      const themeBtn = document.querySelector('[data-theme-toggle]');
      if (themeBtn) {
        themeBtn.addEventListener('click', function () {
          setTimeout(updateCoordUI, 30);
        });
      }
    }

    // --- Etkinlik 1.5: Gerçekçi Dünya Haritası (175 Ülke — Sadece Sınırlar, Konumlar ve İsimler) ---
    function initWorldMap() {
      const svg = document.getElementById('world-map-svg');
      const regionsEl = document.getElementById('world-map-regions');
      const searchEl = document.getElementById('world-map-search');
      const readoutEl = document.getElementById('world-map-readout');
      const chipsEl = document.getElementById('world-map-chips');
      const COUNTRIES = window.SOSYAL_WORLD_MAP || [];
      if (!svg || !regionsEl || !searchEl || !readoutEl || !chipsEl || !COUNTRIES.length) return;

      const REGIONS = [
        { id: 'all', label: 'Tüm Dünya', vb: [0, 0, 1000, 480] },
        { id: 'Avrupa', label: 'Avrupa', vb: [445, 36, 175, 130] },
        { id: 'Asya', label: 'Asya', vb: [545, 45, 360, 250] },
        { id: 'Afrika', label: 'Afrika', vb: [435, 145, 210, 255] },
        { id: 'Kuzey Amerika', label: 'Kuzey Amerika', vb: [35, 20, 340, 240] },
        { id: 'Güney Amerika', label: 'Güney Amerika', vb: [235, 220, 185, 255] },
        { id: 'Okyanusya', label: 'Okyanusya', vb: [780, 260, 220, 195] }
      ];

      function projY(lat) { return ((84 - lat) / 142) * 480; }
      function projX(lon) { return ((lon + 180) / 360) * 1000; }
      function fmtPos(c) {
        return Math.abs(c.lat) + '°' + (c.lat >= 0 ? 'K' : 'G') + ', ' + Math.abs(c.lon) + '°' + (c.lon >= 0 ? 'D' : 'B');
      }

      let activeRegion = 'all';
      let viewBox = [0, 0, 1000, 480];
      let selectedName = 'Türkiye';
      let searchQuery = '';
      let isDragging = false;
      let didDrag = false;
      let dragStartX = 0;
      let dragStartY = 0;
      let dragStartVB = [0, 0, 1000, 480];

      function clampViewBox(vb) {
        let w = Math.max(85, Math.min(1000, vb[2]));
        let h = w * 0.48;
        let x = Math.max(0, Math.min(1000 - w, vb[0]));
        let y = Math.max(0, Math.min(480 - h, vb[1]));
        return [x, y, w, h];
      }

      function focusCountry(c) {
        if (!c) return;
        selectedName = c.name;
        const targetW = Math.min(viewBox[2], 240);
        const targetH = targetW * 0.48;
        viewBox = clampViewBox([c.x - targetW / 2, c.y - targetH / 2, targetW, targetH]);
        renderWorldMap();
      }

      function renderWorldMap() {
        const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
        const zoomScale = viewBox[2] / 1000; // 1.0 = tüm dünya, 0.2 = yakınlaştırılmış
        const fontSize = Math.max(2.4, Math.min(7.8, 7.6 * zoomScale));
        const dotR = Math.max(0.8, Math.min(2.4, 2.3 * zoomScale));

        // Kıta filtre butonları
        regionsEl.innerHTML = '';
        REGIONS.forEach(function (r) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'filter-chip' + (r.id === activeRegion ? ' is-active' : '');
          btn.textContent = r.label;
          btn.addEventListener('click', function () {
            activeRegion = r.id;
            viewBox = clampViewBox(r.vb.slice());
            renderWorldMap();
          });
          regionsEl.appendChild(btn);
        });

        svg.setAttribute('viewBox', viewBox.map(function (n) { return n.toFixed(1); }).join(' '));

        let html =
          '<defs>' +
            '<linearGradient id="wm-ocean-grad" x1="0%" y1="0%" x2="0%" y2="100%">' +
              '<stop offset="0%" stop-color="#C8E1EE" />' +
              '<stop offset="50%" stop-color="#DCEEF7" />' +
              '<stop offset="100%" stop-color="#C8E1EE" />' +
            '</linearGradient>' +
            '<linearGradient id="wm-ocean-grad-dark" x1="0%" y1="0%" x2="0%" y2="100%">' +
              '<stop offset="0%" stop-color="#0B1E28" />' +
              '<stop offset="50%" stop-color="#122D3B" />' +
              '<stop offset="100%" stop-color="#0B1E28" />' +
            '</linearGradient>' +
          '</defs>' +
          '<rect class="wm-ocean" x="0" y="0" width="1000" height="480" />';

        // Paralel ve meridyen ızgarası
        [-30, 0, 30, 60].forEach(function (lat) {
          const y = projY(lat).toFixed(1);
          html += '<line class="' + (lat === 0 ? 'wm-equator' : 'wm-grid-line') + '" x1="0" y1="' + y + '" x2="1000" y2="' + y + '" />';
        });
        [-120, -60, 0, 60, 120].forEach(function (lon) {
          const x = projX(lon).toFixed(1);
          html += '<line class="wm-grid-line" x1="' + x + '" y1="0" x2="' + x + '" y2="480" />';
        });

        // 1. Katman: Tüm 175 ülkenin gerçek sınır poligonları
        COUNTRIES.forEach(function (c) {
          const inRegion = activeRegion === 'all' || c.region === activeRegion;
          const isMatch = !q || c.name.toLocaleLowerCase('tr-TR').includes(q);
          const isSelected = c.name === selectedName;
          const isDimmed = (!inRegion && !isSelected) || (q && !isMatch && !isSelected);
          html +=
            '<path class="wm-country-path' + (isSelected ? ' is-active' : '') + (isDimmed ? ' is-dimmed' : '') + '" ' +
              'd="' + c.d + '" data-wm-country="' + escapeHtml(c.name) + '">' +
              '<title>' + escapeHtml(c.name) + ' (' + fmtPos(c) + ')</title>' +
            '</path>';
        });

        // 2. Katman: Ülke konum noktaları ve Türkçe isimleri (yakınlaştıkça tüm ülkeler görünür)
        COUNTRIES.forEach(function (c) {
          const inRegion = activeRegion === 'all' || c.region === activeRegion;
          const isMatch = !q || c.name.toLocaleLowerCase('tr-TR').includes(q);
          const isSelected = c.name === selectedName;
          const showLabel = isSelected || (q && isMatch) || (zoomScale <= 0.42 && inRegion) || (zoomScale > 0.42 && c.major && inRegion);
          if (!showLabel) return;
          const isDimmed = (q && !isMatch && !isSelected);
          const r = isSelected ? dotR * 1.45 : dotR;
          const fs = isSelected ? fontSize * 1.2 : fontSize;
          html +=
            '<circle class="wm-country-dot' + (isSelected ? ' is-active' : '') + '" cx="' + c.x + '" cy="' + c.y + '" r="' + r.toFixed(2) + '" />' +
            '<text class="wm-country-label' + (isSelected ? ' is-active' : '') + (isDimmed ? ' is-dimmed' : '') + '" ' +
              'x="' + c.x + '" y="' + (c.y - r - 1.2 * zoomScale).toFixed(2) + '" text-anchor="middle" font-size="' + fs.toFixed(2) + '">' +
              escapeHtml(c.name) +
            '</text>';
        });

        svg.innerHTML = html;

        // Seçili ülke bilgisi (yalnızca ülke adı ve konumu)
        const selObj = COUNTRIES.find(function (c) { return c.name === selectedName; }) || COUNTRIES[0];
        readoutEl.textContent = selObj.name + ' • ' + fmtPos(selObj);

        svg.querySelectorAll('[data-wm-country]').forEach(function (pathEl) {
          pathEl.addEventListener('click', function () {
            if (didDrag) return;
            selectedName = pathEl.getAttribute('data-wm-country');
            renderWorldMap();
          });
        });

        // Alt ülke isimleri listesi (tıklayınca ülkeye odaklan)
        const chipList = COUNTRIES.filter(function (c) {
          const inRegion = activeRegion === 'all' || c.region === activeRegion;
          const isMatch = !q || c.name.toLocaleLowerCase('tr-TR').includes(q);
          return inRegion && isMatch;
        });
        chipsEl.innerHTML = chipList.map(function (c) {
          return '<button type="button" class="world-map-chip' + (c.name === selectedName ? ' is-active' : '') + '" data-chip-country="' + escapeHtml(c.name) + '">' +
            escapeHtml(c.name) +
          '</button>';
        }).join('');

        chipsEl.querySelectorAll('[data-chip-country]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const target = COUNTRIES.find(function (c) { return c.name === btn.getAttribute('data-chip-country'); });
            focusCountry(target);
          });
        });
      }

      // Yakınlaştır / Uzaklaştır / Sıfırla butonları
      const zoomInBtn = document.getElementById('wm-zoom-in');
      const zoomOutBtn = document.getElementById('wm-zoom-out');
      const zoomResetBtn = document.getElementById('wm-zoom-reset');

      if (zoomInBtn) {
        zoomInBtn.addEventListener('click', function () {
          const cx = viewBox[0] + viewBox[2] / 2;
          const cy = viewBox[1] + viewBox[3] / 2;
          const nw = viewBox[2] * 0.68;
          const nh = nw * 0.48;
          viewBox = clampViewBox([cx - nw / 2, cy - nh / 2, nw, nh]);
          renderWorldMap();
        });
      }
      if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', function () {
          const cx = viewBox[0] + viewBox[2] / 2;
          const cy = viewBox[1] + viewBox[3] / 2;
          const nw = viewBox[2] * 1.45;
          const nh = nw * 0.48;
          viewBox = clampViewBox([cx - nw / 2, cy - nh / 2, nw, nh]);
          renderWorldMap();
        });
      }
      if (zoomResetBtn) {
        zoomResetBtn.addEventListener('click', function () {
          activeRegion = 'all';
          viewBox = [0, 0, 1000, 480];
          renderWorldMap();
        });
      }

      // Sol tık ile sürükleyerek haritada gezinme (pan)
      svg.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        isDragging = true;
        didDrag = false;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragStartVB = viewBox.slice();
        svg.classList.add('is-dragging');
        if (svg.setPointerCapture) {
          try { svg.setPointerCapture(e.pointerId); } catch (err) {}
        }
      });

      svg.addEventListener('pointermove', function (e) {
        if (!isDragging) return;
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        if (!didDrag && Math.hypot(dx, dy) > 4) {
          didDrag = true;
        }
        if (!didDrag) return;
        const rect = svg.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const vbDx = (dx / rect.width) * dragStartVB[2];
        const vbDy = (dy / rect.height) * dragStartVB[3];
        viewBox = clampViewBox([
          dragStartVB[0] - vbDx,
          dragStartVB[1] - vbDy,
          dragStartVB[2],
          dragStartVB[3]
        ]);
        svg.setAttribute('viewBox', viewBox.map(function (n) { return n.toFixed(1); }).join(' '));
      });

      function endDrag(e) {
        if (!isDragging) return;
        isDragging = false;
        svg.classList.remove('is-dragging');
        if (e && svg.releasePointerCapture) {
          try { svg.releasePointerCapture(e.pointerId); } catch (err) {}
        }
        if (didDrag) {
          setTimeout(function () { didDrag = false; }, 0);
        }
      }

      svg.addEventListener('pointerup', endDrag);
      svg.addEventListener('pointercancel', endDrag);
      window.addEventListener('mouseup', endDrag);

      searchEl.addEventListener('input', function () {
        searchQuery = searchEl.value;
        const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
        if (q) {
          const hit = COUNTRIES.find(function (c) { return c.name.toLocaleLowerCase('tr-TR').includes(q); });
          if (hit) {
            focusCountry(hit);
            return;
          }
        }
        renderWorldMap();
      });

      renderWorldMap();
    }

    // --- Etkinlik 2: Kavram Eşleştirme Oyunu (4 Kısım × 9 Hafta) ---
    let matchUnit = 'q1';
    let matchLeftIdx = null;
    let matchMatched = new Set();
    let matchAttempts = 0;
    let matchRightOrder = [];

    function shuffleArray(arr) {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      return copy;
    }

    function startMatchingGame(quarterId) {
      matchUnit = data.matchingGames[quarterId] ? quarterId : 'q1';
      matchLeftIdx = null;
      matchMatched = new Set();
      matchAttempts = 0;
      const game = data.matchingGames[matchUnit];
      matchRightOrder = shuffleArray(game.pairs.map(function (_, idx) { return idx; }));
      renderMatchingUI();
    }

    function renderMatchingUI() {
      const filtersEl = document.getElementById('match-unit-filters');
      const statsEl = document.getElementById('match-stats');
      const boardEl = document.getElementById('match-board');
      if (!filtersEl || !statsEl || !boardEl) return;

      const quarterList = [
        { id: 'q1', label: '1. Kısım (1–9. Hafta)' },
        { id: 'q2', label: '2. Kısım (10–18. Hafta)' },
        { id: 'q3', label: '3. Kısım (19–27. Hafta)' },
        { id: 'q4', label: '4. Kısım (28–36. Hafta)' }
      ];
      filtersEl.innerHTML = '';
      quarterList.forEach(function (u) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'filter-chip' + (u.id === matchUnit ? ' is-active' : '');
        b.textContent = u.label;
        b.addEventListener('click', function () { startMatchingGame(u.id); });
        filtersEl.appendChild(b);
      });

      const game = data.matchingGames[matchUnit];
      statsEl.innerHTML =
        '<span class="lesson-badge">Eşleşen: ' + matchMatched.size + ' / ' + game.pairs.length + '</span>' +
        '<span class="lesson-badge">Deneme: ' + matchAttempts + '</span>';

      const leftHtml = game.pairs.map(function (pair, idx) {
        const isDone = matchMatched.has(idx);
        const isSel = matchLeftIdx === idx;
        return '<button type="button" class="match-card' + (isDone ? ' is-matched' : '') + (isSel ? ' is-selected' : '') + '" data-left="' + idx + '"' + (isDone ? ' disabled' : '') + '>' +
          (isDone ? '&#10003; ' : '') + escapeHtml(pair.left) + '</button>';
      }).join('');

      const rightHtml = matchRightOrder.map(function (origIdx) {
        const pair = game.pairs[origIdx];
        const isDone = matchMatched.has(origIdx);
        return '<button type="button" class="match-card' + (isDone ? ' is-matched' : '') + '" data-right="' + origIdx + '"' + (isDone ? ' disabled' : '') + '>' +
          escapeHtml(pair.right) + '</button>';
      }).join('');

      boardEl.innerHTML =
        '<div class="match-col">' + leftHtml + '</div>' +
        '<div class="match-col">' + rightHtml + '</div>';

      boardEl.querySelectorAll('[data-left]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          matchLeftIdx = Number(btn.getAttribute('data-left'));
          renderMatchingUI();
        });
      });

      boardEl.querySelectorAll('[data-right]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (matchLeftIdx === null) {
            showToast('Önce soldan bir kavram seç!');
            return;
          }
          const rightIdx = Number(btn.getAttribute('data-right'));
          matchAttempts++;
          if (rightIdx === matchLeftIdx) {
            matchMatched.add(matchLeftIdx);
            matchLeftIdx = null;
            renderMatchingUI();
            if (matchMatched.size === game.pairs.length) {
              showToast('Harika! Tüm kavramları ' + matchAttempts + ' denemede eşleştirdin!');
            }
          } else {
            btn.classList.add('is-wrong');
            setTimeout(function () {
              btn.classList.remove('is-wrong');
            }, 450);
          }
        });
      });
    }

    const matchResetBtn = document.getElementById('match-reset-btn');
    if (matchResetBtn) {
      matchResetBtn.addEventListener('click', function () {
        startMatchingGame(matchUnit);
      });
    }

    // --- Yeşil Test (4 Kısım × 9 Hafta × 20 Soru = 80 Soru + Eksik Hafta Analiz Tablosu) ---
    const YESIL_QUARTERS = {
      q1: { title: '1. Kısım Yeşil Test (1–9. Hafta)', weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9], topics: ['u1-t1', 'u1-t2', 'u1-t3'] },
      q2: { title: '2. Kısım Yeşil Test (10–18. Hafta)', weeks: [10, 11, 12, 13, 14, 15, 16, 17, 18], topics: ['u2-t1', 'u2-t2', 'u2-t3'] },
      q3: { title: '3. Kısım Yeşil Test (19–27. Hafta)', weeks: [19, 20, 21, 22, 23, 24, 25, 26, 27], topics: ['u3-t1', 'u3-t2', 'u3-t3'] },
      q4: { title: '4. Kısım Yeşil Test (28–36. Hafta)', weeks: [28, 29, 30, 31, 32, 33, 34, 35, 36], topics: ['u3-t3', 'u3-t4'] }
    };

    function buildYesilQuarterQuestions(qId) {
      const cfg = YESIL_QUARTERS[qId] || YESIL_QUARTERS.q1;
      const bank = window.SOSYAL_TOPIC_QUIZZES || {};
      const weeks = window.SOSYAL_WEEKS || [];
      const result = [];
      const seenQ = new Set();

      // Her kısımdaki konular arasında dengeli (sırayla) 20 benzersiz soru derle
      const topicBuckets = cfg.topics.map(function (tid) {
        const meta = getTopicMetaById(tid);
        const topicWeeks = weeks.filter(function (w) {
          return w.topicId === tid && cfg.weeks.indexOf(w.week) >= 0;
        });
        const fallbackWeeks = topicWeeks.length ? topicWeeks : weeks.filter(function (w) { return cfg.weeks.indexOf(w.week) >= 0; });
        return { tid: tid, meta: meta, weeks: fallbackWeeks, qs: bank[tid] || [], cursor: 0 };
      });

      let progress = true;
      while (result.length < 20 && progress) {
        progress = false;
        topicBuckets.forEach(function (b) {
          if (result.length >= 20) return;
          while (b.cursor < b.qs.length) {
            const idx = b.cursor++;
            const qObj = b.qs[idx];
            if (seenQ.has(qObj.q)) continue;
            seenQ.add(qObj.q);
            const assignedWeek = b.weeks[idx % b.weeks.length];
            result.push({
              week: assignedWeek ? assignedWeek.week : cfg.weeks[0],
              weekTitle: assignedWeek ? assignedWeek.title : b.meta.topic.title,
              topicId: b.tid,
              topicTitle: b.meta.topic.title,
              keyword: (b.meta.topic.concepts && b.meta.topic.concepts[idx % b.meta.topic.concepts.length]) || b.meta.topic.title,
              q: qObj.q,
              options: qObj.options,
              answer: qObj.answer,
              explain: qObj.explain
            });
            progress = true;
            break;
          }
        });
      }

      return result.slice(0, 20);
    }

    let mainTestUnit = 'q1';
    let mainTestList = [];
    let mainTestIdx = 0;
    let mainTestMistakes = [];
    let mainTestCorrect = 0;
    let mainTestAnswered = false;

    function startMainTest(quarterId, customQuestions) {
      mainTestUnit = YESIL_QUARTERS[quarterId] ? quarterId : 'q1';
      const baseList = customQuestions ? customQuestions.slice() : buildYesilQuarterQuestions(mainTestUnit);
      mainTestList = baseList.map(prepareShuffledQuestion);
      mainTestIdx = 0;
      mainTestMistakes = [];
      mainTestCorrect = 0;
      mainTestAnswered = false;
      renderMainTestFilters();
      renderMainTestBody();
    }

    function renderMainTestFilters() {
      const el = document.getElementById('maintest-unit-filters');
      if (!el) return;
      const items = [
        { id: 'q1', label: '1. Kısım (1–9. Hafta • 20 Soru)' },
        { id: 'q2', label: '2. Kısım (10–18. Hafta • 20 Soru)' },
        { id: 'q3', label: '3. Kısım (19–27. Hafta • 20 Soru)' },
        { id: 'q4', label: '4. Kısım (28–36. Hafta • 20 Soru)' }
      ];
      el.innerHTML = '';
      items.forEach(function (it) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'filter-chip' + (it.id === mainTestUnit ? ' is-active' : '');
        b.textContent = it.label;
        b.addEventListener('click', function () { startMainTest(it.id); });
        el.appendChild(b);
      });
    }

    function renderMainTestBody() {
      const box = document.getElementById('maintest-box');
      if (!box) return;
      const pack = YESIL_QUARTERS[mainTestUnit];

      // Test Bitti -> Detaylı Sonuç + Eksik Haftalar ve Konular Analiz Tablosu
      if (mainTestIdx >= mainTestList.length) {
        const total = mainTestList.length;
        const pct = total ? Math.round((mainTestCorrect / total) * 100) : 0;
        const wrongCount = mainTestMistakes.length;

        // Eksik haftaları grupla
        const weekMap = {};
        mainTestMistakes.forEach(function (m) {
          if (!weekMap[m.week]) {
            weekMap[m.week] = { week: m.week, weekTitle: m.weekTitle, topicTitle: m.topicTitle, count: 0 };
          }
          weekMap[m.week].count++;
        });
        const missingWeeks = Object.keys(weekMap).map(function (k) { return weekMap[k]; }).sort(function (a, b) { return a.week - b.week; });

        let tableSection = '';
        if (wrongCount === 0) {
          tableSection =
            '<div class="status-banner" style="margin-top:16px;">' +
              'Kusursuz! Bu 9 haftalık kısımdaki tüm 20 soruyu hatasız bildin. Hiç eksik haftan yok!' +
            '</div>';
        } else {
          const missingChipsHtml =
            '<div class="missing-weeks-box">' +
              '<h3>Eksik Olduğun Haftalar (' + missingWeeks.length + ' Hafta) — Tıklayarak Doğrudan Haftaya Git</h3>' +
              '<div class="missing-week-chips">' +
                missingWeeks.map(function (mw) {
                  return '<button type="button" class="missing-week-chip" data-jump-week="' + mw.week + '">' +
                    mw.week + '. Hafta (' + mw.count + ' Hata) &rarr;' +
                  '</button>';
                }).join('') +
              '</div>' +
            '</div>';

          const rowsHtml = mainTestMistakes.map(function (m, idx) {
            return (
              '<tr>' +
                '<td><strong>' + (idx + 1) + '</strong></td>' +
                '<td><button type="button" class="missing-week-chip" data-jump-week="' + m.week + '">' + m.week + '. Hafta &rarr;</button></td>' +
                '<td><strong>' + escapeHtml(m.topicTitle) + '</strong><br><span style="font-size:0.8rem;color:var(--ink-muted);">' + escapeHtml(m.weekTitle) + '</span></td>' +
                '<td class="error-cell--wrong">' + escapeHtml(m.chosenText) + '</td>' +
                '<td class="error-cell--correct">' + escapeHtml(m.correctText) + '</td>' +
                '<td>' + escapeHtml(m.explain) + '</td>' +
              '</tr>'
            );
          }).join('');

          tableSection =
            missingChipsHtml +
            '<h3 style="font-family:var(--font-book);margin:20px 0 8px;">Detaylı Analiz Tablosu (' + wrongCount + ' Hata)</h3>' +
            '<p style="margin:0 0 10px;font-size:0.9rem;color:var(--ink-secondary);">Eksik olan haftalara tıklayarak doğrudan o haftanın konu anlatımına gidebilirsin.</p>' +
            '<div class="error-table-wrap">' +
              '<table class="error-table">' +
                '<thead>' +
                  '<tr>' +
                    '<th>#</th>' +
                    '<th>Eksik Hafta</th>' +
                    '<th>Konu / Hafta Başlığı</th>' +
                    '<th>Senin Cevabın</th>' +
                    '<th>Doğru Cevap</th>' +
                    '<th>Doğru Bilgi / Açıklama</th>' +
                  '</tr>' +
                '</thead>' +
                '<tbody>' + rowsHtml + '</tbody>' +
              '</table>' +
            '</div>';
        }

        box.innerHTML =
          '<div class="quiz-header">' +
            '<span class="lesson-badge">' + escapeHtml(pack.title) + '</span>' +
            '<strong>Detaylı Analiz Raporu</strong>' +
          '</div>' +
          '<div class="week-stats-grid">' +
            '<div class="summary-stat"><span class="summary-stat__num summary-stat__num--good">' + mainTestCorrect + '</span><span>Doğru</span></div>' +
            '<div class="summary-stat"><span class="summary-stat__num summary-stat__num--bad">' + wrongCount + '</span><span>Yanlış</span></div>' +
            '<div class="summary-stat"><span class="summary-stat__num">%' + pct + '</span><span>Başarı</span></div>' +
            '<div class="summary-stat"><span class="summary-stat__num">' + missingWeeks.length + '</span><span>Eksik Hafta</span></div>' +
          '</div>' +
          tableSection +
          '<div class="form-actions" style="margin-top:20px;">' +
            (wrongCount > 0
              ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="maintest-retry-wrong">Sadece Hatalı Soruları Tekrar Çöz (' + wrongCount + ')</button>' +
                '<button type="button" class="bookmark-pill" id="maintest-save-mistakes">Eksik Haftaları Notlarıma Ekle</button>'
              : '') +
            '<button type="button" class="bookmark-pill" id="maintest-restart">20 Soruluk Yeşil Testi Yeniden Çöz</button>' +
          '</div>';

        box.querySelectorAll('[data-jump-week]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const wk = Number(btn.getAttribute('data-jump-week'));
            switchTab('panel-haftalar');
            openWeekWorkspace(wk, 'lesson');
          });
        });

        const retryWrongBtn = document.getElementById('maintest-retry-wrong');
        if (retryWrongBtn) {
          retryWrongBtn.addEventListener('click', function () {
            const retryQs = mainTestMistakes.map(function (m) { return m.questionObj; });
            startMainTest(mainTestUnit, retryQs);
          });
        }

        const saveMistakesBtn = document.getElementById('maintest-save-mistakes');
        if (saveMistakesBtn) {
          saveMistakesBtn.addEventListener('click', function () {
            if (!window.AsiesDB) return;
            const lines = [pack.title + ' — Eksik Haftalar ve Hata Analizi:'];
            mainTestMistakes.forEach(function (m, i) {
              lines.push('\n' + (i + 1) + '. [' + m.week + '. Hafta — ' + m.topicTitle + ']');
              lines.push('   Doğru Cevap: ' + m.correctText);
              lines.push('   Açıklama: ' + m.explain);
            });
            window.AsiesDB.notes.save('sosyal', {
              title: pack.title + ' — Analiz Listesi',
              content: lines.join('\n'),
              meta: { unit: 'Genel Sosyal Bilgiler', color: 'sun' }
            });
            updateNotesBadge();
            showToast('Eksik haftalar Notlarım defterine eklendi!');
          });
        }

        document.getElementById('maintest-restart').addEventListener('click', function () {
          startMainTest(mainTestUnit);
        });
        return;
      }

      // Aktif Soru
      const q = mainTestList[mainTestIdx];
      const letters = ['A', 'B', 'C', 'D'];
      box.innerHTML =
        '<div class="quiz-header">' +
          '<span class="lesson-badge">' + escapeHtml(pack.title) + ' &bull; Soru ' + (mainTestIdx + 1) + ' / ' + mainTestList.length + '</span>' +
          '<span class="keyword-pill">' + q.week + '. Hafta &bull; Doğru: <span id="mt-score-live">' + mainTestCorrect + '</span></span>' +
        '</div>' +
        '<p class="quiz-question">' + escapeHtml(q.q) + '</p>' +
        '<div class="quiz-options">' +
          q.options.map(function (opt, i) {
            return '<button type="button" class="quiz-option" data-mt-idx="' + i + '"><strong>' + letters[i] + ')</strong> ' + escapeHtml(opt) + '</button>';
          }).join('') +
        '</div>' +
        '<div id="maintest-feedback-slot"></div>';

      mainTestAnswered = false;
      box.querySelectorAll('[data-mt-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (mainTestAnswered) return;
          mainTestAnswered = true;
          const chosen = Number(btn.getAttribute('data-mt-idx'));
          const isCorrect = chosen === q.answer;
          if (isCorrect) {
            mainTestCorrect++;
            const liveEl = document.getElementById('mt-score-live');
            if (liveEl) liveEl.textContent = String(mainTestCorrect);
          } else {
            mainTestMistakes.push({
              week: q.week,
              weekTitle: q.weekTitle,
              keyword: q.keyword,
              topicId: q.topicId,
              topicTitle: q.topicTitle,
              chosenText: q.options[chosen],
              correctText: q.options[q.answer],
              explain: q.explain,
              questionObj: q
            });
          }

          box.querySelectorAll('[data-mt-idx]').forEach(function (ob) {
            const idx = Number(ob.getAttribute('data-mt-idx'));
            ob.disabled = true;
            if (idx === q.answer) ob.classList.add('is-correct');
            else if (idx === chosen) ob.classList.add('is-wrong');
          });

          const slot = document.getElementById('maintest-feedback-slot');
          slot.innerHTML =
            '<div class="quiz-feedback' + (isCorrect ? '' : ' is-wrong') + '">' +
              '<strong>' + (isCorrect ? 'Doğru!' : 'Yanlış — Analiz tablosuna eklendi (' + q.week + '. Hafta).') + '</strong> ' + escapeHtml(q.explain) +
            '</div>' +
            '<div class="form-actions"><button type="button" class="bookmark-pill bookmark-pill--accent" id="maintest-next">' +
              (mainTestIdx + 1 < mainTestList.length ? 'Sonraki Soru &rarr;' : 'Detaylı Analiz Tablosunu Gör') +
            '</button></div>';

          document.getElementById('maintest-next').addEventListener('click', function () {
            mainTestIdx++;
            renderMainTestBody();
          });
        });
      });
    }

    // --- Kırmızı Alan (4 Kısım × 9 Haftalık Hızlı Özet) ---
    let activeKirmiziQuarter = 'all';
    function renderKirmiziAlan() {
      const filtersEl = document.getElementById('kirmizi-filters');
      const unitsEl = document.getElementById('kirmizi-units');
      const list = data.kirmiziAlan || [];
      if (!filtersEl || !unitsEl) return;

      const filterOpts = [
        { id: 'all', label: 'Tümü (4 Kısım)' },
        { id: 'q1', label: '1. Kısım (1–9. Hafta)' },
        { id: 'q2', label: '2. Kısım (10–18. Hafta)' },
        { id: 'q3', label: '3. Kısım (19–27. Hafta)' },
        { id: 'q4', label: '4. Kısım (28–36. Hafta)' }
      ];
      filtersEl.innerHTML = '';
      filterOpts.forEach(function (opt) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'filter-chip' + (opt.id === activeKirmiziQuarter ? ' is-active' : '');
        b.textContent = opt.label;
        b.addEventListener('click', function () {
          activeKirmiziQuarter = opt.id;
          renderKirmiziAlan();
        });
        filtersEl.appendChild(b);
      });

      const visible = activeKirmiziQuarter === 'all'
        ? list
        : list.filter(function (u) { return u.quarterId === activeKirmiziQuarter; });

      unitsEl.innerHTML = visible.map(function (unit) {
        const boxesHtml = unit.highlights.map(function (h) {
          return (
            '<div class="red-topic-box">' +
              '<h4>' + escapeHtml(h.topic) + '</h4>' +
              '<ul>' + h.points.map(function (pt) {
                return '<li>' + escapeHtml(pt) + '</li>';
              }).join('') + '</ul>' +
            '</div>'
          );
        }).join('');

        return (
          '<article class="red-unit-card">' +
            '<div class="red-unit-card__head">' +
              '<div>' +
                '<span class="red-unit-card__tag">' + escapeHtml(unit.tag) + '</span>' +
                '<h3 class="red-unit-card__title">' + escapeHtml(unit.title) + '</h3>' +
              '</div>' +
              '<button type="button" class="mini-btn" data-save-red="' + escapeHtml(unit.quarterId) + '">Bu 9 Haftalık Özeti Notlarıma Ekle</button>' +
            '</div>' +
            '<div class="red-highlights-grid">' + boxesHtml + '</div>' +
          '</article>'
        );
      }).join('');

      unitsEl.querySelectorAll('[data-save-red]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (!window.AsiesDB) return;
          const qid = btn.getAttribute('data-save-red');
          const unit = list.find(function (u) { return u.quarterId === qid; });
          if (!unit) return;
          const lines = ['KIRMIZI ALAN — ' + unit.tag + ' Özeti:'];
          unit.highlights.forEach(function (h) {
            lines.push('\n• ' + h.topic);
            h.points.forEach(function (pt) { lines.push('  - ' + pt); });
          });
          window.AsiesDB.notes.save('sosyal', {
            title: 'Kırmızı Alan: ' + unit.tag,
            content: lines.join('\n'),
            meta: { unit: 'Genel Sosyal Bilgiler', color: 'sun' }
          });
          updateNotesBadge();
          showToast(unit.tag + ' Kırmızı Alan özeti Notlarım defterine eklendi!');
        });
      });
    }

    // --- 36 Haftalık Yıllık Plan, Odak Modu (Haftalık 2 Soru + 2 Test) & Piramit Motoru ---
    const weeksData = window.SOSYAL_WEEKS || [];
    const doneWeeksSet = loadWeekDoneSet();
    let activeWeekFilter = 'all';
    let openWeekNum = null;
    let openWeekMode = 'lesson'; // 'lesson' | 'test'
    let activeWeekTestSlot = 1;  // 1 = Test 1, 2 = Test 2
    let wkQuizQuestions = [];
    let wkQuizIdx = 0;
    let wkQuizScore = 0;
    let wkQuizAnswered = false;
    let wkQuizStartTime = 0;
    let wkQuizLog = [];

    function getTopicMetaById(topicId) {
      for (let i = 0; i < data.units.length; i++) {
        const u = data.units[i];
        const t = u.topics.find(function (x) { return x.id === topicId; });
        if (t) return { unit: u, topic: t };
      }
      return { unit: data.units[0], topic: data.units[0].topics[0] };
    }

    // Her haftanın konusundan: Konu anlatımı için 2 soru + Test 1 ve Test 2 için ayrı soru havuzu
    function getWeekQuestionBundles(weekObj) {
      const bank = window.SOSYAL_TOPIC_QUIZZES || {};
      const allQs = bank[weekObj.topicId] || [];
      if (!allQs.length) return { lessonTwo: [], test1: [], test2: [] };

      const siblingWeeks = weeksData.filter(function (w) { return w.topicId === weekObj.topicId; });
      const pos = Math.max(0, siblingWeeks.findIndex(function (w) { return w.week === weekObj.week; }));
      const len = allQs.length;

      // Konu anlatımı için o haftaya özel 2 soru
      const l1 = allQs[(pos * 2) % len];
      const l2 = allQs[(pos * 2 + 1) % len];

      // Test 1 ve Test 2 (her biri farklı sorularla, toplamda 2 ayrı test)
      const test1 = [];
      const test2 = [];
      for (let i = 0; i < 5; i++) {
        test1.push(allQs[(pos * 5 + i) % len]);
        test2.push(allQs[(pos * 5 + i + 10) % len]);
      }

      return { lessonTwo: [l1, l2], test1: test1, test2: test2 };
    }

    function getWeekSections(weekObj, topicObj) {
      const secs = topicObj.sections || [];
      if (!secs.length) return [];
      const siblingWeeks = weeksData.filter(function (w) { return w.topicId === weekObj.topicId; });
      const pos = Math.max(0, siblingWeeks.findIndex(function (w) { return w.week === weekObj.week; }));
      return [secs[pos % secs.length]];
    }

    // Sıralı tamamlanan hafta sayısı: 1'den başlayarak kesintisiz tamamlanan son hafta
    // (Örn: 1 ve 2 tamamlanıp 3 atlanarak 4 tamamlanırsa piramit 2. haftada kalır!)
    function getSequentialCompletedWeeks() {
      let seq = 0;
      const total = weeksData.length || 36;
      for (let w = 1; w <= total; w++) {
        if (doneWeeksSet.has(w)) seq = w;
        else break;
      }
      return seq;
    }

    function setWeekFocusMode(isFocused) {
      const idsToToggle = ['book-intro', 'pyramid-hud', 'mode-tabs', 'weeks-filters', 'weeks-grid', 'tarih-seridi-bolumu'];
      idsToToggle.forEach(function (id) {
        const el = document.getElementById(id);
        if (el) el.hidden = isFocused;
      });
      const header = document.querySelector('.book-header');
      const footer = document.querySelector('.book-footer');
      if (header) header.hidden = isFocused;
      if (footer) footer.hidden = isFocused;
    }

    function updatePyramidUI() {
      const total = weeksData.length || 36;
      const seqCount = getSequentialCompletedWeeks();
      const totalDone = doneWeeksSet.size;
      const ratio = total > 0 ? seqCount / total : 0;
      const pct = Math.round(ratio * 100);
      const spec = getSpectrumColor(ratio);

      // Piramit alttan (y=178) yukarıya (y=12) doğru yalnızca SIRALI ilerlemeye göre dolar
      const fillH = Math.round(ratio * 166 * 10) / 10;
      const fillY = Math.round((178 - fillH) * 10) / 10;

      const rectEl = document.getElementById('pyramid-fill-rect');
      const crestEl = document.getElementById('pyramid-crest-line');
      const pctEl = document.getElementById('pyramid-percent');
      const countEl = document.getElementById('pyramid-week-count');
      const waveEl = document.getElementById('pyramid-wavelength-badge');
      const markerEl = document.getElementById('spectrum-marker');

      const svgEl = document.getElementById('pyramid-svg');
      const isComplete = seqCount >= total && total > 0;
      if (svgEl) {
        svgEl.classList.toggle('is-complete', isComplete);
      }
      if (rectEl) {
        rectEl.setAttribute('y', String(fillY));
        rectEl.setAttribute('height', String(fillH));
        rectEl.setAttribute('fill', isComplete ? 'url(#pyramid-white-glow)' : 'url(#spectrum-grad)');
      }
      if (crestEl) {
        crestEl.setAttribute('y1', String(fillY));
        crestEl.setAttribute('y2', String(fillY));
        crestEl.setAttribute('stroke-opacity', ratio > 0 && ratio < 1 ? '0.85' : '0');
      }
      if (pctEl) {
        pctEl.textContent = '%' + pct;
        pctEl.classList.toggle('is-complete', isComplete);
        pctEl.style.backgroundColor = isComplete ? '#FFFFFF' : spec.color;
      }
      if (countEl) {
        countEl.textContent = totalDone > seqCount
          ? 'Sıralı İlerleme: ' + seqCount + ' / ' + total + ' Hafta (Piramidi yükseltmek için ' + (seqCount + 1) + '. Haftayı tamamla)'
          : isComplete
            ? '36 / 36 Hafta Tamamlandı — Tüm Işık Spektrumu Birleşti!'
            : seqCount + ' / ' + total + ' Hafta Tamamlandı';
      }
      if (waveEl) {
        waveEl.classList.toggle('is-complete', isComplete);
        waveEl.textContent = isComplete
          ? '✨ Parlayan Beyaz Işık — Zirve Tamamlandı!'
          : (seqCount === 0 ? 'Başlangıç' : 'Aktif Spektrum') + ' • ' + spec.nm + ' nm (' + spec.name + ' Işık)';
        waveEl.style.backgroundColor = isComplete ? '#FFFFFF' : spec.color;
      }
      if (markerEl) {
        markerEl.style.left = (ratio * 100).toFixed(1) + '%';
        markerEl.style.borderColor = isComplete ? '#FFFFFF' : spec.color;
      }
    }

    function openWeekWorkspace(weekNum, mode) {
      openWeekNum = weekNum;
      openWeekMode = mode || 'lesson';
      activeWeekTestSlot = 1;
      if (openWeekMode === 'test') {
        initWeekQuiz(weekNum, 1);
      }
      setWeekFocusMode(true);
      renderWeekWorkspace();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function closeWeekWorkspace() {
      openWeekNum = null;
      const ws = document.getElementById('week-workspace');
      if (ws) {
        ws.hidden = true;
        ws.innerHTML = '';
        ws.classList.remove('is-done');
      }
      setWeekFocusMode(false);
      renderWeeksPanel();
      updatePyramidUI();
    }

    function initWeekQuiz(weekNum, slotNum) {
      const w = weeksData.find(function (x) { return x.week === weekNum; });
      if (!w) return;
      activeWeekTestSlot = slotNum === 2 ? 2 : 1;
      const bundles = getWeekQuestionBundles(w);
      const raw = activeWeekTestSlot === 2 ? bundles.test2 : bundles.test1;
      wkQuizQuestions = raw.map(prepareShuffledQuestion);
      wkQuizIdx = 0;
      wkQuizScore = 0;
      wkQuizAnswered = false;
      wkQuizStartTime = Date.now();
      wkQuizLog = [];
    }

    function renderWeekWorkspace() {
      const ws = document.getElementById('week-workspace');
      if (!ws) return;
      if (openWeekNum === null) {
        ws.hidden = true;
        ws.innerHTML = '';
        return;
      }

      const w = weeksData.find(function (x) { return x.week === openWeekNum; });
      if (!w) return;
      const meta = getTopicMetaById(w.topicId);
      const topic = meta.topic;
      const isDone = doneWeeksSet.has(w.week);
      const spec = getSpectrumColor((w.week - 1) / Math.max(1, weeksData.length - 1));
      const bundles = getWeekQuestionBundles(w);

      ws.hidden = false;
      ws.className = 'week-workspace' + (isDone ? ' is-done' : '');
      ws.style.setProperty('--week-accent', spec.color);
      ws.style.setProperty('--week-accent-soft', spec.soft);
      ws.style.setProperty('--week-accent-faint', spec.faint);
      ws.style.setProperty('--week-accent-border', spec.border);

      const modeLabel = openWeekMode === 'lesson' ? 'Konu Anlatımı' : 'Haftalık Testler';
      const headHtml =
        '<div class="week-workspace__head">' +
          '<div>' +
            '<span class="lesson-badge">' + w.week + '. Hafta &bull; ' + modeLabel + ' &bull; ' + spec.nm + ' nm (' + spec.name + ')</span>' +
            '<h2>' + escapeHtml(w.title) + '</h2>' +
            '<p style="margin:0;font-size:0.93rem;"><strong>Haftalık Hedef:</strong> ' + escapeHtml(w.goal) + '</p>' +
          '</div>' +
          '<button type="button" class="bookmark-pill" id="ws-close-btn">&larr; Yıllık Plana Dön</button>' +
        '</div>';

      let bodyHtml = '';

      if (openWeekMode === 'lesson') {
        const weekSections = getWeekSections(w, topic);
        const chipsHtml = topic.concepts.map(function (c) {
          return '<span class="concept-chip">' + escapeHtml(c) + '</span>';
        }).join('');

        const sectionsHtml = weekSections.map(function (s) {
          let html = '<div class="lesson-card"><h3>' + escapeHtml(s.heading) + '</h3>';
          if (s.body) html += '<p>' + escapeHtml(s.body) + '</p>';
          if (s.bullets && s.bullets.length) {
            html += '<ul>' + s.bullets.map(function (b) { return '<li>' + escapeHtml(b) + '</li>'; }).join('') + '</ul>';
          }
          html += '</div>';
          return html;
        }).join('');

        const infoHtml = topic.infoBox
          ? '<aside class="bilgi-kutusu"><p class="bilgi-kutusu__title">' + escapeHtml(topic.infoBox.title) + '</p><p>' + escapeHtml(topic.infoBox.text) + '</p></aside>'
          : '';

        // Konu anlatımının içinde 2 etkileşimli kontrol sorusu
        const lessonQs = bundles.lessonTwo.map(prepareShuffledQuestion);
        const letters = ['A', 'B', 'C', 'D'];
        const miniQuestionsHtml =
          '<div class="week-mini-check">' +
            '<h3>Konu İçi Kendini Dene (2 Soru)</h3>' +
            lessonQs.map(function (lq, qIndex) {
              return (
                '<div class="mini-q-card" data-mini-q="' + qIndex + '">' +
                  '<p class="mini-q-card__text">' + (qIndex + 1) + '. ' + escapeHtml(lq.q) + '</p>' +
                  '<div class="quiz-options">' +
                    lq.options.map(function (opt, optIdx) {
                      return '<button type="button" class="quiz-option" data-mini-q-idx="' + qIndex + '" data-mini-opt="' + optIdx + '"><strong>' + letters[optIdx] + ')</strong> ' + escapeHtml(opt) + '</button>';
                    }).join('') +
                  '</div>' +
                  '<div class="mini-q-feedback" id="mini-fb-' + qIndex + '"></div>' +
                '</div>'
              );
            }).join('') +
          '</div>';

        bodyHtml =
          '<p class="lesson-lead">' + escapeHtml(topic.lead) + '</p>' +
          '<div class="concept-chips">' + chipsHtml + '</div>' +
          '<div class="lesson-sections">' + sectionsHtml + '</div>' +
          infoHtml +
          '<div class="bilgi-kutusu" style="margin-top:14px;"><p class="bilgi-kutusu__title">Bu Haftanın Görevi</p><p>' + escapeHtml(w.focus) + '</p></div>' +
          miniQuestionsHtml +
          '<div class="lesson-actions">' +
            '<div class="lesson-actions__group">' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="ws-toggle-done">' +
                (isDone ? '&#10003; Hafta Tamamlandı (Geri Al)' : w.week + '. Haftayı Tamamla') +
              '</button>' +
              '<button type="button" class="bookmark-pill" id="ws-save-note">Notlarıma Ekle</button>' +
            '</div>' +
            '<button type="button" class="bookmark-pill" id="ws-close-bottom">&larr; Haftadan Çık</button>' +
          '</div>';

        ws.innerHTML = headHtml + bodyHtml;

        // Konu içi 2 soru tıklama olayları
        lessonQs.forEach(function (lq, qIndex) {
          let answered = false;
          ws.querySelectorAll('[data-mini-q-idx="' + qIndex + '"]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              if (answered) return;
              answered = true;
              const chosen = Number(btn.getAttribute('data-mini-opt'));
              const ok = chosen === lq.answer;
              ws.querySelectorAll('[data-mini-q-idx="' + qIndex + '"]').forEach(function (ob) {
                const idx = Number(ob.getAttribute('data-mini-opt'));
                ob.disabled = true;
                if (idx === lq.answer) ob.classList.add('is-correct');
                else if (idx === chosen) ob.classList.add('is-wrong');
              });
              const fb = document.getElementById('mini-fb-' + qIndex);
              if (fb) {
                fb.innerHTML = '<div class="quiz-feedback' + (ok ? '' : ' is-wrong') + '"><strong>' + (ok ? 'Doğru!' : 'Yanlış.') + '</strong> ' + escapeHtml(lq.explain) + '</div>';
              }
            });
          });
        });
      } else {
        // Test Kısmı: Her Hafta İçin 2 Ayrı Test (Test 1 & Test 2)
        const testPickerHtml =
          '<div class="test-picker-row">' +
            '<button type="button" class="filter-chip' + (activeWeekTestSlot === 1 ? ' is-active' : '') + '" id="ws-pick-t1">Test 1 — Temel Pekiştirme (' + bundles.test1.length + ' Soru)</button>' +
            '<button type="button" class="filter-chip' + (activeWeekTestSlot === 2 ? ' is-active' : '') + '" id="ws-pick-t2">Test 2 — Uygulama &amp; Geliştirme (' + bundles.test2.length + ' Soru)</button>' +
          '</div>';

        if (wkQuizIdx >= wkQuizQuestions.length) {
          const totalQ = wkQuizQuestions.length || 1;
          const wrongQ = totalQ - wkQuizScore;
          const pct = Math.round((wkQuizScore / totalQ) * 100);
          const elapsedSec = Math.max(1, Math.round((Date.now() - wkQuizStartTime) / 1000));
          const gradeText = pct >= 90 ? 'Mükemmel!' : pct >= 70 ? 'Çok İyi!' : pct >= 50 ? 'Gelişiyor' : 'Tekrar Önerilir';
          const reviewHtml = wkQuizLog.map(function (entry, i) {
            return (
              '<div class="week-review-row' + (entry.ok ? '' : ' is-wrong') + '">' +
                '<strong>' + (i + 1) + '. ' + (entry.ok ? '&#10003; Doğru' : '&#10007; Yanlış') + ':</strong> ' + escapeHtml(entry.q) +
                (entry.ok ? '' : '<br><span>Doğru cevap: <strong>' + escapeHtml(entry.correctText) + '</strong></span>') +
              '</div>'
            );
          }).join('');

          bodyHtml =
            testPickerHtml +
            '<div class="quiz-box">' +
              '<div class="quiz-header">' +
                '<span class="lesson-badge">' + w.week + '. Hafta — Test ' + activeWeekTestSlot + ' Sonuç Ekranı</span>' +
                '<strong>' + gradeText + '</strong>' +
              '</div>' +
              '<div class="week-stats-grid">' +
                '<div class="summary-stat"><span class="summary-stat__num summary-stat__num--good">' + wkQuizScore + '</span><span>Doğru</span></div>' +
                '<div class="summary-stat"><span class="summary-stat__num summary-stat__num--bad">' + wrongQ + '</span><span>Yanlış</span></div>' +
                '<div class="summary-stat"><span class="summary-stat__num">%' + pct + '</span><span>Başarı Oranı</span></div>' +
                '<div class="summary-stat"><span class="summary-stat__num">' + elapsedSec + ' sn</span><span>Süre</span></div>' +
              '</div>' +
              '<div class="week-review-list">' + reviewHtml + '</div>' +
              '<div class="form-actions">' +
                (!isDone ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="ws-toggle-done">' + w.week + '. Haftayı Tamamla</button>' : '') +
                '<button type="button" class="bookmark-pill" id="ws-quiz-retry">Test ' + activeWeekTestSlot + '\'i Tekrar Çöz</button>' +
                '<button type="button" class="bookmark-pill" id="ws-switch-other-test">Test ' + (activeWeekTestSlot === 1 ? '2' : '1') + '\'e Geç &rarr;</button>' +
                '<button type="button" class="bookmark-pill" id="ws-close-bottom">&larr; Yıllık Plana Dön</button>' +
              '</div>' +
            '</div>';
        } else {
          const item = wkQuizQuestions[wkQuizIdx];
          const letters = ['A', 'B', 'C', 'D'];
          bodyHtml =
            testPickerHtml +
            '<div class="quiz-box">' +
              '<div class="quiz-header">' +
                '<span class="lesson-badge">' + w.week + '. Hafta — Test ' + activeWeekTestSlot + ' &bull; Soru ' + (wkQuizIdx + 1) + ' / ' + wkQuizQuestions.length + '</span>' +
                '<strong id="wkq-score-display">Doğru: ' + wkQuizScore + ' / ' + wkQuizQuestions.length + '</strong>' +
              '</div>' +
              '<p class="quiz-question">' + escapeHtml(item.q) + '</p>' +
              '<div class="quiz-options">' +
                item.options.map(function (opt, i) {
                  return '<button type="button" class="quiz-option" data-wkq-idx="' + i + '"><strong>' + letters[i] + ')</strong> ' + escapeHtml(opt) + '</button>';
                }).join('') +
              '</div>' +
              '<div id="wk-quiz-feedback"></div>' +
            '</div>';
        }

        ws.innerHTML = headHtml + bodyHtml;

        const p1 = document.getElementById('ws-pick-t1');
        const p2 = document.getElementById('ws-pick-t2');
        if (p1) p1.addEventListener('click', function () { initWeekQuiz(w.week, 1); renderWeekWorkspace(); });
        if (p2) p2.addEventListener('click', function () { initWeekQuiz(w.week, 2); renderWeekWorkspace(); });

        const switchOther = document.getElementById('ws-switch-other-test');
        if (switchOther) {
          switchOther.addEventListener('click', function () {
            initWeekQuiz(w.week, activeWeekTestSlot === 1 ? 2 : 1);
            renderWeekWorkspace();
          });
        }
      }

      document.getElementById('ws-close-btn').addEventListener('click', closeWeekWorkspace);
      const closeBottom = document.getElementById('ws-close-bottom');
      if (closeBottom) closeBottom.addEventListener('click', closeWeekWorkspace);

      const wsToggleDone = document.getElementById('ws-toggle-done');
      if (wsToggleDone) {
        wsToggleDone.addEventListener('click', function () {
          toggleWeekCompletion(w.week);
        });
      }

      const wsSaveNote = document.getElementById('ws-save-note');
      if (wsSaveNote) {
        wsSaveNote.addEventListener('click', function () {
          if (!window.AsiesDB) return;
          const lines = [w.week + '. Hafta: ' + w.title, 'Hedef: ' + w.goal, 'Görev: ' + w.focus, '\n' + topic.lead];
          window.AsiesDB.notes.save('sosyal', {
            title: w.week + '. Hafta — ' + w.title,
            content: lines.join('\n'),
            meta: { unit: meta.unit.tag + ' — ' + meta.unit.title, color: 'sage' }
          });
          updateNotesBadge();
          showToast(w.week + '. hafta özeti Notlarım defterine eklendi!');
        });
      }

      const wsRetry = document.getElementById('ws-quiz-retry');
      if (wsRetry) {
        wsRetry.addEventListener('click', function () {
          initWeekQuiz(w.week, activeWeekTestSlot);
          renderWeekWorkspace();
        });
      }

      // Her yeni soruda cevap kilidini mutlaka sıfırla!
      wkQuizAnswered = false;
      ws.querySelectorAll('[data-wkq-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (wkQuizAnswered) return;
          wkQuizAnswered = true;
          const item = wkQuizQuestions[wkQuizIdx];
          const chosen = Number(btn.getAttribute('data-wkq-idx'));
          const isCorrect = chosen === item.answer;
          if (isCorrect) wkQuizScore++;
          wkQuizLog.push({
            q: item.q,
            ok: isCorrect,
            correctText: item.options[item.answer]
          });

          // Doğru sayısını ekranda anında güncelle
          const scoreEl = document.getElementById('wkq-score-display');
          if (scoreEl) {
            scoreEl.textContent = 'Doğru: ' + wkQuizScore + ' / ' + wkQuizQuestions.length;
          }

          ws.querySelectorAll('[data-wkq-idx]').forEach(function (ob) {
            const idx = Number(ob.getAttribute('data-wkq-idx'));
            ob.disabled = true;
            if (idx === item.answer) ob.classList.add('is-correct');
            else if (idx === chosen) ob.classList.add('is-wrong');
          });

          const slot = document.getElementById('wk-quiz-feedback');
          slot.innerHTML =
            '<div class="quiz-feedback' + (isCorrect ? '' : ' is-wrong') + '">' +
              '<strong>' + (isCorrect ? 'Doğru!' : 'Yanlış cevap.') + '</strong> ' + escapeHtml(item.explain) +
            '</div>' +
            '<div class="form-actions"><button type="button" class="bookmark-pill bookmark-pill--accent" id="wkq-next">' +
              (wkQuizIdx + 1 < wkQuizQuestions.length ? 'Sonraki Soru &rarr;' : 'Sonucu Gör') +
            '</button></div>';

          document.getElementById('wkq-next').addEventListener('click', function () {
            wkQuizIdx++;
            renderWeekWorkspace();
          });
        });
      });
    }

    function toggleWeekCompletion(wk) {
      if (doneWeeksSet.has(wk)) {
        doneWeeksSet.delete(wk);
        showToast(wk + '. hafta tamamlandı işareti kaldırıldı.');
      } else {
        doneWeeksSet.add(wk);
        if (window.AsiesAudio && typeof window.AsiesAudio.playPageFlip === 'function') {
          window.AsiesAudio.playPageFlip();
        }
        const seq = getSequentialCompletedWeeks();
        const spec = getSpectrumColor(seq / Math.max(1, weeksData.length));
        if (wk > seq) {
          showToast(wk + '. hafta kaydedildi! Piramidin yeni renge geçmesi için önce ' + (seq + 1) + '. haftayı tamamla.');
        } else {
          showToast(wk + '. hafta tamamlandı! Piramit ' + spec.nm + ' nm (' + spec.name + ' ışık) seviyesinde.');
        }
      }
      saveWeekDoneSet(doneWeeksSet);
      updatePyramidUI();
      renderWeeksPanel();
      if (openWeekNum === wk) renderWeekWorkspace();
    }

    function renderWeeksPanel() {
      const filtersEl = document.getElementById('weeks-filters');
      const gridEl = document.getElementById('weeks-grid');
      if (!filtersEl || !gridEl) return;

      const filterOpts = [
        { id: 'all', label: 'Tümü (36 Hafta)' },
        { id: 't1', label: '1. Dönem (1–18. Hafta)' },
        { id: 't2', label: '2. Dönem (19–36. Hafta)' }
      ];
      filtersEl.innerHTML = '';
      filterOpts.forEach(function (opt) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'filter-chip' + (opt.id === activeWeekFilter ? ' is-active' : '');
        b.textContent = opt.label;
        b.addEventListener('click', function () {
          activeWeekFilter = opt.id;
          renderWeeksPanel();
        });
        filtersEl.appendChild(b);
      });

      const list = weeksData.filter(function (w) {
        if (activeWeekFilter === 'all') return true;
        if (activeWeekFilter === 't1') return w.term === 1;
        return w.term === 2;
      });

      gridEl.innerHTML = list.map(function (w) {
        const isDone = doneWeeksSet.has(w.week);
        const isActive = openWeekNum === w.week;
        const spec = getSpectrumColor((w.week - 1) / Math.max(1, weeksData.length - 1));
        return (
          '<article class="week-card' + (isDone ? ' is-done' : '') + (isActive ? ' is-active-week' : '') + '" style="--week-accent:' + spec.color + ';--week-accent-soft:' + spec.soft + ';--week-accent-faint:' + spec.faint + ';--week-accent-border:' + spec.border + ';">' +
            '<div>' +
              '<div class="week-card__head">' +
                '<span class="week-badge">' + (isDone ? '&#10003; ' : '') + w.week + '. Hafta</span>' +
                '<span class="week-term">' + w.term + '. Dönem &bull; ' + spec.nm + ' nm</span>' +
              '</div>' +
              '<h3>' + escapeHtml(w.title) + '</h3>' +
              '<p class="week-card__goal">' + escapeHtml(w.goal) + '</p>' +
              '<p class="week-card__focus">Görev: ' + escapeHtml(w.focus) + '</p>' +
            '</div>' +
            '<div class="week-card__actions">' +
              '<button type="button" class="week-action-btn" data-week-lesson="' + w.week + '">Konu Anlatımı</button>' +
              '<button type="button" class="week-action-btn" data-week-quiz="' + w.week + '">Testler (2)</button>' +
              '<button type="button" class="week-done-btn' + (isDone ? ' is-done' : '') + '" data-toggle-week="' + w.week + '">' +
                (isDone ? '&#10003; Tamamlandı' : 'Tamamla') +
              '</button>' +
            '</div>' +
          '</article>'
        );
      }).join('');

      gridEl.querySelectorAll('[data-toggle-week]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          toggleWeekCompletion(Number(btn.getAttribute('data-toggle-week')));
        });
      });

      gridEl.querySelectorAll('[data-week-lesson]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          openWeekWorkspace(Number(btn.getAttribute('data-week-lesson')), 'lesson');
        });
      });

      gridEl.querySelectorAll('[data-week-quiz]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          openWeekWorkspace(Number(btn.getAttribute('data-week-quiz')), 'test');
        });
      });
    }

    // İlk çizimler
    updatePyramidUI();
    renderWeeksPanel();
    renderUnits();
    renderTopicSidebar();
    renderLesson();
    renderKirmiziAlan();
    initCoordinateCalculator();
    initWorldMap();
    startMatchingGame('q1');
    renderTimeline();
    startMainTest('q1');
    renderFlashcard();
    renderGlossary('');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
