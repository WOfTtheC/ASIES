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
- **Son Güncelleme:** 2026-12-24
- **Durum:** 3 Adımlı Ders Akışı, İnteraktif Soru Eklentileri ve 6 Mini Oyunlu Sürüm Tamamlandı
- **Yapılanlar:**
  - Matematik (`library/math/`) arayüzü 12 yaş (6. sınıf) kitlesine uygun **36 haftalık kıvrılan macera yol haritası** (sağ-sol patika durakları, nabız efektli aktif durak madalyonu, tema sonu mühür bayrağı), 3 adımlı ders akışı (**1. Keşfet → 2. Uygula → 3. Pekiştir**) ve rütbeyle gelişen **Sayı Seyyahı Maskotu** (`🦉 → 🦊 → 🦅 → 🦁 → 👑`) ile yenilendi.
  - **Sorulara İnteraktif Eklentiler:** Her sorunun içine tek tıkla açılan **🎨 Konuya Özel Görsel Yardımcı** (Bölen/Asal bulucu, Olasılık spektrumu, Tıklanabilir kesir çubuğu, Tam sayı doğrusu, Açı hesaplayıcı) ve **✏️ Mini Karalama Tahtası** (fare/dokunmatik çizim) eklendi.
  - **6 Görsel Mini Oyun:** *Pasta & Oran Şefi*, *🎈 Asal & Bölünebilme Balon Patlatma*, *🎯 Açı Okçusu*, *⚡ 60 Sn Hızlı İşlem*, *⚖️ Cebir Terazi Ustası* ve *🧩 Formül Eşleştirme* + her başarıda görsel **konfeti kutlaması**.
  - 36 haftalık yol haritası, 4 canlı atölye, doğru–yanlış analiz & hata defteri, 21 bilgi kartı, 12 hızlı tekrar kartı, Altın (`🪙`) Ödül Mağazası, 7 Tema Mührü, Günün Görevi, yazdırılabilir sertifika ve ortak `book-audio.js` müzikleri tam entegre edildi.
- **Sıradaki Adım:** Tarayıcıda test edip `ders/math` dalına commit/push yapmak.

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
