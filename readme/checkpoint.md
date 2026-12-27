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
  - GitHub uzak deposu (`https://github.com/WOfTtheC/ASIES.git`) bağlandı, ilk PR merge edildi ve `main` dalı koruması aktif edildi.
  - Yeni başlayan ekip üyeleri için otomatik ajan rehber mesajı (`readme/agentcore.md` ve kök `AGENTS.md`) eklendi.
  - `web_sitesi/js/paper-canvas.js` gerçekçi fraktal kırışıklık yükseklik haritası ve 3B yüzey ışıklandırmalı eski kitap kağıdı dokusuna yükseltildi.
  - Ana sayfaya tüm ekranı kaplayan, ortadan ikiye açılan 3B kitap sinematiği (`index.html`, `theme.css`, `main.js`) eklendi.
  - Web Audio API tabanlı kitap sesleri uğultusuz hale getirildi; 5 farklı melodi ("Orman Şenliği" dans melodisi ve bongo/conga ritimli "Tropik Ada Macerası (Jungle)" dahil) ve ses yüksekliği kontrol menüsü eklendi.
  - Eski Roman Sayfası (Aydınlık Mod) ile Ateş Böcekli Karanlık Orman (Karanlık Mod) tüm sitede çalışan ortak tema geçişine (`web_sitesi/js/theme-mode.js`) dönüştürüldü.
- **Sıradaki Adım:** Tüm güncellemeleri `main` ile birleştirmek ve ekip arkadaşlarının kayıtlarını almak.

---

## 2. Türkçe Dersi Sorumlusu (`ders/tr`)
- **Üye:** Ömer Can Akçay (`@omercanakcy`)
- **Son Güncelleme:** 2026-12-22
- **Durum:** Sadeleştirilmiş 5 Sekmeli, 36 Haftalık Kelime Seyyahı Yol Haritası & Zengin Hafta İçi Tablolar Tamamlandı
- **Yapılanlar:**
  - `readme/ekip.md` kaydı işlendi; MEB 6. Sınıf Türkçe 1. ve 2. Ders Kitabı taranarak `library/tr/tragentcore.md` mimarisi oluşturuldu.
  - Ana sitenin eski roman sayfası, Karanlık Orman modu, ses motoru ve `AsiesDB` altyapısıyla uyumlu 5 sekmeli Türkçe modülü geliştirildi (`index.html`, `tr.css`, `tr-weeks-data.js`, `tr-data.js`, `tr-quiz-data.js`, `tr.js`): 36 haftalık kıvrılan SVG yol haritası (144 haftalık kilit açma sorusu, 36 özet tablo, hafta içi kısayollar, 6 Tema Mührü, 36/36 Baş Bilge sertifikası), 4 Dil Atölyesi, 4 Oyun, 90 soruluk Tema Testleri + Akıllı Hata Defteri, 54 kartlık Hazine Sandığı ve 12 Hızlı Tekrar kartı.
  - `AsiesDB.notes` (`'tr'`) ile tam uyumlu `library/tr/trnotes.html` Türkçe Not Defteri oluşturuldu.
- **Sıradaki Adım:** `ders/tr` dalından `main` dalına Pull Request açmak.

---

## 3. Matematik Dersi Sorumlusu (`ders/math`)
- **Üye:** İsmail Hakkı Çamlıbel (`@77hakkibaba77-maker`)
- **Son Güncelleme:** 2026-12-22
- **Durum:** Temiz, Sade & İnteraktif 36 Haftalık Sürüm Tamamlandı
- **Yapılanlar:**
  - `readme/ekip.md` kaydı ve `setup-protection.ps1 -Role math` kurulumu tamamlandı.
  - MEB 2025 TYMM 6. Sınıf Matematik 1. Kitap (224 sayfa, 4 Tema) + 2. Dönem konuları **36 haftalık yatay ilerleme şeridi** ve sade, akıcı 4 sekmeli yapıyla güncellendi (`library/math/index.html`, `math.css`, `math-weeks-data.js`, `math-interactive.js`, `math.js`, `mathnotes.html`).
  - **36 Haftanın Her Biri İçin Konuya Özel İnteraktif Görsel Görevler** (`math-interactive.js`): Pasta kesme & dilim seçme (oran-orantı, kesirler, çember), sayı/asal eleme tahtası, kavanoz & olasılık spektrumu, sayı doğrusu/uzunluk cetveli, cebir terazisi, canlı açı/alan kurucusu ve küp/ortalama dengeleme.
  - **Ana Sayfa Ses & Melodi Entegrasyonu:** `web_sitesi/js/book-audio.js` ve 5 melodi + ses ayarı menüsü Matematik sayfasına birebir bağlandı.
  - **21 Çevrilebilir Bilgi Kartı**, **Doğru–Yanlış Analiz Merkezi + Hatalarımı Tekrar Çöz**, **Altın (🪙) Ödül Mağazası** (ekstra kalp, seri dondurma, profil unvanları), **8 Başarı Rozeti**, **Haftalık Lig** ve `AsiesDB.notes` (`'math'`) not defteri tamamlandı.
