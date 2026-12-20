# ASIES — Ajan Çekirdek Beyni (Agent Core)

> **ASIES (Altıncı Sınıflar İçin Etkileşimli Sistem)** — 6. sınıf öğrencilerinin derslerine ve müfredatlarına etkileşimli olarak çalışabilmesi için 6 kişilik bir ekip tarafından geliştirilen, **eski bir roman / kitap** atmosferine sahip web platformudur.

---

## 1. ZORUNLU AJAN BAŞLANGIÇ PROTOKOLÜ (Kimlik Doğrulama)

Bu proje üzerinde çalışmaya başlayan **her yapay zeka ajanı** ilk adımda şu protokolü eksiksiz uygulamalıdır:

1. **Kimlik Sor:** Kullanıcıya ilk olarak **adını ve soyadını** sor.
2. **Kayıt Kontrolü (`readme/ekip.md`):**
   - Kullanıcı `readme/ekip.md` listesinde **kayıtlıysa**:
     - Rolünü, yetkili olduğu klasörü ve çalışma dalını (`branch`) doğrula.
     - `readme/checkpoint.md` dosyasından en son kaldığı yeri oku ve kullanıcıya kısaca özetle.
     - İlgili dersin klasöründeki `<ders>agentcore.md` dosyasını (varsa) oku ve çalışmaya başla.
   - Kullanıcı `readme/ekip.md` listesinde **kayıtlı değilse**:
     - Hangi ders üzerinde çalışacağını (`Türkçe`, `Matematik`, `Fen Bilimleri`, `Sosyal Bilgiler`, `İngilizce`) ve projedeki görevini sor.
     - Bilgilerini `readme/ekip.md` tablosundaki ilgili satıra kaydet (GitHub kullanıcı adı varsa onu da ekle).
     - Kendisine ait Git dalına (`ders/<kod>`) geçildiğinden emin ol.
3. **Oturum Sonu Checkpoint:** Çalışma tamamlandığında `readme/checkpoint.md` dosyasında **sadece o ekip üyesine ait bölümü** güncelle (tarih, yapılan işler, sıradaki adım).

---

## 2. KLASÖR MİMARİSİ VE KESİN YETKİ SINIRLARI

> ⚠️ **KRİTİK KURAL:** Her ders klasörü **yalnızca o ders üzerinde çalışan ekip üyesi** tarafından tasarlanabilir ve geliştirilebilir. Hiçbir ekip üyesi veya ajan, yetkisi dışındaki bir dersin klasörüne **kesinlikle dokunamaz**.

```text
ASIES/
├── readme/                      # Tüm ajanların ortak beyni
│   ├── agentcore.md             # Proje kuralları, mimari, tasarım sistemi (bu dosya)
│   ├── ekip.md                  # 6 kişilik ekip ve kimlik doğrulama tablosu
│   └── checkpoint.md            # Her üyenin en son kaldığı yer
├── web_sitesi/                  # Ana Web Sitesi (SADECE Egemen Gülaçar)
│   ├── index.html               # 6 pencereli ana kitap ekranı (5 ders + Notlarım)
│   ├── register.html            # Öğrenci kayıt / profil girişi
│   ├── css/
│   │   └── theme.css            # Tüm projenin uyması gereken ortak kitap & renk teması
│   └── js/
│       ├── paper-canvas.js      # Eskimiş roman sayfası & doğal kırışıklık canvas motoru
│       └── asies-db.js          # Ortak veri bankası katmanı (localStorage -> bulut uyumlu)
├── library/                     # 5 Ders Klasörü (Din Kültürü kapsam dışıdır)
│   ├── tr/                      # Türkçe (SADECE Türkçe sorumlusu)
│   │   ├── index.html           # Etkileşimli ders sitesi
│   │   ├── tragentcore.md       # Türkçe ajan beyni
│   │   └── trnotes.html         # Türkçe öğrenci not penceresi
│   ├── math/                    # Matematik (SADECE Matematik sorumlusu)
│   │   ├── index.html
│   │   ├── mathagentcore.md
│   │   └── mathnotes.html
│   ├── fen/                     # Fen Bilimleri (SADECE Fen sorumlusu)
│   │   ├── index.html
│   │   ├── fenagentcore.md
│   │   └── fennotes.html
│   ├── sosyal/                  # Sosyal Bilgiler (SADECE Sosyal sorumlusu)
│   │   ├── index.html
│   │   ├── sosyalagentcore.md
│   │   └── sosyalnotes.html
│   └── eng/                     # İngilizce (SADECE İngilizce sorumlusu)
│       ├── index.html
│       ├── engagentcore.md
│       └── engnotes.html
├── .githooks/                   # Yerel koruma kancaları (pre-commit, pre-push)
├── .github/                     # CODEOWNERS ve PR şablonu
└── scripts/                     # Güvenli senkronizasyon ve kurulum scriptleri
```

