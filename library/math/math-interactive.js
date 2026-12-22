/**
 * ASIES — 6. Sınıf Matematik İnteraktif Görsel Soru Motoru (36 Hafta),
 * Bilgi Kartları (Flashcards) ve Ödül Mağazası Kataloğu
 */
(function (global) {
  'use strict';

  // 36 Haftanın Her Biri İçin Konuya Özel İnteraktif Görsel Görev
  const INTERACTIVE_TASKS = {
    1:  { type: 'grid', title: 'Çarpan Avı', prompt: '24 sayısının tüm çarpanlarına (bölenlerine) tıkla!', items: [1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 16, 24], answers: [1, 2, 3, 4, 6, 8, 12, 24] },
    2:  { type: 'grid', title: 'Katları Topla', prompt: '7 sayısının katı olan tüm taşları seç!', items: [7, 12, 14, 19, 21, 25, 28, 33, 35], answers: [7, 14, 21, 28, 35] },
    3:  { type: 'grid', title: 'Bölünebilme Eleği', prompt: '3 ile KALANSIZ bölünebilen sayıları seç! (Rakamlar toplamına bak)', items: [12, 16, 21, 25, 36, 41, 54, 62, 81], answers: [12, 21, 36, 54, 81] },
    4:  { type: 'grid', title: 'Asal Sayı Kalburu', prompt: 'Sadece ASAL SAYI olan balonlara tıkla! (1 asal değildir!)', items: [1, 2, 3, 4, 5, 7, 9, 11, 15, 17, 21, 23], answers: [2, 3, 5, 7, 11, 17, 23] },
    5:  { type: 'grid', title: 'Aralarında Asal Seçimi', prompt: '12 sayısı ile ARALARINDA ASAL olan sayıları seç! (Tek ortak bölen 1)', items: [5, 6, 7, 8, 9, 11, 14, 15, 17], answers: [5, 7, 11, 17] },
    6:  { type: 'prob', title: 'Olasılık Spektrumu', prompt: 'Kavanozda 4 mavi, 4 kırmızı boncuk var. Mavi çekme olasılığını spektrumda doğru yere sürükle!', blue: 4, red: 4, targetPct: 50, tolerance: 8 },
    7:  { type: 'prob', title: 'Göreli Sıklık Tahmini', prompt: 'Kavanozda 6 mavi, 2 kırmızı boncuk var. Mavi çekme olasılığını spektrumda işaretle! (6/8 = %75)', blue: 6, red: 2, targetPct: 75, tolerance: 8 },
    8:  { type: 'prob', title: 'İmkânsız mı Kesin mi?', prompt: 'Kavanozda 0 mavi, 8 kırmızı boncuk var. Mavi çekme olasılığını spektrumda göster!', blue: 0, red: 8, targetPct: 0, tolerance: 6 },
    9:  { type: 'slider', title: 'Yuvarlama Cetveli', prompt: '7,48 sayısını onda birler basamağına yuvarla ve ibreyi doğru değere getir!', min: 7.0, max: 8.0, step: 0.1, start: 7.2, target: 7.5, unit: '' },
    10: { type: 'pie', title: 'Kesir–Ondalık Pastası', prompt: 'Pastanın 0,5’ine (yarısına) karşılık gelen dilimleri kes/seç! (8 dilimden kaçı?)', slices: 8, targetCount: 4, flavor: 'Çilekli' },
    11: { type: 'pie', title: 'Kesir Toplama Pastası', prompt: 'Pastanın 1/4’ü + 2/4’ü = ? Toplam yenilen dilimleri seç! (8 dilimde 6 dilim)', slices: 8, targetCount: 6, flavor: 'Fıstıklı' },
    12: { type: 'pie', title: 'Kesir Çarpma Pastası', prompt: 'Yarım pastanın (1/2) yarısı (1/2 × 1/2 = 1/4) kaç dilimdir? Pastadan 1/4 kes!', slices: 8, targetCount: 2, flavor: 'Kakaolu' },
    13: { type: 'pie', title: 'Ondalık Pasta Dilimi', prompt: '10 dilimli pastanın 0,3’ünü (3/10) misafirlere ayır!', slices: 10, targetCount: 3, flavor: 'Limonlu' },
    14: { type: 'slider', title: 'Uzunluk Dönüştürme Cetveli', prompt: '2,5 metre kaç santimetredir? Cetveli doğru değere sürükle!', min: 50, max: 500, step: 25, start: 100, target: 250, unit: ' cm' },
    15: { type: 'grid', title: 'Nicel (Kesikli) Veri Seçici', prompt: 'Sadece NİCEL (sayılabilen) veri olan kartlara tıkla!', items: ['Kitap Sayısı', 'Göz Rengi', 'Öğrenci Sayısı', 'Sevilen Spor', 'Günlük Adım', 'Saç Rengi'], answers: ['Kitap Sayısı', 'Öğrenci Sayısı', 'Günlük Adım'] },
    16: { type: 'grid', title: 'Kök-Yaprak Okuyucu', prompt: '"2 | 3 7 9" kök-yaprak satırının temsil ettiği sayıları seç!', items: [2, 3, 23, 27, 29, 32, 72, 92], answers: [23, 27, 29] },
    17: { type: 'blocks', title: 'Ortalama Dengeleme', prompt: '3 sütunun ortalaması 5 olacak şekilde bloklara tıklayıp yükseklikleri eşitle! (Toplam 15 blok)', cols: [3, 6, 3], targetSum: 15, targetLabel: 'Ortalama = 5 (Toplam 15)' },
    18: { type: 'grid', title: 'Tarafsız Anket Seçici', prompt: 'Yönlendirici (YANLI) OLMAYAN, tarafsız anket sorularını seç!', items: ['Hangi sporu seversiniz?', 'Harika futbolu seversiniz değil mi?', 'Günde kaç saat kitap okursunuz?', 'Sıkıcı ödevleri sevmiyorsunuz değil mi?'], answers: ['Hangi sporu seversiniz?', 'Günde kaç saat kitap okursunuz?'] },
    19: { type: 'slider', title: 'Tam Sayı Termometresi', prompt: '−2°C’den 4°C daha soğuk olan sıcaklığı sayı doğrusunda işaretle!', min: -10, max: 10, step: 1, start: 0, target: -6, unit: '°C' },
    20: { type: 'slider', title: 'Mutlak Değer Uzaklığı', prompt: '|−7| mutlak değerinin sonucunu sayı doğrusunda göster!', min: -10, max: 10, step: 1, start: -7, target: 7, unit: '' },
    21: { type: 'balance', title: 'Cebir Terazisi (1)', prompt: 'Sol kefede x + 4, sağ kefede 10 var. Teraziyi dengelemek için x değerini ayarla!', coef: 1, constant: 4, rhs: 10, min: 1, max: 12 },
    22: { type: 'balance', title: 'Cebir Terazisi (2)', prompt: 'Sol kefede 2x + 3, sağ kefede 13 var. x kaç olmalı ki terazi tam dengelensin?', coef: 2, constant: 3, rhs: 13, min: 1, max: 10 },
    23: { type: 'pie', title: 'Oran–Orantı Pasta Kesme 🍰', prompt: 'Pastayı 2 : 3 oranında paylaş! 10 dilimlik pastada küçük pay (2/5) kaç dilimdir? Dilimleri kes!', slices: 10, targetCount: 4, flavor: 'Çilekli (2:3 Oran)' },
    24: { type: 'geo', mode: 'angle', title: 'Dik Açı Kurucusu', prompt: 'Açı kolunu döndürerek tam bir DİK AÇI (90°) oluştur!', target: 90, start: 40 },
    25: { type: 'geo', mode: 'angle', title: 'Tümler Açı Avcısı', prompt: '35°’lik açının TÜMLERİNİ oluşturmak için açı kolunu kaç dereceye getirmelisin?', target: 55, start: 20 },
    26: { type: 'geo', mode: 'area', shape: 'triangle', title: 'Üçgen Alanı İnşa Et', prompt: 'Taban ve yüksekliği ayarlayarak alanı TAM 24 cm² olan bir üçgen oluştur!', targetArea: 24 },
    27: { type: 'geo', mode: 'area', shape: 'parallelogram', title: 'Paralelkenar Alanı İnşa Et', prompt: 'Taban ve yüksekliği ayarlayarak alanı TAM 36 cm² olan bir paralelkenar oluştur!', targetArea: 36 },
    28: { type: 'slider', title: 'Arazi Ölçü Dönüştürücü', prompt: '4 dekar (dönüm) tarla kaç metrekaredir? Sürgüyü doğru değere getir!', min: 1000, max: 8000, step: 500, start: 2000, target: 4000, unit: ' m²' },
    29: { type: 'geo', mode: 'angle', title: 'Bütünler Açı Kurucusu', prompt: '115°’lik açının BÜTÜNLERİNİ bulup açı kolunu o dereceye ayarla!', target: 65, start: 30 },
    30: { type: 'pie', title: 'Çemberde Yarıçap & Dilim', prompt: '12 eş dilime ayrılmış çemberde 90°’lik çeyrek daire (1/4) kaç dilimdir? Seç!', slices: 12, targetCount: 3, flavor: 'Çember Dilimi' },
    31: { type: 'slider', title: 'Çemberin Çevresi', prompt: 'Yarıçapı 5 cm olan çemberin çevresi kaç cm’dir? (π = 3) İbreyi ayarla!', min: 6, max: 48, step: 2, start: 12, target: 30, unit: ' cm' },
    32: { type: 'blocks', title: 'Birim Küp Hacmi', prompt: '3 sütunda toplam 18 birim küplük (18 cm³) yapı oluştur!', cols: [4, 4, 4], targetSum: 18, targetLabel: 'Hedef Hacim = 18 cm³' },
    33: { type: 'slider', title: 'Hacim Dönüşüm Cetveli', prompt: '3 dm³ kaç cm³ eder? Sürgüyü doğru değere getir!', min: 500, max: 5000, step: 500, start: 1000, target: 3000, unit: ' cm³' },
    34: { type: 'slider', title: 'Sıvı Ölçme Sürahisi', prompt: '2,5 litre su kaç mililitredir? Sürahiyi doğru seviyeye doldur!', min: 500, max: 4000, step: 250, start: 1000, target: 2500, unit: ' mL' },
    35: { type: 'grid', title: '1. Dönem Hız Tahtası', prompt: 'Hem 2 hem 3 ile (yani 6 ile) tam bölünen sayıları seç!', items: [12, 15, 18, 22, 24, 27, 30, 32, 42], answers: [12, 18, 24, 30, 42] },
    36: { type: 'pie', title: 'Mezuniyet Pastası 🎂', prompt: 'Tebrikler! 8 dilimli mezuniyet pastasının 3/4’ünü arkadaşlarına dağıt! (Kaç dilim?)', slices: 8, targetCount: 6, flavor: 'Mezuniyet Pastası' }
  };

  // 21 Çevrilebilir Bilgi Kartı (7 Tema × 3 Kart)
  const FLASHCARDS = [
    { id: 'fc1', themeId: 't1', term: 'Çarpan = Bölen', def: 'Bir doğal sayıyı kalansız bölen her doğal sayı o sayının çarpanıdır. En küçük çarpan 1, en büyük çarpan kendisidir.' },
    { id: 'fc2', themeId: 't1', term: 'Asal Sayı', def: 'Sadece 1 ve kendisine bölünebilen 1’den büyük doğal sayılardır. En küçüğü ve tek çift olanı 2’dir.' },
    { id: 'fc3', themeId: 't1', term: 'Aralarında Asal', def: '1’den başka ortak böleni olmayan iki doğal sayıdır (ör. 8 ve 15). Ardışık sayılar hep aralarında asaldır.' },
    { id: 'fc4', themeId: 't2', term: 'Deney, Çıktı, Olay', def: 'Deney tekrarlanabilir işlemdir; çıktı olası her sonuçtur; olay istenen durumdur.' },
    { id: 'fc5', themeId: 't2', term: 'Göreli Sıklık', def: 'Bir olayın gerçekleşme sayısının toplam deney sayısına oranıdır. Deneysel olasılığa eşittir.' },
    { id: 'fc6', themeId: 't2', term: 'Olasılık Spektrumu', def: 'Olasılık 0 (imkânsız) ile 1 (kesin) arasındadır. Asla 0’dan küçük veya 1’den büyük olamaz.' },
    { id: 'fc7', themeId: 't3', term: 'Devirli Ondalık', def: 'Payı paydaya böldüğümüzde ondalık kısımda tekrar eden rakamların üzerine çizgi konur: 1/3 = 0,3̄.' },
    { id: 'fc8', themeId: 't3', term: 'Kesirde Bölme', def: 'Birinci kesir aynen yazılır, ikinci kesir ters çevrilip çarpılır: (a/b) ÷ (c/d) = (a/b) × (d/c).' },
    { id: 'fc9', themeId: 't3', term: 'Uzunluk Merdiveni', def: 'km → hm → dam → m → dm → cm → mm. Aşağı inerken ×10, yukarı çıkarken ÷10.' },
    { id: 'fc10', themeId: 't4', term: 'Kök-Yaprak Gösterimi', def: 'Birler basamağı yaprağı, diğer basamaklar kökü gösterir. Önce veriler küçükten büyüğe sıralanır.' },
    { id: 'fc11', themeId: 't4', term: 'Ortanca (Medyan)', def: 'Sıralı veri grubunun tam ortasındaki sayıdır. Uç değerler varsa veriyi en iyi ortanca temsil eder.' },
    { id: 'fc12', themeId: 't4', term: 'Tepe Değer (Mod)', def: 'Bir veri setinde en sık tekrar eden değerdir. Birden fazla olabilir veya hiç olmayabilir.' },
    { id: 'fc13', themeId: 't5', term: 'Mutlak Değer |a|', def: 'Bir tam sayının sayı doğrusunda 0’a uzaklığıdır. Uzaklık negatif olamayacağından |−9| = 9 olur.' },
    { id: 'fc14', themeId: 't5', term: 'Sabit Terim', def: 'Cebirsel ifadede yanında harf (değişken) olmayan terimdir; önündeki işaretle alınır (3x − 7 → −7).' },
    { id: 'fc15', themeId: 't5', term: 'Birimli & Birimsiz Oran', def: 'Aynı birimler sadeleşir (birimsiz), farklı birimler kalır (km/saat — birimli oran).' },
    { id: 'fc16', themeId: 't6', term: 'Tümler & Bütünler', def: 'Tümler açıların toplamı 90°, bütünler açıların toplamı 180°’dir.' },
    { id: 'fc17', themeId: 't6', term: 'Üçgenin Alanı', def: 'A = (Taban × Yükseklik) ÷ 2. İkiye bölmeyi unutma!' },
    { id: 'fc18', themeId: 't6', term: 'Paralelkenarın Alanı', def: 'A = Taban × Yükseklik. 1 dönüm (dekar) = 1000 m².' },
    { id: 'fc19', themeId: 't7', term: 'Çemberin Çevresi', def: 'Ç = 2 × π × r veya Ç = π × R (Çap = 2 × Yarıçap).' },
    { id: 'fc20', themeId: 't7', term: 'Prizma Hacmi', def: 'Dikdörtgenler prizmasının hacmi = En × Boy × Yükseklik (V = a × b × c).' },
    { id: 'fc21', themeId: 't7', term: '1 dm³ = 1 Litre', def: 'Hacim ve sıvı ölçme arasındaki altın köprü: 1 dm³ = 1 L, 1 cm³ = 1 mL, 1 L = 1000 mL.' }
  ];

  // Ödül Mağazası (Altın 🪙 ile açılan ödüller)
  const REWARD_SHOP = [
    { id: 'buy-heart', icon: '❤️', title: 'Ekstra Can (Kalp)', desc: 'Can sayını +1 artırır (En fazla 5).', cost: 25, repeatable: true },
    { id: 'buy-freeze', icon: '❄️', title: 'Seri Dondurma', desc: '1 gün girmesen bile serini korur.', cost: 40, repeatable: true },
    { id: 'title-explorer', icon: '🧭', title: 'Unvan: Sayı Kâşifi', desc: 'Profilinde "Sayı Kâşifi" unvanı görünür.', cost: 50, repeatable: false },
    { id: 'title-pi', icon: '🥧', title: 'Unvan: Pi & Pasta Ustası', desc: 'Profilinde "Pi & Pasta Ustası" unvanı görünür.', cost: 80, repeatable: false },
    { id: 'title-legend', icon: '👑', title: 'Unvan: Matematik Efsanesi', desc: 'Profilinde altın taçlı unvan açılır.', cost: 140, repeatable: false }
  ];

  // İnteraktif Görsel Soru Render Motoru
  function renderInteractiveWidget(container, weekNum, alreadySolved, onSolve) {
    const task = INTERACTIVE_TASKS[weekNum];
    if (!container || !task) return;

    function markSuccess(msg) {
      const fb = container.querySelector('.ia-feedback');
      if (fb) {
        fb.className = 'ia-feedback is-ok';
        fb.textContent = '🎉 ' + msg;
      }
      if (window.AsiesAudio) window.AsiesAudio.playPageFlip();
      if (onSolve) onSolve(weekNum);
    }

    function markRetry(msg) {
      const fb = container.querySelector('.ia-feedback');
      if (fb) {
        fb.className = 'ia-feedback is-bad';
        fb.textContent = '💡 ' + msg;
      }
    }

    const solvedTag = alreadySolved ? '<span class="math-unit-badge">✓ Tamamlandı (+25 XP)</span>' : '<span class="math-unit-badge">🎮 İnteraktif Görev • +25 XP • +15 🪙</span>';

    // 1. PASTA KESME / DİLİM SEÇME (pie)
    if (task.type === 'pie') {
      const selected = new Set();
      const slices = task.slices;
      const cx = 110, cy = 110, r = 92;

      function buildPieSvg() {
        let paths = '';
        for (let i = 0; i < slices; i++) {
          const a1 = (i * 2 * Math.PI) / slices - Math.PI / 2;
          const a2 = ((i + 1) * 2 * Math.PI) / slices - Math.PI / 2;
          const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
          const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
          const large = (a2 - a1) > Math.PI ? 1 : 0;
          const isSel = selected.has(i);
          const fill = isSel ? '#DF8B5A' : 'rgba(244, 238, 219, 0.9)';
          paths += '<path class="pie-slice' + (isSel ? ' is-selected' : '') + '" data-slice="' + i + '" d="M' + cx + ',' + cy + ' L' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' A' + r + ',' + r + ' 0 ' + large + ',1 ' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' Z" fill="' + fill + '" stroke="#566A3A" stroke-width="2.2"/>';
        }
        return '<svg width="220" height="220" viewBox="0 0 220 220" class="ia-pie-svg">' + paths + '</svg>';
      }

      container.innerHTML =
        '<div class="ia-card">' +
          '<div class="lesson-header"><strong>🍰 ' + task.title + '</strong>' + solvedTag + '</div>' +
          '<p class="ia-prompt">' + task.prompt + '</p>' +
          '<div class="ia-stage">' +
            '<div id="ia-pie-wrap">' + buildPieSvg() + '</div>' +
            '<div class="ia-pie-info">' +
              '<div id="ia-pie-counter" class="ia-big-stat">Seçilen: 0 / ' + slices + ' dilim</div>' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="ia-check-pie">Pastayı Kes &amp; Kontrol Et</button>' +
            '</div>' +
          '</div>' +
          '<div class="ia-feedback"></div>' +
        '</div>';

      function bindPie() {
        container.querySelectorAll('[data-slice]').forEach(function (el) {
          el.addEventListener('click', function () {
            const idx = parseInt(el.getAttribute('data-slice'), 10);
            if (selected.has(idx)) selected.delete(idx);
            else selected.add(idx);
            document.getElementById('ia-pie-wrap').innerHTML = buildPieSvg();
            document.getElementById('ia-pie-counter').textContent = 'Seçilen: ' + selected.size + ' / ' + slices + ' dilim (' + task.flavor + ')';
            bindPie();
          });
        });
      }
      bindPie();

      document.getElementById('ia-check-pie').addEventListener('click', function () {
        if (selected.size === task.targetCount) {
          markSuccess('Harika! Tam olarak ' + task.targetCount + '/' + slices + ' dilimi doğru kestin!');
        } else {
          markRetry('Şu an ' + selected.size + ' dilim seçili. Tekrar hesaplayıp dilimleri ayarla!');
        }
      });
      return;
    }

    // 2. SAYI / KART SEÇME TAHTASI (grid)
    if (task.type === 'grid') {
      const chosen = new Set();
      container.innerHTML =
        '<div class="ia-card">' +
          '<div class="lesson-header"><strong>🫧 ' + task.title + '</strong>' + solvedTag + '</div>' +
          '<p class="ia-prompt">' + task.prompt + '</p>' +
          '<div class="ia-grid-board">' +
            task.items.map(function (item, idx) {
              return '<button type="button" class="ia-tile" data-tile="' + idx + '">' + item + '</button>';
            }).join('') +
          '</div>' +
          '<div style="margin-top:12px;"><button type="button" class="bookmark-pill bookmark-pill--accent" id="ia-check-grid">Seçimimi Kontrol Et</button></div>' +
          '<div class="ia-feedback"></div>' +
        '</div>';

      container.querySelectorAll('[data-tile]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const val = task.items[parseInt(btn.getAttribute('data-tile'), 10)];
          if (chosen.has(val)) { chosen.delete(val); btn.classList.remove('is-selected'); }
          else { chosen.add(val); btn.classList.add('is-selected'); }
        });
      });

      document.getElementById('ia-check-grid').addEventListener('click', function () {
        const ok = chosen.size === task.answers.length && task.answers.every(function (a) { return chosen.has(a); });
        if (ok) markSuccess('Mükemmel! Tüm doğru taşları eksiksiz seçtin!');
        else markRetry('Bazı doğru taşlar eksik veya fazladan yanlış taş seçili. İpucu: Toplam ' + task.answers.length + ' doğru taş var!');
      });
      return;
    }

    // 3. OLASILIK SPEKTRUMU & KAVANOZ (prob)
    if (task.type === 'prob') {
      let dots = '';
      for (let i = 0; i < task.blue; i++) dots += '<span class="jar-bead jar-bead--blue" title="Mavi"></span>';
      for (let i = 0; i < task.red; i++) dots += '<span class="jar-bead jar-bead--red" title="Kırmızı"></span>';

      container.innerHTML =
        '<div class="ia-card">' +
          '<div class="lesson-header"><strong>🎲 ' + task.title + '</strong>' + solvedTag + '</div>' +
          '<p class="ia-prompt">' + task.prompt + '</p>' +
          '<div class="ia-jar">' + dots + '</div>' +
          '<div style="margin:10px 0;">' +
            '<input type="range" id="ia-prob-slider" min="0" max="100" value="30" style="width:100%;">' +
            '<div style="display:flex;justify-content:space-between;font-size:0.8rem;"><span>0 (İmkânsız)</span><strong id="ia-prob-val">%30</strong><span>1 (Kesin)</span></div>' +
          '</div>' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="ia-check-prob">Tahminimi Onayla</button>' +
          '<div class="ia-feedback"></div>' +
        '</div>';

      const sl = document.getElementById('ia-prob-slider');
      const vl = document.getElementById('ia-prob-val');
      sl.addEventListener('input', function () { vl.textContent = '%' + sl.value + ' (' + (sl.value / 100).toFixed(2).replace('.', ',') + ')'; });
      document.getElementById('ia-check-prob').addEventListener('click', function () {
        if (Math.abs(Number(sl.value) - task.targetPct) <= task.tolerance) {
          markSuccess('Süper tahmin! Mavi olasılığı tam %' + task.targetPct + '!');
        } else {
          markRetry('Kavanozdaki mavi boncuk sayısını toplam boncuk sayısına (' + (task.blue + task.red) + ') oranla!');
        }
      });
      return;
    }

    // 4. SAYI DOĞRUSU / CETVEL SÜRGÜSÜ (slider)
    if (task.type === 'slider') {
      container.innerHTML =
        '<div class="ia-card">' +
          '<div class="lesson-header"><strong>📏 ' + task.title + '</strong>' + solvedTag + '</div>' +
          '<p class="ia-prompt">' + task.prompt + '</p>' +
          '<div class="ia-big-stat" id="ia-slider-val">' + String(task.start).replace('.', ',') + task.unit + '</div>' +
          '<input type="range" id="ia-slider-inp" min="' + task.min + '" max="' + task.max + '" step="' + task.step + '" value="' + task.start + '" style="width:100%;margin:8px 0;">' +
          '<div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:10px;"><span>' + task.min + task.unit + '</span><span>' + task.max + task.unit + '</span></div>' +
          '<button type="button" class="bookmark-pill bookmark-pill--accent" id="ia-check-slider">Değeri Kilitle</button>' +
          '<div class="ia-feedback"></div>' +
        '</div>';

      const sl = document.getElementById('ia-slider-inp');
      const vl = document.getElementById('ia-slider-val');
      sl.addEventListener('input', function () { vl.textContent = String(sl.value).replace('.', ',') + task.unit; });
      document.getElementById('ia-check-slider').addEventListener('click', function () {
        if (Math.abs(parseFloat(sl.value) - task.target) < 0.001) {
          markSuccess('Tam isabet! Doğru değer: ' + String(task.target).replace('.', ',') + task.unit);
        } else {
          markRetry(parseFloat(sl.value) < task.target ? 'Biraz daha sağa (büyük değere) kaydır!' : 'Biraz daha sola (küçük değere) kaydır!');
        }
      });
      return;
    }

    // 5. CEBİR TERAZİSİ (balance)
    if (task.type === 'balance') {
      container.innerHTML =
        '<div class="ia-card">' +
          '<div class="lesson-header"><strong>⚖️ ' + task.title + '</strong>' + solvedTag + '</div>' +
          '<p class="ia-prompt">' + task.prompt + '</p>' +
          '<div id="ia-balance-svg" style="display:grid;place-items:center;margin:8px 0;"></div>' +
          '<div class="math-input-row">' +
            '<strong>x = <span id="ia-bal-x">2</span></strong>' +
            '<input type="range" id="ia-bal-slider" min="' + task.min + '" max="' + task.max + '" value="2" style="flex:1;">' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="ia-check-bal">Dengeyi Kontrol Et</button>' +
          '</div>' +
          '<div class="ia-feedback"></div>' +
        '</div>';

      const sl = document.getElementById('ia-bal-slider');
      const xEl = document.getElementById('ia-bal-x');
      const svgWrap = document.getElementById('ia-balance-svg');

      function drawBalance() {
        const x = Number(sl.value);
        xEl.textContent = x;
        const lhs = task.coef * x + task.constant;
        const diff = Math.max(-15, Math.min(15, (task.rhs - lhs) * 2.2));
        const balanced = lhs === task.rhs;
        svgWrap.innerHTML =
          '<svg width="280" height="110" viewBox="0 0 280 110">' +
            '<polygon points="125,100 155,100 140,68" fill="#6F854C"/>' +
            '<g transform="rotate(' + diff + ' 140 66)">' +
              '<line x1="40" y1="66" x2="240" y2="66" stroke="' + (balanced ? '#566A3A' : '#B4533E') + '" stroke-width="5" stroke-linecap="round"/>' +
              '<rect x="35" y="34" width="76" height="28" rx="6" fill="rgba(143,166,104,0.35)" stroke="#566A3A"/>' +
              '<text x="73" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">' + lhs + '</text>' +
              '<rect x="169" y="34" width="76" height="28" rx="6" fill="rgba(223,201,123,0.45)" stroke="#B9922F"/>' +
              '<text x="207" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">' + task.rhs + '</text>' +
            '</g>' +
          '</svg>';
      }
      sl.addEventListener('input', drawBalance);
      drawBalance();

      document.getElementById('ia-check-bal').addEventListener('click', function () {
        const x = Number(sl.value);
        if (task.coef * x + task.constant === task.rhs) markSuccess('Terazi tam dengede! x = ' + x);
        else markRetry('Sol kefe şu an ' + (task.coef * x + task.constant) + ', sağ kefe ' + task.rhs + '. x’i yeniden ayarla!');
      });
      return;
    }

    // 6. AÇI & ALAN KURUCUSU (geo)
    if (task.type === 'geo') {
      if (task.mode === 'angle') {
        container.innerHTML =
          '<div class="ia-card">' +
            '<div class="lesson-header"><strong>📐 ' + task.title + '</strong>' + solvedTag + '</div>' +
            '<p class="ia-prompt">' + task.prompt + '</p>' +
            '<div id="ia-geo-svg" style="display:grid;place-items:center;"></div>' +
            '<div class="math-input-row">' +
              '<strong>Açı: <span id="ia-ang-val">' + task.start + '</span>°</strong>' +
              '<input type="range" id="ia-ang-sl" min="10" max="170" step="5" value="' + task.start + '" style="flex:1;">' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="ia-check-ang">Açıyı Kilitle</button>' +
            '</div>' +
            '<div class="ia-feedback"></div>' +
          '</div>';

        const sl = document.getElementById('ia-ang-sl');
        const vl = document.getElementById('ia-ang-val');
        const wrap = document.getElementById('ia-geo-svg');
        function drawAngle() {
          const deg = Number(sl.value);
          vl.textContent = deg;
          const rad = (deg * Math.PI) / 180;
          const x2 = 130 + 85 * Math.cos(-rad);
          const y2 = 100 + 85 * Math.sin(-rad);
          wrap.innerHTML =
            '<svg width="260" height="120" viewBox="0 0 260 120">' +
              '<line x1="130" y1="100" x2="220" y2="100" stroke="#566A3A" stroke-width="3"/>' +
              '<line x1="130" y1="100" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#DF8B5A" stroke-width="3"/>' +
              '<circle cx="130" cy="100" r="4" fill="#3A3428"/>' +
              '<text x="148" y="88" font-size="13" font-weight="700" fill="currentColor">' + deg + '°</text>' +
            '</svg>';
        }
        sl.addEventListener('input', drawAngle);
        drawAngle();
        document.getElementById('ia-check-ang').addEventListener('click', function () {
          if (Number(sl.value) === task.target) markSuccess('Doğru açı: ' + task.target + '°!');
          else markRetry('Şu an ' + sl.value + '°. Tekrar dene!');
        });
      } else {
        container.innerHTML =
          '<div class="ia-card">' +
            '<div class="lesson-header"><strong>📐 ' + task.title + '</strong>' + solvedTag + '</div>' +
            '<p class="ia-prompt">' + task.prompt + '</p>' +
            '<div class="math-input-row">' +
              '<strong>Taban: <span id="ia-area-b-v">6</span> cm</strong>' +
              '<input type="range" id="ia-area-b" min="2" max="12" value="6">' +
              '<strong>Yükseklik: <span id="ia-area-h-v">4</span> cm</strong>' +
              '<input type="range" id="ia-area-h" min="2" max="10" value="4">' +
            '</div>' +
            '<div class="ia-big-stat" id="ia-area-live" style="margin:8px 0;"></div>' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="ia-check-area">Alanı Kontrol Et</button>' +
            '<div class="ia-feedback"></div>' +
          '</div>';

        const sb = document.getElementById('ia-area-b');
        const sh = document.getElementById('ia-area-h');
        const live = document.getElementById('ia-area-live');
        function calcArea() {
          const b = Number(sb.value), h = Number(sh.value);
          document.getElementById('ia-area-b-v').textContent = b;
          document.getElementById('ia-area-h-v').textContent = h;
          const area = task.shape === 'triangle' ? (b * h) / 2 : (b * h);
          live.textContent = (task.shape === 'triangle' ? 'Üçgen Alanı = (' + b + '×' + h + ')÷2 = ' : 'Paralelkenar Alanı = ' + b + '×' + h + ' = ') + area + ' cm²';
          return area;
        }
        sb.addEventListener('input', calcArea);
        sh.addEventListener('input', calcArea);
        calcArea();
        document.getElementById('ia-check-area').addEventListener('click', function () {
          if (calcArea() === task.targetArea) markSuccess('Tebrikler! Tam ' + task.targetArea + ' cm² alan oluşturdun!');
          else markRetry('Hedef alan ' + task.targetArea + ' cm². Taban veya yüksekliği değiştir!');
        });
      }
      return;
    }

    // 7. BLOK / KÜP İNŞASI (blocks)
    if (task.type === 'blocks') {
      const cols = task.cols.slice();
      function renderCols() {
        const sum = cols.reduce(function (a, b) { return a + b; }, 0);
        const avg = (sum / cols.length).toFixed(1).replace('.', ',');
        container.innerHTML =
          '<div class="ia-card">' +
            '<div class="lesson-header"><strong>🧊 ' + task.title + '</strong>' + solvedTag + '</div>' +
            '<p class="ia-prompt">' + task.prompt + '</p>' +
            '<div class="ia-blocks-row">' +
              cols.map(function (c, i) {
                let cubes = '';
                for (let k = 0; k < c; k++) cubes += '<div class="ia-cube"></div>';
                return (
                  '<div class="ia-col">' +
                    '<div class="ia-stack">' + cubes + '</div>' +
                    '<div class="ia-col-btns">' +
                      '<button type="button" class="bookmark-pill" data-col-dec="' + i + '">−</button>' +
                      '<strong>' + c + '</strong>' +
                      '<button type="button" class="bookmark-pill" data-col-inc="' + i + '">+</button>' +
                    '</div>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
            '<div class="ia-big-stat" style="margin:10px 0;">Toplam: ' + sum + ' | Ortalama: ' + avg + ' (' + task.targetLabel + ')</div>' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" id="ia-check-blocks">Yapıyı Kontrol Et</button>' +
            '<div class="ia-feedback"></div>' +
          '</div>';

        container.querySelectorAll('[data-col-inc]').forEach(function (b) {
          b.addEventListener('click', function () {
            const i = parseInt(b.getAttribute('data-col-inc'), 10);
            if (cols[i] < 9) { cols[i]++; renderCols(); }
          });
        });
        container.querySelectorAll('[data-col-dec]').forEach(function (b) {
          b.addEventListener('click', function () {
            const i = parseInt(b.getAttribute('data-col-dec'), 10);
            if (cols[i] > 1) { cols[i]--; renderCols(); }
          });
        });
        document.getElementById('ia-check-blocks').addEventListener('click', function () {
          const s = cols.reduce(function (a, b) { return a + b; }, 0);
          if (s === task.targetSum) markSuccess('Harika! Hedefe tam ulaştın!');
          else markRetry('Şu an toplam ' + s + '. Hedef toplam ' + task.targetSum + ' olmalı!');
        });
      }
      renderCols();
    }
  }

  global.ASIES_MATH_EXTRAS = {
    interactiveTasks: INTERACTIVE_TASKS,
    flashcards: FLASHCARDS,
    rewardShop: REWARD_SHOP,
    renderInteractiveWidget: renderInteractiveWidget
  };
})(window);