- **Sıradaki Adım:** Tarayıcıda test etmek ve `ders/math` dalına commit/push yapmak.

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
- **Üye:** Berat Şen (`@BAYBOZ91`)
- **Son Güncelleme:** 2026-12-22
- **Durum:** 36 Haftalık Plan, Işık Spektrumu Piramit Barı ve Karanlık Orman Entegrasyonu Tamamlandı
- **Yapılanlar:**
  - `readme/ekip.md` tablosuna Berat Şen (`@BAYBOZ91`) kaydı işlendi.
  - `library/sosyal/sosyalagentcore.md` ders mimarisi ve müfredat haritası oluşturuldu.
  - MEB 6. Sınıf Sosyal Bilgiler 1. Kitap müfredatının 3 öğrenme alanını (10 alt konu) kapsayan etkileşimli ders sitesi (`library/sosyal/index.html`, `sosyal.css`, `sosyal-data.js`, `sosyal.js`) ortak `theme.css`, `paper-canvas.js` ve `AsiesDB` standartlarına tam uyumlu şekilde geliştirildi (konu anlatımları, ilerleme takibi, tek tıkla notlara ekleme, tarih şeridi, 24 kavram kartı ve aranabilir sözlük).
  - `AsiesDB.notes` (`'sosyal'`) ile tam entegre `library/sosyal/sosyalnotes.html` not defteri oluşturuldu.
  - Etkileşimli **Türkiye Mutlak Konum & Koordinat Hesaplayıcı** (SVG ızgara, mesafe ve yerel saat farkı), **3 ünitelik Kavram Eşleştirme Oyunu**, her ünite için 15'er anahtar kelimeden oluşan Hata Analiz Tablolu **Yeşil Test** ve konu anlatımından ayrı, yalnızca en kritik hap bilgilerden oluşan **Kırmızı Alan** hızlı özet bölümü eklendi.
  - Tüm 10 konunun anlatımları ders kitabına uygun biçimde detaylandırıldı; **Konu Testleri** açılır-kapanır (ünite → konular → 20 soruluk test, tersi tıklamayla geri kapanan) düzene geçirildi ve 200 soruluk test bankası (`library/sosyal/sosyal-quiz-data.js`) eklendi.
  - Ana sitedeki **Karanlık Orman modu** (`theme-mode.js`, `forest-canvas.js`) ve **ses motoru** (`book-audio.js`) tüm Sosyal Bilgiler sayfalarına (`index.html`, `sosyalnotes.html`) entegre edildi.
  - **Yıllık Plan (36 Hafta)** ve **Işık Spektrumu Piramit Barı** güncellendi: `[hidden] { display: none !important; }` ile haftaya girildiğinde 36 hafta ve çevre ögeleri tamamen gizlenir; haftalık test sonlarına 4 kartlı istatistik + soru inceleme ekranı eklendi; **Kırmızı Alan**, **Kavram Eşleştirme Oyunu** ve **20'şer soruluk Yeşil Test** (4 kısım × 20 soru = 80 soru + tıklanabilir Eksik Haftalar Analiz Tablosu) **4 kısma (9'ar hafta)** bölündü; Koordinat Hesaplayıcı'ya Dünya başkentleri, Etkinlikler & Oyunlar bölümüne Natural Earth 110m gerçek sınır poligonlarıyla **175 ülkenin gerçek konumunu ve Türkçe adını** gösteren, yakınlaştırılabilir ve sol tıkla sürüklenerek gezilebilen **Gerçekçi Dünya Haritası** (`sosyal-world-map-data.js`) eklendi; Sözlük/Kavram Kartları **36 kelimeye** çıkarıldı; piramit `userSpaceOnUse` gradyanıyla ilk haftalarda yalnızca kırmızıdan başlayıp ilerledikçe yumuşak geçişle turuncu → sarı → yeşil → mavi → mor renklere ulaşır ve 36/36 sıralı tamamlandığında **parlayan beyaz ışık** efektine geçer; **Karanlık Orman modu** için tüm yazı, hafta kartı, tablo ve SVG kontrastları okunabilir hale getirildi (aydınlık mod eski görünümünü korur).
- **Sıradaki Adım:** Güncellemeleri tarayıcıda test edip `ders/sosyal` dalından yeni Pull Request açmak.

---

## 6. İngilizce Dersi Sorumlusu (`ders/eng`)
- **Üye:** *(Henüz kayıtlı değil)*
- **Son Güncelleme:** —
- **Durum:** Başlanmadı
- **Yapılanlar:** —
- **Sıradaki Adım:** İlk kimlik kaydı ve `library/eng/engagentcore.md` planlaması.
