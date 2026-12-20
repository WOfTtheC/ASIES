/**
 * ASIES — Sosyal Bilgiler Etkileşimli Ders Motoru (sosyal.js)
 * Konu anlatımı, ilerleme takibi, tek tıkla notlara ekleme, tarih şeridi,
 * etkileşimli quiz, kavram kartları ve aranabilir sözlük.
 */
(function () {
  'use strict';

  const PROGRESS_KEY = 'asies_v1_sosyal_done_topics';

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
    const tabs = document.querySelectorAll('.mode-tab');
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

    function jumpToTopic(topicId) {
      for (let i = 0; i < data.units.length; i++) {
        const u = data.units[i];
        const found = u.topics.find(function (t) { return t.id === topicId; });
        if (found) {
          activeUnitId = u.id;
          activeTopicId = found.id;
          switchTab('panel-konular');
          renderUnits();
          renderTopicSidebar();
          renderLesson();
          const art = document.getElementById('lesson-article');
          if (art) art.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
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

    // --- Etkinlik 1: Türkiye Mutlak Konum & Koordinat Hesaplayıcı ---
    function initCoordinateCalculator() {
      const presets = data.coordinatePresets || [];
      const selA = document.getElementById('coord-preset-a');
      const selB = document.getElementById('coord-preset-b');
      const latA = document.getElementById('lat-a');
      const lonA = document.getElementById('lon-a');
      const latB = document.getElementById('lat-b');
      const lonB = document.getElementById('lon-b');
      if (!selA || !selB || !latA || !lonA || !latB || !lonB) return;

      const optionsHtml = '<option value="">— Özel Koordinat —</option>' + presets.map(function (p, i) {
        return '<option value="' + i + '">' + escapeHtml(p.name) + ' (' + p.lat + '°K, ' + p.lon + '°D)</option>';
      }).join('');
      selA.innerHTML = optionsHtml;
      selB.innerHTML = optionsHtml;
      selA.value = '0';
      selB.value = '3';
      latA.value = presets[0].lat;
      lonA.value = presets[0].lon;
      latB.value = presets[3].lat;
      lonB.value = presets[3].lon;

      function updateCoordUI() {
        const la = Number(latA.value);
        const loa = Number(lonA.value);
        const lb = Number(latB.value);
        const lob = Number(lonB.value);

        document.getElementById('lat-a-val').textContent = la + '°K';
        document.getElementById('lon-a-val').textContent = loa + '°D';
        document.getElementById('lat-b-val').textContent = lb + '°K';
        document.getElementById('lon-b-val').textContent = lob + '°D';

        const latDiff = Math.abs(la - lb);
        const kmDist = latDiff * 111;
        const lonDiff = Math.abs(loa - lob);
        const minDiff = lonDiff * 4;

        const resEl = document.getElementById('coord-results');
        if (resEl) {
          resEl.innerHTML =
            '<div class="coord-metric">' +
              '<span class="coord-metric__label">Kuzey–Güney Kuş Uçuşu Mesafe</span>' +
              '<span class="coord-metric__val">' + kmDist + ' km</span>' +
              '<span class="coord-metric__formula">' + latDiff + ' paralel &times; 111 km</span>' +
            '</div>' +
            '<div class="coord-metric coord-metric--sun">' +
              '<span class="coord-metric__label">Yerel Saat Farkı</span>' +
              '<span class="coord-metric__val">' + minDiff + ' dakika</span>' +
              '<span class="coord-metric__formula">' + lonDiff + ' meridyen &times; 4 dk</span>' +
            '</div>' +
            '<div class="coord-metric">' +
              '<span class="coord-metric__label">A Noktası Koordinatı</span>' +
              '<span class="coord-metric__val">' + la + '°K — ' + loa + '°D</span>' +
              '<span class="coord-metric__formula">Kuzey ve Doğu Yarım Küre</span>' +
            '</div>' +
            '<div class="coord-metric coord-metric--sun">' +
              '<span class="coord-metric__label">B Noktası Koordinatı</span>' +
              '<span class="coord-metric__val">' + lb + '°K — ' + lob + '°D</span>' +
              '<span class="coord-metric__formula">Kuzey ve Doğu Yarım Küre</span>' +
            '</div>';
        }

        // SVG Koordinat Izgarası (26°D–45°D -> x: 45..390, 36°K–42°K -> y: 190..30)
        const svg = document.getElementById('coord-svg');
        if (svg) {
          const mapX = function (lon) { return 45 + ((lon - 26) / 19) * 345; };
          const mapY = function (lat) { return 190 - ((lat - 36) / 6) * 160; };
          let grid = '<rect x="45" y="30" width="345" height="160" rx="8" fill="#F4EEDB" stroke="#8FA668" stroke-width="1.5"/>';
          for (let lat = 36; lat <= 42; lat++) {
            const y = mapY(lat);
            grid += '<line x1="45" y1="' + y + '" x2="390" y2="' + y + '" stroke="#D8CAA6" stroke-dasharray="3 3"/>';
            grid += '<text x="10" y="' + (y + 4) + '" font-size="10" fill="#625A48" font-family="Nunito, sans-serif">' + lat + '°K</text>';
          }
          [26, 30, 35, 40, 45].forEach(function (lon) {
            const x = mapX(lon);
            grid += '<line x1="' + x + '" y1="30" x2="' + x + '" y2="190" stroke="#D8CAA6" stroke-dasharray="3 3"/>';
            grid += '<text x="' + (x - 12) + '" y="210" font-size="10" fill="#625A48" font-family="Nunito, sans-serif">' + lon + '°D</text>';
          });
          const ax = mapX(loa), ay = mapY(la), bx = mapX(lob), by = mapY(lb);
          grid += '<line x1="' + ax + '" y1="' + ay + '" x2="' + bx + '" y2="' + by + '" stroke="#6F854C" stroke-width="2.2" stroke-dasharray="5 4"/>';
          grid += '<circle cx="' + ax + '" cy="' + ay + '" r="7" fill="#6F854C" stroke="#FCF9EE" stroke-width="2"/>';
          grid += '<text x="' + (ax + 10) + '" y="' + (ay + 4) + '" font-size="11" font-weight="700" fill="#3A3428">A</text>';
          grid += '<circle cx="' + bx + '" cy="' + by + '" r="7" fill="#C49A3A" stroke="#FCF9EE" stroke-width="2"/>';
          grid += '<text x="' + (bx + 10) + '" y="' + (by + 4) + '" font-size="11" font-weight="700" fill="#3A3428">B</text>';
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
    }

    // --- Etkinlik 2: Kavram Eşleştirme Oyunu ---
    let matchUnit = 'u1';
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

    function startMatchingGame(unitId) {
      matchUnit = unitId;
      matchLeftIdx = null;
      matchMatched = new Set();
      matchAttempts = 0;
      const game = data.matchingGames[unitId];
      matchRightOrder = shuffleArray(game.pairs.map(function (_, idx) { return idx; }));
      renderMatchingUI();
    }

    function renderMatchingUI() {
      const filtersEl = document.getElementById('match-unit-filters');
      const statsEl = document.getElementById('match-stats');
      const boardEl = document.getElementById('match-board');
      if (!filtersEl || !statsEl || !boardEl) return;

      const unitList = [
        { id: 'u1', label: '1. Birlikte Yaşamak' },
        { id: 'u2', label: '2. Evimiz Dünya' },
        { id: 'u3', label: '3. Ortak Mirasımız' }
      ];
      filtersEl.innerHTML = '';
      unitList.forEach(function (u) {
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

    // --- Yeşil Test & Hata Analiz Tablosu ---
    let mainTestUnit = 'u1';
    let mainTestList = [];
    let mainTestIdx = 0;
    let mainTestMistakes = [];
    let mainTestCorrect = 0;
    let mainTestAnswered = false;

    function startMainTest(unitId, customQuestions) {
      mainTestUnit = unitId;
      const pack = data.keywordMainTests[unitId];
      const baseList = customQuestions ? customQuestions.slice() : pack.questions.slice();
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
        { id: 'u1', label: '1. Birlikte Yaşamak — Yeşil Test (15 Soru)' },
        { id: 'u2', label: '2. Evimiz Dünya — Yeşil Test (15 Soru)' },
        { id: 'u3', label: '3. Ortak Mirasımız — Yeşil Test (15 Soru)' }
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
      const pack = data.keywordMainTests[mainTestUnit];

      // Test Bitti -> Sonuç Özeti + Hata Analiz Tablosu
      if (mainTestIdx >= mainTestList.length) {
        const total = mainTestList.length;
        const pct = Math.round((mainTestCorrect / total) * 100);
        const wrongCount = mainTestMistakes.length;

        let tableSection = '';
        if (wrongCount === 0) {
          tableSection =
            '<div class="status-banner" style="margin-top:16px;">' +
              'Kusursuz! Bu ünitedeki tüm anahtar kelimeleri hatasız bildin. Hiç hata kaydı yok.' +
            '</div>';
        } else {
          const rowsHtml = mainTestMistakes.map(function (m, idx) {
            return (
              '<tr>' +
                '<td><strong>' + (idx + 1) + '</strong></td>' +
                '<td><span class="keyword-pill">' + escapeHtml(m.keyword) + '</span></td>' +
                '<td>' + escapeHtml(m.topicTitle) + '</td>' +
                '<td class="error-cell--wrong">' + escapeHtml(m.chosenText) + '</td>' +
                '<td class="error-cell--correct">' + escapeHtml(m.correctText) + '</td>' +
                '<td>' + escapeHtml(m.explain) + '</td>' +
                '<td><button type="button" class="mini-btn" data-jump-topic="' + escapeHtml(m.topicId) + '">Konuya Git</button></td>' +
              '</tr>'
            );
          }).join('');

          tableSection =
            '<h3 style="font-family:var(--font-book);margin:20px 0 8px;">Hata Yapılan Yerler Tablosu (' + wrongCount + ' Hata)</h3>' +
            '<p style="margin:0 0 10px;font-size:0.9rem;color:var(--ink-secondary);">Aşağıdaki tabloda yanlış cevapladığın anahtar kelimeleri, ilgili konuları ve doğru açıklamaları görebilirsin.</p>' +
            '<div class="error-table-wrap">' +
              '<table class="error-table">' +
                '<thead>' +
                  '<tr>' +
                    '<th>#</th>' +
                    '<th>Anahtar Kelime</th>' +
                    '<th>İlgili Konu</th>' +
                    '<th>Senin Cevabın</th>' +
                    '<th>Doğru Cevap</th>' +
                    '<th>Doğru Bilgi / Açıklama</th>' +
                    '<th>Tekrar</th>' +
                  '</tr>' +
                '</thead>' +
                '<tbody>' + rowsHtml + '</tbody>' +
              '</table>' +
            '</div>';
        }

        box.innerHTML =
          '<div class="quiz-header">' +
            '<span class="lesson-badge">' + escapeHtml(pack.unitTitle) + '</span>' +
            '<strong>Sonuç Raporu</strong>' +
          '</div>' +
          '<div class="summary-stats-row">' +
            '<div class="summary-stat"><span class="summary-stat__num summary-stat__num--good">' + mainTestCorrect + '</span><span>Doğru</span></div>' +
            '<div class="summary-stat"><span class="summary-stat__num summary-stat__num--bad">' + wrongCount + '</span><span>Yanlış</span></div>' +
            '<div class="summary-stat"><span class="summary-stat__num">%' + pct + '</span><span>Başarı Oranı</span></div>' +
          '</div>' +
          tableSection +
          '<div class="form-actions" style="margin-top:20px;">' +
            (wrongCount > 0
              ? '<button type="button" class="bookmark-pill bookmark-pill--accent" id="maintest-retry-wrong">Sadece Hatalı Soruları Tekrar Çöz (' + wrongCount + ')</button>' +
                '<button type="button" class="bookmark-pill" id="maintest-save-mistakes">Hatalı Anahtar Kelimeleri Notlarıma Ekle</button>'
              : '') +
            '<button type="button" class="bookmark-pill" id="maintest-restart">Yeşil Testi Yeniden Çöz</button>' +
          '</div>';

        box.querySelectorAll('[data-jump-topic]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            jumpToTopic(btn.getAttribute('data-jump-topic'));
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
            const unitObj = data.units.find(function (u) { return u.id === mainTestUnit; });
            const lines = ['Yeşil Test — Tekrar Edilecek Hatalar:'];
            mainTestMistakes.forEach(function (m, i) {
              lines.push('\n' + (i + 1) + '. [' + m.keyword + '] (' + m.topicTitle + ')');
              lines.push('   Doğru Cevap: ' + m.correctText);
              lines.push('   Açıklama: ' + m.explain);
            });
            window.AsiesDB.notes.save('sosyal', {
              title: (unitObj ? unitObj.title : 'Sosyal Bilgiler') + ' — Yeşil Test Hata Listesi',
              content: lines.join('\n'),
              meta: { unit: unitObj ? (unitObj.tag + ' — ' + unitObj.title) : 'Genel Sosyal Bilgiler', color: 'sun' }
            });
            updateNotesBadge();
            showToast('Hatalı anahtar kelimeler Notlarım defterine eklendi!');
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
          '<span class="lesson-badge">Soru ' + (mainTestIdx + 1) + ' / ' + mainTestList.length + '</span>' +
          '<span class="keyword-pill">Anahtar Kelime: ' + escapeHtml(q.keyword) + '</span>' +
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
          } else {
            mainTestMistakes.push({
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
              '<strong>' + (isCorrect ? 'Doğru!' : 'Yanlış — Hata tablosuna eklendi.') + '</strong> ' + escapeHtml(q.explain) +
            '</div>' +
            '<div class="form-actions"><button type="button" class="bookmark-pill bookmark-pill--accent" id="maintest-next">' +
              (mainTestIdx + 1 < mainTestList.length ? 'Sonraki Anahtar Kelime &rarr;' : 'Hata Analiz Tablosunu Gör') +
            '</button></div>';

          document.getElementById('maintest-next').addEventListener('click', function () {
            mainTestIdx++;
            renderMainTestBody();
          });
        });
      });
    }

    // --- Kırmızı Alan (En Önemli Kısa Özet) ---
    let activeKirmiziUnit = 'all';
    function renderKirmiziAlan() {
      const filtersEl = document.getElementById('kirmizi-filters');
      const unitsEl = document.getElementById('kirmizi-units');
      const list = data.kirmiziAlan || [];
      if (!filtersEl || !unitsEl) return;

      const filterOpts = [
        { id: 'all', label: 'Tüm Öğrenme Alanları' },
        { id: 'u1', label: '1. Birlikte Yaşamak' },
        { id: 'u2', label: '2. Evimiz Dünya' },
        { id: 'u3', label: '3. Ortak Mirasımız' }
      ];
      filtersEl.innerHTML = '';
      filterOpts.forEach(function (opt) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'filter-chip' + (opt.id === activeKirmiziUnit ? ' is-active' : '');
        b.textContent = opt.label;
        b.addEventListener('click', function () {
          activeKirmiziUnit = opt.id;
          renderKirmiziAlan();
        });
        filtersEl.appendChild(b);
      });

      const visible = activeKirmiziUnit === 'all'
        ? list
        : list.filter(function (u) { return u.unitId === activeKirmiziUnit; });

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
              '<button type="button" class="mini-btn" data-save-red="' + escapeHtml(unit.unitId) + '">Bu Özeti Notlarıma Ekle</button>' +
            '</div>' +
            '<div class="red-highlights-grid">' + boxesHtml + '</div>' +
          '</article>'
        );
      }).join('');

      unitsEl.querySelectorAll('[data-save-red]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (!window.AsiesDB) return;
          const uid = btn.getAttribute('data-save-red');
          const unit = list.find(function (u) { return u.unitId === uid; });
          if (!unit) return;
          const lines = ['KIRMIZI ALAN — En Önemli Bilgiler:'];
          unit.highlights.forEach(function (h) {
            lines.push('\n• ' + h.topic);
            h.points.forEach(function (pt) { lines.push('  - ' + pt); });
          });
          window.AsiesDB.notes.save('sosyal', {
            title: 'Kırmızı Alan: ' + unit.title,
            content: lines.join('\n'),
            meta: { unit: unit.tag + ' — ' + unit.title, color: 'sun' }
          });
          updateNotesBadge();
          showToast('"' + unit.title + '" Kırmızı Alan özeti Notlarım defterine eklendi!');
        });
      });
    }

    // İlk çizimler
    updateProgressUI();
    renderUnits();
    renderTopicSidebar();
    renderLesson();
    renderKirmiziAlan();
    initCoordinateCalculator();
    startMatchingGame('u1');
    renderTimeline();
    renderQuizFilters();
    renderQuizQuestion();
    startMainTest('u1');
    renderFlashcard();
    renderGlossary('');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
