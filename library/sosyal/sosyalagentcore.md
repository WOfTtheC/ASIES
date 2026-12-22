# ASIES — Sosyal Bilgiler Ajan Çekirdeği (`sosyalagentcore.md`)

> **Sorumlu Üye:** Berat Şen (`@BAYBOZ91`)  
> **Yetkili Klasör:** `library/sosyal/`  
> **Çalışma Dalı (Branch):** `ders/sosyal`  
> **Ders Kaynağı:** MEB 6. Sınıf Sosyal Bilgiler Ders Kitabı — 1. Kitap (2026, 187 sayfa, Türkiye Yüzyılı Maarif Modeli)

---

## 1. Kapsam ve Müfredat Haritası

Bu alt site, 6. Sınıf Sosyal Bilgiler 1. Kitap'taki **3 öğrenme alanını** ve toplam **10 alt konuyu** eksiksiz kapsar:

1. **1. Öğrenme Alanı — Birlikte Yaşamak**
   - Zaman İçinde Değişen Gruplar ve Roller
   - Kültürel Bağlarımızın ve Millî Değerlerimizin Toplumsal Birlikteliğe Etkisi
   - Toplumsal Sorunlar ve Çözüm Önerileri
2. **2. Öğrenme Alanı — Evimiz Dünya**
   - Ülkemizin, Kıtaların ve Okyanusların Konum Özellikleri (Göreceli ve Mutlak Konum)
   - Doğal ve Beşerî Çevre Özellikleri Arasındaki İlişki (İklim, Yer Şekilleri, Nüfus, Göç)
   - Ülkemizin Türk Dünyasıyla Kültürel İş Birlikleri
3. **3. Öğrenme Alanı — Ortak Mirasımız**
   - Türkistan'da Kurulan İlk Türk Devletlerinin Medeniyetimize Katkıları (Asya Hun, Göktürk, Uygur)
   - VII–XIII. Yüzyıllar Arasında İslam Medeniyetinin İnsanlığın Ortak Mirasına Katkıları
   - İslamiyet'in Kabulüyle Türklerin Sosyal ve Kültürel Hayatlarında Meydana Gelen Değişimler (Karahanlı, Gazneli, Büyük Selçuklu)
   - XI–XIII. Yüzyıllar Arasında Askerî Mücadelelerin Anadolu'nun Türkleşmesi ve İslamlaşmasına Katkıları (Pasinler, Malazgirt, İlk Beylikler, Türkiye Selçuklu, Haçlı Saldırıları, Miryokefalon, Kösedağ)

---

## 2. Dosya Mimarisi (`library/sosyal/`)

- `index.html` — Etkileşimli Sosyal Bilgiler çalışma kitabı (konu anlatımları, **Kırmızı Alan** kısa hap bilgi özeti, Türkiye konum/koordinat hesaplayıcı, kavram eşleştirme oyunları, tarih şeridi, konu testleri, Hata Analiz Tablolu **Yeşil Test**, kavram kartları ve sözlük)
- `sosyalnotes.html` — `AsiesDB.notes` (`'sosyal'`) ile tam uyumlu Sosyal Bilgiler özel not defteri
- `sosyal.css` — `../../web_sitesi/css/theme.css` üzerine kurulu Sosyal Bilgiler bileşen stilleri
- `sosyal-data.js` — 3 öğrenme alanının detaylı konu içerikleri, Kırmızı Alan hap bilgi özetleri, tarih şeridi, Yeşil Test soruları ve sözlük verileri
- `sosyal-quiz-data.js` — 10 konunun her biri için 20'şer soruluk konu bazlı test bankası (toplam 200 soru)
- `sosyal-weeks-data.js` — 36 haftalık (1. ve 2. dönem) Sosyal Bilgiler yıllık çalışma planı verisi
- `sosyal.js` — Etkileşim mantığı (36 haftalık plan, görünür ışık dalga boylarına göre alttan yukarı dolan piramit ilerleme barı, ünite/konu seçimi, Kırmızı Alan, Yeşil Test, açılır-kapanır Konu Testleri, tarih şeridi, etkinlikler, sözlük)
- `sosyalagentcore.md` — Bu dosya

---

## 3. Zorunlu Entegrasyon Kuralları

- Her HTML sayfası `../../web_sitesi/css/theme.css`, `../../web_sitesi/js/paper-canvas.js` ve `../../web_sitesi/js/asies-db.js` dosyalarını bağlar ve `<canvas id="asies-paper-canvas" aria-hidden="true"></canvas>` içerir.
- Renk paleti tamamen `theme.css` değişkenlerinden (`--paper-base`, `--paper-card`, `--nature-sage`, `--nature-olive`, `--nature-sun`, `--ink-primary`) gelir.
- Notlar `AsiesDB.notes` üzerinden `'sosyal'` anahtarıyla saklanır; böylece ana sayfadaki **Notlarım** penceresindeki sayaç anında güncellenir.
- `web_sitesi/` ve diğer ders klasörlerine (`tr/`, `math/`, `fen/`, `eng/`) kesinlikle dokunulmaz.
