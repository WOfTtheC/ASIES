# ASIES — Ekip Checkpoint (Kaldığımız Yerler)

> **Kural:** Her ekip üyesi çalışmasını bitirdiğinde **yalnızca kendi bölümünü** günceller. Böylece herkesin son durumu tek yerde görülür ve dosya çakışmaları en aza iner.

---

## 1. Egemen Gülaçar — Ana Web Sitesi & GitHub Yönetimi (`feature/ana-site`)
- **Son Güncelleme:** 2026-12-20
- **Durum:** Başlatıldı
- **Yapılanlar:**
  - `readme/agentcore.md`, `readme/ekip.md`, `readme/checkpoint.md` ajan beyni oluşturuldu.
  - Çoklu çalışma Git koruma ve çakışma önleme sistemi kuruldu (`.githooks/`, `.github/CODEOWNERS`, `scripts/`).
  - Eski roman sayfası & doğal yeşilimsi-sarı temalı 6 pencereli ana web sitesi (`web_sitesi/`) oluşturuldu.
  - GitHub uzak deposu (`https://github.com/WOfTtheC/ASIES.git`) bağlandı ve ilk kurulum gönderildi.
- **Sıradaki Adım:** GitHub'da `main` dalı koruma kuralını (Branch Protection) açmak, ana siteyi tarayıcıda önizleyip geliştirmek ve ekip arkadaşlarının kayıtlarını almak.

---

## 2. Türkçe Dersi Sorumlusu (`ders/tr`)
- **Üye:** *(Henüz kayıtlı değil)*
- **Son Güncelleme:** —
- **Durum:** Başlanmadı
- **Yapılanlar:** —
- **Sıradaki Adım:** İlk kimlik kaydı ve `library/tr/tragentcore.md` planlaması.

---

## 3. Matematik Dersi Sorumlusu (`ders/math`)
- **Üye:** İsmail Hakkı Çamlıbel (`@77hakkibaba77-maker`)
- **Son Güncelleme:** 2026-12-23
- **Durum:** 5 Sekmeli Sayı Seyyahı & Oyunlaştırılmış 36 Haftalık Sürüm Tamamlandı
- **Yapılanlar:**
  - Matematik (`library/math/`) modülü ferah, kitap-uyumlu 5 sekmeli yapıya taşındı (`index.html`, `math.css`, `math.js`, `math-activities.js`, `math-interactive.js`, `math-weeks-data.js`, `mathnotes.html`).
  - **Kompakt Üst HUD:** Rütbe rozeti (`Sayı Çırağı` → `Matematik Baş Bilgesi`), XP, Altın (`🪙`), Günlük Seri (`🔥`), 36 Haftalık İlerleme Çubuğu (1. & 2. Dönem ayrımı), **7 Tema Mührü**, **Hata Defteri Kısayolu** ve **🎯 Günün Matematik Görevi**.
  - **5 Ferah Ana Sekme:**
    1. **36 Haftalık Plan:** Dönem filtreli 7 Temalık Yol Haritası, hafta detay ekranında 36 konuya özel interaktif görsel görevler (Pasta kesme, terazi, kavanoz, sayı eleği, açı/alan, küpler), kilit açma testi ve **yazdırılabilir Baş Bilge Belgesi**.
    2. **Matematik Atölyeleri:** 4 canlı laboratuvar (Bölünebilme & Asal, Deneysel Olasılık Simülatörü, Devirli Ondalık & Uzunluk Merdiveni, Kök-Yaprak & Merkezî Eğilim).
    3. **Oyunlar:** 4 dikkat tutucu Matematik oyunu (*Pasta & Oran Şefi*, *60 Sn Hızlı İşlem & BOM Avı*, *Cebir Terazi Ustası*, *Formül Eşleştirme*).
    4. **Testler & Analiz:** 7 Tema Testi, Karma 15 Soruluk Deneme, Doğru–Yanlış Geçmişi, Tema Bazlı Başarı Analizi ve Akıllı Hata Defteri.
    5. **Kartlar & Ödül Sandığı:** 21 çevrilebilir Bilgi Kartı, 12 Sınav Öncesi Hızlı Tekrar Hap Kartı, Altın (`🪙`) Ödül Mağazası, 8 Başarı Rozeti ve Haftalık Lig.
  - Ana sayfadaki `book-audio.js` (5 melodi + sayfa sesi) ve `AsiesDB.notes` (`'math'`) tam entegre edildi.
- **Sıradaki Adım:** Tarayıcıda önizleme yapıp `ders/math` dalına commit/push etmek.

---

