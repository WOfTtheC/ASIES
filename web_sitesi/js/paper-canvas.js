/**
 * ASIES — Gerçekçi Eskimiş Kitap Kağıdı & 3B Kırışıklık Canvas Motoru
 * Çok katmanlı 2B değer gürültüsü (fBm) + kırışıklık yükseklik haritası (ridged noise)
 * ve yönlü ışıklandırma (bump-map normal shading) ile gerçek dokulu eski roman sayfası üretir.
 */
(function () {
  'use strict';

  // Deterministik rastgele sayı üreteci
  function createRng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  // 2B yumuşak değer gürültüsü için permütasyon tablosu
  function createNoise2D(seed) {
    const rand = createRng(seed);
    const perm = new Uint8Array(512);
    const vals = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      perm[i] = i;
      vals[i] = rand();
    }
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = perm[i];
      perm[i] = perm[j];
      perm[j] = tmp;
    }
    for (let i = 0; i < 256; i++) {
      perm[i + 256] = perm[i];
    }

    function hash(ix, iy) {
      return vals[perm[(perm[ix & 255] + (iy & 255)) & 255]];
    }

    function fade(t) {
      return t * t * t * (t * (t * 6 - 15) + 10);
    }

    return function noise(x, y) {
      const ix = Math.floor(x);
      const iy = Math.floor(y);
      const fx = x - ix;
      const fy = y - iy;
      const u = fade(fx);
      const v = fade(fy);

      const n00 = hash(ix, iy);
      const n10 = hash(ix + 1, iy);
      const n01 = hash(ix, iy + 1);
      const n11 = hash(ix + 1, iy + 1);

      const nx0 = n00 + (n10 - n00) * u;
      const nx1 = n01 + (n11 - n01) * u;
      return nx0 + (nx1 - nx0) * v;
    };
  }

  function fbm(noise, x, y, octaves) {
    let value = 0;
    let amp = 0.5;
    let freq = 1;
    let norm = 0;
    for (let i = 0; i < octaves; i++) {
      value += noise(x * freq, y * freq) * amp;
      norm += amp;
      freq *= 2.03;
      amp *= 0.5;
    }
    return value / norm;
  }

  // Kırışıklık sırtları üreten ridged multifractal gürültü
  function ridgedNoise(noise, x, y, octaves) {
    let value = 0;
    let amp = 0.55;
    let freq = 1;
    let norm = 0;
    for (let i = 0; i < octaves; i++) {
      const n = noise(x * freq, y * freq);
      let ridge = 1.0 - Math.abs(n * 2.0 - 1.0);
      ridge = ridge * ridge; // Kırışıklık sırtlarını keskinleştir
      value += ridge * amp;
      norm += amp;
      freq *= 2.12;
      amp *= 0.48;
    }
    return value / norm;
  }

  // Offscreen yüksek kaliteli prosedürel kağıt & kırışıklık dokusu üretir
  function buildPaperTexture(texW, texH) {
    const off = document.createElement('canvas');
    off.width = texW;
    off.height = texH;
    const ctx = off.getContext('2d');
    const img = ctx.createImageData(texW, texH);
    const data = img.data;

    const noiseWarmth = createNoise2D(104729);
    const noiseCrumple = createNoise2D(224737);
    const noiseWarp = createNoise2D(350377);
    const rand = createRng(602026);

    // 1. Yükseklik haritası (kırışıklıklar + yumuşak kağıt dalgalanmaları)
    const heightMap = new Float32Array(texW * texH);
    const scaleX = 1 / texW;
    const scaleY = 1 / texH;
    const aspect = texW / texH;

    // Organik kıvrımlı birkaç büyük sayfa katlanma izi
    const folds = [
      { ax: 0.14, ay: 0.0, bx: 0.36, by: 1.0, width: 0.032, depth: 0.32 },
      { ax: 0.78, ay: 0.0, bx: 0.94, by: 0.55, width: 0.028, depth: 0.36 },
      { ax: 0.0, ay: 0.72, bx: 0.42, by: 0.96, width: 0.03, depth: 0.3 },
      { ax: 0.62, ay: 0.68, bx: 1.0, by: 0.88, width: 0.026, depth: 0.28 }
    ];

    for (let y = 0; y < texH; y++) {
      const ny = y * scaleY;
      for (let x = 0; x < texW; x++) {
        const nx = x * scaleX;
        const px = nx * aspect;

        // Domain warping: kırışıklıkların doğal ve organik kıvrılması için
        const wx = (noiseWarp(px * 3.2, ny * 3.2) - 0.5) * 0.26;
        const wy = (noiseWarp(px * 3.2 + 19.4, ny * 3.2 + 7.1) - 0.5) * 0.26;

        // Büyük ve orta ölçekli kağıt kırışıklıkları
        const largeCrumple = ridgedNoise(noiseCrumple, (px + wx) * 3.4, (ny + wy) * 3.4, 3);
        const fineCrumple = ridgedNoise(noiseCrumple, (px - wy) * 8.5 + 11.3, (ny + wx) * 8.5 + 5.7, 2);

        // Yumuşak genel kağıt dalgalanması
        const wave = fbm(noiseWarmth, px * 2.2 + 4.1, ny * 2.2 + 2.7, 2);

        let h = largeCrumple * 0.62 + fineCrumple * 0.24 + wave * 0.14;

        // Büyük doğal katlanma izlerini yükseklik haritasına işle
        for (let f = 0; f < folds.length; f++) {
          const fl = folds[f];
          const vx = fl.bx - fl.ax;
          const vy = fl.by - fl.ay;
          const lenSq = vx * vx + vy * vy;
          let t = ((nx - fl.ax) * vx + (ny - fl.ay) * vy) / lenSq;
          if (t < 0) t = 0;
          else if (t > 1) t = 1;
          const cx = fl.ax + t * vx;
          const cy = fl.ay + t * vy;
          // Katlanma çizgisine hafif organik sapma
          const wobble = (wx * 0.09);
          const dist = Math.hypot(nx - cx + wobble, ny - cy);
          if (dist < fl.width) {
            const k = 1 - dist / fl.width;
            h -= k * k * fl.depth;
          }
        }

        heightMap[y * texW + x] = h;
      }
    }

    // 2. Bump-map 3B yüzey ışıklandırması + eski kağıt tonlaması + keten lifleri
    const lightX = -0.72;
    const lightY = -0.69;

    for (let y = 0; y < texH; y++) {
      const ny = y * scaleY;
      const yUp = y > 0 ? y - 1 : y;
      const yDn = y < texH - 1 ? y + 1 : y;

      // Eski el yapımı kağıtlardaki çok hafif yatay dokuma (laid-paper) çizgisi
      const laidLine = Math.sin(y * 1.45) * 1.6;

      for (let x = 0; x < texW; x++) {
        const nx = x * scaleX;
        const px = nx * aspect;
        const xLt = x > 0 ? x - 1 : x;
        const xRt = x < texW - 1 ? x + 1 : x;

        const idx = y * texW + x;

        // Yüzey eğimi (normal türevi) -> gerçek 3B kırışıklık gölgesi ve parlaması
        const dhx = heightMap[y * texW + xRt] - heightMap[y * texW + xLt];
        const dhy = heightMap[yDn * texW + x] - heightMap[yUp * texW + x];
        const shade = (dhx * lightX + dhy * lightY) * 155;

        // Kırışıklık çukurlarında hafif ortam kararması (ambient occlusion)
        const ao = (heightMap[idx] - 0.52) * 18;

        // Eski kağıt sararma bulutları (çay lekesi / yaşlanma)
        const stain = fbm(noiseWarmth, px * 2.6, ny * 2.6, 3);
        const greenTint = fbm(noiseWarp, px * 1.8 + 31.2, ny * 1.8 + 14.8, 2);

        // Kenarlara doğru eski roman sayfası sararması (vinyet)
        const dxEdge = Math.abs(nx - 0.5) * 2;
        const dyEdge = Math.abs(ny - 0.5) * 2;
        const edgeFactor = Math.pow(Math.max(dxEdge, dyEdge), 2.35);

        // İnce kağıt dokusu taneciği
        const grain = (rand() - 0.5) * 8.5;

        // Temel eski roman sayfası rengi (#F4EEDB -> R:244, G:238, B:219)
        let r = 244 + (stain - 0.5) * 18 - edgeFactor * 19 + shade + ao + grain + laidLine;
        let g = 238 + (stain - 0.5) * 16 + (greenTint - 0.5) * 7 - edgeFactor * 24 + shade * 0.96 + ao * 0.96 + grain + laidLine;
        let b = 217 + (stain - 0.5) * 24 - edgeFactor * 36 + shade * 0.88 + ao * 0.88 + grain * 0.9 + laidLine * 0.85;

        const p = idx * 4;
        data[p] = r < 0 ? 0 : r > 255 ? 255 : r;
        data[p + 1] = g < 0 ? 0 : g > 255 ? 255 : g;
        data[p + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
        data[p + 3] = 255;
      }
    }

    ctx.putImageData(img, 0, 0);
    return off;
  }

  let cachedTexture = null;
  let cachedRatio = 0;

  function drawAgedPaper(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    const ratio = w / Math.max(h, 1);

    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Doku oran değişimi büyük değilse önbellekten kullan (hızlı yeniden boyutlandırma)
    if (!cachedTexture || Math.abs(ratio - cachedRatio) > 0.25) {
      const texW = Math.min(720, Math.max(420, Math.floor(w * 0.52)));
      const texH = Math.max(300, Math.floor(texW / ratio));
      cachedTexture = buildPaperTexture(texW, texH);
      cachedRatio = ratio;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(cachedTexture, 0, 0, w, h);

    const rand = createRng(991122);

    // 3. Huzurlu açık yeşilimsi-sarı doğa ışığı katmanı
    const aura = ctx.createRadialGradient(w * 0.2, h * 0.16, 20, w * 0.2, h * 0.16, Math.max(w, h) * 0.72);
    aura.addColorStop(0, 'rgba(199, 211, 155, 0.16)');
    aura.addColorStop(0.55, 'rgba(223, 201, 123, 0.07)');
    aura.addColorStop(1, 'rgba(244, 238, 219, 0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);

    // 4. Yüksek çözünürlüklü ince pamuk/keten lifleri
    const fiberCount = Math.min(650, Math.floor((w * h) / 2800));
    ctx.lineWidth = 0.65;
    for (let i = 0; i < fiberCount; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const len = 3 + rand() * 11;
      const ang = rand() * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      ctx.strokeStyle =
        rand() > 0.45
          ? 'rgba(134, 114, 78, ' + (0.045 + rand() * 0.05).toFixed(3) + ')'
          : 'rgba(255, 252, 240, ' + (0.09 + rand() * 0.08).toFixed(3) + ')';
      ctx.stroke();
    }

    // 5. Eski kitap sayfalarındaki doğal yaşlanma benekleri (foxing)
    const speckCount = Math.min(160, Math.floor((w * h) / 12000));
    for (let i = 0; i < speckCount; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const r = 0.7 + rand() * 2.8;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(150, 122, 74, ' + (0.03 + rand() * 0.065).toFixed(3) + ')';
      ctx.fill();
    }

    // 6. Geniş ekranlarda ortadan geçen açık kitap cilt gölgesi
    if (w >= 960) {
      const spine = ctx.createLinearGradient(w * 0.5 - 48, 0, w * 0.5 + 48, 0);
      spine.addColorStop(0, 'rgba(116, 97, 64, 0)');
      spine.addColorStop(0.45, 'rgba(116, 97, 64, 0.06)');
      spine.addColorStop(0.5, 'rgba(92, 76, 48, 0.14)');
      spine.addColorStop(0.55, 'rgba(116, 97, 64, 0.06)');
      spine.addColorStop(1, 'rgba(116, 97, 64, 0)');
      ctx.fillStyle = spine;
      ctx.fillRect(w * 0.5 - 48, 0, 96, h);
    }
  }

  function initPaperCanvas() {
    let canvas = document.getElementById('asies-paper-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'asies-paper-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.prepend(canvas);
    }

    drawAgedPaper(canvas);

    let resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        drawAgedPaper(canvas);
      }, 180);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPaperCanvas);
  } else {
    initPaperCanvas();
  }
})();
