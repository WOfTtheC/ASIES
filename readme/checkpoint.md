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
- **Üye:** Ömer Can Akçay (`@omercanakcy`)
- **Son Güncelleme:** 2026-12-24
- **Durum:** MEB 1. & 2. Kitap Uyumlu Geliştirilmiş Sürüm Tamamlandı (6 Oyun, 108 Çoklu Tipli Test, 252 Soruluk Hata Defteri, Serbest Gezinme & Teknik Temizlik)
- **Yapılanlar:**
  - MEB 6. Sınıf Türkçe 1. ve 2. Ders Kitapları (177 s. + 160 s.) yeniden taranarak tüm tema sonu *"Haydi, Bitirelim!"* değerlendirme metinleri, noktalama etkinlikleri ve kısaltma kurallarıyla tam uyum sağlandı.
  - **Hata Düzeltmeleri & Teknik Borç Temizliği:** `tr-data.js` içindeki ~105 KB kullanılmayan eski ders verisi ile `tr.css` içindeki 14 ölü sınıf grubu temizlendi; `NATO'ya` çeldirici hatası düzeltildi; dil atölyelerinde tek seferlik XP koruması (`solvedLabs`) eklendi; Eşleştirme Oyununda `.tr-match-btn.is-wrong` animasyonu ve `+10 XP` tur bonusu eklendi; `html.theme-dark-forest` ile karanlık mod FOUC önlendi; 36/36 Baş Bilge belgesi için temiz A4 `@media print` kuralları yazıldı; sözlük kısayolu filtre sıfırlama ve çift sayfa sesi giderildi.
  - **Yeni Özellikler & Müfredat Zenginleştirmesi:** 36 haftalık yol haritasına isteğe bağlı **Serbest Gezinme** anahtarı eklendi; 144 haftalık kilit testi sorusu ile 108 tema testi sorusu **252 soruluk Birleşik Akıllı Hata Defteri** altında toplandı; `tr-quiz-data.js` bankası MEB 1. & 2. kitap metinlerinden **Paragraf Anlama, Doğru/Yanlış ve Boşluk Doldurma** soruları eklenerek 6 × 18 = **108 soruya** çıkarıldı; Oyunlar sekmesi **Noktalama Ustası** ve **Metin Dedektifi** ile **6 oyuna** yükseltildi (rekor takibi ve konfeti kutlaması eklendi); `library/tr/tragentcore.md` güncellendi.
  - **Arayüz & Görsel Hiyerarşi Yenilemesi:** Üstteki eski "Hoş geldin Kelime Seyyahı!" kutusu sade, düşük profilli profesyonel **Çalışma Durum Şeridi**ne (tüy kalem amblemi, öğrenci adı, rütbe, XP, 6 dairesel Romen rakamlı Tema Mührü madalyonu, Hata Defteri kısayolu ve alt kenar ilerleme çizgisi) dönüştürüldü; ana görsel odak hemen alttaki **Haftalık İlerleyiş & Sıradaki Durak Merkezi**ne (aktif hafta özeti, 1. & 2. Dönem ayrı ilerleme çubukları, sonraki mühür hedefi, birincil başlama butonu ve tema bazlı mini ilerleme çubuklu 36 haftalık SVG yol haritası) taşındı.
  - **Öğretmen / Veli Modu (`library/tr/tr-teacher.js`):** Öğrenci arayüzünü ve verilerini bozmadan PIN korumalı (varsayılan `1923`, değiştirilebilir) tam kapsamlı **Öğretmen & Veli Modu** eklendi: canlı **Cevap Anahtarı** görünümü, **Akıllı Tahta Sunum Modu**, 4 sekmeli panel (**Gelişim & Veli Raporu** + A4 PDF/TXT dışa aktarım, aranabilir **252 soruluk MEB Müfredat & Cevap Anahtarı** + doğrudan tahtada hafta açma, **A4 Yazdırılabilir Çalışma Kâğıdı Üreticisi** ve **Sınıf Hafta Eşitleme / PIN / JSON Yedekleme**).
  - **TDK Yazım, Büyük-Küçük Harf ve Arayüz Sadeleştirmesi:** Tüm Türkçe dosyaları TDK kurallarına göre tarandı (`kâğıt/kâğıdı`, `öge`, cümle içi büyük/küçük harf tutarlılığı, HTML içi markdown yıldız kalıntısı düzeltildi); uzun sekme açıklamaları, fazla büyük harfli etiketler, gereksiz buton emojileri ve `trnotes.html` üst tekrar şeridi kaldırılarak daha ferah ve sade bir görünüm sağlandı.