## 4. Fen Bilimleri Dersi Sorumlusu (`ders/fen`)
- **Üye:** Mehmet Davut Demiray (`@mehmetdavutdemiray`)
- **Son Güncelleme:** 2026-12-23
- **Durum:** 36 Haftalık MEB TYMM Yıllık Planına Tam Uyumlu Sürüm Tamamlandı
- **Yapılanlar:**
  - `readme/ekip.md` tablosuna Fen Bilimleri sorumlusu olarak kayıt işlendi ve `setup-protection.ps1 -Role fen` ile `ders/fen` dalına geçildi.
  - Resmi MEB 2026–2027 6. Sınıf Fen Bilimleri (TYMM) 36 haftalık yıllık planı çıkarılarak `library/fen/fen-weeks-data.js` oluşturuldu (1. ve 2. dönem tüm 36 hafta, gerçek tarih aralıkları, `FB.6.x.y` öğrenme çıktıları, ara tatil/yarıyıl/bayram tatil durakları; 1–8. haftalar için zengin neden-sonuç zinciri, 5 farklı SVG şema, soru-cevaplar ve 9–36. haftalar için özet + kontrol soruları).
  - `library/fen/index.html`, `fen.css`, `fen.js` 36 haftalık düzene göre güncellendi; üst kısma 3 göstergeli **İlerleme & Başarı Paneli** (Tamamlanma Yüzdesi, Başarı Yüzdesi, %70 altı haftalar için Akıllı Yönlendirme), dönem filtresi, ortak `theme.css` / Karanlık Orman modu, `book-audio.js`, Mini Laboratuvar ve `AsiesDB` (`'fen'`) uyumlu `fennotes.html` tamamlandı.
  - `library/fen/fenagentcore.md` güncellendi.
- **Sıradaki Adım:** Tarayıcıda test edip `ders/fen` dalına commit/push yapmak.

---

## 5. Sosyal Bilgiler Dersi Sorumlusu (`ders/sosyal`)
- **Üye:** *(Henüz kayıtlı değil)*
- **Son Güncelleme:** —
- **Durum:** Başlanmadı
- **Yapılanlar:** —
- **Sıradaki Adım:** İlk kimlik kaydı ve `library/sosyal/sosyalagentcore.md` planlaması.

---

## 6. Hüseyin Batuhan Çırnaz — İngilizce Dersi Sorumlusu (`ders/eng`)
- **Üye:** Hüseyin Batuhan Çırnaz (`@batuhancirnaz266`)
- **Son Güncelleme:** 2026-12-23
- **Durum:** 36 Haftalık Plan & Hata Düzeltmesi Tamamlandı / PR Hazır
- **Yapılanlar:**
  - `library/eng/engagentcore.md` oluşturuldu ve 3 PDF kaynağına (2026–2027 MEB 6. Sınıf Ders Kitabı, ÇKÇKL Workbook, Unit 3: Downtown) dayalı 8 temalık müfredat veri bankası (`library/eng/js/data-part1.js`, `data-part2.js`) hazırlandı.
  - Ortak ASIES kitap teması (`web_sitesi/css/theme.css`, `paper-canvas.js`) ve `AsiesDB` ile tam uyumlu etkileşimli İngilizce sitesi (`library/eng/index.html`, `css/eng.css`, `js/eng-app.js`) geliştirildi: konu anlatımı + 3 soruluk kontrol, konu seçmeli özetler ve anahtar kelimeler, tıklanabilir kelimeli paragraflar, interaktif paragraf oluşturucu, sıralı kilitli 4 etkinlik, 5 dk / 3 can / bomba patlama animasyonlu 10 soruluk süreli test, ilerleme barı, global arama, aydınlık/karanlık mod ve animasyonlu yan kenar kelime/figür rayları eklendi.
  - Ana menüdeki **Notlarım → İngilizce** penceresiyle canlı bağlantılı `library/eng/engnotes.html` oluşturuldu.
  - `library/eng/css/eng.css` içinde `.notes-drawer { display: flex }` kuralının `[hidden]` niteliğini ezerek not defterinin sayfa açılışında ekranı kapatmasına ve `×` düğmesiyle kapanmamasına yol açan hata giderildi (`[hidden] { display: none !important; }`, karanlık mod kapatma butonu stili ve `Escape` tuşuyla kapatma desteği eklendi).
  - `library/eng/js/eng-weeks-data.js` ile 6. Sınıf İngilizce **36 Haftalık Ders & Çalışma Planı** (1. Dönem 1–18, 2. Dönem 19–36, yazılı hazırlık ve ara tatil tekrar haftaları, 8 Tema Mührü, haftalık görevler, sesli/not defteri bağlantılı hedef kelimeler ve 108 soruluk haftalık hızlı kontrol) eklendi ve `index.html`, `eng.css`, `eng-app.js` (6. sekme + global arama) ile entegre edildi.
- **Sıradaki Adım:** Değişiklikleri `.\scripts\asies-git.ps1 save` ile `ders/eng` dalına gönderip GitHub'da `main` dalına Pull Request açmak (veya mevcut PR'ı güncellemek).