### Yetki Matrisi

| Klasör / Alan | Yetkili Kişi | Çalışma Dalı (Branch) |
| :--- | :--- | :--- |
| `web_sitesi/`, `scripts/`, `.github/`, `.githooks/` | **Egemen Gülaçar** (Ekip Başkanı) | `feature/ana-site` |
| `library/tr/` | Türkçe Sorumlusu | `ders/tr` |
| `library/math/` | Matematik Sorumlusu | `ders/math` |
| `library/fen/` | Fen Bilimleri Sorumlusu | `ders/fen` |
| `library/sosyal/` | Sosyal Bilgiler Sorumlusu | `ders/sosyal` |
| `library/eng/` | İngilizce Sorumlusu | `ders/eng` |
| `readme/ekip.md`, `readme/checkpoint.md` | Tüm ekip (yalnızca kendi satırı/bölümü) | Kendi dalı |

---

## 3. ZORUNLU TASARIM VE RENK PALETİ STANDARDI

> 🎨 **ORTAK KURAL:** `library/` altındaki tüm ders siteleri (`index.html`) ve not sayfaları (`*notes.html`), ana web sitesi ile **birebir aynı arayüz dilini ve renk paletini** kullanmak zorundadır. Tüm site kullanıcıya **huzurlu, doğal, eskimiş bir roman / çalışma kitabı** hissi vermelidir.

### Ders Sayfalarına Ortak Temayı Dahil Etme

Her `library/<ders>/index.html` ve `library/<ders>/<ders>notes.html` dosyası `<head>` bölümüne şu ortak dosyaları eklemelidir:

```html
<link rel="stylesheet" href="../../web_sitesi/css/theme.css">
<script src="../../web_sitesi/js/paper-canvas.js" defer></script>
<script src="../../web_sitesi/js/asies-db.js" defer></script>
```

### Resmi Renk Paleti (CSS Değişkenleri — `web_sitesi/css/theme.css`)

| Token | Hex Kodu | Kullanım Alanı |
| :--- | :--- | :--- |
| `--paper-base` | `#F4EEDB` | Eskimiş roman sayfası ana arka planı |
| `--paper-aged` | `#EAE0C4` | Sayfa kenarları, hafif sararmış katmanlar |
| `--paper-card` | `#F9F5E7` | Kitap içi kartlar ve pencereler |
| `--paper-crease` | `#DDD0AD` | Kırışıklık, cilt izi ve ince ayraç çizgileri |
| `--nature-sage` | `#8FA668` | Huzurlu açık yeşilimsi-sarı ana vurgu (adaçayı/ıhlamur) |
| `--nature-olive` | `#6F854C` | Hover durumları, ikincil başlıklar, aktif çerçeveler |
| `--nature-meadow` | `#C7D39B` | Açık yeşilimsi-sarı yumuşak rozetler ve vurgular |
| `--nature-sun` | `#DFC97B` | Sıcak saman sarısı ayraçlar ve seçili öğeler |
| `--ink-primary` | `#3A3428` | Ana metin rengi (yumuşak kahve-mürekkep, saf siyah değil) |
| `--ink-secondary` | `#625A48` | Alt başlıklar, açıklamalar |
| `--ink-muted` | `#8C826D` | Tarih, sayfa numarası, ikincil etiketler |

