# ASIES — 6. Sınıf Fen Bilimleri Ajan Çekirdek Beyni (`fenagentcore.md`)

> **Ders:** 6. Sınıf Fen Bilimleri (III. Bölüm)  
> **Sorumlu Geliştirici:** Mehmet Davut Demiray (`@mehmetdavutdemiray`)  
> **Yetkili Klasör:** `library/fen/`  
> **Çalışma Dalı (Branch):** `ders/fen`  
> **Veri Anahtarı (`AsiesDB`):** `'fen'`  
> **Müfredat Kaynağı:** MEB 2026–2027 Türkiye Yüzyılı Maarif Modeli (TYMM) — 6. Sınıf Fen Bilimleri 36 Haftalık Yıllık Plan

---

## 1. Pedagojik ve Çocuk Dostu Oyunlaştırma Standartları

`library/fen/` modülü, 6. sınıf öğrencisinin dikkat süresine uygun, hata yapma özgürlüğü tanıyan, merak uyandıran ve kalıcı öğrenme sağlayan şu çekirdek ilkelerle tasarlanmıştır:

1. **Haftalık %25 / %50 / %25 Öğrenme Döngüsü & Dolan Deney Tüpü:**
   - Ana ekranda moral bozucu büyük bir genel yıl yüzdesi yerine, seçili haftaya özel **SVG Dolan Deney Tüpü / Erlenmayer** öne çıkar (`%0 → %25 → %75 → %100`).
   - **%25 — Geçmiş Haftayı Hatırla:** Bir önceki haftanın konusunu sıkmadan tekrar ettiren 3B çevirmeli bilgi kartları (`1. Hafta` için 5. sınıf fen ısınma kartları).
   - **%50 — Bu Haftanın Görevi:**
     - **(a) Mikro Konu Anlatımı:** Kazanımlar (`FB.6.x.y`), neden–sonuç zinciri, mevcut SVG şemalar ve ileride eklenecek canlı animasyonlar için temiz görsel sahne yuvası (`fen-anim-stage`).
     - **(b) Bu Haftanın Bilgi Kartları:** Ön/arka yüzlü 3B çevirmeli kartlar (`Bunu Bildim ✓` / `Tekrar Sor ↻`).
     - **(c) Uygulamalı Deney Arayüzü:** Her haftaya özel etkileşimli deneylerin yerleştirileceği temiz deney kabı (`fen-experiment-stage`).
     - **(d) Bölüm Sonu Soruları:** 4 soru tipli değerlendirme ve kademeli ipucu motoru.
   - **%25 — Gelecek Haftaya Ön Bakış:** Bir sonraki haftanın kısa konu özeti ve hazırlık kartı (`36. Hafta` için Yıl Sonu Genel Özet).
2. **Serbest Erişimli 36 Haftalık Görsel Yol Haritası (+ İsteğe Bağlı Sıralı Kilit Modu):**
   - 1. ve 2. Dönem filtreli, 7 ünite başlığı ve tatil duraklarıyla düzenlenmiş görsel yol haritası.
   - Varsayılan olarak 36 haftanın **tamamı kilit olmadan doğrudan açık ve tıklanabilir** durumdadır: **Tamamlandı** (yeşil tik), **Aktif / Devam Ediyor** (vurgulu), **Başlanmadı** (açık ve tıklanabilir).
   - Üstteki **Sıralı Kilit Modu (İsteğe Bağlı)** anahtarı varsayılan olarak **kapalıdır (`false`)**; kullanıcı isterse açıp kademeli anahtar/ön-izleme kilidiyle ilerleyebilir. Genel 36 haftalık ilerleme yol haritasında küçük bir bilgi (`Tamamlanan: X / 36 Hafta`) olarak gösterilir.
