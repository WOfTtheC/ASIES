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
    ├── data-part1.js      # Theme 1 – Theme 4 veri bankası
    ├── data-part2.js      # Theme 5 – Theme 8 veri bankası
    ├── eng-weeks-data.js  # 36 haftalık ders ve çalışma planı + 8 tema mührü + 108 haftalık kontrol sorusu
    └── eng-app.js         # Uygulama motoru, arama, ilerleme barı, kilitli etkinlikler, süreli bomba testi, 36 haftalık plan ve AsiesDB senkronizasyonu
```

## 3. Ortak ASIES Entegrasyonu
- `../../web_sitesi/css/theme.css`, `../../web_sitesi/js/paper-canvas.js` ve `../../web_sitesi/js/asies-db.js` dosyalarına bağlıdır; `web_sitesi/` ve diğer ders klasörlerine dokunulmamıştır.
- Not Defteri hem `index.html` içindeki yan çekmecede hem de `engnotes.html` sayfasında `AsiesDB.notes` (`subjectKey = 'eng'`) API'sini kullanır; ana menüdeki **Notlarım** sayacıyla anlık senkronizedir.
- İlerleme verisi `localStorage` üzerinde `asies_v1_eng_progress` anahtarıyla (8 tema × 6 görev = 48 adım), 36 haftalık plan ilerlemesi `asies_v1_eng_weeks` anahtarıyla, tema tercihi `asies_v1_eng_theme` anahtarıyla saklanır.

## 4. Özellik Listesi
- **8 Tema:** School Life, Classroom Life, Personal Life, Family Life, Neighbourhood & City (+Downtown), World & Culture, Nature & Global Problems, Universe & Future.
- **Konu Anlatımı + "Konuyu Öğrendim mi?" (3 Çoktan Seçmeli Soru + Çözümler)**
- **Özet Bilgi (Konu Seçmeli) & Anahtar Kelimeler** (sesli telaffuz + tek tıkla not alma)
- **Tıklanabilir Kelimeli Ünite Paragrafı** + **İnteraktif Cümle-Seçmeli Paragraf Oluşturucu**
- **Sıralı Kilitli 4 Etkinlik:** 1) Boşluk Doldurma → 2) Kelime Sürükleme (Drag & Drop + Tıkla-Yerleştir) → 3) Seçenekli → 4) Açık Uçlu Yazma (her etkinlik sonunda doğru cevap & çözümler)
- **Konu Sonu 10 Soruluk Süreli Test:** 5:00 geri sayım + 3 can — 3. yanlışta veya süre bitiminde bomba patlama animasyonu + çözümler + baştan başlama
- **36 Haftalık Ders & Çalışma Planı:** 1. Dönem (Hafta 1–18) ve 2. Dönem (Hafta 19–36) yazılı hazırlık, ara tatil tekrarı, 8 Tema Mührü, haftalık görevler, hedef kelimeler ve 3 soruluk haftalık kontrol testleri
- **Aydınlık / Karanlık Mod**, **Global Arama Çubuğu (Konular, Kelimeler, 36 Haftalık Plan ve ASIES Siteleri)** ve **Animasyonlu Yan Kenar Figürleri & Dönen İngilizce Kelimeler**
