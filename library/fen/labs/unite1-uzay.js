/**
 * ASIES — 6. Sınıf Fen Bilimleri • 1. Ünite Modüler Görsel & Deney Laboratuvarı
 * (Güneş Sistemi ve Tutulmalar — MEB 2025 TYMM 1. Kitap Uyumlu)
 *
 * Bileşenler:
 *  1) mountSolarSystemExplorer(container)       — Tıklanabilir SVG Güneş Sistemi + Asteroit Kuşağı & Meteorit Kartı
 *  2) mountSolarSystemLab(container, opts)      — 2 Aşamalı Deney: (1) Sürükle/Tıkla Dizilim + (2) Özellik Eşleştirme
 *  3) mountEclipseAnimation(container)          — 20 Saniyelik (4×5 sn) Döngülü Canvas Tutulma Animasyonu + Madeni Para Deneyi
 *  4) mountMoonPhasesLab(container, opts)       — Çift Panelli Ay'ın Evreleri & Dünya'dan Bakış Canlı Simülatörü (0°–360°)
 */
(function (global) {
  'use strict';

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = out[i];
      out[i] = out[j];
      out[j] = t;
    }
    return out;
  }

  // ==================== MEB 2025 KESİN GEZEGEN VERİLERİ ====================
  const SOLAR_BODIES = [
    {
      id: 'merkur',
      name: 'Merkür',
      order: 1,
      volumeRank: 8,
      group: 'Karasal (İç Gezegen)',
      isPlanet: true,
      hasMoon: false,
      hasRing: false,
      color: '#A59E94',
      accent: '#7D766D',
      radius: 9,
      cx: 122,
      highlight: 'Hacimce en küçük (8.) gezegen',
      summary: 'Güneş’e en yakın (1. sıra) ve hacimce en küçük (8.) karasal gezegendir. Doğal uydusu ve halkası yoktur.'
    },
    {
      id: 'venus',
      name: 'Venüs',
      order: 2,
      volumeRank: 6,
      group: 'Karasal (İç Gezegen)',
      isPlanet: true,
      hasMoon: false,
      hasRing: false,
      color: '#E2B475',
      accent: '#B9833C',
      radius: 13,
      cx: 176,
      highlight: 'Güneş sisteminin en sıcak gezegeni',
      summary: 'Güneş’e uzaklıkta 2., hacimce 6. sıradadır. Yoğun karbondioksit atmosferinin sera etkisiyle Güneş sisteminin en sıcak gezegenidir. Uydusu ve halkası yoktur.'
    },
    {
      id: 'dunya',
      name: 'Dünya',
      order: 3,
      volumeRank: 5,
      group: 'Karasal (İç Gezegen)',
      isPlanet: true,
      hasMoon: true,
      hasRing: false,
      color: '#4B8EC9',
      accent: '#2D6A9F',
      radius: 14,
      cx: 235,
      highlight: 'Canlı yaşamı bilinen tek gezegen',
      summary: 'Güneş’e uzaklıkta 3., hacimce 5. sıradadır. Üzerinde canlı yaşamı bilinen tek gezegendir. Halkası olmayan en büyük karasal gezegendir; 1 doğal uydusu (Ay) vardır.'
    },
    {
      id: 'mars',
      name: 'Mars',
      order: 4,
      volumeRank: 7,
      group: 'Karasal (İç Gezegen)',
      isPlanet: true,
      hasMoon: true,
      hasRing: false,
      color: '#CC5D42',
      accent: '#993B25',
      radius: 11,
      cx: 294,
      highlight: '“Kızıl Gezegen”',
      summary: 'Güneş’e uzaklıkta 4., hacimce 7. sıradadır. Yüzeyindeki demir oksit nedeniyle “Kızıl Gezegen” olarak bilinir. Doğal uydusu vardır, halkası yoktur.'
    },
    {
      id: 'asteroit',
      name: 'Asteroit Kuşağı',
      order: null,
      volumeRank: null,
      group: 'Karasal–Gazsal Sınırı',
      isPlanet: false,
      hasMoon: null,
      hasRing: null,
      color: '#C7B89E',
      accent: '#8C7B61',
      radius: 16,
      cx: 356,
      highlight: 'Mars – Jüpiter arası kaya ve metal parçaları',
      summary: 'Mars ile Jüpiter yörüngeleri arasında yer alan milyonlarca kaya ve metal parçasından oluşur; iç (karasal) ve dış (gazsal) gezegenleri birbirinden ayırır.',
      meteorChain: [
        { step: '1. Gök Taşı', desc: 'Asteroit veya kuyruklu yıldızlardan kopup uzayda dolaşan kaya/metal parçası.' },
        { step: '2. Meteor', desc: 'Dünya atmosferine girip sürtünmeyle ısınarak gökyüzünde ışık izi (yıldız kayması) bırakan parça.' },
        { step: '3. Meteorit', desc: 'Atmosferde tamamen yanmayıp yeryüzüne ulaşmayı başaran gök taşı kalıntısı.' },
        { step: '4. Meteor Çukuru', desc: 'Büyük meteoritlerin yere çarpmasıyla oluşan dev çukur. Türkiye örneği: 30 Ekim 1989 Sivas Yıldızeli!' }
      ]
    },
    {
      id: 'jupiter',
      name: 'Jüpiter',
      order: 5,
      volumeRank: 1,
      group: 'Gazsal (Dış Gezegen)',
      isPlanet: true,
      hasMoon: true,
      hasRing: true,
      color: '#D49E6A',
      accent: '#A16838',
      radius: 30,
      cx: 438,
      highlight: 'Hacimce en büyük (1.) gezegen',
      summary: 'Güneş’e uzaklıkta 5., hacimce en büyük (1.) gazsal gezegendir. Asteroit kuşağına en yakın dış gezegendir; çok sayıda uydusu ve ince halkası vardır.'
    },
    {
      id: 'saturn',
      name: 'Satürn',
      order: 6,
      volumeRank: 2,
      group: 'Gazsal (Dış Gezegen)',
      isPlanet: true,
      hasMoon: true,
      hasRing: true,
      color: '#E0C887',
      accent: '#B09248',
      radius: 23,
      cx: 552,
      highlight: 'Halkaları en belirgin gezegen',
      summary: 'Güneş’e uzaklıkta 6., hacimce 2. büyük gazsal gezegendir. Buz ve kaya parçalarından oluşan en belirgin halkalara sahiptir; çok sayıda uydusu vardır.'
    },
    {
      id: 'uranus',
      name: 'Uranüs',
      order: 7,
      volumeRank: 3,
      group: 'Gazsal (Dış Gezegen)',
      isPlanet: true,
      hasMoon: true,
      hasRing: true,
      color: '#7EC8D2',
      accent: '#4997A2',
      radius: 18,
      cx: 662,
      highlight: 'Hacimce 3. büyük gazsal gezegen',
      summary: 'Güneş’e uzaklıkta 7., hacimce 3. sıradadır. Varil gibi yan yatmış ekseniyle dikkat çeker; uydusu ve halkası vardır.'
    },
    {
      id: 'neptun',
      name: 'Neptün',
      order: 8,
      volumeRank: 4,
      group: 'Gazsal (Dış Gezegen)',
      isPlanet: true,
      hasMoon: true,
      hasRing: true,
      color: '#4B78C7',
      accent: '#2E5398',
      radius: 17,
      cx: 760,
      highlight: 'Güneş’e en uzak (8.) ve en küçük gazsal gezegen',
      summary: 'Güneş’e en uzak (8. sıra) gezegendir; hacimce 4. sırada olup gazsal gezegenlerin en küçüğüdür. Uydusu ve halkası vardır.'
    }
  ];

  const PLANETS_ONLY = SOLAR_BODIES.filter(function (b) { return b.isPlanet; });

  const TRAIT_MATCH_ITEMS = [
    { id: 't1', clue: 'Halkaları en belirgin gezegen (hacimce 2.)', answerId: 'saturn' },
    { id: 't2', clue: 'Hacimce en küçük (8.) ve Güneş’e en yakın karasal gezegen', answerId: 'merkur' },
    { id: 't3', clue: '“Kızıl Gezegen” olarak bilinir; hacimce 7. sıradadır', answerId: 'mars' },
    { id: 't4', clue: 'Asteroit kuşağına en yakın, hacimce en büyük (1.) gazsal gezegen', answerId: 'jupiter' },
    { id: 't5', clue: 'Halkası olmayan en büyük gezegen ve yaşam bilinen tek gök cismi', answerId: 'dunya' },
    { id: 't6', clue: 'En küçük gazsal (hacimce 4.) ve Güneş’e en uzak gezegen', answerId: 'neptun' },
    { id: 't7', clue: 'Güneş sisteminin en sıcak gezegeni; uydusu ve halkası yok', answerId: 'venus' },
    { id: 't8', clue: 'Hacimce 3. sırada yer alan, 7. sıradaki halkalı gazsal gezegen', answerId: 'uranus' }
  ];

  // ==================== 1. TIKLANABİLİR GÜNEŞ SİSTEMİ KEŞİF SAHNESİ ====================
  function mountSolarSystemExplorer(container) {
    if (!container) return;
    let selectedId = 'dunya';

    function render() {
      const activeBody = SOLAR_BODIES.find(function (b) { return b.id === selectedId; }) || SOLAR_BODIES[0];

      const planetsSvg = SOLAR_BODIES.map(function (b) {
        const isSel = b.id === selectedId;
        if (b.id === 'asteroit') {
          return (
            '<g class="u1-space-body' + (isSel ? ' is-selected' : '') + '" data-body-id="asteroit" tabindex="0" role="button" aria-label="Asteroit Kuşağı">' +
              '<rect x="336" y="34" width="40" height="162" rx="14" fill="' + (isSel ? 'rgba(223,201,123,0.22)' : 'rgba(200,185,155,0.08)') + '" stroke="' + (isSel ? '#F4D576' : 'rgba(203,187,160,0.45)') + '" stroke-dasharray="4 4"/>' +
              '<circle cx="352" cy="58" r="2.8" fill="#D2C2A5"/>' +
              '<circle cx="362" cy="76" r="2.2" fill="#B8A98E"/>' +
              '<circle cx="348" cy="96" r="3.4" fill="#DFC97B"/>' +
              '<circle cx="364" cy="116" r="2.6" fill="#CBBBA0"/>' +
              '<circle cx="352" cy="138" r="3" fill="#B8A98E"/>' +
              '<circle cx="360" cy="158" r="2.4" fill="#D2C2A5"/>' +
              '<circle cx="348" cy="176" r="2.1" fill="#CBBBA0"/>' +
              '<text x="356" y="214" text-anchor="middle" class="u1-svg-label' + (isSel ? ' is-selected' : '') + '">Asteroit</text>' +
              '<text x="356" y="228" text-anchor="middle" class="u1-svg-sub">Kuşağı</text>' +
            '</g>'
          );
        }

        let ringBack = '';
        let ringFront = '';
        if (b.id === 'saturn') {
          ringBack = '<ellipse cx="' + b.cx + '" cy="115" rx="41" ry="11" fill="none" stroke="#ECD48E" stroke-width="4.2" transform="rotate(-14 ' + b.cx + ' 115)" opacity="0.92"/>';
          ringFront = '<ellipse cx="' + b.cx + '" cy="115" rx="34" ry="8.5" fill="none" stroke="#C7A655" stroke-width="2" transform="rotate(-14 ' + b.cx + ' 115)" opacity="0.7"/>';
        } else if (b.id === 'uranus') {
          ringBack = '<ellipse cx="' + b.cx + '" cy="115" rx="8" ry="28" fill="none" stroke="rgba(195,236,242,0.65)" stroke-width="2" transform="rotate(14 ' + b.cx + ' 115)"/>';
        } else if (b.id === 'jupiter' || b.id === 'neptun') {
          ringBack = '<ellipse cx="' + b.cx + '" cy="115" rx="' + (b.radius + 10) + '" ry="6" fill="none" stroke="rgba(235,225,200,0.34)" stroke-width="1.5" transform="rotate(-10 ' + b.cx + ' 115)"/>';
        }

        const selHalo = isSel
          ? '<circle cx="' + b.cx + '" cy="115" r="' + (b.radius + 9) + '" fill="none" stroke="#F4D576" stroke-width="2.5" stroke-dasharray="5 3"/>'
          : '';

        const stripes = b.id === 'jupiter'
          ? '<path d="M' + (b.cx - 26) + ',107 Q' + b.cx + ',101 ' + (b.cx + 26) + ',107" stroke="#A86538" stroke-width="4" fill="none" opacity="0.55"/>' +
            '<path d="M' + (b.cx - 28) + ',121 Q' + b.cx + ',126 ' + (b.cx + 28) + ',121" stroke="#F0CFA3" stroke-width="3.5" fill="none" opacity="0.6"/>'
          : (b.id === 'dunya'
            ? '<circle cx="' + (b.cx - 4) + '" cy="112" r="4.5" fill="#7FB069" opacity="0.85"/><circle cx="' + (b.cx + 5) + '" cy="119" r="3.5" fill="#7FB069" opacity="0.8"/>'
            : '');

        return (
          '<g class="u1-space-body' + (isSel ? ' is-selected' : '') + '" data-body-id="' + b.id + '" tabindex="0" role="button" aria-label="' + esc(b.name) + '">' +
            selHalo +
            ringBack +
            '<circle cx="' + b.cx + '" cy="115" r="' + b.radius + '" fill="' + b.color + '" stroke="' + b.accent + '" stroke-width="1.6"/>' +
            stripes +
            ringFront +
            '<text x="' + b.cx + '" y="176" text-anchor="middle" class="u1-svg-label' + (isSel ? ' is-selected' : '') + '">' + esc(b.name) + '</text>' +
            '<text x="' + b.cx + '" y="191" text-anchor="middle" class="u1-svg-sub">' + b.order + '. Sıra</text>' +
          '</g>'
        );
      }).join('');

      let cardHtml = '';
      if (activeBody.isPlanet) {
        cardHtml =
          '<div class="u1-info-card">' +
            '<div class="u1-info-card__head">' +
              '<div class="u1-info-title-wrap">' +
                '<span class="u1-planet-swatch" style="background:' + activeBody.color + ';border-color:' + activeBody.accent + ';"></span>' +
                '<div>' +
                  '<h4 class="u1-info-title">' + esc(activeBody.name) + ' — <span style="font-weight:600;">' + esc(activeBody.highlight) + '</span></h4>' +
                  '<span class="u1-info-sub">' + esc(activeBody.group) + '</span>' +
                '</div>' +
              '</div>' +
              '<span class="fen-unit-badge fen-unit-badge--ready">MEB 2025 Kesin Bilgi</span>' +
            '</div>' +
            '<div class="u1-fact-chips">' +
              '<span class="u1-fact-chip">📍 Güneş’e Sıra: <strong>' + activeBody.order + '. / 8</strong></span>' +
              '<span class="u1-fact-chip">📏 Hacim Sırası: <strong>' + activeBody.volumeRank + '. / 8</strong>' + (activeBody.volumeRank === 1 ? ' (En Büyük)' : (activeBody.volumeRank === 8 ? ' (En Küçük)' : '')) + '</span>' +
              '<span class="u1-fact-chip">🛰️ Uydu: <strong>' + (activeBody.hasMoon ? 'Var' : 'Yok') + '</strong></span>' +
              '<span class="u1-fact-chip">💍 Halka: <strong>' + (activeBody.hasRing ? 'Var' : 'Yok') + '</strong></span>' +
            '</div>' +
            '<p class="u1-info-desc">' + esc(activeBody.summary) + '</p>' +
          '</div>';
      } else {
        const chainHtml = (activeBody.meteorChain || []).map(function (c) {
          return '<div class="u1-meteor-step"><strong>' + esc(c.step) + '</strong><span>' + esc(c.desc) + '</span></div>';
        }).join('');
        cardHtml =
          '<div class="u1-info-card">' +
            '<div class="u1-info-card__head">' +
              '<div class="u1-info-title-wrap">' +
                '<span class="u1-planet-swatch" style="background:#C7B89E;border-color:#8C7B61;"></span>' +
                '<div>' +
                  '<h4 class="u1-info-title">🪨 Asteroit Kuşağı, Gök Taşı, Meteor ve Meteorit</h4>' +
                  '<span class="u1-info-sub">' + esc(activeBody.highlight) + '</span>' +
                '</div>' +
              '</div>' +
              '<span class="fen-unit-badge fen-unit-badge--ready">MEB 2025 Örnekli</span>' +
            '</div>' +
            '<p class="u1-info-desc">' + esc(activeBody.summary) + '</p>' +
            '<div class="u1-meteor-grid">' + chainHtml + '</div>' +
          '</div>';
      }

      container.innerHTML =
        '<div class="u1-explorer">' +
          '<p class="u1-explorer-hint">👆 Aşağıdaki uzay sahnesinde herhangi bir <strong>gezegene</strong> veya <strong>Asteroit Kuşağı’na</strong> tıkla; MEB 2025 bilgi kartı hemen açılsın!</p>' +
          '<div class="u1-space-stage">' +
            '<svg viewBox="0 0 820 240" class="u1-space-svg" role="img" aria-label="Tıklanabilir Güneş Sistemi">' +
              '<defs>' +
                '<radialGradient id="u1-sun-grad" cx="35%" cy="50%" r="65%">' +
                  '<stop offset="0%" stop-color="#FFF2A6"/>' +
                  '<stop offset="55%" stop-color="#F7A938"/>' +
                  '<stop offset="100%" stop-color="#D9651E"/>' +
                '</radialGradient>' +
              '</defs>' +
              '<rect x="0" y="0" width="820" height="240" rx="14" fill="#121D29"/>' +
              // Yıldızlar
              '<g fill="#F8F3DC" opacity="0.55">' +
                '<circle cx="95" cy="24" r="1.1"/><circle cx="195" cy="36" r="1.4"/><circle cx="280" cy="22" r="1"/>' +
                '<circle cx="410" cy="28" r="1.3"/><circle cx="515" cy="18" r="1"/><circle cx="620" cy="34" r="1.5"/>' +
                '<circle cx="720" cy="22" r="1.2"/><circle cx="790" cy="48" r="1"/><circle cx="145" cy="212" r="1.1"/>' +
                '<circle cx="490" cy="218" r="1.2"/><circle cx="745" cy="215" r="1.3"/>' +
              '</g>' +
              // Bölge Etiketleri
              '<rect x="94" y="16" width="232" height="210" rx="12" fill="rgba(223,201,123,0.06)" stroke="rgba(223,201,123,0.28)"/>' +
              '<text x="210" y="34" text-anchor="middle" class="u1-svg-zone">İç (Karasal) Gezegenler</text>' +
              '<rect x="386" y="16" width="418" height="210" rx="12" fill="rgba(143,166,104,0.07)" stroke="rgba(143,166,104,0.3)"/>' +
              '<text x="595" y="34" text-anchor="middle" class="u1-svg-zone">Dış (Gazsal) Gezegenler</text>' +
              // Güneş
              '<circle cx="28" cy="115" r="56" fill="url(#u1-sun-grad)"/>' +
              '<circle cx="28" cy="115" r="64" fill="none" stroke="rgba(247,169,56,0.28)" stroke-width="5"/>' +
              '<text x="40" y="195" text-anchor="middle" class="u1-svg-zone">Güneş</text>' +
              planetsSvg +
            '</svg>' +
          '</div>' +
          cardHtml +
        '</div>';

      container.querySelectorAll('[data-body-id]').forEach(function (el) {
        const pick = function () {
          selectedId = el.getAttribute('data-body-id');
          render();
        };
        el.addEventListener('click', pick);
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            pick();
          }
        });
      });
    }

    render();
  }

  // ==================== 2. GEZEGENLER UYGULAMALI DENEYİ (2 AŞAMALI) ====================
  function mountSolarSystemLab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    const alreadyDone = Boolean(opts && opts.isCompleted);

    // 1. Aşama Durumu: 8 yuva (0..3 Karasal, 4..7 Gazsal)
    const slots = [null, null, null, null, null, null, null, null];
    let trayOrder = shuffle(PLANETS_ONLY.map(function (p) { return p.id; }));
    let selectedTrayPlanet = null;
    let stage1Feedback = null; // { ok, wrongIndices, message }
    let stage1Done = false;

    // 2. Aşama Durumu: Özellik Eşleştirme
    const shuffledTraits = shuffle(TRAIT_MATCH_ITEMS);
    const traitAnswers = {}; // { [traitId]: planetId }
    let stage2Feedback = null;
    let stage2Done = false;

    function getPlanet(id) {
      return PLANETS_ONLY.find(function (p) { return p.id === id; });
    }

    function placePlanetInSlot(planetId, slotIdx) {
      if (!planetId || slotIdx < 0 || slotIdx > 7) return;
      // Eski yuvasında varsa kaldır
      const oldIdx = slots.indexOf(planetId);
      if (oldIdx >= 0) slots[oldIdx] = null;
      slots[slotIdx] = planetId;
      selectedTrayPlanet = null;
      stage1Feedback = null;
      render();
    }

    function render() {
      const placedSet = slots.filter(Boolean);
      const remainingIds = trayOrder.filter(function (id) { return placedSet.indexOf(id) < 0; });

      function buildSlotHtml(idx, groupLabel) {
        const pid = slots[idx];
        const p = pid ? getPlanet(pid) : null;
        let cls = 'u1-order-slot';
        if (p) cls += ' is-filled';
        if (stage1Feedback) {
          if (stage1Feedback.wrongIndices.indexOf(idx) >= 0) cls += ' is-wrong';
          else if (p) cls += ' is-correct';
        }
        return (
          '<button type="button" class="' + cls + '" data-slot-idx="' + idx + '" aria-label="' + (idx + 1) + '. yuva">' +
            '<span class="u1-order-slot__num">' + (idx + 1) + '. ' + groupLabel + '</span>' +
            (p
              ? '<span class="u1-order-slot__planet"><span class="u1-dot" style="background:' + p.color + ';"></span>' + esc(p.name) + '</span>'
              : '<span class="u1-order-slot__empty">Buraya seç</span>') +
          '</button>'
        );
      }

      const karasalSlots = [0, 1, 2, 3].map(function (i) { return buildSlotHtml(i, 'Karasal'); }).join('');
      const gazsalSlots = [4, 5, 6, 7].map(function (i) { return buildSlotHtml(i, 'Gazsal'); }).join('');

      const trayHtml = remainingIds.length > 0
        ? remainingIds.map(function (pid) {
            const p = getPlanet(pid);
            const isSel = selectedTrayPlanet === pid;
            return (
              '<button type="button" draggable="true" class="u1-planet-chip' + (isSel ? ' is-selected' : '') + '" data-tray-planet="' + pid + '">' +
                '<span class="u1-dot" style="background:' + p.color + ';"></span>' +
                esc(p.name) +
              '</button>'
            );
          }).join('')
        : '<span class="u1-tray-done">Tüm gezegenler yerleştirildi! Şimdi <strong>Kontrol Et</strong> butonuna basabilirsin.</span>';

      // 2. Aşama HTML (1. Aşama doğru tamamlanınca açılır)
      let stage2Html = '';
      if (stage1Done) {
        const traitRows = shuffledTraits.map(function (tr) {
          const chosen = traitAnswers[tr.id] || '';
          const isChecked = Boolean(stage2Feedback);
          const isRight = isChecked && chosen === tr.answerId;
          const isWrong = isChecked && chosen !== tr.answerId;

          const optsHtml = ['<option value="">— Gezegen Seç —</option>'].concat(
            PLANETS_ONLY.map(function (p) {
              return '<option value="' + p.id + '"' + (chosen === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>';
            })
          ).join('');

          return (
            '<div class="u1-trait-row' + (isRight ? ' is-correct' : '') + (isWrong ? ' is-wrong' : '') + '">' +
              '<div class="u1-trait-clue">' + esc(tr.clue) + '</div>' +
              '<select class="fen-input u1-trait-select" data-trait-id="' + tr.id + '"' + (stage2Done ? ' disabled' : '') + '>' + optsHtml + '</select>' +
            '</div>'
          );
        }).join('');

        stage2Html =
          '<div class="u1-lab-stage u1-lab-stage--two">' +
            '<div class="fen-stage-head">' +
              '<h4 class="fen-stage-title">🎯 2. Aşama: Gezegen Özelliklerini Eşleştir</h4>' +
              '<span class="fen-unit-badge ' + (stage2Done ? 'fen-unit-badge--ready' : '') + '">' + (stage2Done ? '✓ Tamamlandı (+35 XP)' : '8 Nitelik') + '</span>' +
            '</div>' +
            '<p style="margin:0 0 10px;font-size:0.86rem;">Her MEB niteliğinin karşısına doğru gezegeni seç ve <strong>Eşleştirmeyi Kontrol Et</strong> butonuna bas!</p>' +
            '<div class="u1-trait-list">' + traitRows + '</div>' +
            (stage2Feedback
              ? '<div class="fen-quiz-explain' + (stage2Feedback.ok ? '' : ' is-warm-fix') + '">' + esc(stage2Feedback.message) + '</div>'
              : '') +
            '<div class="fen-action-row" style="margin-top:12px;">' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-u1-check-stage2"' + (stage2Done ? ' disabled' : '') + '>✓ Eşleştirmeyi Kontrol Et</button>' +
              '<button type="button" class="bookmark-pill" id="btn-u1-reset-stage2">↻ 2. Aşamayı Sıfırla</button>' +
            '</div>' +
          '</div>';
      } else {
        stage2Html =
          '<div class="u1-lab-locked-next">🔒 <strong>2. Aşama (Özellik Eşleştirme):</strong> Önce yukarıdaki Güneş Sistemi dizilimini doğru tamamla, ardından bu bölüm otomatik açılacak!</div>';
      }

      container.innerHTML =
        '<div class="u1-planets-lab">' +
          '<div class="u1-lab-stage">' +
            '<div class="fen-stage-head">' +
              '<h4 class="fen-stage-title">🪐 1. Aşama: Güneş Sistemi Dizilimi (Sürükle veya Tıkla)</h4>' +
              '<span class="fen-unit-badge ' + (stage1Done ? 'fen-unit-badge--ready' : '') + '">' + (stage1Done ? '✓ Dizilim Doğru!' : (alreadyDone ? 'Tekrar Pratik' : '1. Aşama')) + '</span>' +
            '</div>' +
            '<p style="margin:0 0 10px;font-size:0.86rem;">Gezegen rozetlerini yuvalara <strong>sürükle</strong> veya önce rozete sonra boş yuvaya <strong>tıkla</strong>. Dolu bir yuvaya tıklarsan rozet geri döner.</p>' +
            '<div class="u1-order-track">' +
              '<div class="u1-order-anchor u1-order-anchor--sun">☀️<span>Güneş</span></div>' +
              '<div class="u1-order-group">' + karasalSlots + '</div>' +
              '<div class="u1-order-anchor u1-order-anchor--belt">🪨<span>Asteroit Kuşağı</span></div>' +
              '<div class="u1-order-group">' + gazsalSlots + '</div>' +
            '</div>' +
            '<div class="u1-planet-tray">' + trayHtml + '</div>' +
            (stage1Feedback
              ? '<div class="fen-quiz-explain' + (stage1Feedback.ok ? '' : ' is-warm-fix') + '">' + esc(stage1Feedback.message) + '</div>'
              : '') +
            '<div class="fen-action-row" style="margin-top:12px;">' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="btn-u1-check-stage1">✓ Dizilimi Kontrol Et</button>' +
              '<button type="button" class="bookmark-pill" id="btn-u1-reset-stage1">↻ Sıfırla</button>' +
            '</div>' +
          '</div>' +
          stage2Html +
        '</div>';

      // Rozet tıklama & sürükleme
      container.querySelectorAll('[data-tray-planet]').forEach(function (chip) {
        const pid = chip.getAttribute('data-tray-planet');
        chip.addEventListener('click', function () {
          selectedTrayPlanet = (selectedTrayPlanet === pid) ? null : pid;
          render();
        });
        chip.addEventListener('dragstart', function (e) {
          e.dataTransfer.setData('text/plain', pid);
          selectedTrayPlanet = pid;
        });
      });

      // Yuva tıklama & bırakma
      container.querySelectorAll('[data-slot-idx]').forEach(function (slotEl) {
        const idx = Number(slotEl.getAttribute('data-slot-idx'));
        slotEl.addEventListener('click', function () {
          if (selectedTrayPlanet) {
            placePlanetInSlot(selectedTrayPlanet, idx);
          } else if (slots[idx]) {
            slots[idx] = null;
            stage1Feedback = null;
            render();
          }
        });
        slotEl.addEventListener('dragover', function (e) {
          e.preventDefault();
          slotEl.classList.add('is-drag-over');
        });
        slotEl.addEventListener('dragleave', function () {
          slotEl.classList.remove('is-drag-over');
        });
        slotEl.addEventListener('drop', function (e) {
          e.preventDefault();
          slotEl.classList.remove('is-drag-over');
          const pid = e.dataTransfer.getData('text/plain') || selectedTrayPlanet;
          placePlanetInSlot(pid, idx);
        });
      });

      // 1. Aşama Kontrol
      const chk1 = document.getElementById('btn-u1-check-stage1');
      if (chk1) {
        chk1.addEventListener('click', function () {
          const emptyCount = slots.filter(function (s) { return !s; }).length;
          if (emptyCount > 0) {
            stage1Feedback = {
              ok: false,
              wrongIndices: [],
              message: 'Henüz ' + emptyCount + ' boş yuva var. Tüm 8 gezegeni yerleştirdikten sonra kontrol edelim!'
            };
            render();
            return;
          }
          const wrongIndices = [];
          PLANETS_ONLY.forEach(function (p, idx) {
            if (slots[idx] !== p.id) wrongIndices.push(idx);
          });
          if (wrongIndices.length === 0) {
            stage1Done = true;
            stage1Feedback = {
              ok: true,
              wrongIndices: [],
              message: '🌟 Harika! Güneş’ten dışa doğru tüm 8 gezegeni kusursuz sıraladın! Şimdi 2. Aşama (Özellik Eşleştirme) açıldı.'
            };
          } else {
            const labels = wrongIndices.map(function (i) { return (i + 1) + '.'; }).join(', ');
            stage1Feedback = {
              ok: false,
              wrongIndices: wrongIndices,
              message: '🌱 Çok yaklaştın! ' + labels + ' yuvaları tekrar gözden geçir (İpucu: İç gezegenler Merkür–Venüs–Dünya–Mars; Dış gezegenler Jüpiter–Satürn–Uranüs–Neptün). Yanlış yuvaya tıklayıp çıkarabilirsin!'
            };
          }
          render();
        });
      }

      const rst1 = document.getElementById('btn-u1-reset-stage1');
      if (rst1) {
        rst1.addEventListener('click', function () {
          for (let i = 0; i < 8; i++) slots[i] = null;
          trayOrder = shuffle(PLANETS_ONLY.map(function (p) { return p.id; }));
          selectedTrayPlanet = null;
          stage1Feedback = null;
          render();
        });
      }

      // 2. Aşama Seçimleri & Kontrol
      container.querySelectorAll('[data-trait-id]').forEach(function (sel) {
        sel.addEventListener('change', function () {
          traitAnswers[sel.getAttribute('data-trait-id')] = sel.value;
          stage2Feedback = null;
        });
      });

      const chk2 = document.getElementById('btn-u1-check-stage2');
      if (chk2) {
        chk2.addEventListener('click', function () {
          const unanswered = shuffledTraits.filter(function (tr) { return !traitAnswers[tr.id]; });
          if (unanswered.length > 0) {
            stage2Feedback = {
              ok: false,
              message: 'Henüz ' + unanswered.length + ' nitelik boş görünüyor. Hepsine bir gezegen seçip tekrar kontrol et!'
            };
            render();
            return;
          }
          const wrong = shuffledTraits.filter(function (tr) { return traitAnswers[tr.id] !== tr.answerId; });
          if (wrong.length === 0) {
            stage2Done = true;
            stage2Feedback = {
              ok: true,
              message: '🎉 Muhteşem! Tüm 8 gezegen niteliğini eksiksiz eşleştirdin ve deneyi tamamladın!'
            };
            onLabComplete({ labId: 'u1_planets', xp: 35, label: 'Gezegen Dizilimi & Özellik Eşleştirme Deneyi' });
          } else {
            stage2Feedback = {
              ok: false,
              message: '🌱 ' + (8 - wrong.length) + ' / 8 doğru! Kırmızı çerçeveli ' + wrong.length + ' satırı üstteki Tıklanabilir Güneş Sistemi kartlarından kontrol edip yeniden deneyebilirsin.'
            };
          }
          render();
        });
      }

      const rst2 = document.getElementById('btn-u1-reset-stage2');
      if (rst2) {
        rst2.addEventListener('click', function () {
          Object.keys(traitAnswers).forEach(function (k) { delete traitAnswers[k]; });
          stage2Feedback = null;
          stage2Done = false;
          render();
        });
      }
    }

    render();
  }

  // ==================== 3. 20 SANİYELİK DÖNGÜLÜ TUTULMA ANİMASYONU ====================
  const ECLIPSE_STAGES = [
    {
      index: 0,
      label: '1. Güneş Tutulması',
      range: '0–5 sn',
      badge: 'Yeni Ay • Gündüz • Dar Alan',
      title: '☀️ Güneş Tutulması (Güneş — Ay — Dünya)',
      text: 'Ay, Yeni Ay evresinde Güneş ile Dünya’nın tam arasına girer. Ay’ın gölgesi Dünya’da dar bir şeride düşer; gündüz yaşanır, kısa sürer. Kesinlikle çıplak gözle bakılmamalı, özel filtreli tutulma gözlüğü kullanılmalıdır!',
      extra: '🇹🇷 Türkiye Notu: Ülkemizden izlenen ünlü tam Güneş tutulması 29 Mart 2006 tarihinde gerçekleşti; bir sonraki tam Güneş tutulması 30 Nisan 2060 tarihinde gözlenecek!'
    },
    {
      index: 1,
      label: '2. Ay Tutulması',
      range: '5–10 sn',
      badge: 'Dolunay • Gece • Geniş Alan',
      title: '🌕 Ay Tutulması (Güneş — Dünya — Ay)',
      text: 'Dünya, Dolunay evresinde Güneş ile Ay’ın arasına girer. Dünya’nın büyük gölge konisi Ay’ı tamamen örter; gece tarafındaki geniş bir bölgeden daha uzun süre ve çıplak gözle güvenle izlenir.',
      extra: '🔴 Merak Bilgisi: Dünya atmosferi mavi ışığı saçıp kırmızı ışığı Ay yüzeyine kırdığı için Ay tam tutulmada bakır-kızıl görünür.'
    },
    {
      index: 2,
      label: '3. Hizasız Konum',
      range: '10–15 sn',
      badge: 'Tutulma Olmaz (Dördün Evreleri)',
      title: '🌓 Tutulma Olmayan Durum: Hizasız Konum',
      text: 'Ay yörüngesinde İlk Dördün veya Son Dördün tarafındayken Güneş, Dünya ve Ay aynı doğrultuda değildir. Bu yüzden hiçbir gölge diğer gök cisminin üzerine düşmez ve tutulma oluşmaz.',
      extra: '🧭 Kural: Tutulma için üç gök cisminin mutlaka aynı doğru üzerinde hizalanması şarttır.'
    },
    {
      index: 3,
      label: '4. 5° Yörünge Eğimi',
      range: '15–20 sn',
      badge: 'Tutulma Olmaz (Eğim Etkisi)',
      title: '📐 Tutulma Olmayan Durum: ~5° Yörünge Eğikliği',
      text: 'Ay’ın Dünya etrafındaki yörünge düzlemi yaklaşık 5° eğiktir. Bu nedenle çoğu Yeni Ay ve Dolunay’da Ay, Dünya’nın gölgesinin biraz üstünden veya altından geçer; her ay tutulma gerçekleşmez!',
      extra: '✨ Özet: Yılda genellikle 2 ila 5 kez tutulma gerçekleşir; gök cisimleri ancak düğüm noktalarında tam çakıştığında tutulma olur.'
    }
  ];

  function mountEclipseAnimation(container) {
    if (!container) return;

    container.innerHTML =
      '<div class="u1-eclipse-anim">' +
        '<div class="u1-anim-topbar">' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="u1-anim-playbtn">⏸ Duraklat</button>' +
          '<div class="u1-anim-stage-btns" role="group" aria-label="Tutulma aşamaları">' +
            ECLIPSE_STAGES.map(function (st) {
              return '<button type="button" class="u1-stage-jump' + (st.index === 0 ? ' is-active' : '') + '" data-jump-stage="' + st.index + '">' + esc(st.label) + '</button>';
            }).join('') +
          '</div>' +
          '<span class="u1-anim-timer" id="u1-anim-timer">0.0 / 20.0 sn</span>' +
        '</div>' +
        '<div class="u1-anim-progress" aria-label="20 saniyelik animasyon ilerleme çubuğu">' +
          '<div class="u1-anim-progress__fill" id="u1-anim-fill"></div>' +
          '<span class="u1-anim-tick" style="left:25%"></span>' +
          '<span class="u1-anim-tick" style="left:50%"></span>' +
          '<span class="u1-anim-tick" style="left:75%"></span>' +
        '</div>' +
        '<canvas id="u1-eclipse-canvas" class="u1-eclipse-canvas" width="760" height="270" aria-label="20 saniyelik döngülü tutulma animasyonu"></canvas>' +
        '<div class="u1-sync-card" id="u1-sync-card"></div>' +
        '<div class="u1-coin-box">' +
          '<div class="u1-coin-box__head">' +
            '<h4>🏠 Evde 30 Saniyede Dene: Madeni Para ile Güneş Tutulması</h4>' +
            '<span class="fen-unit-badge fen-unit-badge--ready">Ev Deneyi</span>' +
          '</div>' +
          '<p style="margin:4px 0 10px;font-size:0.86rem;">Küçücük Ay, kendisinden 400 kat büyük dev Güneş’i nasıl tamamen örtebilir? Hemen dene!</p>' +
          '<div class="u1-coin-steps">' +
            '<div class="u1-coin-step"><strong>1. Hazırlık</strong><span>Sol eline <strong>1 TL</strong> (Güneş), sağ eline <strong>25 kuruş</strong> (Ay) al. <strong>Tek gözün</strong> ise Dünya olsun!</span></div>' +
            '<div class="u1-coin-step"><strong>2. Uzaklık</strong><span>1 TL’yi kol boyu uzakta tut, bir gözünü kapat ve açık gözünle 1 TL’ye bak.</span></div>' +
            '<div class="u1-coin-step"><strong>3. Tutulma Anı!</strong><span>25 kuruşu gözüne yaklaştırarak 1 TL’nin önüne getir. Küçük para yakın olduğu için büyük 1 TL’yi tamamen örter — işte Güneş Tutulması’nın sırrı!</span></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const canvas = container.querySelector('#u1-eclipse-canvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    const playBtn = container.querySelector('#u1-anim-playbtn');
    const fillEl = container.querySelector('#u1-anim-fill');
    const timerEl = container.querySelector('#u1-anim-timer');
    const syncCard = container.querySelector('#u1-sync-card');
    const jumpBtns = container.querySelectorAll('[data-jump-stage]');

    if (!canvas || !ctx) return;

    const DURATION_MS = 20000;
    let elapsedMs = 0;
    let playing = true;
    let lastTs = performance.now();
    let lastStageIdx = -1;

    function updateSyncCard(stageIdx) {
      if (stageIdx === lastStageIdx) return;
      lastStageIdx = stageIdx;
      const st = ECLIPSE_STAGES[stageIdx] || ECLIPSE_STAGES[0];
      syncCard.innerHTML =
        '<div class="u1-sync-card__top">' +
          '<strong>' + esc(st.title) + '</strong>' +
          '<span class="fen-unit-badge fen-unit-badge--ready">' + esc(st.range + ' • ' + st.badge) + '</span>' +
        '</div>' +
        '<p style="margin:6px 0 4px;font-size:0.88rem;">' + esc(st.text) + '</p>' +
        '<p class="u1-sync-card__extra">' + esc(st.extra) + '</p>';

      jumpBtns.forEach(function (btn) {
        btn.classList.toggle('is-active', Number(btn.getAttribute('data-jump-stage')) === stageIdx);
      });
    }

    function drawStars(w, h) {
      ctx.fillStyle = '#0F1A26';
      ctx.fillRect(0, 0, w, h);
      const stars = [
        [45, 32], [130, 54], [210, 24], [320, 42], [440, 26], [560, 48], [680, 30], [725, 76],
        [95, 232], [240, 244], [385, 236], [520, 248], [655, 224], [715, 242], [175, 195], [610, 190]
      ];
      ctx.fillStyle = 'rgba(248, 243, 220, 0.55)';
      stars.forEach(function (pt, idx) {
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], (idx % 3 === 0 ? 1.5 : 1), 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function drawSun(x, y, r) {
      const grad = ctx.createRadialGradient(x, y, r * 0.15, x, y, r * 1.45);
      grad.addColorStop(0, '#FFF5B8');
      grad.addColorStop(0.55, '#F6A735');
      grad.addColorStop(0.75, 'rgba(246,167,53,0.45)');
      grad.addColorStop(1, 'rgba(246,167,53,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r * 1.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F7AF3E';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawEarth(x, y, r) {
      ctx.fillStyle = '#3F83C2';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      // Kıtalar
      ctx.fillStyle = '#7FB069';
      ctx.beginPath();
      ctx.arc(x - r * 0.25, y - r * 0.18, r * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + r * 0.28, y + r * 0.22, r * 0.28, 0, Math.PI * 2);
      ctx.fill();
      // Gece tarafı (sağ yarı)
      ctx.fillStyle = 'rgba(10, 18, 28, 0.52)';
      ctx.beginPath();
      ctx.arc(x, y, r, -Math.PI / 2, Math.PI / 2);
      ctx.fill();
    }

    function drawMoon(x, y, r, tint) {
      ctx.fillStyle = tint || '#D5D0C3';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(15, 22, 30, 0.52)';
      ctx.beginPath();
      ctx.arc(x, y, r, -Math.PI / 2, Math.PI / 2);
      ctx.fill();
    }

    function drawLabel(text, x, y, color) {
      ctx.font = '700 12px Nunito, Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = color || '#F4EEDB';
      ctx.fillText(text, x, y);
    }

    function drawFrame(sec) {
      const w = canvas.width;
      const h = canvas.height;
      const stageIdx = Math.min(3, Math.floor(sec / 5));
      const localT = (sec % 5) / 5; // 0..1

      updateSyncCard(stageIdx);
      drawStars(w, h);

      // Üst başlık şeridi
      ctx.font = '700 13px Nunito, Segoe UI, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#F4D576';
      ctx.fillText(ECLIPSE_STAGES[stageIdx].title, 18, 26);

      const cy = 145;

      if (stageIdx === 0) {
        // 0–5 sn: GÜNEŞ TUTULMASI (Güneş — Ay — Dünya)
        const sunX = 95;
        const earthX = 560;
        // Ay hafifçe yukarıdan gelip tam hizaya oturur
        const alignEase = Math.sin(Math.min(1, localT * 1.4) * (Math.PI / 2));
        const moonX = 365;
        const moonY = cy - 42 * (1 - alignEase);

        // Güneş ışın çizgileri
        ctx.strokeStyle = 'rgba(255, 232, 138, 0.25)';
        ctx.lineWidth = 1.5;
        [-34, -17, 0, 17, 34].forEach(function (dy) {
          ctx.beginPath();
          ctx.moveTo(sunX + 46, cy + dy);
          ctx.lineTo(earthX - 28, cy + dy * 0.65);
          ctx.stroke();
        });

        // Ay'ın dar gölge konisi (Dünya'ya doğru)
        ctx.fillStyle = 'rgba(5, 10, 16, 0.78)';
        ctx.beginPath();
        ctx.moveTo(moonX, moonY - 12);
        ctx.lineTo(earthX - 18, moonY - 5);
        ctx.lineTo(earthX - 18, moonY + 5);
        ctx.lineTo(moonX, moonY + 12);
        ctx.closePath();
        ctx.fill();

        drawSun(sunX, cy, 42);
        drawMoon(moonX, moonY, 12);
        drawEarth(earthX, cy, 28);

        // Dünya üstünde dar gölge noktası (hizalanınca belirir)
        if (alignEase > 0.82) {
          const pulse = 5 + Math.sin(localT * Math.PI * 8) * 1.5;
          ctx.fillStyle = '#090E14';
          ctx.beginPath();
          ctx.arc(earthX - 22, cy, 5.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#F4D576';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(earthX - 22, cy, pulse + 4, 0, Math.PI * 2);
          ctx.stroke();
          drawLabel('Dar Gölge (Gündüz)', earthX - 22, cy - 44, '#F4D576');
        }

        drawLabel('Güneş', sunX, cy + 66, '#FFE58A');
        drawLabel('Ay (Yeni Ay)', moonX, moonY + 34, '#E8E4D5');
        drawLabel('Dünya', earthX, cy + 52, '#A7D3F5');
      } else if (stageIdx === 1) {
        // 5–10 sn: AY TUTULMASI (Güneş — Dünya — Ay)
        const sunX = 95;
        const earthX = 365;
        const moonX = 585;
        const enter = Math.sin(Math.min(1, localT * 1.35) * (Math.PI / 2));
        const moonY = cy - 48 * (1 - enter);

        // Dünya'nın daralan tam gölge konisi (Ay'ı tamamen örtecek genişlikte)
        ctx.fillStyle = 'rgba(5, 10, 18, 0.78)';
        ctx.beginPath();
        ctx.moveTo(earthX, cy - 28);
        ctx.lineTo(680, cy - 18);
        ctx.lineTo(680, cy + 18);
        ctx.lineTo(earthX, cy + 28);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 232, 138, 0.25)';
        ctx.lineWidth = 1.5;
        [-30, 0, 30].forEach(function (dy) {
          ctx.beginPath();
          ctx.moveTo(sunX + 44, cy + dy);
          ctx.lineTo(earthX - 28, cy + dy * 0.85);
          ctx.stroke();
        });

        drawSun(sunX, cy, 42);
        drawEarth(earthX, cy, 28);
        // Gölgeye girince Ay bakır-kızıl olur
        const inShadow = Math.abs(moonY - cy) < 26;
        drawMoon(moonX, moonY, 12, inShadow ? '#B55B45' : '#E3DEC9');

        drawLabel('Güneş', sunX, cy + 66, '#FFE58A');
        drawLabel('Dünya (Gece Tarafı →)', earthX, cy + 52, '#A7D3F5');
        drawLabel(inShadow ? 'Ay (Dolunay • Gölgede!)' : 'Ay (Dolunay)', moonX, moonY + 34, inShadow ? '#F5A58E' : '#E8E4D5');
        drawLabel('Geniş Gölge Konisi', 515, cy - 46, '#C7D39B');
      } else if (stageIdx === 2) {
        // 10–15 sn: HİZASIZ KONUM (İlk / Son Dördün — Tutulma Olmaz)
        const sunX = 95;
        const earthX = 435;
        const orbitR = 76;
        // Ay üst (Son Dördün) ve alt (İlk Dördün) yayda gezer
        const theta = (Math.PI * 0.25) + localT * (Math.PI * 0.5); // 45°..135° (alt taraf — dördün civarı)
        const moonX = earthX + Math.cos(theta) * orbitR;
        const moonY = cy + Math.sin(theta) * orbitR;

        // Dünya gölge konisi (düz sağa gider)
        ctx.fillStyle = 'rgba(5, 10, 18, 0.72)';
        ctx.beginPath();
        ctx.moveTo(earthX, cy - 26);
        ctx.lineTo(680, cy - 34);
        ctx.lineTo(680, cy + 34);
        ctx.lineTo(earthX, cy + 26);
        ctx.closePath();
        ctx.fill();

        // Ay gölgesi (düz sağa gider, Dünya'ya değmez)
        ctx.fillStyle = 'rgba(5, 10, 18, 0.65)';
        ctx.beginPath();
        ctx.moveTo(moonX, moonY - 10);
        ctx.lineTo(moonX + 125, moonY - 14);
        ctx.lineTo(moonX + 125, moonY + 14);
        ctx.lineTo(moonX, moonY + 10);
        ctx.closePath();
        ctx.fill();

        // Yörünge çemberi
        ctx.strokeStyle = 'rgba(200, 215, 230, 0.35)';
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(earthX, cy, orbitR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        drawSun(sunX, cy, 40);
        drawEarth(earthX, cy, 26);
        drawMoon(moonX, moonY, 11);

        drawLabel('Güneş', sunX, cy + 62, '#FFE58A');
        drawLabel('Dünya', earthX, cy - 36, '#A7D3F5');
        drawLabel('Ay (Hizasız)', moonX, moonY + 26, '#E8E4D5');
        drawLabel('✕ Gölgeler Kesişmiyor — Tutulma Olmaz', 575, 58, '#F5A58E');
      } else {
        // 15–20 sn: 5° YÖRÜNGE EĞİMİ (Yandan Görünüm — Gölge Üstten/Alttan Geçer)
        const sunX = 95;
        const earthX = 430;

        // Yatay Dünya yörünge düzlemi (ekliptik)
        ctx.strokeStyle = 'rgba(244, 213, 118, 0.45)';
        ctx.setLineDash([6, 6]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(150, cy);
        ctx.lineTo(710, cy);
        ctx.stroke();

        // ~5° (görsel olarak anlaşılır 14° ölçekli) eğik Ay yörünge düzlemi
        ctx.strokeStyle = 'rgba(126, 200, 210, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(275, cy + 44);
        ctx.lineTo(595, cy - 44);
        ctx.stroke();
        ctx.setLineDash([]);

        // Dünya'nın düz giden gölgesi
        ctx.fillStyle = 'rgba(5, 10, 18, 0.72)';
        ctx.beginPath();
        ctx.moveTo(earthX, cy - 22);
        ctx.lineTo(685, cy - 28);
        ctx.lineTo(685, cy + 28);
        ctx.lineTo(earthX, cy + 22);
        ctx.closePath();
        ctx.fill();

        // Ay eğik düzlem boyunca Yeni Ay (alttan) → Dolunay (üstten) hareket eder
        const swing = Math.sin(localT * Math.PI * 2); // -1..+1
        const moonX = earthX + swing * 125;
        const moonY = cy - swing * 35;

        // Ay gölgesi (Dünya'nın altından veya üstünden geçer!)
        ctx.fillStyle = 'rgba(5, 10, 18, 0.6)';
        ctx.beginPath();
        ctx.moveTo(moonX, moonY - 9);
        ctx.lineTo(moonX + 115, moonY - 6);
        ctx.lineTo(moonX + 115, moonY + 6);
        ctx.lineTo(moonX, moonY + 9);
        ctx.closePath();
        ctx.fill();

        drawSun(sunX, cy, 40);
        drawEarth(earthX, cy, 24);
        drawMoon(moonX, moonY, 10);

        drawLabel('Güneş', sunX, cy + 62, '#FFE58A');
        drawLabel('Dünya', earthX, cy + 45, '#A7D3F5');
        drawLabel('~5° Eğik Yörünge', 555, cy - 52, '#7EC8D2');
        drawLabel('✕ Gölge Üstten/Alttan Geçer — Her Ay Tutulma Olmaz', 525, 52, '#F5A58E');
      }
    }

    function tick(now) {
      if (!canvas.isConnected) return false; // Sayfadan çıkılınca temiz durdur
      const dt = Math.min(100, now - lastTs);
      lastTs = now;
      if (playing) {
        elapsedMs = (elapsedMs + dt) % DURATION_MS;
      }
      const sec = elapsedMs / 1000;
      if (fillEl) fillEl.style.width = ((elapsedMs / DURATION_MS) * 100).toFixed(2) + '%';
      if (timerEl) timerEl.textContent = sec.toFixed(1) + ' / 20.0 sn';
      drawFrame(sec);
      return true;
    }

    playBtn.addEventListener('click', function () {
      playing = !playing;
      playBtn.textContent = playing ? '⏸ Duraklat' : '▶ Oynat';
      lastTs = performance.now();
    });

    jumpBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = Number(btn.getAttribute('data-jump-stage')) || 0;
        elapsedMs = idx * 5000 + 80;
        lastTs = performance.now();
        drawFrame(elapsedMs / 1000);
      });
    });

    drawFrame(0);
    if (global.FenCleanup && global.FenCleanup.raf) {
      global.FenCleanup.raf(tick);
    } else {
      const fb = function (now) { if (tick(now)) global.requestAnimationFrame(fb); };
      global.requestAnimationFrame(fb);
    }
  }

  // ==================== 4. AY'IN EVRELERİ & DÜNYA'DAN BAKIŞ CANLI SİMÜLATÖRÜ ====================
  function getMoonPhaseInfo(deg) {
    const a = ((deg % 360) + 360) % 360;
    const illum = Math.round(((1 - Math.cos((a * Math.PI) / 180)) / 2) * 100);
    if (a < 18 || a >= 342) {
      return {
        key: 'new',
        name: 'Yeni Ay',
        illum: illum,
        desc: 'Ay, Güneş ile Dünya’nın arasındadır. Karanlık yüzü bize baktığı için Dünya’dan neredeyse görünmez.',
        alignment: a <= 12 || a >= 348 ? '☀️ Güneş Tutulması Hizası! (Güneş – Ay – Dünya)' : null
      };
    }
    if (a < 72) {
      return { key: 'wax_cres', name: 'Büyüyen Hilal', illum: illum, desc: 'Ay’ın sağ kenarında ince parlak bir hilal belirmeye başlar.', alignment: null };
    }
    if (a <= 108) {
      return { key: 'first_q', name: 'İlk Dördün', illum: illum, desc: 'Ay’ın Dünya’dan görünen sağ yarısı (D harfi şeklinde) tamamen aydınlıktır.', alignment: null };
    }
    if (a < 162) {
      return { key: 'wax_gib', name: 'Büyüyen Şişkin Ay', illum: illum, desc: 'Aydınlık kısım yarıyı geçer ve Dolunay’a doğru büyür.', alignment: null };
    }
    if (a <= 198) {
      return {
        key: 'full',
        name: 'Dolunay',
        illum: illum,
        desc: 'Dünya, Güneş ile Ay’ın arasındadır. Ay’ın Güneş alan yüzü tamamen bize baktığı için parlak daire görünür.',
        alignment: Math.abs(a - 180) <= 12 ? '🌕 Ay Tutulması Hizası! (Güneş – Dünya – Ay)' : null
      };
    }
    if (a < 252) {
      return { key: 'wan_gib', name: 'Küçülen Şişkin Ay', illum: illum, desc: 'Dolunay’dan sonra Ay’ın sağ kenarı kararmaya başlar.', alignment: null };
    }
    if (a <= 288) {
      return { key: 'last_q', name: 'Son Dördün', illum: illum, desc: 'Ay’ın Dünya’dan görünen sol yarısı (ters D şeklinde) aydınlıktır.', alignment: null };
    }
    return { key: 'wan_cres', name: 'Küçülen Hilal', illum: illum, desc: 'Ay’ın sol kenarında ince bir hilal kalır ve Yeni Ay’a yaklaşır.', alignment: null };
  }

  function mountMoonPhasesLab(container, opts) {
    if (!container) return;
    const onLabComplete = (opts && opts.onLabComplete) || function () {};
    let angleDeg = 0;
    let autoSpin = false;
    let dragging = false;
    let completedMission = Boolean(opts && opts.isCompleted);
    const discovered = {
      new: completedMission,
      first_q: completedMission,
      full: completedMission,
      last_q: completedMission
    };

    container.innerHTML =
      '<div class="u1-moon-lab">' +
        '<div class="u1-moon-mission" id="u1-moon-mission"></div>' +
        '<div class="u1-moon-panels">' +
          '<div class="u1-moon-panel">' +
            '<div class="u1-moon-panel__head"><strong>🛰️ Uzaydan Kuşbakışı (Ay’ı Sürükle!)</strong><span id="u1-angle-badge" class="fen-unit-badge">0°</span></div>' +
            '<canvas id="u1-orbit-canvas" class="u1-orbit-canvas" width="340" height="270" aria-label="Uzaydan kuşbakışı Dünya ve Ay yörüngesi"></canvas>' +
            '<div class="u1-moon-controls">' +
              '<label class="u1-slider-label">Yörünge Açısı (0°–360°)<input type="range" id="u1-angle-slider" min="0" max="359" value="0"></label>' +
              '<div class="u1-moon-btnrow">' +
                '<button type="button" class="bookmark-pill bookmark-pill--accent" id="u1-btn-autospin">▶ Otomatik Döndür (Animasyon)</button>' +
                '<button type="button" class="bookmark-pill" data-snap-deg="0">0° Yeni Ay</button>' +
                '<button type="button" class="bookmark-pill" data-snap-deg="90">90° İlk Dördün</button>' +
                '<button type="button" class="bookmark-pill" data-snap-deg="180">180° Dolunay</button>' +
                '<button type="button" class="bookmark-pill" data-snap-deg="270">270° Son Dördün</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="u1-moon-panel">' +
            '<div class="u1-moon-panel__head"><strong>🔭 Dünya’dan Bakıldığında Ay</strong><span id="u1-illum-badge" class="fen-unit-badge fen-unit-badge--ready">%0 Aydınlık</span></div>' +
            '<canvas id="u1-earthview-canvas" class="u1-earthview-canvas" width="280" height="220" aria-label="Dünya’dan bakıldığında Ay’ın evresi"></canvas>' +
            '<div class="u1-phase-readout" id="u1-phase-readout"></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const orbitCanvas = container.querySelector('#u1-orbit-canvas');
    const viewCanvas = container.querySelector('#u1-earthview-canvas');
    const oCtx = orbitCanvas.getContext('2d');
    const vCtx = viewCanvas.getContext('2d');
    const slider = container.querySelector('#u1-angle-slider');
    const autoBtn = container.querySelector('#u1-btn-autospin');
    const angleBadge = container.querySelector('#u1-angle-badge');
    const illumBadge = container.querySelector('#u1-illum-badge');
    const readoutEl = container.querySelector('#u1-phase-readout');
    const missionEl = container.querySelector('#u1-moon-mission');

    const cx = 195;
    const cy = 135;
    const orbitR = 92;

    function checkDiscovery(deg) {
      const a = ((deg % 360) + 360) % 360;
      if (a <= 15 || a >= 345) discovered.new = true;
      if (Math.abs(a - 90) <= 15) discovered.first_q = true;
      if (Math.abs(a - 180) <= 15) discovered.full = true;
      if (Math.abs(a - 270) <= 15) discovered.last_q = true;

      const allFour = discovered.new && discovered.first_q && discovered.full && discovered.last_q;
      if (allFour && !completedMission) {
        completedMission = true;
        onLabComplete({ labId: 'u1_moon_phases', xp: 35, label: 'Ay’ın 4 Ana Evresi Simülatörü' });
      }
      renderMissionBar();
    }

    function renderMissionBar() {
      const items = [
        { key: 'new', label: '🌑 Yeni Ay (0°)' },
        { key: 'first_q', label: '🌓 İlk Dördün (90°)' },
        { key: 'full', label: '🌕 Dolunay (180°)' },
        { key: 'last_q', label: '🌗 Son Dördün (270°)' }
      ];
      const count = items.filter(function (it) { return discovered[it.key]; }).length;
      missionEl.innerHTML =
        '<div class="u1-mission-top">' +
          '<strong>🎯 Deney Görevi: 4 Ana Evreyi Keşfet (' + count + ' / 4)</strong>' +
          '<span class="fen-unit-badge ' + (count === 4 ? 'fen-unit-badge--ready' : '') + '">' + (count === 4 ? '✓ Görev Tamamlandı (+35 XP)!' : 'Ay’ı döndürerek hepsini bul') + '</span>' +
        '</div>' +
        '<div class="u1-mission-chips">' +
          items.map(function (it) {
            return '<span class="u1-mission-chip' + (discovered[it.key] ? ' is-done' : '') + '">' + it.label + (discovered[it.key] ? ' ✓' : '') + '</span>';
          }).join('') +
        '</div>';
    }

    function drawOrbit() {
      const w = orbitCanvas.width;
      const h = orbitCanvas.height;
      oCtx.fillStyle = '#0F1A26';
      oCtx.fillRect(0, 0, w, h);

      // Soldan gelen Güneş ışınları
      const sunGrad = oCtx.createLinearGradient(0, 0, 70, 0);
      sunGrad.addColorStop(0, 'rgba(247, 175, 62, 0.92)');
      sunGrad.addColorStop(0.55, 'rgba(247, 175, 62, 0.25)');
      sunGrad.addColorStop(1, 'rgba(247, 175, 62, 0)');
      oCtx.fillStyle = sunGrad;
      oCtx.fillRect(0, 0, 70, h);

      oCtx.strokeStyle = 'rgba(255, 229, 138, 0.5)';
      oCtx.lineWidth = 1.6;
      [42, 88, 135, 182, 228].forEach(function (y) {
        oCtx.beginPath();
        oCtx.moveTo(14, y);
        oCtx.lineTo(62, y);
        oCtx.stroke();
        oCtx.beginPath();
        oCtx.moveTo(56, y - 4);
        oCtx.lineTo(64, y);
        oCtx.lineTo(56, y + 4);
        oCtx.stroke();
      });

      oCtx.save();
      oCtx.translate(18, h / 2);
      oCtx.rotate(-Math.PI / 2);
      oCtx.font = '700 12px Nunito, sans-serif';
      oCtx.fillStyle = '#FFF0A8';
      oCtx.textAlign = 'center';
      oCtx.fillText('☀ GÜNEŞ IŞINLARI', 0, 0);
      oCtx.restore();

      // Yörünge dairesi
      oCtx.strokeStyle = 'rgba(199, 211, 155, 0.45)';
      oCtx.setLineDash([5, 5]);
      oCtx.lineWidth = 1.8;
      oCtx.beginPath();
      oCtx.arc(cx, cy, orbitR, 0, Math.PI * 2);
      oCtx.stroke();
      oCtx.setLineDash([]);

      // 4 Ana Evre referans noktaları
      const markers = [
        { deg: 0, txt: '0°' },
        { deg: 90, txt: '90°' },
        { deg: 180, txt: '180°' },
        { deg: 270, txt: '270°' }
      ];
      oCtx.font = '700 10px Nunito, sans-serif';
      oCtx.fillStyle = 'rgba(235, 232, 215, 0.65)';
      oCtx.textAlign = 'center';
      markers.forEach(function (m) {
        const rad = (m.deg * Math.PI) / 180;
        const mx = cx - Math.cos(rad) * (orbitR + 18);
        const my = cy + Math.sin(rad) * (orbitR + 18);
        oCtx.fillText(m.txt, mx, my + 3);
      });

      // Merkezde Dünya (sol yarı aydınlık, sağ yarı karanlık)
      oCtx.fillStyle = '#3F83C2';
      oCtx.beginPath();
      oCtx.arc(cx, cy, 24, 0, Math.PI * 2);
      oCtx.fill();
      oCtx.fillStyle = '#7FB069';
      oCtx.beginPath();
      oCtx.arc(cx - 6, cy - 4, 8, 0, Math.PI * 2);
      oCtx.fill();
      oCtx.fillStyle = 'rgba(8, 15, 24, 0.56)';
      oCtx.beginPath();
      oCtx.arc(cx, cy, 24, -Math.PI / 2, Math.PI / 2);
      oCtx.fill();
      oCtx.font = '700 11px Nunito, sans-serif';
      oCtx.fillStyle = '#E8F3FC';
      oCtx.fillText('Dünya', cx, cy + 38);

      // Ay konumu (0° = solda, 90° = altta, 180° = sağda, 270° = üstte — Kuzey Kutbu'ndan saat yönünün tersi!)
      const rad = (angleDeg * Math.PI) / 180;
      const moonX = cx - Math.cos(rad) * orbitR;
      const moonY = cy + Math.sin(rad) * orbitR;

      // Dünya-Ay bakış çizgisi
      oCtx.strokeStyle = 'rgba(244, 213, 118, 0.45)';
      oCtx.lineWidth = 1.4;
      oCtx.beginPath();
      oCtx.moveTo(cx, cy);
      oCtx.lineTo(moonX, moonY);
      oCtx.stroke();

      // Ay (uzaydan bakışta sol yarısı daima Güneş'e baktığı için aydınlıktır!)
      oCtx.fillStyle = '#E8E3D2';
      oCtx.beginPath();
      oCtx.arc(moonX, moonY, 15, 0, Math.PI * 2);
      oCtx.fill();
      oCtx.fillStyle = '#252E38';
      oCtx.beginPath();
      oCtx.arc(moonX, moonY, 15, -Math.PI / 2, Math.PI / 2);
      oCtx.fill();
      oCtx.strokeStyle = '#F4D576';
      oCtx.lineWidth = 2.2;
      oCtx.beginPath();
      oCtx.arc(moonX, moonY, 17, 0, Math.PI * 2);
      oCtx.stroke();
    }

    function drawEarthView() {
      const w = viewCanvas.width;
      const h = viewCanvas.height;
      const mx = w / 2;
      const my = h / 2;
      const r = 74;

      vCtx.fillStyle = '#0D1722';
      vCtx.fillRect(0, 0, w, h);

      // Arka plan yıldızları
      vCtx.fillStyle = 'rgba(250, 245, 224, 0.48)';
      [[28, 30], [72, 22], [230, 34], [250, 82], [35, 176], [242, 185], [195, 24]].forEach(function (pt) {
        vCtx.beginPath();
        vCtx.arc(pt[0], pt[1], 1.2, 0, Math.PI * 2);
        vCtx.fill();
      });

      const a = ((angleDeg % 360) + 360) % 360;
      const rad = (a * Math.PI) / 180;
      const cosA = Math.cos(rad); // +1 Yeni Ay, 0 Dördün, -1 Dolunay
      const waxing = a < 180; // Büyüyen evrede sağ taraf aydınlık

      vCtx.save();
      vCtx.beginPath();
      vCtx.arc(mx, my, r, 0, Math.PI * 2);
      vCtx.clip();

      // Karanlık Ay tabanı
      vCtx.fillStyle = '#1E2733';
      vCtx.fillRect(mx - r, my - r, r * 2, r * 2);

      // Aydınlık Ay bölgesi (geometrik doğru eliptik terminatör çizimi)
      const litColor = '#F4ECCF';
      const darkColor = '#1E2733';
      const termRx = Math.abs(cosA) * r;

      if (waxing) {
        // Sağ yarım daire aydınlık
        vCtx.fillStyle = litColor;
        vCtx.beginPath();
        vCtx.arc(mx, my, r, -Math.PI / 2, Math.PI / 2);
        vCtx.fill();
        // Terminatör elipsi: cosA > 0 ise (Hilal) karanlık, cosA < 0 ise (Şişkin) aydınlık
        vCtx.fillStyle = cosA >= 0 ? darkColor : litColor;
        vCtx.beginPath();
        vCtx.ellipse(mx, my, termRx, r, 0, 0, Math.PI * 2);
        vCtx.fill();
      } else {
        // Sol yarım daire aydınlık
        vCtx.fillStyle = litColor;
        vCtx.beginPath();
        vCtx.arc(mx, my, r, Math.PI / 2, (3 * Math.PI) / 2);
        vCtx.fill();
        // Terminatör elipsi: cosA < 0 ise (Şişkin) aydınlık, cosA > 0 ise (Hilal) karanlık
        vCtx.fillStyle = cosA <= 0 ? litColor : darkColor;
        vCtx.beginPath();
        vCtx.ellipse(mx, my, termRx, r, 0, 0, Math.PI * 2);
        vCtx.fill();
      }

      // Hafif Ay krater dokusu
      vCtx.fillStyle = 'rgba(130, 122, 102, 0.2)';
      [
        [mx - 22, my - 20, 14],
        [mx + 18, my - 12, 11],
        [mx - 8, my + 24, 16],
        [mx + 26, my + 20, 9]
      ].forEach(function (c) {
        vCtx.beginPath();
        vCtx.arc(c[0], c[1], c[2], 0, Math.PI * 2);
        vCtx.fill();
      });

      vCtx.restore();

      // Dış halka
      vCtx.strokeStyle = 'rgba(244, 236, 207, 0.32)';
      vCtx.lineWidth = 2;
      vCtx.beginPath();
      vCtx.arc(mx, my, r, 0, Math.PI * 2);
      vCtx.stroke();
    }

    let lastRenderedDeg = -1;
    function updateAll(forceDom) {
      const rounded = Math.round(((angleDeg % 360) + 360) % 360);
      if (forceDom || rounded !== lastRenderedDeg) {
        lastRenderedDeg = rounded;
        slider.value = String(rounded);
        angleBadge.textContent = rounded + '°';

        const info = getMoonPhaseInfo(rounded);
        illumBadge.textContent = '%' + info.illum + ' Aydınlık';

        readoutEl.innerHTML =
          '<div class="u1-phase-name">' + esc(info.name) + '</div>' +
          '<p style="margin:4px 0 0;font-size:0.85rem;">' + esc(info.desc) + '</p>' +
          (info.alignment ? '<div class="u1-alignment-pill">' + esc(info.alignment) + '</div>' : '');

        checkDiscovery(rounded);
      }
      drawOrbit();
      drawEarthView();
    }

    function setAngleFromPointer(clientX, clientY) {
      const rect = orbitCanvas.getBoundingClientRect();
      const scaleX = orbitCanvas.width / rect.width;
      const scaleY = orbitCanvas.height / rect.height;
      const x = (clientX - rect.left) * scaleX;
      const y = (clientY - rect.top) * scaleY;
      // 0° = sol (-x), 90° = alt (+y)
      const rad = Math.atan2(y - cy, -(x - cx));
      angleDeg = ((rad * 180) / Math.PI + 360) % 360;
      updateAll();
    }

    orbitCanvas.addEventListener('pointerdown', function (e) {
      dragging = true;
      autoSpin = false;
      autoBtn.textContent = '▶ Otomatik Döndür (Animasyon)';
      orbitCanvas.setPointerCapture(e.pointerId);
      setAngleFromPointer(e.clientX, e.clientY);
    });
    orbitCanvas.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      setAngleFromPointer(e.clientX, e.clientY);
    });
    orbitCanvas.addEventListener('pointerup', function () { dragging = false; });
    orbitCanvas.addEventListener('pointercancel', function () { dragging = false; });

    slider.addEventListener('input', function () {
      autoSpin = false;
      autoBtn.textContent = '▶ Otomatik Döndür (Animasyon)';
      angleDeg = Number(slider.value) || 0;
      updateAll();
    });

    container.querySelectorAll('[data-snap-deg]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        autoSpin = false;
        autoBtn.textContent = '▶ Otomatik Döndür (Animasyon)';
        angleDeg = Number(btn.getAttribute('data-snap-deg')) || 0;
        updateAll();
      });
    });

    autoBtn.addEventListener('click', function () {
      autoSpin = !autoSpin;
      autoBtn.textContent = autoSpin ? '⏸ Otomatik Döndürmeyi Durdur' : '▶ Otomatik Döndür (Animasyon)';
    });

    let lastSpinTs = performance.now();
    function spinLoop(now) {
      if (!orbitCanvas.isConnected) return false;
      const dt = Math.min(80, now - lastSpinTs);
      lastSpinTs = now;
      if (autoSpin) {
        angleDeg = (angleDeg + (dt / 1000) * 32) % 360;
        updateAll(false);
      }
      return true;
    }

    updateAll(true);
    if (global.FenCleanup && global.FenCleanup.raf) {
      global.FenCleanup.raf(spinLoop);
    } else {
      const fb = function (now) { if (spinLoop(now)) global.requestAnimationFrame(fb); };
      global.requestAnimationFrame(fb);
    }
  }

  // ==================== HAFTAYA GÖRE OTOMATİK BAĞLAMA ====================
  function mountAnimForWeek(weekNum, container) {
    if (!container) return false;
    const w = Number(weekNum);
    if (w === 1) {
      mountSolarSystemExplorer(container);
      return true;
    }
    if (w === 2) {
      container.innerHTML =
        '<div class="u1-dual-switch">' +
          '<button type="button" class="fen-subtab-btn is-active" data-u1-sub="planets">🪐 Tıklanabilir Güneş Sistemi</button>' +
          '<button type="button" class="fen-subtab-btn" data-u1-sub="eclipse">🌓 20 sn Tutulma Animasyonu</button>' +
        '</div>' +
        '<div id="u1-w2-anim-body"></div>';
      const body = container.querySelector('#u1-w2-anim-body');
      mountSolarSystemExplorer(body);
      container.querySelectorAll('[data-u1-sub]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          container.querySelectorAll('[data-u1-sub]').forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');
          if (btn.getAttribute('data-u1-sub') === 'planets') mountSolarSystemExplorer(body);
          else mountEclipseAnimation(body);
        });
      });
      return true;
    }
    if (w === 3) {
      mountEclipseAnimation(container);
      return true;
    }
    return false;
  }

  function mountExperimentForWeek(weekNum, container, opts) {
    if (!container) return false;
    const w = Number(weekNum);
    const completedLabs = (opts && opts.completedLabs) || [];
    const onLabComplete = (opts && opts.onLabComplete) || function () {};

    if (w === 1) {
      mountSolarSystemLab(container, {
        isCompleted: completedLabs.indexOf('u1_planets') >= 0,
        onLabComplete: onLabComplete
      });
      return true;
    }
    if (w === 2) {
      container.innerHTML =
        '<div class="u1-dual-switch">' +
          '<button type="button" class="fen-subtab-btn is-active" data-u1-exp="planets">🪐 Gezegen Dizilimi &amp; Eşleştirme Deneyi</button>' +
          '<button type="button" class="fen-subtab-btn" data-u1-exp="moon">🌓 Ay’ın Evreleri Canlı Simülatörü</button>' +
        '</div>' +
        '<div id="u1-w2-exp-body"></div>';
      const body = container.querySelector('#u1-w2-exp-body');
      mountSolarSystemLab(body, {
        isCompleted: completedLabs.indexOf('u1_planets') >= 0,
        onLabComplete: onLabComplete
      });
      container.querySelectorAll('[data-u1-exp]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          container.querySelectorAll('[data-u1-exp]').forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');
          if (btn.getAttribute('data-u1-exp') === 'planets') {
            mountSolarSystemLab(body, {
              isCompleted: completedLabs.indexOf('u1_planets') >= 0,
              onLabComplete: onLabComplete
            });
          } else {
            mountMoonPhasesLab(body, {
              isCompleted: completedLabs.indexOf('u1_moon_phases') >= 0,
              onLabComplete: onLabComplete
            });
          }
        });
      });
      return true;
    }
    if (w === 3) {
      mountMoonPhasesLab(container, {
        isCompleted: completedLabs.indexOf('u1_moon_phases') >= 0,
        onLabComplete: onLabComplete
      });
      return true;
    }
    return false;
  }

  global.FenUnit1Uzay = {
    SOLAR_BODIES: SOLAR_BODIES,
    ECLIPSE_STAGES: ECLIPSE_STAGES,
    mountSolarSystemExplorer: mountSolarSystemExplorer,
    mountSolarSystemLab: mountSolarSystemLab,
    mountEclipseAnimation: mountEclipseAnimation,
    mountMoonPhasesLab: mountMoonPhasesLab,
    mountAnimForWeek: mountAnimForWeek,
    mountExperimentForWeek: mountExperimentForWeek
  };
})(window);
