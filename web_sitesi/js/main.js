/**
 * ASIES — Ana Sayfa Etkileşimleri
 * - Öğrenci profili selamlaması ve not sayaçları
 * - Notlarım <dialog> ders seçim paneli (light-dismiss ve top-layer çıkış fallback'leri ile)
 */
(function () {
  'use strict';

  // Discrete display geçiş desteğini güvenilir biçimde test et (Firefox bug 1882408 koruması)
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS || !window.CSS.supports || !window.CSS.supports('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS && window.CSS.supports && window.CSS.supports('overlay', 'auto') && canTransitionDisplay());
  }

  async function closeDialogSmoothly(dialog) {
    if (!dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations ? dialog.getAnimations({ subtree: true }) : [];
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map(function (a) { return a.finished; })),
          new Promise(function (r) { setTimeout(r, 400); })
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }

  function initBookIntro() {
    const stage = document.getElementById('book-intro-stage');
    const replayBtn = document.getElementById('replay-book-intro');
    const root = document.documentElement;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!stage || reducedMotion) {
      root.classList.remove('book-intro-playing', 'book-intro-opening', 'book-intro-finishing');
      if (replayBtn && reducedMotion) replayBtn.hidden = true;
      return;
    }

    let timers = [];

    function clearTimers() {
      timers.forEach(clearTimeout);
      timers = [];
    }

    function finishIntro() {
      clearTimers();
      root.classList.add('book-intro-opening', 'book-intro-finishing');
      timers.push(
        setTimeout(function () {
          root.classList.remove('book-intro-playing', 'book-intro-opening', 'book-intro-finishing');
        }, 680)
      );
    }

    function playIntro() {
      clearTimers();
      root.classList.remove('book-intro-opening', 'book-intro-finishing');
      root.classList.add('book-intro-playing');

      // İlk karede kapalı kitap görünsün, hemen ardından yumuşakça açılsın
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          timers.push(
            setTimeout(function () {
              root.classList.add('book-intro-opening');
              if (window.AsiesAudio) window.AsiesAudio.playBookOpen();
            }, 240)
          );
          timers.push(
            setTimeout(function () {
              finishIntro();
            }, 1780)
          );
        });
      });
    }

    // Tıklama veya Esc/Space ile anında geçilebilsin
    stage.addEventListener('click', finishIntro);
    document.addEventListener('keydown', function (e) {
      if (root.classList.contains('book-intro-playing') && (e.key === 'Escape' || e.key === ' ')) {
        finishIntro();
      }
    });

    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'instant' });
        playIntro();
      });
    }

    if (root.classList.contains('book-intro-playing')) {
      playIntro();
    }
  }

  function initSoundToggle() {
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

    // Melodi ses yüksekliği kaydırma çubuğu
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

    // Melodi modu seçici (Otomatik / Ihlamur Kütüphanesi / Sabah Bahçesi)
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
        const mode = b.getAttribute('data-music-mode');
        window.AsiesAudio.setMusicMode(mode);
        syncModeButtons();
      });
    });

    // Şu an çalan melodi etiketi
    const trackLabel = document.getElementById('current-track-label');
    const updateTrackLabel = function (track) {
      if (trackLabel && track) {
        trackLabel.textContent = 'Çalan: ' + track.name;
      }
    };
    updateTrackLabel(window.AsiesAudio.getCurrentTrack());
    window.AsiesAudio.onTrackChange(updateTrackLabel);

    // Site açıldığında huzurlu arka plan melodisini başlat (tarayıcı izni varsa hemen, yoksa ilk etkileşimde)
    if (window.AsiesAudio.isMusicEnabled()) {
      window.AsiesAudio.startMusic();
    }
  }

  function initHome() {
    initSoundToggle();
    initBookIntro();
    const db = window.AsiesDB;
    if (!db) return;

    // 1. Öğrenci karşılama ve üst profil etiketi
    const student = db.student.get();
    const welcomeEl = document.getElementById('welcome-message');
    const profileLabel = document.getElementById('student-profile-label');
    const statsEl = document.getElementById('book-stats');
    const notesTotalBadge = document.getElementById('notes-total-badge');

    if (student && student.name) {
      if (profileLabel) profileLabel.textContent = student.name;
      if (welcomeEl) {
        welcomeEl.innerHTML =
          'Hoş geldin <strong>' +
          escapeHtml(student.name) +
          '</strong>! Bugün hangi dersin sayfalarını keşfetmek istersin?';
      }
    }

    const totalNotes = db.notes.totalCount();
    if (notesTotalBadge) {
      notesTotalBadge.textContent = totalNotes > 0 ? totalNotes + ' Kayıtlı Not' : 'Not Defteri';
    }

    const lastVisited = db.progress.getLastVisited();
    if (statsEl && lastVisited) {
      statsEl.textContent = 'Son Çalışılan: ' + lastVisited.name;
    }

    // 2. Ders kartlarına tıklanınca son ziyareti kaydet ve sayfa sesi çal
    document.querySelectorAll('.chapter-window[data-subject]').forEach(function (card) {
      card.addEventListener('click', function () {
        const key = card.getAttribute('data-subject');
        if (key) db.progress.recordVisit(key);
        if (window.AsiesAudio) window.AsiesAudio.playPageFlip();
      });
    });

    // 3. Notlarım <dialog> panelini doldur ve yönet
    const dialog = document.getElementById('notes-dialog');
    const listEl = document.getElementById('notes-subject-list');
    const openBtn = document.getElementById('open-notes-window');
    const headerNotesBtn = document.getElementById('header-notes-btn');
    const closeBtn = document.getElementById('close-notes-dialog');

    if (!dialog || !listEl) return;

    function renderSubjectNotesList() {
      listEl.innerHTML = '';
      db.subjects.forEach(function (subj) {
        const count = db.notes.count(subj.key);
        const li = document.createElement('li');
        li.innerHTML =
          '<a class="notes-subject-link" href="' + subj.notesPath + '">' +
            '<span class="notes-subject-link__left">' +
              '<span class="notes-subject-link__icon" aria-hidden="true">' +
                '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                  '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>' +
                  '<polyline points="14 2 14 8 20 8"/>' +
                  '<line x1="16" y1="13" x2="8" y2="13"/>' +
                  '<line x1="16" y1="17" x2="8" y2="17"/>' +
                '</svg>' +
              '</span>' +
              '<span>' +
                '<span class="notes-subject-link__name">' + escapeHtml(subj.name) + ' Notlarım</span>' +
                '<span class="notes-subject-link__sub">' + escapeHtml(subj.chapter) + ' &bull; Özel ders not penceresi</span>' +
              '</span>' +
            '</span>' +
            '<span class="notes-subject-link__badge">' +
              (count > 0 ? count + ' not' : 'Defteri Aç &rarr;') +
            '</span>' +
          '</a>';
        listEl.appendChild(li);
      });
    }

    function openNotesDialog() {
      renderSubjectNotesList();
      if (window.AsiesAudio) window.AsiesAudio.playPageFlip();
      if (!dialog.open) {
        dialog.showModal();
      }
    }

    if (openBtn) openBtn.addEventListener('click', openNotesDialog);
    if (headerNotesBtn) headerNotesBtn.addEventListener('click', openNotesDialog);
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        closeDialogSmoothly(dialog);
      });
    }

    // Esc ve iptal olaylarını yumuşak kapanışa yönlendir
    dialog.addEventListener('cancel', function (event) {
      event.preventDefault();
      closeDialogSmoothly(dialog);
    });

    // returnValue sızıntısını önle
    dialog.addEventListener('close', function () {
      dialog.returnValue = '';
    });

    // Safari gibi closedby="any" desteklemeyen tarayıcılar için light-dismiss fallback'i
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = function (e) {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', function (e) {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener('pointerup', function (e) {
        if (pressedOutside && isOutside(e)) {
          closeDialogSmoothly(dialog);
        }
        pressedOutside = false;
      });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHome);
  } else {
    initHome();
  }
})();