- **Sıradaki Adım:** Değişiklikleri tarayıcıda test ettikten sonra `ders/tr` dalına kaydedip GitHub'dan `main` dalına Pull Request açmak.

---

## 3. Matematik Dersi Sorumlusu (`ders/math`)
- **Üye:** İsmail Hakkı Çamlıbel (`@77hakkibaba77-maker`)
- **Son Güncelleme:** 2026-12-28
- **Durum:** Sol Menülü, 12–13 Yaş Analitik & 108 Soruluk MEB TYMM 6. Sınıf Sürümü Tamamlandı
- **Yapılanlar:**
  - `matematik6-1.pdf` (Drive & yerel 224 sayfa, 4 Tema) baştan sona taranarak Hafta 1–18 birebir MEB 1. Kitap'a (Eratosthenes Kalburu, 7 Adımlı Problem Çözme, 1'den küçük kesir/ondalık etkisi, devirli ondalık, kök-yaprak, merkezin veri elemanı olmama durumu, yanlı anket & hatalı ölçekli grafikler) ve Hafta 19–36 MEB 2. Kitap konularına göre **108 soruluk çoklu tipli (`mcq`, `tf`, `fill`, `match`) ve 2 kademeli ipuçlu (Scaffolding)** soru bankası (`library/math/math-weeks-data.js`) ile güçlendirildi.
  - **Sol Dikey Menü & Sol Bağlamsal Bilgi Kutusu (`index.html`, `math.css`, `math.js`):** Üstteki kalabalık menüler ve soru bilgi kutusu ekranı bozmadan sol sabit panele taşındı; ASIES tema ve renk paleti (`theme.css` Aydınlık + Karanlık Orman modu) eksiksiz korundu.
  - **12–13 Yaş (6. Sınıf) Analitik & Olgun UX:** Öğrenci girişi/profil modalı (`AsiesDB.student` + `demo@demo.com` desteği), Düzey 1–5 sıralaması, Günlük `100 XP` hedefi, Seri + Seri Dondurma (`❄️`), isteğe bağlı **Can (Kalp) Modu**, 36 haftalık kıvrılan yol haritası (`Kilitli 🔒 / Aktif 📍 / Tamamlandı ✓` + Serbest Keşif anahtarı) ve tema bazlı güçlü/zayıf konu raporu eklendi.
  - **Leitner Aralıklı Tekrar (Spaced Repetition):** Yanlış yapılan sorular 4 kutulu zamanlanmış tekrar sistemine (`Kutu 1: Bugün`, `Kutu 2: +1 Gün`, `Kutu 3: +3 Gün`, `Kutu 4: +1 Hafta`) alındı; tekrar çözdükçe `+1 ❤️`, `+20 XP`, `+10 🪙` kazanımı bağlandı.
  - 36 konuya özel interaktif görevler, soru içi Görsel Yardımcı + Karalama Tahtası, 4 canlı atölye, 6 mini oyun, 21 bilgi kartı, 12 hızlı özet, Ödül Mağazası, Haftalık Lig ve `book-audio.js` müzikleri korundu.
- **Sıradaki Adım:** Tarayıcıda son testi yapıp `ders/math` dalına commit/push etmek.

---

