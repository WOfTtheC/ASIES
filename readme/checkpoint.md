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
  - Ana sayfaya gece/gündüz atmosferik AFK olayları (`web_sitesi/js/ambient-events.js`: gecede kayan yıldızdan oluşan bilgece söz, gündüzde mürekkepli kalemle yazılıp dağılan özlü söz) ve Gece Modu'na özel Ay Işığı Geçidi açılış sinematiği eklendi.
- **Sıradaki Adım:** Tüm güncellemeleri `main` ile birleştirmek ve tüm 6 kişilik ekibin son entegrasyon testlerini yapmak.

---

## 2. Türkçe Dersi Sorumlusu (`ders/tr`)
- **Üye:** *(Henüz kayıtlı değil)*
- **Son Güncelleme:** —
- **Durum:** Başlanmadı
- **Yapılanlar:** —
- **Sıradaki Adım:** İlk kimlik kaydı ve `library/tr/tragentcore.md` planlaması.

---

## 3. Matematik Dersi Sorumlusu (`ders/math`)
- **Üye:** *(Henüz kayıtlı değil)*
- **Son Güncelleme:** —
- **Durum:** Başlanmadı
- **Yapılanlar:** —
- **Sıradaki Adım:** İlk kimlik kaydı ve `library/math/mathagentcore.md` planlaması.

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
- **Son Güncelleme:** 2026-12-22
- **Durum:** İlk Sürüm Tamamlandı
- **Yapılanlar:**
  - `library/eng/engagentcore.md` oluşturuldu ve 3 PDF kaynağına (2026–2027 MEB 6. Sınıf Ders Kitabı, ÇKÇKL Workbook, Unit 3: Downtown) dayalı 8 temalık müfredat veri bankası (`library/eng/js/data-part1.js`, `data-part2.js`) hazırlandı.
  - Ortak ASIES kitap teması (`web_sitesi/css/theme.css`, `paper-canvas.js`) ve `AsiesDB` ile tam uyumlu etkileşimli İngilizce sitesi (`library/eng/index.html`, `css/eng.css`, `js/eng-app.js`) geliştirildi: konu anlatımı + 3 soruluk kontrol, konu seçmeli özetler ve anahtar kelimeler, tıklanabilir kelimeli paragraflar, interaktif paragraf oluşturucu, sıralı kilitli 4 etkinlik, 5 dk / 3 can / bomba patlama animasyonlu 10 soruluk süreli test, ilerleme barı, global arama, aydınlık/karanlık mod ve animasyonlu yan kenar kelime/figür rayları eklendi.
  - Ana menüdeki **Notlarım → İngilizce** penceresiyle canlı bağlantılı `library/eng/engnotes.html` oluşturuldu.
- **Sıradaki Adım:** Tarayıcıda kullanıcı testi yapmak, gerekirse içerik/görsel ince ayarları eklemek ve `ders/eng` dalında GitHub'a PR göndermek.