3. **Çocuk Dostu, Cezasız Oyunlaştırma (Can / Kalp Sistemi YOK):**
   - Çocuğun hata yapma özgürlüğü korunur; yanlış cevapta can/kalp kaybı veya puan cezası uygulanmaz.
   - **Esnek Günlük Seri (Chess.com Tarzı):** En fazla **2 gün (48 saat)** arayla giriş yapıp herhangi bir adımı tamamladığında alev (🔥) serisi korunur ve devam eder.
   - **Seviye (1 → 36), Ünvanlar ve Anahtar (🔑):** Her hafta %100 tamamlandığında öğrenci **+1 Seviye** atlar ve bir sonraki haftayı tam açan bir **Anahtar (🔑)** kazanır.
   - **5 Başarı Rozeti:** `İlk Adım`, `Kart Ustası`, `Hata Avcısı`, `Ünite Kaşifi`, `Alev Serisi`.
   - **Haftalık Fen Ligi:** Yalnızca Fen Bilimleri içinde çalışan `FEN_LEAGUE_PEERS` 6. sınıf örnek arkadaş listesi ve öğrencinin XP'sine göre dinamik sıralama.
4. **Çevirmeli Bilgi Kartları & "Kartlarla Hızlı Tekrar" Modu:**
   - 1. Ünite haftaları ve 4. haftada 5'er özenli kart bulunur; diğer tüm haftalar için mevcut kazanım, neden–sonuç ve özet verilerinden otomatik kart türetimi çalışır (hiçbir hafta boş kalmaz).
   - Öğrenci sınav öncesi tamamladığı haftaların tüm kartlarını **Kartlarla Tekrar** sekmesinde karıştırarak tek seferde çalışabilir.
5. **4 Soru Tipli Bölüm Sonu Soruları, Kademeli İpucu & Çift Hata Kaydı:**
   - Çoktan Seçmeli (`mcq`), Doğru/Yanlış (`tf`), Boşluk Doldurma (`fill` — büyük/küçük harf ve Türkçe karakter toleranslı) ve Eşleştirme (`match`) desteklenir.
   - Her soruda cevabı doğrudan vermeden düşündüren **İpucu Al** butonu vardır.
   - Yanlış cevap verildiğinde sıcak, açıklayıcı geri bildirim sunulur ve aynı anda iki yere otomatik kaydedilir:
     1. **Hatalarımı Tekrar Çöz (Akıllı Tekrar Kutusu):** Doğru çözülünce kutudan temizlenir ve +15 XP kazandırır.
     2. **Fen Not Defteri (`fennotes.html` / `AsiesDB` `'fen'`):** `[Hata Notu • Hafta X]` etiketiyle mükerrer kayıt engellenerek eklenir; öğrenci not defterinde `Tümü / Kendi Notlarım / Hata Notlarım` şeklinde filtreleyip tek tıkla silebilir.
6. **Ortak ASIES Altyapısı:**
   - Aydınlık (Eski Roman Sayfası) ve Karanlık Orman modları (`web_sitesi/css/theme.css`, `theme-mode.js`, `paper-canvas.js`, `forest-canvas.js`), `book-audio.js` ve `AsiesDB` (`'fen'`) ile tam uyumludur.

---

## 2. 36 Haftalık MEB TYMM Ünite ve Dönem Yapısı (7 Ünite)

| Ünite | Başlık | Hafta Aralığı | Dönem |
| :---: | :--- | :---: | :---: |
| **1. Ünite** | Güneş Sistemi ve Tutulmalar | Hafta 1–4 | 1. Dönem |
| **2. Ünite** | Kuvvetin Etkisinde Hareket | Hafta 5–9 | 1. Dönem |
| **3. Ünite** | Canlılarda Sistemler | Hafta 10–14 | 1. Dönem |
| **4. Ünite** | Işığın Yansıması ve Renkler | Hafta 15–18 | 1. Dönem |
| **5. Ünite** | Maddenin Ayırt Edici Özellikleri | Hafta 19–25 | 2. Dönem |
| **6. Ünite** | Elektriğin İletimi ve Direnç | Hafta 26–30 | 2. Dönem |
| **7. Ünite** | Sürdürülebilir Yaşam ve Etkileşim | Hafta 31–36 | 2. Dönem |