## 4. Fen Bilimleri Dersi Sorumlusu (`ders/fen`)
- **Üye:** Mehmet Davut Demiray (`@mehmetdavutdemiray`)
- **Son Güncelleme:** 2026-12-27
- **Durum:** %100 TAMAMLANDI & SON HÂLİNE GETİRİLDİ — 36 Hafta, 7 Ünite, 72 Canlı Görsel/Deney, 12 Başarı Rozeti, Demo Modu Şeridi, Hassas Optik/Fizik & Sıfır Hata!
- **Yapılanlar:**
  - **Çekirdek Mimari & Demo Modu:** `fenagentcore.md`, `AsiesDB` (`'fen'`) uyumlu `FenStorageAdapter` (`fen-state.js`), cezasız çocuk dostu oyunlaştırma (48s esnek seri, Seviye 1→36 & 🔑 Anahtar, **12 Başarı Rozeti**, Fen Ligi), Dolan Deney Tüpü (%25/%50/%25), 36 haftalık görsel yol haritası, 3B çevirmeli kartlar + Kartlarla Tekrar, 4 tipli quiz + çift otomatik hata kaydı ve `Tümü / Kendi Notlarım / Hata Notlarım` filtreli `fennotes.html`.
  - **1. ve 2. Dönem Tüm 36 Hafta (7 Ünite):** `labs/unite1-uzay.js`, `labs/donem1-u12.js`, `labs/donem1-u34.js`, `labs/donem2-u5.js` ve `labs/donem2-u67.js` ile 36 haftanın tamamına 36 canlı konu görseli + 36 uygulamalı deney, 216 çevirmeli kart ve 360 adet 4 tipli soru (`144 mcq + 72 tf + 72 fill + 72 match`) eklendi.
  - **Son Arayüz, Optik/Fizik Hassasiyeti & Oyunlaştırma Paketi (2026-12-27):**
    - *Üst Çubuk Sağ Hizalama & Demo Modu:* `index.html`, `fennotes.html` ve `fen.css` üzerinde `.book-brand` solda, tüm üst kontroller (`← Ana Kitap`, `Karanlık Mod`, `Ses Aç/Kapa` + ses seviyesi, `🎵 Melodi Ayarı`, `📝 Notlarım`) sağa yaslı (`margin-left: auto; justify-content: flex-end`) ve dar ekranda taşmasız hizalandı. Kilit kontrolü öğrenci ayarından çıkarılıp üst değerlendirme şeridi **🧪 Demo Modu** (`AÇIK` varsayılan = 36 hafta serbest; `KAPALI` = gerçek hafta hafta kilitli öğrenci akışı) olarak yenilendi.
    - *Hafta 16 Hassas Ayna Optiği (`donem1-u34.js`):* Tek ortak piksel koordinat sistemi (`xV=390`, `f=84 px`, `F=xV-f`, `M=xV-2f`) ve kesintisiz `di=(do*f)/(do-f)`, `hi=-ho*(di/do)` formülü kuruldu; `M = 2F (70 cm)` noktasında cisim ve ters görüntüsünün sıfır kayma ile milimetrik buluşması (`xObj === xImg === 222`, `hi === -44`), odakta paralel yansıma uyarısı ve Düz/Tümsek ayna tutarlılığı sağlandı.
    - *Hafta 15 Dinamik Mikro Yüzey Normali (`donem1-u34.js`):* "Pürüzlü Folyo" modu 12 farklı eğimli mikro fasetten (`-36°..+41°..-42°`) oluşturuldu; **Çarpma Noktası** kaydırıcısı + canvas sürükleme, her fasete tam 90° dik dönen mikro normal + döndürülmüş açıölçer, imkânsız açı engeli ve canlı `Mikro Yüzey Eğimi` / `Gelme = Yansıma` göstergeleri eklendi.
    - *12 Başarı Rozeti (`fen-state.js`, `fen.js`, `fen.css`):* 5 Çalışma Alışkanlığı (`İlk Kıvılcım`, `Alev Serisi`, `Kart Ustası`, `Deney Kaşifi`, `Hata Avcısı`) + 7 Ünite Uzmanlığı (`Uzay Kaşifi` … `Doğa Koruyucusu`) rozetine genişletildi, eski rozet ID'leri için temiz geçiş (`migrateState`) ve kilitli rozetlerde ilerleme çubuğu + hedef ipucu eklendi.
    - *36 Hafta Fizik/Matematik Taraması & Doğrulama:* Hafta 5 düşey vektör ok taşması, Hafta 7 panel dışı vektör kırpılması ve ok başları, Hafta 8–9 yer değiştirme/teğet hız ok başları, Hafta 24 yoğunluk kulesinde Arşimet yüzme derinliği ile taban teması (`botY - 18`) ve Hafta 30 reostada kesintisiz azalan parlaklık eğrisi + kapalı devre kabloları düzeltildi; gerçek Chrome V8 headless testinde (1280px & 390px) 31/31 doğrulama kontrolü, 72/72 görsel-deney ve 0 JS/konsol hatasıyla geçti.
