/**
 * ASIES — 6. Sınıf Matematik Atölyeleri (4 Canlı Laboratuvar),
 * Oyun Masası (4 Eğlenceli Oyun) ve 12 Sınav Öncesi Hızlı Tekrar Hap Kartı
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

      const aEl = document.getElementById('lab-a');
      const bEl = document.getElementById('lab-b');
      const res = document.getElementById('lab-div-res');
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
      aEl.addEventListener('input', update);
      bEl.addEventListener('input', update);
      update();
      return;
    }

    if (labId === 'prob') {
      let total = 0, heads = 0;
      container.innerHTML =
        '<div class="math-lab-box">' +
          '<h3>2. Deneysel Olasılık &amp; Göreli Sıklık Simülatörü</h3>' +
          '<p>Madenî para atış deneyini 1, 10 veya 50 kez tekrarla; deney sayısı arttıkça göreli sıklığın 0,50 (Eş Olası) noktasına yaklaşmasını izle!</p>' +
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
          ' &nbsp;|&nbsp; <strong>Göreli Sıklık (Deneysel Olasılık):</strong> ' +
          (total ? (heads + '/' + total + ' ≈ <strong>' + r.toFixed(3).replace('.', ',') + '</strong>') : 'Atış butonlarına tıkla!');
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
            '<strong>Kesir:</strong>' +
            '<input type="number" id="lab-fn" class="math-num-input" value="5" min="0" style="width:72px;">' +
            '<span>/</span>' +
            '<input type="number" id="lab-fd" class="math-num-input" value="6" min="1" style="width:72px;">' +
          '</div>' +
          '<div class="math-lab-result" id="lab-f-res"></div>' +
          '<div class="math-input-row" style="margin-top:8px;">' +
            '<strong>Uzunluk:</strong>' +
            '<input type="number" id="lab-lv" class="math-num-input" value="2.5" step="any" style="width:84px;">' +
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

    // 4. Kök-Yaprak & Merkezî Eğilim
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
      const rows = Object.keys(stems).sort(function (a, b) { return a - b; }).map(function (s) {
        return '<tr><td>' + s + '</td><td>' + stems[s].join('  ') + '</td></tr>';
      }).join('');
      out.innerHTML =
        '<div><strong>Ortalama:</strong> ' + mean + ' &nbsp;|&nbsp; <strong>Ortanca:</strong> ' + String(med).replace('.', ',') + ' &nbsp;|&nbsp; <strong>Tepe Değer:</strong> ' + mod + '</div>' +
        '<table class="stem-leaf-table"><thead><tr><th>Kök</th><th>Yaprak</th></tr></thead><tbody>' + rows + '</tbody></table>';
    };
    inp.addEventListener('input', updS); updS();
  }

  /* ========================================================================
     4 EĞLENCELİ MATEMATİK OYUNU (KOMBO & DİKKAT TUTUCU!)
     ======================================================================== */
  function renderGame(container, gameId, onScore) {
    if (!container) return;
    if (renderGame._timer) { clearInterval(renderGame._timer); renderGame._timer = null; }

    // OYUN 1: PASTA & ORAN ŞEFİ 🍰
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
        const ord = orders[idx % orders.length];
        const sel = new Set();
        const cx = 105, cy = 105, r = 88;
        function pieSvg() {
          let p = '';
          for (let i = 0; i < ord.slices; i++) {
            const a1 = (i * 2 * Math.PI) / ord.slices - Math.PI / 2;
            const a2 = ((i + 1) * 2 * Math.PI) / ord.slices - Math.PI / 2;
            const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
            const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
            const fill = sel.has(i) ? '#DF8B5A' : 'rgba(244,238,219,0.92)';
            p += '<path class="pie-slice" data-gs="' + i + '" d="M' + cx + ',' + cy + ' L' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' A' + r + ',' + r + ' 0 0,1 ' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' Z" fill="' + fill + '" stroke="#566A3A" stroke-width="2.2"/>';
          }
          return '<svg width="210" height="210" viewBox="0 0 210 210">' + p + '</svg>';
        }
        container.innerHTML =
          '<div class="math-lab-box">' +
            '<div class="lesson-header"><h3>🍰 Pasta &amp; Oran Şefi</h3><span class="math-unit-badge">Skor: ' + score + ' • Seri: 🔥 ' + combo + '</span></div>' +
            '<p style="font-weight:700;font-size:1rem;">Sipariş #' + (idx + 1) + ': ' + ord.text + '</p>' +
            '<div class="ia-stage">' +
              '<div id="g-pie-svg">' + pieSvg() + '</div>' +
              '<div>' +
                '<div id="g-pie-cnt" class="ia-big-stat">Seçilen: 0 / ' + ord.slices + ' dilim</div>' +
                '<button type="button" class="bookmark-pill bookmark-pill--accent" id="g-pie-serve">Siparişi Servis Et 🍰</button>' +
                '<div id="g-pie-fb" class="ia-feedback"></div>' +
              '</div>' +
            '</div>' +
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
          const fb = document.getElementById('g-pie-fb');
          if (sel.size === ord.target) {
            combo++; score += 10 * combo; idx++;
            if (onScore) onScore(15, 10, 'Pasta Şefi Kombo ×' + combo + '!');
            drawOrder();
          } else {
            combo = 0;
            fb.className = 'ia-feedback is-bad';
            fb.textContent = 'Şu an ' + sel.size + ' dilim var, siparişi tekrar hesapla!';
          }
        });
      }
      drawOrder();
      return;
    }

    // OYUN 2: 60 SANİYE HIZLI İŞLEM & BOM AVI ⚡
    if (gameId === 'speed') {
      let timeLeft = 60, score = 0, combo = 0, active = false;
      function makeQ() {
        const kind = Math.floor(Math.random() * 4);
        if (kind === 0) {
          const a = 6 + Math.floor(Math.random() * 9), b = 3 + Math.floor(Math.random() * 8);
          return { q: a + ' × ' + b + ' = ?', ans: a * b };
        }
        if (kind === 1) {
          const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
          const nonPrimes = [1, 9, 15, 21, 27, 33, 51];
          const isP = Math.random() < 0.5;
          const n = isP ? primes[Math.floor(Math.random() * primes.length)] : nonPrimes[Math.floor(Math.random() * nonPrimes.length)];
          return { q: n + ' sayısı ASAL mıdır?', tf: true, ans: isP ? 'Evet' : 'Hayır' };
        }
        if (kind === 2) {
          const a = (1 + Math.floor(Math.random() * 8)) * 10;
          return { q: a + '° açının TÜMLERİ kaç derecedir?', ans: 90 - a };
        }
        const x = 2 + Math.floor(Math.random() * 7);
        return { q: 'x = ' + x + ' için 3x + 2 = ?', ans: 3 * x + 2 };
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
                if (score > 0 && onScore) onScore(25, 15, 'Hızlı İşlem Skoru: ' + score);
                renderSpeed(null);
              }
            }, 1000);
          });
          return;
        }

        let opts = cur.tf ? ['Evet', 'Hayır'] : [cur.ans, cur.ans + 2, Math.max(1, cur.ans - 3), cur.ans + 5].sort(function () { return Math.random() - 0.5; });
        container.innerHTML =
          '<div class="math-lab-box">' +
            '<div class="lesson-header">' +
              '<span class="math-unit-badge">⏱ <strong id="g-sp-time">' + timeLeft + ' sn</strong></span>' +
              '<span class="math-unit-badge">Skor: ' + score + ' • Seri: 🔥 ' + combo + '</span>' +
            '</div>' +
            '<h3 style="font-size:1.35rem;margin:10px 0 14px;">' + cur.q + '</h3>' +
            '<div class="quiz-options-grid">' +
              opts.map(function (o) { return '<button type="button" class="quiz-opt-btn" data-sp="' + o + '">' + o + '</button>'; }).join('') +
            '</div>' +
          '</div>';

        container.querySelectorAll('[data-sp]').forEach(function (b) {
          b.addEventListener('click', function () {
            if (String(b.getAttribute('data-sp')) === String(cur.ans)) {
              combo++; score += 10 + combo * 2;
            } else { combo = 0; }
            renderSpeed(makeQ());
          });
        });
      }
      renderSpeed(null);
      return;
    }

    // OYUN 3: CEBİR TERAZİ USTASI ⚖️
    if (gameId === 'balance') {
      let round = 1, solved = 0;
      function nextBal() {
        const coef = 1 + Math.floor(Math.random() * 3);
        const xTrue = 2 + Math.floor(Math.random() * 8);
        const c = 1 + Math.floor(Math.random() * 9);
        const rhs = coef * xTrue + c;

        container.innerHTML =
          '<div class="math-lab-box">' +
            '<div class="lesson-header"><h3>⚖️ Cebir Terazi Ustası</h3><span class="math-unit-badge">Tur #' + round + ' • Dengelenen: ' + solved + '</span></div>' +
            '<p style="font-weight:700;">Sol kefede <strong>' + (coef === 1 ? '' : coef) + 'x + ' + c + '</strong>, sağ kefede <strong>' + rhs + '</strong> var. x değerini sürükleyip teraziyi dengele!</p>' +
            '<div id="g-bal-svg" style="display:grid;place-items:center;margin:8px 0;"></div>' +
            '<div class="math-input-row">' +
              '<strong>x = <span id="g-bal-x">1</span></strong>' +
              '<input type="range" id="g-bal-sl" min="1" max="12" value="1" style="flex:1;">' +
              '<button type="button" class="bookmark-pill bookmark-pill--accent" id="g-bal-ok">Dengele ⚖️</button>' +
            '</div>' +
            '<div id="g-bal-fb" class="ia-feedback"></div>' +
          '</div>';

        const sl = document.getElementById('g-bal-sl'), xEl = document.getElementById('g-bal-x'), wrap = document.getElementById('g-bal-svg');
        const draw = function () {
          const x = Number(sl.value); xEl.textContent = x;
          const lhs = coef * x + c;
          const deg = Math.max(-16, Math.min(16, (rhs - lhs) * 2));
          wrap.innerHTML =
            '<svg width="280" height="105" viewBox="0 0 280 105">' +
              '<polygon points="125,98 155,98 140,66" fill="#6F854C"/>' +
              '<g transform="rotate(' + deg + ' 140 64)">' +
                '<line x1="36" y1="64" x2="244" y2="64" stroke="' + (lhs === rhs ? '#566A3A' : '#B4533E') + '" stroke-width="5" stroke-linecap="round"/>' +
                '<rect x="30" y="32" width="76" height="28" rx="6" fill="rgba(143,166,104,0.35)" stroke="#566A3A"/>' +
                '<text x="68" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">' + lhs + '</text>' +
                '<rect x="174" y="32" width="76" height="28" rx="6" fill="rgba(223,201,123,0.45)" stroke="#B9922F"/>' +
                '<text x="212" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">' + rhs + '</text>' +
              '</g>' +
            '</svg>';
        };
        sl.addEventListener('input', draw); draw();
        document.getElementById('g-bal-ok').addEventListener('click', function () {
          if (Number(sl.value) === xTrue) {
            solved++; round++;
            if (onScore) onScore(15, 10, 'Terazi Dengelendi! x = ' + xTrue);
            nextBal();
          } else {
            const fb = document.getElementById('g-bal-fb');
            fb.className = 'ia-feedback is-bad';
            fb.textContent = 'Kefeler henüz eşit değil! Sürgüyü tekrar ayarla.';
          }
        });
      }
      nextBal();
      return;
    }

    // OYUN 4: FORMÜL & KAVRAM EŞLEŞTİRME 🧩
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
            '<div style="display:flex;flex-direction:column;gap:8px;">' +
              pairs.map(function (p, i) {
                const done = matched.has(p.k);
                return '<button type="button" class="ia-tile' + (leftSel === i ? ' is-selected' : '') + '"' + (done ? ' disabled style="opacity:0.45;"' : '') + ' data-ml="' + i + '">' + p.k + (done ? ' ✓' : '') + '</button>';
              }).join('') +
            '</div>' +
            '<div style="display:flex;flex-direction:column;gap:8px;">' +
              rightShuffled.map(function (v) {
                const done = pairs.some(function (p) { return p.v === v && matched.has(p.k); });
                return '<button type="button" class="ia-tile"' + (done ? ' disabled style="opacity:0.45;"' : '') + ' data-mr="' + v + '">' + v + (done ? ' ✓' : '') + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>';

      container.querySelectorAll('[data-ml]').forEach(function (b) {
        b.addEventListener('click', function () { leftSel = parseInt(b.getAttribute('data-ml'), 10); drawMatch(); });
      });
      container.querySelectorAll('[data-mr]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (leftSel === null) return;
          const p = pairs[leftSel];
          if (b.getAttribute('data-mr') === p.v) {
            matched.add(p.k); leftSel = null;
            if (matched.size === pairs.length && onScore) onScore(25, 15, 'Tüm Formüller Eşleştirildi! 🧩');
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
    renderGame: renderGame
  };
})(window);