*Tatil Durakları:* 1. Dönem Ara Tatili (Hafta 9 sonrası), Yarıyıl Tatili (Hafta 18 sonrası), 2. Dönem Ara Tatili & Ramazan Bayramı (Hafta 22 sonrası), Kurban Bayramı Tatili (Hafta 31 sonrası).

---

## 3. Dosya Mimarisi (`library/fen/`)

```text
library/fen/
├── fenagentcore.md     # Mimari, 36 haftalık döngü ve pedagojik standartlar (bu dosya)
├── index.html          # Çocuk dostu, 3 aşamalı oyunlaştırılmış Fen Bilimleri ana ekranı
├── fennotes.html       # Tümü / Kendi Notlarım / Hata Notlarım filtreli Fen Not Defteri
├── fen.css             # ASIES theme.css (Aydınlık + Karanlık Orman) uyumlu ders stilleri
├── fen-state.js        # FenStorageAdapter veri katmanı, esnek seri, seviye, rozet ve Fen Ligi
├── fen-weeks-data.js   # 36 haftalık MEB TYMM verisi, bilgi kartları, bilim insanları ve 4 tipli sorular
├── fen.js              # Dolan deney tüpü, yol haritası, 3B kartlar, quiz ve hata kutusu motoru
└── labs/
    ├── unite1-uzay.js  # 1. Ünite tıklanabilir Güneş Sistemi, 20 sn tutulma animasyonu ve Ay evreleri
    ├── donem1-u12.js   # Hafta 1–9 tüm konu görselleri/animasyonları ve Halat Çekme dâhil deney motoru
    ├── donem1-u34.js   # Hafta 10–18 (3. & 4. Ünite) biyoloji, sinir/hormon, lazer yansıma, ayna ve renk laboratuvarı
    ├── donem2-u5.js    # Hafta 19–25 (5. Ünite) genleşme, Gravzant/termostat, erime-donma-kaynama, yoğunluk kulesi ve Karadeniz takası
    └── donem2-u67.js   # Hafta 26–36 (6. & 7. Ünite) iletkenlik/dart, 3 değişkenli direnç/gizli tel/reosta, ekosistem/endemik harita/CO güvenlik/kurtarma/7 ünite yıl sonu finali
```

---

## 4. Backend / PostgreSQL / Redis Entegrasyon Notu

> **Yetki Sınırı & Hazırlık Notu:** ASIES yetki matrisi gereği kök dizindeki Docker / PostgreSQL / Redis altyapısı Ekip Başkanı (**Egemen Gülaçar**) sorumluluğundadır; `library/fen/` içinden kök altyapı dosyalarına dokunulmaz.
>
> `library/fen/` modülünün tüm öğrenci durumu (`asies_v1_fen_state`), haftalık döngü ilerlemesi, akıllı hata kutusu ve not kayıtları **tek bir temiz depolama adaptörü** (`FenStorageAdapter` — `library/fen/fen-state.js`) üzerinden yönetilir:
> - **PostgreSQL Hazırlığı:** Kullanıcı ilerleme durumu (`weekProgress`, `completedWeeks`, `level`, `keys`, `badges`, `mistakes`) ve `AsiesDB` (`'fen'`) notları ileride `/api/v1/fen/state` ve `/api/v1/notes/fen` uç noktalarına yalnızca adaptör metotları güncellenerek bağlanabilir.
> - **Redis Hazırlığı:** `FEN_LEAGUE_PEERS` tabanlı **Haftalık Fen Ligi** (`ZADD fen:league:weekly <xp> <studentId>` / `ZREVRANGE ... WITHSCORES`) ve 48 saatlik **Esnek Günlük Seri** (`EXPIRE fen:streak:<studentId> 172800`) yapıları Redis Sorted Set ve TTL mantığına birebir uyumlu modellenmiştir.
