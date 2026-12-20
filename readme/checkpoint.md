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
- **Üye:** *(Henüz kayıtlı değil)*
- **Son Güncelleme:** —
- **Durum:** Başlanmadı
- **Yapılanlar:** —
- **Sıradaki Adım:** İlk kimlik kaydı ve `library/math/mathagentcore.md` planlaması.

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
- **Son Güncelleme:** 2026-12-20
- **Durum:** İlk Sürüm Tamamlandı
- **Yapılanlar:**
  - `readme/ekip.md` tablosuna Berat Şen (`@BAYBOZ91`) kaydı işlendi.
  - `library/sosyal/sosyalagentcore.md` ders mimarisi ve müfredat haritası oluşturuldu.
  - MEB 6. Sınıf Sosyal Bilgiler 1. Kitap müfredatının 3 öğrenme alanını (10 alt konu) kapsayan etkileşimli ders sitesi (`library/sosyal/index.html`, `sosyal.css`, `sosyal-data.js`, `sosyal.js`) ortak `theme.css`, `paper-canvas.js` ve `AsiesDB` standartlarına tam uyumlu şekilde geliştirildi (konu anlatımları, ilerleme takibi, tek tıkla notlara ekleme, tarih şeridi, 16 soruluk quiz, 24 kavram kartı ve aranabilir sözlük).
  - `AsiesDB.notes` (`'sosyal'`) ile tam entegre `library/sosyal/sosyalnotes.html` not defteri oluşturuldu.
  - Etkileşimli **Türkiye Mutlak Konum & Koordinat Hesaplayıcı** (SVG ızgara, mesafe ve yerel saat farkı), **3 ünitelik Kavram Eşleştirme Oyunu**, her ünite için 15'er anahtar kelimeden oluşan Hata Analiz Tablolu **Yeşil Test** ve konu anlatımından ayrı, yalnızca en kritik hap bilgilerden oluşan **Kırmızı Alan** hızlı özet bölümü eklendi.
  - Tüm 10 konunun anlatımları ders kitabına uygun biçimde detaylandırıldı; **Konu Testleri** açılır-kapanır (ünite → konular → 20 soruluk test, tersi tıklamayla geri kapanan) düzene geçirildi ve 200 soruluk test bankası (`library/sosyal/sosyal-quiz-data.js`) eklendi.
- **Sıradaki Adım:** Sayfaları tarayıcıda son kez test etmek ve `ders/sosyal` dalından Pull Request açmak.

---

## 6. İngilizce Dersi Sorumlusu (`ders/eng`)
- **Üye:** *(Henüz kayıtlı değil)*
- **Son Güncelleme:** —
- **Durum:** Başlanmadı
- **Yapılanlar:** —
- **Sıradaki Adım:** İlk kimlik kaydı ve `library/eng/engagentcore.md` planlaması.
