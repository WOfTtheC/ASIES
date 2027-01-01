# ASIES — İngilizce Dersi Ajan Çekirdeği (`library/eng/`)

## 1. Kapsam ve Kaynak Müfredat
Bu klasör **ASIES (Altıncı Sınıflar İçin Etkileşimli Sistem)** projesinin **V. Bölüm — İngilizce** modülünü barındırır. Tüm içerik aşağıdaki 3 resmi/ders materyali temel alınarak oluşturulmuştur:
1. **2026–2027 6. Sınıf İngilizce Ders Kitabı (MEB — Türkiye Yüzyılı Maarif Modeli):** 8 Temalık ana müfredat omurgası, gramer kazanımları, diyaloglar ve sözlük (Glossary).
2. **MultiEnglish Year 6 Workbook (ÇKÇKL — 2025):** 8 tema için zenginleştirilmiş kelime havuzu, öğrenme stilleri ve dijital denge metinleri.
3. **6. Sınıf Unit 3: Downtown Çalışma Fasikülü (`6_ing_3.pdf`):** Karşılaştırma (Comparatives) ve şehir-köy yaşamı (Downtown vs. Village) test soruları (Theme 3 ve Theme 5'e entegreli).

## 2. Dosya Yapısı
```text
library/eng/
├── index.html          # Ana İngilizce etkileşimli çalışma sayfası
├── engnotes.html       # Ana menü "Notlarım -> İngilizce" ile bağlantılı tam sayfa not defteri
├── engagentcore.md     # Bu dokümantasyon dosyası
├── css/
│   └── eng.css         # Ortak ASIES temasını (theme.css) genişleten stiller, Karanlık Mod, Kenar Animasyonları, Bomba Animasyonu
└── js/
    ├── data-part1.js        # Theme 1 – Theme 4 temel veri bankası
    ├── data-part2.js        # Theme 5 – Theme 8 temel veri bankası
    ├── eng-weeks-data.js    # 36 haftalık ders ve çalışma planı + 8 tema mührü
    ├── eng-enrich-themes.js     # Konu sonu testlerini 20 soruya çıkarma + zenginleştirilmiş konu, özet ve etkinlikler
    ├── eng-enrich-activities.js # 4 etkinliği büyütme (10 boşluk doldurma, 8 sürükleme, 10 seçenekli, 7 açık uçlu = 280 madde)
    ├── eng-enrich-weeks.js      # 36 haftanın 5 soruluk hızlı kontrolleri (180 soru) + not defteri odaklı 6 haftalık görev
    ├── eng-extra-data.js        # 4 adet 20 soruluk (25 dk / 100 puan) Yazılı Provası + 160 ekstra kenar kelimesi + örnek sınıf verisi
    ├── eng-portals.js       # Kelime Kutusu, Ünite Kelime Listesi/Etkinliği kilidi, Yazılı Provası, Öğretmen (PDF) & Veli Panelleri
    └── eng-app.js           # Ana uygulama motoru, Yıllık/1.-2. Dönem barları, Haftaya Başla, Hata Kutusu, Seri/Ünvan ve AsiesDB senkronizasyonu
```

## 3. Ortak ASIES Entegrasyonu
- `../../web_sitesi/css/theme.css`, `../../web_sitesi/js/paper-canvas.js`, `../../web_sitesi/js/asies-db.js` ve `../../web_sitesi/js/book-audio.js` (Ses & Melodi) dosyalarına bağlıdır; `web_sitesi/` ve diğer ders klasörlerine dokunulmamıştır.
- Not Defteri hem `index.html` içindeki yan çekmecede hem de `engnotes.html` sayfasında `AsiesDB.notes` (`subjectKey = 'eng'`) API'sini kullanır; ana menüdeki **Notlarım** sayacıyla anlık senkronizedir.
- İlerleme verisi `localStorage` üzerinde `asies_v1_eng_progress` (8 tema × 6 görev = 48 adım), 36 haftalık plan `asies_v1_eng_weeks`, Hata Kutusu `asies_v1_eng_mistakes`, Günlük Seri `asies_v1_eng_streak` ve tema tercihi `asies_v1_eng_theme` anahtarlarıyla saklanır.

## 4. Özellik Listesi
- **8 Tema:** School Life, Classroom Life, Personal Life, Family Life, Neighbourhood & City (+Downtown), World & Culture, Nature & Global Problems, Universe & Future.
- **Konu Anlatımı + "Konuyu Öğrendim mi?" (Her Temada 10 Çoktan Seçmeli Soru + Çözümler = 80 Soru)**
- **Hata Kutusu (Üst Bar):** Konu öğrenme, seçenekli etkinlik, süreli test ve haftalık kontrollerde yanlış yapılan sorular otomatik kaydedilir; öğrenci istediği zaman tekrar çözebilir veya listeden kaldırabilir.
- **Günlük Seri & 8 Kademeli Ünvan Sistemi:** Günlük aktif çalışma serisi (`🔥`) ve 36 haftalık plan ilerlemesine göre yükselen 8 İngilizce ünvanı (`🌱 Kelime Kâşifi` → `👑 İngilizce Baş Bilgesi`).
- **Ana Site Ses & Melodi Entegrasyonu:** `book-audio.js` ile 5 çalışma melodisi, ses yüksekliği ayarı, müzik ve sayfa sesi kontrolleri.
- **Özet Bilgi (Konu Seçmeli) & Anahtar Kelimeler** (sesli telaffuz + tek tıkla not alma)
- **Tıklanabilir Kelimeli Ünite Paragrafı** + **İnteraktif Cümle-Seçmeli Paragraf Oluşturucu**
- **Sıralı Kilit Sistemi + 🔓 Serbest Gezinme Modu:** Üniteler (Theme 1→8), haftalar (1→36) ve 4 etkinlik (Boşluk Doldurma 10, Kelime Sürükleme 8, Seçenekli 10, Açık Uçlu 7 = 280 madde) sırayla kilitlidir; tek tıkla açılan **Serbest Gezinme Modu** tüm kilitleri açar ve çözümler yine kaydedilir.
- **⭐ Prestij Puanı & 👑 Örnek Öğrenci Sistemi:** İlk seferde doğru her soru **+10 Prestij**, doğru etkinlik maddesi **+5 Prestij**, Hata Kutusundan telafi edilip doğru çözülen soru **+4 Prestij** kazandırır; **Prestij Puanı + (Ünvan Seviyesi × 100)** formülüyle en yüksek skora ulaşan sınıf lideri **👑 Örnek Öğrenci** seçilir ve Öğrenci, Öğretmen, Veli panellerinde görünür.
- **🎯 Soru & Etkinlik Doğruluk Oranları:** Öğretmen (tablo + PDF rapor + öğrenci detayı) ve Veli panellerinde öğrencinin soru ve etkinlik doğru yanıtlama yüzdeleri ayrı ayrı takip edilir.
- **Konu Sonu 20 Soruluk Süreli Test:** 15:00 geri sayım + 4 can + **⏸️ Teste Ara Ver ve Çık** (kalan süre ve cevaplanan sorular kaydedilir; tekrar başlatınca kaldığı yerden devam eder) — 4. yanlışta veya süre bitiminde bomba patlama animasyonu + çözümler.
- **36 Haftalık Ders & Çalışma Planı + 4 Yazılı Provası:** Hafta 8, 17, 26, 35'te 20 soruluk / 25 dk / 100 puanlık yazılı provaları, her haftada 5 soruluk kontrol (180 soru), not defteri odaklı 6 işaretlenebilir çalışma görevi ve "🚀 Haftaya Başla" hızlı geçiş butonu.
- **Ünite Kelime Listesi (Ünite & Hafta Sıralı), Kelime Etkinlikleri & Kelime Kutusu:** Sonraki ünitenin haftalarını açan kümülatif kelime etkinlikleri + sağ ve solda 4'er kutucukta (8 eşzamanlı) aşağıdan yukarı akan **160 ekstra çeşitli kelime** + ünite kelimeleri (270+ benzersiz kelime) ve tek tıkla Kelime Kutusuna kaydetme.
- **Yıllık İlerleme + 1. Dönem & 2. Dönem İlerleme Barları** ve tüm etkinliklerle dolan **8 Kademeli Ünvan Sistemi + Günlük Seri**.
- **Tek Tıkla Öğrenci / Öğretmen / Veli Modları:** Öğretmen panelinde isim isim tüm sınıf tablosu, zaman damgalı aktivite günlüğü, not defteri/kelime kutusu/görev kontrolü ve **PDF rapor indirme**; Veli panelinde çocuk takip ekranı.
