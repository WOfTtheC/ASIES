# ASIES — Matematik Dersi Ajan Çekirdek Beyni (`mathagentcore.md`)

> **Ders:** 6. Sınıf Matematik (II. Bölüm)  
> **Sorumlu Geliştirici:** İsmail Hakkı Çamlıbel (`@77hakkibaba77-maker`)  
> **Yetkili Klasör:** `library/math/`  
> **Çalışma Dalı (Branch):** `ders/math`  
> **Veri Anahtarı (`AsiesDB`):** `'math'`

---

## 1. Amaç ve Kapsam

Bu klasör, ASIES (Altıncı Sınıflar İçin Etkileşimli Sistem) platformunun **6. Sınıf Matematik** etkileşimli çalışma kitabını ve öğrenci not defterini barındırır.

Tüm sayfalar:
- `web_sitesi/css/theme.css` ortak kitap & doğa temasını (Aydınlık Eski Roman Sayfası + Karanlık Orman modu) kullanır.
- `web_sitesi/js/paper-canvas.js`, `web_sitesi/js/forest-canvas.js` ve `web_sitesi/js/theme-mode.js` ile tam uyumludur.
- Öğrenci profili ve notları için `web_sitesi/js/asies-db.js` (`AsiesDB`) katmanını kullanır.

---

## 2. Klasör Yapısı (`library/math/`)

```text
library/math/
├── mathagentcore.md   # Matematik dersi mimarisi, müfredat haritası ve geliştirme rehberi (bu dosya)
├── index.html         # 6. Sınıf Matematik etkileşimli ana ders sayfası
├── mathnotes.html     # Matematik öğrenci not defteri (AsiesDB.notes 'math' entegreli)
├── math.css           # Ortak theme.css üzerine kurulu Matematik bileşen stilleri (aydınlık & karanlık uyumlu)
├── math-data.js       # 6 ünite konu anlatımları, formüller, çözümlü örnekler, test soruları ve kavram kartları
└── math.js            # Sekme yönetimi, ilerleme takibi, Matematik Laboratuvarı araçları, test ve kart motoru
```

---

## 3. MEB 6. Sınıf Matematik Müfredat Haritası

| Ünite | Başlık | Alt Konular |
| :---: | :--- | :--- |
| **1** | Doğal Sayılarla İşlemler | Üslü İfadeler & İşlem Önceliği, Bölünebilme Kuralları, Çarpanlar-Katlar & Asal Sayılar |
| **2** | Tam Sayılar ve Kesirlerle İşlemler | Tam Sayılar & Mutlak Değer, Kesirlerle Toplama-Çıkarma, Kesirlerle Çarpma-Bölme |
| **3** | Ondalık Gösterim ve Oran | Ondalık Gösterim Çözümleme & Yuvarlama, Ondalık Gösterimlerle İşlemler, Oran |
| **4** | Cebirsel İfadeler ve Veri Analizi | Cebirsel İfadeler & Değer Bulma, Aritmetik Ortalama & Açıklık |
| **5** | Açılar ve Alan Ölçme | Tümler-Bütünler-Ters Açılar, Üçgen ve Paralelkenarın Alanı |
| **6** | Çember, Hacim ve Sıvı Ölçme | Çemberin Çevresi ve Pi Sayısı, Dikdörtgenler Prizması Hacmi & Sıvı Ölçme |

---

## 4. Etkileşimli Modüller

1. **Konu Anlatımları & İlerleme Takibi:** Ünite ve alt konu seçimi, formül kutuları, adım adım çözümlü örnekler, sınav ipuçları, "Tamamlandı" işaretleme (`localStorage: asies_v1_math_progress`) ve tek tıkla **Notlara Ekle** (`AsiesDB.notes.save('math', ...)`).
2. **Matematik Laboratuvarı (Canlı Araçlar):**
   - **Kesir İşlem Atölyesi:** Toplama, çıkarma, çarpma, bölme; adım adım sadeleştirme ve görsel kesir çubuğu.
   - **Bölünebilme & Asal Çarpan Makinesi:** 2, 3, 4, 5, 6, 9, 10 bölünebilme testi, tam bölenler ve asal çarpan ağacı/çarpımı.
   - **Açı & Alan Hesaplayıcı:** Tümler/bütünler açı hesabı ve canlı SVG çizimli üçgen/paralelkenar alan hesaplayıcı.
3. **Konu Testleri:** Ünite bazlı veya tüm ünitelerden karma çoktan seçmeli testler, anlık geri bildirim ve açıklamalı çözümler.
4. **Kavram Kartları:** Çevrilebilir (flip) matematik kavram ve formül kartları.
5. **Matematik Notlarım (`mathnotes.html`):** Ünite ve etiket (Formül, Özet, Soru/Çözüm, Hatırlatma) destekli tam CRUD not defteri.

---

## 5. Gelecek Güncellemeler İçin Genişletme Rehberi

- Yeni konu veya soru eklemek için yalnızca `library/math/math-data.js` dosyasındaki `MATH_UNITS`, `MATH_QUIZ` veya `MATH_FLASHCARDS` dizilerine yeni kayıt eklemek yeterlidir; arayüz bunları otomatik olarak listeler.
- Her güncelleme sonrası `readme/checkpoint.md` içindeki **3. Matematik Dersi Sorumlusu** bölümü güncellenmeli ve `.\scripts\asies-git.ps1 save "açıklama"` ile `ders/math` dalına gönderilmelidir.