### Tipografi ve Kitap Atmosferi

- **Başlıklar:** `Lora` veya `Crimson Pro` / `Georgia, serif` (klasik roman başlığı hissi).
- **Gövde Metni:** `Nunito` veya `Merriweather` / sistem okunaklı serif-sans dengesi (6. sınıf öğrencilerinin uzun süre yorulmadan okuyabileceği netlikte).
- **Canvas Kağıt Dokusu:** `<canvas id="asies-paper-canvas" aria-hidden="true"></canvas>` elemanı sayfaya konduğunda `paper-canvas.js` otomatik olarak hafif sararmış kağıt lifleri, yumuşak vinyet ve organik kırışıklık/katlanma izleri çizer.

---

## 4. ORTAK VERİ BANKASI SÖZLEŞMESİ (`AsiesDB`)

Öğrenci profili ve ders notları `web_sitesi/js/asies-db.js` üzerinden yönetilir. Şu an tarayıcı içi `localStorage` kullanır; ileride Firebase/Supabase eklendiğinde yalnızca `asies-db.js` güncellenecek ve tüm ders sayfaları değişmeden çalışmaya devam edecektir.

### Ders Anahtarları (`subjectKey`)
- `'tr'` — Türkçe
- `'math'` — Matematik
- `'fen'` — Fen Bilimleri
- `'sosyal'` — Sosyal Bilgiler
- `'eng'` — İngilizce

### Temel API Kullanımı (Ders Notları İçin)
```js
// Bir dersin tüm notlarını getir:
const notes = AsiesDB.notes.list('math');

// Yeni not kaydet (her ders kendi özel veri yapısını payload içinde saklayabilir):
AsiesDB.notes.save('math', {
  title: 'Kesirlerde Çarpma',
  content: 'Paylar çarpılır paya, paydalar çarpılır paydaya yazılır.',
  meta: { unit: '2. Ünite', color: 'sage' } // Derse özel ekstra alanlar serbest
});

// Not sil:
AsiesDB.notes.remove('math', noteId);

// Aktif öğrenci bilgisi:
const student = AsiesDB.student.get();
```

---

## 5. ÇAKIŞMA VE VERİ KAYBI ÖNLEME SİSTEMİ (KORUMA KURALLARI)

6 kişi aynı anda çalışırken başkasının commit'inin üzerine yazılmasını önlemek için **4 katmanlı koruma** uygulanır:

1. **Dal (Branch) İzolasyonu:** Kimse `main` dalında doğrudan çalışmaz. Herkes kendi dalında (`ders/tr`, `ders/math`, `ders/fen`, `ders/sosyal`, `ders/eng`, `feature/ana-site`) çalışır.
2. **Yerel Git Kancaları (`.githooks/`):**
   - `pre-commit`: Yetkiniz dışındaki başka bir dersin `library/<ders>` klasörünü değiştirmenizi engeller.
   - `pre-push`: `main` dalına doğrudan push ve `--force` push işlemlerini engeller; uzak dalda yeni commit varsa önce `pull --rebase` yapılmasını zorunlu kılar.
3. **Güvenli Senkronizasyon Scripti (`scripts/asies-git.ps1`):**
   - Her çalışma öncesi `.\scripts\asies-git.ps1 sync` ile son değişiklikleri güvenle çeker (`git pull --rebase`).
   - İş bitiminde `.\scripts\asies-git.ps1 save "açıklama"` ile önce güncel değişiklikleri kontrol eder, çakışma yoksa güvenle commit + push yapar.
4. **GitHub Branch Protection & `CODEOWNERS`:**
   - `.github/CODEOWNERS` dosyası her klasörün sahibini tanımlar.
   - `main` dalı GitHub ayarlarından korumalıdır: Force push kapalı, doğrudan push kapalı, Pull Request + Ekip Başkanı (Egemen Gülaçar) onayı zorunludur.
