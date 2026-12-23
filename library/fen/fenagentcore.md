# ASIES — 6. Sınıf Fen Bilimleri Ajan Çekirdek Beyni (`fenagentcore.md`)

> **Ders:** 6. Sınıf Fen Bilimleri (III. Bölüm)  
> **Sorumlu Geliştirici:** Mehmet Davut Demiray (`@mehmetdavutdemiray`)  
> **Yetkili Klasör:** `library/fen/`  
> **Çalışma Dalı (Branch):** `ders/fen`  
> **Veri Anahtarı (`AsiesDB`):** `'fen'`  
> **Müfredat Kaynağı:** MEB Türkiye Yüzyılı Maarif Modeli (TYMM) — 6. Sınıf Fen Bilimleri

---

## 1. Pedagojik Yaklaşım ve Tasarım İlkeleri

`library/fen/` modülü, 6. sınıf öğrencisinin Fen Bilimleri konularını ezberlemeden, **neden-sonuç ilişkisi** kurarak ve görsel şemalarla kavrayabilmesi için şu ilkelerle tasarlanmıştır:

1. **Neden-Sonuç Zinciri (Ezber Karşıtı Anlatım):**
   - Her konu, ham paragraflar yerine `Etken / Koşul` → `Fiziksel/Doğal Süreç` → `Sonuç` adımlarından oluşan neden-sonuç kartlarıyla sunulur.
2. **Soru-Cevap (Merak Kutusu):**
   - Öğrencinin aklına takılabilecek "Neden her ay tutulma olmaz?", "Kuvvetler zıt yönlüyse cisim durmak zorunda mı?" gibi kritik sorular etkileşimli açılır-kapanır kartlarla açıklanır.
3. **Görsel & SVG Şema Desteği:**
   - Gezegen sıralaması, Güneş ve Ay tutulması gölge konileri, bileşke kuvvet vektörleri ve yol-zaman/sürat-zaman grafikleri doğrudan satır içi SVG şemalarla gösterilir.
4. **Etkileşimli Testler & Mini Laboratuvar:**
   - Her tamamlanan ünite için neden-sonuç odaklı çoktan seçmeli testler, anında gerekçeli dönüt ve canlı simülasyonlar (Tutulma Hizası & Kuvvet-Sürat Laboratuvarı) bulunur.
5. **Ortak ASIES Altyapısı:**
   - Aydınlık (Eski Kitap) ve Karanlık Orman modları (`theme.css`, `theme-mode.js`, `paper-canvas.js`, `forest-canvas.js`), `book-audio.js` ve `AsiesDB` (`'fen'`) ile tam uyumludur.

---

## 2. TYMM 6. Sınıf Fen Bilimleri Ünite İskeleti (7 Ünite)

| Ünite | Başlık | Durum (İlk Sürüm) |
| :---: | :--- | :---: |
| **1. Ünite** | Güneş Sistemi ve Tutulmalar | ✅ Tam İçerik + SVG + Test |
| **2. Ünite** | Kuvvetin Etkisinde Hareket | ✅ Tam İçerik + SVG + Test |
| **3. Ünite** | Canlılarda Sistemler | 🗺️ İskelet (Planlandı) |
| **4. Ünite** | Işığın Yansıması ve Renkler | 🗺️ İskelet (Planlandı) |
| **5. Ünite** | Maddenin Ayırt Edici Özellikleri | 🗺️ İskelet (Planlandı) |
| **6. Ünite** | Elektriğin İletimi ve Direnç | 🗺️ İskelet (Planlandı) |
| **7. Ünite** | Sürdürülebilir Yaşam ve Etkileşim | 🗺️ İskelet (Planlandı) |

---

## 3. Dosya Mimarisi (`library/fen/`)

```text
library/fen/
├── fenagentcore.md     # Mimari, TYMM 36 haftalık plan ve pedagojik standartlar
├── index.html          # 36 haftalık Fen Bilimleri çalışma kitabı (dönem/tatil takibi, 3 sekme)
├── fennotes.html       # AsiesDB ('fen') ile tam uyumlu Fen Bilimleri Not Defteri
├── fen.css             # theme.css (Aydınlık + Karanlık Orman) uyumlu ders stilleri
├── fen-weeks-data.js   # 36 haftalık MEB TYMM planı (tarihler, kazanımlar, 1-8. hafta zengin içerik)
└── fen.js              # 36 hafta üzerinden ilerleme yüzdesi, sekme, test ve mini laboratuvar motoru
```
