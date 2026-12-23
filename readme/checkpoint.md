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
