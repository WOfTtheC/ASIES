/**
 * ASIES — 6. Sınıf Matematik:
 *  - 4 Canlı Matematik Atölyesi
 *  - 6 Görsel Mini Oyun (Pasta Şefi, 60 Sn Hız, Cebir Terazi, Formül Eşleştirme, Balon Patlatma, Açı Hedefi)
 *  - 12 Sınav Öncesi Hızlı Tekrar Hap Kartı
 *  - Sorulara Özel İnteraktif Görsel Eklentiler + Mini Karalama Tahtası + Konfeti Motoru
 */
(function (global) {
  'use strict';

  const QUICK_CARDS = [
    { theme: '1. Tema', title: 'Bölünebilme Kısayolları', body: '2: Son rakam çift | 3 & 9: Rakamlar toplamı 3/9’un katı | 4: Son iki rakam 4’ün katı | 5: Son rakam 0/5 | 6: Hem 2 hem 3 | 10: Son rakam 0.' },
    { theme: '1. Tema', title: 'Asal & Aralarında Asal', body: 'En küçük ve tek çift asal 2’dir (1 asal DEĞİL!). İki sayının 1’den başka ortak böleni yoksa aralarında asaldır (ör. 8 ve 15).' },
    { theme: '2. Tema', title: 'Olasılık Spektrumu (0–1)', body: '0 = İmkânsız Olay, 1 = Kesin Olay. Deneysel Olasılık = Göreli Sıklık = (İstenen Gerçekleşme Sayısı) ÷ (Toplam Deney Sayısı).' },
    { theme: '3. Tema', title: 'Devirli Ondalık Gösterim', body: 'Payı paydaya böldüğünde sürekli tekrar eden rakamın üzerine çizgi konur: 1/3 = 0,3̄, 5/6 = 0,83̄.' },
    { theme: '3. Tema', title: 'Kesirlerle Dört İşlem', body: 'Toplama/Çıkarma: Önce payda eşitle! Çarpma: Pay×Pay / Payda×Payda. Bölme: 1. kesir aynen × 2. kesrin tersi.' },
    { theme: '3. Tema', title: 'Uzunluk Merdiveni', body: 'km → hm → dam → m → dm → cm → mm. Aşağı inerken her basamakta ×10, yukarı çıkarken ÷10!' },
    { theme: '4. Tema', title: 'Kök-Yaprak Gösterimi', body: 'Verileri küçükten büyüğe sırala. Birler basamağı YAPRAK, diğer basamaklar KÖK olur. Tek basamaklıların kökü 0’dır.' },
    { theme: '4. Tema', title: 'Ortalama, Ortanca, Tepe Değer', body: 'Dengeli dağılım → Ortalama | Uç değer varsa → Ortanca (Medyan) | En çok tekrar eden → Tepe Değer (Mod).' },
    { theme: '5. Tema', title: 'Tam Sayılar & Mutlak Değer', body: 'Sayı doğrusunda sağdaki büyüktür (−2 > −10). Mutlak değer |a| sıfıra uzaklıktır, asla negatif olmaz: |−9| = 9.' },
    { theme: '5. Tema', title: 'Cebir & Oran', body: '4x − 7 ifadesinde sabit terim −7’dir (işaretiyle alınır). Aynı birimler birimsiz, farklı birimler (km/saat) birimli orandır.' },
    { theme: '6. Tema', title: 'Açılar & Alan Ölçme', body: 'Tümler toplamı 90°, Bütünler toplamı 180°. Üçgen Alanı = (a×h)÷2 | Paralelkenar Alanı = a×h | 1 dönüm = 1000 m².' },
    { theme: '7. Tema', title: 'Çember, Hacim & Sıvı Köprüsü', body: 'Ç = 2×π×r | Prizma Hacmi = a×b×c. Altın Köprü: 1 dm³ = 1 Litre, 1 cm³ = 1 mL, 1 L = 1000 mL.' }
  ];

  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const t = b; b = a % b; a = t; }
    return a || 1;
  }

  /* ========================================================================
     GÖRSEL KONFETİ KUTLAMA MOTORU
     ======================================================================== */
  function burstConfetti() {
    const colors = ['#8FA668', '#DFC97B', '#DF8B5A', '#5A8F7B', '#C96452', '#4F86B5'];
    const wrap = document.createElement('div');
    wrap.className = 'confetti-burst';
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('span');
      p.className = 'confetti-piece';
      p.style.left = (15 + Math.random() * 70) + '%';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = (Math.random() * 0.25) + 's';
      p.style.transform = 'rotate(' + Math.floor(Math.random() * 360) + 'deg)';
      wrap.appendChild(p);
    }
    document.body.appendChild(wrap);
    setTimeout(function () { wrap.remove(); }, 1600);
  }

  /* ========================================================================
     SORULARA ÖZEL İNTERAKTİF GÖRSEL EKLENTİ + KARALAMA TAHTASI
     ======================================================================== */
  function attachQuestionAddon(slot, themeId) {
    if (!slot) return;
    slot.innerHTML =
      '<div class="q-addon-bar">' +
        '<button type="button" class="math-chip" id="qa-visual-btn">🎨 Görsel Yardımcıyı Aç</button>' +
        '<button type="button" class="math-chip" id="qa-draw-btn">✏️ Karalama Tahtası</button>' +
      '</div>' +
      '<div id="qa-visual-box" class="q-addon-panel" hidden></div>' +
      '<div id="qa-draw-box" class="q-addon-panel" hidden>' +
        '<div class="lesson-header" style="margin-bottom:6px;">' +
          '<strong style="font-size:0.84rem;">✏️ Mini İşlem &amp; Karalama Tahtası (Çizerek hesapla!)</strong>' +
          '<button type="button" class="math-mini-btn" id="qa-clear-canvas">Temizle</button>' +
        '</div>' +
        '<canvas id="qa-canvas" width="520" height="140" class="scratch-canvas"></canvas>' +
      '</div>';

    const vBtn = slot.querySelector('#qa-visual-btn');
    const vBox = slot.querySelector('#qa-visual-box');
    const dBtn = slot.querySelector('#qa-draw-btn');
    const dBox = slot.querySelector('#qa-draw-box');

    vBtn.addEventListener('click', function () {
      vBox.hidden = !vBox.hidden;
      vBtn.classList.toggle('is-active', !vBox.hidden);
      if (!vBox.hidden && !vBox.dataset.ready) {
        vBox.dataset.ready = '1';
        buildVisualHelper(vBox, themeId);
      }
    });

    dBtn.addEventListener('click', function () {
      dBox.hidden = !dBox.hidden;
      dBtn.classList.toggle('is-active', !dBox.hidden);
      if (!dBox.hidden && !dBox.dataset.ready) {
        dBox.dataset.ready = '1';
        initScratchpad(slot.querySelector('#qa-canvas'), slot.querySelector('#qa-clear-canvas'));
      }
    });
  }

  function buildVisualHelper(box, themeId) {
    if (themeId === 't1') {
      box.innerHTML =
        '<strong style="font-size:0.85rem;">🔢 Hızlı Bölen &amp; Asal Kontrol Aracı</strong>' +
        '<div class="math-input-row" style="margin-top:6px;">' +
          '<input type="number" id="vh-n" class="math-num-input" value="24" min="2" max="9999" style="width:90px;">' +
          '<span id="vh-out" style="font-size:0.86rem;font-weight:700;"></span>' +
        '</div>';
      const inp = box.querySelector('#vh-n'), out = box.querySelector('#vh-out');
      const run = function () {
        const n = parseInt(inp.value, 10);
        if (!Number.isFinite(n) || n < 2) { out.textContent = '2+ sayı gir'; return; }
        const divs = [];
        for (let i = 1; i <= Math.min(n, 200); i++) if (n % i === 0) divs.push(i);
        out.textContent = (divs.length === 2 ? 'ASAL! ⭐ ' : '') + 'Bölenler: ' + divs.slice(0, 12).join(', ') + (divs.length > 12 ? '...' : '');
      };
      inp.addEventListener('input', run); run();
      return;
    }
    if (themeId === 't2') {
      box.innerHTML =
        '<strong style="font-size:0.85rem;">🎲 Canlı Olasılık Spektrumu (Sürükle &amp; Gör)</strong>' +
        '<input type="range" id="vh-p" min="0" max="100" value="50" style="width:100%;margin-top:6px;">' +
        '<div id="vh-p-out" style="font-size:0.85rem;font-weight:700;text-align:center;">%50 = 0,50 (Eş Olası)</div>';
      const sl = box.querySelector('#vh-p'), out = box.querySelector('#vh-p-out');
      sl.addEventListener('input', function () {
        const v = Number(sl.value);
        const tag = v === 0 ? 'İmkânsız' : (v === 100 ? 'Kesin' : (v === 50 ? 'Eş Olası' : (v < 50 ? 'Az Olası' : 'Daha Olası')));
        out.textContent = '%' + v + ' = ' + (v / 100).toFixed(2).replace('.', ',') + ' (' + tag + ')';
      });
      return;
    }
    if (themeId === 't3') {
      box.innerHTML =
        '<strong style="font-size:0.85rem;">🍰 Etkileşimli Kesir Çubuğu (Dilimlere tıkla!)</strong>' +
        '<div class="math-input-row" style="margin:6px 0;">Payda: <input type="number" id="vh-den" class="math-num-input" value="8" min="2" max="12" style="width:62px;"> <span id="vh-f-txt" style="font-weight:700;">0/8 = 0</span></div>' +
        '<div id="vh-bar" style="display:flex;gap:4px;"></div>';
      const denEl = box.querySelector('#vh-den'), bar = box.querySelector('#vh-bar'), txt = box.querySelector('#vh-f-txt');
      let sel = new Set();
      function drawBar() {
        const d = Math.max(2, Math.min(12, parseInt(denEl.value, 10) || 8));
        bar.innerHTML = '';
        for (let i = 0; i < d; i++) {
          const cell = document.createElement('button');
          cell.type = 'button';
          cell.className = 'vh-frac-cell' + (sel.has(i) ? ' is-on' : '');
          cell.addEventListener('click', function () { if (sel.has(i)) sel.delete(i); else sel.add(i); drawBar(); });
          bar.appendChild(cell);
        }
        const c = Array.from(sel).filter(function (x) { return x < d; }).length;
        txt.textContent = c + '/' + d + ' ≈ ' + (c / d).toFixed(2).replace('.', ',');
      }
      denEl.addEventListener('input', function () { sel.clear(); drawBar(); });
      drawBar();
      return;
    }
    if (themeId === 't5') {
      box.innerHTML =
        '<strong style="font-size:0.85rem;">📏 Canlı Tam Sayı Doğrusu (−10 ↔ +10)</strong>' +
        '<input type="range" id="vh-int" min="-10" max="10" value="0" style="width:100%;margin-top:6px;">' +
        '<div id="vh-int-out" style="font-size:0.86rem;font-weight:700;text-align:center;">Sayı: 0 | Mutlak Değer |0| = 0</div>';
      const sl = box.querySelector('#vh-int'), out = box.querySelector('#vh-int-out');
      sl.addEventListener('input', function () {
        const v = Number(sl.value);
        out.textContent = 'Sayı: ' + (v > 0 ? '+' + v : v) + ' | Mutlak Değer |' + v + '| = ' + Math.abs(v);
      });
      return;
    }
    // t4, t6, t7 için pratik açı/alan/ortalama yardımcısı
    box.innerHTML =
      '<strong style="font-size:0.85rem;">📐 Pratik Açı &amp; Formül Yardımcısı</strong>' +
      '<div class="math-input-row" style="margin-top:6px;">Açı (°): <input type="number" id="vh-ang" class="math-num-input" value="40" min="1" max="179" style="width:72px;"> <span id="vh-ang-out" style="font-size:0.85rem;font-weight:700;"></span></div>';
    const ai = box.querySelector('#vh-ang'), ao = box.querySelector('#vh-ang-out');
    const runA = function () {
      const a = parseFloat(ai.value);
      if (!Number.isFinite(a) || a <= 0 || a >= 180) { ao.textContent = '1°–179° arası gir'; return; }
      ao.textContent = 'Tümleri: ' + (a < 90 ? (90 - a) + '°' : 'Yok') + ' | Bütünleri: ' + (180 - a) + '°';
    };
    ai.addEventListener('input', runA); runA();
  }

  function initScratchpad(canvas, clearBtn) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let drawing = false;
    function pos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return { x: (clientX - rect.left) * (canvas.width / rect.width), y: (clientY - rect.top) * (canvas.height / rect.height) };
    }
    function start(e) { drawing = true; const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); }
    function move(e) {
      if (!drawing) return;
      e.preventDefault();
      const p = pos(e);
      ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      ctx.strokeStyle = document.body.classList.contains('theme-dark-forest') ? '#E9D97E' : '#3A3428';
      ctx.lineTo(p.x, p.y); ctx.stroke();
    }
    function end() { drawing = false; }
    canvas.addEventListener('mousedown', start); canvas.addEventListener('mousemove', move); window.addEventListener('mouseup', end);
    canvas.addEventListener('touchstart', start, { passive: false }); canvas.addEventListener('touchmove', move, { passive: false }); canvas.addEventListener('touchend', end);
    if (clearBtn) clearBtn.addEventListener('click', function () { ctx.clearRect(0, 0, canvas.width, canvas.height); });
  }

  /* ========================================================================
     4 CANLI MATEMATİK ATÖLYESİ
     ======================================================================== */
  function renderLab(container, labId) {
    if (!container) return;

    if (labId === 'div') {
      container.innerHTML =
        '<div class="math-lab-box">' +
          '<h3>1. Bölünebilme, Asal Çarpan &amp; Aralarında Asal Dedektörü</h3>' +
          '<p>İki doğal sayı gir; 2, 3, 4, 5, 6, 9, 10 kurallarını, asal çarpan ayrımını ve aralarında asal durumunu anında keşfet.</p>' +
          '<div class="math-input-row">' +
            '<label><strong>1. Sayı:</strong> <input type="number" id="lab-a" class="math-num-input" value="36" min="2" max="100000" style="width:90px;"></label>' +
            '<label><strong>2. Sayı:</strong> <input type="number" id="lab-b" class="math-num-input" value="25" min="1" max="100000" style="width:90px;"></label>' +
          '</div>' +
          '<div class="math-lab-result" id="lab-div-res"></div>' +
        '</div>';
      const aEl = document.getElementById('lab-a'), bEl = document.getElementById('lab-b'), res = document.getElementById('lab-div-res');
      const update = function () {
        const a = parseInt(aEl.value, 10), b = parseInt(bEl.value, 10);
        if (!Number.isFinite(a) || a < 2) { res.textContent = '2 veya daha büyük bir sayı gir.'; return; }
        const badges = [2, 3, 4, 5, 6, 9, 10].map(function (r) {
          const ok = a % r === 0;
          return '<span class="math-div-pill ' + (ok ? 'is-yes' : 'is-no') + '">' + r + ': ' + (ok ? 'Tam Bölünür ✓' : 'Hayır') + '</span>';
        }).join('');
        let tmp = a, d = 2, f = [];
        while (d * d <= tmp) { while (tmp % d === 0) { f.push(d); tmp /= d; } d++; }
        if (tmp > 1) f.push(tmp);
        const g = (Number.isFinite(b) && b > 0) ? gcd(a, b) : null;
        res.innerHTML =
          '<div><strong>' + a + ':</strong> ' + (f.length === 1 ? 'ASAL SAYIDIR! ⭐' : 'Asal Çarpanları → ' + f.join(' × ')) + '</div>' +
          (g ? '<div style="margin-top:6px;"><strong>' + a + ' ve ' + b + ':</strong> En Büyük Ortak Bölen = ' + g + (g === 1 ? ' → <strong>ARALARINDA ASAL! ✓</strong>' : '') + '</div>' : '') +
          '<div class="math-div-row">' + badges + '</div>';
      };
      aEl.addEventListener('input', update); bEl.addEventListener('input', update); update();
      return;
    }

    if (labId === 'prob') {
      let total = 0, heads = 0;
      container.innerHTML =
        '<div class="math-lab-box">' +
          '<h3>2. Deneysel Olasılık &amp; Göreli Sıklık Simülatörü</h3>' +
          '<p>Madenî para atış deneyini 1, 10 veya 50 kez tekrarla; deney sayısı arttıkça göreli sıklığın 0,50 noktasına yaklaşmasını izle!</p>' +
          '<div class="math-action-group">' +
            '<button type="button" class="bookmark-pill" data-p="1">+1 Atış</button>' +
            '<button type="button" class="bookmark-pill" data-p="10">+10 Atış</button>' +
            '<button type="button" class="bookmark-pill bookmark-pill--accent" data-p="50">+50 Atış</button>' +
            '<button type="button" class="bookmark-pill" id="lab-p-reset">Sıfırla</button>' +
          '</div>' +
          '<div class="prob-spectrum"><div class="prob-marker" id="lab-p-mark" style="left:50%;"></div></div>' +
          '<div style="display:flex;justify-content:space-between;font-size:0.78rem;"><span>0 (İmkânsız)</span><span>0,50 (Eş Olası)</span><span>1 (Kesin)</span></div>' +
          '<div class="math-lab-result" id="lab-p-res"></div>' +
        '</div>';
      const upd = function () {
        const r = total ? heads / total : 0.5;
        document.getElementById('lab-p-mark').style.left = Math.round(r * 100) + '%';
        document.getElementById('lab-p-res').innerHTML =
          '<strong>Toplam Deney:</strong> ' + total + ' &nbsp;|&nbsp; <strong>Tura:</strong> ' + heads +
          ' &nbsp;|&nbsp; <strong>Göreli Sıklık:</strong> ' + (total ? (heads + '/' + total + ' ≈ <strong>' + r.toFixed(3).replace('.', ',') + '</strong>') : 'Atış butonlarına tıkla!');
      };
      container.querySelectorAll('[data-p]').forEach(function (b) {
        b.addEventListener('click', function () {
          const n = parseInt(b.getAttribute('data-p'), 10);
          for (let i = 0; i < n; i++) { total++; if (Math.random() < 0.5) heads++; }
          upd();
        });
      });
      document.getElementById('lab-p-reset').addEventListener('click', function () { total = 0; heads = 0; upd(); });
      upd();
      return;
    }

    if (labId === 'frac') {
      container.innerHTML =
        '<div class="math-lab-box">' +
          '<h3>3. Devirli Ondalık &amp; Uzunluk Merdiveni Atölyesi</h3>' +
          '<p>Bir kesrin sonlu mu devirli mi olduğunu pay÷payda ile bul, ardından uzunluk birimlerini (km–mm) dönüştür.</p>' +
          '<div class="math-input-row">' +
            '<strong>Kesir:</strong> <input type="number" id="lab-fn" class="math-num-input" value="5" min="0" style="width:72px;"> <span>/</span> <input type="number" id="lab-fd" class="math-num-input" value="6" min="1" style="width:72px;">' +
          '</div>' +
          '<div class="math-lab-result" id="lab-f-res"></div>' +
          '<div class="math-input-row" style="margin-top:8px;">' +
            '<strong>Uzunluk:</strong> <input type="number" id="lab-lv" class="math-num-input" value="2.5" step="any" style="width:84px;">' +
            '<select id="lab-l1" class="math-select"><option value="km">km</option><option value="hm">hm</option><option value="dam">dam</option><option value="m" selected>m</option><option value="dm">dm</option><option value="cm">cm</option><option value="mm">mm</option></select>' +
            '<span>→</span>' +
            '<select id="lab-l2" class="math-select"><option value="km">km</option><option value="hm">hm</option><option value="dam">dam</option><option value="m">m</option><option value="dm">dm</option><option value="cm" selected>cm</option><option value="mm">mm</option></select>' +
          '</div>' +
          '<div class="math-lab-result" id="lab-l-res"></div>' +
        '</div>';
      const fn = document.getElementById('lab-fn'), fd = document.getElementById('lab-fd'), fres = document.getElementById('lab-f-res');
      const updF = function () {
        const n = parseInt(fn.value, 10) || 0, d = parseInt(fd.value, 10) || 1;
        if (d <= 0) { fres.textContent = 'Payda 0’dan büyük olmalıdır.'; return; }
        let rem = n % d, intP = Math.floor(n / d), seen = {}, dec = '', rep = -1;
        while (rem !== 0 && dec.length < 18) {
          if (seen[rem] !== undefined) { rep = seen[rem]; break; }
          seen[rem] = dec.length; rem *= 10; dec += Math.floor(rem / d); rem %= d;
        }
        let txt = String(intP), kind = 'Tam Sayı';
        if (dec.length) {
          if (rep >= 0) { txt = intP + ',' + dec.slice(0, rep) + '<span style="text-decoration:overline;">' + dec.slice(rep) + '</span>'; kind = 'Devirli Ondalık'; }
          else { txt = intP + ',' + dec; kind = 'Sonlu Ondalık'; }
        }
        fres.innerHTML = '<strong>' + n + '/' + d + ' = ' + txt + '</strong> (' + kind + ')';
      };
      fn.addEventListener('input', updF); fd.addEventListener('input', updF); updF();

      const lv = document.getElementById('lab-lv'), l1 = document.getElementById('lab-l1'), l2 = document.getElementById('lab-l2'), lres = document.getElementById('lab-l-res');
      const mMap = { km: 1000, hm: 100, dam: 10, m: 1, dm: 0.1, cm: 0.01, mm: 0.001 };
      const updL = function () {
        const v = parseFloat(lv.value) || 0;
        const ans = (v * mMap[l1.value]) / mMap[l2.value];
        lres.innerHTML = '<strong>' + v + ' ' + l1.value + ' = ' + Number(ans.toFixed(6)).toString().replace('.', ',') + ' ' + l2.value + '</strong>';
      };
      lv.addEventListener('input', updL); l1.addEventListener('change', updL); l2.addEventListener('change', updL); updL();
      return;
    }

    container.innerHTML =
      '<div class="math-lab-box">' +
        '<h3>4. Kök-Yaprak &amp; Merkezî Eğilim Analizörü</h3>' +
        '<p>Veri setini virgülle yaz; Kök-Yaprak tablosunu, Aritmetik Ortalamayı, Ortancayı ve Tepe Değeri anında incele.</p>' +
        '<input type="text" id="lab-st-in" class="math-num-input" value="12, 15, 18, 20, 20, 22, 26, 34, 35" style="width:100%;">' +
        '<div class="math-lab-result" id="lab-st-res"></div>' +
      '</div>';
    const inp = document.getElementById('lab-st-in'), out = document.getElementById('lab-st-res');
    const updS = function () {
      const nums = inp.value.split(/[\s,;]+/).map(Number).filter(function (x) { return Number.isFinite(x) && x >= 0; });
      if (nums.length < 2) { out.textContent = 'En az 2 doğal sayı gir.'; return; }
      nums.sort(function (a, b) { return a - b; });
      const mean = (nums.reduce(function (a, b) { return a + b; }, 0) / nums.length).toFixed(2).replace('.', ',');
      const mid = Math.floor(nums.length / 2);
      const med = nums.length % 2 === 1 ? nums[mid] : ((nums[mid - 1] + nums[mid]) / 2);
      const freq = {}; let mf = 0;
      nums.forEach(function (x) { freq[x] = (freq[x] || 0) + 1; if (freq[x] > mf) mf = freq[x]; });
      const mod = mf > 1 ? Object.keys(freq).filter(function (k) { return freq[k] === mf; }).join(', ') : 'Yok';
      const stems = {};
      nums.forEach(function (x) { const s = Math.floor(x / 10); if (!stems[s]) stems[s] = []; stems[s].push(Math.floor(x % 10)); });
      const rows = Object.keys(stems).sort(function (a, b) { return a - b; }).map(function (s) { return '<tr><td>' + s + '</td><td>' + stems[s].join('  ') + '</td></tr>'; }).join('');
      out.innerHTML =
        '<div><strong>Ortalama:</strong> ' + mean + ' &nbsp;|&nbsp; <strong>Ortanca:</strong> ' + String(med).replace('.', ',') + ' &nbsp;|&nbsp; <strong>Tepe Değer:</strong> ' + mod + '</div>' +
        '<table class="stem-leaf-table"><thead><tr><th>Kök</th><th>Yaprak</th></tr></thead><tbody>' + rows + '</tbody></table>';
    };
    inp.addEventListener('input', updS); updS();
  }

  /* ========================================================================
     6 GÖRSEL & DİKKAT TUTUCU MİNİ OYUN
     ======================================================================== */
  function renderGame(container, gameId, onScore) {
    if (!container) return;
    if (renderGame._timer) { clearInterval(renderGame._timer); renderGame._timer = null; }

    // 1. PASTA & ORAN ŞEFİ 🍰
    if (gameId === 'piechef') {
      const orders = [
        { slices: 8, target: 4, text: 'Müşteri pastanın 1/2’sini (yarısını) istiyor!' },
        { slices: 10, target: 4, text: 'Pastayı 2 : 3 oranında paylaş! Küçük pay (2/5) kaç dilim?' },
        { slices: 8, target: 6, text: 'Müşteri pastanın 3/4’ünü istiyor! Dilimleri kes!' },
        { slices: 12, target: 4, text: 'Pastanın 1/3’ünü paketle! (12 dilimde kaçı?)' },
        { slices: 10, target: 7, text: 'Pastanın 0,7’sini (7/10) seç ve servis et!' },
        { slices: 12, target: 3, text: 'Çeyrek pasta (1/4) siparişi geldi! Kaç dilim?' }
      ];
      let idx = 0, combo = 0, score = 0;
      function drawOrder() {
        const ord = orders[idx % orders.length], sel = new Set(), cx = 105, cy = 105, r = 88;
        function pieSvg() {
          let p = '';
          for (let i = 0; i < ord.slices; i++) {
            const a1 = (i * 2 * Math.PI) / ord.slices - Math.PI / 2, a2 = ((i + 1) * 2 * Math.PI) / ord.slices - Math.PI / 2;
            const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1), x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
            const fill = sel.has(i) ? '#DF8B5A' : 'rgba(244,238,219,0.92)';
            p += '<path class="pie-slice" data-gs="' + i + '" d="M' + cx + ',' + cy + ' L' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' A' + r + ',' + r + ' 0 0,1 ' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' Z" fill="' + fill + '" stroke="#566A3A" stroke-width="2.2"/>';
          }
          return '<svg width="210" height="210" viewBox="0 0 210 210">' + p + '</svg>';
        }
        container.innerHTML =
          '<div class="math-lab-box">' +
            '<div class="lesson-header"><h3>🍰 Pasta &amp; Oran Şefi</h3><span class="math-unit-badge">Skor: ' + score + ' • Seri: 🔥 ' + combo + '</span></div>' +
            '<div class="speech-bubble">👨‍🍳 Sipariş #' + (idx + 1) + ': ' + ord.text + '</div>' +
            '<div class="ia-stage"><div id="g-pie-svg">' + pieSvg() + '</div><div><div id="g-pie-cnt" class="ia-big-stat">Seçilen: 0 / ' + ord.slices + ' dilim</div><button type="button" class="bookmark-pill bookmark-pill--accent" id="g-pie-serve">Siparişi Servis Et 🍰</button><div id="g-pie-fb" class="ia-feedback"></div></div></div>' +
          '</div>';
        function bind() {
          container.querySelectorAll('[data-gs]').forEach(function (el) {
            el.addEventListener('click', function () {
              const i = parseInt(el.getAttribute('data-gs'), 10);
              if (sel.has(i)) sel.delete(i); else sel.add(i);
              document.getElementById('g-pie-svg').innerHTML = pieSvg();
              document.getElementById('g-pie-cnt').textContent = 'Seçilen: ' + sel.size + ' / ' + ord.slices + ' dilim';
              bind();
            });
          });
        }
        bind();
        document.getElementById('g-pie-serve').addEventListener('click', function () {
          if (sel.size === ord.target) {
            combo++; score += 10 * combo; idx++; burstConfetti();
            if (onScore) onScore(15, 10, 'Pasta Şefi Kombo ×' + combo + '!');
            drawOrder();
          } else {
            combo = 0;
            const fb = document.getElementById('g-pie-fb'); fb.className = 'ia-feedback is-bad'; fb.textContent = 'Şu an ' + sel.size + ' dilim var, tekrar hesapla!';
          }
        });
      }
      drawOrder();
      return;
    }

    // 2. ASAL & BÖLÜNEBİLME BALON PATLATMA 🎈 (YENİ GÖRSEL MİNİ OYUN!)
    if (gameId === 'balloons') {
      const rounds = [
        { title: 'Sadece ASAL SAYI balonlarını patlat!', check: function (n) { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }, nums: [2, 4, 5, 9, 11, 15, 17, 21, 23, 27] },
        { title: 'Sadece 3 İLE TAM BÖLÜNEN balonları patlat!', check: function (n) { return n % 3 === 0; }, nums: [12, 14, 18, 22, 27, 31, 36, 40, 45, 52] },
        { title: 'Sadece 4 İLE TAM BÖLÜNEN balonları patlat!', check: function (n) { return n % 4 === 0; }, nums: [16, 18, 24, 30, 32, 38, 44, 50, 64, 70] }
      ];
      const bColors = ['#DF8B5A', '#7A9A52', '#5B7FA6', '#C49A45', '#8A74A6'];
      let rIdx = 0, score = 0;

      function drawBalloons() {
        const rd = rounds[rIdx % rounds.length];
        const targets = rd.nums.filter(rd.check);
        const popped = new Set();
        let lives = 3;

        function paint() {
          container.innerHTML =
            '<div class="math-lab-box">' +
              '<div class="lesson-header"><h3>🎈 Asal &amp; Bölünebilme Balon Patlatma</h3><span class="math-unit-badge">Skor: ' + score + ' • ' + '❤️'.repeat(lives) + '</span></div>' +
              '<div class="speech-bubble">🎯 Tur #' + (rIdx + 1) + ': <strong>' + rd.title + '</strong> (Kalan hedef: ' + (targets.length - popped.size) + ')</div>' +
              '<div class="balloon-arena">' +
                rd.nums.map(function (n, i) {
                  const isPop = popped.has(n);
                  return '<button type="button" class="balloon-btn' + (isPop ? ' is-popped' : '') + '" data-bl="' + n + '" style="--b-color:' + bColors[i % bColors.length] + ';animation-delay:' + ((i % 4) * 0.25) + 's;"' + (isPop ? ' disabled' : '') + '>' + n + '</button>';
                }).join('') +
              '</div>' +
              '<div id="bl-fb" class="ia-feedback"></div>' +
            '</div>';

          container.querySelectorAll('[data-bl]').forEach(function (b) {
            b.addEventListener('click', function () {
              const val = parseInt(b.getAttribute('data-bl'), 10);
              if (rd.check(val)) {
                popped.add(val); score += 10;
                if (popped.size === targets.length) {
                  rIdx++; burstConfetti();
                  if (onScore) onScore(20, 15, 'Balon Turu Temizlendi! 🎈');
                  drawBalloons();
                  return;
                }
                paint();
              } else {
                lives--;
                if (lives <= 0) {
                  drawBalloons();
                } else {
                  paint();
                  const fb = document.getElementById('bl-fb');
                  if (fb) { fb.className = 'ia-feedback is-bad'; fb.textContent = '💥 ' + val + ' kurala uymuyor! 1 can gitti.'; }
                }
              }
            });
          });
        }
        paint();
      }
      drawBalloons();
      return;
    }

    // 3. AÇI HEDEF VURMA 🎯 (YENİ GÖRSEL MİNİ OYUN!)
    if (gameId === 'target') {
      const missions = [
        { q: '30° açının TÜMLERİNİ nişan al ve vur!', target: 60 },
        { q: '110° açının BÜTÜNLERİNİ nişan al ve vur!', target: 70 },
        { q: 'Tam bir DİK AÇI (90°) kur ve ateşle!', target: 90 },
        { q: '45° açının TÜMLERİNİ vur!', target: 45 },
        { q: '60° açının BÜTÜNLERİNİ vur!', target: 120 }
      ];
      let mIdx = 0, hits = 0;

      function drawTarget() {
        const m = missions[mIdx % missions.length];
        container.innerHTML =
          '<div class="math-lab-box">' +
            '<div class="lesson-header"><h3>🎯 Açı Okçusu (Hedefi 12’den Vur!)</h3><span class="math-unit-badge">İsabet: ' + hits + ' 🎯</span></div>' +
            '<div class="speech-bubble">🏹 Görev #' + (mIdx + 1) + ': <strong>' + m.q + '</strong></div>' +
            '<div id="gt-svg" style="display:grid;place-items:center;margin:8px 0;"></div>' +
            '<div class="math-input-row">' +
              '<strong>Nişan: <span id="gt-deg">35</span>°</strong>' +
              '<input type="range" id="gt-sl" min="10" max="170" step="5" value="35" style="flex:1;">' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="gt-fire">Oku Fırlat 🎯</button>' +
            '</div>' +
            '<div id="gt-fb" class="ia-feedback"></div>' +
          '</div>';

        const sl = document.getElementById('gt-sl'), degEl = document.getElementById('gt-deg'), wrap = document.getElementById('gt-svg');
        function paintArc() {
          const deg = Number(sl.value); degEl.textContent = deg;
          const rad = (deg * Math.PI) / 180;
          const x2 = 150 + 95 * Math.cos(-rad), y2 = 115 + 95 * Math.sin(-rad);
          wrap.innerHTML =
            '<svg width="300" height="130" viewBox="0 0 300 130">' +
              '<path d="M55,115 A95,95 0 0,1 245,115" fill="none" stroke="rgba(143,166,104,0.35)" stroke-width="8"/>' +
              '<line x1="150" y1="115" x2="245" y2="115" stroke="#566A3A" stroke-width="3"/>' +
              '<line x1="150" y1="115" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#DF8B5A" stroke-width="3.5" stroke-linecap="round"/>' +
              '<circle cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="6" fill="#C96452"/>' +
              '<circle cx="150" cy="115" r="5" fill="#3A3428"/>' +
              '<text x="150" y="96" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">' + deg + '°</text>' +
            '</svg>';
        }
        sl.addEventListener('input', paintArc); paintArc();
        document.getElementById('gt-fire').addEventListener('click', function () {
          if (Number(sl.value) === m.target) {
            hits++; mIdx++; burstConfetti();
            if (onScore) onScore(20, 12, 'Tam 12’den İsabet! 🎯');
            drawTarget();
          } else {
            const fb = document.getElementById('gt-fb'); fb.className = 'ia-feedback is-bad';
            fb.textContent = Number(sl.value) < m.target ? 'Biraz daha büyük bir açı dene!' : 'Biraz daha küçük bir açı dene!';
          }
        });
      }
      drawTarget();
      return;
    }

    // 4. 60 SANİYE HIZLI İŞLEM & BOM AVI ⚡
    if (gameId === 'speed') {
      let timeLeft = 60, score = 0, combo = 0, active = false;
      function makeQ() {
        const k = Math.floor(Math.random() * 4);
        if (k === 0) { const a = 6 + Math.floor(Math.random() * 9), b = 3 + Math.floor(Math.random() * 8); return { q: a + ' × ' + b + ' = ?', ans: a * b }; }
        if (k === 1) {
          const p = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29], np = [1, 9, 15, 21, 27, 33, 51], isP = Math.random() < 0.5;
          const n = isP ? p[Math.floor(Math.random() * p.length)] : np[Math.floor(Math.random() * np.length)];
          return { q: n + ' sayısı ASAL mıdır?', tf: true, ans: isP ? 'Evet' : 'Hayır' };
        }
        if (k === 2) { const a = (1 + Math.floor(Math.random() * 8)) * 10; return { q: a + '° açının TÜMLERİ kaç derecedir?', ans: 90 - a }; }
        const x = 2 + Math.floor(Math.random() * 7); return { q: 'x = ' + x + ' için 3x + 2 = ?', ans: 3 * x + 2 };
      }
      function renderSpeed(cur) {
        if (!active) {
          container.innerHTML =
            '<div class="math-lab-box" style="text-align:center;">' +
              '<h3>⚡ 60 Saniye Hızlı İşlem &amp; BOM Avı</h3>' +
              '<p>60 saniyede olabildiğince çok soruyu doğru bil, kombo çarpanıyla yüksek skor kır!</p>' +
              (score > 0 ? '<div class="ia-big-stat">Son Skorun: ' + score + ' Puan! 🏆</div>' : '') +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="g-sp-start">Yarışı Başlat ⚡</button>' +
            '</div>';
          document.getElementById('g-sp-start').addEventListener('click', function () {
            timeLeft = 60; score = 0; combo = 0; active = true;
            renderSpeed(makeQ());
            renderGame._timer = setInterval(function () {
              timeLeft--;
              const tEl = document.getElementById('g-sp-time');
              if (tEl) tEl.textContent = timeLeft + ' sn';
              if (timeLeft <= 0) {
                clearInterval(renderGame._timer); renderGame._timer = null; active = false;
                if (score > 0) { burstConfetti(); if (onScore) onScore(25, 15, 'Hızlı İşlem Skoru: ' + score); }
                renderSpeed(null);
              }
            }, 1000);
          });
          return;
        }
        const opts = cur.tf ? ['Evet', 'Hayır'] : [cur.ans, cur.ans + 2, Math.max(1, cur.ans - 3), cur.ans + 5].sort(function () { return Math.random() - 0.5; });
        container.innerHTML =
          '<div class="math-lab-box">' +
            '<div class="lesson-header"><span class="math-unit-badge">⏱ <strong id="g-sp-time">' + timeLeft + ' sn</strong></span><span class="math-unit-badge">Skor: ' + score + ' • Seri: 🔥 ' + combo + '</span></div>' +
            '<h3 style="font-size:1.35rem;margin:10px 0 14px;">' + cur.q + '</h3>' +
            '<div class="quiz-options-grid">' + opts.map(function (o) { return '<button type="button" class="quiz-opt-btn" data-sp="' + o + '">' + o + '</button>'; }).join('') + '</div>' +
          '</div>';
        container.querySelectorAll('[data-sp]').forEach(function (b) {
          b.addEventListener('click', function () {
            if (String(b.getAttribute('data-sp')) === String(cur.ans)) { combo++; score += 10 + combo * 2; } else { combo = 0; }
            renderSpeed(makeQ());
          });
        });
      }
      renderSpeed(null);
      return;
    }

    // 5. CEBİR TERAZİ USTASI ⚖️
    if (gameId === 'balance') {
      let round = 1, solved = 0;
      function nextBal() {
        const coef = 1 + Math.floor(Math.random() * 3), xTrue = 2 + Math.floor(Math.random() * 8), c = 1 + Math.floor(Math.random() * 9), rhs = coef * xTrue + c;
        container.innerHTML =
          '<div class="math-lab-box">' +
            '<div class="lesson-header"><h3>⚖️ Cebir Terazi Ustası</h3><span class="math-unit-badge">Tur #' + round + ' • Dengelenen: ' + solved + '</span></div>' +
            '<div class="speech-bubble">Sol kefede <strong>' + (coef === 1 ? '' : coef) + 'x + ' + c + '</strong>, sağ kefede <strong>' + rhs + '</strong> var. Teraziyi tam dengele!</div>' +
            '<div id="g-bal-svg" style="display:grid;place-items:center;margin:8px 0;"></div>' +
            '<div class="math-input-row"><strong>x = <span id="g-bal-x">1</span></strong><input type="range" id="g-bal-sl" min="1" max="12" value="1" style="flex:1;"><button type="button" class="bookmark-pill bookmark-pill--accent" id="g-bal-ok">Dengele ⚖️</button></div>' +
            '<div id="g-bal-fb" class="ia-feedback"></div>' +
          '</div>';
        const sl = document.getElementById('g-bal-sl'), xEl = document.getElementById('g-bal-x'), wrap = document.getElementById('g-bal-svg');
        const draw = function () {
          const x = Number(sl.value); xEl.textContent = x;
          const lhs = coef * x + c, deg = Math.max(-16, Math.min(16, (rhs - lhs) * 2));
          wrap.innerHTML =
            '<svg width="280" height="105" viewBox="0 0 280 105"><polygon points="125,98 155,98 140,66" fill="#6F854C"/><g transform="rotate(' + deg + ' 140 64)"><line x1="36" y1="64" x2="244" y2="64" stroke="' + (lhs === rhs ? '#566A3A' : '#B4533E') + '" stroke-width="5" stroke-linecap="round"/><rect x="30" y="32" width="76" height="28" rx="6" fill="rgba(143,166,104,0.35)" stroke="#566A3A"/><text x="68" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">' + lhs + '</text><rect x="174" y="32" width="76" height="28" rx="6" fill="rgba(223,201,123,0.45)" stroke="#B9922F"/><text x="212" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">' + rhs + '</text></g></svg>';
        };
        sl.addEventListener('input', draw); draw();
        document.getElementById('g-bal-ok').addEventListener('click', function () {
          if (Number(sl.value) === xTrue) { solved++; round++; burstConfetti(); if (onScore) onScore(15, 10, 'Terazi Dengelendi! x = ' + xTrue); nextBal(); }
          else { const fb = document.getElementById('g-bal-fb'); fb.className = 'ia-feedback is-bad'; fb.textContent = 'Kefeler henüz eşit değil! Sürgüyü tekrar ayarla.'; }
        });
      }
      nextBal();
      return;
    }

    // 6. FORMÜL & KAVRAM EŞLEŞTİRME 🧩
    const pairs = [
      { k: 'Üçgen Alanı', v: '(a × h) ÷ 2' },
      { k: 'Çember Çevresi', v: '2 × π × r' },
      { k: 'Tümler Açılar', v: 'Toplamı 90°' },
      { k: '1 dm³', v: '1 Litre' },
      { k: 'En Küçük Asal', v: '2' },
      { k: 'Ortanca (Medyan)', v: 'Tam Ortadaki Veri' }
    ];
    let leftSel = null, matched = new Set();
    const rightShuffled = pairs.map(function (p) { return p.v; }).sort(function () { return Math.random() - 0.5; });
    function drawMatch() {
      container.innerHTML =
        '<div class="math-lab-box">' +
          '<div class="lesson-header"><h3>🧩 Formül &amp; Kavram Eşleştirme</h3><span class="math-unit-badge">Eşleşen: ' + matched.size + ' / ' + pairs.length + '</span></div>' +
          '<p>Soldan bir kavram seç, sonra sağdan doğru karşılığına tıkla!</p>' +
          '<div class="two-col-grid">' +
            '<div style="display:flex;flex-direction:column;gap:8px;">' + pairs.map(function (p, i) { const done = matched.has(p.k); return '<button type="button" class="ia-tile' + (leftSel === i ? ' is-selected' : '') + '"' + (done ? ' disabled style="opacity:0.45;"' : '') + ' data-ml="' + i + '">' + p.k + (done ? ' ✓' : '') + '</button>'; }).join('') + '</div>' +
            '<div style="display:flex;flex-direction:column;gap:8px;">' + rightShuffled.map(function (v) { const done = pairs.some(function (p) { return p.v === v && matched.has(p.k); }); return '<button type="button" class="ia-tile"' + (done ? ' disabled style="opacity:0.45;"' : '') + ' data-mr="' + v + '">' + v + (done ? ' ✓' : '') + '</button>'; }).join('') + '</div>' +
          '</div>' +
        '</div>';
      container.querySelectorAll('[data-ml]').forEach(function (b) { b.addEventListener('click', function () { leftSel = parseInt(b.getAttribute('data-ml'), 10); drawMatch(); }); });
      container.querySelectorAll('[data-mr]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (leftSel === null) return;
          const p = pairs[leftSel];
          if (b.getAttribute('data-mr') === p.v) {
            matched.add(p.k); leftSel = null;
            if (matched.size === pairs.length) { burstConfetti(); if (onScore) onScore(25, 15, 'Tüm Formüller Eşleştirildi! 🧩'); }
          } else { leftSel = null; }
          drawMatch();
        });
      });
    }
    drawMatch();
  }

  global.ASIES_MATH_ACTIVITIES = {
    quickCards: QUICK_CARDS,
    renderLab: renderLab,
    renderGame: renderGame,
    attachQuestionAddon: attachQuestionAddon,
    burstConfetti: burstConfetti
  };
})(window);
