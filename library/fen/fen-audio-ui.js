/**
 * ASIES — Fen Bilimleri Ortak Ses & Melodi Kontrol Arayüzü
 * Hem library/fen/index.html hem de library/fen/fennotes.html üst çubuğu ve
 * #audio-menu popover'ı için window.AsiesAudio (web_sitesi/js/book-audio.js) ile
 * tam senkronize Ses Aç/Kapa, Ses Seviyesi ve Melodi kontrolü sağlar.
 */
(function (global) {
  'use strict';

  function initFenAudioUi() {
    const AudioApi = global.AsiesAudio;
    if (!AudioApi) return;

    const quickMuteBtn = document.getElementById('fen-quick-mute-btn');
    const quickMuteIcon = document.getElementById('fen-quick-mute-icon');
    const quickMuteLabel = document.getElementById('fen-quick-mute-label');
    const quickVolSlider = document.getElementById('fen-quick-volume-slider');
    const quickVolVal = document.getElementById('fen-quick-volume-val');

    const popVolSlider = document.getElementById('music-volume-slider');
    const popVolVal = document.getElementById('music-volume-value');
    const musicToggleBtn = document.getElementById('music-toggle-btn');
    const musicToggleLabel = document.getElementById('music-toggle-label');
    const soundToggleBtn = document.getElementById('sound-toggle-btn');
    const soundToggleLabel = document.getElementById('sound-toggle-label');
    const trackLabel = document.getElementById('current-track-label');
    const modeButtons = document.querySelectorAll('[data-music-mode]');

    function syncAllControls() {
      const musicOn = AudioApi.isMusicEnabled();
      const soundOn = AudioApi.isEnabled();
      const volPct = Math.round(AudioApi.getMusicVolume() * 100);
      const activeMode = AudioApi.getMusicMode();
      const isEffectivelyAudible = musicOn && volPct > 0;

      if (quickMuteBtn) {
        quickMuteBtn.setAttribute('aria-pressed', musicOn ? 'true' : 'false');
        quickMuteBtn.classList.toggle('is-muted', !isEffectivelyAudible);
        quickMuteBtn.title = musicOn ? 'Müziği kapat' : 'Müziği aç';
      }
      if (quickMuteIcon) {
        quickMuteIcon.textContent = isEffectivelyAudible ? (volPct < 35 ? '🔉' : '🔊') : '🔇';
      }
      if (quickMuteLabel) {
        quickMuteLabel.textContent = musicOn ? 'Ses Açık' : 'Ses Kapalı';
      }

      if (quickVolSlider && Number(quickVolSlider.value) !== volPct) {
        quickVolSlider.value = String(volPct);
      }
      if (quickVolVal) {
        quickVolVal.textContent = '%' + volPct;
      }

      if (popVolSlider && Number(popVolSlider.value) !== volPct) {
        popVolSlider.value = String(volPct);
      }
      if (popVolVal) {
        popVolVal.textContent = '%' + volPct;
      }

      if (musicToggleLabel) {
        musicToggleLabel.textContent = musicOn ? 'Müzik: Açık' : 'Müzik: Kapalı';
      }
      if (soundToggleLabel) {
        soundToggleLabel.textContent = soundOn ? 'Sayfa Sesi: Açık' : 'Sayfa Sesi: Kapalı';
      }

      modeButtons.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-music-mode') === activeMode);
      });

      const curTrack = AudioApi.getCurrentTrack && AudioApi.getCurrentTrack();
      if (trackLabel && curTrack) {
        trackLabel.textContent = 'Çalan: ' + curTrack.name;
      }
    }

    function handleVolumeChange(pctRaw) {
      const pct = Math.max(0, Math.min(100, Number(pctRaw) || 0));
      AudioApi.setMusicVolume(pct / 100);
      if (pct > 0 && !AudioApi.isMusicEnabled()) {
        AudioApi.toggleMusic();
      }
      syncAllControls();
    }

    if (quickMuteBtn) {
      quickMuteBtn.addEventListener('click', function () {
        if (!AudioApi.isMusicEnabled() && Math.round(AudioApi.getMusicVolume() * 100) === 0) {
          AudioApi.setMusicVolume(0.2);
        }
        AudioApi.toggleMusic();
        syncAllControls();
      });
    }

    if (quickVolSlider) {
      quickVolSlider.addEventListener('input', function () {
        handleVolumeChange(quickVolSlider.value);
      });
    }

    if (popVolSlider) {
      popVolSlider.addEventListener('input', function () {
        handleVolumeChange(popVolSlider.value);
      });
    }

    if (musicToggleBtn) {
      musicToggleBtn.addEventListener('click', function () {
        AudioApi.toggleMusic();
        syncAllControls();
      });
    }

    if (soundToggleBtn) {
      soundToggleBtn.addEventListener('click', function () {
        AudioApi.toggle();
        syncAllControls();
      });
    }

    modeButtons.forEach(function (b) {
      b.addEventListener('click', function () {
        const mode = b.getAttribute('data-music-mode');
        AudioApi.setMusicMode(mode);
        syncAllControls();
      });
    });

    if (AudioApi.onTrackChange) {
      AudioApi.onTrackChange(function (track) {
        if (trackLabel && track) {
          trackLabel.textContent = 'Çalan: ' + track.name;
        }
      });
    }

    // Popover API desteklemeyen eski tarayıcılar için güvenli yedek aç/kapa
    const audioMenuBtn = document.getElementById('audio-menu-btn');
    const audioMenu = document.getElementById('audio-menu');
    if (audioMenuBtn && audioMenu && typeof audioMenu.togglePopover !== 'function') {
      audioMenuBtn.addEventListener('click', function () {
        const isOpen = audioMenu.hasAttribute('data-fallback-open');
        if (isOpen) {
          audioMenu.removeAttribute('data-fallback-open');
          audioMenu.style.display = 'none';
        } else {
          audioMenu.setAttribute('data-fallback-open', 'true');
          audioMenu.style.display = 'block';
        }
      });
    }

    // Başka sekmeden veya Ana Sayfa'dan ses tercihi değişirse anında eşitle
    global.addEventListener('storage', function (e) {
      if (!e || !e.key) return;
      if (
        e.key === 'asies_v1_music_enabled' ||
        e.key === 'asies_v1_sound_enabled' ||
        e.key === 'asies_v1_music_volume' ||
        e.key === 'asies_v1_music_mode'
      ) {
        if (AudioApi.isMusicEnabled()) {
          AudioApi.setMusicVolume(AudioApi.getMusicVolume());
          AudioApi.startMusic();
        } else {
          AudioApi.stopMusic();
        }
        syncAllControls();
      }
    });

    syncAllControls();
    if (AudioApi.isMusicEnabled()) {
      AudioApi.startMusic();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFenAudioUi);
  } else {
    initFenAudioUi();
  }
})(window);
