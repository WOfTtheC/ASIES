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
- **Son Güncelleme:** 2026-12-23
- **Durum:** Türkçe Düzeniyle Birebir Uyumlu 5 Sekmeli Sayı Seyyahı Sürümü Tamamlandı
- **Yapılanlar:**
  - `library/tr/` düzeni analiz edilerek Matematik (`library/math/`) aynı ferah, kitap-uyumlu yapıya taşındı (`index.html`, `math.css`, `math.js`, `math-activities.js`, `math-interactive.js`, `math-weeks-data.js`, `mathnotes.html`).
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
- **Üye:** *(Henüz kayıtlı değil)*
- **Son Güncelleme:** —
- **Durum:** Başlanmadı
- **Yapılanlar:** —
- **Sıradaki Adım:** İlk kimlik kaydı ve `library/fen/fenagentcore.md` planlaması.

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
