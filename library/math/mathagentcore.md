# ASIES — 6. Sınıf Matematik Ajan Çekirdek Beyni (`mathagentcore.md`)

> **Ders:** 6. Sınıf Matematik (II. Bölüm)  
> **Sorumlu Geliştirici:** İsmail Hakkı Çamlıbel (`@77hakkibaba77-maker`)  
> **Yetkili Klasör:** `library/math/`  
> **Çalışma Dalı (Branch):** `ders/math`  
> **Veri Anahtarı (`AsiesDB`):** `'math'`  
> **Müfredat Kaynağı:** MEB 2025 Türkiye Yüzyılı Maarif Modeli (TYMM) — 6. Sınıf Matematik 1. Kitap (ISBN `978-975-11-8773-4`, 224 s.) + 2. Dönem 36 Haftalık Takvim

---

## 1. Pedagojik ve Oyunlaştırma Standartları (BMG Final Yönergesi Uyumlu)

`library/math/` modülü, 6. sınıf öğrencisinin dikkat süresine uygun, sade, görsel destekli ve alışkanlık kazandıran şu bileşenleri içerir:

1. **36 Haftalık Görsel İlerleme Haritası (Learning Path):**
   - Hafta 1–18: 2025 MEB 1. Kitap'ın 4 Teması (birebir sayfa ve konu eşleşmeli).
   - Hafta 19–36: 2. Dönem temaları (Cebirsel Düşünme, Açılar, Alan Ölçme, Çember, Geometrik Cisimler & Hacim, Sıvı Ölçme ve Yıl Sonu Tekrarı).
   - Kilitli / Aktif / Tamamlandı düğüm durumları + istenirse öğretmen/demo incelemesi için "Serbest Gezinme" anahtarı.
2. **Mikro-Öğrenme (5–8 Dk) & Görsel Destek:**
   - Kısa konu kartları, MEB Bilgi Kutusu özetleri, adım adım çözümlü örnekler, canlı SVG görselleri ve tek tıkla `AsiesDB.notes` (`'math'`) defterine kaydetme.
3. **Çoklu Soru Tipleri & Kademeli İpucu (Scaffolding):**
   - Çoktan seçmeli (`mcq`), Doğru/Yanlış (`tf`), Boşluk Doldurma (`fill`) ve Eşleştirme (`match`) soruları.
   - Hemen cevabı vermek yerine düşündüren kademeli ipucu sistemi (`1. İpucu` → `2. İpucu`) ve yapıcı geri bildirimler.
4. **Akıllı Hata Kutusu & Aralıklı Tekrar (Spaced Repetition):**
   - Yanlış cevaplanan sorular otomatik olarak `Hatalarım & Tekrar` kutusuna düşer; Leitner kutu mantığıyla (Bugün → +1 Gün → +3 Gün → +7 Gün) tekrar ettirilir.
5. **Oyunlaştırma (Gamification):**
   - Günlük Seri (Streak) + Günlük 100 XP Hedefi + Seri Dondurma hakkı.
   - XP, Seviye (Level), 8 Başarı Rozeti, 5 Can (Kalp) ve tekrar çözerek kalp yenileme.
   - Haftalık Liderlik Tablosu (6. Sınıf Ligi) ve Tema Bazlı Güçlü/Güçsüz Konu Analiz Raporu.
6. **4 Canlı Matematik Laboratuvarı Aracı:**
   - Bölünebilme, Asal Çarpan & Aralarında Asal Makinesi (1. Tema)
   - Deneysel Olasılık & Göreli Sıklık Simülatörü (2. Tema)
   - Kesir, Devirli Ondalık & Uzunluk Merdiveni (3. Tema)
   - Kök-Yaprak & Merkezî Eğilim (Ortalama, Ortanca, Tepe Değer) Laboratuvarı (4. Tema)

---

## 2. Dosya Mimarisi (`library/math/`)

```text
library/math/
├── mathagentcore.md     # Mimari, 36 haftalık plan ve pedagojik standartlar
├── index.html           # 36 haftalık oyunlaştırılmış ana Matematik platformu
├── mathnotes.html       # 4 Tema + 2. Dönem filtreli Matematik Not Defteri
├── math.css             # ASIES theme.css (Aydınlık + Karanlık Orman) uyumlu stiller
├── math-weeks-data.js   # 36 haftalık MEB müfredatı, mikro-dersler ve çoklu tipli quizler
└── math.js              # Oyunlaştırma, yol haritası, quiz, aralıklı tekrar ve laboratuvar motoru
```

> **Not (Backend / Docker / PostgreSQL / Redis):** ASIES yetki matrisi gereği kök dizindeki Docker/PostgreSQL/Redis altyapısı Ekip Başkanı (**Egemen Gülaçar**) sorumluluğundadır. `library/math/math.js` içindeki tüm durum verileri (`asies_v1_math_state`) tek bir temiz depolama adaptörü üzerinden yönetilerek ileride PostgreSQL/Redis API uç noktalarına kolayca bağlanacak şekilde tasarlanmıştır.