- **Sıradaki Adım:** `.\scripts\asies-git.ps1 save "Fen Bilimleri son arayuz, hassas optik/fizik ve 12 rozet guncellemesi"` ile `ders/fen` dalına gönderip `main` dalına Pull Request açmak.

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
- **Son Güncelleme:** 2027-01-01
- **Durum:** Sıralı Kilit, Serbest Gezinme, Prestij & Örnek Öğrenci, Doğruluk Oranları Tamamlandı
- **Yapılanlar:**
  - `library/eng/js/eng-enrich-activities.js` eklendi: 4 etkinlik tüm 8 temada büyütüldü (Boşluk Doldurma 10, Kelime Sürükleme 8, Seçenekli 10, Açık Uçlu 7 = 280 madde).
  - **Sıralı Kilit Sistemi & 🔓 Serbest Gezinme Modu:** Üniteler (Theme 1→8), haftalar (1→36) ve 4 etkinlik sırayla kilitlendi (sonraki ünite için önceki ünitenin tüm içerikleri + kelime etkinliği + haftaları tamamlanmalı). Üst bara tek tıkla tüm kilitleri açan **Serbest Gezinme Modu** eklendi (bu modda çözümler yine kaydedilir ve prestij kazandırır).
  - **⭐ Prestij Puanı & 👑 Örnek Öğrenci:** Direkt doğru soru `+10 Prestij`, doğru etkinlik maddesi `+5 Prestij`, **⚠️ Hata Kutusu**ndan telafi edilen soru `+4 Prestij` olarak eklendi. En çok prestij toplayan öğrenci **👑 Örnek Öğrenci** seçiliyor; Öğrenci dashboard/sınıf tablosunda, Öğretmen ve Veli panellerinde görünüyor.
  - **🎯 Soru & Etkinlik Doğruluk Oranları (%):** Öğretmen tablosu, Öğretmen PDF raporu, öğrenci detayı ve Veli paneline soru ve etkinlik doğru yanıtlama oranları eklendi.
  - **⏸️ Süreli Teste Ara Verme & Kaldığı Yerden Devam Etme:** 20 soruluk (15 dk / 4 can) Konu Sonu Süreli Testine **"⏸️ Teste Ara Ver ve Çık (Kaydet)"** butonu eklendi; kalan süre, cevaplanan sorular ve kalan can `localStorage` üzerinde (`asies_v1_eng_paused_quizzes`) kaydedilip tekrar başlatıldığında kaldığı yerden devam ediyor.
  - **⬆️ Yan Kenar 4+4 Kelime Kutucuğu & 160 Ekstra Kelime:** Sağ ve sol kenardaki kelime kutucukları simetrik 4+4 (toplam 8 eşzamanlı, üst kutu taşma/kırpılma sorunu giderildi) ve 160 ekstra çeşitli kelime (toplam 271 benzersiz kelime) olarak düzenlendi.
  - **🔒 Kelime Listesi Hafta & Ünite Kilitleri:** 7. Sekme (Kelime Listesi & Etkinlik) artık öğrencinin tamamlamadığı hafta ve ünitelerin kelimelerini kilitli tutar; öğrenci hafta ve üniteleri bitirdikçe (veya Serbest Gezinme Modunu açtığında) kelimeler ve kelime etkinliği açılır.
  - **👑 Ünvan Seviyesi Destekli Örnek Öğrenci Skoru:** Örnek Öğrenci seçiminde Prestij Puanına ek olarak **Ünvan Seviyesi (`Seviye × 100`)** de belirleyici olarak eklendi.
  - **🎁 Sürpriz Pop Quiz (Yazılı Öncesi & Karışık Tarihler — Gizli Takvim), Konu Bazlı 4×10 Kontrol, 10 Soruluk Haftalık Kontrol & Zengin Anlatım/Sade Özetler:** Yazılılardan 2 hafta önce (6, 15, 24, 33. haftalar), yazılı öncesi haftada (7, 16, 25, 34. haftalar) ve yıl boyu 27 karışık sürpriz tarihte (tarihler öğrenciye gösterilmeden, normal günlerde butonu gizli olarak) otomatik açılan, öğrencinin şu ana kadar öğrendiği konulardan 5 farklı tarzda soru soran ve ekstra Prestij (+15) & Ünvan (+5) kazandıran Pop Quiz (`eng-popquiz.js`); ünitelerde konu seçmeli 4×10 "Konuyu Öğrendim mi?" (320 soru); 36 haftanın tamamında 10 soruluk hızlı kontrol (360 soru); tablo/diyalog/sık hata kutularıyla zenginleştirilmiş konu anlatımları ve "1 Dakikada Özet" + mini kartlı sade özetler (`eng-enrich-lessons.js`); tüm **Altın Hatırlatma** metinlerinin güncel 20 soru / 15 dk / 4 can yapısına göre yenilenmesi ve **Haftalık Çalışma Görevleri + İnteraktif Paragraf** için `+5 Prestij` desteği eklendi.
- **Sıradaki Adım:** Açık PR #19 üzerinden Ekip Başkanı (**Egemen Gülaçar**) onay ve Merge sürecini tamamlamak.
