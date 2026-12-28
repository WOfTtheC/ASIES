# ASIES — 6. Sınıf Matematik Ajan Çekirdek Beyni (`mathagentcore.md`)

> **Ders:** 6. Sınıf Matematik (II. Bölüm)  
> **Sorumlu Geliştirici:** İsmail Hakkı Çamlıbel (`@77hakkibaba77-maker`)  
> **Yetkili Klasör:** `library/math/`  
> **Çalışma Dalı (Branch):** `ders/math`  
> **Veri Anahtarı (`AsiesDB`):** `'math'`  
> **Müfredat Kaynağı:** MEB 2025 Türkiye Yüzyılı Maarif Modeli (TYMM) — 6. Sınıf Matematik 1. Kitap (224 s., 4 Tema) + 2. Kitap (3 Tema) • Toplam 36 Haftalık Plan

---

## 1. 12–13 Yaş (6. Sınıf Ortaokul) Analitik Sol Menülü Arayüz ve Pedagojik Mimari

1. **Sol Sabit Panel (`.math-left-rail`) — ASIES Renk Paletiyle Tam Uyumlu:**
   - **Dikey Navigasyon Menüsü:** 5 bölüm (`36 Haftalık Yol Haritası`, `Matematik Atölyeleri`, `Etkileşimli Oyunlar`, `Testler & Aralıklı Tekrar`, `Kartlar, Ödül & Lig`) ekranın üstünü kalabalıklaştırmadan solda yer alır.
   - **Öğrenci Durum & Analitik Özeti:** `Öğrenci Girişi / Profil` (`AsiesDB.student` + `demo@demo.com` demo desteği), Düzey & XP, Günlük `100 XP` Hedefi, Seri & Seri Dondurma (`❄️`), isteğe bağlı **Can (Kalp) Modu**, 36 Haftalık `%` ilerleme ve 7 Tema Mührü.
   - **Sol Bağlamsal Bilgi Kutusu:** Seçili hafta/konu/sorunun MEB Bilgi Kutusu özeti, analitik ipucu, tek tıkla **Notlara Ekle** ve **Hata Kutusu** kısayolu solda sabit görünür.
2. **36 Haftalık Kıvrılan Yol Haritası (`Kilitli 🔒 / Aktif 📍 / Tamamlandı ✓`):**
   - Hafta 1–18: MEB `matematik6-1.pdf` (1. Kitap, 224 sayfa) birebir sayfa/konu eşleşmeli 4 Tema.
   - Hafta 19–36: MEB TYMM 6. Sınıf Matematik 2. Kitap temaları (Cebirsel Düşünme & Oran, Açılar & Alan Ölçme, Çember/Hacim/Sıvı Ölçme & Genel Tekrar).
   - Varsayılan sıralı kilit + istenirse tek tıkla **Serbest Keşif (Tümünü Aç)** anahtarı.
3. **3 Adımlı Mikro-Öğrenme + 108 Soruluk Çoklu Tipli Test Bankası:**
   - Her hafta **3 farklı soru tipi** (`mcq`, `tf`, `fill`, `match`), **2 kademeli ipucu (Scaffolding)**, **Görsel Yardımcı** + **Mini Karalama Tahtası** eklentileri ve yapıcı/teşvik edici geri bildirim içerir.
4. **Leitner Aralıklı Tekrar (Spaced Repetition) & Can Yenileme:**
   - Yanlış cevaplanan sorular otomatik olarak 4 kutulu aralıklı tekrar sistemine düşer (`Kutu 1: Bugün`, `Kutu 2: +1 Gün`, `Kutu 3: +3 Gün`, `Kutu 4: +1 Hafta`). Doğru çözülünce `+1 ❤️`, `+20 XP` ve `+10 🪙` kazanılır.

---

## 2. Dosya Yapısı (`library/math/`)

```text
library/math/
├── mathagentcore.md     # Mimari, müfredat ve pedagojik standartlar
├── index.html           # Sol menülü & sol bilgi kutulu 6. sınıf Matematik çalışma platformu
├── mathnotes.html       # 7 Temaya göre filtreli Matematik Not Defteri (AsiesDB 'math')
├── math.css             # ASIES theme.css renkleriyle uyumlu sol ray, yol haritası ve karanlık mod stilleri
├── math-weeks-data.js   # 36 haftalık MEB müfredatı ve 108 soruluk çoklu tipli soru bankası
├── math-interactive.js  # 36 haftalık konuya özel görsel görevler, 21 bilgi kartı ve ödül mağazası
├── math-activities.js   # 4 canlı atölye, 6 mini oyun, 12 hızlı özet, soru yardımcıları ve konfeti
└── math.js              # Sol bilgi kutusu, Leitner aralıklı tekrar, can/seri/XP ve giriş motoru
```
