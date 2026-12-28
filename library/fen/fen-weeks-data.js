/**
 * ASIES — 6. Sınıf Fen Bilimleri 36 Haftalık Yıllık Plan Veri Bankası (MEB 2025–2026 TYMM 7 Ünite)
 * 1. Dönem:
 *   - 1. Ünite: Güneş Sistemi ve Tutulmalar (Hafta 1–4)
 *   - 2. Ünite: Kuvvetin Etkisinde Hareket (Hafta 5–9)
 *   - 3. Ünite: Canlılarda Sistemler (Hafta 10–14)
 *   - 4. Ünite: Işığın Yansıması ve Renkler (Hafta 15–18)
 * 2. Dönem:
 *   - 5. Ünite: Maddenin Ayırt Edici Özellikleri (Hafta 19–25)
 *   - 6. Ünite: Elektriğin İletimi ve Direnç (Hafta 26–30)
 *   - 7. Ünite: Sürdürülebilir Yaşam ve Etkileşim (Hafta 31–36)
 *
 * Adım 1 (Hafta 1–9): Tam MEB 2025 derin konu kartları, Köprü İstasyonu, Çağını Aşanlar,
 * 6 çevirmeli bilgi kartı ve TAM 10 soru (4 mcq + 2 tf + 2 fill + 2 match).
 */
(function (global) {
  'use strict';

  const FEN_UNITS = [
    { id: 'u1', number: 1, title: 'Güneş Sistemi ve Tutulmalar', weeks: [1, 4] },
    { id: 'u2', number: 2, title: 'Kuvvetin Etkisinde Hareket', weeks: [5, 9] },
    { id: 'u3', number: 3, title: 'Canlılarda Sistemler', weeks: [10, 14] },
    { id: 'u4', number: 4, title: 'Işığın Yansıması ve Renkler', weeks: [15, 18] },
    { id: 'u5', number: 5, title: 'Maddenin Ayırt Edici Özellikleri', weeks: [19, 25] },
    { id: 'u6', number: 6, title: 'Elektriğin İletimi ve Direnç', weeks: [26, 30] },
    { id: 'u7', number: 7, title: 'Sürdürülebilir Yaşam ve Etkileşim', weeks: [31, 36] }
  ];

  const FEN_HOLIDAYS = [
    { afterWeek: 9, label: '1. Dönem Ara Tatili', dates: '16–20 Kasım 2026' },
    { afterWeek: 18, label: 'Yarıyıl Tatili', dates: '25 Ocak–5 Şubat 2027' },
    { afterWeek: 22, label: '2. Dönem Ara Tatili & Ramazan Bayramı', dates: '8–12 Mart 2027' },
    { afterWeek: 31, label: 'Kurban Bayramı Tatili', dates: '16–19 Mayıs 2027' }
  ];

  // 1. Haftanın "%25 Geçmiş Haftayı Hatırla" adımı için 5. Sınıf Fen Hazırlık / Isınma Kartları
  const FEN_WARMUP_CARDS = [
    { front: '5. Sınıf Hatırlatma: Güneş, Dünya ve Ay’ın şekli nasıldır?', back: 'Üçü de küresel (küreye benzer) şekildedir.', detail: 'En büyük Güneş, sonra Dünya, en küçük ise Ay’dır.' },
    { front: '5. Sınıf Hatırlatma: Işık saydam olmayan bir engelle karşılaşınca ne oluşur?', back: 'Engelin arkasında tam gölge oluşur.', detail: 'Çünkü ışık her yöne doğrusal (düz çizgiler hâlinde) yayılır.' },
    { front: '5. Sınıf Hatırlatma: Ay kendi ışığını mı üretir?', back: 'Hayır, doğal bir ışık kaynağı değildir.', detail: 'Ay, Güneş’ten aldığı ışığı yansıttığı için gökyüzünde parlak görünür.' },
    { front: '5. Sınıf Hatırlatma: Kuvvet hangi araçla ölçülür ve birimi nedir?', back: 'Dinamometre ile ölçülür; birimi Newton (N)’dur.', detail: 'Dinamometrenin içinde esnek bir sarmal yay bulunur.' },
    { front: '5. Sınıf Hatırlatma: Dünya kendi ekseni etrafında ve Güneş etrafında ne yapar?', back: 'Kendi etrafında 24 saatte döner, Güneş etrafında 1 yılda dolanır.', detail: 'Dönme hareketi gece-gündüzü, dolanma hareketi yılı oluşturur.' }
  ];

  const FEN_WEEKS = [
    // ==================== 1. ÜNİTE: GÜNEŞ SİSTEMİ VE TUTULMALAR (Hafta 1–4) ====================
    {
      week: 1, term: 1, dateRange: '14–18 Eylül', unitId: 'u1', unitName: '1. Ünite: Güneş Sistemi ve Tutulmalar',
      topic: 'Güneş Sistemindeki Gezegenler — Karasal ve Gazsal', rich: true,
      outcomes: [{ code: 'FB.6.1.1', text: 'Güneş sistemindeki gezegenleri niteliklerine göre sınıflandırabilme' }],
      summary: 'Güneş sisteminde Güneş’in çevresinde eliptik yörüngelerde dolanan 8 gezegeni Güneş’e uzaklık sırasına, iç (karasal) ve dış (gazsal) yapılarına, uydu ve halka özelliklerine göre keşfediyoruz.',
      sections: [
        {
          title: '1. Güneş Sistemi ve Gezegen Sıralaması',
          text: 'Güneş sistemi; merkezde orta büyüklükte bir yıldız olan Güneş ile onun çekim kuvveti sayesinde belirli yörüngelerde dolanan 8 gezegen, uydular, asteroitler ve kuyruklu yıldızlardan oluşur.',
          bullets: [
            'Güneş’e en yakından en uzağa 8 gezegen: 1. Merkür, 2. Venüs, 3. Dünya, 4. Mars, 5. Jüpiter, 6. Satürn, 7. Uranüs, 8. Neptün.',
            'Gezegenler kendi ışıklarını üretmez; Güneş’ten aldıkları ışığı yansıtarak parlarlar.',
            'Gezegenlerin tamamı Güneş etrafında saat yönünün tersi (Batı’dan Doğu’ya) yönünde dolanır.'
          ]
        },
        {
          title: '2. İç (Karasal) ve Dış (Gazsal) Gezegenler',
          text: 'Mars ile Jüpiter arasındaki Asteroit Kuşağı, gezegenleri iki büyük aileye ayırır:',
          bullets: [
            'İç (Karasal) Gezegenler (Merkür, Venüs, Dünya, Mars): Yüzeyleri sert kaya ve metallerden oluşur; küçük yapılıdırlar ve HİÇBİRİNİN halkası yoktur.',
            'Dış (Gazsal) Gezegenler (Jüpiter, Satürn, Uranüs, Neptün): Dev gaz küreleridir; TAMAMININ hem halkası hem de çok sayıda doğal uydusu vardır.',
            'Uydu kuralı: Merkür ve Venüs’ün uydusu YOKTUR; Dünya’nın 1 (Ay), Mars’ın 2 uydusu vardır.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Gece Gökyüzünde Yıldız ile Gezegeni Nasıl Ayırırız?',
        text: 'Açık bir gecede gökyüzüne baktığında yıldızlar çok uzak oldukları için titreşerek (göz kırpar gibi) parlar. Venüs (“Çoban Yıldızı”) veya Jüpiter gibi parlak gezegenler ise daha sabit, kesintisiz bir ışıkla görünür!'
      },
      causes: [
        { cause: 'Güneş’e yakın bölgedeki yüksek sıcaklık', process: 'Hafif gazların tutulmasını zorlaştırır; kaya ve metaller yoğunlaşır.', effect: 'İlk 4 gezegen (Merkür, Venüs, Dünya, Mars) karasal, küçük ve halkasızdır.' },
        { cause: 'Venüs’ün çok yoğun karbondioksit (CO₂) atmosferi', process: 'Güneş’ten gelen ısıyı kalın sera tabakası gibi hapseder.', effect: 'Merkür 1. sırada olmasına rağmen Güneş sisteminin en sıcak gezegeni Venüs’tür.' },
        { cause: 'Mars yüzeyindeki yoğun demir oksit (pas) mineralleri', process: 'Güneş ışığını kızıl-turuncu tonlarda yansıtır.', effect: 'Mars gökyüzünde “Kızıl Gezegen” olarak bilinir.' }
      ],
      qa: [
        { q: 'Merkür Güneş’e en yakın gezegen olmasına rağmen neden en sıcak gezegen Venüs’tür?', a: 'Merkür’ün ısıyı tutacak kalın bir atmosferi yoktur. Venüs’ün çok yoğun CO₂ atmosferi ise güçlü sera etkisi yaparak sıcaklığı 460 °C üzerine çıkarır.' },
        { q: 'Halkası olan ve olmayan gezegenleri nasıl kolayca hatırlarım?', a: 'Asteroit Kuşağı’ndan önceki 4 karasal gezegende halka YOK; kuşaktan sonraki 4 gazsal gezegenin tamamında halka VARDIR!' }
      ],
      scientists: [
        { name: 'Prof. Dr. Dilhan Eryurt (1926–2012)', era: 'Çağını Aşanlar • Türk Astrofizikçi', note: 'NASA’da Güneş’in evrimi üzerine yaptığı araştırmalarla Apollo 11 görevine ışık tuttu ve NASA Apollo Başarı Ödülü’nü kazandı.' }
      ],
      flashcards: [
        { front: 'Güneş’e yakından uzağa 8 gezegenin sırası nedir?', back: 'Merkür, Venüs, Dünya, Mars, Jüpiter, Satürn, Uranüs, Neptün', detail: 'İlk 4 gezegen karasal, son 4 gezegen gazsaldır.' },
        { front: 'İç (Karasal) Gezegenlerin ortak özellikleri nelerdir?', back: 'Kayalık yüzeyli, küçük ve halkasızdırlar.', detail: 'Merkür, Venüs, Dünya ve Mars bu gruptadır.' },
        { front: 'Dış (Gazsal) Gezegenlerin ortak özellikleri nelerdir?', back: 'Gaz yapılı, büyük, halkalı ve çok uyduludurlar.', detail: 'Jüpiter, Satürn, Uranüs ve Neptün bu gruptadır.' },
        { front: 'Doğal uydusu OLMAYAN iki gezegen hangileridir?', back: 'Merkür ve Venüs', detail: 'Dünya’nın 1 (Ay), Mars’ın 2 doğal uydusu vardır.' },
        { front: 'Güneş sisteminin en sıcak gezegeni hangisidir ve neden?', back: 'Venüs (yoğun CO₂ atmosferinin sera etkisi nedeniyle)', detail: 'Merkür’den daha uzakta olmasına rağmen daha sıcaktır.' },
        { front: 'Canlı yaşamı bilinen tek gezegen ve Kızıl Gezegen hangileridir?', back: 'Yaşam: Dünya (3. sıra) • Kızıl Gezegen: Mars (4. sıra)', detail: 'Her ikisi de karasal gezegendir ve halkasızdır.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Aşağıdakilerden hangisi iç (karasal) gezegenlerden biri DEĞİLDİR?', options: ['Merkür', 'Venüs', 'Mars', 'Uranüs'], answer: 3, hints: ['İç gezegenler Güneş’e en yakın ilk 4 gezegendir.', 'Asteroit Kuşağı’nın dışındaki gazsal gezegeni bul.'], explain: 'Uranüs, Asteroit Kuşağı’nın dışında kalan bir gazsal gezegendir.' },
        { type: 'mcq', q: 'Hangi gezegen çiftinin doğal uydusu YOKTUR?', options: ['Dünya ve Mars', 'Merkür ve Venüs', 'Jüpiter ve Satürn', 'Uranüs ve Neptün'], answer: 1, hints: ['Güneş’e en yakın ilk iki gezegeni düşün.', 'Dünya’nın uydusu Ay’dır, o yüzden Dünya elenir.'], explain: 'Merkür ve Venüs’ün doğal uydusu yoktur.' },
        { type: 'mcq', q: 'Güneş’e en yakın 1. gezegen Merkür olmasına rağmen en sıcak gezegenin Venüs olmasının nedeni nedir?', options: ['Venüs’ün halkası olması', 'Venüs’ün yoğun CO₂ atmosferiyle sera etkisi oluşturması', 'Venüs’ün kendi ışığını üretmesi', 'Merkür’ün buzdan oluşması'], answer: 1, hints: ['Venüs’ün kalın atmosferi ısıyı nasıl etkiler?', 'Sera etkisi sıcaklığı yükseltir.'], explain: 'Venüs’ün yoğun karbondioksit atmosferi ısıyı hapsederek onu en sıcak gezegen yapar.' },
        { type: 'mcq', q: 'Güneş’e en uzak (8. sıra) gezegen hangisidir?', options: ['Satürn', 'Uranüs', 'Neptün', 'Jüpiter'], answer: 2, hints: ['Dış gezegenlerin en sonuncusudur.', 'Sıralama: Jüpiter – Satürn – Uranüs – ...'], explain: 'Neptün, Güneş’e en uzak 8. gezegendir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Dış (gazsal) gezegenlerin tamamının hem halkası hem de doğal uydusu vardır.', answer: true, hints: ['Jüpiter, Satürn, Uranüs ve Neptün’ün ortak özelliklerini hatırla.', 'Karasallarda halka yokken gazsalların hepsinde vardır.'], explain: 'Doğru! Jüpiter, Satürn, Uranüs ve Neptün’ün tamamı halkalı ve çok uyduludur.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Gezegenler yıldızlar gibi kendi ısı ve ışıklarını üretirler.', answer: false, hints: ['Güneş bir yıldızdır, Dünya ise bir gezegendir.', 'Gezegenler ışığı üretir mi yoksa yansıtır mı?'], explain: 'Yanlış! Gezegenler kendi ışıklarını üretmez; Güneş’ten aldıkları ışığı yansıtırlar.' },
        { type: 'fill', q: 'Yüzeyindeki demir oksit nedeniyle “Kızıl Gezegen” olarak adlandırılan 4. gezegen ______ gezegenidir.', accepted: ['Mars'], placeholder: 'Gezegen adını yaz...', hints: ['Dünya’dan hemen sonra gelen karasal gezegendir.', '"M" harfi ile başlar.'], explain: '4. sıradaki Mars, kızıl rengi nedeniyle Kızıl Gezegen olarak bilinir.' },
        { type: 'fill', q: 'İç (karasal) gezegenler ile dış (gazsal) gezegenler arasında kalan kayaç bölgesine ______ Kuşağı denir.', accepted: ['Asteroit', 'Asteroid', 'Asteroit Kuşağı'], placeholder: 'Tek kelime yaz...', hints: ['Mars ile Jüpiter arasındadır.', '"A" harfi ile başlar.'], explain: 'Mars ve Jüpiter arasında Asteroit Kuşağı bulunur.' },
        { type: 'match', q: 'Gezegenleri Güneş’e uzaklık sıralarıyla eşleştir:', pairs: [{ left: 'Merkür', right: '1. Sıra (En yakın)' }, { left: 'Dünya', right: '3. Sıra (Yaşam olan)' }, { left: 'Jüpiter', right: '5. Sıra (İlk gazsal)' }, { left: 'Neptün', right: '8. Sıra (En uzak)' }], hints: ['Merkür 1., Neptün 8. sıradadır.', 'Dünya 3., Jüpiter 5. sıradadır.'], explain: 'Sıralama Merkür (1) → Venüs (2) → Dünya (3) → Mars (4) → Jüpiter (5) → Satürn (6) → Uranüs (7) → Neptün (8) şeklindedir.' },
        { type: 'match', q: 'Gezegen gruplarını temel özellikleriyle eşleştir:', pairs: [{ left: 'Karasal Gezegenler', right: 'Kayalık yapılı ve halkasız ilk 4 gezegen' }, { left: 'Gazsal Gezegenler', right: 'Halkalı ve çok uydulu son 4 gezegen' }, { left: 'Venüs', right: 'Yoğun sera etkisiyle en sıcak gezegen' }, { left: 'Satürn', right: 'Halkaları en belirgin gazsal gezegen' }], hints: ['İlk 4 karasal, son 4 gazsaldır.', 'En belirgin halkalı gezegen Satürn’dür.'], explain: 'Karasal ve gazsal gezegenler yapı, halka ve sıcaklık bakımından belirgin biçimde ayrılır.' }
      ]
    },
    {
      week: 2, term: 1, dateRange: '21–25 Eylül', unitId: 'u1', unitName: '1. Ünite: Güneş Sistemi ve Tutulmalar',
      topic: 'Gezegenlerin Sınıflandırılması, Hacim Sıralaması ve Asteroit/Meteor/Meteorit', rich: true,
      outcomes: [
        { code: 'FB.6.1.1', text: 'Güneş sistemindeki gezegenleri hacim ve yapı niteliklerine göre sınıflandırabilme' },
        { code: 'FB.6.1.2', text: 'Güneş sistemi ile ilgili bilimsel model oluşturabilme' }
      ],
      summary: 'Gezegenleri hacimce büyükten küçüğe sıralıyor (Jüpiter 1. → Merkür 8.), MEB 2025 kitabındaki top modellemesini (Cenk ve Ayperi modeli) kuruyor ve Gök Taşı → Meteor → Meteorit → Meteor Çukuru yolculuğunu inceliyoruz.',
      sections: [
        {
          title: '1. Hacimce Büyükten Küçüğe Gezegen Sıralaması',
          text: 'Gezegenlerin Güneş’e uzaklık sırası ile büyüklük (hacim) sırası birbirinden farklıdır:',
          bullets: [
            'Büyükten küçüğe: 1. Jüpiter > 2. Satürn > 3. Uranüs > 4. Neptün > 5. Dünya > 6. Venüs > 7. Mars > 8. Merkür.',
            'Halkası olmayan en büyük gezegen Dünya (5.), en küçük gazsal gezegen Neptün (4.), tüm sistemin en küçük gezegeni Merkür (8.)’dür.',
            'Cenk ve Ayperi’nin MEB Modeli: Güneş dev bir plaj topuyla; Jüpiter basketbol topu, Satürn futbol topu, Uranüs tenis topu, Neptün pinpon topu, Dünya misket, Merkür ise mercimek tanesiyle modellenebilir.'
          ]
        },
        {
          title: '2. Asteroit Kuşağı, Gök Taşı, Meteor ve Meteorit',
          text: 'Uzayda yalnızca gezegenler değil, Mars ile Jüpiter arasındaki Asteroit Kuşağı’nda milyonlarca kaya ve metal parçası da bulunur.',
          bullets: [
            'Gök Taşı: Asteroit veya kuyruklu yıldızlardan kopup uzayda dolaşan kaya/metal parçalarıdır.',
            'Meteor: Dünya atmosferine girip hava sürtünmesiyle akkor hâle gelerek gökyüzünde ışık izi (“yıldız kayması”) bırakan gök taşıdır.',
            'Meteorit: Atmosferde tamamen yanmayıp yeryüzüne düşen kalıntıdır. Düştüğü yerde açtığı çukura Meteor Çukuru denir.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: 30 Ekim 1989 Sivas Yıldızeli Meteoriti',
        text: 'MEB 2025 ders kitabında da yer alan 30 Ekim 1989 olayında Sivas’ın Yıldızeli ilçesine düşen meteorit, gök taşlarının atmosferi aşarak yeryüzüne ulaşabildiğinin ülkemizdeki önemli bilimsel kanıtlarından biridir!'
      },
      causes: [
        { cause: 'Gök taşının Dünya atmosferine çok yüksek hızla girmesi', process: 'Hava tanecikleriyle şiddetli sürtünme oluşur ve taş aşırı ısınır.', effect: 'Gökyüzünde parlak bir ışık çizgisi (meteor / halk arasında “yıldız kayması”) görülür.' },
        { cause: 'Büyük bir meteorun atmosferde tamamen buharlaşamaması', process: 'Kalan katı kaya/metal kütlesi yer çekimiyle yeryüzüne çarpar.', effect: 'Yere düşen parça meteorit adını alır ve çarpma noktasında meteor çukuru oluşur.' }
      ],
      qa: [
        { q: '“Yıldız kayması” olayında gerçekten bir yıldız mı kayar?', a: 'Hayır! Yıldızlar çok büyük ve çok uzaktır. Gördüğümüz parlak iz, Dünya atmosferine girip sürtünmeyle yanan küçük bir gök taşının (meteor) ışığıdır.' },
        { q: 'Dünya hacimce kaçıncı sıradadır ve hangi gezegenle neredeyse aynı büyüklüktedir?', a: 'Dünya hacimce 5. sıradadır; 6. sıradaki Venüs Dünya’ya çok yakın büyüklükte olduğu için “Dünya’nın ikizi” olarak da anılır.' }
      ],
      scientists: [
        { name: 'Takıyyüddin (1526–1585)', era: 'Çağını Aşanlar • İstanbul Rasathanesi', note: 'İstanbul Rasathanesi’nde gezegenlerin konumlarını ve kuyruklu yıldız geçişlerini hassas gözlem araçları ve mekanik astronomi saatleriyle kaydetti.' }
      ],
      flashcards: [
        { front: 'Gezegenlerin büyükten küçüğe HACİM sıralaması nedir?', back: 'Jüpiter > Satürn > Uranüs > Neptün > Dünya > Venüs > Mars > Merkür', detail: '4 gazsal gezegen her zaman 4 karasal gezegenden daha büyüktür.' },
        { front: 'Halkası olmayan en büyük gezegen hangisidir?', back: 'Dünya (hacimce 5. sırada)', detail: 'Karasal gezegenlerin en büyüğü Dünya, en küçüğü Merkür’dür.' },
        { front: 'Gazsal gezegenlerin en büyüğü ve en küçüğü hangileridir?', back: 'En büyük: Jüpiter (1.) • En küçük gazsal: Neptün (4.)', detail: 'Neptün en küçük gazsal olsa da Dünya’dan çok daha büyüktür.' },
        { front: 'Gök Taşı ile Meteor arasındaki fark nedir?', back: 'Uzayda dolaşan gök taşı, atmosfere girip ışık izi bırakan meteordur.', detail: 'Halk arasında meteor olayına “yıldız kayması” denir.' },
        { front: 'Meteorit nedir? Türkiye’den MEB örneği nedir?', back: 'Atmosferde yanmayıp yere düşen parçadır (30 Ekim 1989 Sivas Yıldızeli).', detail: 'Büyük meteoritlerin yere çarpınca açtığı çukura meteor çukuru denir.' },
        { front: 'Ölçekli top modelinde Basketbol, Futbol, Tenis ve Pinpon topları hangi gezegenleri temsil eder?', back: 'Basketbol: Jüpiter • Futbol: Satürn • Tenis: Uranüs • Pinpon: Neptün', detail: 'Hacim sırasına (1 → 2 → 3 → 4) göre büyükten küçüğe eşleştirilir.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Gezegenlerin büyükten küçüğe hacim sıralamasında 5. ve 6. sırada hangi gezegenler yer alır?', options: ['Neptün ve Dünya', 'Dünya ve Venüs', 'Venüs ve Mars', 'Mars ve Merkür'], answer: 1, hints: ['İlk 4 sıra gazsal gezegenlerindir.', 'Karasal gezegenlerin en büyüğü Dünya, hemen ardından Venüs gelir.'], explain: 'Hacim sıralamasında 5. Dünya, 6. Venüs, 7. Mars ve 8. Merkür’dür.' },
        { type: 'mcq', q: 'Aşağıdakilerden hangisi en küçük GAZSAL gezegendir?', options: ['Merkür', 'Mars', 'Uranüs', 'Neptün'], answer: 3, hints: ['Karasal gezegenleri (Merkür, Mars) ele.', 'Jüpiter (1), Satürn (2), Uranüs (3) ve Neptün (4) arasından en küçüğünü seç.'], explain: 'Neptün hacimce 4. sıradadır ve gazsal gezegenlerin en küçüğüdür.' },
        { type: 'mcq', q: 'Gök taşının Dünya atmosferine girip sürtünmeyle yanarak gökyüzünde ışık izi bırakması olayına ne ad verilir?', options: ['Asteroit', 'Meteor', 'Tutulma', 'Uydu'], answer: 1, hints: ['Halk arasında “yıldız kayması” diye bilinir.', 'Yere düşmeden önce havada parlayan aşamadır.'], explain: 'Atmosferde sürtünmeyle parlayıp ışık izi bırakan gök taşına meteor denir.' },
        { type: 'mcq', q: 'Cenk ve Ayperi’nin Güneş Sistemi modelinde Jüpiter için basketbol topu kullanılırsa, en küçük gezegen Merkür için aşağıdakilerden hangisi en uygundur?', options: ['Futbol topu', 'Tenis topu', 'Mercimek tanesi', 'Plaj topu'], answer: 2, hints: ['Merkür hacimce 8. sıradadır (en küçük).', 'Seçeneklerdeki en küçük nesneyi bul.'], explain: 'Merkür sistemin en küçük gezegeni olduğundan modelde mercimek tanesi gibi en küçük nesneyle gösterilir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Halk arasında “yıldız kayması” olarak bilinen olay aslında gerçek yıldızların yer değiştirmesidir.', answer: false, hints: ['Gökyüzünde çizgi hâlinde parlayan şey yıldız mı yoksa gök taşı mı?', 'Atmosfere giren meteorları hatırla.'], explain: 'Yanlış! Yıldız kayması, Dünya atmosferine girip sürtünmeyle parlayan meteorların oluşturduğu ışık izidir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Dış (gazsal) gezegenlerin her biri, iç (karasal) gezegenlerin tamamından hacimce daha büyüktür.', answer: true, hints: ['Hacim sıralaması: Jüpiter, Satürn, Uranüs, Neptün > Dünya, Venüs, Mars, Merkür.', 'En küçük gazsal (Neptün) bile en büyük karasaldan (Dünya) büyüktür.'], explain: 'Doğru! Hacimce ilk 4 sıra tamamen gazsal gezegenlere, son 4 sıra karasal gezegenlere aittir.' },
        { type: 'fill', q: 'Atmosferde tamamen yanmayıp yeryüzüne düşen gök taşı kalıntısına ______ denir.', accepted: ['Meteorit', 'Gök taşı', 'Göktaşı'], placeholder: 'Kavramı yaz...', hints: ['30 Ekim 1989’da Sivas Yıldızeli’ne düşen parça buna örnektir.', '"Meteor" kelimesinin sonuna "-it" ekle!'], explain: 'Yeryüzüne ulaşan gök taşı kalıntısına meteorit adı verilir.' },
        { type: 'fill', q: 'Güneş sistemindeki gezegenler arasında hacimce en büyük (1. sıra) gezegen ______ gezegenidir.', accepted: ['Jüpiter', 'Jupiter'], placeholder: 'Gezegen adını yaz...', hints: ['Asteroit Kuşağı’ndan hemen sonra gelen dev gezegendir.', '"J" harfi ile başlar.'], explain: 'Jüpiter hacimce Güneş sisteminin 1. (en büyük) gezegenidir.' },
        { type: 'match', q: 'Gök taşı yolculuğu kavramlarını doğru aşamalarıyla eşleştir:', pairs: [{ left: 'Asteroit', right: 'Mars–Jüpiter kuşağındaki kaya ve metal parçaları' }, { left: 'Meteor', right: 'Atmosferde sürtünmeyle ışık izi bırakan parça' }, { left: 'Meteorit', right: 'Yeryüzüne ulaşan gök taşı kalıntısı' }, { left: 'Meteor Çukuru', right: 'Meteoritin yere çarpmasıyla oluşan çukur' }], hints: ['Uzayda → Atmosferde → Yerde → Çukur sırasını takip et.', 'Sivas Yıldızeli örneği meteorittir.'], explain: 'Gök taşları bulundukları yere ve geçirdikleri sürece göre farklı bilimsel isimler alır.' },
        { type: 'match', q: 'Gezegenleri hacim sıralarıyla eşleştir:', pairs: [{ left: 'Satürn', right: 'Hacimce 2. sırada' }, { left: 'Uranüs', right: 'Hacimce 3. sırada' }, { left: 'Dünya', right: 'Hacimce 5. sırada' }, { left: 'Merkür', right: 'Hacimce 8. (en küçük)' }], hints: ['Jüpiter 1., Satürn 2., Uranüs 3., Neptün 4. sıradadır.', 'Dünya karasalların en büyüğü (5.), Merkür en küçüğüdür (8.).'], explain: 'Hacim sıralaması Jüpiter(1), Satürn(2), Uranüs(3), Neptün(4), Dünya(5), Venüs(6), Mars(7), Merkür(8) şeklindedir.' }
      ]
    },
    {
      week: 3, term: 1, dateRange: '28 Eylül–2 Ekim', unitId: 'u1', unitName: '1. Ünite: Güneş Sistemi ve Tutulmalar',
      topic: 'Güneş ve Ay Tutulmaları', rich: true,
      outcomes: [
        { code: 'FB.6.1.3', text: 'Güneş ve Ay tutulması ile ilgili bilimsel çıkarım yapabilme' },
        { code: 'FB.6.1.4', text: 'Güneş ve Ay tutulması ile ilgili bilimsel model oluşturabilme' }
      ],
      summary: 'Işığın doğrusal yayılması sonucunda oluşan Güneş ve Ay tutulmalarını gök cismi dizilimi, evre, vakit, süre, izlenme alanı, gözlem güvenliği ve Ay’ın 5° yörünge eğikliği bakımından derinlemesine karşılaştırıyoruz.',
      sections: [
        {
          title: '1. Güneş Tutulması (Güneş — Ay — Dünya)',
          text: 'Ay, Yeni Ay evresinde Güneş ile Dünya’nın tam arasına girdiğinde Ay’ın karanlık gölge konisi Dünya yüzeyinde dar bir şeride düşer.',
          bullets: [
            'Gündüz vakti gerçekleşir, birkaç dakika gibi KISA sürer ve Dünya’da yalnızca DAR bir alandan izlenir.',
            'Güvenlik Kuralı: Çıplak gözle veya sıradan güneş gözlüğüyle ASLA bakılmamalı; özel filtreli Güneş tutulma gözlüğü kullanılmalıdır.',
            'Türkiye Tarihi: 29 Mart 2006 tarihinde ülkemizden tam Güneş tutulması izlendi; bir sonraki tam Güneş tutulması 30 Nisan 2060’ta yaşanacak!'
          ]
        },
        {
          title: '2. Ay Tutulması (Güneş — Dünya — Ay) ve 5° Yörünge Eğikliği',
          text: 'Dünya, Dolunay evresinde Güneş ile Ay’ın arasına girdiğinde Dünya’nın geniş gölgesi Ay’ı örter.',
          bullets: [
            'Gece vakti gerçekleşir, Dünya’nın gölgesi büyük olduğu için daha UZUN sürer (saatlerce) ve gece olan GENİŞ bir alandan çıplak gözle güvenle izlenir.',
            'Neden her ay tutulma olmaz? Ay’ın Dünya etrafındaki yörünge düzlemi yaklaşık 5° eğiktir; bu nedenle çoğu Yeni Ay ve Dolunay’da gölge diğer gök cisminin üstünden veya altından geçer.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Evde 25 Kuruş ve 1 TL ile Güneş Tutulması',
        text: 'Ay’ın çapı Güneş’ten yaklaşık 400 kat küçüktür ama Ay Dünya’ya Güneş’ten yaklaşık 400 kat daha yakındır! Tek gözünle (Dünya) kol boyu uzaktaki 1 TL’ye (Güneş) bakarken 25 kuruşu (Ay) gözüne yaklaştırdığında küçük paranın büyük parayı tamamen örttüğünü göreceksin.'
      },
      causes: [
        { cause: 'Işığın doğrusal yayılması ve saydam olmayan gök cisimleri', process: 'Güneş ışığının önüne geçen Ay veya Dünya arkasında karanlık gölge konisi oluşturur.', effect: 'Üç gök cismi aynı doğrultuda hizalandığında Güneş veya Ay tutulması gerçekleşir.' },
        { cause: 'Dünya’nın çapının Ay’dan çok daha büyük olması', process: 'Dünya’nın gölge konisi Ay’ın gölge konisinden çok daha geniştir.', effect: 'Ay tutulması Güneş tutulmasına göre daha uzun sürer ve daha geniş bölgeden izlenir.' },
        { cause: 'Ay’ın yörünge düzleminin ~5° eğik olması', process: 'Her Yeni Ay ve Dolunay’da Güneş, Dünya ve Ay tam aynı doğruya gelmez.', effect: 'Her ay tutulma gerçekleşmez.' }
      ],
      qa: [
        { q: 'Güneş tutulması sırasında gündüz vakti hava neden aniden kararır ve serinler?', a: 'Ay, Güneş ışınlarının Dünya’nın dar bir bölgesine ulaşmasını geçici olarak engellediği için o bölgede birkaç dakikalığına alacakaranlık yaşanır.' },
        { q: 'Ay tutulmasında Ay neden tamamen kaybolmak yerine kızıl-bakır görünür?', a: 'Dünya atmosferi mavi ışığı saçar, kırmızı dalga boylu ışığı kırarak Ay yüzeyine ulaştırır.' }
      ],
      scientists: [
        { name: 'Bettânî (858–929)', era: 'Çağını Aşanlar • Tutulma Hesaplamaları', note: 'Güneş ve Ay tutulmalarının oluşum zamanlarını yüzyıllar öncesinden yüksek doğrulukla hesaplayarak astronomi tabloları hazırladı.' }
      ],
      flashcards: [
        { front: 'Tutulmalar ışığın hangi temel özelliğinin kanıtıdır?', back: 'Işığın doğrusal yayılmasının', detail: 'Saydam olmayan gök cisimleri doğrusal yayılan ışığı keserek gölge konisi oluşturur.' },
        { front: 'Güneş Tutulmasının 4 temel özelliği nedir?', back: 'Güneş–Ay–Dünya • Yeni Ay • Gündüz • Dar alan ve kısa süre', detail: 'İzlerken mutlaka özel filtreli tutulma gözlüğü kullanılmalıdır.' },
        { front: 'Ay Tutulmasının 4 temel özelliği nedir?', back: 'Güneş–Dünya–Ay • Dolunay • Gece • Geniş alan ve uzun süre', detail: 'Çıplak gözle güvenle izlenebilir.' },
        { front: 'Neden her Yeni Ay ve her Dolunay’da tutulma gerçekleşmez?', back: 'Ay’ın yörünge düzlemi Dünya’nınkine göre ~5° eğiktir.', detail: 'Bu eğiklik yüzünden gölgeler çoğu ay üstten veya alttan geçer.' },
        { front: 'Madeni para modelinde 1 TL, 25 kuruş ve tek göz neyi temsil eder?', back: '1 TL = Güneş • 25 kuruş = Ay • Tek göz = Dünya', detail: 'Yakındaki küçük cismin uzaktaki büyük cismi nasıl örttüğünü kanıtlar.' },
        { front: 'Türkiye’den izlenen son tam Güneş tutulması ve bir sonraki tarih nedir?', back: '29 Mart 2006 ve bir sonraki 30 Nisan 2060', detail: 'Güneş tutulması dar bir şeritten izlendiği için aynı bölgede nadir görülür.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Güneş tutulması sırasında gök cisimlerinin dizilişi ve Ay’ın evresi aşağıdakilerden hangisidir?', options: ['Güneş – Dünya – Ay / Dolunay', 'Güneş – Ay – Dünya / Yeni Ay', 'Dünya – Güneş – Ay / İlk Dördün', 'Güneş – Ay – Dünya / Son Dördün'], answer: 1, hints: ['Güneş ışığını Dünya’ya ulaşmadan kesen cisim Ay’dır.', 'Ay Güneş’le Dünya arasındayken hangi evrededir?'], explain: 'Güneş tutulmasında dizilim Güneş – Ay – Dünya, evre ise Yeni Ay’dır.' },
        { type: 'mcq', q: 'Ay tutulmasının Güneş tutulmasına göre daha uzun sürmesinin ve daha geniş alandan izlenmesinin temel nedeni nedir?', options: ['Ay’ın Dünya’dan büyük olması', 'Dünya’nın gölge konisinin Ay’ınkinden çok daha geniş olması', 'Ay tutulmasının gündüz gerçekleşmesi', 'Güneş’in gece sönmesi'], answer: 1, hints: ['Dünya mı daha büyük yoksa Ay mı?', 'Büyük cismin gölgesi de geniştir.'], explain: 'Dünya Ay’dan çok daha büyük olduğu için gölge konisi geniştir; bu da Ay tutulmasını uzun ve geniş alanda izlenebilir yapar.' },
        { type: 'mcq', q: 'Her ay Yeni Ay ve Dolunay evreleri yaşandığı hâlde neden her ay tutulma olmaz?', options: ['Ay’ın yörünge düzleminin yaklaşık 5° eğik olması', 'Bulutların gölgeyi engellemesi', 'Dünya’nın her ay hız değiştirmesi', 'Ay’ın bazı aylar kaybolması'], answer: 0, hints: ['20 saniyelik tutulma animasyonunun 4. aşamasını hatırla.', 'Gölge diğer cismin biraz üstünden veya altından geçer.'], explain: 'Ay’ın ~5°’lik yörünge eğikliği nedeniyle üç gök cismi her ay aynı doğrultuya gelmez.' },
        { type: 'mcq', q: 'Evde 25 kuruş, 1 TL ve tek göz ile yapılan Güneş tutulması modelinde 25 kuruş hangi gök cismini temsil eder?', options: ['Güneş', 'Dünya', 'Ay', 'Jüpiter'], answer: 2, hints: ['Gözümüze en yakın tuttuğumuz küçük para hangisidir?', '1 TL büyük olduğu için Güneş’tir.'], explain: 'Modelde tek göz Dünya, uzaktaki 1 TL Güneş, göze yakın 25 kuruş ise Ay’ı temsil eder.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Ay tutulması gece gerçekleştiği için çıplak gözle güvenle izlenebilir, özel filtreli gözlük gerekmez.', answer: true, hints: ['Hangi tutulmada doğrudan Güneş’e bakılır?', 'Ay kendi ışığını üreten yakıcı bir kaynak değildir.'], explain: 'Doğru! Özel filtreli gözlük Güneş tutulması için şarttır; Ay tutulması çıplak gözle güvenle izlenir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Tutulma olayları ışığın kırılması özelliğinin en önemli kanıtıdır.', answer: false, hints: ['Tam gölge oluşumu ışığın hangi özelliğiyle açıklanır?', 'Işık düz çizgiler hâlinde yayılır.'], explain: 'Yanlış! Tutulmalar, ışığın doğrusal yayıldığının ve gölge oluşturduğunun kanıtıdır.' },
        { type: 'fill', q: 'Güneş, Dünya ve Ay’ın bu sırayla hizalandığı ve Ay’ın Dünya’nın gölgesinde kaldığı tutulmaya ______ Tutulması denir.', accepted: ['Ay', 'Ay Tutulması'], placeholder: 'Tek kelime yaz...', hints: ['Gölgede kalan gök cisminin adını taşır.', 'Dolunay evresinde gece olur.'], explain: 'Dünya’nın gölgesi Ay’ı örttüğünde Ay Tutulması gerçekleşir.' },
        { type: 'fill', q: 'Güneş tutulmasına doğrudan çıplak gözle bakmak retinaya zarar verir; bu nedenle mutlaka özel filtreli ______ gözlüğü kullanılmalıdır.', accepted: ['tutulma', 'Güneş tutulma', 'filtreli'], placeholder: 'Kelimeyi yaz...', hints: ['Sıradan güneş gözlüğü yeterli değildir.', 'Olayın adını taşıyan özel gözlük!'], explain: 'Güneş tutulması yalnızca özel filtreli tutulma gözlüğü ile izlenmelidir.' },
        { type: 'match', q: 'Güneş Tutulması ve Ay Tutulması özelliklerini eşleştir:', pairs: [{ left: 'Yeni Ay evresi • Gündüz', right: 'Güneş Tutulması' }, { left: 'Dolunay evresi • Gece', right: 'Ay Tutulması' }, { left: 'Dar alan • Kısa süre • Filtreli gözlük', right: 'Güneş Tutulması (Gözlem)' }, { left: 'Geniş alan • Uzun süre • Çıplak gözle', right: 'Ay Tutulması (Gözlem)' }], hints: ['Gündüz ve dar alan Güneş tutulmasına aittir.', 'Gece ve geniş alan Ay tutulmasına aittir.'], explain: 'İki tutulma türü evre, vakit, süre, alan ve güvenlik kuralları açısından tamamen farklıdır.' },
        { type: 'match', q: '3 Cisimli Tutulma Modeli malzemelerini gök cisimleriyle eşleştir:', pairs: [{ left: 'El Feneri', right: 'Güneş (Işık kaynağı)' }, { left: 'Plaj Topu', right: 'Dünya (Büyük gezegen)' }, { left: 'Tenis Topu', right: 'Ay (Küçük uydu)' }, { left: '5° Eğik Hiza', right: 'Tutulma oluşmayan durum' }], hints: ['Işık kaynağı el feneridir.', 'Dünya Ay’dan büyük olduğu için plaj topudur.'], explain: 'El feneri Güneş’i, plaj topu Dünya’yı, tenis topu ise Ay’ı temsil eder.' }
      ]
    },
    {
      week: 4, term: 1, dateRange: '5–9 Ekim', unitId: 'u1', unitName: '1. Ünite: Güneş Sistemi ve Tutulmalar',
      topic: 'Ay’ın Evreleri, Tutulmalarla İlişkisi ve 1. Ünite Tekrarı', rich: true,
      outcomes: [
        { code: 'FB.6.1.3', text: 'Ay’ın evreleri ile Güneş ve Ay tutulmaları arasındaki ilişkiyi açıklayabilme' },
        { code: 'FB.6.1.4', text: '1. Ünite bilimsel modellerini ve gök bilimcilerin katkılarını değerlendirebilme' }
      ],
      summary: 'Ay’ın Dünya etrafındaki ~29,5 günlük dolanması sırasında oluşan 4 ana evreyi (Yeni Ay, İlk Dördün, Dolunay, Son Dördün) ve ara evreleri (Hilal, Şişkin Ay) tutulma hizalarıyla ilişkilendirip 1. Üniteyi Çağını Aşanlar bilginleriyle pekiştiriyoruz.',
      sections: [
        {
          title: '1. Ay’ın 4 Ana Evresi ve Ara Evreleri',
          text: 'Ay’ın Güneş’e bakan yarısı uzayda her zaman aydınlıktır; fakat Ay Dünya etrafında dolandıkça Dünya’dan gördüğümüz aydınlık kısım değişir:',
          bullets: [
            '0° — Yeni Ay: Ay Güneş ile Dünya arasındadır (karanlık yüzü bize bakar). Güneş Tutulması yalnız bu evrede olabilir!',
            '90° — İlk Dördün: Dünya’dan Ay’ın sağ yarısı (D harfi) aydınlık görünür; hizasız olduğu için tutulma olmaz.',
            '180° — Dolunay: Dünya Güneş ile Ay arasındadır (tam daire parlak). Ay Tutulması yalnız bu evrede olabilir!',
            '270° — Son Dördün: Ay’ın sol yarısı (ters D) aydınlık görünür. Ana evreler arasında Hilal ve Şişkin Ay ara evreleri görülür.'
          ]
        },
        {
          title: '2. Çağını Aşanlar — Gök Bilimine Yön Veren Bilginler',
          text: 'MEB 2025 1. Ünite kapsamında gök cisimlerini ve tutulmaları yüzyıllar boyunca araştıran bilim insanlarını tanıyoruz:',
          bullets: [
            'Bettânî (858–929): Güneş ve Ay tutulmalarını hassas hesapladı, yıl uzunluğunu dakik biçimde belirledi.',
            'Zerkâle (1029–1087): Evrensel usturlabı geliştirdi, gezegen yörüngelerine dair önemli hesaplamalar yaptı.',
            'Takıyyüddin (1526–1585): İstanbul Rasathanesi’ni kurdu, mekanik astronomi saatleriyle gök olaylarını ölçtü.',
            'Prof. Dr. Dilhan Eryurt (1926–2012): NASA’da Güneş’in evrimi üzerine çığır açan çalışmalar yaparak Apollo Başarı Ödülü aldı.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: İlk Dördün ile Son Dördünü Gökyüzünde Tek Bakışta Ayırmak',
        text: 'Kuzey Yarım Küre’de (Türkiye’de) gökyüzüne baktığında Ay’ın aydınlık kısmı düz bir “D” harfine benziyorsa İlk Dördün, ters bir “D” harfine benziyorsa Son Dördün evresindedir!'
      },
      causes: [
        { cause: 'Ay’ın Dünya etrafında ~29,5 günde dolanması', process: 'Güneş ışığını alan yarım kürenin Dünya’ya dönük oranı her gün değişir.', effect: 'Dünya’dan bakıldığında Yeni Ay → Hilal → İlk Dördün → Şişkin Ay → Dolunay → Son Dördün evreleri gözlenir.' },
        { cause: 'İlk Dördün (90°) ve Son Dördün (270°) konumları', process: 'Güneş, Dünya ve Ay dik açı (90°) oluşturur; aynı doğrultuda değillerdir.', effect: 'Dördün evrelerinde hiçbir zaman Güneş veya Ay tutulması gerçekleşmez.' }
      ],
      qa: [
        { q: 'Ay’ın iki ana evresi arasında yaklaşık kaç gün geçer?', a: 'Yaklaşık 1 hafta (7 gün) geçer; Yeni Ay’dan tekrar Yeni Ay’a tam döngü yaklaşık 29,5 gündür.' },
        { q: 'Tutulmalar hangi iki ana evrede gerçekleşebilir?', a: 'Güneş tutulması yalnızca 0° (Yeni Ay), Ay tutulması yalnızca 180° (Dolunay) evresinde gerçekleşebilir.' }
      ],
      scientists: [
        { name: 'Bettânî (858–929)', era: 'Çağını Aşanlar • Tutulmalar', note: 'Güneş ve Ay tutulmalarını hesaplayan öncü gök bilimci.' },
        { name: 'Zerkâle (1029–1087)', era: 'Çağını Aşanlar • Usturlap', note: 'Evrensel usturlap ve yörünge hesaplamalarıyla astronomiyi ilerletti.' },
        { name: 'Takıyyüddin (1526–1585)', era: 'Çağını Aşanlar • Rasathane', note: 'İstanbul Rasathanesi’nin kurucusu, hassas gözlem araçları geliştiricisi.' },
        { name: 'Prof. Dr. Dilhan Eryurt (1926–2012)', era: 'Çağını Aşanlar • NASA', note: 'Güneş’in evrimi çalışmalarıyla NASA Apollo Başarı Ödülü sahibi Türk astrofizikçi.' }
      ],
      flashcards: [
        { front: 'Ay’ın 4 ana evresi sırasıyla hangileridir?', back: 'Yeni Ay (0°) → İlk Dördün (90°) → Dolunay (180°) → Son Dördün (270°)', detail: 'Her iki ana evre arasında yaklaşık 1 hafta geçer.' },
        { front: 'Ay’ın ara evreleri nelerdir?', back: 'Hilal ve Şişkin Ay', detail: 'Yeni Ay–Dördün arasında Hilal, Dördün–Dolunay arasında Şişkin Ay görülür.' },
        { front: '0° ve 180° konumlarının tutulmalarla ilişkisi nedir?', back: '0° (Yeni Ay) → Güneş Tutulması • 180° (Dolunay) → Ay Tutulması', detail: '90° ve 270° dördün evrelerinde tutulma olmaz.' },
        { front: 'Türkiye’den bakıldığında İlk Dördün hangi harfe benzer?', back: 'Düz “D” harfine (sağ yarısı aydınlık)', detail: 'Son Dördün ise ters “D” (sol yarısı aydınlık) görünür.' },
        { front: 'Evrensel usturlabı geliştirip yörünge hesapları yapan bilgin kimdir?', back: 'Zerkâle', detail: 'Endülüs’te gök bilimine yön veren Çağını Aşanlar bilginidir.' },
        { front: 'İstanbul Rasathanesi’ni kuran ve Güneş’in evrimini araştıran iki bilgin kimdir?', back: 'Takıyyüddin (Rasathane) ve Dilhan Eryurt (Güneş’in evrimi)', detail: 'MEB 2025 1. Ünite “Çağını Aşanlar” bilim insanlarıdır.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Ay, Dünya etrafındaki yörüngesinde 90° konumundayken (İlk Dördün) aşağıdakilerden hangisi doğrudur?', options: ['Güneş tutulması gerçekleşir', 'Ay tutulması gerçekleşir', 'Sağ yarısı D şeklinde aydınlık görünür ve tutulma olmaz', 'Ay tamamen karanlık görünür'], answer: 2, hints: ['90° konumunda Güneş–Dünya–Ay aynı hizada değildir.', 'İlk Dördün’de Ay’ın sağ yarısı aydınlıktır.'], explain: 'İlk Dördün’de Ay D harfi şeklinde görünür ve hizasız olduğu için tutulma olmaz.' },
        { type: 'mcq', q: 'Ay’ın iki ana evresi arasında yaklaşık ne kadar zaman geçer?', options: ['1 gün', '1 hafta (yaklaşık 7 gün)', '1 ay', '1 yıl'], answer: 1, hints: ['4 ana evre toplam ~29,5 gün sürer.', '29,5 ÷ 4 yaklaşık kaç gündür?'], explain: 'Ay’ın 4 ana evresi arasında yaklaşık 1 hafta (7 gün) geçer.' },
        { type: 'mcq', q: 'NASA’da Güneş’in evrimi üzerine yaptığı çalışmalarla Apollo Başarı Ödülü alan Türk astrofizikçi kimdir?', options: ['Takıyyüddin', 'Zerkâle', 'Prof. Dr. Dilhan Eryurt', 'Bettânî'], answer: 2, hints: ['1969 Apollo 11 projesinde görev alan Türk bilim kadınıdır.', 'Çağını Aşanlar kartlarını hatırla.'], explain: 'Prof. Dr. Dilhan Eryurt, Güneş’in evrimi üzerine çalışmalarıyla NASA Apollo Başarı Ödülü’nü almıştır.' },
        { type: 'mcq', q: 'Dolunay ile İlk Dördün evreleri arasında Ay hangi ara evrede görünür?', options: ['Hilal', 'Şişkin Ay', 'Yeni Ay', 'Güneş Tutulması'], answer: 1, hints: ['Yarıdan fazlası aydınlık olan evredir.', 'İlk Dördün (%50) ile Dolunay (%100) arasındadır.'], explain: 'İlk Dördün ile Dolunay arasında Ay’ın yarıdan fazlası aydınlıktır; buna Şişkin Ay denir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Ay’ın uzayda Güneş’e bakan yarısı her zaman aydınlıktır; evreler Dünya’dan bakış açımızın değişmesiyle oluşur.', answer: true, hints: ['Simülatördeki sol (uzay) ve sağ (Dünya) panellerini karşılaştır.', 'Ay’ın Güneş’e dönük tarafı sürekli ışık alır.'], explain: 'Doğru! Uzayda Ay’ın Güneş’e bakan yarısı daima aydınlıktır; Dünya’dan gördüğümüz aydınlık oranı konumla değişir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Son Dördün evresinde Ay tutulması gerçekleşebilir.', answer: false, hints: ['Ay tutulması yalnızca hangi evrede olur?', 'Son Dördün 270° konumundadır.'], explain: 'Yanlış! Ay tutulması yalnızca 180° (Dolunay) evresinde gerçekleşebilir.' },
        { type: 'fill', q: 'Ay’ın Dünya’dan bakıldığında tüm diskinin parlak göründüğü 180° konumundaki ana evresine ______ denir.', accepted: ['Dolunay'], placeholder: 'Ana evreyi yaz...', hints: ['Ay tutulmasının gerçekleştiği evredir.', '"D" harfi ile başlar.'], explain: '180° konumundaki tam parlak evre Dolunay’dır.' },
        { type: 'fill', q: 'İstanbul Rasathanesi’ni kurarak hassas astronomi gözlemleri yapan Türk-İslam bilgini ______’dir.', accepted: ['Takıyyüddin', 'Takiyyuddin', 'Takiyuddin', 'Takıyyüddin Mehmet'], placeholder: 'Bilginin adını yaz...', hints: ['Çağını Aşanlar bölümünde 1526–1585 yılları arasında yaşamış bilgindir.', '"T" harfi ile başlar.'], explain: 'Takıyyüddin, İstanbul Rasathanesi’ni kuran ünlü gök bilimcidir.' },
        { type: 'match', q: 'Ay’ın yörünge açılarını ana evreleriyle eşleştir:', pairs: [{ left: '0° Konumu', right: 'Yeni Ay (Güneş Tutulması hizası)' }, { left: '90° Konumu', right: 'İlk Dördün (Düz D)' }, { left: '180° Konumu', right: 'Dolunay (Ay Tutulması hizası)' }, { left: '270° Konumu', right: 'Son Dördün (Ters D)' }], hints: ['0° Yeni Ay, 180° Dolunay’dır.', '90° İlk Dördün, 270° Son Dördün’dür.'], explain: 'Ay’ın 0°, 90°, 180° ve 270° konumları 4 ana evreyi oluşturur.' },
        { type: 'match', q: 'Çağını Aşanlar bilginlerini katkılarıyla eşleştir:', pairs: [{ left: 'Bettânî', right: 'Güneş ve Ay tutulmalarının hassas hesaplanması' }, { left: 'Zerkâle', right: 'Evrensel usturlap ve yörünge hesapları' }, { left: 'Takıyyüddin', right: 'İstanbul Rasathanesi ve mekanik astronomi saatleri' }, { left: 'Dilhan Eryurt', right: 'NASA’da Güneş’in evrimi araştırmaları' }], hints: ['Usturlap → Zerkâle, Rasathane → Takıyyüddin.', 'NASA → Dilhan Eryurt, tutulma tabloları → Bettânî.'], explain: 'Dört bilgin de Güneş Sistemi ve tutulmalar alanına kalıcı bilimsel miras bırakmıştır.' }
      ]
    },

    // ==================== 2. ÜNİTE: KUVVETİN ETKİSİNDE HAREKET (Hafta 5–9) ====================
    {
      week: 5, term: 1, dateRange: '12–16 Ekim', unitId: 'u2', unitName: '2. Ünite: Kuvvetin Etkisinde Hareket',
      topic: 'Kuvvetin Özellikleri — Büyüklük, Yön, Doğrultu, Uygulama Noktası', rich: true,
      outcomes: [{ code: 'FB.6.2.1', text: 'Kuvveti büyüklüğü, yönü, doğrultusu ve uygulama noktası ile vektörel olarak gösterebilme' }],
      summary: 'Kuvvetin cisimleri hareket ettiren, durduran, yönünü veya şeklini değiştiren bir etki olduğunu; her kuvvetin 4 temel özelliğini (uygulama noktası, doğrultu, yön, büyüklük) ve kare birimlendirmeyle vektör çizimini öğreniyoruz.',
      sections: [
        {
          title: '1. Kuvvetin 4 Temel Özelliği',
          text: 'Kuvvet yönlü (vektörel) bir büyüklüktür; dinamometre ile ölçülür, birimi Newton (N)’dur ve yönlendirilmiş bir ok (vektör) ile gösterilir:',
          bullets: [
            'Uygulama Noktası: Kuvvetin cisme etki etmeye başladığı (okun başlangıç) noktasıdır.',
            'Doğrultu: Kuvvetin üzerinde bulunduğu sonsuz çizgidir (Örn: Doğu–Batı doğrultusu veya Kuzey–Güney doğrultusu).',
            'Yön: Doğrultu üzerindeki iki uçtan okun gösterdiği taraftır (Örn: Doğu, Batı, Kuzey veya Güney).',
            'Büyüklük (Şiddet): Okun uzunluğuyla orantılı Newton değeridir (Örn: 1 kare = 1 N ise 5 karelik ok = 5 N).'
          ]
        },
        {
          title: '2. Doğrultu ile Yön Arasındaki Kritik Fark',
          text: 'Öğrencilerin en çok karıştırdığı iki kavramı netleştirelim:',
          bullets: [
            'Doğrultu her zaman İKİ yönü birden içerir (Örn: Doğu–Batı doğrultusu, Kuzey–Güney doğrultusu).',
            'Yön ise tek bir tarafı belirtir (Örn: Yalnızca Doğu veya yalnızca Batı).',
            'Biri Doğu’ya, diğeri Batı’ya bakan iki kuvvetin DOĞRULTULARI AYNI (Doğu–Batı), YÖNLERİ ZITTIR!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Alışveriş Arabasını İterken Kuvvetin 4 Özelliği',
        text: 'Markette alışveriş arabasının tutma kolundan (uygulama noktası) koridor boyunca (doğrultu) ileri doğru (yön) 15 N’luk itme (büyüklük) uyguladığında aslında her gün kuvvet vektörü kullanıyorsun!'
      },
      causes: [
        { cause: 'Kuvvet okunun uzunluğunun 2 katına çıkarılması', process: 'Aynı ölçekli kareli zeminde ok 2 kat fazla birim kaplar.', effect: 'Kuvvetin büyüklüğü (Newton değeri) 2 katına çıkar.' },
        { cause: 'Aynı yatay eksende biri sağa diğeri sola bakan iki ok', process: 'İkisi de aynı Doğu–Batı çizgisi üzerindedir ama uçları ters taraftadır.', effect: 'İki kuvvet aynı doğrultulu fakat zıt yönlüdür.' }
      ],
      qa: [
        { q: 'Kuzey yönündeki 4 N kuvvet ile Güney yönündeki 4 N kuvvet eşit kuvvetler midir?', a: 'Hayır! Büyüklükleri (4 N) ve doğrultuları (Kuzey–Güney) aynı olsa da yönleri zıt olduğu için eşit kuvvet değillerdir.' },
        { q: '1 kare = 2 N ölçeğinde 12 N’luk bir kuvvet kaç kare uzunluğunda çizilir?', a: '12 ÷ 2 = 6 kare uzunluğunda ok çizilir.' }
      ],
      scientists: [
        { name: 'Sir Isaac Newton (1643–1727)', era: 'Çağını Aşanlar • Kuvvet ve Hareket', note: 'Kuvvet ve hareket yasalarını ortaya koyarak mekanik biliminin temellerini attı; kuvvet birimine onun onuruna Newton (N) adı verildi.' }
      ],
      flashcards: [
        { front: 'Kuvvetin 4 temel özelliği nelerdir?', back: 'Uygulama noktası, Doğrultu, Yön ve Büyüklük', detail: 'Kuvvet bu 4 özellikle birlikte yönlü bir ok (vektör) olarak çizilir.' },
        { front: 'Kuvvet hangi araçla ölçülür ve birimi nedir?', back: 'Dinamometre ile ölçülür; birimi Newton (N)’dur.', detail: 'Kuvvet genellikle F harfi ile sembolize edilir.' },
        { front: 'Doğrultu ile Yön arasındaki fark nedir?', back: 'Doğrultu çizginin tamamı (Doğu–Batı), yön ise tek ucu (Doğu)’dur.', detail: 'Doğu ve Batı yönleri aynı doğrultudadır ama zıt yönlüdür.' },
        { front: '1 kare = 3 N ölçeğinde 15 N’luk kuvvet kaç kare çizilir?', back: '5 kare uzunluğunda', detail: '15 N ÷ 3 N/kare = 5 kare.' },
        { front: 'Uygulama noktası nedir?', back: 'Kuvvetin cisme etki etmeye başladığı başlangıç noktasıdır.', detail: 'Vektör okunun kuyruk ucudur.' },
        { front: 'Aynı doğrultuda ama zıt yönlü iki kuvvete örnek ver:', back: 'Kuzey 8 N ve Güney 5 N (veya Doğu 10 N ve Batı 6 N)', detail: 'Doğrultuları ortak, ok uçları ters yöndedir.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Aşağıdakilerden hangisi bir kuvvetin 4 temel özelliğinden biri DEĞİLDİR?', options: ['Doğrultu', 'Yön', 'Büyüklük', 'Sıcaklık'], answer: 3, hints: ['Kuvvet okunu çizerken hangi 4 bilgiye bakarız?', 'Termometreyle ölçülen kavramı ele.'], explain: 'Kuvvetin 4 özelliği uygulama noktası, doğrultu, yön ve büyüklüktür; sıcaklık değildir.' },
        { type: 'mcq', q: 'Bir cisme Doğu yönünde 10 N ve Batı yönünde 10 N iki kuvvet etki ediyor. Bu iki kuvvet için hangisi doğrudur?', options: ['Yönleri aynıdır', 'Doğrultuları aynı, yönleri zıttır', 'Doğrultuları farklıdır', 'Büyüklükleri farklıdır'], answer: 1, hints: ['Doğu ve Batı aynı yatay çizgi üzerindedir.', 'Ok uçları ters yönlere bakar.'], explain: 'Doğu ve Batı aynı doğrultuda (Doğu–Batı) fakat zıt yönlerdedir.' },
        { type: 'mcq', q: 'Her 1 karenin 2 N’u temsil ettiği kareli kâğıtta, 14 N büyüklüğündeki kuvvet oku kaç kare uzunluğunda çizilir?', options: ['5 kare', '7 kare', '12 kare', '28 kare'], answer: 1, hints: ['Toplam Newton değerini 1 karenin değerine böl.', '14 ÷ 2 = ?'], explain: '14 N ÷ 2 N/kare = 7 kare uzunluğunda çizilir.' },
        { type: 'mcq', q: 'Aşağıdakilerden hangisi bir DOĞRULTU ifadesidir?', options: ['Yalnızca Doğu', 'Yalnızca Kuzey', 'Kuzey – Güney', '10 Newton'], answer: 2, hints: ['Doğrultu iki zıt yönü birlikte adlandırır.', 'Tek yön belirten şıkları ele.'], explain: 'Kuzey – Güney iki yönü kapsayan bir doğrultu ifadesidir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Kuzey yönünde 6 N kuvvet ile Doğu yönünde 6 N kuvvetin doğrultuları aynıdır.', answer: false, hints: ['Kuzey düşey eksende, Doğu yatay eksendedir.', 'Düşey ve yatay doğrultular farklıdır.'], explain: 'Yanlış! Kuzey (Kuzey–Güney doğrultusu) ile Doğu (Doğu–Batı doğrultusu) farklı doğrultulardadır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Kuvvetin büyüklüğü arttıkça onu gösteren okun uzunluğu da aynı oranda artar.', answer: true, hints: ['1 kare = 1 N ise 8 N mu daha uzun çizilir 3 N mu?', 'Ok uzunluğu kuvvetin şiddetiyle doğru orantılıdır.'], explain: 'Doğru! Vektör okunun boyu kuvvetin büyüklüğü ile doğru orantılıdır.' },
        { type: 'fill', q: 'Kuvvetin büyüklüğünü ölçen yaylı araca ______ denir.', accepted: ['Dinamometre'], placeholder: 'Ölçüm aracını yaz...', hints: ['İçinde esnek sarmal yay bulunur.', '"D" harfi ile başlar.'], explain: 'Kuvvet dinamometre ile ölçülür.' },
        { type: 'fill', q: 'Uluslararası sistemde kuvvetin birimi ______ (N) olarak ifade edilir.', accepted: ['Newton', 'N'], placeholder: 'Birimi yaz...', hints: ['Sembolü büyük "N" harfidir.', 'Ünlü İngiliz fizikçinin soyadıdır.'], explain: 'Kuvvet birimi Newton (N)’dur.' },
        { type: 'match', q: 'Kuvvet okunun bölümlerini anlamlarıyla eşleştir:', pairs: [{ left: 'Okun başlangıç noktası', right: 'Uygulama noktası' }, { left: 'Okun bulunduğu eksen (D–B / K–G)', right: 'Doğrultu' }, { left: 'Okun sivri ucunun baktığı taraf', right: 'Yön' }, { left: 'Okun kare sayısı / boyu', right: 'Büyüklük (Newton)' }], hints: ['Ok ucu yönü, ok boyu büyüklüğü gösterir.', 'Eksen çizgisi doğrultudur.'], explain: 'Kuvvet vektörünün her parçası kuvvetin dört temel özelliğinden birini temsil eder.' },
        { type: 'match', q: 'Verilen kuvvet çiftlerini ilişkileriyle eşleştir:', pairs: [{ left: 'Doğu 5 N ve Doğu 9 N', right: 'Aynı doğrultu, aynı yön' }, { left: 'Kuzey 7 N ve Güney 7 N', right: 'Aynı doğrultu, zıt yön, eşit büyüklük' }, { left: 'Kuzey 4 N ve Doğu 4 N', right: 'Farklı doğrultu, eşit büyüklük' }, { left: '1 kare = 5 N iken 3 kare ok', right: '15 N büyüklük' }], hints: ['Kuzey–Doğu farklı doğrultulardır.', '3 × 5 = 15 N eder.'], explain: 'Kuvvetler karşılaştırılırken doğrultu, yön ve büyüklük ayrı ayrı kontrol edilir.' }
      ]
    },
    {
      week: 6, term: 1, dateRange: '19–23 Ekim', unitId: 'u2', unitName: '2. Ünite: Kuvvetin Etkisinde Hareket',
      topic: 'Bileşke Kuvvet — Aynı ve Zıt Yönlü Kuvvetler', rich: true,
      outcomes: [{ code: 'FB.6.2.1', text: 'Bir cisme etki eden aynı doğrultudaki kuvvetler arasındaki ilişkileri açıklayarak bileşke kuvveti yapılandırabilme' }],
      summary: 'Bir cisme birden fazla kuvvet etki ettiğinde hepsinin etkisini tek başına yapan Bileşke Kuvveti (Net Kuvvet, R) hem aynı yönlü (toplama) hem de zıt yönlü (çıkarma) durumlarda hesaplayıp Halat Çekme Laboratuvarında gözlemliyoruz.',
      sections: [
        {
          title: '1. Aynı Yönlü Kuvvetlerin Bileşkesi (Toplanır)',
          text: 'Aynı doğrultuda ve aynı yönde etki eden kuvvetler birbirini destekler:',
          bullets: [
            'Büyüklük: Kuvvetler toplanır → R = F₁ + F₂ (+ F₃ ...).',
            'Yön: Bileşke kuvvetin yönü uygulanan kuvvetlerle AYNI yöndedir.',
            'Örnek: Bir sandığı Doğu yönünde Elif (5 N) ve Kerem (10 N) birlikte iterse R = 5 + 10 = 15 N (Doğu).'
          ]
        },
        {
          title: '2. Zıt Yönlü Kuvvetlerin Bileşkesi (Çıkarılır)',
          text: 'Aynı doğrultuda fakat zıt yönlerde etki eden kuvvetler birbirinin etkisini azaltır:',
          bullets: [
            'Büyüklük: Büyük kuvvetten küçük kuvvet çıkarılır → R = |F₁ − F₂|.',
            'Yön: Bileşke kuvvet daima BÜYÜK olan kuvvetin yönündedir.',
            'Eşitlik durumu: Zıt yönlü iki kuvvet eşit büyüklükteyse (Örn: Doğu 12 N ve Batı 12 N) R = 12 − 12 = 0 N olur ve halat kıpırdamaz!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Okul Bahçesindeki Halat Çekme Yarışması',
        text: 'Halat çekme yarışmasında aynı taraftaki arkadaşların kuvvetleri toplanır; iki takımın toplam kuvvetleri ise birbirinden çıkarılır. Hangi takımın toplam Newton değeri büyükse halat o tarafa doğru, kuvvet farkı (R) ne kadar büyükse o kadar hızlı kayar!'
      },
      causes: [
        { cause: 'İki öğrencinin sırayı aynı yönde itmesi', process: 'Aynı doğrultudaki aynı yönlü kuvvetler birleşerek etkilerini artırır.', effect: 'Bileşke kuvvet R = F₁ + F₂ olur ve sıra daha kolay hareket eder.' },
        { cause: 'Halat çekmede sağ takımın 25 N, sol takımın 15 N çekmesi', process: 'Zıt yönlü kuvvetler birbirinden çıkarılır (25 − 15 = 10 N).', effect: 'Bileşke kuvvet 10 N Doğu olur; ortadaki bayrak Doğu’ya doğru kayar.' }
      ],
      qa: [
        { q: 'Bir cisme 3 kuvvet etki ediyorsa (ör. Doğu 10 N, Doğu 6 N, Batı 9 N) bileşke nasıl bulunur?', a: 'Önce aynı yönlüleri topla: Doğu = 10 + 6 = 16 N. Sonra zıt yönlüden çıkar: 16 − 9 = 7 N Doğu!' },
        { q: 'Bileşke kuvvet büyüdükçe cismin hareketi nasıl etkilenir?', a: 'Halat çekme deneyindeki gibi bileşke kuvvet farkı büyüdükçe cisim o yönde daha çabuk hızlanır.' }
      ],
      scientists: [
        { name: 'Mimar Sinan (1489–1588)', era: 'Çağını Aşanlar • Kuvvet Dengesi ve Mühendislik', note: 'Süleymaniye ve Selimiye gibi dev kubbeli eserlerde taş kemer ve payandalar üzerindeki kuvvet bileşkelerini kusursuz dengeleyerek asırlardır ayakta kalan yapılar inşa etti.' }
      ],
      flashcards: [
        { front: 'Bileşke Kuvvet (Net Kuvvet, R) nedir?', back: 'Birden fazla kuvvetin etkisini tek başına yapan tek kuvvettir.', detail: 'Sembolü R harfidir; birimi Newton (N)’dur.' },
        { front: 'Aynı doğrultu ve aynı yönlü kuvvetlerin bileşkesi nasıl bulunur?', back: 'Toplanır: R = F₁ + F₂ (yönü aynı kalır).', detail: 'Örnek: Batı 8 N + Batı 12 N = 20 N Batı.' },
        { front: 'Aynı doğrultu ve zıt yönlü kuvvetlerin bileşkesi nasıl bulunur?', back: 'Büyükten küçük çıkarılır: R = |F₁ − F₂| (büyük kuvvet yönünde).', detail: 'Örnek: Doğu 18 N ve Batı 10 N → R = 8 N Doğu.' },
        { front: 'Aynı doğrultuda 3 veya daha fazla kuvvet varsa hangi sıra izlenir?', back: 'Önce aynı yönlüler toplanır, sonra iki zıt toplam birbirinden çıkarılır.', detail: 'Örnek: Doğu (5+10=15 N) ve Batı (8 N) → R = 7 N Doğu.' },
        { front: 'Halat çekmede Sol takım 20 N, Sağ takım 20 N çekerse R kaçtır?', back: 'R = 0 N (Halat hareket etmez)', detail: 'Zıt yönlü eşit kuvvetler birbirini tamamen sıfırlar.' },
        { front: 'Aynı doğrultudaki 10 N ve 6 N iki kuvvetin bileşkesi en büyük ve en küçük kaç N olabilir?', back: 'En büyük: 16 N (aynı yönlü) • En küçük: 4 N (zıt yönlü)', detail: 'Toplam maksimumu, fark ise minimumu verir.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Bir cisme Doğu yönünde 14 N ve Doğu yönünde 9 N iki kuvvet etki ediyor. Bileşke kuvvet nedir?', options: ['5 N Batı', '5 N Doğu', '23 N Doğu', '23 N Batı'], answer: 2, hints: ['İki kuvvet de aynı yönde (Doğu) etki ediyor.', 'Aynı yönlü kuvvetleri topla: 14 + 9.'], explain: 'Aynı yönlü kuvvetler toplanır: 14 + 9 = 23 N Doğu.' },
        { type: 'mcq', q: 'Halat çekme yarışmasında Sol takımda Elif (5 N) ve Zeynep (12 N), Sağ takımda Arda (15 N) ve Yusuf (8 N) vardır. Bileşke kuvvet kaç N ve hangi yöndedir?', options: ['6 N Batı', '6 N Doğu', '40 N Doğu', '0 N'], answer: 1, hints: ['Sol toplam = 5 + 12 = 17 N, Sağ toplam = 15 + 8 = 23 N.', 'Büyükten küçüğü çıkar: 23 − 17 = ?'], explain: 'Sol = 17 N Batı, Sağ = 23 N Doğu; R = 23 − 17 = 6 N Doğu olur.' },
        { type: 'mcq', q: 'Aynı doğrultudaki 12 N ve 7 N’luk iki kuvvetin oluşturabileceği en küçük bileşke kuvvet kaç Newton’dur?', options: ['19 N', '12 N', '5 N', '0 N'], answer: 2, hints: ['En küçük bileşke, kuvvetler ZIT yönlü olduğunda oluşur.', '12 − 7 işlemini yap.'], explain: 'Zıt yönlü uygulandığında R = 12 − 7 = 5 N olur.' },
        { type: 'mcq', q: 'Kuzey yönünde 18 N, Güney yönünde 8 N ve Güney yönünde 4 N kuvvetlerin etkisindeki bir kutuya etki eden bileşke kuvvet nedir?', options: ['6 N Kuzey', '6 N Güney', '30 N Kuzey', '14 N Güney'], answer: 0, hints: ['Önce Güney yönündekileri topla: 8 + 4 = 12 N.', 'Şimdi Kuzey 18 N ile Güney 12 N farkını bul.'], explain: 'Güney toplamı 12 N’dur. R = 18 − 12 = 6 N Kuzey olur.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Zıt yönlü iki kuvvetin bileşkesinin yönü her zaman küçük olan kuvvetin yönündedir.', answer: false, hints: ['Halat çekmede daha güçlü olan takım halatı nereye çeker?', 'Büyük kuvvetin dediği olur!'], explain: 'Yanlış! Zıt yönlü kuvvetlerin bileşkesi daima BÜYÜK kuvvetin yönündedir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Halat çekmede iki takımın toplam kuvveti eşitse bileşke kuvvet 0 N olur ve halat kıpırdamaz.', answer: true, hints: ['Örneğin Sol 15 N ve Sağ 15 N olduğunda 15 − 15 kaç eder?', 'Net kuvvet sıfırsa hareket başlamaz.'], explain: 'Doğru! Eşit büyüklükteki zıt kuvvetlerin farkı 0 N olduğundan halat dengede kalır.' },
        { type: 'fill', q: 'Birden fazla kuvvetin bir cisim üzerinde yaptığı etkiyi tek başına yapabilen kuvvete ______ kuvvet (R) denir.', accepted: ['Bileşke', 'Net', 'Bileşke kuvvet', 'Net kuvvet'], placeholder: 'Kavramı yaz...', hints: ['Sembolü R harfidir.', '"B" harfi ile başlayan 6. sınıf temel kavramı.'], explain: 'Birden fazla kuvvetin toplam etkisini veren tek kuvvete bileşke (net) kuvvet denir.' },
        { type: 'fill', q: 'Batı yönünde 20 N ve Doğu yönünde 13 N kuvvet etki eden cisme etki eden bileşke kuvvetin büyüklüğü ______ N’dur.', accepted: ['7', '7 N', '7N'], placeholder: 'Sayıyı yaz...', hints: ['Batı ve Doğu zıt yönlerdir.', '20 − 13 işleminin sonucunu yaz.'], explain: 'Zıt yönlü olduklarından R = 20 − 13 = 7 N (Batı) olur.' },
        { type: 'match', q: 'Verilen kuvvet düzeneklerini bileşke kuvvetleriyle eşleştir:', pairs: [{ left: 'Doğu 10 N + Doğu 15 N', right: '25 N Doğu' }, { left: 'Batı 18 N + Doğu 10 N', right: '8 N Batı' }, { left: 'Kuzey 12 N + Güney 12 N', right: '0 N (Dengede)' }, { left: 'Güney 9 N + Güney 6 N + Kuzey 5 N', right: '10 N Güney' }], hints: ['Aynı yönlüleri topla, zıt yönlüleri çıkar.', '12 − 12 = 0 N olur.'], explain: 'Her düzenekte önce aynı yönlüler toplanır, ardından zıt yönlülerin farkı alınır.' },
        { type: 'match', q: 'Halat çekme senaryolarını sonuçlarıyla eşleştir:', pairs: [{ left: 'Sol: 18 N • Sağ: 12 N', right: 'Halat 6 N Batı yönünde kayar' }, { left: 'Sol: 5 N • Sağ: 25 N', right: 'Halat 20 N Doğu yönünde hızlı kayar' }, { left: 'Sol: 15 N • Sağ: 15 N', right: 'R = 0 N, halat hareketsiz kalır' }, { left: 'Sol: 8 N + 10 N • Sağ: 12 N', right: 'Halat 6 N Batı yönünde kayar (2 kişi)' }], hints: ['Fark büyükse halat daha hızlı kayar.', 'Sol 8+10=18 N ile Sağ 12 N farkı 6 N Batı’dır.'], explain: 'Halatın hareket yönü ve hızı doğrudan iki taraf arasındaki bileşke kuvvet farkına bağlıdır.' }
      ]
    },
    {
      week: 7, term: 1, dateRange: '26–30 Ekim', unitId: 'u2', unitName: '2. Ünite: Kuvvetin Etkisinde Hareket',
      topic: 'Dengelenmiş – Dengelenmemiş Kuvvetler ve Dengeleyici Kuvvet', rich: true,
      outcomes: [{ code: 'FB.6.2.2', text: 'Dengelenmiş ve dengelenmemiş kuvvetlerin etkisi altındaki bir cismin hareketine yönelik deney yapabilme' }],
      summary: 'Bileşke kuvvetin sıfır olduğu dengelenmiş kuvvetleri (duran ve sabit süratli cisimler), sıfırdan farklı olduğu dengelenmemiş kuvvetleri (hızlanan, yavaşlayan, yön değiştiren cisimler) ve net kuvveti sıfırlayan Dengeleyici Kuvveti keşfediyoruz.',
      sections: [
        {
          title: '1. Dengelenmiş Kuvvetler (R = 0 N)',
          text: 'Bir cisme etki eden kuvvetlerin bileşkesi SIFIR (R = 0 N) ise cisim dengelenmiş kuvvetlerin etkisindedir:',
          bullets: [
            'Cisim başlangıçta DURUYORSA durmaya devam eder (Örn: Masada duran kitap, duvarda asılı tablo, tavanda asılı avize).',
            'Cisim başlangıçta HAREKETLİYSE yönünü değiştirmeden SABİT SÜRATLE hareketine devam eder (Örn: Düz rayda sabit 80 km/sa ile giden tren, sabit süratle inen paraşütçü)!'
          ]
        },
        {
          title: '2. Dengelenmemiş Kuvvetler (R ≠ 0 N) ve Dengeleyici Kuvvet',
          text: 'Bileşke kuvvet sıfırdan farklı (R ≠ 0 N) ise cisim dengelenmemiş kuvvetlerin etkisindedir ve hareket durumu değişir:',
          bullets: [
            'Cisim HIZLANIR (daldan düşen elma, kalkış yapan uçak), YAVAŞLAR (frene basan araba) veya YÖN DEĞİŞTİRİR (viraj dönen bisiklet).',
            'Dengeleyici Kuvvet: Dengelenmemiş bir sistemi dengeye getirmek için Bileşke Kuvvetle (R) AYNI büyüklükte, AYNI doğrultuda ama TAM ZIT yönde uygulanan kuvvettir!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Otobanda Sabit 90 km/sa ile Giden Otomobil',
        text: 'Birçok kişi hareket eden bir aracın mutlaka dengelenmemiş kuvvet etkisinde olduğunu sanır. Oysa düz bir yolda hız göstergesi tam 90 km/sa’te sabit duran bir arabada motorun ileri itme kuvveti ile hava/yol direnci birbirine eşittir; yani R = 0 N (Dengelenmiş Kuvvet) vardır!'
      },
      causes: [
        { cause: 'Bileşke kuvvetin sıfır olması (R = 0 N)', process: 'Cisme etki eden zıt kuvvetler birbirini tamamen nötrler.', effect: 'Duran cisim durur; hareketli cisim düz yolda sabit süratle gitmeye devam eder.' },
        { cause: 'Hareket yönüne ZIT yönde net bir kuvvet uygulanması (Örn: Fren)', process: 'Bileşke kuvvet hareketi engelleyecek yönde etki eder (R ≠ 0 N).', effect: 'Cisim yavaşlar ve durur (dengelenmemiş kuvvet).' },
        { cause: 'Bileşke kuvvete eşit büyüklükte ama zıt yönlü kuvvet eklenmesi', process: 'Yeni toplam bileşke R − R = 0 N olur.', effect: 'Cisim dengeleyici kuvvet sayesinde dengelenmiş hâle geçer.' }
      ],
      qa: [
        { q: 'Bileşke kuvveti 11 N Doğu olan bir kamyonu dengelemek için hangi kuvvet uygulanmalıdır?', a: 'Bileşkeyle aynı büyüklükte ama tam zıt yönde: 11 N Batı! Böylece 11 − 11 = 0 N olur.' },
        { q: 'Daldan kopup yere düşen elma hangi kuvvetin etkisindedir?', a: 'Yer çekimi kuvveti aşağı doğru hızlandırdığı için R ≠ 0 N yani dengelenmemiş kuvvetlerin etkisindedir.' }
      ],
      scientists: [
        { name: 'Galileo Galilei (1564–1642)', era: 'Çağını Aşanlar • Eylemsizlik ve Hareket', note: 'Düz ve sürtünmesiz bir yüzeyde hiçbir net kuvvet etki etmeyen bir cismin sabit süratle sonsuza dek hareketini koruyacağını deneyleriyle ortaya koydu.' }
      ],
      flashcards: [
        { front: 'Dengelenmiş kuvvetlerde bileşke kuvvet (R) kaçtır ve cisim ne yapar?', back: 'R = 0 N; cisim duruyorsa durur, hareketliyse sabit süratle düz gider.', detail: 'Sadece duran cisimler değil, sabit süratli cisimler de dengelenmiş kuvvet etkisindedir!' },
        { front: 'Dengelenmemiş kuvvetlerde bileşke (R) nasıldır ve cisim ne yapar?', back: 'R ≠ 0 N; cisim hızlanır, yavaşlar veya yön değiştirir.', detail: 'Örn: Daldan düşen elma, frene basan otobüs, havalanan roket.' },
        { front: 'Dengeleyici kuvvetin 3 kuralı nedir?', back: 'Bileşke kuvvetle: (1) Aynı doğrultu, (2) Eşit büyüklük, (3) ZIT yön!', detail: 'Cisme eklendiğinde net kuvveti 0 N yapar.' },
        { front: 'Düz yolda sabit 60 km/sa süratle giden otobüs hangi kuvvet etkisindedir?', back: 'Dengelenmiş kuvvetlerin (R = 0 N)', detail: 'Motorun itme kuvveti ile sürtünme/hava direnci eşittir.' },
        { front: 'Doğu 16 N ve Batı 7 N etki eden kamyonun dengeleyici kuvveti nedir?', back: '9 N Batı', detail: 'Mevcut bileşke 16 − 7 = 9 N Doğu; dengeleyici zıt yönde 9 N Batı’dır.' },
        { front: 'Frene basılıp yavaşlayan tren hangi kuvvetlerin etkisindedir?', back: 'Dengelenmemiş kuvvetlerin (R ≠ 0 N)', detail: 'Sürat değiştiği (azaldığı) için net kuvvet sıfırdan farklıdır.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Aşağıdaki durumlardan hangisi DENGELENMİŞ kuvvetlerin etkisindedir?', options: ['Daldan düşen elma', 'Frene basılıp yavaşlayan otomobil', 'Düz rayda sabit süratle giden tren', 'Pistin başında hızlanan uçak'], answer: 2, hints: ['R = 0 N olan durumu bul.', 'Sabit süratle düz giden cisimlerde net kuvvet sıfırdır.'], explain: 'Düz yolda sabit süratle giden trende net kuvvet R = 0 N yani dengelenmiş kuvvet vardır.' },
        { type: 'mcq', q: 'Bir kamyona Doğu yönünde 17 N, Batı yönünde 5 N kuvvet etki ediyor. Bu kamyonu dengeleyecek DENGELEYİCİ KUVVET nedir?', options: ['12 N Doğu', '12 N Batı', '22 N Batı', '5 N Doğu'], answer: 1, hints: ['Önce mevcut bileşkeyi bul: 17 − 5 = 12 N Doğu.', 'Dengeleyici kuvvet bileşkeye zıt yönde olmalıdır!'], explain: 'Bileşke 12 N Doğu’dur; onu sıfırlayan dengeleyici kuvvet 12 N Batı olur.' },
        { type: 'mcq', q: 'Aşağıdakilerden hangisi DENGELENMEMİŞ kuvvetlerin etkisi altında gerçekleşir?', options: ['Masada duran vazo', 'Duvarda asılı duran saat', 'Yukarı fırlatılıp yavaşlayan top', 'Düz yolda sabit süratle giden gemi'], answer: 2, hints: ['Süratin değiştiği (hızlanma veya yavaşlama) olayı seç.', 'Duran ve sabit süratli cisimler dengelenmiştir.'], explain: 'Yukarı fırlatılan top yer çekimi etkisiyle yavaşladığı için dengelenmemiş kuvvet etkisindedir.' },
        { type: 'mcq', q: 'Durmakta olan bir sandığa Batı yönünde 15 N, Doğu yönünde 15 N kuvvet aynı anda uygulanırsa sandık ne yapar?', options: ['Doğu yönünde hızlanır', 'Batı yönünde hızlanır', 'Hareketsiz kalır (R = 0 N)', 'Önce doğuya sonra batıya gider'], answer: 2, hints: ['15 − 15 işleminin sonucunu düşün.', 'Başlangıçta duran cisme R = 0 N etki ederse durumu değişmez.'], explain: 'Bileşke R = 0 N olduğundan duran sandık durmaya devam eder.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Dengelenmiş kuvvetlerin etkisindeki bir cisim kesinlikle hareketsiz (duruyor) olmalıdır.', answer: false, hints: ['Düz yolda sabit süratle giden treni hatırla!', 'R = 0 N iken hareketli cisim ne yapar?'], explain: 'Yanlış! Dengelenmiş kuvvet etkisindeki cisim duruyor olabileceği gibi sabit süratle düz yolda gidiyor da olabilir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Dengeleyici kuvvetin büyüklüğü daima bileşke kuvvetin büyüklüğüne eşittir, yönü ise zıttır.', answer: true, hints: ['Bileşkeyi tam sıfırlamak için ne kadar kuvvet gerekir?', 'R − R = 0 N kuralını düşün.'], explain: 'Doğru! Dengeleyici kuvvet bileşkeyle eşit büyüklükte ve zıt yönlüdür.' },
        { type: 'fill', q: 'Bir cisme etki eden bileşke kuvvet sıfır (R = 0 N) ise cisim ______ kuvvetlerin etkisindedir.', accepted: ['dengelenmiş', 'dengelenmis'], placeholder: 'Kelimeyi yaz...', hints: ['Zıt kuvvetler birbirini tamamen dengeler.', '"D" harfi ile başlar.'], explain: 'Bileşke kuvvet 0 N olduğunda cisim dengelenmiş kuvvetlerin etkisindedir.' },
        { type: 'fill', q: 'Bileşke kuvveti 9 N Kuzey olan bir cismi dengelemek için Güney yönünde ______ N kuvvet uygulanmalıdır.', accepted: ['9', '9 N', '9N'], placeholder: 'Sayıyı yaz...', hints: ['Dengeleyici kuvvetin büyüklüğü bileşkeye eşittir.', '9 − ? = 0.'], explain: 'Kuzey 9 N’u sıfırlamak için Güney yönünde 9 N uygulanmalıdır.' },
        { type: 'match', q: 'Günlük yaşam olaylarını kuvvet türleriyle eşleştir:', pairs: [{ left: 'Tavanda hareketsiz asılı avize', right: 'Dengelenmiş Kuvvet (Duran)' }, { left: 'Düz otoyolda sabit 100 km/sa giden araç', right: 'Dengelenmiş Kuvvet (Sabit Sürat)' }, { left: 'Kırmızı ışıkta fren yapıp duran otobüs', right: 'Dengelenmemiş Kuvvet (Yavaşlama)' }, { left: 'Ağaçtan yere düşen elma', right: 'Dengelenmemiş Kuvvet (Hızlanma)' }], hints: ['Duran ve sabit süratli → Dengelenmiş.', 'Hızlanan ve yavaşlayan → Dengelenmemiş.'], explain: 'Hareket durumu değişmeyen cisimler dengelenmiş, sürati veya yönü değişenler dengelenmemiş kuvvet etkisindedir.' },
        { type: 'match', q: 'Verilen bileşke kuvvetleri doğru DENGELEYİCİ KUVVETLERİYLE eşleştir:', pairs: [{ left: 'Bileşke: 8 N Doğu', right: 'Dengeleyici: 8 N Batı' }, { left: 'Bileşke: 12 N Batı', right: 'Dengeleyici: 12 N Doğu' }, { left: 'Bileşke: 15 N Kuzey', right: 'Dengeleyici: 15 N Güney' }, { left: 'Bileşke: 6 N Güney', right: 'Dengeleyici: 6 N Kuzey' }], hints: ['Sayı aynı kalır, yön tam tersine çevrilir!', 'Doğu ↔ Batı, Kuzey ↔ Güney.'], explain: 'Dengeleyici kuvvet her zaman bileşke kuvvetin tam zıt yönlüsüdür.' }
      ]
    },
    {
      week: 8, term: 1, dateRange: '2–6 Kasım', unitId: 'u2', unitName: '2. Ünite: Kuvvetin Etkisinde Hareket',
      topic: 'Alınan Yol ve Yer Değiştirme', rich: true,
      outcomes: [{ code: 'FB.6.2.3', text: 'Alınan yol ve yer değiştirme kavramlarını karşılaştırıp hesaplayabilme' }],
      summary: 'Bir hareketlinin izlediği tüm yörünge uzunluğu olan Alınan Yol (yönsüz) ile başlangıçtan bitişe çizilen en kısa kuş uçuşu yönlü mesafe olan Yer Değiştirme arasındaki farkları harita ve koşu pisti üzerinde kavrıyoruz.',
      sections: [
        {
          title: '1. Alınan Yol Nedir?',
          text: 'Bir hareketlinin hareketi boyunca izlediği yörüngenin toplam uzunluğuna Alınan Yol denir:',
          bullets: [
            'Yönsüz (skaler) bir büyüklüktür; yalnızca büyüklüğü ve birimi söylenir (Örn: 500 m, 2 km).',
            'Hareket devam ettiği sürece alınan yol her zaman ARTAR, asla sıfıra geri dönmez!',
            'Araçların ön panelindeki kilometre sayacı (odometre) aracın aldığı toplam yolu ölçer.'
          ]
        },
        {
          title: '2. Yer Değiştirme Nedir?',
          text: 'Hareketlinin başlangıç noktası ile bitiş noktası arasındaki en kısa (kuş uçuşu) yönlü uzaklığa Yer Değiştirme denir:',
          bullets: [
            'Yönlü (vektörel) bir büyüklüktür; mutlaka yönüyle birlikte belirtilir (Örn: 300 m Doğu).',
            'Özel Kural 1: Cisim başladığı noktaya geri dönerse (ör. 400 m pistte 1 tam tur) Alınan Yol = 400 m ama Yer Değiştirme = 0 m olur!',
            'Özel Kural 2: Düz bir çizgide tek yönde gidilirse Alınan Yol ile Yer Değiştirmenin büyüklüğü birbirine EŞİTTİR.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Evden Okula Yürüyüp Akşam Eve Dönmek',
        text: 'Sabah evden 600 m uzaktaki okuluna yürüyüp akşam aynı yoldan eve döndüğünde gün sonunda toplam 1200 m YOL almış olursun; ama başladığın noktaya (eve) geri döndüğün için günlük YER DEĞİŞTİRMEN tam 0 metredir!'
      },
      causes: [
        { cause: 'Evden okula kıvrımlı sokaklardan yürümek', process: 'İzlenen yolun toplam uzunluğu kuş uçuşu mesafeden daha fazladır.', effect: 'Alınan yol (500 m), yer değiştirmenin büyüklüğünden (300 m Doğu) büyük çıkar.' },
        { cause: '400 metrelik atletizm pistinde 1 tam tur koşmak', process: 'Koşucunun başlangıç ve bitiş noktaları tamamen çakışır.', effect: 'Alınan yol 400 m olmasına rağmen yer değiştirme 0 m olur.' }
      ],
      qa: [
        { q: 'Yer değiştirmenin büyüklüğü alınan yoldan büyük olabilir mi?', a: 'Hayır! İki nokta arasındaki en kısa mesafe düz çizgi olduğu için yer değiştirme alınan yoldan en fazla ona eşit olabilir (düz yolda tek yön), asla daha büyük olamaz.' },
        { q: 'Doğu’ya 100 m gidip sonra Batı’ya 40 m geri dönen çocuğun aldığı yol ve yer değiştirmesi nedir?', a: 'Alınan yol = 100 + 40 = 140 m. Yer değiştirme = 100 − 40 = 60 m Doğu!' }
      ],
      scientists: [
        { name: 'İbni Bacce (1085–1138)', era: 'Çağını Aşanlar • Hareket Bilimi', note: 'Cisimlerin boşlukta ve dirençli ortamlardaki hareketini inceleyerek modern hareket fiziğinin ve Galileo’nun çalışmalarının öncü fikirlerini geliştirdi.' }
      ],
      flashcards: [
        { front: 'Alınan Yol nedir ve yönlü müdür?', back: 'İzlenen tüm yörüngenin toplam uzunluğudur; YÖNSÜZDÜR.', detail: 'Birimi metre (m) veya kilometredir (km); hareket ettikçe daima artar.' },
        { front: 'Yer Değiştirme nedir ve yönlü müdür?', back: 'Başlangıçtan bitişe en kısa (kuş uçuşu) mesafedir; YÖNLÜDÜR.', detail: 'Örnek: 300 m Doğu şeklinde yönle birlikte ifade edilir.' },
        { front: '400 m’lik koşu pistinde 1 tam tur atan sporcunun aldığı yol ve yer değiştirmesi nedir?', back: 'Alınan yol = 400 m • Yer değiştirme = 0 m', detail: 'Başladığı noktaya dönen her hareketlinin yer değiştirmesi sıfırdır.' },
        { front: 'Alınan yol ile yer değiştirme büyüklüğü ne zaman birbirine eşit olur?', back: 'Cisim doğrusal (düz) bir yolda hiç yön değiştirmeden tek yönde gittiğinde.', detail: 'Yön değişirse veya yol kıvrılırsa alınan yol daha büyük olur.' },
        { front: 'Doğu’ya 80 m yürüyüp Batı’ya 30 m geri dönen kişinin alınan yolu ve yer değiştirmesi nedir?', back: 'Alınan yol = 110 m • Yer değiştirme = 50 m Doğu', detail: 'Yol toplanır (80+30), zıt yönde yer değiştirme çıkarılır (80−30).' },
        { front: 'Yer değiştirmenin büyüklüğü alınan yoldan büyük olabilir mi?', back: 'Hayır, asla olamaz (en fazla eşit olabilir).', detail: 'Çünkü yer değiştirme iki nokta arasındaki en kısa yoldur.' }
      ],
      quiz: [
        { type: 'mcq', q: '400 metrelik dairesel atletizm pistinde tam 2 tur koşup başlangıç çizgisinde duran bir sporcunun aldığı yol ve yer değiştirmesi aşağıdakilerden hangisidir?', options: ['Alınan yol: 800 m, Yer değiştirme: 800 m', 'Alınan yol: 800 m, Yer değiştirme: 0 m', 'Alınan yol: 0 m, Yer değiştirme: 800 m', 'Alınan yol: 400 m, Yer değiştirme: 400 m'], answer: 1, hints: ['2 tur × 400 m = toplam kaç metre koştu?', 'Başladığı noktaya geri döndüğünde yer değiştirme kaç olur?'], explain: '2 tam turda alınan yol 800 m, başlangıç ve bitiş aynı nokta olduğu için yer değiştirme 0 m’dir.' },
        { type: 'mcq', q: 'Bir bisikletli düz bir yolda önce 120 m Doğu’ya gidip, ardından 50 m Batı’ya geri dönüyor. Bisikletlinin aldığı yol ve yer değiştirmesi nedir?', options: ['Yol: 170 m • Yer değiştirme: 70 m Doğu', 'Yol: 70 m • Yer değiştirme: 170 m Doğu', 'Yol: 170 m • Yer değiştirme: 70 m Batı', 'Yol: 120 m • Yer değiştirme: 50 m Batı'], answer: 0, hints: ['Alınan yol için tüm mesafeleri topla: 120 + 50.', 'Yer değiştirme için başlangıçtan ne kadar uzakta ve hangi yönde kaldığını hesapla: 120 − 50.'], explain: 'Alınan yol = 120 + 50 = 170 m; yer değiştirme = 120 − 50 = 70 m Doğu’dur.' },
        { type: 'mcq', q: 'Aşağıdaki durumlardan hangisinde alınan yol ile yer değiştirmenin büyüklüğü birbirine EŞİTTİR?', options: ['Virajlı dağ yolundan inen otobüs', 'Düz bir pistte hiç dönmeden 200 m Doğu’ya koşan atlet', 'Okula gidip akşam eve dönen öğrenci', 'Dönme dolapta 1 tur atan kabin'], answer: 1, hints: ['Yolun hem DÜZ hem de TEK YÖNLÜ olması gerekir.', 'Geri dönüş veya kıvrım olan şıkları ele.'], explain: 'Doğrusal yolda tek yönde hareket eden atletin aldığı yol ve yer değiştirme büyüklüğü eşittir (200 m).' },
        { type: 'mcq', q: 'Yer değiştirme kavramı için aşağıdakilerden hangisi DOĞRUDUR?', options: ['Yönsüz bir büyüklüktür', 'Alınan yoldan her zaman büyüktür', 'Başlangıçtan bitişe en kısa ve yönlü uzaklıktır', 'Asla sıfır olamaz'], answer: 2, hints: ['Kuş uçuşu en kısa mesafeyi hatırla.', 'Yer değiştirme yön belirtir ve tam turda 0 olabilir.'], explain: 'Yer değiştirme başlangıç noktasından bitiş noktasına çizilen en kısa yönlü uzaklıktır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Hareket hâlindeki bir cismin yer değiştirmesi 0 metre olabilirken aldığı yol 0 metreden büyük olabilir.', answer: true, hints: ['Koşu pistinde 1 tam tur atan sporcuyu düşün.', 'Başlangıç noktasına dönünce ne olur?'], explain: 'Doğru! Başladığı noktaya dönen bir cismin yer değiştirmesi 0 m iken aldığı yol katettiği tüm mesafe kadardır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Kıvrımlı bir sokaktan yürüyen bir kişinin yer değiştirmesi, aldığı yoldan daha büyüktür.', answer: false, hints: ['İki nokta arasındaki en kısa çizgi düz çizgi değil midir?', 'Kıvrımlı yol her zaman daha uzundur.'], explain: 'Yanlış! Kuş uçuşu (yer değiştirme) en kısa mesafe olduğu için alınan yoldan asla büyük olamaz.' },
        { type: 'fill', q: 'Bir hareketlinin hareketi boyunca izlediği yörüngenin toplam uzunluğuna alınan ______ denir.', accepted: ['yol'], placeholder: 'Tek kelime yaz...', hints: ['Yönsüz bir büyüklüktür.', '"Y" harfi ile başlar.'], explain: 'İzlenen tüm yörüngenin uzunluğu alınan yoldur.' },
        { type: 'fill', q: 'Evinden 250 m yürüyüp bakkala giden ve aynı yoldan evine geri dönen çocuğun yer değiştirmesi ______ metredir.', accepted: ['0', '0 m', 'sıfır', 'sifir'], placeholder: 'Sayıyı yaz...', hints: ['Başlangıç noktası: Ev. Bitiş noktası: Ev!', 'Aynı noktaya dönünce yer değiştirme kaç olur?'], explain: 'Başlangıç ve bitiş noktası aynı (Ev) olduğundan yer değiştirme 0 metredir.' },
        { type: 'match', q: 'Alınan Yol ve Yer Değiştirme özelliklerini eşleştir:', pairs: [{ left: 'Yönsüz (skaler) büyüklük', right: 'Alınan Yol' }, { left: 'Yönlü (vektörel) büyüklük', right: 'Yer Değiştirme' }, { left: 'Kuş uçuşu en kısa mesafe', right: 'Yer Değiştirme (Tanım)' }, { left: 'Aracın kilometre sayacının ölçtüğü', right: 'Alınan Yol (Ölçüm)' }], hints: ['Yön belirtmeyen alınan yoldur.', 'Kuş uçuşu en kısa uzaklık yer değiştirmedir.'], explain: 'Alınan yol yönsüz toplam uzunluk, yer değiştirme ise yönlü en kısa mesafedir.' },
        { type: 'match', q: 'Harita rotalarını sonuçlarıyla eşleştir (Ev–Okul arası düz 300 m Doğu):', pairs: [{ left: 'Ev → Düz Yol → Okul', right: 'Yol: 300 m • Yer değ.: 300 m Doğu' }, { left: 'Ev → Park (kıvrımlı) → Okul', right: 'Yol: 650 m • Yer değ.: 300 m Doğu' }, { left: 'Ev → Okul → Ev (Tam tur)', right: 'Yol: 600 m • Yer değ.: 0 m' }, { left: 'Kuzey 40 m + Kuzey 60 m', right: 'Yol: 100 m • Yer değ.: 100 m Kuzey' }], hints: ['Hangi sokaktan gidersen git Ev→Okul yer değiştirmesi 300 m Doğu’dur.', 'Eve dönünce yer değiştirme 0 m olur.'], explain: 'Yer değiştirme yalnızca başlangıç ve bitiş konumlarına bağlıdır; alınan yol ise izlenen rotaya bağlıdır.' }
      ]
    },
    {
      week: 9, term: 1, dateRange: '9–13 Kasım', unitId: 'u2', unitName: '2. Ünite: Kuvvetin Etkisinde Hareket',
      topic: 'Sabit Süratli ve Sabit Hızlı Hareket + 2. Ünite Tekrarı', rich: true,
      outcomes: [{ code: 'FB.6.2.3', text: 'Sürat ve hız kavramlarını karşılaştırıp sabit süratli ve sabit hızlı hareketi analiz edebilme' }],
      summary: 'Birim zamanda alınan yol olan Sürat (yönsüz) ile birim zamandaki yer değiştirme olan Hız (yönlü) kavramlarını karşılaştırıyor; zıt yönlü araçlarda ve viraj dönen araçta sürat–hız farkını analiz edip 2. Üniteyi Çağını Aşanlar bilginleriyle tamamlıyoruz.',
      sections: [
        {
          title: '1. Sürat ve Hız Formülleri ile Farkları',
          text: 'Günlük dilde sıkça karıştırılan sürat ve hız, Fen Bilimlerinde iki farklı kavramdır:',
          bullets: [
            'Sürat = Alınan Yol / Geçen Zaman (v = x / t). YÖNSÜZDÜR (Örn: 15 m/s veya 72 km/sa).',
            'Hız = Yer Değiştirme / Geçen Zaman. YÖNLÜDÜR (Örn: 15 m/s Doğu veya 72 km/sa Batı).',
            'Birim çevirme kolaylığı: 1 m/s = 3,6 km/sa (Örn: 72 km/sa ÷ 3,6 = 20 m/s).'
          ]
        },
        {
          title: '2. Sabit Süratli Hareket vs. Sabit Hızlı Hareket',
          text: 'Bir araç viraj dönerken göstergesi hep 50 km/sa gösteriyorsa sürati sabittir ama HIZI DEĞİŞİR! Neden?',
          bullets: [
            'Sabit Süratli Hareket: Eşit zaman aralıklarında eşit yol alınmasıdır (pist düz de olabilir, virajlı da!).',
            'Sabit Hızlı Hareket: Hem süratin hem de HAREKET YÖNÜNÜN sabit kalması gerekir (yalnızca DÜZ bir yolda tek yönde sabit süratle gidildiğinde sabit hızlı hareket olur!).',
            'Aynı 10 m/s süratle biri Doğu’ya diğeri Batı’ya giden iki aracın süratleri EŞİT, hızları ise FARKLIDIR!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Lunaparktaki Atlıkarınca Sabit Hızlı mıdır?',
        text: 'Atlıkarınca hep aynı tempoda (sabit süratle) döner; ama bindiğin at her saniye farklı bir yöne baktığı (yön sürekli değiştiği) için atlıkarınca sabit SÜRATLİDİR fakat sabit HIZLI DEĞİLDİR!'
      },
      causes: [
        { cause: 'İki aracın 10 m/s ile biri Doğu’ya diğeri Batı’ya gitmesi', process: 'Alınan yol/zaman oranları eşit ama hareket yönleri birbirine zıttır.', effect: 'Araçların süratleri eşit (10 m/s), hızları farklıdır (10 m/s Doğu ≠ 10 m/s Batı).' },
        { cause: 'Bir yarış arabasının dairesel virajda 20 m/s sabit göstergeyle dönmesi', process: 'Sürat büyüklüğü değişmez fakat yön sürekli değişir.', effect: 'Araç sabit süratli hareket yapar ancak hızı sabit değildir.' }
      ],
      qa: [
        { q: '180 metrelik düz yolu 12 saniyede Doğu yönünde giden aracın sürati ve hızı nedir?', a: 'Sürat = 180 / 12 = 15 m/s. Hız = 15 m/s Doğu!' },
        { q: 'Yol–Zaman grafiğinde çizgi zaman eksenine paralel (yatay) ise cisim ne yapıyordur?', a: 'Zaman geçmesine rağmen alınan yol değişmediği için cisim DURMAKTADIR (sürat = 0).' }
      ],
      scientists: [
        { name: 'Vecihi Hürkuş (1896–1969)', era: 'Çağını Aşanlar • Türk Havacılık Öncüsü', note: 'İlk yerli Türk uçağını (Vecihi K-VI) tasarlayıp uçurdu; havacılıkta kuvvet, sürat, yönlü hız ve aerodinamik denge alanında ülkemize öncülük etti.' },
        { name: 'İbni Bacce, Mimar Sinan & Galileo', era: 'Çağını Aşanlar • 2. Ünite Özeti', note: 'Hareketin doğası, yapısal kuvvet dengesi ve eylemsizlik ilkeleri yüzyıllar boyunca bu öncülerin katkılarıyla bugünkü fiziğe dönüştü.' }
      ],
      flashcards: [
        { front: 'Sürat ve Hız formülleri arasındaki temel fark nedir?', back: 'Sürat = Alınan Yol / Zaman (yönsüz) • Hız = Yer Değiştirme / Zaman (yönlü)', detail: 'İkisinin de birimi m/s veya km/sa’tir.' },
        { front: 'Aynı 10 m/s süratle Doğu’ya ve Batı’ya giden iki aracın hızları eşit midir?', back: 'Hayır! Yönleri zıt olduğu için hızları FARKLIDIR.', detail: 'Süratleri eşittir (10 m/s) ama hızları 10 m/s Doğu ve 10 m/s Batı’dır.' },
        { front: 'Viraj dönen aracın sürat göstergesi sabit 15 m/s gösteriyorsa hızı sabit midir?', back: 'Hayır! Yön değiştiği için hız da değişir.', detail: 'Sabit hızlı hareket için yolun mutlaka düz ve tek yönlü olması gerekir.' },
        { front: '240 m düz yolu 12 saniyede Batı’ya giden aracın sürati ve hızı nedir?', back: 'Sürat: 20 m/s • Hız: 20 m/s Batı', detail: 'v = 240 ÷ 12 = 20 m/s.' },
        { front: 'Sabit 15 m/s süratle giden bir araç 1 dakikada kaç metre yol alır?', back: '900 metre', detail: '1 dakika = 60 s; Yol = 15 × 60 = 900 m.' },
        { front: 'İlk yerli Türk uçağını tasarlayıp uçuran Çağını Aşanlar öncüsü kimdir?', back: 'Vecihi Hürkuş', detail: 'Vecihi K-VI uçağını yaparak Türk havacılık tarihini başlattı.' }
      ],
      quiz: [
        { type: 'mcq', q: 'K aracı 10 m/s ile Doğu’ya, L aracı 10 m/s ile Batı’ya gitmektedir. Bu iki araç için aşağıdakilerden hangisi DOĞRUDUR?', options: ['Hem süratleri hem hızları eşittir', 'Süratleri eşit, hızları farklıdır', 'Hızları eşit, süratleri farklıdır', 'Ne süratleri ne hızları eşittir'], answer: 1, hints: ['İkisinin de göstergesi 10 m/s gösteriyor.', 'Hızda YÖN önemli midir?'], explain: 'Sürat yönsüz olduğundan eşittir (10 m/s); yönler zıt olduğu için hızları farklıdır.' },
        { type: 'mcq', q: '180 metrelik düz yolu 12 saniyede sabit süratle koşan bir öğrencinin sürati kaç m/s’dir?', options: ['12 m/s', '15 m/s', '18 m/s', '20 m/s'], answer: 1, hints: ['Sürat = Alınan Yol ÷ Zaman formülünü uygula.', '180 ÷ 12 işlemini yap.'], explain: 'Sürat = 180 / 12 = 15 m/s olur.' },
        { type: 'mcq', q: 'Dairesel bir pistte sabit 15 m/s süratle dönen yarış arabası için aşağıdakilerden hangisi doğrudur?', options: ['Sabit hızlı hareket yapmaktadır', 'Sabit süratli hareket yapar ancak hızı sürekli değişir', 'Hem sürati hem hızı sıfırdır', 'Yönü hiç değişmez'], answer: 1, hints: ['Dairesel pistte aracın baktığı yön her an değişir.', 'Yön değişirse hız sabit kalabilir mi?'], explain: 'Sürati sabit 15 m/s kalır ama yönü sürekli değiştiği için hızı sabit değildir.' },
        { type: 'mcq', q: 'Sabit 20 m/s süratle giden bir tren 1 dakikada kaç metre yol alır?', options: ['200 m', '600 m', '1200 m', '2000 m'], answer: 2, hints: ['Önce 1 dakikanın kaç saniye olduğunu yaz (60 s).', 'Alınan Yol = Sürat × Zaman = 20 × 60.'], explain: '1 dakika = 60 s olduğundan Yol = 20 × 60 = 1200 m olur.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Sabit hızlı hareket yapan her cisim aynı zamanda sabit süratli hareket de yapar.', answer: true, hints: ['Sabit hızlı olmak için hem sürat hem yön sabit olmalıdır.', 'O hâlde sürat zaten sabittir!'], explain: 'Doğru! Sabit hızlı harekette hem yön hem büyüklük (sürat) sabit kalır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Sürat yönlü (vektörel), hız ise yönsüz (skaler) bir büyüklüktür.', answer: false, hints: ['Hangisinde Doğu/Batı gibi yön söyleriz?', 'İki tanım yer değiştirmiş!'], explain: 'Yanlış! Sürat yönsüz (skaler), hız ise yönlü (vektörel) bir büyüklüktür.' },
        { type: 'fill', q: 'Birim zamanda yapılan yönlü yer değiştirmeye ______ denir.', accepted: ['Hız', 'Hiz'], placeholder: 'Tek kelime yaz...', hints: ['Yön bilgisi içeren harekettir (Örn: 12 m/s Doğu).', '"H" harfi ile başlar.'], explain: 'Yer değiştirme / Zaman oranına (yönlü) hız denir.' },
        { type: 'fill', q: 'İlk yerli Türk uçağını tasarlayıp uçuran havacılık öncümüz Vecihi ______’tur.', accepted: ['Hürkuş', 'Hurkus', 'Vecihi Hürkuş'], placeholder: 'Soyadını yaz...', hints: ['Çağını Aşanlar bölümünde 1896–1969 yılları arasında yaşamıştır.', '"H" harfi ile başlar.'], explain: 'Vecihi Hürkuş, ilk yerli Türk uçağını yapan havacılık öncüsüdür.' },
        { type: 'match', q: 'Sürat ve Hız kavramlarını özellikleriyle eşleştir:', pairs: [{ left: 'Alınan Yol / Zaman', right: 'Sürat formülü (yönsüz)' }, { left: 'Yer Değiştirme / Zaman', right: 'Hız formülü (yönlü)' }, { left: '15 m/s Doğu', right: 'Hız ifadesi örneği' }, { left: 'Atlıkarıncada dönen çocuk', right: 'Sabit süratli ama değişken hızlı' }], hints: ['Yön içeren 15 m/s Doğu bir hızdır.', 'Atlıkarıncada yön sürekli değişir.'], explain: 'Sürat alınan yola ve yönsüz büyüklüğe, hız ise yer değiştirmeye ve yöne bağlıdır.' },
        { type: 'match', q: '2. Ünite “Çağını Aşanlar” bilginlerini katkılarıyla eşleştir:', pairs: [{ left: 'İbni Bacce', right: 'Hareket ve direnç fiziğinin öncü fikirleri' }, { left: 'Mimar Sinan', right: 'Dev kubbelerde kusursuz kuvvet dengesi mühendisliği' }, { left: 'Galileo Galilei', right: 'Sabit sürat ve eylemsizlik deneyleri' }, { left: 'Vecihi Hürkuş', right: 'İlk yerli Türk uçağını tasarlayıp uçurması' }], hints: ['Kubbeler → Mimar Sinan, İlk yerli uçak → Vecihi Hürkuş.', 'Eylemsizlik → Galileo, Hareket öncüsü → İbni Bacce.'], explain: 'Kuvvet ve hareket bilimi tarih boyunca farklı uygarlıklardan bilim insanlarının katkılarıyla gelişmiştir.' }
      ]
    },

    // ==================== 3. ÜNİTE: CANLILARDA SİSTEMLER (Hafta 10–14 — MEB 2025 Derinleştirilmiş) ====================
    {
      week: 10, term: 1, dateRange: '23–27 Kasım', unitId: 'u3', unitName: '3. Ünite: Canlılarda Sistemler',
      topic: 'Eşeyli ve Eşeysiz Üreme', rich: true,
      outcomes: [{ code: 'FB.6.3.1', text: 'Eşeyli ve eşeysiz üremeyi karşılaştırabilme' }],
      summary: 'Canlıların nesillerini devam ettirmek için kullandığı Eşeysiz Üreme (bölünme, tomurcuklanma, rejenerasyon, vejetatif) ile kalıtsal çeşitlilik sağlayan Eşeyli Üremeyi örnekleriyle karşılaştırıyoruz.',
      sections: [
        {
          title: '1. Eşeysiz Üreme ve 4 Temel Çeşidi',
          text: 'Tek bir ata canlıdan üreme hücresi ve döllenme olmaksızın ana canlının birebir kalıtsal kopyası yavrular oluşur:',
          bullets: [
            'Bölünme: Amip, öglena, paramesyum ve bakteriler belirli olgunluğa gelince ikiye bölünür.',
            'Tomurcuklanma: Hidra, bira mayası mantarı ve denizanasında gövdeden tomurcuk çıkıntısı büyür.',
            'Rejenerasyon (Yenilenme): Planarya ve denizyıldızının kopan parçaları kendini tamamlayıp yeni birey olur. (Kertenkelenin kopan kuyruğunu yenilemesi üreme değil ONARIMDIR!)',
            'Vejetatif Üreme: Çileğin sürünücü gövdesi, patatesin yumrusu, gül/kaktüs/söğüt dalından (çelikle) yeni özdeş bitki oluşur.'
          ]
        },
        {
          title: '2. Eşeyli Üreme ve Kalıtsal Çeşitlilik',
          text: 'Dişi üreme hücresi (yumurta) ile erkek üreme hücresinin (sperm/polen) birleşmesi (döllenme) sonucunda gerçekleşir:',
          bullets: [
            'İki ata canlının kalıtsal özellikleri bir araya geldiği için yavrularda KALI TSAL ÇEŞİTLİLİK oluşur.',
            'Çiçekli bitkiler, balıklar, kurbağalar, sürüngenler, kuşlar ve memeliler (insanlar dâhil) eşeyli ürer.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Evdeki Gül veya Menekşe Dalından Yeni Saksı Yetiştirmek',
        text: 'Annenin sevdiği bir gülün veya menekşenin dalını kesip nemli toprağa diktiğinde birkaç hafta sonra aynı renkte yepyeni bir çiçek açar! Bu, eşeysiz üremenin vejetatif çeşididir ve yeni çiçek ana bitkiyle %100 aynı kalıtsal özelliktedir.'
      },
      causes: [
        { cause: 'Eşeysiz üremede tek ata canlının bulunması ve döllenme olmaması', process: 'Ana canlının kalıtsal bilgisi aynen kopyalanarak yeni bireye aktarılır.', effect: 'Oluşan tüm yavrular ana canlıyla aynı kalıtsal yapıya sahiptir (kalıtsal çeşitlilik yoktur).' },
        { cause: 'Eşeyli üremede dişi ve erkek üreme hücrelerinin döllenmesi', process: 'İki farklı bireyin kalıtsal özellikleri birleşir.', effect: 'Tür içinde kalıtsal çeşitlilik ortaya çıkar.' }
      ],
      qa: [
        { q: 'Kertenkelenin kopan kuyruğunun yeniden çıkması rejenerasyonla üreme midir?', a: 'Hayır! Kertenkelede kopan kuyruktan yeni bir kertenkele oluşmaz, yalnızca eksik organ yenilenir; bu yüzden üreme değil doku/organ yenilenmesidir.' },
        { q: 'Çilek hem eşeyli hem eşeysiz üreyebilir mi?', a: 'Evet! Çilek çiçeği ve tohumlarıyla eşeyli, sürünücü gövdeleriyle ise vejetatif (eşeysiz) üreyebilir.' }
      ],
      scientists: [
        { name: 'İbnül Avvam (12. Yüzyıl)', era: 'Çağını Aşanlar • Tarım ve Vejetatif Çoğaltma', note: 'Kitabü’l-Filaha eserinde yüzlerce bitkinin aşılanması, çelikle (vejetatif) çoğaltılması ve toprak bakımı üzerine bilimsel yöntemler geliştirdi.' }
      ],
      flashcards: [
        { front: 'Eşeysiz üremenin 4 çeşidi hangileridir?', back: 'Bölünme, Tomurcuklanma, Rejenerasyon ve Vejetatif Üreme', detail: 'Hepsinde tek ata canlı vardır ve kalıtsal çeşitlilik oluşmaz.' },
        { front: 'Bölünerek üreyen canlılara 3 örnek ver:', back: 'Amip, Öglena, Bakteri (ve Paramesyum)', detail: 'Tek hücreli canlılarda en hızlı çoğalma yoludur.' },
        { front: 'Tomurcuklanarak üreyen canlılara örnek ver:', back: 'Hidra, Bira Mayası Mantarı, Denizanası', detail: 'Ana canlının gövdesinde küçük bir çıkıntı büyüyerek yeni birey olur.' },
        { front: 'Rejenerasyonla üreme ile organ yenilenmesi farkı nedir?', back: 'Denizyıldızı/planaryada yeni birey oluşur (üreme); kertenkele kuyruğu sadece onarımdır.', detail: 'Üreme sayılması için birey sayısının artması şarttır!' },
        { front: 'Vejetatif üremeye günlük hayattan 3 örnek ver:', back: 'Çilek (sürünücü gövde), Patates (yumru), Gül/Kaktüs (çelik dal)', detail: 'Ana bitkiyle aynı kalitede ve hızlı ürün elde etmek için tarımda sıkça kullanılır.' },
        { front: 'Eşeyli üremenin eşeysiz üremeden en büyük farkı nedir?', back: 'Üreme hücrelerinin döllenmesiyle kalıtsal çeşitlilik oluşturmasıdır.', detail: 'Yavrular anne ve babadan farklı kalıtsal kombinasyonlar taşır.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Aşağıdaki canlılardan hangisi TOMURCUKLANMA yoluyla eşeysiz ürer?', options: ['Amip', 'Hidra', 'Planarya', 'Güvercin'], answer: 1, hints: ['Gövdesinde küçük bir çıkıntı oluşturarak çoğalan canlıyı bul.', 'Amip bölünür, planarya rejenerasyonla ürer.'], explain: 'Hidra ve bira mayası mantarı tomurcuklanma ile eşeysiz ürer.' },
        { type: 'mcq', q: 'Çileğin sürünücü gövdesiyle, patatesin yumrusuyla veya gülün kesilen dalıyla çoğalması hangi üreme türüdür?', options: ['Bölünme', 'Tomurcuklanma', 'Vejetatif üreme', 'Eşeyli üreme'], answer: 2, hints: ['Bitkilerin kök, gövde veya dalından yeni bitki elde edilmesidir.', '"V" harfi ile başlayan eşeysiz üreme türü.'], explain: 'Bitkilerin dal, gövde veya kök parçalarından yeni bitki oluşturmasına vejetatif üreme denir.' },
        { type: 'mcq', q: 'Aşağıdaki olaylardan hangisi bir üreme örneği DEĞİLDİR?', options: ['Amipin ikiye bölünmesi', 'Denizyıldızının kopan kolundan yeni denizyıldızı oluşması', 'Kertenkelenin kopan kuyruğunu yenilemesi', 'Bira mayasının tomurcuklanması'], answer: 2, hints: ['Üreme olabilmesi için canlı (birey) sayısının artması gerekir!', 'Kopan kuyruktan ikinci bir kertenkele oluşur mu?'], explain: 'Kertenkelenin kuyruk yenilemesi birey sayısını artırmadığı için üreme değil onarımdır.' },
        { type: 'mcq', q: 'Eşeyli üreme ile ilgili aşağıdakilerden hangisi DOĞRUDUR?', options: ['Tek ata canlı yeterlidir', 'Döllenme gerçekleşmez', 'Yavrular arasında kalıtsal çeşitlilik oluşur', 'Yalnızca bakterilerde görülür'], answer: 2, hints: ['Dişi ve erkek üreme hücreleri birleşince ne sağlanır?', 'Kardeşlerin birbirinden farklı görünmesini düşün.'], explain: 'Eşeyli üremede döllenme gerçekleşir ve tür içinde kalıtsal çeşitlilik oluşur.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Eşeysiz üreme sonucunda oluşan yavruların kalıtsal yapısı ana canlı ile birebir aynıdır.', answer: true, hints: ['Tek ata canlıdan döllenme olmadan çoğalma yapılır.', 'Ana canlının DNA’sı aynen kopyalanır.'], explain: 'Doğru! Eşeysiz üremede döllenme olmadığı için kalıtsal çeşitlilik oluşmaz; yavrular atanın kopyasıdır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Güvercin ve kedi gibi canlılar bölünerek eşeysiz ürer.', answer: false, hints: ['Kuşlar ve memeliler üreme hücresi ve döllenmeyle mi çoğalır?', 'Bölünme tek hücreli canlılarda görülür.'], explain: 'Yanlış! Güvercin ve kedi eşeyli üreyen canlılardır.' },
        { type: 'fill', q: 'Planarya ve denizyıldızının kopan parçalarının kendini tamamlayarak yeni birey oluşturmasına ______ (yenilenme) ile üreme denir.', accepted: ['Rejenerasyon', 'Rejenerasyonla'], placeholder: 'Kavramı yaz...', hints: ['"R" harfi ile başlayan eşeysiz üreme çeşididir.', 'Yenilenme anlamına gelen bilimsel terim.'], explain: 'Kopan parçadan tam birey oluşumuna rejenerasyon ile üreme denir.' },
        { type: 'fill', q: 'Eşeyli üremede dişi ve erkek üreme hücrelerinin birleşmesi olayına ______ denir.', accepted: ['Döllenme', 'Dollenme'], placeholder: 'Tek kelime yaz...', hints: ['Yumurta ve spermin birleşmesidir.', '"D" harfi ile başlar.'], explain: 'Üreme hücrelerinin birleşmesine döllenme denir.' },
        { type: 'match', q: 'Canlıları eşeysiz üreme çeşitleriyle eşleştir:', pairs: [{ left: 'Amip ve Bakteri', right: 'Bölünme' }, { left: 'Hidra ve Bira Mayası', right: 'Tomurcuklanma' }, { left: 'Planarya ve Denizyıldızı', right: 'Rejenerasyon' }, { left: 'Çilek, Gül ve Kaktüs Dalı', right: 'Vejetatif Üreme' }], hints: ['Tek hücreliler bölünür, bitkiler vejetatif ürer.', 'Hidra tomurcuklanır, denizyıldızı rejenerasyon yapar.'], explain: 'Her canlı grubu kendi yapısına uygun eşeysiz üreme çeşidini kullanır.' },
        { type: 'match', q: 'Özellikleri üreme türüyle eşleştir:', pairs: [{ left: 'Kalıtsal çeşitlilik oluşturur', right: 'Eşeyli Üreme' }, { left: 'Yavrular ana canlının kopyasıdır', right: 'Eşeysiz Üreme' }, { left: 'Yumurta ve sperm birleşir', right: 'Eşeyli Üreme (Döllenme)' }, { left: 'Tek ata canlı yeterlidir', right: 'Eşeysiz Üreme (Ata)' }], hints: ['Döllenme ve çeşitlilik eşeyli üremeye aittir.', 'Tek ata ve kopya yavru eşeysiz üremeye aittir.'], explain: 'Eşeyli ve eşeysiz üreme ata sayısı, döllenme ve çeşitlilik açısından birbirinden ayrılır.' }
      ]
    },
    {
      week: 11, term: 1, dateRange: '30 Kasım–4 Aralık', unitId: 'u3', unitName: '3. Ünite: Canlılarda Sistemler',
      topic: 'Bitkilerde Üreme, Çiçeğin Kısımları ve Tohumun Çimlenmesi', rich: true,
      outcomes: [
        { code: 'FB.6.3.2', text: 'Bitkilerde üreme, büyüme ve gelişme hakkında bilimsel çıkarım yapabilme' },
        { code: 'FB.6.3.3', text: 'Tohumun çimlenmesine etki eden faktörlere ilişkin hipotez oluşturabilme' }
      ],
      summary: 'Çiçekli bitkilerde çiçeğin kısımlarını (taç/çanak yaprak, erkek ve dişi organ), tozlaşma–döllenme–tohum/meyve oluşumunu ve tohumun çimlenmesi için gereken 3 temel şartı (su, uygun sıcaklık, oksijen) kontrollü deneylerle inceliyoruz.',
      sections: [
        {
          title: '1. Çiçeğin Kısımları ve Tohum–Meyve Oluşumu',
          text: 'Çiçekli bitkilerde (elma, fasulye, papatya) üreme organı çiçektir; çiçeksiz bitkiler (kara yosunu, eğrelti otu) ise sporla çoğalır.',
          bullets: [
            'Taç Yaprak: Renkli ve kokuludur; arı ve böcekleri çekerek tozlaşmaya yardım eder. Çanak Yaprak: Yeşildir, tomurcuğu korur.',
            'Erkek Organ (Başçık + Sapçık): Başçıkta polen (çiçek tozu) üretilir. Dişi Organ (Tepecik + Boru + Yumurtalık): Poleni tutar ve yumurta hücresini barındırır.',
            'Tozlaşma → Döllenme → Tohum & Meyve: Polen dişicik tepesine taşınır (tozlaşma), yumurtalıkta döllenme olur; döllenen tohum taslağı TOHUMA, yumurtalık ise MEYVEYE dönüşür!'
          ]
        },
        {
          title: '2. Tohumun Çimlenmesi İçin 3 Şart (SOS Kuralı!)',
          text: 'Tohumun kabuğunu çatlatıp ilk kök ve gövdeyi çıkarmasına ÇİMLENME denir:',
          bullets: [
            'Gerekli 3 Şart (S-O-S): (1) Su (Nem), (2) Oksijen (Hava), (3) Uygun Sıcaklık!',
            'KRİTİK KURAL: Çimlenme aşamasında IŞIK, TOPRAK ve KARBONDİOKSİT (CO₂) GEREKMEZ! Tohum karanlıkta bile ıslak pamukta çimlenir çünkü besinini içindeki çenekten karşılar.',
            'Işık ve CO₂, ilk yeşil yapraklar çıkıp bitki FOTOSENTEZ yapmaya başladığında (büyüme ve gelişme aşamasında) gerekir!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Karanlık Toprağın Altında Tohum Nasıl Çimlenir?',
        text: 'Çiftçiler buğday veya fasulye tohumunu kapkaranlık toprağın altına gömerler. Eğer çimlenme için güneş ışığı gerekseydi toprağın altındaki hiçbir tohum çimlenemezdi! Tohum içerideki hazır besini su, oksijen ve uygun sıcaklıkla kullanarak filizlenir; yaprakları toprağın üstüne çıkınca güneşe kavuşur.'
      },
      causes: [
        { cause: 'Arı, böcek veya rüzgârla polenlerin başçıktan dişicik tepesine taşınması', process: 'Tozlaşma gerçekleşir; polen dişicik borusundan yumurtalığa iner.', effect: 'Döllenme oluşur; yumurtalık meyveye, tohum taslağı tohuma dönüşür.' },
        { cause: 'Karanlık ama ıslak pamukta 25 °C ve açık havada tohum bekletilmesi', process: 'Su, oksijen ve uygun sıcaklık (SOS) mevcut olduğundan tohumdaki embriyo çenekteki besini kullanır.', effect: 'Işık olmasa bile tohum başarıyla çimlenir!' }
      ],
      qa: [
        { q: 'Kontrollü çimlenme deneyinde yalnızca sıcaklığın etkisini test etmek için ne yapmalıyım?', a: 'İki kapta Su, Oksijen ve Tohum türünü AYNI (kontrol değişkeni) tutup, yalnızca Sıcaklığı farklı (0°C ve 25°C — bağımsız değişken) ayarlamalısın!' },
        { q: 'Tohum çimlenirken neden besinini topraktan değil kendi içinden alır?', a: 'Çünkü henüz kök ve yeşil yaprakları yoktur; fotosentez yapamadığı için tohumun içindeki çenek (besin dokusu) ona enerji sağlar.' }
      ],
      scientists: [
        { name: 'İbnül Baytar (1197–1248)', era: 'Çağını Aşanlar • Botanik ve Bitki Bilimi', note: '1400’den fazla bitki türünü inceleyip sınıflandırarak botanik ve tıbbi bitkiler alanında yüzyıllarca başvuru kaynağı olan eserler yazdı.' }
      ],
      flashcards: [
        { front: 'Çiçeğin temel kısımları hangileridir?', back: 'Çiçek sapı/tablası, Çanak yaprak, Taç yaprak, Erkek organ, Dişi organ', detail: 'Erkek organda polen, dişi organ yumurtalığında yumurta hücresi üretilir.' },
        { front: 'Tozlaşma nedir ve nelere aracılık eder?', back: 'Polenlerin erkek organ başçığından dişi organ tepeciğine taşınmasıdır.', detail: 'Arılar, böcekler, rüzgâr ve su tozlaşmayı sağlar.' },
        { front: 'Döllenmeden sonra yumurtalık ve tohum taslağı nelere dönüşür?', back: 'Yumurtalık → Meyve • Tohum taslağı → Tohum', detail: 'Meyve tohumları korur ve yayılmasına yardımcı olur.' },
        { front: 'Tohumun çimlenmesi için zorunlu 3 şart (SOS) nelerdir?', back: 'Su (Nem), Oksijen (Hava) ve Uygun Sıcaklık', detail: 'Bu üçünden biri bile eksikse çimlenme gerçekleşmez!' },
        { front: 'Tohumun çimlenmesi için IŞIK ve CO₂ gerekir mi?', back: 'HAYIR! Çimlenmede ışık ve CO₂ gerekmez.', detail: 'Işık ve CO₂ ilk yeşil yapraklar çıkınca fotosentez ve büyüme için gerekir.' },
        { front: 'Çiçeksiz bitkilere 2 örnek ver:', back: 'Kara yosunu ve Eğrelti otu', detail: 'Çiçekleri ve tohumları yoktur; sporla çoğalırlar.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Tohumun çimlenebilmesi için aşağıdakilerden hangisi ZORUNLU DEĞİLDİR?', options: ['Su (nem)', 'Oksijen (hava)', 'Uygun sıcaklık', 'Güneş ışığı'], answer: 3, hints: ['SOS (Su – Oksijen – Sıcaklık) kuralını hatırla.', 'Tohum karanlık toprağın altında çimlenebilir mi?'], explain: 'Çimlenme için su, oksijen ve uygun sıcaklık şarttır; ışık ve CO₂ gerekmez.' },
        { type: 'mcq', q: 'Çiçekte renkli ve güzel kokulu olup böcekleri çekerek tozlaşmaya yardımcı olan kısım hangisidir?', options: ['Çanak yaprak', 'Taç yaprak', 'Çiçek sapı', 'Kök'], answer: 1, hints: ['Çiçeğin en gösterişli ve renkli yapraklarıdır.', 'Çanak yaprak yeşildir ve tomurcuğu korur.'], explain: 'Taç yapraklar canlı renkleri ve kokularıyla arı ve böcekleri çekerek tozlaşmayı kolaylaştırır.' },
        { type: 'mcq', q: 'Bir öğrenci iki özdeş kaptan birine ıslak pamuk (25°C), diğerine kuru pamuk (25°C) koyup her ikisini de açık havada bekletiyor. Bu deneyde BAĞIMSIZ DEĞİŞKEN nedir?', options: ['Sıcaklık', 'Oksijen', 'Su (Nem) miktarı', 'Tohum sayısı'], answer: 2, hints: ['Bağımsız değişken, araştırmacının iki kap arasında FARKLI tuttuğu faktördür.', 'İki kap arasında sadece ne değişmiş?'], explain: 'İki düzenek arasında yalnızca su (ıslak/kuru) değiştirildiği için bağımsız değişken sudur.' },
        { type: 'mcq', q: 'Çiçekli bir bitkide döllenme olayından sonra çiçeğin YUMURTALIK kısmı gelişerek hangi yapıya dönüşür?', options: ['Meyve', 'Gövde', 'Çanak yaprak', 'Polen'], answer: 0, hints: ['Tohumu içinde sarıp koruyan tatlı/etli yapıdır.', 'Örn: Elma veya şeftali.'], explain: 'Döllenme sonrası yumurtalık gelişerek meyveyi, tohum taslağı ise tohumu oluşturur.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Karanlık bir dolapta, ıslak pamuk üzerinde, 25°C oda sıcaklığında ve açık havada bekletilen fasulye tohumu çimlenebilir.', answer: true, hints: ['Su var, 25°C var, oksijen var!', 'Çimlenme için ışık şart mıydı?'], explain: 'Doğru! Çimlenme için ışık gerekmez; SOS şartları (su, oksijen, uygun sıcaklık) tam olduğundan çimlenir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Eğrelti otu ve kara yosunu çiçekli bitkiler grubunda yer alır.', answer: false, hints: ['Bu iki bitkinin renkli çiçekleri ve meyveleri var mıdır?', 'Sporla üreyen grubu hatırla.'], explain: 'Yanlış! Kara yosunu ve eğrelti otu çiçeksiz bitkilerdir.' },
        { type: 'fill', q: 'Erkek organdaki polenlerin arı, rüzgâr veya su yardımıyla dişi organın tepeciğine taşınmasına ______ denir.', accepted: ['Tozlaşma', 'Tozlasma'], placeholder: 'Kavramı yaz...', hints: ['"Polen" kelimesinin Türkçesi "çiçek tozu"dur.', '"T" harfi ile başlar.'], explain: 'Polenlerin dişicik tepesine taşınması olayına tozlaşma denir.' },
        { type: 'fill', q: 'Çimlenme aşamasında tohum henüz fotosentez yapamadığı için ihtiyacı olan besini kendi içindeki ______ (besin dokusu) kısmından karşılar.', accepted: ['çenek', 'cenek', 'çenekten', 'besi doku', 'besin'], placeholder: 'Kavramı yaz...', hints: ['Fasulye tohumunu ikiye ayırdığında gördüğün etli iki yarıdır.', '"Ç" harfi ile başlar.'], explain: 'Tohum çimlenirken ilk besinini içindeki çenekten sağlar.' },
        { type: 'match', q: 'Çiçeğin kısımlarını görevleriyle eşleştir:', pairs: [{ left: 'Taç Yaprak', right: 'Renkli ve kokulu yapısıyla böcekleri çeker' }, { left: 'Çanak Yaprak', right: 'Tomurcuk hâlindeki çiçeği korur' }, { left: 'Erkek Organ (Başçık)', right: 'Polen (çiçek tozu) üretir' }, { left: 'Dişi Organ (Yumurtalık)', right: 'Döllenmenin gerçekleşip meyveye dönüştüğü kısım' }], hints: ['Polen → Erkek organ, Meyve → Yumurtalık.', 'Böcek çekme → Taç yaprak.'], explain: 'Çiçeğin her bölümü üreme sürecinde özel bir görev üstlenir.' },
        { type: 'match', q: 'Çimlenme deney düzeneklerini sonuçlarıyla eşleştir:', pairs: [{ left: 'Islak + 25°C + Açık + Karanlık', right: 'Çimlenir (Işık gerekmez!)' }, { left: 'Kuru + 25°C + Açık + Güneşli', right: 'Çimlenmez (Su eksik)' }, { left: 'Islak + 0°C + Açık + Güneşli', right: 'Çimlenmez (Sıcaklık yetersiz)' }, { left: 'Islak + 25°C + Havasız (Kapalı)', right: 'Çimlenmez (Oksijen eksik)' }], hints: ['Sadece SOS şartlarının (Su, Oksijen, Sıcaklık) tamamının olduğu kap çimlenir.', 'Karanlık olması çimlenmeyi engellemez!'], explain: 'Çimlenme yalnızca su, oksijen ve uygun sıcaklığın birlikte bulunduğu kapta gerçekleşir.' }
      ]
    },
    {
      week: 12, term: 1, dateRange: '7–11 Aralık', unitId: 'u3', unitName: '3. Ünite: Canlılarda Sistemler',
      topic: 'Hayvanlarda Üreme, Başkalaşım ve İnsanda Üreme Yapı ve Organları', rich: true,
      outcomes: [
        { code: 'FB.6.3.4', text: 'Hayvanlarda üreme, büyüme ve gelişme hakkında bilimsel çıkarım yapabilme' },
        { code: 'FB.6.3.5', text: 'İnsanda üremeyi sağlayan yapı ve organlar arasındaki ilişkileri çözümleyebilme' }
      ],
      summary: 'Omurgalı hayvanlarda doğurarak/yumurtayla üreme ve yavru bakımı farklarını, kurbağa ve kelebekte başkalaşımı (metamorfoz) ve insanda dişi/erkek üreme yapıları ile Zigot→Embriyo→Fetüs→Bebek gelişim sürecini öğreniyoruz.',
      sections: [
        {
          title: '1. Hayvanlarda Üreme, Yavru Bakımı ve Başkalaşım',
          text: 'Hayvanlar eşeyli ürer; ancak yavrunun gelişme biçimi ve yavru bakımı canlı grubuna göre değişir:',
          bullets: [
            'Memeliler (İnsan, kedi, yarasa, yunus, balina): DOĞURARAK çoğalır, yavrularını sütle besler → Yavru bakımı VARDIR!',
            'Kuşlar (Kartal, penguen, güvercin): YUMURTA ile çoğalır, kuluçkaya yatar ve yavruyu besler → Yavru bakımı VARDIR!',
            'Balıklar, Kurbağalar ve Sürüngenler (Kertenkele, kaplumbağa): YUMURTA ile çoğalır → Genellikle yavru bakımı YOKTUR.',
            'Başkalaşım (Metamorfoz): Kurbağa (Yumurta → Larva → İribaş → Ergin Kurbağa) ve Kelebek (Yumurta → Tırtıl/Larva → Pupa/Koza → Ergin Kelebek) yumurtadan çıktıktan sonra yapısal değişim geçirir.'
          ]
        },
        {
          title: '2. İnsanda Üreme Yapı–Organları ve Gelişim Süreci',
          text: 'İnsanda yeni bir canlının oluşumu düzenli ve sağlıklı bir biyolojik süreçtir:',
          bullets: [
            'Dişi Üreme Sistemi: Yumurtalık (yumurta üretir), Yumurta Kanalı (döllenmenin gerçekleştiği yer!), Döl Yatağı / Rahim (embriyo ve fetüsün geliştiği yer), Vajina. (Döllenme olmadığında döl yatağı duvarının yenilenmesi olan âdet döngüsü sağlıklı ve doğal bir süreçtir.)',
            'Erkek Üreme Sistemi: Testis (sperm üretir), Sperm Kanalı (spermi taşır), Salgı Bezleri (sperm hareketini kolaylaştırır), Penis.',
            'Gelişim Sırası: Yumurta + Sperm → Döllenme (Yumurta kanalında) → Zigot → Embriyo → Fetüs → Bebek!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Uçan Yarasa ve Yüzen Yunus Neden Memelidir?',
        text: 'Yarasa kanatlı olduğu için sıkça kuş, yunus ve balina ise suda yaşadığı için balık sanılır. Oysa hem yarasa hem yunus DOĞURARAK ürer ve yavrularını sütle besler; bu yüzden ikisi de memelidir!'
      },
      causes: [
        { cause: 'Kurbağa ve kelebek yumurtalarının az besin içermesi', process: 'Yavrular gelişimini tamamlamadan yumurtadan larva/tırtıl hâlinde çıkar.', effect: 'Ana canlıya benzemek için başkalaşım (metamorfoz) geçirirler.' },
        { cause: 'Yumurta kanalında sperm ve yumurta çekirdeklerinin kaynaşması', process: 'Döllenmiş ilk hücre olan zigot bölünerek çoğalıp döl yatağına yerleşir.', effect: 'Zigot → Embriyo → Fetüs → Bebek aşamalarıyla sağlıklı gelişim gerçekleşir.' }
      ],
      qa: [
        { q: 'İnsanda döllenme nerede gerçekleşir, bebek nerede büyür?', a: 'Döllenme YUMURTA KANALINDA gerçekleşir; embriyo ve fetüs ise DÖL YATAĞINDA (rahimde) büyür!' },
        { q: 'Kuşlar ile sürüngenler arasındaki en önemli üreme farkı nedir?', a: 'İkisi de yumurtayla çoğalır ama kuşlarda kuluçka ve yavru bakımı VARDIR, sürüngenlerde (ör. kertenkele) yavru bakımı YOKTUR.' }
      ],
      scientists: [
        { name: 'Sabuncuoğlu Şerefeddin (1385–1468)', era: 'Çağını Aşanlar • Türk Tıp ve Cerrahi Öncüsü', note: 'Amasya Darüşşifası’nda hekimlik yaptı; Cerrahiyyetü’l-Haniyye eserinde insan anatomisi ve tıbbi tedavileri ilk kez renkli çizimlerle anlattı.' }
      ],
      flashcards: [
        { front: 'Doğurarak üreyen ve yavrusunu sütle besleyen omurgalı grubu hangisidir?', back: 'Memeliler (İnsan, yarasa, yunus, balina, kedi)', detail: 'Yarasa uçan, yunus ise suda yaşayan memelidir!' },
        { front: 'Yumurta ile çoğalıp yavru bakımı YAPAN ve YAPMAYAN gruplar hangileridir?', back: 'Yavru bakımı VAR: Kuşlar • Yavru bakımı YOK: Balıklar, Kurbağalar, Sürüngenler', detail: 'Penguen ve kartal kuştur; yavrularına bakarlar.' },
        { front: 'Kelebeğin başkalaşım (metamorfoz) sırası nasıldır?', back: 'Yumurta → Tırtıl (Larva) → Pupa (Koza) → Ergin Kelebek', detail: 'Kurbağada ise Yumurta → Larva → İribaş → Dört bacaklı kurbağa şeklindedir.' },
        { front: 'İnsanda döllenme nerede olur ve embriyo nerede gelişir?', back: 'Döllenme: Yumurta kanalı • Gelişim: Döl yatağı (Rahim)', detail: 'Yumurta yumurtalıkta, sperm ise testiste üretilir.' },
        { front: 'İnsanda döllenme sonrası gelişim sırası nedir?', back: 'Zigot → Embriyo → Fetüs → Bebek', detail: 'Döllenmiş ilk yumurta hücresine zigot denir.' },
        { front: 'Ergenlikten itibaren kızlarda görülen âdet döngüsü nedir?', back: 'Döllenme olmadığında döl yatağı iç duvarının yenilenmesidir.', detail: 'Üreme sisteminin sağlıklı çalıştığını gösteren tamamen doğal bir süreçtir.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Aşağıdaki hayvanlardan hangisi DOĞURARAK çoğalır ve yavrusunu sütle besler?', options: ['Penguen', 'Yunus', 'Kurbağa', 'Kertenkele'], answer: 1, hints: ['Suda yaşasa da balık olmayan memeli canlıyı bul!', 'Penguen kuştur ve yumurtlar.'], explain: 'Yunus (ve balina, yarasa) bir memelidir; doğurarak ürer ve yavrusunu sütle besler.' },
        { type: 'mcq', q: 'Kelebeğin başkalaşım (metamorfoz) evrelerinin doğru sıralaması hangisidir?', options: ['Yumurta → Pupa → Tırtıl → Kelebek', 'Yumurta → Tırtıl (Larva) → Pupa → Ergin Kelebek', 'Tırtıl → Yumurta → Kelebek → Pupa', 'Yumurta → İribaş → Pupa → Kelebek'], answer: 1, hints: ['Önce yumurtadan yaprak yiyen tırtıl çıkar.', 'Tırtıl koza (pupa) ördükten sonra kelebek olur.'], explain: 'Kelebekte başkalaşım Yumurta → Tırtıl (Larva) → Pupa → Ergin Kelebek sırasıyla gerçekleşir.' },
        { type: 'mcq', q: 'İnsanda sperm ve yumurta hücresinin birleşerek döllenmenin gerçekleştiği yapı hangisidir?', options: ['Yumurtalık', 'Yumurta kanalı', 'Döl yatağı', 'Testis'], answer: 1, hints: ['Yumurtayı döl yatağına taşıyan tüp şeklindeki yapıdır.', 'Döl yatağı embriyonun büyüdüğü yerdir, döllenme yeri değil!'], explain: 'İnsanda döllenme dişi üreme sistemindeki yumurta kanalında gerçekleşir.' },
        { type: 'mcq', q: 'Döllenme sonrası insan yavrusunun gelişim evrelerinin doğru sırası aşağıdakilerden hangisidir?', options: ['Embriyo → Zigot → Fetüs → Bebek', 'Zigot → Fetüs → Embriyo → Bebek', 'Zigot → Embriyo → Fetüs → Bebek', 'Fetüs → Zigot → Embriyo → Bebek'], answer: 2, hints: ['Döllenmiş ilk tek hücreye Zigot denir.', 'Bebekten hemen önceki evre Fetüs’tür.'], explain: 'Doğru gelişim sırası Zigot → Embriyo → Fetüs → Bebek şeklindedir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Yarasa uçabilen bir canlı olmasına rağmen kuş değil memelidir ve doğurarak ürer.', answer: true, hints: ['Yarasa yavrusunu yumurtadan mı çıkarır yoksa doğurup sütle mi besler?', 'Köprü İstasyonu notunu hatırla.'], explain: 'Doğru! Yarasa uçabilen tek memeli grubudur; doğurarak çoğalır ve yavru bakımı yapar.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Kurbağa ve kertenkele gibi canlılarda yumurtadan çıkan yavrulara anne-baba uzun süre yavru bakımı yapar.', answer: false, hints: ['Kuşlar ve memeliler dışında yavru bakımı görülür mü?', 'Kurbağa yumurtalarını suya bırakır.'], explain: 'Yanlış! Kurbağalar (amfibiler), balıklar ve çoğu sürüngende yavru bakımı yoktur.' },
        { type: 'fill', q: 'Kurbağa ve kelebek gibi canlıların yumurtadan çıktıktan sonra ana canlıya benzemek için geçirdiği yapısal değişime ______ (metamorfoz) denir.', accepted: ['Başkalaşım', 'Baskalasim', 'Metamorfoz'], placeholder: 'Kavramı yaz...', hints: ['"B" harfi ile başlar.', 'Tırtılın kelebeğe, iribaşın kurbağaya dönüşmesidir.'], explain: 'Bu yapısal dönüşüm sürecine başkalaşım (metamorfoz) denir.' },
        { type: 'fill', q: 'İnsanda dişi üreme sisteminde embriyonun ve fetüsün doğuma kadar geliştiği yapıya ______ yatağı (rahim) denir.', accepted: ['Döl', 'Dol', 'Döl yatağı', 'Rahim'], placeholder: 'Tek kelime yaz...', hints: ['Diğer adı rahimdir.', '"D" harfi ile başlayan 3 harfli kelime.'], explain: 'Embriyo ve fetüs döl yatağında (rahimde) gelişir.' },
        { type: 'match', q: 'Hayvanları üreme ve yavru bakımı özellikleriyle eşleştir:', pairs: [{ left: 'Yarasa ve Yunus', right: 'Doğurarak ürer • Yavru bakımı VAR' }, { left: 'Kaya Kartalı ve Penguen', right: 'Yumurta ile ürer • Yavru bakımı VAR' }, { left: 'Kurbağa', right: 'Yumurta ile ürer • Başkalaşım geçirir' }, { left: 'Kertenkele', right: 'Yumurta ile ürer • Yavru bakımı YOK' }], hints: ['Penguen ve kartal kuştur.', 'Kurbağa iribaş evresinden geçer.'], explain: 'Hayvan grupları doğum/yumurta, yavru bakımı ve başkalaşım özellikleriyle ayrılır.' },
        { type: 'match', q: 'İnsanda üreme yapılarını görevleriyle eşleştir:', pairs: [{ left: 'Yumurtalık', right: 'Yumurta hücresini üretir' }, { left: 'Yumurta Kanalı', right: 'Döllenmenin gerçekleştiği yerdir' }, { left: 'Testis', right: 'Sperm hücresini üretir' }, { left: 'Sperm Kanalı', right: 'Spermleri testislerden dışarı taşır' }], hints: ['Üretim yerleri Yumurtalık ve Testis’tir.', 'Taşıma ve döllenme kanallarda gerçekleşir.'], explain: 'Her üreme organı yeni bir canlının sağlıklı biçimde oluşmasında özelleşmiş görev taşır.' }
      ]
    },
    {
      week: 13, term: 1, dateRange: '14–18 Aralık', unitId: 'u3', unitName: '3. Ünite: Canlılarda Sistemler',
      topic: 'Sinir Sistemi ve Refleksler', rich: true,
      outcomes: [{ code: 'FB.6.3.6', text: 'Sinir sisteminin görevlerini model üzerinde bilimsel olarak gözlemleyebilme' }],
      summary: 'Vücudumuzdaki tüm sistemlerin uyumlu çalışmasını sağlayan Merkezî Sinir Sistemi (Beyin, Beyincik, Omurilik Soğanı, Omurilik), Çevresel Sinir Sistemi (nöron ağı) ve doğuştan/sonradan kazanılan refleksleri inceliyoruz.',
      sections: [
        {
          title: '1. Merkezî Sinir Sisteminin 4 Organı',
          text: 'Milyarlarca sinir hücresinden (nöron) oluşan sinir sistemi Merkezî ve Çevresel olarak ikiye ayrılır. Merkezî Sinir Sisteminin 4 temel organı:',
          bullets: [
            'Beyin: Öğrenme, hafıza, düşünme, hayal kurma, konuşma, istemli hareketler, acıkma/susama/uyku ve 5 duyu organının merkezidir.',
            'Beyincik: Vücudun DENGE ve kas uyumu merkezidir (bisiklet sürme, tek ayak üstünde durma).',
            'Omurilik Soğanı: Solunum, dolaşım, sindirim, boşaltım gibi hayati iç organları; ayrıca yutma, çiğneme, öksürme, hapşırma ve kusmayı yönetir (Hayat düğümü!).',
            'Omurilik: REFLEKS davranışlarını yönetir ve beyin ile vücut organları arasında sinir iletimini sağlar.'
          ]
        },
        {
          title: '2. Refleks Çeşitleri (Doğuştan vs. Sonradan Kazanılan)',
          text: 'Vücudun uyarılara karşı istemsiz ve çok hızlı verdiği tepkilere REFLEKS denir (yönetim merkezi: Omurilik):',
          bullets: [
            'Doğuştan (Kalıtsal) Refleksler: Tüm insanlarda doğuştan vardır — sıcak cisimden eli çekme, iğne batınca el çekme, göz bebeğinin ışıkta küçülmesi, diz kapağı refleksi, bebekte emme.',
            'Sonradan Kazanılan (Şartlı) Refleksler: Önce beyinle öğrenilip tekrarlandıkça omuriliğe devredilir — limon görünce ağız sulanması, bisiklet sürme, yüzme, örgü örme, dans etme!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Sıcak Tencereye Dokununca Neden Düşünmeden Elini Çekersin?',
        text: 'Eğer sinyal önce beynine gidip “Elim yanıyor, çeksem mi?” diye düşünseydin elin ciddi biçimde yanardı! Omurilik devreye girip saniyenin çok küçük bir kesrinde kaslara “ÇEK!” emrini gönderir; acıyı ise elini çektikten hemen sonra beyin algılar.'
      },
      causes: [
        { cause: 'Limonu daha önce tadıp ekşiliğini öğrenmiş olmak', process: 'Beyin bu bilgiyi kaydedip alışkanlık olarak omuriliğe devreder.', effect: 'Limon görünce bile istemsizce ağız sulanır (sonradan kazanılan refleks).' },
        { cause: 'Beyincik bölgesinin zarar görmesi veya dengesinin bozulması', process: 'Kaslar arasındaki eşgüdüm sağlanamaz.', effect: 'Canlı düz yürüyemez, dengesini kaybeder ve uçamaz.' }
      ],
      qa: [
        { q: 'Öksürme ve hapşırma hangi sinir sistemi organının görevidir?', a: 'Hayati iç refleksler (hapşırma, öksürme, yutma, kusma, solunum ve dolaşım) OMURİLİK SOĞANI tarafından yönetilir.' },
        { q: 'Çevresel sinir sistemi ne işe yarar?', a: 'Vücudun en uç noktalarına kadar uzanan nöron ağıdır; duyu organlarından gelen uyarıları elektrik sinyaliyle merkezî sinir sistemine, emirleri de kas ve bezlere taşır.' }
      ],
      scientists: [
        { name: 'İbn-i Sina (980–1037)', era: 'Çağını Aşanlar • Sinir Sistemi ve Tıp', note: 'El-Kanun fi’t-Tıb (Tıbbın Kanunu) eserinde beynin duyu, hafıza ve hareket merkezlerini sınıflandırarak modern nörolojiye öncülük etti.' }
      ],
      flashcards: [
        { front: 'Merkezî Sinir Sistemini oluşturan 4 organ hangileridir?', back: 'Beyin, Beyincik, Omurilik Soğanı ve Omurilik', detail: 'Vücudun geri kalanına dağılan sinir ağı ise Çevresel Sinir Sistemidir.' },
        { front: 'Beyinin temel görevleri nelerdir?', back: 'Öğrenme, hafıza, düşünme, konuşma, istemli hareketler ve 5 duyu yönetimi', detail: 'Acıkma, susama ve uyku düzeni de beyin tarafından yönetilir.' },
        { front: 'Beyinciğin temel görevi nedir?', back: 'Vücudun denge ve kas hareketlerinin uyumunu sağlamak', detail: 'Bisiklet sürme ve ip üzerinde yürüme dengesini beyincik korur.' },
        { front: 'Omurilik Soğanı hangi hayati olayları yönetir?', back: 'Solunum, dolaşım, sindirim, boşaltım + hapşırma, öksürme, yutma, kusma', detail: 'İstemsiz çalışan iç organları kontrol ettiği için çok kritiktir.' },
        { front: 'Omuriliğin 2 temel görevi nedir?', back: '(1) Refleksleri yönetmek • (2) Beyin ile organlar arasında bilgi iletmek', detail: 'Sıcak cisimden el çekme refleksini omurilik yönetir.' },
        { front: 'Doğuştan ve Sonradan Kazanılan reflekse 2’şer örnek ver:', back: 'Doğuştan: Emme, göz bebeği küçülmesi • Sonradan: Limon görünce ağız sulanması, bisiklet sürme', detail: 'Sonradan kazanılan refleksler önce beyinle öğrenilir, sonra omurilik yönetir.' }
      ],
      quiz: [
        { type: 'mcq', q: 'İki tekerlekli bisiklet sürerken vücudun dengesini ve kas uyumunu sağlayan merkezî sinir sistemi organı hangisidir?', options: ['Omurilik soğanı', 'Beyincik', 'Omurilik', 'Hipofiz'], answer: 1, hints: ['Denge kelimesini görünce aklına gelen ilk organdır!', 'Beynin arka alt kısmında bulunur.'], explain: 'Beyincik vücudun denge ve kas uyumu merkezidir.' },
        { type: 'mcq', q: 'Solunum, dolaşım, sindirim gibi istemsiz iç organ sistemleri ile öksürme ve hapşırma olaylarını hangi organ yönetir?', options: ['Beyin', 'Beyincik', 'Omurilik soğanı', 'Omurilik'], answer: 2, hints: ['“Hayat düğümü” olarak da bilinir.', 'Omurilik ile karıştırma; soğan şeklinde yapıdır.'], explain: 'Omurilik soğanı solunum, dolaşım, sindirim, hapşırma ve yutma gibi hayati olayları yönetir.' },
        { type: 'mcq', q: 'Aşağıdakilerden hangisi SONRADAN KAZANILAN (şartlı) bir reflekstir?', options: ['Yeni doğan bebeğin emmesi', 'Yüksek ışıkta göz bebeğinin küçülmesi', 'Limon görünce ağzın sulanması', 'İğne batan elin hızla çekilmesi'], answer: 2, hints: ['Önce öğrenilip deneyimle kazanılan davranışı bul!', 'Limonu hiç tatmamış bir bebeğin ağzı sulanır mı?'], explain: 'Limon görünce ağız sulanması tadı öğrenildikten sonra oluşan sonradan kazanılan bir reflekstir.' },
        { type: 'mcq', q: 'Problem çözme, hayal kurma, konuşma ve 5 duyu organından gelen bilgileri değerlendirme hangi organın görevidir?', options: ['Beyin', 'Beyincik', 'Omurilik', 'Omurilik soğanı'], answer: 0, hints: ['Öğrenme ve hafıza merkezimizdir.', 'Kafatasındaki en büyük sinir sistemi organıdır.'], explain: 'Beyin öğrenme, hafıza, problem çözme ve duyu değerlendirme merkezidir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Sıcak bir cisme dokununca elin hızla geri çekilmesi doğuştan gelen bir reflekstir ve omurilik tarafından yönetilir.', answer: true, hints: ['Tüm insanlarda öğrenmeye gerek kalmadan gerçekleşir.', 'Reflekslerin yönetim merkezi omuriliktir.'], explain: 'Doğru! Sıcak cisimden el çekme doğuştan gelen bir reflekstir ve omurilik tarafından yönetilir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Çevresel sinir sistemi yalnızca beyin ve beyincikten oluşur.', answer: false, hints: ['Beyin ve beyincik MERKEZÎ sinir sisteminin parçalarıdır.', 'Çevresel sinir sistemi tüm vücudu saran sinir ağıdır.'], explain: 'Yanlış! Beyin, beyincik, omurilik soğanı ve omurilik Merkezî Sinir Sistemidir.' },
        { type: 'fill', q: 'Vücudun ani uyarılara karşı istemsiz ve çok hızlı verdiği tepkilere ______ denir.', accepted: ['Refleks'], placeholder: 'Tek kelime yaz...', hints: ['Omurilik tarafından yönetilir.', '"R" harfi ile başlar.'], explain: 'Ani ve istemsiz tepkilere refleks denir.' },
        { type: 'fill', q: 'Sinir sisteminde uyarıları elektrik sinyali hâlinde taşıyan sinir hücrelerine ______ adı verilir.', accepted: ['Nöron', 'Noron'], placeholder: 'Tek kelime yaz...', hints: ['Çevresel sinir sistemini oluşturan özelleşmiş hücrelerdir.', '"N" harfi ile başlar.'], explain: 'Sinir hücrelerine nöron denir.' },
        { type: 'match', q: 'Merkezî sinir sistemi organlarını görevleriyle eşleştir:', pairs: [{ left: 'Beyin', right: 'Hafıza, problem çözme ve 5 duyu merkezi' }, { left: 'Beyincik', right: 'Denge ve kas hareketlerinin uyumu' }, { left: 'Omurilik Soğanı', right: 'Solunum, dolaşım, hapşırma ve yutma' }, { left: 'Omurilik', right: 'Refleks yönetimi ve bilgi iletimi' }], hints: ['Denge → Beyincik, Refleks → Omurilik.', 'Solunum/dolaşım → Omurilik soğanı.'], explain: 'Merkezî sinir sisteminin 4 organı arasında kusursuz bir iş bölümü vardır.' },
        { type: 'match', q: 'Refleks örneklerini türleriyle eşleştir:', pairs: [{ left: 'Bebeğin emmesi', right: 'Doğuştan (Kalıtsal) Refleks' }, { left: 'Diz kapağına vurunca bacağın fırlaması', right: 'Doğuştan Refleks (Test)' }, { left: 'Limon görünce ağız sulanması', right: 'Sonradan Kazanılan Refleks' }, { left: 'Bisiklet sürme ve yüzme alışkanlığı', right: 'Sonradan Kazanılan (Öğrenilmiş)' }], hints: ['Öğrenilmeden yapılanlar doğuştan, deneyimle edinilenler sonradan kazanılandır.', 'Limon ve bisiklet sonradan kazanılır.'], explain: 'Refleksler doğuştan gelen ve sonradan kazanılan olmak üzere iki gruba ayrılır.' }
      ]
    },
    {
      week: 14, term: 1, dateRange: '21–25 Aralık', unitId: 'u3', unitName: '3. Ünite: Canlılarda Sistemler',
      topic: 'İç Salgı Bezleri, Ergenlik ve Sistemlerin Sağlığı + 3. Ünite Tekrarı', rich: true,
      outcomes: [
        { code: 'FB.6.3.7', text: 'İç salgı bezlerinin vücut için önemini yapılandırabilme' },
        { code: 'FB.6.3.8', text: 'Çocukluktan ergenliğe geçişte oluşan bedensel ve ruhsal değişimleri genelleyebilme' },
        { code: 'FB.6.3.9', text: 'Denetleyici ve düzenleyici sistemlerin sağlığı için yapılması gerekenlerle ilgili bilgi toplayabilme' }
      ],
      summary: 'Kan yoluyla hormon salgılayarak sinir sistemiyle el ele çalışan 5 iç salgı bezini (Hipofiz, Tiroit, Böbrek Üstü, Pankreas, Eşeysel Bezler), ergenlik dönemindeki değişimleri, sistem sağlığını ve 3. Ünite Çağını Aşanlar bilginlerini öğreniyoruz.',
      sections: [
        {
          title: '1. 5 İç Salgı Bezi ve Hormonları',
          text: 'İç salgı bezleri ürettikleri HORM0N adı verilen kimyasal habercileri doğrudan kana verir (sinir sisteminden daha yavaş ama daha uzun süreli etki eder):',
          bullets: [
            'Hipofiz Bezi: Büyüme hormonunu salgılar ve diğer tüm iç salgı bezlerinin çalışmasını düzenler (yönetici bez!).',
            'Tiroit Bezi: Tiroksin hormonuyla büyüme, gelişme ve hücrelerin enerji kullanım (metabolizma) hızını ayarlar.',
            'Böbrek Üstü Bezleri: Korku, heyecan, öfke anında ADRENALİN salgılayarak kalp atışını ve solunumu hızlandırır.',
            'Pankreas: Kan şekeri yükselince İNSÜLİN (düşürür), düşünce GLUKAGON (yükseltir) salgılayarak şekeri dengeler.',
            'Eşeysel Bezler (Yumurtalık / Testis): Östrojen ve Testosteron salgılayarak ergenlik özelliklerini oluşturur.'
          ]
        },
        {
          title: '2. Ergenlik Dönemi ve Sistem Sağlığı',
          text: 'Çocukluktan yetişkinliğe geçiş olan ergenlikte hem bedensel hem ruhsal değişimler yaşanması tamamen normaldir:',
          bullets: [
            'Ortak Değişimler: Boy ve kilo artışı, ter salgısının artması, sivilce oluşumu, duygusal dalgalanma, kendi kararlarını alma isteği.',
            'Sistem Sağlığı: Dengeli beslenme, düzenli uyku ve spor, bisiklet/kaykayda kask takma (beyin/omurilik koruması!), stres yönetimi, satranç/kitap okuma, zararlı alışkanlıklardan uzak durma.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Sınavdan Önce Kalbin Neden Küt Küt Atar?',
        text: 'Heyecanlı bir maçta veya sözlüye kalktığında böbrek üstü bezlerin anında kana ADRENALİN salgılar! Kalbin hızlanır, kaslarına daha çok oksijen gider ve dikkatin zirveye çıkar. Tehlike veya heyecan geçince vücudun yeniden sakinleşir.'
      },
      causes: [
        { cause: 'Yemek yedikten sonra kandaki şeker düzeyinin yükselmesi', process: 'Pankreas kana İnsülin hormonu salgılar.', effect: 'Fazla glikoz hücrelere geçer ve kan şekeri normal seviyeye iner.' },
        { cause: 'Uzun süre aç kalınca kan şekerinin düşmesi', process: 'Pankreas kana Glukagon hormonu salgılar.', effect: 'Depolanmış şeker kana geçer ve kan şekeri normale yükselir.' }
      ],
      qa: [
        { q: 'Sinir sistemi ile iç salgı bezlerinin çalışma hızı arasındaki fark nedir?', a: 'Sinir sistemi elektrik sinyalleriyle ÇOK HIZLI ve kısa süreli, iç salgı bezleri ise kan yoluyla taşınan hormonlarla daha YAVAŞ ama UZUN SÜRELİ etki eder.' },
        { q: 'Ergenlik dönemini sağlıklı geçirmek için neler yapabiliriz?', a: 'Aile ve rehber öğretmenle açık iletişim kurmak, spor ve sanat hobilerine yönelmek, düzenli uyuyup dengeli beslenmek çok faydalıdır.' }
      ],
      scientists: [
        { name: 'Dr. Hatice Safiye Ali (1894–1952)', era: 'Çağını Aşanlar • Türkiye’nin İlk Kadın Tıp Doktoru', note: 'Anne ve çocuk sağlığı üzerine öncü çalışmalar yaptı, Süt Damlası Bakımevi’ni yöneterek binlerce çocuğun sağlıklı büyümesine katkı sağladı.' },
        { name: 'İbnül Avvam, İbnül Baytar & Sabuncuoğlu Şerefeddin', era: 'Çağını Aşanlar • 3. Ünite Özeti', note: 'Botanik, tarımsal çoğaltma ve tıp cerrahisi alanlarındaki eserleriyle canlı sistemlerinin anlaşılmasına büyük miras bıraktılar.' }
      ],
      flashcards: [
        { front: 'Diğer tüm iç salgı bezlerini yöneten ve büyüme hormonu salgılayan bez hangisidir?', back: 'Hipofiz Bezi', detail: 'Beynin alt kısmında nohut büyüklüğünde bulunur.' },
        { front: 'Korku ve heyecan anında hangi bez hangi hormonu salgılar?', back: 'Böbrek Üstü Bezleri → Adrenalin', detail: 'Kalp atışını, solunumu ve kan basıncını artırır.' },
        { front: 'Kan şekerini düşüren ve yükselten iki pankreas hormonu hangileridir?', back: 'Düşüren: İnsülin • Yükselten: Glukagon', detail: 'İkisi birlikte kan şekerini sağlıklı dengede tutar.' },
        { front: 'Tiroit bezinin salgıladığı hormon ve görevi nedir?', back: 'Tiroksin — metabolizma hızını, büyümeyi ve gelişmeyi düzenler.', detail: 'İyot eksikliğinde guatr hastalığı görülebilir.' },
        { front: 'Ergenlikte kız ve erkeklerde görülen ortak değişimlere 3 örnek ver:', back: 'Boy–kilo artışı, sivilce ve terleme artışı, duygusal dalgalanma', detail: 'Bu dönemde aile ve öğretmenlerle iletişim ve spor çok destekleyicidir.' },
        { front: 'Türkiye’nin ilk kadın tıp doktoru kimdir?', back: 'Dr. Hatice Safiye Ali', detail: 'Anne ve çocuk sağlığı alanında öncü çalışmalar yapmıştır.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Yemek yedikten sonra yükselen kan şekerini normal seviyeye düşüren hormon ve onu salgılayan bez hangisidir?', options: ['Adrenalin – Böbrek üstü bezi', 'İnsülin – Pankreas', 'Tiroksin – Tiroit', 'Glukagon – Hipofiz'], answer: 1, hints: ['Kan şekerini düzenleyen bez pankreastır.', 'Yüksek şekeri İNDİREN (İnsülin) hormonu seç!'], explain: 'Pankreas, yüksek kan şekerini normale düşürmek için İnsülin salgılar.' },
        { type: 'mcq', q: 'Diğer tüm iç salgı bezlerinin çalışmasını denetleyen ve büyüme hormonunu salgılayan yönetici bez hangisidir?', options: ['Tiroit bezi', 'Hipofiz bezi', 'Pankreas', 'Böbrek üstü bezi'], answer: 1, hints: ['Beynin alt kısmında yer alan “orkestra şefi” bezdir.', 'Büyüme hormonunun kaynağıdır.'], explain: 'Hipofiz bezi büyüme hormonunu salgılar ve diğer bezleri yönetir.' },
        { type: 'mcq', q: 'Aşağıdakilerden hangisi ergenlik döneminde yalnızca ERKEKLERE özgü bir değişimdir?', options: ['Boy ve kilonun artması', 'Yüzde sivilce çıkması', 'Sesin kalınlaşması ve sakal-bıyık çıkması', 'Duygusal dalgalanmalar yaşanması'], answer: 2, hints: ['Kız ve erkeklerde ortak olanları ele.', 'Testosteron hormonunun etkisini bul.'], explain: 'Sesin kalınlaşması, omuzların genişlemesi ve sakal-bıyık çıkması erkeklere özgü değişimlerdir.' },
        { type: 'mcq', q: 'Türkiye’nin ilk kadın tıp doktoru olarak anne ve çocuk sağlığı alanında öncü çalışmalar yapan bilim insanı kimdir?', options: ['Dilhan Eryurt', 'Hatice Safiye Ali', 'Sabuncuoğlu Şerefeddin', 'İbnül Baytar'], answer: 1, hints: ['Çağını Aşanlar 3. Ünite kartlarına bak!', 'Süt Damlası Bakımevi’ni yönetmiştir.'], explain: 'Dr. Hatice Safiye Ali, Türkiye’nin ilk kadın tıp doktorudur.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Uzun süre aç kalındığında düşen kan şekerini normale yükseltmek için pankreas Glukagon hormonu salgılar.', answer: true, hints: ['İnsülin düşürür, peki diğer pankreas hormonu ne yapar?', 'Glukagon depodaki şekeri kana verir.'], explain: 'Doğru! Pankreas düşük kan şekerini yükseltmek için Glukagon salgılar.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Bisiklet veya kaykay sürerken kask takmak sinir sistemimizi (özellikle beyni) darbelerden korumaya yardımcı olur.', answer: true, hints: ['Kafatası travmaları hangi sistemi etkiler?', 'Güvenlik alışkanlıklarını düşün.'], explain: 'Doğru! Kask takmak beyin ve sinir sistemini ciddi yaralanmalardan korur.' },
        { type: 'fill', q: 'Korku, heyecan ve sevinç anında böbrek üstü bezlerinden salgılanarak kalp atışını hızlandıran hormona ______ denir.', accepted: ['Adrenalin'], placeholder: 'Hormon adını yaz...', hints: ['Acil durum hormonudur.', '"A" harfi ile başlar.'], explain: 'Böbrek üstü bezleri heyecan ve korku anında Adrenalin salgılar.' },
        { type: 'fill', q: 'İç salgı bezlerinin üretip doğrudan kana verdiği kimyasal habercilere ______ adı verilir.', accepted: ['Hormon', 'Hormonlar'], placeholder: 'Tek kelime yaz...', hints: ['İnsülin, adrenalin ve tiroksin bunlara örnektir.', '"H" harfi ile başlar.'], explain: 'İç salgı bezlerinin salgılarına hormon denir.' },
        { type: 'match', q: 'İç salgı bezlerini salgıladıkları hormonlarla eşleştir:', pairs: [{ left: 'Hipofiz Bezi', right: 'Büyüme Hormonu' }, { left: 'Tiroit Bezi', right: 'Tiroksin (Metabolizma)' }, { left: 'Böbrek Üstü Bezi', right: 'Adrenalin (Korku/Heyecan)' }, { left: 'Pankreas', right: 'İnsülin ve Glukagon (Kan Şekeri)' }], hints: ['Tiroit → Tiroksin, Pankreas → İnsülin/Glukagon.', 'Hipofiz → Büyüme, Böbrek üstü → Adrenalin.'], explain: 'Her iç salgı bezi vücutta belirli bir dengeyi sağlayan özel hormonlar üretir.' },
        { type: 'match', q: '3. Ünite “Çağını Aşanlar” bilginlerini alanlarıyla eşleştir:', pairs: [{ left: 'İbnül Avvam', right: 'Bitkilerin vejetatif çoğaltılması ve tarım bilimi' }, { left: 'İbnül Baytar', right: '1400’den fazla bitki türünü sınıflandıran botanikçi' }, { left: 'Sabuncuoğlu Şerefeddin', right: 'Resimli cerrahi ve insan anatomisi öncüsü' }, { left: 'Hatice Safiye Ali', right: 'Türkiye’nin ilk kadın tıp doktoru' }], hints: ['Botanik → İbnül Baytar, İlk kadın doktor → Hatice Safiye Ali.', 'Cerrahi → Sabuncuoğlu Şerefeddin, Tarım → İbnül Avvam.'], explain: 'Canlılar ve tıp bilimi tarih boyunca çok değerli bilim insanlarının katkılarıyla ilerlemiştir.' }
      ]
    },

    // ==================== 4. ÜNİTE: IŞIĞIN YANSIMASI VE RENKLER (Hafta 15–18 — MEB 2025 Derinleştirilmiş) ====================
    {
      week: 15, term: 1, dateRange: '28 Aralık–1 Ocak', unitId: 'u4', unitName: '4. Ünite: Işığın Yansıması ve Renkler',
      topic: 'Işığın Yansıması ve Yansıma Kanunları', rich: true,
      outcomes: [
        { code: 'FB.6.4.1', text: 'Işığın farklı yüzeylerdeki yansıma olaylarına ilişkin bilimsel çıkarım yapabilme' },
        { code: 'FB.6.4.2', text: 'Işığın yansımasında gelen ışın, yansıyan ışın ve yüzeyin normali arasındaki ilişki ile ilgili kanıt kullanabilme' }
      ],
      summary: 'Işığın pürüzsüz yüzeylerdeki Düzgün Yansıması ile pürüzlü yüzeylerdeki Dağınık Yansımasını karşılaştırıyor; Yüzey Normali (N), Gelme Açısı ve Yansıma Açısı arasındaki 3 Yansıma Kanununu açıölçerli lazer tezgahında keşfediyoruz.',
      sections: [
        {
          title: '1. Düzgün Yansıma ve Dağınık Yansıma',
          text: 'Işık ışınlarının bir engele çarpıp geldiği ortama geri dönmesine YANSIMA denir:',
          bullets: [
            'Düzgün Yansıma (Ayna, durgun göl suyu, cilalı metal): Paralel gelen ışık ışınları yine paralel olarak yansır ve yüzeyde NET BİR GÖRÜNTÜ oluşur.',
            'Dağınık Yansıma (Buruşturulmuş alüminyum folyo, dalgalı su, kağıt, duvar): Paralel gelen ışınlar farklı yönlere dağılır; net görüntü oluşmaz ama odadaki her yeri rahatça görmemizi sağlar!'
          ]
        },
        {
          title: '2. Işığın 3 Yansıma Kanunu (Her Yüzeyde Geçerlidir!)',
          text: 'Yansıtıcı yüzeye dik (90°) olarak çizilen hayalî doğruya YÜZEYİN NORMALİ (N) denir:',
          bullets: [
            '1. Kanun: Gelen ışın, yansıyan ışın ve yüzeyin normali (N) aynı düzlemdedir.',
            '2. Kanun: Gelme açısı (gelen ışın ile normal arasındaki açı) daima Yansıma açısına (yansıyan ışın ile normal arasındaki açı) EŞİTTİR!',
            '3. Özel Durum (Dik Geliş): Normal üzerinden (0° gelme açısıyla, yani yüzeye 90° dik) gelen ışın kendi üzerinden geri yansır!',
            'Dikkat: Yansıma kanunları hem düzgün hem de dağınık yansımada (her mikro yüzeyde) eksiksiz geçerlidir!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Durgun Göle Taş Atınca Görüntün Neden Bozulur?',
        text: 'Durgun bir göl suyu ayna gibi pürüzsüz olduğundan ışığı düzgün yansıtır ve yüzünü net görürsün. Suya taş attığında dalgalar yüzeyi pürüzlü hâle getirir; yansıma dağınık yansımaya döner ve görüntü anında bulanıklaşır!'
      },
      causes: [
        { cause: 'Pürüzsüz ayna yüzeyine paralel ışık demeti gönderilmesi', process: 'Yüzeyin her noktasındaki normaller birbirine paraleldir.', effect: 'Işınlar paralel yansır (düzgün yansıma) ve net görüntü oluşur.' },
        { cause: 'Işık ışınının aynaya dik (normal üzerinden, 0° gelme açısıyla) gönderilmesi', process: 'Gelme açısı 0° olduğundan yansıma açısı da 0° olur.', effect: 'Işın geldiği yoldan aynen kendi üzerinden geri döner.' }
      ],
      qa: [
        { q: 'Bir ışık ışını ayna YÜZEYİ ile 30° açı yaparak geliyorsa yansıma açısı kaç derecedir?', a: 'Dikkat tuzağa düşme! Normal yüzeye 90° diktir. Yüzeyle açı 30° ise Normal ile açı (gelme açısı) 90° − 30° = 60°’dir. Yansıma açısı da 60° olur!' },
        { q: 'Dağınık yansımada yansıma kanunları geçerli midir?', a: 'Evet! Her bir ışık ışını çarptığı küçük eğimli noktada yine “gelme açısı = yansıma açısı” kuralına uyar; sadece noktaların eğimi farklı olduğu için ışınlar farklı yönlere gider.' }
      ],
      scientists: [
        { name: 'İbnülheysem (965–1040)', era: 'Çağını Aşanlar • Modern Optiğinin Kurucusu', note: 'Kitabü’l-Menazır (Optik Kitabı) eserinde görme olayının gözden çıkan ışınlarla değil, cisimlerden yansıyan ışığın göze girmesiyle gerçekleştiğini deneyleriyle kanıtladı.' }
      ],
      flashcards: [
        { front: 'Düzgün yansıma hangi yüzeylerde olur ve sonucu nedir?', back: 'Ayna, durgun su gibi pürüzsüz yüzeylerde olur; net görüntü oluşur.', detail: 'Paralel gelen ışınlar yine paralel yansır.' },
        { front: 'Dağınık yansıma hangi yüzeylerde olur ve sonucu nedir?', back: 'Buruşuk folyo, dalgalı su, duvar gibi pürüzlü yüzeylerde; net görüntü oluşmaz.', detail: 'Çevremizdeki nesnelerin gözümüzü almadan her açıdan görünmesini sağlar.' },
        { front: 'Yüzeyin Normali (N) nedir ve yüzeyle kaç derece açı yapar?', back: 'Yansıtıcı yüzeye tam 90° dik olarak çizilen hayalî doğrudur.', detail: 'Gelme ve yansıma açıları daima Normal ile ölçülür!' },
        { front: 'Gelme açısı 40° ise yansıma açısı ve ayna yüzeyiyle yapılan açı kaç derecedir?', back: 'Yansıma açısı = 40° • Yüzeyle yapılan açı = 50° (90° − 40°)', detail: 'Gelme açısı her zaman yansıma açısına eşittir.' },
        { front: 'Yüzeye dik (90°) gelen ışık ışınının gelme açısı kaçtır ve nasıl yansır?', back: 'Gelme açısı 0°’dir; ışın kendi üzerinden geri yansır.', detail: 'Normal ile çakışık geldiği için açısı 0° olur.' },
        { front: 'Görmenin cisimlerden yansıyan ışığın göze gelmesiyle oluştuğunu kanıtlayan bilgin kimdir?', back: 'İbnülheysem (Modern Optiğinin Kurucusu)', detail: 'Kitabü’l-Menazır eseriyle deneysel optik bilimini başlattı.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Yüzeyin normali ile 35° açı yaparak gelen bir lazer ışınının yansıma açısı kaç derecedir?', options: ['35°', '55°', '70°', '90°'], answer: 0, hints: ['Yansıma kanununu hatırla: Gelme açısı = Yansıma açısı.', 'Açı doğrudan normal ile verilmiş!'], explain: 'Gelme açısı 35° olduğundan yansıma açısı da 35°’dir.' },
        { type: 'mcq', q: 'Ayna YÜZEYİ ile 25° açı yaparak gelen bir ışık ışınının GELME AÇISI kaç derecedir?', options: ['25°', '50°', '65°', '90°'], answer: 2, hints: ['Gelme açısı yüzeyle değil, NORMAL ile yapılan açıdır!', 'Normal yüzeye 90° diktir: 90° − 25° = ?'], explain: 'Normal yüzeye 90° dik olduğundan gelme açısı 90° − 25° = 65° olur.' },
        { type: 'mcq', q: 'Aşağıdaki yüzeylerden hangisinde DÜZGÜN YANSIMA gerçekleşir ve net görüntü oluşur?', options: ['Buruşturulmuş alüminyum folyo', 'Dalgalı deniz yüzeyi', 'Durgun göl suyu ve düz ayna', 'Sıvalı duvar'], answer: 2, hints: ['Pürüzsüz ve parlak olan yüzeyi seç.', 'Dalgalı su ve buruşuk folyo ışığı dağıtır.'], explain: 'Durgun su ve düz ayna pürüzsüz yüzeyler olduğu için düzgün yansıma gerçekleşir.' },
        { type: 'mcq', q: 'Düz aynaya dik (90°) olarak gönderilen bir ışık ışını için hangisi DOĞRUDUR?', options: ['Gelme açısı 90°’dir', 'Gelme açısı 0°’dir ve kendi üzerinden geri yansır', 'Işın hiç yansımaz', 'Yansıma açısı 45° olur'], answer: 1, hints: ['Dik gelen ışın yüzeyin normaliyle tam çakışır.', 'Normalle arasındaki açı 0°’dir!'], explain: 'Normal üzerinden (0° gelme açısıyla) gelen ışın kendi üzerinden geri yansır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Işığın yansıma kanunları (gelme açısı = yansıma açısı) yalnızca düzgün yansımada geçerlidir, dağınık yansımada geçerli değildir.', answer: false, hints: ['Lazer tezgahında Pürüzlü Folyo modunu hatırla!', 'Pürüzlü yüzeyin her minik parçasında kural bozulur mu?'], explain: 'Yanlış! Yansıma kanunları hem düzgün hem de dağınık yansımada eksiksiz geçerlidir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Gelen ışın, yansıyan ışın ve yüzeyin normali aynı düzlemde yer alır.', answer: true, hints: ['1. Yansıma Kanunu’nu hatırla.', 'Üçü de tek bir kâğıt düzlemi üzerinde çizilebilir.'], explain: 'Doğru! Gelen ışın, yansıyan ışın ve normal aynı düzlemdedir.' },
        { type: 'fill', q: 'Yansıtıcı yüzeye 90° dik olarak çizilen hayalî doğruya yüzeyin ______ (N) denir.', accepted: ['Normali', 'Normal', 'N'], placeholder: 'Kavramı yaz...', hints: ['Büyük "N" harfi ile gösterilir.', 'Gelme ve yansıma açıları bu doğruya göre ölçülür.'], explain: 'Yüzeye dik hayalî doğruya yüzeyin normali (N) denir.' },
        { type: 'fill', q: 'Gelen ışın ile yansıyan ışın arasındaki toplam açı 80° ise bu ışının yansıma açısı ______ derecedir.', accepted: ['40', '40°'], placeholder: 'Sayıyı yaz...', hints: ['Normal bu toplam açıyı tam iki eşit parçaya böler!', '80 ÷ 2 = ?'], explain: 'Gelme açısı = Yansıma açısı olduğundan 80° ÷ 2 = 40° olur.' },
        { type: 'match', q: 'Yüzeyleri yansıma türleriyle eşleştir:', pairs: [{ left: 'Düz Ayna ve Cilalı Kaşık', right: 'Düzgün Yansıma (Net görüntü)' }, { left: 'Durgun Göl Suyu', right: 'Düzgün Yansıma (Doğal ayna)' }, { left: 'Buruşturulmuş Folyo', right: 'Dağınık Yansıma (Net görüntü yok)' }, { left: 'Rüzgârlı Dalgalı Deniz', right: 'Dağınık Yansıma (Bozuk görüntü)' }], hints: ['Pürüzsüz yüzeyler düzgün, pürüzlü/dalgalı yüzeyler dağınık yansıtır.', 'Durgun su düzgün, dalgalı su dağınıktır.'], explain: 'Yüzeyin pürüzsüzlük durumu yansımanın düzgün veya dağınık olmasını belirler.' },
        { type: 'match', q: 'Yansıma kavramlarını tanımlarıyla eşleştir:', pairs: [{ left: 'Yüzeyin Normali (N)', right: 'Yüzeye 90° dik hayalî çizgi' }, { left: 'Gelme Açısı', right: 'Gelen ışın ile Normal arasındaki açı' }, { left: 'Yansıma Açısı', right: 'Yansıyan ışın ile Normal arasındaki açı' }, { left: '0° Gelme Açısı', right: 'Işının kendi üzerinden geri dönmesi' }], hints: ['Açılar daima Normal ile ölçülür.', '0° dik gelişte ışın geri döner.'], explain: 'Yansıma kanunlarının doğru uygulanması bu dört temel kavrama dayanır.' }
      ]
    },
    {
      week: 16, term: 1, dateRange: '4–8 Ocak', unitId: 'u4', unitName: '4. Ünite: Işığın Yansıması ve Renkler',
      topic: 'Ayna Çeşitleri — Düz, Çukur ve Tümsek Aynalar', rich: true,
      outcomes: [{ code: 'FB.6.4.3', text: 'Günlük hayattaki ayna çeşitlerine ilişkin bilimsel çıkarım yapabilme' }],
      summary: 'Günlük yaşamda her yerde kullandığımız 3 ayna türünü — Düz Ayna (simetrik/eşit boy), Çukur Ayna (kaşığın iç yüzeyi, odaklayan/büyüten) ve Tümsek Ayna (kaşığın dış yüzeyi, geniş görüş alanı) — metal kaşık modeli ve kullanım alanlarıyla inceliyoruz.',
      sections: [
        {
          title: '1. Düz Ayna (Simetrik ve Eşit Boy)',
          text: 'Yansıtıcı yüzeyi dümdüz olan aynadır (boy aynası, banyo aynası, periskop, araç içi dikiz aynası):',
          bullets: [
            'Görüntü daima DÜZ, cisimle EŞİT boyda ve cismin aynaya uzaklığı = görüntünün aynaya uzaklığıdır.',
            'Görüntü SİMETRİKTİR (sağ elini kaldırınca görüntüde sol el kalkmış görünür; bu yüzden ambulansların önüne “AMBULANS” ters yazılır!).'
          ]
        },
        {
          title: '2. Küresel Aynalar: Çukur Ayna ve Tümsek Ayna',
          text: 'Parlak bir metal yemek kaşığının İKİ yüzeyi iki farklı küresel aynayı mükemmel örnekler:',
          bullets: [
            'Çukur Ayna (Kaşığın İÇ yüzeyi): Paralel ışınları ODAK noktasında toplar! Yakındaki cisimleri DÜZ ve BÜYÜK (diş hekimi aynası, makyaj aynası), uzaktakileri TERS gösterebilir. Kullanım: Dişçi aynası, makyaj aynası, el feneri, araba farı, teleskop, güneş fırını.',
            'Tümsek Ayna (Kaşığın DIŞ yüzeyi): Paralel ışınları DAĞITIR! Cisim nerede olursa olsun görüntü daima DÜZ ve KÜÇÜKTÜR; böylece çok GENİŞ bir görüş alanı sağlar! Kullanım: Araba yan aynaları, kavşak/viraj aynaları, otopark ve mağaza güvenlik aynaları.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Mutfaktaki Parlak Metal Kaşıkla 2 Ayna Deneyi!',
        text: 'Parlak bir yemek kaşığının İÇ yüzeyine (çukur ayna) uzaktan baktığında yüzünü TERS, çok yaklaştırdığında DÜZ ve BÜYÜK görürsün. Kaşığın DIŞ yüzeyine (tümsek ayna) baktığında ise yüzün her mesafede DÜZ ve KÜÇÜK görünür ama arkandaki tüm odayı genişçe görebilirsin!'
      },
      causes: [
        { cause: 'Çukur aynanın paralel ışınları tek bir odak noktasında toplaması', process: 'Güneş ışığı enerjisi tek bir noktada yoğunlaşır.', effect: 'Güneş fırınlarında yemek pişirilebilir ve araba farlarında güçlü ışık demeti elde edilir.' },
        { cause: 'Tümsek aynanın ışınları dağıtarak küçük ve düz görüntü oluşturması', process: 'Küçük bir ayna yüzeyine çok geniş bir çevre sığdırılır.', effect: 'Sürücüler viraj ve yan aynalarda kör noktaları güvenle görebilir.' }
      ],
      qa: [
        { q: 'Ambulansların ön kaputunda “AMBULANS” yazısı neden ters yazılır?', a: 'Düz aynada görüntü simetrik (sağ–sol ters) oluştuğu için öndeki aracın şoförü dikiz aynasına baktığında yazıyı doğru ve anında “AMBULANS” şeklinde okuyabilsin diye!' },
        { q: 'Düz aynadan 2 metre uzakta duran bir çocuk aynaya 0,5 m yaklaşırsa, çocuk ile görüntüsü arasındaki mesafe ne olur?', a: 'Yeni uzaklık 1,5 m olur; görüntü de aynanın 1,5 m arkasında olduğundan çocuk ile görüntüsü arası 1,5 + 1,5 = 3 metre olur.' }
      ],
      scientists: [
        { name: 'İbnülheysem — Bilgi İstasyonu', era: 'Çağını Aşanlar • Küresel Aynalar', note: 'Çukur ve tümsek (küresel) aynalarda odak noktası ve yansıma geometrisini ilk kez sistematik deneylerle açıklayan bilim insanıdır.' }
      ],
      flashcards: [
        { front: 'Düz aynada oluşan görüntünün 4 temel özelliği nedir?', back: 'Düz, cisimle eşit boyda, aynaya eşit uzaklıkta ve simetriktir.', detail: 'Boy aynası, periskop ve iç dikiz aynasında kullanılır.' },
        { front: 'Metal kaşığın İÇ yüzeyi ve DIŞ yüzeyi hangi aynalara örnektir?', back: 'İç yüzey: Çukur Ayna • Dış yüzey: Tümsek Ayna', detail: 'Evde her zaman deneyebileceğin hazır küresel ayna modelidir!' },
        { front: 'Çukur aynanın ışığa etkisi ve 4 kullanım alanı nedir?', back: 'Işığı odakta toplar • Dişçi aynası, makyaj aynası, araba farı, güneş fırını', detail: 'Yakındaki cisimleri düz ve büyük gösterir.' },
        { front: 'Tümsek aynanın ışığa etkisi, görüntü özelliği ve kullanım alanları nedir?', back: 'Işığı dağıtır • Daima düz ve küçük görüntü (geniş alan) • Yan ayna, viraj ve güvenlik aynası', detail: 'Trafikte kör noktaları görmek için vazgeçilmezdir.' },
        { front: 'Ambulansların önünde yazı neden ters basılır?', back: 'Öndeki sürücü düz dikiz aynasından simetrik yansımayla düz okusun diye.', detail: 'Düz aynada sağ ve sol yer değiştirir.' },
        { front: 'Düz aynaya 3 m uzaklıktaki cisim ile görüntüsü arası kaç metredir?', back: '6 metre (3 m + 3 m)', detail: 'Cismin aynaya uzaklığı görüntünün aynaya uzaklığına her zaman eşittir.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Mağaza güvenlik aynaları, kavşak/viraj aynaları ve araç yan aynalarında geniş görüş alanı sağlamak için hangi ayna kullanılır?', options: ['Düz ayna', 'Çukur ayna', 'Tümsek ayna', 'Cam prizma'], answer: 2, hints: ['Görüntüyü küçültüp çok geniş bir alanı gösteren aynayı seç.', 'Kaşığın dış yüzeyine benzer!'], explain: 'Tümsek aynalar ışığı dağıtarak geniş bir alanı daima düz ve küçük gösterir.' },
        { type: 'mcq', q: 'Diş hekimlerinin dişleri yakından BÜYÜK görmek için kullandığı ayna türü hangisidir?', options: ['Çukur ayna', 'Tümsek ayna', 'Düz ayna', 'Buzlu cam'], answer: 0, hints: ['Yakındaki cisimleri büyüten ve kaşığın iç yüzeyine benzeyen aynadır.', 'Makyaj aynalarında da kullanılır.'], explain: 'Çukur aynalar yakındaki cisimleri düz ve olduğundan büyük gösterir.' },
        { type: 'mcq', q: 'Düz aynanın 4 metre önünde duran bir öğrenci aynaya 1 metre yaklaşırsa, öğrencinin yeni görüntüsü ile kendi arasındaki toplam mesafe kaç metre olur?', options: ['3 m', '4 m', '6 m', '8 m'], answer: 2, hints: ['Öğrencinin aynaya yeni uzaklığı: 4 − 1 = 3 m.', 'Görüntü de aynanın 3 m arkasında olduğuna göre ikisi arası kaç m?'], explain: 'Öğrenci aynaya 3 m, görüntüsü de 3 m uzaklıkta olduğundan aralarındaki mesafe 3 + 3 = 6 metredir.' },
        { type: 'mcq', q: 'Parlak bir metal kaşığın DIŞ yüzeyine bakan bir öğrenci kendini nasıl görür?', options: ['Her mesafede düz ve küçük', 'Her mesafede ters ve büyük', 'Yalnızca eşit boyda', 'Hiç görüntü oluşmaz'], answer: 0, hints: ['Kaşığın dış yüzeyi hangi ayna türüdür?', 'Tümsek aynada görüntü özelliği hiç değişmez.'], explain: 'Kaşığın dış yüzeyi tümsek aynadır; görüntü her zaman düz ve küçüktür.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Çukur aynalar paralel gelen güneş ışınlarını tek bir odak noktasında topladığı için güneş fırınlarında kullanılabilir.', answer: true, hints: ['Işığı toplayan (odaklayan) ayna hangisidir?', 'Güneş enerjisini bir noktada biriktirmek sıcaklığı artırır.'], explain: 'Doğru! Çukur aynalar ışınları odak noktasında toplar; bu özellik güneş fırınlarında ve farlarda kullanılır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Düz aynada oluşan görüntü cisimden her zaman daha küçüktür.', answer: false, hints: ['Sabah evdeki boy aynasına baktığında kendini küçük mü görüyorsun?', 'Düz aynada cismin boyu ile görüntünün boyu nasıldır?'], explain: 'Yanlış! Düz aynada görüntünün boyu daima cismin boyuna EŞİTTİR.' },
        { type: 'fill', q: 'Parlak bir metal yemek kaşığının İÇ yüzeyi ______ aynaya örnektir.', accepted: ['çukur', 'cukur'], placeholder: 'Ayna türünü yaz...', hints: ['İçe doğru kavisli olan ayna türüdür.', '"Ç" harfi ile başlar.'], explain: 'Kaşığın iç yüzeyi çukur ayna, dış yüzeyi tümsek aynadır.' },
        { type: 'fill', q: 'Ambulansların önündeki yazının ters yazılmasının nedeni düz aynada görüntünün ______ (sağ–sol ters) oluşmasıdır.', accepted: ['simetrik', 'ters'], placeholder: 'Özelliği yaz...', hints: ['Sağ elini kaldırınca görüntüde sol elin kalkması özelliğidir.', '"S" harfi ile başlar.'], explain: 'Düz aynada görüntü simetrik oluştuğu için öndeki sürücü ters yazıyı düz okur.' },
        { type: 'match', q: 'Günlük araçları kullandıkları ayna çeşidiyle eşleştir:', pairs: [{ left: 'Boy aynası ve periskop', right: 'Düz Ayna' }, { left: 'Dişçi aynası ve makyaj aynası', right: 'Çukur Ayna (Büyüten)' }, { left: 'Güneş fırını ve araba farı', right: 'Çukur Ayna (Odaklayan)' }, { left: 'Araç yan aynası ve kavşak aynası', right: 'Tümsek Ayna (Geniş görüş)' }], hints: ['Geniş alan → Tümsek, Odaklama/Büyütme → Çukur.', 'Periskopta iki adet düz ayna vardır.'], explain: 'Her ayna türü sağladığı görüntü ve ışın yönlendirme özelliğine göre farklı yerlerde kullanılır.' },
        { type: 'match', q: 'Ayna türlerini görüntü özellikleriyle eşleştir:', pairs: [{ left: 'Düz Ayna', right: 'Düz, eşit boyda ve simetrik' }, { left: 'Tümsek Ayna', right: 'Her zaman düz ve küçük' }, { left: 'Çukur Ayna (Yakın)', right: 'Düz ve büyük' }, { left: 'Çukur Ayna (Uzak)', right: 'Ters görüntü oluşturabilir' }], hints: ['Yakından büyüten çukur aynadır.', 'Her zaman düz ve küçük olan tümsek aynadır.'], explain: 'Düz ve tümsek aynalarda görüntü tipi sabitken, çukur aynada cismin uzaklığına göre değişir.' }
      ]
    },
    {
      week: 17, term: 1, dateRange: '11–15 Ocak', unitId: 'u4', unitName: '4. Ünite: Işığın Yansıması ve Renkler',
      topic: 'Işığın Soğurulması, Beyaz Işık ve Güneş Enerjisi', rich: true,
      outcomes: [
        { code: 'FB.6.4.4', text: 'Işığın madde ile etkileşimi sonucunda soğurulabileceğini bilimsel olarak gözlemleyebilme' },
        { code: 'FB.6.4.5', text: 'Beyaz ışığın tüm ışık renklerinin bileşiminden oluştuğuna ilişkin bilimsel çıkarım yapabilme' },
        { code: 'FB.6.4.7', text: 'Güneş enerjisinin günlük hayat ve teknolojideki yenilikçi uygulamalarına ilişkin eleştirel düşünebilme' }
      ],
      summary: 'Maddelerin ışığı tutmasına (soğurulma) bağlı sıcaklık artışını, koyu ve açık renk farkını, prizma ve Newton Çarkı ile beyaz ışığın 7 renkten oluştuğunu (KuTuSaYaMaM), Radyometreyi ve yenilenebilir Güneş Enerjisi teknolojilerini öğreniyoruz.',
      sections: [
        {
          title: '1. Işığın Soğurulması, Radyometre ve Güneş Enerjisi',
          text: 'Işık bir enerji türüdür! Bir madde tarafından tutulan ışık enerjisi ISI enerjisine dönüşür; buna IŞIĞIN SOĞURULMASI denir:',
          bullets: [
            'Koyu renkli yüzeyler (özellikle SİYAH) ışığı EN ÇOK soğurur ve en fazla ısınır. Açık renkli yüzeyler (özellikle BEYAZ) ışığın çoğunu yansıtır ve daha serin kalır!',
            'Radyometre (Işık Değirmeni): Bir yüzü siyah, diğer yüzü beyaz kanatçıkların ışık enerjisiyle dönerek ışığın bir enerji türü olduğunu kanıtlayan araçtır.',
            'Güneş Enerjisi Kullanım Alanları: Güneş panelleri (elektrik üretimi), güneş kolektörleri (su ısıtma), deniz suyundan tatlı su arıtma, seralar, sokak lambaları ve hesap makineleri.'
          ]
        },
        {
          title: '2. Beyaz Işığın 7 Rengi: Cam Prizma ve Newton Çarkı',
          text: 'Güneş’ten gelen beyaz ışık aslında tek bir renk değil, gökkuşağındaki TÜM renklerin birleşimidir:',
          bullets: [
            'Beyaz ışık cam prizmadan geçirildiğinde 7 renge ayrılır: Kırmızı – Turuncu – Sarı – Yeşil – Mavi – Lacivert – Mor (Kolay şifre: Ku-Tu-Sa-Ya-Ma-M / lacivertle 7 renk!).',
            'Newton Çarkı: Üzerinde bu renklerin bulunduğu çark çok hızlı döndürüldüğünde gözümüz tüm renkleri birleşmiş yani BEYAZ olarak algılar!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Yazın Neden Beyaz Tişört, Kışın Koyu Mont Giyeriz?',
        text: 'Yazın güneş altında siyah bir arabanın kaputu el yakacak kadar ısınırken beyaz araba çok daha serin kalır! Aynı sebeple sıcak ülkelerde evlerin dış cepheleri beyaza boyanır, çatıdaki güneş su ısıtıcılarının boruları ise ışığı maksimum soğursun diye siyaha boyanır.'
      },
      causes: [
        { cause: 'Siyah ve beyaz kutuların güneş altında 60 dakika bekletilmesi', process: 'Siyah kutu ışığın neredeyse tamamını soğurup ısıya çevirir; beyaz kutu büyük kısmını yansıtır.', effect: 'Siyah kutudaki termometre sıcaklığı beyaz kutudakinden çok daha fazla yükselir.' },
        { cause: '7 renkli Newton Çarkı’nın yüksek hızda döndürülmesi', process: 'Gözümüz art arda hızla geçen tüm renkleri tek bir birleşim olarak algılar.', effect: 'Çark gözümüzde BEYAZ görünür ve beyaz ışığın tüm renklerin karışımı olduğu kanıtlanır.' }
      ],
      qa: [
        { q: 'Güneş altında unutulan renkli kumaşların veya posterlerin rengi zamanla neden solar?', a: 'Kumaştaki boya maddeleri uzun süre güneş ışığını soğurduğu için kimyasal yapısı değişir ve renkleri solar!' },
        { q: 'Güneş enerjisi neden “yenilenebilir ve temiz” bir enerji kaynağıdır?', a: 'Tükenmez bir doğal kaynaktır ve elektrik/ısı üretirken fosil yakıtlar gibi zararlı sera gazı veya hava kirliliği oluşturmaz.' }
      ],
      scientists: [
        { name: 'Isaac Newton (1643–1727)', era: 'Çağını Aşanlar • Prizma ve Renk Tayfı', note: 'Güneş ışığını cam prizmadan geçirerek beyaz ışığın tek renk değil, tüm gökkuşağı renklerinin birleşimi olduğunu ve Newton Çarkı’nı dünyaya kanıtladı.' }
      ],
      flashcards: [
        { front: 'Işığın soğurulması nedir ve hangi enerji dönüşümü gerçekleşir?', back: 'Işığın madde tarafından tutulmasıdır; Işık enerjisi → Isı enerjisine dönüşür.', detail: 'Koyu renkler en çok, açık renkler en az soğurur.' },
        { front: 'Güneş altında siyah, mavi ve beyaz kutulardan hangisi en çok, hangisi en az ısınır?', back: 'En çok: Siyah • Orta: Mavi • En az: Beyaz', detail: 'Siyah neredeyse tüm ışığı soğurur; beyaz ise yansıtır.' },
        { front: 'Beyaz ışık cam prizmadan geçince hangi 7 renge ayrılır?', back: 'Kırmızı, Turuncu, Sarı, Yeşil, Mavi, Lacivert, Mor', detail: 'Gökkuşağı da yağmur damlacıklarının prizma gibi davranmasıyla oluşur!' },
        { front: 'Newton Çarkı hızla döndürüldüğünde hangi renkte görünür ve neyi kanıtlar?', back: 'BEYAZ görünür — beyaz ışığın tüm renklerin bileşimi olduğunu kanıtlar.', detail: 'Deney sekmesinde hızı %80 üstüne çıkararak canlı izleyebilirsin.' },
        { front: 'Radyometre (Işık Değirmeni) neyi kanıtlar?', back: 'Işığın bir enerji türü olduğunu (ışık enerjisinin hareket enerjisine dönüştüğünü).', detail: 'Siyah yüzler daha çok ısınıp dönmeyi sağlar.' },
        { front: 'Güneş enerjisinin 4 kullanım alanını say:', back: 'Güneş panelleri (elektrik), su ısıtma/arıtma, seralar, güneş ocakları/sokak lambaları', detail: 'Temiz ve yenilenebilir bir enerji kaynağıdır.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Güneşli bir bahçede 45 dakika bekletilen özdeş siyah, mavi ve beyaz kutulardaki sıcaklık artışı büyükten küçüğe nasıl sıralanır?', options: ['Beyaz > Mavi > Siyah', 'Siyah > Mavi > Beyaz', 'Mavi > Siyah > Beyaz', 'Hepsi eşit ısınır'], answer: 1, hints: ['Koyu renkler ışığı daha çok soğurur ve ısıya çevirir.', 'En koyu renk hangisidir?'], explain: 'Siyah ışığı en çok soğurduğu için en fazla, beyaz ise en çok yansıttığı için en az ısınır.' },
        { type: 'mcq', q: 'Üzerinde gökkuşağı renkleri bulunan Newton Çarkı çok hızlı döndürüldüğünde hangi renkte görünür?', options: ['Siyah', 'Kırmızı', 'Beyaz', 'Yeşil'], answer: 2, hints: ['Tüm ışık renkleri birleşince hangi ışık rengi oluşur?', 'Newton’un prizma deneyinin tam tersidir!'], explain: 'Tüm renkler hızla karıştığında gözümüz bunu beyaz olarak algılar.' },
        { type: 'mcq', q: 'Bir yüzü siyah, diğer yüzü beyaz kanatlara sahip olup üzerine ışık tutulduğunda dönmeye başlayan ve ışığın bir enerji türü olduğunu kanıtlayan araç hangisidir?', options: ['Dinamometre', 'Termometre', 'Radyometre', 'Periskop'], answer: 2, hints: ['Diğer adı “Işık Değirmeni”dir.', '"R" harfi ile başlar.'], explain: 'Radyometre, ışık enerjisinin hareket enerjisine dönüşebildiğini gösteren araçtır.' },
        { type: 'mcq', q: 'Güneş enerjili sıcak su sistemlerinde su borularının SİYAH renge boyanmasının temel sebebi nedir?', options: ['Daha şık görünmesi', 'Güneş ışığını en yüksek oranda soğurup suyu hızlı ısıtması', 'Işığı tamamen yansıtması', 'Paslanmayı hızlandırması'], answer: 1, hints: ['Siyah renk ışığı yansıtır mı yoksa soğurur mu?', 'Amacımız suyu olabildiğince çok ısıtmak!'], explain: 'Siyah yüzey güneş ışığını en çok soğurarak ısı enerjisine çevirir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Beyaz ışık tek bir renkten değil, kırmızıdan mora tüm ışık renklerinin birleşiminden oluşur.', answer: true, hints: ['Cam prizma ve gökkuşağı deneylerini hatırla.', 'Newton Çarkı da bunu kanıtlar.'], explain: 'Doğru! Beyaz ışık tüm renk tayfının birleşimidir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Yazın sıcak ve güneşli günlerde koyu siyah kıyafetler giymek açık renkli kıyafetlere göre bizi daha serin tutar.', answer: false, hints: ['Siyah kutu mu daha çok ısınıyordu beyaz kutu mu?', 'Serin kalmak için ışığı yansıtan rengi seçmeliyiz.'], explain: 'Yanlış! Açık renkli (beyaz) kıyafetler ışığı yansıttığı için yazın daha serin tutar.' },
        { type: 'fill', q: 'Işık ışınlarının bir madde tarafından tutulup ısı enerjisine dönüşmesi olayına ışığın ______ denir.', accepted: ['soğurulması', 'sogurulmasi', 'soğurulma', 'sogurulma'], placeholder: 'Kavramı yaz...', hints: ['Koyu renkli cisimlerde çok fazladır.', '"S" harfi ile başlar.'], explain: 'Maddenin ışığı tutup ısıya dönüştürmesine ışığın soğurulması denir.' },
        { type: 'fill', q: 'Beyaz ışığı gökkuşağı renklerine ayıran üçgen kesitli saydam cam araca cam ______ denir.', accepted: ['prizma', 'prizması'], placeholder: 'Tek kelime yaz...', hints: ['Newton’un deneyinde kullandığı üçgen camdır.', '"P" harfi ile başlar.'], explain: 'Cam prizma beyaz ışığı kırarak 7 rengine ayırır.' },
        { type: 'match', q: 'Optik araç ve uygulamaları görevleriyle eşleştir:', pairs: [{ left: 'Cam Prizma', right: 'Beyaz ışığı 7 rengine ayırır' }, { left: 'Newton Çarkı', right: 'Renklerin birleşip beyazı oluşturduğunu gösterir' }, { left: 'Radyometre', right: 'Işık enerjisinin hareket oluşturduğunu kanıtlar' }, { left: 'Güneş Paneli', right: 'Güneş ışığını doğrudan elektriğe çevirir' }], hints: ['Elektrik üreten güneş panelidir.', 'Dönerek beyaz görünen Newton Çarkı’dır.'], explain: 'Her araç ışığın enerji ve renk özelliklerinin farklı bir yönünü gösterir.' },
        { type: 'match', q: 'Günlük yaşam olaylarını bilimsel nedenleriyle eşleştir:', pairs: [{ left: 'Yazın beyaz evler ve açık kıyafetler', right: 'Işığın çoğunu yansıtıp serin kalmak' }, { left: 'Güneş altında unutulan tişörtün solması', right: 'Işığın soğurulmasıyla boyanın bozulması' }, { left: 'Çatıdaki siyah güneş kolektörü', right: 'Işığı maksimum soğurup su ısıtmak' }, { left: 'Yağmur sonrası gökkuşağı oluşumu', right: 'Su damlacıklarının beyaz ışığı renklere ayırması' }], hints: ['Solma olayı soğurulma sonucudur.', 'Gökkuşağı beyaz ışığın renklere ayrılmasıdır.'], explain: 'Işığın soğurulması ve tayf özellikleri günlük yaşamdaki birçok olayı açıklar.' }
      ]
    },
    {
      week: 18, term: 1, dateRange: '18–22 Ocak', unitId: 'u4', unitName: '4. Ünite: Işığın Yansıması ve Renkler',
      topic: 'Cisimlerin Siyah, Beyaz ve Renkli Görünmesi + 4. Ünite Tekrarı', rich: true,
      outcomes: [
        { code: 'FB.6.4.6', text: 'Cisimlerin siyah, beyaz ve renkli görünmesini bilimsel olarak gözlemleyebilme' },
        { code: 'FB.6.4.7', text: '4. Ünite optik ilkelerini ve Çağını Aşanlar bilginlerini değerlendirebilme' }
      ],
      summary: 'Işığın 3 ana rengini (Kırmızı, Yeşil, Mavi — RGB), ara renkleri (Sarı, Magenta, Cyan) ve karanlık bir odada farklı renkli fenerler altında cisimlerin neden renkli, beyaz veya SİYAH göründüğünü deneyle kavrayıp 1. Dönemi tamamlıyoruz.',
      sections: [
        {
          title: '1. Işığın Ana Renkleri (Kırmızı – Yeşil – Mavi) ve Ara Renkler',
          text: 'Boya renklerinden farklı olarak IŞIĞIN 3 ANA RENGİ vardır:',
          bullets: [
            'Işığın 3 Ana Rengi: Kırmızı (K), Yeşil (Y), Mavi (M). Üçü eşit oranda birleşirse BEYAZ IŞIK oluşur!',
            'Ara Renkler: Kırmızı + Yeşil = SARI • Kırmızı + Mavi = MAGENTA (Mor-Pembe) • Yeşil + Mavi = CYAN (Turkuaz).'
          ]
        },
        {
          title: '2. Cisimler Neden Renkli, Beyaz veya Siyah Görünür?',
          text: 'Altın Kural: Bir cisim üzerine düşen ışıktan HANGİ RENGİ YANSITIYORSA gözümüz onu o renkte görür; hiçbir rengi yansıtmıyorsa SİYAH görünür!',
          bullets: [
            'Beyaz Cisim: Üzerine düşen tüm renkleri yansıtır (Kırmızı fenerle bakarsan kırmızı, yeşil fenerle bakarsan yeşil, beyaz fenerle bakarsan beyaz görünür!).',
            'Siyah Cisim: Üzerine düşen TÜM renkleri soğurur; hangi feneri tutarsan tut daima SİYAH görünür!',
            'Renkli Cisim (Örn: Yeşil Yaprak): Yalnız kendi rengini (Yeşil) güçlü yansıtır. Kırmızı fenerle aydınlatılan yeşil yaprak kırmızıyı soğurur, yansıma olmaz → SİYAH görünür!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Kırmızı Sahne Spotu Altında Mavi Forma Neden Siyah Görünür?',
        text: 'Bir tiyatro sahnesinde yalnızca kırmızı spot ışığı yandığında mavi giyen bir oyuncunun forması simsiyah görünür! Çünkü mavi kumaş yalnızca mavi ışığı yansıtabilir; gelen kırmızı ışığı tamamen soğurduğu için göze hiç ışık ulaşmaz.'
      },
      causes: [
        { cause: 'Beyaz ışık altındaki kırmızı elmaya bakılması', process: 'Elma kırmızı ışığı gözümüze yansıtır, beyaz ışıktaki diğer tüm renkleri soğurur.', effect: 'Gözümüze yalnız kırmızı ışık geldiği için elmayı kırmızı görürüz.' },
        { cause: 'Karanlık odada yeşil yaprağa kırmızı fener tutulması', process: 'Yeşil yaprak kırmızı ışığı yansıtamaz ve tamamen soğurur.', effect: 'Göze yansıyan ışık ulaşmadığı için yaprak SİYAH görünür!' }
      ],
      qa: [
        { q: 'Karanlık odada beyaz bir topa mavi fener tutarsam top hangi renkte görünür?', a: 'Beyaz cisimler üzerine düşen her rengi yansıtır! Bu yüzden mavi fener altında beyaz top MAVİ görünür.' },
        { q: 'Sarı bir limona beyaz ışık altında baktığımızda neden sarı görünür?', a: 'Sarı, kırmızı ve yeşil ışığın birleşimidir; limon kırmızı ve yeşil ışığı birlikte yansıtıp maviyi soğurduğu için sarı görünür.' }
      ],
      scientists: [
        { name: 'İbnülheysem (965–1040)', era: 'Çağını Aşanlar • Optik ve Görme', note: 'Işığın cisimlerden yansıyarak göze ulaşmasıyla görme ve renk algısının oluştuğunu deneysel olarak kanıtladı.' },
        { name: 'Ali Kuşcu (1403–1474)', era: 'Çağını Aşanlar • Astronomi ve Matematik', note: 'Güneş ve Ay’ın hareketleri, ışık gölge ölçümleri ve İstanbul’daki medrese dersleriyle Osmanlı’da pozitif bilimlerin öncüsü oldu.' }
      ],
      flashcards: [
        { front: 'Işığın 3 ANA rengi hangileridir ve üçünün birleşimi ne verir?', back: 'Kırmızı, Yeşil, Mavi — Üçünün birleşimi BEYAZ ışık verir!', detail: 'Kısaca K–Y–M (RGB) olarak kodlanır.' },
        { front: 'Işığın 3 ARA rengi (K+Y, K+M, Y+M) nelerdir?', back: 'K+Y = Sarı • K+M = Magenta • Y+M = Cyan (Turkuaz)', detail: 'Kırmızı + Yeşil ışığın Sarı vermesi boya karışımından farklıdır!' },
        { front: 'Karanlık odada KIRMIZI fener altında YEŞİL yaprak hangi renkte görünür?', back: 'SİYAH görünür!', detail: 'Yeşil yaprak kırmızı ışığı soğurur, göze ışık yansıtmaz.' },
        { front: 'Karanlık odada MAVİ fener altında BEYAZ top hangi renkte görünür?', back: 'MAVİ görünür!', detail: 'Beyaz cisim üzerine hangi renk ışık gelirse onu aynen yansıtır.' },
        { front: 'Siyah bir terliğe beyaz, kırmızı veya yeşil fener tutarsak hangi renkte görünür?', back: 'Her zaman SİYAH görünür!', detail: 'Siyah cisimler üzerine düşen tüm renkleri soğurur.' },
        { front: '4. Ünitede optik ve astronomi öncüsü iki Çağını Aşanlar bilgini kimdir?', back: 'İbnülheysem (Modern Optik) ve Ali Kuşcu (Astronomi/Matematik)', detail: 'Her ikisi de deneysel gözlem ve ışık-gölge hesaplarıyla bilime yön verdi.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Karanlık bir odada YEŞİL bir yaprağa yalnızca KIRMIZI ışık veren fener tutulursa yaprak hangi renkte görünür?', options: ['Yeşil', 'Kırmızı', 'Sarı', 'Siyah'], answer: 3, hints: ['Yeşil yaprak sadece kendi rengini (yeşil) yansıtabilir.', 'Kırmızı ışığı soğurup hiç ışık yansıtmazsa ne renk görünür?'], explain: 'Yeşil yaprak kırmızı ışığı soğurur; göze ışık ulaşmadığı için SİYAH görünür.' },
        { type: 'mcq', q: 'Işığın 3 ana rengi aşağıdakilerden hangisidir?', options: ['Kırmızı – Sarı – Mavi', 'Kırmızı – Yeşil – Mavi', 'Siyah – Beyaz – Gri', 'Turuncu – Mor – Yeşil'], answer: 1, hints: ['Boya renkleriyle karıştırma; ekranlarda da kullanılan RGB renkleri!', 'Kırmızı + Yeşil = Sarı olduğuna göre Sarı ara renktir.'], explain: 'Işığın 3 ana rengi Kırmızı, Yeşil ve Mavi’dir.' },
        { type: 'mcq', q: 'Karanlık bir odada BEYAZ bir topa YEŞİL fener ışığı tutulursa top hangi renkte görünür?', options: ['Beyaz', 'Siyah', 'Yeşil', 'Kırmızı'], answer: 2, hints: ['Beyaz cisim üzerine düşen her rengi aynen yansıtır!', 'Fenerden hangi renk geliyor?'], explain: 'Beyaz top gelen yeşil ışığı doğrudan göze yansıttığı için YEŞİL görünür.' },
        { type: 'mcq', q: 'Kırmızı ışık ile Yeşil ışığın eşit oranda birleşmesiyle hangi ara renk ışık elde edilir?', options: ['Sarı', 'Magenta', 'Cyan', 'Siyah'], answer: 0, hints: ['RGB kesişim kümesini hatırla!', 'Kırmızı + Mavi = Magenta, Yeşil + Mavi = Cyan.'], explain: 'Kırmızı + Yeşil ışık birleşerek SARI ara rengini oluşturur.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Siyah bir cisim üzerine hangi renkte fener ışığı tutulursa tutulsun tüm ışığı soğurduğu için yine siyah görünür.', answer: true, hints: ['Karanlık odada siyah terlik deneyini hatırla.', 'Siyah renk ışığı yansıtır mı yoksa soğurur mu?'], explain: 'Doğru! Siyah cisimler üzerine düşen tüm ışık renklerini soğurduğundan her zaman siyah görünür.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Beyaz ışık altında kırmızı görünen bir elma, yalnızca kırmızı ışığı soğurduğu için kırmızı görünür.', answer: false, hints: ['Cisim soğurduğu renkte mi yoksa YANSITTIĞI renkte mi görünür?', 'Göze hangi ışık ulaşmalıdır?'], explain: 'Yanlış! Kırmızı elma kırmızıyı soğurmaz, aksine YANSITIR; diğer renkleri soğurur.' },
        { type: 'fill', q: 'Işığın üç ana rengi olan Kırmızı, Yeşil ve Mavi eşit oranda birleştiğinde ______ ışık elde edilir.', accepted: ['Beyaz'], placeholder: 'Rengi yaz...', hints: ['Güneş ışığının rengidir.', '"B" harfi ile başlar.'], explain: 'Kırmızı + Yeşil + Mavi ışık eşit oranda birleşince Beyaz ışık oluşur.' },
        { type: 'fill', q: 'Karanlık odada mavi bir deftere mavi fener tutulursa defter kendi rengini yansıttığı için ______ görünür.', accepted: ['Mavi'], placeholder: 'Rengi yaz...', hints: ['Gelen ışığın rengi ile cismin rengi aynı!', 'Kendi rengini güçlü yansıtır.'], explain: 'Mavi defter mavi ışığı yansıttığı için Mavi görünür.' },
        { type: 'match', q: 'Karanlık oda fener–cisim deney sonuçlarını eşleştir:', pairs: [{ left: 'Kırmızı Fener → Yeşil Yaprak', right: 'Siyah görünür (Soğurulur)' }, { left: 'Mavi Fener → Beyaz Top', right: 'Mavi görünür (Yansıtır)' }, { left: 'Beyaz Fener → Kırmızı Kalem', right: 'Kırmızı görünür' }, { left: 'Yeşil Fener → Siyah Terlik', right: 'Siyah görünür (Tümünü soğurur)' }], hints: ['Beyaz gelen rengi aynen yansıtır, siyah her zaman siyah kalır.', 'Farklı ana renkler birbirini soğurur.'], explain: 'Cisimlerin algılanan rengi gelen ışığın rengi ile cismin yansıtabildiği renge bağlıdır.' },
        { type: 'match', q: 'Işık renk karışımlarını ve bilginleri eşleştir:', pairs: [{ left: 'Kırmızı + Yeşil Işık', right: 'Sarı (Ara renk)' }, { left: 'Kırmızı + Mavi Işık', right: 'Magenta (Ara renk)' }, { left: 'Yeşil + Mavi Işık', right: 'Cyan / Turkuaz (Ara renk)' }, { left: 'İbnülheysem & Ali Kuşcu', right: '4. Ünite Optik ve Astronomi Öncüleri' }], hints: ['K+Y=Sarı, K+M=Magenta, Y+M=Cyan.', 'İbnülheysem ve Ali Kuşcu 4. Ünite Çağını Aşanlar bilginleridir.'], explain: 'Işığın ana renklerinin ikili birleşimleri ara renkleri oluşturur.' }
      ]
    },

    // ==================== 2. DÖNEM: 5. ÜNİTE — MADDENİN AYIRT EDİCİ ÖZELLİKLERİ (Hafta 19–25) ====================
    {
      week: 19, term: 2, dateRange: '8–12 Şubat', unitId: 'u5', unitName: '5. Ünite: Maddenin Ayırt Edici Özellikleri',
      topic: 'Genleşme ve Büzülme — Katı, Sıvı ve Gazlarda Hacim Değişimi', rich: true,
      outcomes: [
        { code: 'FB.6.5.1', text: 'Isı etkisiyle maddelerin genleşip büzüleceğine yönelik bilimsel gözleme dayalı tahmin edebilme' }
      ],
      summary: 'Katı, sıvı ve gaz hâldeki maddelerin ısı aldığında tanecikler arası mesafenin artarak hacminin büyümesi (genleşme), ısı verdiğinde tanecikler arası mesafenin azalarak hacminin küçülmesi (büzülme) ile günlük hayattaki örnekleri incelenir.',
      sections: [
        {
          title: '1. Genleşme ve Büzülme Nedir? Taneciklere Ne Olur?',
          text: 'Maddeler ısı alışverişi yaptığında hacimleri değişir; ancak maddenin tanecik SAYISI ve tanecik BÜYÜKLÜĞÜ kesinlikle değişmez!',
          bullets: [
            'Genleşme: Isı alan maddelerin tanecikleri hızlanır, birbirinden uzaklaşır ve maddenin hacmi ARTAR.',
            'Büzülme: Isı veren (soğuyan) maddelerin tanecikleri yavaşlar, birbirine yaklaşır ve maddenin hacmi AZALIR.',
            'Genleşme ve büzülme birbirinin tersi olaylardır; katı, sıvı ve gaz tüm maddelerde görülür (en fazla gazlarda, en az katılarda).'
          ]
        },
        {
          title: '2. Katılarda, Sıvılarda ve Gazlarda Günlük Hayat Örnekleri',
          text: 'Mühendislikten ev yaşamına kadar genleşme ve büzülme her yerde karşımıza çıkar:',
          bullets: [
            'Katılar: Yazın elektrik telleri genleşip sarkar, kışın büzülüp gerilir; tren raylarında ve köprülerde genleşme boşluğu bırakılır; sıkışmış metal kavanoz kapağı sıcak suda genleşip açılır; Paris’teki Eyfel Kulesi yazın yaklaşık 15 cm uzar!',
            'Sıvılar: Termometre içindeki renkli alkol/cıva ısınınca genleşip yükselir, soğuyunca büzülüp iner; ağzına kadar dolu çaydanlıktaki su ısınınca taşar.',
            'Gazlar: Sıcak suya konulan şişenin ağzındaki balon şişer, soğuk suda söner; güneş altında kalan bisiklet lastiği veya top şişer; sıcak hava balonları içindeki hava ısıtılıp genleşerek yükselir.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Elektrik Telleri Neden Yazın Gevşek Döşenir?',
        text: 'Eğer elektrik telleri yaz sıcağında dümdüz ve gergin bağlansaydı, kışın hava soğuyup teller büzüldüğünde boyları kısalır ve büyük bir gerilimle koparak elektrik kesintisine yol açardı. Mühendisler büzülme payını hesaplayarak telleri yazın hafif sarkık döşer!'
      },
      causes: [
        { cause: 'Maddenin dışarıdan ısı alması', process: 'Taneciklerin hareket hızı ve aralarındaki boşluk artar.', effect: 'Maddenin hacmi büyür (Genleşme — balon şişer, termometre yükselir).' },
        { cause: 'Maddenin çevreye ısı vermesi (soğuması)', process: 'Tanecikler yavaşlar ve birbirine yaklaşır.', effect: 'Maddenin hacmi küçülür (Büzülme — balon söner, elektrik teli gerilir).' }
      ],
      qa: [
        { q: 'Bir metal çubuk genleştiğinde içindeki taneciklerin sayısı veya boyutu büyür mü?', a: 'Hayır! Genleşmede taneciklerin ne sayısı ne de kendi boyutu değişir; yalnızca tanecikler arasındaki boşluk artar.' },
        { q: 'Aynı sıcaklık artışında katı, sıvı ve gazlardan hangisi en çok genleşir?', a: 'Tanecikleri arasındaki boşluk en fazla ve çekim kuvveti en zayıf olan GAZLAR en fazla genleşir (Gaz > Sıvı > Katı).' }
      ],
      scientists: [
        { name: 'Galileo Galilei (1564–1642)', era: 'Çağını Aşanlar • İlk Termoskop', note: 'Havanın ısınınca genleşmesi ve soğuyunca büzülmesi ilkesinden yararlanarak sıcaklık değişimini gösteren ilk termoskopu tasarladı.' }
      ],
      flashcards: [
        { front: 'Isı alan bir maddenin hacminin artmasına ne ad verilir?', back: 'Genleşme', detail: 'Tanecikler hızlanır ve aralarındaki mesafe artar.' },
        { front: 'Isı veren (soğuyan) bir maddenin hacminin azalmasına ne ad verilir?', back: 'Büzülme', detail: 'Tanecikler yavaşlar ve birbirine yaklaşır.' },
        { front: 'Genleşme sırasında maddenin tanecik sayısı ve büyüklüğü nasıl değişir?', back: 'DEĞİŞMEZ! Yalnızca tanecikler arası boşluk artar.', detail: 'En sık yapılan kavram yanılgısı taneciklerin şiştiğini sanmaktır.' },
        { front: 'Sıvılı termometrelerin çalışma prensibi nedir?', back: 'Sıvıların ısı alınca genleşip yükselmesi, ısı verince büzülüp inmesi.', detail: 'Sıcaklık arttıkça haznedeki sıvı ince cam boruda yukarı çıkar.' },
        { front: 'Sıcak suya tutulan balonlu şişenin ağzındaki balon neden şişer?', back: 'Şişenin içindeki HAVA (gaz) ısı alıp genleştiği için balonun içine dolar ve balonu şişirir.', detail: 'Soğuk suya konduğunda ise hava büzülür ve balon söner.' },
        { front: 'Yazın tren raylarında boşluk bırakılmasının ve Eyfel Kulesi’nin 15 cm uzamasının ortak sebebi nedir?', back: 'Katı metallerin yazın ısı alarak genleşmesi!', detail: 'Boşluk bırakılmazsa uzayan raylar birbirini itip bükülür.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Elektrik tellerinin yaz aylarında sarkıp kış aylarında gerginleşmesinin temel sebebi aşağıdakilerden hangisidir?', options: ['Yazın büzülme, kışın genleşme', 'Yazın ısı alarak genleşme, kışın ısı vererek büzülme', 'Yazın kütlenin artması', 'Kışın tellerin erimesi'], answer: 1, hints: ['Yazın hava sıcak olduğu için teller ısı alır.', 'Isı alan katıların boyu uzar mı kısalır mı?'], explain: 'Yazın ısınan metal teller genleşerek uzayıp sarkar; kışın soğuyunca büzülerek kısalır ve gerginleşir.' },
        { type: 'mcq', q: 'Ağzına balon geçirilmiş boş cam şişe 85 °C’taki sıcak su kabına daldırıldığında aşağıdakilerden hangisi gözlenir?', options: ['Balon söner ve şişenin içine kaçar', 'Şişedeki hava tanecikleri büzülür', 'Şişedeki hava genleşir ve balon şişer', 'Hiçbir değişiklik olmaz'], answer: 2, hints: ['Şişenin içinde aslında hava (gaz) vardır.', 'Isı alan gazların hacmi nasıl değişir?'], explain: 'Sıcak sudan ısı alan şişe içindeki hava genleşerek hacmini artırır ve ağzındaki balonu şişirir.' },
        { type: 'mcq', q: 'Bir madde ısı alarak genleştiğinde tanecikleri için aşağıdakilerden hangisi DOĞRUDUR?', options: ['Taneciklerin sayısı artar', 'Taneciklerin kendi boyutu büyür', 'Tanecikler arasındaki mesafe artar', 'Taneciklerin hareketi durur'], answer: 2, hints: ['Maddeye dışarıdan yeni tanecik eklenmiyor!', 'Hacim artışının sebebi taneciklerin arasındaki boşluktur.'], explain: 'Genleşmede tanecik sayısı ve boyutu değişmez; yalnızca tanecikler hızlanır ve aralarındaki mesafe artar.' },
        { type: 'mcq', q: 'Aşağıdaki olaylardan hangisi BÜZÜLMEYE örnektir?', options: ['Sıcak suda kavanoz kapağının gevşemesi', 'Güneşte bırakılan futbol topunun şişmesi', 'Kışın soğuk havada araba lastiklerinin hafifçe inmesi', 'Eyfel Kulesi’nin yazın 15 cm uzaması'], answer: 2, hints: ['Büzülme, maddenin ısı verip soğuyarak hacminin küçülmesidir.', 'Hangi seçenekte soğuma ve hacim azalması var?'], explain: 'Kışın soğuyan lastik içindeki hava ısı verip büzülür; bu yüzden lastik basıncı ve hacmi azalır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Sıvılı termometreler, içlerindeki sıvının sıcaklık değişimiyle genleşip büzülmesi ilkesiyle çalışır.', answer: true, hints: ['Termometre sıcak suya konunca içindeki renkli sıvı ne yapar?', 'Sıvının yükselmesi genleşme midir?'], explain: 'Doğru! Termometrelerdeki sıvı ısı alınca genleşip yükselir, ısı verince büzülüp aşağı iner.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Genleşme ve büzülme yalnızca katı maddelerde gerçekleşir; sıvı ve gazlarda görülmez.', answer: false, hints: ['Termometre (sıvı) ve sıcak hava balonu (gaz) örneklerini düşün!', 'Hangi hâl aslında en çok genleşir?'], explain: 'Yanlış! Katı, sıvı ve gazların tümü genleşir ve büzülür; hatta gazlar katı ve sıvılardan çok daha fazla genleşir.' },
        { type: 'fill', q: 'Isı alan maddelerin hacminin artmasına ______, ısı veren maddelerin hacminin azalmasına ise büzülme denir.', accepted: ['genleşme', 'genlesme'], placeholder: 'Kavramı yaz...', hints: ['"G" harfi ile başlar.', 'Yazın tren raylarının uzaması bu olaydır.'], explain: 'Isı alarak hacmin artmasına genleşme denir.' },
        { type: 'fill', q: 'Sıkışmış cam kavanozun metal kapağı sıcak suya tutulduğunda metal kapak camdan daha fazla ______ için kolayca açılır.', accepted: ['genleştiği', 'genlestigi', 'genleşir', 'genlesir'], placeholder: 'Fiili yaz...', hints: ['Sıcak su kapağa ısı verir.', 'Isı alan metalin hacmi artar.'], explain: 'Metal kapak ısı alınca camdan daha fazla genleşir ve kolayca açılır.' },
        { type: 'match', q: 'Günlük hayat örneklerini gerçekleştiği madde hâliyle eşleştir:', pairs: [{ left: 'Eyfel Kulesi’nin yazın 15 cm uzaması', right: 'Katı genleşmesi' }, { left: 'Termometredeki sıvının yükselmesi', right: 'Sıvı genleşmesi' }, { left: 'Sıcak sudaki şişenin balonunun şişmesi', right: 'Gaz genleşmesi' }, { left: 'Kışın elektrik tellerinin gerginleşmesi', right: 'Katı büzülmesi' }], hints: ['Demir kule ve teller katıdır.', 'Termometre sıvı, balon içi hava gazdır.'], explain: 'Katı, sıvı ve gaz tüm maddeler ısı alışverişiyle genleşip büzülür.' },
        { type: 'match', q: 'Isı alışverişi ile tanecik davranışlarını eşleştir:', pairs: [{ left: 'Isı Alma', right: 'Genleşme (Hacim artar)' }, { left: 'Isı Verme', right: 'Büzülme (Hacim azalır)' }, { left: 'Tanecik Sayısı', right: 'Genleşme ve büzülmede değişmez' }, { left: 'Tren Rayı Boşluğu', right: 'Yazın bükülmeyi önleyen genleşme payı' }], hints: ['Isı alınca hacim büyür, ısı verince küçülür.', 'Tanecik sayısı ısıtmayla artmaz.'], explain: 'Isı alan maddeler genleşir, ısı veren maddeler büzülür; tanecik sayısı daima sabit kalır.' }
      ]
    },
    {
      week: 20, term: 2, dateRange: '15–19 Şubat', unitId: 'u5', unitName: '5. Ünite: Maddenin Ayırt Edici Özellikleri',
      topic: 'Genleşmenin Ayırt Ediciliği — Gravzant Halkası, Metal Çifti ve Termostat', rich: true,
      outcomes: [
        { code: 'FB.6.5.1', text: 'Isı etkisiyle maddelerin genleşip büzüleceğine yönelik bilimsel gözleme dayalı tahmin edebilme' }
      ],
      summary: 'Aynı miktarda ısıtılan farklı cins katı ve sıvıların farklı oranlarda genleşmesi sayesinde genleşmenin ayırt edici bir özellik olduğu; Gravzant halkası, metal çifti, termostatlar ve metal gözlük çerçevesi örnekleriyle kavranır.',
      sections: [
        {
          title: '1. Genleşme Neden Ayırt Edici Bir Özelliktir?',
          text: 'Eşit boydaki Bakır, Demir ve Alüminyum çubuklar özdeş ısıtıcılarla aynı süre ısıtıldığında uzama miktarları birbirinden farklı olur!',
          bullets: [
            'Aynı sıcaklık artışında Alüminyum > Bakır > Demir sırasıyla farklı miktarda uzarlar.',
            'Her saf katı ve sıvının kendine özgü bir genleşme miktarı olduğundan genleşme, katı ve sıvılar için AYIRT EDİCİ bir özelliktir.',
            'Dikkat: Farklı gazlar aynı koşullarda eşit oranda genleştiği için genleşme gazlar için ayırt edici değildir!'
          ]
        },
        {
          title: '2. Gravzant Halkası, Metal Çifti ve Termostat Teknolojisi',
          text: 'Farklı metallerin farklı genleşmesi hem klasik laboratuvar deneylerinde hem de akıllı ev cihazlarında kullanılır:',
          bullets: [
            'Gravzant Halkası: Oda sıcaklığında halkadan rahatça geçen metal küre, ispirto ocağında ısıtılınca genleşir ve halkadan GEÇEMEZ; soğuk suya daldırılıp büzülünce tekrar geçer.',
            'Metal Çifti & Termostat: Birbirine perçinlenen iki farklı metal (ör. Bakır + Demir) ısıtılınca çok genleşen Bakır, az genleşen Demir tarafına doğru şeridi büker. Bu bükülme ütü, fırın, kombi, buzdolabı ve yangın alarmlarındaki termostatların devreyi otomatik açıp kapatmasını sağlar!',
            'Metal Gözlük Çerçevesi: Çerçeve ısıtılıp genleştirilerek gözlük camı yerleştirilir; soğuyunca büzülerek camı sımsıkı kavrar.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Ütü Belli Bir Sıcaklığa Gelince Işığı Neden Kendiliğinden Söner?',
        text: 'Ütünün içinde birbirine yapışık iki farklı metalden oluşan bir "metal çifti" (termostat) bulunur. Ütü istenen sıcaklığa ulaşınca fazla genleşen metal şeridi büker, elektrik kontağı ayrılır ve ütü aşırı ısınıp kıyafeti yakmadan devreyi keser!'
      },
      causes: [
        { cause: 'Gravzant halkasındaki metal kürenin ispirto ocağında ısıtılması', process: 'Küre ısı alarak genleşir ve çapı halkanın iç çapından büyük olur.', effect: 'Küre halkadan geçemez; soğutulup büzülünce tekrar geçer.' },
        { cause: 'Bakır ve demirden oluşan metal çiftinin ısıtılması', process: 'Bakır demirden daha fazla uzadığı için şerit demir tarafına bükülür.', effect: 'Termostat elektrik devresini otomatik olarak keser.' }
      ],
      qa: [
        { q: 'Küre ısındıktan sonra halkadan geçemediğinde halkayı da ısıtsak ne olur?', a: 'Halka ısıtıldığında boşluk (iç çap) da dışa doğru genleşerek büyür; yeterince ısınırsa küre tekrar geçebilir!' },
        { q: 'Metal çifti soğutulursa hangi tarafa bükülür?', a: 'Isıtıldığında çok genleşen metal, soğutulduğunda da çok büzülür! Yani Bakır daha çok kısalacağı için şerit bu kez Bakır tarafına bükülür.' }
      ],
      scientists: [
        { name: 'Willem ’s Gravesande (1688–1742)', era: 'Çağını Aşanlar • Gravzant Halkası', note: 'Hollandalı fizikçi; katı maddelerin ısıyla hacimce genleştiğini tüm dünyaya kanıtlayan ünlü Gravzant küre ve halka deney düzeneğini geliştirdi.' }
      ],
      flashcards: [
        { front: 'Gravzant halkası deneyinde ısıtılan metal küre neden halkadan geçemez?', back: 'Küre ısı alarak GENLEŞTİĞİ ve hacmi (çapı) büyüdüğü için halkaya takılır.', detail: 'Soğuk suya daldırılıp büzüldüğünde tekrar rahatça geçer.' },
        { front: 'Metal çifti (termostat) neden ısıtıldığında bükülür?', back: 'Farklı cins iki metalin aynı ısıda farklı miktarlarda genleşmesinden dolayı!', detail: 'Çok genleşen metal, az genleşen metal tarafına doğru bükülmeye zorlar.' },
        { front: 'Metal çifti (termostat) günlük hayatta hangi cihazlarda kullanılır?', back: 'Ütü, kombi, fırın, su ısıtıcısı (kettle), buzdolabı ve yangın alarmı.', detail: 'Sıcaklığı belirli bir aralıkta sabit tutmaya yarar.' },
        { front: 'Özdeş ısıtıcıyla aynı süre ısıtılan Alüminyum, Bakır ve Demir çubuklardan hangisi en çok uzar?', back: 'Alüminyum > Bakır > Demir (Alüminyum en çok uzar).', detail: 'Farklı metallerin farklı uzaması genleşmenin ayırt edici olduğunu kanıtlar.' },
        { front: 'Metal gözlük çerçevesine cam takılırken genleşme ve büzülmeden nasıl yararlanılır?', back: 'Çerçeve önce ısıtılıp genleştirilir, cam takılır; soğuyunca büzülüp camı sımsıkı kavrar.', detail: 'Aynı yöntem tekerlek kasnaklarının ve metal dişlilerin montajında da kullanılır.' },
        { front: 'Genleşme hangi madde hâlleri için ayırt edici bir özelliktir?', back: 'Katılar ve sıvılar için ayırt edicidir (gazlar için ayırt edici değildir).', detail: 'Tüm gazlar aynı sıcaklık değişiminde eşit oranda genleşir.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Oda sıcaklığında Gravzant halkasından rahatça geçen metal küre, ispirto ocağında 3 dakika ısıtılınca halkadan geçemiyor. Bunun nedeni nedir?', options: ['Halkanın soğuyup küçülmesi', 'Metal kürenin ısı alarak genleşmesi ve hacminin artması', 'Kürenin kütlesinin artması', 'Kürenin erimeye başlaması'], answer: 1, hints: ['İspirto ocağı küreye ısı verir.', 'Isı alan katı kürenin çapı nasıl değişir?'], explain: 'Isı alan metal küre genleşerek çapını büyütür ve halkadan geçemez.' },
        { type: 'mcq', q: 'Birbirine perçinlenmiş Bakır (çok genleşen) ve Demir (az genleşen) şeritten oluşan metal çifti ısıtıldığında ne olur?', options: ['Dümdüz kalır', 'Bakır tarafına bükülür', 'Demir tarafına doğru bükülür', 'İkiye ayrılıp kırılır'], answer: 2, hints: ['Bakır daha uzun olacağı için dıştaki geniş yayı oluşturur!', 'Daha kısa kalan metal iç tarafta kalır.'], explain: 'Bakır daha fazla uzadığı için şeridi daha az uzayan Demir tarafına doğru büker.' },
        { type: 'mcq', q: 'Eşit uzunluktaki Alüminyum, Bakır ve Demir çubuklar özdeş ısıtıcılarla 10 dakika ısıtıldığında uzama miktarlarının farklı ölçülmesi neyi kanıtlar?', options: ['Genleşmenin katılar için ayırt edici bir özellik olduğunu', 'Demirin hiç genleşmediğini', 'Kütlelerin eşit olduğunu', 'Sıcaklığın değişmediğini'], answer: 0, hints: ['Aynı koşullarda farklı maddeler farklı sonuç veriyorsa bu nasıl bir özelliktir?', 'Maddeleri birbirinden ayırmaya yarayan özelliklere ne denir?'], explain: 'Farklı cins katılar aynı sıcaklık artışında farklı miktarda genleştiği için genleşme katılar için ayırt edici bir özelliktir.' },
        { type: 'mcq', q: 'Aşağıdaki cihazlardan hangisi sıcaklığı kontrol etmek için metal çifti içeren TERMOSTAT kullanır?', options: ['Tahta cetvel', 'Büyüteç', 'Elektrikli ütü ve kombi', 'Dereceli silindir'], answer: 2, hints: ['Sıcaklığı belli bir derecede sabit tutması gereken elektrikli cihazı seç!', 'Ütünün ışığı neden kendiliğinden sönüp tekrar yanar?'], explain: 'Ütü, kombi, fırın ve yangın alarmları metal çifti prensibiyle çalışan termostatlar içerir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Gravzant halkasından geçemeyen sıcak metal küre soğuk suya daldırılırsa büzülerek tekrar halkadan geçebilir.', answer: true, hints: ['Soğuk su küreden ısı alır.', 'Isı veren kürenin hacmi nasıl değişir?'], explain: 'Doğru! Soğuk suda ısı veren küre büzülüp küçülür ve halkadan yeniden kolayca geçer.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Farklı cins iki metal çubuk aynı süre ısıtıldığında her zaman tam olarak aynı milimetre kadar uzar.', answer: false, hints: ['2. sekmedeki Alüminyum, Bakır ve Demir deneyini hatırla!', 'Öyle olsaydı metal çifti bükülür müydü?'], explain: 'Yanlış! Farklı metallerin genleşme oranları farklıdır (ör. Alüminyum > Bakır > Demir).' },
        { type: 'fill', q: 'Ütü, fırın ve kombilerde sıcaklığı otomatik ayarlamak için metal çifti kullanılan düzeneğe ______ denir.', accepted: ['termostat'], placeholder: 'Cihaz parçasını yaz...', hints: ['"T" harfi ile başlar.', '"Termo" sıcaklık, "stat" sabit tutan demektir.'], explain: 'Metal çifti ile sıcaklığı sabit tutan kontrol düzeneğine termostat denir.' },
        { type: 'fill', q: 'Metal gözlük çerçevesi ısıtılıp genleştirilerek cam takılır; çerçeve soğuyup ______ camı sımsıkı kavrar.', accepted: ['büzüldüğünde', 'buzuldugunde', 'büzülerek', 'buzulerek', 'büzülünce', 'buzulunce'], placeholder: 'Olayı yaz...', hints: ['Soğuyan metalin hacmi küçülür.', 'Genleşmenin tersi olay nedir?'], explain: 'Soğuyan çerçeve büzülerek camın etrafını sıkıca kavrar.' },
        { type: 'match', q: 'Deney ve teknoloji araçlarını çalışma ilkesiyle eşleştir:', pairs: [{ left: 'Gravzant Halkası', right: 'Isınan kürenin genleşip halkadan geçememesi' }, { left: 'Metal Çifti', right: 'Farklı genleşen iki metalin bükülmesi' }, { left: 'Termostat (Ütü/Kombi)', right: 'Aşırı ısınınca devreyi otomatik kesme' }, { left: 'Gözlük Çerçevesi', right: 'Isıtıp takma, soğuyunca büzülüp sıkıştırma' }], hints: ['Gravzant = küre ve halka deneyi.', 'Termostat = sıcaklık kontrolü.'], explain: 'Bu düzeneklerin tamamı katıların genleşme–büzülme ve farklı genleşme ilkelerine dayanır.' },
        { type: 'match', q: 'Ayırt edici genleşme sonuçlarını eşleştir:', pairs: [{ left: 'Alüminyum Çubuk', right: '3 metal içinde en çok uzayan' }, { left: 'Demir Çubuk', right: '3 metal içinde en az uzayan' }, { left: 'Isı Veren Sıcak Küre', right: 'Büzülür ve halkadan geçer' }, { left: 'Bakır + Demir Isıtılınca', right: 'Demir tarafına bükülür' }], hints: ['Uzama sırası: Alüminyum > Bakır > Demir.', 'Şerit daima az genleşen tarafa bükülür.'], explain: 'Her metalin kendine özgü genleşme özelliği vardır.' }
      ]
    },
    {
      week: 21, term: 2, dateRange: '22–26 Şubat', unitId: 'u5', unitName: '5. Ünite: Maddenin Ayırt Edici Özellikleri',
      topic: 'Saf Madde – Saf Olmayan Madde ve Erime–Donma Noktaları', rich: true,
      outcomes: [
        { code: 'FB.6.5.2', text: 'Maddelerin erime, donma ve kaynama noktasını gösteren deney yapabilme' }
      ],
      summary: 'Tek cins tanecik içeren saf maddeler ile farklı cins tanecik içeren saf olmayan maddeler (karışımlar) karşılaştırılır; saf maddelerin erime ve donma noktalarının birbirine eşit ve hâl değişimi boyunca sabit olduğu grafiklerle incelenir.',
      sections: [
        {
          title: '1. Saf Madde ve Saf Olmayan Madde (Karışım) Farkı',
          text: 'Maddeler yapılarındaki tanecik çeşitliliğine göre ikiye ayrılır:',
          bullets: [
            'Saf Madde: Kendisinden başka madde içermeyen, yalnızca TEK CİNS tanecikten oluşan maddelerdir (Saf su, altın, bakır, demir, tuz, şeker, stearik asit, naftalin).',
            'Saf Olmayan Madde (Karışım): Birden fazla farklı cins taneciğin bir arada bulunduğu maddelerdir (Limonata, salata, tuzlu su, şekerli su, toprak, süt, hava).',
            'Saf maddelerin belirli ve sabit erime, donma ve kaynama noktaları vardır; karışımların sabit hâl değişim noktası yoktur!'
          ]
        },
        {
          title: '2. Erime Noktası = Donma Noktası & Sabit Sıcaklık Düzlüğü',
          text: 'Katı bir saf madde ısı alarak sıvı hâle geçerken (erime) ve sıvı hâlden ısı vererek katı hâle geçerken (donma) sıcaklık SABİT kalır:',
          bullets: [
            'Altın Kural: Aynı saf madde için Erime Noktası = Donma Noktasıdır (Buz 0°C’ta erir, saf su 0°C’ta donar; Stearik asit 70°C’ta erir ve 70°C’ta donar).',
            'MEB Tablosu: Cıva (−39°C), Buz (0°C), Stearik asit (70°C), Naftalin (79°C), Kalay (232°C), Alüminyum (660°C), Bakır (1085°C).',
            'Sıcaklık–Zaman grafiğinde yatay (düz) çizgi gördüğümüzde madde o anda HÂL DEĞİŞTİRİYOR demektir; verilen ısı sıcaklığı artırmaya değil tanecikler arası bağı zayıflatmaya harcanır!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Kışın Buzlu Yollara Neden Tuz Dökülür?',
        text: 'Saf su 0 °C’ta donar. Yollara tuz döküldüğünde su artık "saf madde" olmaktan çıkıp tuzlu su karışımına dönüşür ve donma noktası 0 °C’tan −10 °C gibi daha düşük sıcaklıklara iner! Böylece hava −5 °C olsa bile yol buzlanmaz.'
      },
      causes: [
        { cause: '0 °C’taki buzun ısıtılmaya devam edilmesi', process: 'Alınan ısı sıcaklığı yükseltmek yerine katı tanecikleri sıvı hâle geçirmek için harcanır.', effect: 'Tüm buz eriyene kadar termometre 0 °C’ta SABİT kalır (yatay düzlük).' },
        { cause: 'Sıvı stearik asidin 70 °C’a kadar soğutulması', process: 'Tanecikler düzenli katı yapıya geçerken dışarı ısı verir.', effect: 'Donma bitene kadar sıcaklık 70 °C’ta sabit kalır (Erime = Donma = 70 °C).' }
      ],
      qa: [
        { q: 'Buzun kütlesini 2 katına çıkarırsak erime noktası 0 °C’tan değişir mi?', a: 'Hayır! Erime ve donma noktası madde miktarına bağlı değildir; 10 g buz da 10 kg buz da 0 °C’ta erir. Sadece erime SÜRESİ uzar!' },
        { q: 'Oda sıcaklığında (25 °C) cıva neden sıvı, bakır ise katı hâldedir?', a: 'Çünkü 25 °C, cıvanın erime noktasından (−39 °C) yüksektir (erimiştir, sıvıdır); ama bakırın erime noktasından (1085 °C) çok düşüktür (katıdır).' }
      ],
      scientists: [
        { name: 'Anders Celsius (1701–1744)', era: 'Çağını Aşanlar • Celsius Sıcaklık Ölçeği', note: 'Suyun donma (0 °C) ve kaynama (100 °C) sabit noktalarını temel alarak bugün tüm dünyada kullandığımız Santigrat (°C) termometre ölçeğini oluşturdu.' }
      ],
      flashcards: [
        { front: 'Saf madde ile saf olmayan madde (karışım) arasındaki temel tanecik farkı nedir?', back: 'Saf madde TEK CİNS tanecikten, saf olmayan madde FARKLI CİNS taneciklerden oluşur.', detail: 'Saf: su, altın, tuz, bakır • Karışım: limonata, tuzlu su, toprak, salata.' },
        { front: 'Aynı saf maddenin erime noktası ile donma noktası arasında nasıl bir ilişki vardır?', back: 'Birbirine EŞİTTİR! (Erime Noktası = Donma Noktası)', detail: 'Örn: Buz 0 °C’ta erir, saf su 0 °C’ta donar; Stearik asit 70 °C’ta erir ve donar.' },
        { front: 'Saf bir madde erirken veya donarken sıcaklık–zaman grafiğinde nasıl bir çizgi oluşur?', back: 'YATAY (DÜZ) bir çizgi — çünkü hâl değişimi boyunca sıcaklık SABİT kalır!', detail: 'Madde bu aralıkta hem katı hem sıvı (Katı + Sıvı) hâlde bulunur.' },
        { front: 'Erime ve donma noktası madde miktarına bağlı mıdır?', back: 'HAYIR! Madde miktarı artsa da erime/donma noktası değişmez; yalnızca hâl değişim süresi uzar.', detail: 'Bu yüzden erime/donma noktası AYIRT EDİCİ bir özelliktir.' },
        { front: 'MEB tablosuna göre Cıva, Buz, Stearik Asit ve Naftalinin erime noktaları kaç °C’tur?', back: 'Cıva: −39 °C • Buz: 0 °C • Stearik asit: 70 °C • Naftalin: 79 °C', detail: 'Kalay 232 °C, Alüminyum 660 °C, Bakır 1085 °C.' },
        { front: 'Kışın buzlu yollara tuz dökülmesinin bilimsel sebebi nedir?', back: 'Tuzlu su saf olmadığı için suyun donma noktasını 0 °C’un altına düşürür ve buzlanmayı önler.', detail: 'Uçak kanatlarında ve otomobil radyatörlerinde (antifriz) de aynı ilke kullanılır.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Aşağıdaki madde gruplarından hangisi yalnızca SAF MADDELERDEN oluşmaktadır?', options: ['Limonata, tuzlu su, salata', 'Saf su, altın, bakır, tuz', 'Toprak, hava, süt', 'Şekerli su, ayran, kolonya'], answer: 1, hints: ['Saf maddeler tek cins tanecik içerir.', 'Karışım olmayan grubu seç!'], explain: 'Saf su, altın, bakır ve tuz tek cins tanecik içeren saf maddelerdir; diğer şıklarda karışımlar vardır.' },
        { type: 'mcq', q: 'Katı hâldeki saf stearik asit ısıtılırken sıcaklığının 4 dakika boyunca 70 °C’ta sabit kaldığı gözleniyor. Sıvı stearik asit soğutulursa kaç °C’ta donmaya başlar?', options: ['0 °C', '35 °C', '70 °C', '140 °C'], answer: 2, hints: ['Saf maddeler için Erime Noktası = Donma Noktasıdır!', 'Erime hangi sıcaklıkta sabit kaldıysa donma da orada olur.'], explain: 'Saf maddelerin erime ve donma noktaları eşittir; stearik asit 70 °C’ta erir ve 70 °C’ta donar.' },
        { type: 'mcq', q: '−10 °C’taki bir parça buz sabit ısıtıcıyla ısıtılıyor. Sıcaklık–zaman grafiğinde 0 °C’ta görülen yatay düzlük boyunca kapta madde hangi hâldedir?', options: ['Yalnızca katı', 'Yalnızca sıvı', 'Katı + Sıvı birlikte (Eriyor)', 'Yalnızca gaz'], answer: 2, hints: ['Yatay düzlük erimenin devam ettiği aralıktır.', 'Buzun bir kısmı erimiş, bir kısmı henüz erimemiştir.'], explain: 'Erime boyunca (yatay düzlükte) kapta katı buz ve sıvı su bir arada bulunur.' },
        { type: 'mcq', q: 'Kütlesi 50 g olan buz 0 °C’ta 3 dakikada eriyorsa, kütlesi 100 g olan aynı buz özdeş ısıtıcıyla hangi sıcaklıkta ve yaklaşık kaç dakikada erir?', options: ['0 °C’ta ve 6 dakikada', '0 °C’ta ve 3 dakikada', '2 °C’ta ve 6 dakikada', '−10 °C’ta ve 3 dakikada'], answer: 0, hints: ['Erime noktası madde miktarına bağlı değildir (hep 0 °C!).', 'Ancak 2 kat fazla buzu eritmek için 2 kat fazla ısı/süre gerekir.'], explain: 'Erime noktası değişmez (0 °C), ancak kütle 2 katına çıktığı için erime süresi 2 katına (6 dk) çıkar.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Saf bir madde hâl değiştirirken (erirken veya donarken) ısı alışverişi devam etse bile sıcaklığı sabit kalır.', answer: true, hints: ['Buz ve Stearik Asit deney grafiğindeki altın sarısı düzlüğü hatırla!', 'Alınan ısı sıcaklığa değil hâl değişimine harcanır.'], explain: 'Doğru! Saf maddeler hâl değiştirirken sıcaklıkları sabit kalır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Limonata ve tuzlu su tek cins tanecikten oluşan saf maddelerdir.', answer: false, hints: ['Limonatanın içinde su, limon suyu ve şeker vardır.', 'Birden fazla farklı madde içeren yapılara ne denir?'], explain: 'Yanlış! Limonata ve tuzlu su birden fazla madde içeren saf olmayan maddelerdir (karışımlardır).' },
        { type: 'fill', q: 'Yalnızca tek cins tanecik içeren, kendine özgü sabit erime ve donma noktasına sahip maddelere ______ madde denir.', accepted: ['saf'], placeholder: 'Kelimeyi yaz...', hints: ['"S" harfi ile başlar, 3 harflidir.', 'Karışım olmayan maddeler.'], explain: 'Tek cins tanecik içeren maddelere saf madde denir.' },
        { type: 'fill', q: 'Saf maddeler için erime noktası daima ______ noktasına eşittir.', accepted: ['donma'], placeholder: 'Hâl değişimini yaz...', hints: ['Erimenin tam tersi hâl değişimidir.', 'Sıvıdan katıya geçiş noktası.'], explain: 'Aynı saf maddenin erime noktası ile donma noktası birbirine eşittir.' },
        { type: 'match', q: 'Saf maddeleri MEB tablosundaki erime/donma noktalarıyla eşleştir:', pairs: [{ left: 'Cıva', right: '−39 °C' }, { left: 'Buz / Saf Su', right: '0 °C' }, { left: 'Stearik Asit', right: '70 °C' }, { left: 'Naftalin', right: '79 °C' }], hints: ['Cıva oda sıcaklığında sıvı olduğu için sıfırın altındadır.', 'Stearik asit 70°C, Naftalin 79°C’tur.'], explain: 'Her saf maddenin kendine özgü ayırt edici bir erime/donma noktası vardır.' },
        { type: 'match', q: 'Madde örneklerini Saf / Saf Olmayan şeklinde eşleştir:', pairs: [{ left: 'Altın ve Bakır', right: 'Saf madde (Tek cins tanecik)' }, { left: 'Limonata ve Salata', right: 'Saf olmayan madde (Karışım)' }, { left: 'Tuzlu Su', right: 'Donma noktası 0 °C’tan düşüktür' }, { left: 'Grafikte Yatay Düzlük', right: 'Hâl değişimi anı (Sıcaklık sabit)' }], hints: ['Altın ve bakır elementtir (saf).', 'Yatay çizgi sıcaklığın değişmediğini gösterir.'], explain: 'Saf maddeler tek cins taneciklidir ve hâl değiştirirken grafikleri yatay düzlük oluşturur.' }
      ]
    },
    {
      week: 22, term: 2, dateRange: '1–5 Mart', unitId: 'u5', unitName: '5. Ünite: Maddenin Ayırt Edici Özellikleri',
      topic: 'Kaynama Noktası ve Hâl Değişim Noktalarının Ayırt Ediciliği', rich: true,
      outcomes: [
        { code: 'FB.6.5.2', text: 'Maddelerin erime, donma ve kaynama noktasını gösteren deney yapabilme' }
      ],
      summary: 'Saf sıvıların kaynama noktalarının (Aseton 56°C, Etil Alkol 78°C, Su 100°C) birbirinden farklı ve ayırt edici olduğu, kaynama ile buharlaşma farkları ve sıcaklık çizgisinde bir maddenin hangi sıcaklıkta Katı/Sıvı/Gaz olacağı kavranır.',
      sections: [
        {
          title: '1. Kaynama Noktası ve Ayırt Edicilik (56°C • 78°C • 100°C)',
          text: 'Sıvı bir saf maddenin her yerinden kabarcıklar çıkararak hızla gaz hâle geçtiği sabit sıcaklığa KAYNAMA NOKTASI denir:',
          bullets: [
            'Deniz seviyesinde saf sıvıların kaynama noktaları: Aseton = 56 °C • Etil Alkol = 78 °C • Saf Su = 100 °C • Cıva = 357 °C.',
            'Kaynama boyunca ısı verilmeye devam edilse de saf sıvının sıcaklığı SABİT kalır (grafikte 2. yatay düzlük!).',
            'Kaynama noktası madde miktarına ve ısıtıcı gücüne bağlı DEĞİLDİR; 1 cezve su da 1 tencere su da 100 °C’ta kaynar!'
          ]
        },
        {
          title: '2. Buharlaşma vs. Kaynama & Sıcaklık Çizgisinde Hâl Bulma',
          text: 'Buharlaşma ve kaynama sık karıştırılır; aralarında çok net farklar vardır:',
          bullets: [
            'Buharlaşma: Her sıcaklıkta gerçekleşir, yavaştır ve yalnızca sıvının YÜZEYİNDE olur (ıslak çamaşırların kışın bile kuruması).',
            'Kaynama: Yalnızca belirli sabit bir sıcaklıkta (kaynama noktasında) olur, hızlıdır ve sıvının HER YERİNDE kabarcıklarla gerçekleşir.',
            'Hâl Dedektifi Kuralı: Ortam sıcaklığı < Erime Noktası ise KATI • Erime Noktası ile Kaynama Noktası arasındaysa SIVI • Kaynama Noktasından büyükse GAZ!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Aseton veya Kolonya Elimize Dökülünce Neden Hemen Serinletir ve Uçar?',
        text: 'Asetonun (56 °C) ve etil alkolün (78 °C) kaynama noktaları suya (100 °C) göre çok düşüktür. Bu yüzden oda sıcaklığında bile elimizden hızla ısı alarak buharlaşırlar ve cildimizde anında ferah bir serinlik bırakırlar!'
      },
      causes: [
        { cause: 'Özdeş ısıtıcılarla Aseton, Etil Alkol ve Saf Su ısıtılması', process: 'Her sıvı kendi kaynama sıcaklığına ulaştığında kabarcıklar çıkararak kaynar.', effect: 'Önce Aseton (56°C), sonra Etil Alkol (78°C), en son Su (100°C) kaynar ve sıcaklıkları sabit kalır.' },
        { cause: 'Bir maddenin sıcaklığının EN ile KN aralığında olması', process: 'Madde erime sıcaklığını geçmiş ama kaynama sıcaklığına ulaşmamıştır.', effect: 'Madde o ortam sıcaklığında SIVI hâlde bulunur.' }
      ],
      qa: [
        { q: 'Ocağın altını sonuna kadar açarsam kaynayan suyun sıcaklığı 100 °C’un üzerine çıkar mı?', a: 'Hayır! Açık kapta deniz seviyesinde saf su kaynarken ocağı ne kadar açarsan aç sıcaklık 100 °C’ta sabit kalır; sadece daha hızlı buharlaşır.' },
        { q: 'Erime noktası 79 °C, kaynama noktası 218 °C olan naftalin 100 °C’ta hangi hâldedir?', a: '100 °C, 79 °C ile 218 °C arasında olduğu için naftalin 100 °C’ta SIVI hâldedir!' }
      ],
      scientists: [
        { name: 'Cabir bin Hayyan (721–815)', era: 'Çağını Aşanlar • Damıtma ve İmbik', note: 'Sıvıların farklı kaynama noktalarına sahip olmasından yararlanarak karışımları ayırmaya yarayan "imbik" (damıtma) düzeneğini geliştirip kimya laboratuvarının temellerini attı.' }
      ],
      flashcards: [
        { front: 'Deniz seviyesinde Aseton, Etil Alkol ve Saf Su kaç °C’ta kaynar?', back: 'Aseton: 56 °C • Etil Alkol: 78 °C • Saf Su: 100 °C', detail: 'Her saf sıvının kaynama noktası kendine özgüdür (ayırt edicidir).' },
        { front: 'Buharlaşma ile kaynama arasındaki en önemli 2 fark nedir?', back: 'Buharlaşma her sıcaklıkta ve sadece yüzeyde olur; Kaynama sabit sıcaklıkta ve sıvının her yerinde olur.', detail: 'Çamaşırların oda sıcaklığında kuruması buharlaşmadır.' },
        { front: '1 bardak saf su ile 1 tencere saf suyun kaynama noktaları nasıl karşılaştırılır?', back: 'İKİSİ DE 100 °C’ta kaynar (Eşittir)!', detail: 'Yalnızca tenceredeki suyun kaynama SÜRESİ daha uzun olur.' },
        { front: 'Sıcaklık çizgisinde bir maddenin KATI, SIVI veya GAZ olduğunu nasıl anlarız?', back: 'T < EN → Katı • EN < T < KN → Sıvı • T > KN → Gaz', detail: 'EN: Erime Noktası, KN: Kaynama Noktası.' },
        { front: 'Saf su kaynarken ısıtılmaya devam edilirse termometre ne gösterir?', back: 'Su tamamen buharlaşana kadar 100 °C’ta SABİT kalır!', detail: 'Alınan ısı sıvıyı gaz hâle dönüştürmek için kullanılır.' },
        { front: 'Farklı kaynama noktaları sayesinde sıvıları ayırmaya yarayan "imbik" düzeneğini kim geliştirdi?', back: 'Cabir bin Hayyan', detail: 'Damıtma yönteminin öncüsüdür.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Gizemli bir saf sıvı ısıtıldığında sıcaklığı 5 dakika boyunca 78 °C’ta sabit kalıyor ve kabarcıklar çıkarıyor. Bu sıvı aşağıdakilerden hangisidir?', options: ['Aseton (56 °C)', 'Etil Alkol (78 °C)', 'Saf Su (100 °C)', 'Cıva (357 °C)'], answer: 1, hints: ['Kaynama noktası saf maddeler için ayırt edici bir kimlik kartıdır!', '78 °C hangi sıvının kaynama noktasıdır?'], explain: 'Deniz seviyesinde 78 °C’ta kaynayan saf sıvı Etil Alkol’dür.' },
        { type: 'mcq', q: 'Erime noktası −39 °C, kaynama noktası 357 °C olan Cıva, 25 °C’taki oda sıcaklığında hangi hâldedir?', options: ['Katı', 'Sıvı', 'Gaz', 'Buhar'], answer: 1, hints: ['25 °C sayısını sayı doğrusunda −39 ve 357 arasına yerleştir!', 'Erime ile kaynama noktası arasındaki bölge hangi hâldir?'], explain: '25 °C, −39 °C (EN) ile 357 °C (KN) arasında olduğundan cıva oda sıcaklığında SIVI hâldedir.' },
        { type: 'mcq', q: 'Aşağıdaki ifadelerden hangisi BUHARLAŞMA için DOĞRU, KAYNAMA için YANLIŞTIR?', options: ['Sıvının ısı almasıyla gerçekleşir', 'Her sıcaklıkta ve yalnızca sıvının yüzeyinde gerçekleşir', 'Sıvıdan gaz hâle geçiş olayıdır', 'Yalnızca sabit bir sıcaklıkta gerçekleşir'], answer: 1, hints: ['Kışın ıslak çamaşırlar 100 °C olmadan da kurur!', 'Sıvının sadece yüzeyinde olan olay hangisidir?'], explain: 'Buharlaşma her sıcaklıkta ve sadece yüzeyde olur; kaynama ise sabit sıcaklıkta ve sıvının her yerinde gerçekleşir.' },
        { type: 'mcq', q: 'Özdeş ısıtıcılara konulan eşit miktardaki Aseton (56 °C), Etil Alkol (78 °C) ve Saf Su (100 °C) 20 °C’tan itibaren ısıtılırsa kaynama sırası baştan sona nasıl olur?', options: ['Su → Etil Alkol → Aseton', 'Etil Alkol → Su → Aseton', 'Aseton → Etil Alkol → Su', 'Hepsi aynı anda kaynar'], answer: 2, hints: ['Kaynama noktası en düşük olan sıvı en çabuk kaynar!', '56, 78 ve 100 sayılarını küçükten büyüğe sırala.'], explain: 'Kaynama noktası en düşük olan Aseton (56 °C) ilk, ardından Etil Alkol (78 °C), en son Saf Su (100 °C) kaynar.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Kaynama noktası madde miktarına bağlı değildir; 1 çay bardağı su da 1 kazan su da deniz seviyesinde 100 °C’ta kaynar.', answer: true, hints: ['Kaynama noktası ayırt edici bir özelliktir.', 'Kazan daha geç kaynar ama aynı sıcaklıkta mı kaynar?'], explain: 'Doğru! Kaynama noktası madde miktarından bağımsızdır; yalnızca kaynamaya ulaşma süresi değişir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Erime noktası 0 °C, kaynama noktası 100 °C olan saf su 120 °C sıcaklıkta sıvı hâldedir.', answer: false, hints: ['120 °C, 100 °C kaynama noktasından büyük müdür?', 'Kaynama noktasının üzerindeki sıcaklıkta madde hangi hâldedir?'], explain: 'Yanlış! 120 °C kaynama noktasından (100 °C) yüksek olduğu için su bu sıcaklıkta GAZ (su buharı) hâldedir.' },
        { type: 'fill', q: 'Sıvının yalnızca yüzeyinde değil her yerinde kabarcıklar çıkararak sabit sıcaklıkta gaz hâle geçmesine ______ denir.', accepted: ['kaynama'], placeholder: 'Olayı yaz...', hints: ['"K" harfi ile başlar.', 'Su için 100 °C’ta gerçekleşir.'], explain: 'Sıvının her yerinde sabit sıcaklıkta hızla gaz hâle geçmesine kaynama denir.' },
        { type: 'fill', q: 'Deniz seviyesinde 56 °C’ta kaynayan uçucu saf sıvı ______ olarak bilinir.', accepted: ['aseton'], placeholder: 'Sıvının adını yaz...', hints: ['"A" harfi ile başlar.', 'Deneyde L gizemli sıvısı (56 °C) idi!'], explain: '56 °C kaynama noktasına sahip saf sıvı asetondur.' },
        { type: 'match', q: 'Saf sıvıları deniz seviyesindeki kaynama noktalarıyla eşleştir:', pairs: [{ left: 'Aseton', right: '56 °C' }, { left: 'Etil Alkol', right: '78 °C' }, { left: 'Saf Su', right: '100 °C' }, { left: 'Cıva', right: '357 °C' }], hints: ['En uçucu olan Aseton (56°C), en yüksek Cıva (357°C).', 'Etil alkol 78°C, saf su 100°C.'], explain: 'Kaynama noktaları saf sıvıları kesin olarak birbirinden ayırt eder.' },
        { type: 'match', q: 'Hâl dedektifi kurallarını doğru bölgeyle eşleştir:', pairs: [{ left: 'T < Erime Noktası', right: 'Madde KATI hâldedir' }, { left: 'EN < T < KN', right: 'Madde SIVI hâldedir' }, { left: 'T > Kaynama Noktası', right: 'Madde GAZ hâldedir' }, { left: 'T = Kaynama Noktası', right: 'Sıvı + Gaz (Kaynama anı, sıcaklık sabit)' }], hints: ['Sıcaklık erime noktasının altındaysa henüz erimemiştir (katı).', 'Kaynama noktasını geçtiyse tamamen gazdır.'], explain: 'Maddenin erime ve kaynama noktalarını bilerek herhangi bir sıcaklıktaki fiziksel hâlini belirleyebiliriz.' }
      ]
    },
    {
      week: 23, term: 2, dateRange: '15–19 Mart', unitId: 'u5', unitName: '5. Ünite: Maddenin Ayırt Edici Özellikleri',
      topic: 'Kütle, Hacim ve Yoğunluk Hesaplama (d = m / V)', rich: true,
      outcomes: [
        { code: 'FB.6.5.3', text: 'Yoğunluğa ilişkin hesaplamalar yaparak bilimsel veriye dayalı tahmin edebilme' }
      ],
      summary: 'Maddenin birim hacminin kütlesi olan yoğunluk (d = m / V), eşit kollu/dijital terazi ile kütle (g), dereceli silindir ve taşırma kabı ile hacim (1 mL = 1 cm³) ölçümü ve yoğunluğun madde miktarına bağlı olmadığı deneyle kavranır.',
      sections: [
        {
          title: '1. Kütle (m) ve Hacim (V) Nasıl Ölçülür?',
          text: 'Yoğunluğu hesaplayabilmek için önce maddenin kütlesini ve hacmini doğru ölçmeliyiz:',
          bullets: [
            'Kütle (m): Değişmeyen madde miktarıdır; eşit kollu terazi veya dijital terazi ile ölçülür. Birimi gram (g) veya kilogramdır (kg). Sıvıların kütlesi ölçülürken önce boş kabın kütlesi (DARA) ölçülüp dolu kaptan çıkarılır!',
            'Hacim (V): Maddenin uzayda kapladığı yerdir; birimi cm³ veya mL’dir (1 mL = 1 cm³).',
            'Düzensiz katıların (taş, bilye, cıvata) hacmi dereceli silindir veya taşırma kabıyla bulunur: V_cisim = V_son − V_ilk (yükselen veya taşan sıvı hacmi).'
          ]
        },
        {
          title: '2. Yoğunluk Formülü (d = m / V) ve Sabit Oran Yasası',
          text: 'Birim hacimdeki madde miktarına (kütleye) YOĞUNLUK denir ve "d" sembolüyle gösterilir:',
          bullets: [
            'Formül: Yoğunluk = Kütle / Hacim → d = m / V  (Birim: g/cm³).',
            'Etil Alkol Örneği: 100 cm³ → 80 g, 200 cm³ → 160 g, 300 cm³ → 240 g, 400 cm³ → 320 g. Her seferinde d = m / V = 0,8 g/cm³ çıkar!',
            'Altın Kural: Sabit sıcaklıkta 1 bardak suyun da (200 g / 200 cm³ = 1 g/cm³) 1 sürahi suyun da (1000 g / 1000 cm³ = 1 g/cm³) yoğunluğu AYNI ve 1 g/cm³’tür!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: "1 kg Demir mi Daha Ağırdır, 1 kg Pamuk mu?" Bilmecesi!',
        text: 'İkisinin de kütlesi 1 kg olduğu için ağırlıkları EŞİTTİR! Ama 1 kg demir avuç içi kadar küçük bir hacim kaplarken 1 kg pamuk kocaman bir çuval doldurur. İşte aynı kütlede çok daha az yer kaplayan demirin YOĞUNLUĞU (7,8 g/cm³) pamuktan kat kat büyüktür!'
      },
      causes: [
        { cause: 'Düzensiz şekilli taşın 50 cm³ su dolu dereceli silindire bırakılması', process: 'Taş kendi hacmi kadar suyu yukarı iter ve su seviyesi 90 cm³’e çıkar.', effect: 'Taşın hacmi V = 90 − 50 = 40 cm³ olarak ölçülür.' },
        { cause: 'Aynı saf sıvının miktarının (hacminin) 2 katına çıkarılması', process: 'Hem kütle (m) hem hacim (V) aynı oranda 2 kat artar.', effect: 'd = m / V oranı (yoğunluk) KESİNLİKLE DEĞİŞMEZ!' }
      ],
      qa: [
        { q: 'Bir taşın tam ortadan iki eş parçaya kırılması yoğunluğunu değiştirir mi?', a: 'Hayır! Kütle yarıya inerken hacim de yarıya iner; oran (d = m / V) sabit kaldığı için her iki parçanın yoğunluğu ilk taşla aynıdır.' },
        { q: 'Sıvının kütlesini ölçerken neden "dara" çıkarılır?', a: 'Sıvıyı tek başına teraziye koyamayız; kapla birlikte tarttığımızda kabın kütlesi (dara) de eklenir. Sıvı kütlesi = Toplam kütle − Boş kap kütlesi (dara).' }
      ],
      scientists: [
        { name: 'Biruni (973–1048)', era: 'Çağını Aşanlar • Yoğunluk Ölçüm Öncüsü', note: 'Geliştirdiği hassas piknometre düzeneğiyle altın, gümüş, cıva, yakut ve zümrüt gibi 18 farklı maddenin yoğunluğunu bugünkü modern değerlere neredeyse birebir yakın hesapladı!' }
      ],
      flashcards: [
        { front: 'Yoğunluk (d) nasıl tanımlanır ve formülü nedir?', back: 'Birim hacimdeki kütledir → d = m / V (Kütle / Hacim)', detail: 'Birimi genellikle g/cm³ veya g/mL olarak yazılır.' },
        { front: '1 mL hacim kaç cm³’e eşittir?', back: '1 mL = 1 cm³', detail: 'Dereceli silindirdeki mL değerini doğrudan cm³ olarak kullanabiliriz.' },
        { front: 'Düzensiz şekilli bir taşın hacmi nasıl ölçülür?', back: 'Dereceli silindirdeki suyun yükselme miktarıyla: V_taş = V_son − V_ilk (veya taşırma kabıyla).', detail: 'Taş suya tamamen batmalıdır.' },
        { front: 'Sıvı bir maddenin kütlesi terazide nasıl bulunur?', back: 'Sıvı Kütlesi = (Kap + Sıvı Kütlesi) − Boş Kabın Kütlesi (Dara)', detail: 'Boş kabın kütlesine "dara" denir.' },
        { front: '1 bardak saf su ile 1 sürahi saf suyun yoğunluklarını karşılaştır!', back: 'İKİSİNİN DE yoğunluğu EŞİTTİR (1,0 g/cm³)!', detail: 'Yoğunluk madde miktarına bağlı değildir; ayırt edici özelliktir.' },
        { front: 'Etil alkolün 100 cm³’ü 80 g, 400 cm³’ü 320 g geliyorsa yoğunluğu kaçtır?', back: 'd = 80 / 100 = 320 / 400 = 0,8 g/cm³ (Sabit!)', detail: 'Kütle–Hacim grafiği düz bir doğru (sabit eğim) çizer.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Kütlesi 120 g olan bir taş, içinde 50 cm³ su bulunan dereceli silindire atıldığında su seviyesi 90 cm³’e yükseliyor. Taşın yoğunluğu kaç g/cm³’tür?', options: ['1,3 g/cm³', '2,4 g/cm³', '3,0 g/cm³', '4,0 g/cm³'], answer: 2, hints: ['Önce taşın hacmini bul: V = 90 − 50 = 40 cm³.', 'Sonra d = m / V = 120 / 40 işlemini yap!'], explain: 'Taşın hacmi V = 90 − 50 = 40 cm³’tür. Yoğunluk d = m / V = 120 / 40 = 3,0 g/cm³ bulunur.' },
        { type: 'mcq', q: 'Boşken kütlesi 50 g olan dereceli silindire 200 cm³ etil alkol doldurulduğunda terazide 210 g okunuyor. Etil alkolün yoğunluğu kaç g/cm³’tür?', options: ['0,8 g/cm³', '1,05 g/cm³', '1,25 g/cm³', '1,6 g/cm³'], answer: 0, hints: ['Boş kabın darasını (50 g) çıkarmayı unutma: m = 210 − 50 = 160 g!', 'Şimdi d = 160 / 200 hesapla.'], explain: 'Etil alkolün kütlesi 210 − 50 = 160 g’dır. Yoğunluk d = 160 / 200 = 0,8 g/cm³ olur.' },
        { type: 'mcq', q: 'Sabit sıcaklıkta 1 bardak saf su (200 cm³) ile 1 sürahi saf suyun (1000 cm³) yoğunlukları için aşağıdakilerden hangisi doğrudur?', options: ['Sürahideki suyun yoğunluğu 5 kat büyüktür', 'Bardaktaki suyun yoğunluğu daha büyüktür', 'İkisinin de yoğunluğu birbirine eşit ve 1 g/cm³’tür', 'Sürahideki suyun yoğunluğu sıfırdır'], answer: 2, hints: ['Sürahide hacim 5 kat artarken kütle de 5 kat artar!', 'Yoğunluk madde miktarına bağlı mıdır?'], explain: 'Yoğunluk madde miktarına bağlı olmayan ayırt edici bir özelliktir; 1 bardak su da 1 sürahi su da 1 g/cm³ yoğunluktadır.' },
        { type: 'mcq', q: 'Yoğunluğu 2,5 g/cm³ ve hacmi 20 cm³ olan bir cam bilyenin kütlesi kaç gramdır?', options: ['8 g', '22,5 g', '40 g', '50 g'], answer: 3, hints: ['d = m / V olduğuna göre m = d × V olur!', '2,5 × 20 işlemini yap.'], explain: 'm = d × V = 2,5 × 20 = 50 g bulunur.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Katı bir demir cıvata ortadan iki eşit parçaya bölündüğünde her parçanın yoğunluğu yarıya düşer.', answer: false, hints: ['Hem kütle hem hacim aynı anda yarıya iner!', 'Oran değişir mi?'], explain: 'Yanlış! Kütle ve hacim aynı oranda yarıya indiği için yoğunluk (d = m/V) değişmez, yine 7,8 g/cm³ kalır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Dereceli silindirde ölçülen 1 mililitrelik (1 mL) hacim, 1 santimetreküpe (1 cm³) eşittir.', answer: true, hints: ['Hacim birim dönüşümünü hatırla: 1 mL = ? cm³.', 'Su deneyinde 200 mL suyu 200 cm³ olarak yazdık.'], explain: 'Doğru! 1 mL = 1 cm³ eşittir.' },
        { type: 'fill', q: 'Birim hacimdeki madde miktarına ______ denir ve d = m / V formülüyle hesaplanır.', accepted: ['yoğunluk', 'yogunluk', 'özkütle', 'ozkutle'], placeholder: 'Kavramı yaz...', hints: ['"Y" harfi ile başlar.', 'd sembolüyle gösterilir.'], explain: 'Birim hacimdeki kütleye yoğunluk (özkütle) denir.' },
        { type: 'fill', q: 'Kütlesi 156 g, hacmi 20 cm³ olan demir cıvatanın yoğunluğu ______ g/cm³’tür.', accepted: ['7,8', '7.8'], placeholder: 'Sayıyı yaz...', hints: ['d = 156 / 20 işlemini yap!', '156’yı önce 2’ye böl (78), sonra 10’a böl!'], explain: 'd = 156 / 20 = 7,8 g/cm³ bulunur.' },
        { type: 'match', q: 'Ölçüm araçlarını ve büyüklükleri eşleştir:', pairs: [{ left: 'Eşit Kollu / Dijital Terazi', right: 'Kütle (m — gram)' }, { left: 'Dereceli Silindir / Taşırma Kabı', right: 'Hacim (V — cm³ veya mL)' }, { left: 'd = m / V', right: 'Yoğunluk (g/cm³)' }, { left: 'Dara', right: 'Sıvı tartılırken çıkarılan boş kap kütlesi' }], hints: ['Terazi kütle, dereceli silindir hacim ölçer.', 'Dara boş kabın kütlesidir.'], explain: 'Kütle teraziyle, hacim dereceli silindirle ölçülür ve d = m / V ile yoğunluk hesaplanır.' },
        { type: 'match', q: 'Deney tezgahındaki maddeleri yoğunluklarıyla eşleştir:', pairs: [{ left: 'Etil Alkol', right: '0,8 g/cm³' }, { left: 'Saf Su (Bardak veya Sürahi)', right: '1,0 g/cm³' }, { left: 'Cam Bilye', right: '2,5 g/cm³' }, { left: 'Demir Cıvata', right: '7,8 g/cm³' }], hints: ['En hafif etil alkol (0,8), en yoğun demir (7,8).', 'Saf suyun yoğunluğu 1,0 g/cm³’tür.'], explain: 'Her saf maddenin kendine özgü sabit bir yoğunluk değeri vardır.' }
      ]
    },
    {
      week: 24, term: 2, dateRange: '22–26 Mart', unitId: 'u5', unitName: '5. Ünite: Maddenin Ayırt Edici Özellikleri',
      topic: 'Yoğunluk Farkı — Sıvı Katmanları ve Yüzme, Askıda Kalma, Batma', rich: true,
      outcomes: [
        { code: 'FB.6.5.4', text: 'Deneyler sonucunda çeşitli maddelerin yoğunluklarına ilişkin tümdengelimsel akıl yürütebilme' }
      ],
      summary: 'Birbiri içinde çözünmeyen sıvıların yoğunluk sırasına göre katmanlaşması (yoğun olan altta) ve katı cisimlerin farklı sıvılar içindeki yüzme (d_c < d_s), askıda kalma (d_c = d_s) ve batma (d_c > d_s) koşulları incelenir.',
      sections: [
        {
          title: '1. Birbiri İçinde Çözünmeyen Sıvıların Yoğunluk Kulesi',
          text: 'Aynı kaba konulan ve birbiri içinde çözünmeyen sıvılar yoğunluk farkına göre otomatik olarak sıralanır:',
          bullets: [
            'Yoğunluğu BÜYÜK olan sıvı en ALTTA, yoğunluğu KÜÇÜK olan sıvı en ÜSTTE kalır!',
            'Örnek Sıralama: Cıva (13,6 g/cm³ — en altta) > Su (1,0 g/cm³) > Zeytinyağı (0,9 g/cm³) > Etil Alkol (0,8 g/cm³ — en üstte).',
            'Günlük Hayat: Zeytinyağının suyun üstünde yüzmesi, denizlerdeki petrol sızıntılarının su yüzeyinde yayılması yoğunluk farkındandır.'
          ]
        },
        {
          title: '2. Katı Cisimlerin Sıvı İçindeki 3 Konumu',
          text: 'Bir cismin bir sıvıda yüzmesi veya batması sadece kütlesine değil, SIVI İLE OLAN YOĞUNLUK KARŞILAŞTIRMASINA bağlıdır:',
          bullets: [
            'Yüzer (d_cisim < d_sıvı): Tahta kaşık (0,7) suda (1,0) yüzer; hatta Demir iğne (7,8) ve Gümüş yüzük (10,5) CIVA (13,6) üzerinde YÜZER!',
            'Askıda Kalır (d_cisim = d_sıvı): Stearik asit (0,9) zeytinyağı (0,9) içinde sıvının ortasında askıda kalır!',
            'Batar (d_cisim > d_sıvı): Cam bilye (2,5) ve demir iğne (7,8) suda (1,0) tabana batar.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Suda Anında Batan Demir İğne Cıvada Neden Yüzer?',
        text: 'Çünkü yüzme ya da batma maddenin "ağır" olup olmamasına değil, içinde bulunduğu sıvıyla yoğunluk kıyaslamasına bağlıdır! Demirin yoğunluğu (7,8 g/cm³) sudan (1,0) büyük olduğu için suda batar; ama sıvı bir metal olan cıvadan (13,6) küçük olduğu için cıva üzerinde rahatça yüzer!'
      },
      causes: [
        { cause: 'Su ve zeytinyağının aynı deney kabına konulması', process: 'Birbiri içinde çözünmezler; su (1,0) zeytinyağından (0,9) daha yoğundur.', effect: 'Su altta, zeytinyağı üstte iki ayrı katman oluşturur.' },
        { cause: 'Gümüş yüzüğün (10,5) cıva (13,6) ve su (1,0) kulesine bırakılması', process: '10,5 > 1,0 olduğu için suyu geçer; ancak 10,5 < 13,6 olduğu için cıvaya batamaz.', effect: 'Gümüş yüzük suyun dibinde, cıvanın ise üst yüzeyinde yüzer!' }
      ],
      qa: [
        { q: 'Yoğunluğu 0,9 g/cm³ olan stearik asit parçası zeytinyağına (0,9 g/cm³) bırakılırsa nerede durur?', a: 'Cismin yoğunluğu sıvının yoğunluğuna eşit (0,9 = 0,9) olduğu için zeytinyağı içinde ASKIDA kalır!' },
        { q: 'Suda batan bir yumurtayı tuz ekleyerek nasıl yüzdürebiliriz?', a: 'Suya tuz ekledikçe tuzlu suyun yoğunluğu artar; sıvının yoğunluğu yumurtanın yoğunluğunu geçtiğinde yumurta yüzmeye başlar!' }
      ],
      scientists: [
        { name: 'Arşimet (MÖ 287–212)', era: 'Çağını Aşanlar • Yoğunluk ve Yüzme İlkesi', note: 'Kralın tacının saf altın olup olmadığını hacim ve yoğunluk farkından yola çıkarak buldu; cisimlerin sıvılarda yüzme ve batma ilkelerini ortaya koydu.' }
      ],
      flashcards: [
        { front: 'Birbiri içinde çözünmeyen sıvılar aynı kaba konduğunda nasıl sıralanır?', back: 'Yoğunluğu BÜYÜK olan en altta, KÜÇÜK olan en üstte katmanlaşır.', detail: 'Cıva (13,6) altta, Su (1,0) ortada, Zeytinyağı (0,9) üstte!' },
        { front: 'Bir cismin bir sıvıda YÜZMESİ için yoğunluk şartı nedir?', back: 'd_cisim < d_sıvı (Cismin yoğunluğu sıvıdan küçük olmalıdır).', detail: 'Örn: Tahta (0,7) suda (1,0) yüzer.' },
        { front: 'Bir cismin sıvı içinde ASKIDA KALMASI için yoğunluk şartı nedir?', back: 'd_cisim = d_sıvı (Cismin yoğunluğu sıvının yoğunluğuna eşit olmalıdır).', detail: 'Örn: Stearik asit (0,9) zeytinyağında (0,9) askıda kalır.' },
        { front: 'Bir cismin sıvıda BATMASI için yoğunluk şartı nedir?', back: 'd_cisim > d_sıvı (Cismin yoğunluğu sıvıdan büyük olmalıdır).', detail: 'Örn: Cam bilye (2,5) suda (1,0) batar.' },
        { front: 'Demir iğne (7,8 g/cm³) suda ve cıvada (13,6 g/cm³) nasıl davranır?', back: 'Suda BATAR (7,8 > 1,0), Cıva üzerinde YÜZER (7,8 < 13,6)!', detail: 'Yüzme/batma sıvının yoğunluğuna göre değişir.' },
        { front: 'Suda batan bir yumurta tuzlu suda neden yüzmeye başlar?', back: 'Tuz eklenince suyun yoğunluğu artar ve yumurtanın yoğunluğundan büyük hâle gelir.', detail: 'Ölü Deniz gibi çok tuzlu denizlerde insanların batmadan yüzmesi de aynı sebeptendir.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Birbiri içinde çözünmeyen Cıva (13,6), Su (1,0) ve Zeytinyağı (0,9) aynı kaba konulduğunda yukarıdan aşağıya doğru katman sırası nasıl olur?', options: ['Cıva – Su – Zeytinyağı', 'Zeytinyağı – Su – Cıva', 'Su – Zeytinyağı – Cıva', 'Zeytinyağı – Cıva – Su'], answer: 1, hints: ['Yoğunluğu en KÜÇÜK olan en üstte kalır!', '0,9 < 1,0 < 13,6 sırasına dikkat et.'], explain: 'En küçük yoğunluklu Zeytinyağı (0,9) en üstte, Su (1,0) ortada, en yoğun Cıva (13,6) en altta yer alır.' },
        { type: 'mcq', q: 'Yoğunluğu 7,8 g/cm³ olan demir iğne, içinde Cıva (13,6) ve Su (1,0) bulunan kaba bırakılırsa nerede durur?', options: ['Suyun en üst yüzeyinde yüzer', 'Suyu geçip Cıva tabakasının üst yüzeyinde yüzer', 'Cıvanın en dibine batar', 'Tamamen çözünür'], answer: 1, hints: ['7,8 sayısı 1,0’dan büyük, 13,6’dan küçüktür!', 'Sudan yoğun olduğu için suda batar; cıvadan hafif olduğu için cıvada ne yapar?'], explain: 'Demir (7,8) sudan (1,0) yoğun olduğu için suyu geçer, ancak cıvadan (13,6) küçük yoğunluklu olduğu için cıva üzerinde yüzer.' },
        { type: 'mcq', q: 'Yoğunluğu 0,9 g/cm³ olan katı stearik asit parçası, yoğunluğu 0,9 g/cm³ olan zeytinyağının içine bırakılırsa ne gözlenir?', options: ['Tabana batar', 'Yüzeyden dışarı taşar', 'Sıvı içinde askıda kalır', 'Hemen buharlaşır'], answer: 2, hints: ['Cismin ve sıvının yoğunluklarını karşılaştır: 0,9 ve 0,9!', 'd_cisim = d_sıvı durumunda ne olur?'], explain: 'Cismin yoğunluğu sıvının yoğunluğuna eşit (0,9 = 0,9) olduğundan cisim askıda kalır.' },
        { type: 'mcq', q: 'Gümüş yüzük (10,5), Cam bilye (2,5) ve Tahta kaşık (0,7) ayrı ayrı su (1,0) dolu kaplara atıldığında hangisi(leri) SUDA YÜZER?', options: ['Yalnız Tahta kaşık', 'Cam bilye ve Tahta kaşık', 'Yalnız Gümüş yüzük', 'Üçü de yüzer'], answer: 0, hints: ['Suda yüzmek için yoğunluğun 1,0 g/cm³’ten KÜÇÜK olması gerekir!', '10,5, 2,5 ve 0,7’den hangisi 1,0’dan küçük?'], explain: 'Yalnızca Tahta kaşığın yoğunluğu (0,7) sudan (1,0) küçüktür; bu yüzden yalnız tahta kaşık yüzer.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Bir cismin yoğunluğu bırakıldığı sıvının yoğunluğundan büyükse (d_cisim > d_sıvı) cisim tabana batar.', answer: true, hints: ['Cam bilye (2,5) ve su (1,0) örneğini düşün.', 'Yoğun olan daima aşağıya gider.'], explain: 'Doğru! d_cisim > d_sıvı olduğunda cisim sıvının dibine batar.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Suda batan bir cisim, dünyadaki bütün sıvıların içinde de mutlaka batar.', answer: false, hints: ['Demir iğne (7,8) suda batar ama Cıvada (13,6) ne yapmıştı?', 'Daha yoğun bir sıvı seçilebilir!'], explain: 'Yanlış! Cisim kendisinden daha yoğun bir sıvıya (ör. demirin cıvaya) konulduğunda yüzer.' },
        { type: 'fill', q: 'Bir cismin yoğunluğu sıvının yoğunluğuna eşitse (d_cisim = d_sıvı) cisim sıvı içinde ______ kalır.', accepted: ['askıda', 'askida'], placeholder: 'Konumu yaz...', hints: ['"A" harfi ile başlar.', 'Ne dibe batar ne de yüzeye çıkar.'], explain: 'd_cisim = d_sıvı durumunda cisim sıvı içinde askıda kalır.' },
        { type: 'fill', q: 'Birbiri içinde çözünmeyen sıvılar aynı kaba konduğunda yoğunluğu en ______ olan sıvı kabın en dibinde toplanır.', accepted: ['büyük', 'buyuk', 'fazla', 'yüksek', 'yuksek'], placeholder: 'Sıfatı yaz...', hints: ['Cıva (13,6) neden en alttaydı?', 'Küçük olan üstte, ... olan altta!'], explain: 'Yoğunluğu en büyük olan sıvı daima en altta yer alır.' },
        { type: 'match', q: 'Yoğunluk karşılaştırmalarını cismin sıvıdaki durumuyla eşleştir:', pairs: [{ left: 'd_cisim < d_sıvı', right: 'Cisim sıvı yüzeyinde YÜZER' }, { left: 'd_cisim = d_sıvı', right: 'Cisim sıvı içinde ASKIDA KALIR' }, { left: 'd_cisim > d_sıvı', right: 'Cisim kabın dibine BATAR' }, { left: 'Zeytinyağı (0,9) + Su (1,0)', right: 'Zeytinyağı üstte, Su altta kalır' }], hints: ['Küçük yüzer, eşit askıda kalır, büyük batar.', 'Su zeytinyağından yoğundur.'], explain: 'Cisimlerin ve sıvıların konumunu belirleyen temel nicelik yoğunluk farkıdır.' },
        { type: 'match', q: 'Deneydeki cisimleri suda (1,0) veya cıvadaki (13,6) davranışıyla eşleştir:', pairs: [{ left: 'Tahta Kaşık (0,7) → Su (1,0)', right: 'Yüzer' }, { left: 'Cam Bilye (2,5) → Su (1,0)', right: 'Batar' }, { left: 'Stearik Asit (0,9) → Zeytinyağı (0,9)', right: 'Askıda kalır' }, { left: 'Demir İğne (7,8) → Cıva (13,6)', right: 'Yüzer (7,8 < 13,6)' }], hints: ['Sayıları karşılaştır: soldaki küçükse yüzer, eşitse askıda, büyükse batar!', 'Cıva çok yoğun (13,6) bir sıvıdır.'], explain: 'Yoğunluk farkı yüzme, askıda kalma ve batma durumlarını kesin olarak belirler.' }
      ]
    },
    {
      week: 25, term: 2, dateRange: '29 Mart–2 Nisan', unitId: 'u5', unitName: '5. Ünite: Maddenin Ayırt Edici Özellikleri',
      topic: 'Suyun ve Buzun Yoğunluğu, Canlı Yaşamı, Mavi Vatan ve 5. Ünite Tekrarı', rich: true,
      outcomes: [
        { code: 'FB.6.5.5', text: 'Suyun katı ve sıvı hâllerine ait yoğunlukları karşılaştırarak bu durumun canlılar için önemi hakkında bilimsel çıkarımlar yapabilme' },
        { code: 'FB.6.5.6', text: 'Yoğunluk ile ilgili bilimsel model oluşturabilme' }
      ],
      summary: 'Suyun donarken hacminin artmasıyla buzun yoğunluğunun (0,9 g/cm³) sudan (1,0 g/cm³) küçük olması, göllerin üstten donarak su altı canlılarını koruması, dev gemilerin/Karadeniz takalarının yüzme ilkesi, Mavi Vatan ve 5. Ünite bilginleri incelenir.',
      sections: [
        {
          title: '1. Suyun Olağanüstü Özelliği: Donarken Hacmi Artar, Yoğunluğu Azalır!',
          text: 'Diğer pek çok maddenin aksine su donarken hacmi küçülmez, tam tersine yaklaşık %9 ARTAR!',
          bullets: [
            'Kütle değişmediği hâlde hacim arttığı için (d = m / V) buzun yoğunluğu (0,9 g/cm³), sıvı suyun yoğunluğundan (1,0 g/cm³) KÜÇÜK olur.',
            'Bu yüzden buz su üstünde YÜZER! Kışın göller ve denizler dipten değil ÜSTTEN donar.',
            'Üstteki buz tabakası soğuk havaya karşı doğal bir ısı yalıtımı görevi görür; altındaki su +4 °C’ta sıvı kalır ve balıklar ile su bitkileri kışı güvenle atlatır!',
            'Günlük Hayat & Kutuplar: Buzluğa ağzına kadar dolu konulan cam şişelerin veya kışın açıkta kalan su borularının patlaması suyun donarken genleşmesindendir. Kutuplarda ise aşırı soğuk tuzlu suyun batmasıyla deniz altı buz sarkıtları oluşur.'
          ]
        },
        {
          title: '2. Gemiler Nasıl Yüzer? Karadeniz Takası, Mavi Vatan ve Çağını Aşanlar',
          text: 'Çelik (7,8 g/cm³) sudan çok daha yoğun olduğu hâlde dev gemiler ve geleneksel Karadeniz takaları nasıl batmadan tonlarca yük taşır?',
          bullets: [
            'Gemi ve Karadeniz Takası İlkesi: Gövde geniş ve içi boş (hava dolu) tasarlandığı için toplam hacim (V) çok büyütülür; böylece geminin ortalama yoğunluğu (d = m_toplam / V) suyun yoğunluğundan (1,0 g/cm³) KÜÇÜK tutulur ve gemi güvenle yüzer!',
            'Mavi Vatan Öncülerimiz: İlk Türk donanmasını kuran Çaka Bey, Preveze Deniz Zaferi’nin kahramanı Barbaros Hayrettin Paşa ve Kitab-ı Bahriye ile Dünya Haritası’nı çizen Piri Reis denizcilik tarihimizin gururudur.',
            '5. Ünite Çağını Aşanlar: Arşimet (kaldırma kuvveti/yoğunluk), Biruni (hassas yoğunluk ölçümü), Marie Curie (elementleri ayırt etme, 2 Nobel) ve "Türk Einstein" Prof. Dr. Oktay Sinanoğlu.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Ya Buz Sudaki Diğer Katılar Gibi Dibe Batsaydı Ne Olurdu?',
        text: 'Eğer buzun yoğunluğu sudan büyük olsaydı, kışın yüzeyde oluşan her buz parçası gölün dibine çökerdi. Dipten yüzeye doğru bütün göller ve nehirler tamamen buz keser, su altındaki balıklar ve ekosistem yok olurdu! Buzun yüzmesi Dünya’da yaşamın devamı için hayati bir mucizedir.'
      },
      causes: [
        { cause: 'Sıvı suyun 0 °C’ta donarak buza dönüşmesi', process: 'Kütlesi sabit kalırken hacmi yaklaşık %9 artar; yoğunluk 1,0’dan 0,9 g/cm³’e düşer.', effect: 'Buz su üstünde yüzer; göller üstten donar ve alttaki balıklar +4 °C’ta hayatta kalır.' },
        { cause: 'Karadeniz takasının gövde hacminin (genişliğinin) artırılması', process: 'Aynı yük kütlesi daha büyük bir hacme bölünür (d = m / V).', effect: 'Ortalama yoğunluk 1,0 g/cm³’ün altında kalır ve taka daha fazla yükü batmadan taşır!' }
      ],
      qa: [
        { q: 'Buzluğa ağzına kadar su doldurulup kapağı sıkıca kapatılan cam şişe neden patlar?', a: 'Su donarken hacmi artar; kapalı cam şişede genişleyecek yer bulamayan buz camı içeriden iterek patlatır!' },
        { q: 'Yoğunluğu 7,8 g/cm³ olan demirden yapılan gemiler nasıl suda yüzebiliyor?', a: 'Geminin içi büyük hava boşluklarıyla geniş hacimli yapıldığı için geminin toplam ortalama yoğunluğu 1,0 g/cm³’ten küçük olur ve yüzer.' }
      ],
      scientists: [
        { name: 'Arşimet & Biruni', era: 'Çağını Aşanlar • Yoğunluk ve Yüzme', note: 'Arşimet suyun kaldırma kuvvetini, Biruni ise 18 maddenin yoğunluğunu yüksek doğrulukla ölçerek madde biliminin temellerini attı.' },
        { name: 'Marie Curie & Oktay Sinanoğlu', era: 'Çağını Aşanlar • Modern Kimya', note: 'Marie Curie yeni elementleri saflaştırıp ayırt ederek iki Nobel Ödülü aldı; Oktay Sinanoğlu 28 yaşında profesör olarak moleküler kimyada çığır açtı.' }
      ],
      flashcards: [
        { front: 'Su donarak buza dönüştüğünde hacmi ve yoğunluğu nasıl değişir?', back: 'Hacmi ARTAR, kütlesi değişmez → Yoğunluğu AZALIR (1,0 → 0,9 g/cm³)!', detail: 'Bu yüzden buz su üstünde yüzer.' },
        { front: 'Kışın göllerin üstten donması su altındaki canlıları nasıl korur?', back: 'Üstteki buz tabakası ısı yalıtımı yapar; alttaki su +4 °C’ta sıvı kalır ve balıklar yaşar!', detail: 'Buz batsaydı göller dipten üste tamamen donardı.' },
        { front: 'Kışın açıkta kalan su borularının ve buzluğa konan ağzı dolu cam şişelerin patlama sebebi nedir?', back: 'Suyun donarken hacminin artması (genişlemesi)!', detail: 'Kışın borular yalıtılmalı, dondurucuya konan şişelerde boşluk bırakılmalıdır.' },
        { front: 'Demirden yapılan gemiler ve Karadeniz takaları nasıl batmadan yük taşır?', back: 'Gövdeleri geniş (içi boşluklu) yapılarak ortalama yoğunlukları 1,0 g/cm³’ün altında tutulur!', detail: 'Hacim (V) arttıkça d = m / V küçülür.' },
        { front: 'Mavi Vatan denizcilik tarihimizin 3 büyük öncüsü kimlerdir?', back: 'Çaka Bey (ilk Türk donanması), Barbaros Hayrettin Paşa (Preveze), Piri Reis (Kitab-ı Bahriye & Dünya Haritası).', detail: 'MEB 2025 2. Kitap 5. Ünite Mavi Vatan vurgusu.' },
        { front: '5. Ünitede öne çıkan 4 "Çağını Aşanlar" bilim insanı kimlerdir?', back: 'Arşimet, Biruni, Marie Curie ve Oktay Sinanoğlu.', detail: 'Yoğunluk, saflık, maddeleri ayırt etme ve modern kimyanın öncüleri.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Sıvı hâldeki saf su donarak buza dönüştüğünde kütle, hacim ve yoğunluğunda nasıl bir değişim olur?', options: ['Kütle artar, hacim azalır, yoğunluk artar', 'Kütle değişmez, hacim artar, yoğunluk azalır', 'Kütle değişmez, hacim azalır, yoğunluk artar', 'Üçü de değişmez'], answer: 1, hints: ['Kapalı kapta donan suyun madde miktarı (kütlesi) değişmez.', 'Buzluğa konan su şişesi neden patlıyordu?'], explain: 'Su donarken kütlesi sabit kalır, hacmi yaklaşık %9 artar; bu yüzden d = m/V azalır (1,0 → 0,9 g/cm³).' },
        { type: 'mcq', q: 'Kışın hava sıcaklığı −15 °C iken donmuş bir gölün altındaki balıkların hayatta kalabilmesinin temel sebebi nedir?', options: ['Buzun yoğunluğunun sudan büyük olup dibe batması', 'Buzun yoğunluğunun sudan küçük olup yüzeyde yalıtkan bir tabaka oluşturması', 'Balıkların buzun içine girip uyuması', 'Göl suyunun 100 °C’ta kalması'], answer: 1, hints: ['Göller üstten mi yoksa dipten mi donar?', 'Üstteki buz tabakası alttaki suyu soğuk havadan nasıl korur?'], explain: 'Buzun yoğunluğu sudan küçük olduğu için yüzeyde yüzer ve ısı yalıtımı yaparak alttaki suyun +4 °C’ta sıvı kalmasını sağlar.' },
        { type: 'mcq', q: 'Karadeniz takası tasarımında gövde kütlesi 150 g, yük kütlesi 650 g olan bir takanın suda (1,0 g/cm³) batmadan yüzmesi için gövde hacmi en az kaç cm³’ten büyük olmalıdır?', options: ['400 cm³', '600 cm³', '800 cm³', '500 cm³'], answer: 2, hints: ['Önce toplam kütleyi bul: m = 150 + 650 = 800 g.', 'd = m / V < 1,0 olması için V sayısı 800’den büyük olmalıdır!'], explain: 'Toplam kütle 800 g’dır. d = 800 / V < 1,0 olması için gövde hacmi 800 cm³’ten büyük olmalıdır.' },
        { type: 'mcq', q: 'Aşağıdaki bilim insanı – katkı eşleştirmelerinden hangisi DOĞRUDUR?', options: ['Biruni — Piknometre benzeri araçla 18 maddenin hassas yoğunluk ölçümü', 'Piri Reis — Gravzant halkasının icadı', 'Marie Curie — İlk Türk donanmasının kurulması', 'Çaka Bey — Celsius termometresinin icadı'], answer: 0, hints: ['Biruni yoğunluk ölçümleriyle dünyaca ünlüdür!', 'Çaka Bey ve Piri Reis ünlü Türk denizcileridir.'], explain: 'Biruni geliştirdiği hassas ölçüm aletiyle 18 maddenin yoğunluğunu bugünkü değerlere çok yakın hesaplamıştır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Buzun yoğunluğu sudan büyük olsaydı göller dipten yukarı doğru tamamen donar ve su altındaki canlı yaşamı tehlikeye girerdi.', answer: true, hints: ['"Ya Buz Batsaydı?" simülasyonunu hatırla!', 'Dibe batan buz üstteki soğuk havayı kesemezdi.'], explain: 'Doğru! Buz batsaydı göller dipten üste doğru tamamen donarak su altı ekosistemini yok ederdi.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Kışın açıkta kalan su borularının patlamasının sebebi suyun donarken büzülüp küçülmesidir.', answer: false, hints: ['Büzülüp küçülen bir şey boruyu dışa doğru çatlatabilir mi?', 'Su donarken hacmi artar mı azalır mı?'], explain: 'Yanlış! Su donarken büzülmez, tam tersine hacmi ARTIP genişlediği için boruyu çatlatır.' },
        { type: 'fill', q: 'Sıvı suyun yoğunluğu 1,0 g/cm³, katı hâli olan buzun yoğunluğu ise yaklaşık ______ g/cm³’tür.', accepted: ['0,9', '0.9'], placeholder: 'Sayıyı yaz...', hints: ['1,0’dan biraz küçüktür!', 'Bu yüzden buzun büyük kısmı suyun içinde kalarak yüzer.'], explain: 'Buzun yoğunluğu yaklaşık 0,9 g/cm³ olduğu için sıvı su (1,0 g/cm³) üzerinde yüzer.' },
        { type: 'fill', q: 'Ünlü "Kitab-ı Bahriye" eserini yazan ve Dünya Haritası’nı çizen Mavi Vatan denizcimiz ______ Reis’tir.', accepted: ['Piri', 'piri'], placeholder: 'İsmi yaz...', hints: ['"P" harfi ile başlar.', '1513 tarihli Dünya Haritası ile tanınır.'], explain: 'Kitab-ı Bahriye ve Dünya Haritası’nın sahibi büyük Türk denizcisi Piri Reis’tir.' },
        { type: 'match', q: 'Mavi Vatan öncülerini ve Çağını Aşanlar bilginlerini eşleştir:', pairs: [{ left: 'Çaka Bey', right: 'İlk Türk donanmasını kuran denizci' }, { left: 'Barbaros Hayrettin Paşa', right: 'Preveze Deniz Zaferi komutanı' }, { left: 'Marie Curie', right: 'Radyoaktif elementleri ayırt eden 2 Nobelli bilim insanı' }, { left: 'Oktay Sinanoğlu', right: '"Türk Einstein" — Kimya ve moleküler biyoloji öncüsü' }], hints: ['Çaka Bey ve Barbaros ünlü Türk denizcileridir.', 'Marie Curie ve Oktay Sinanoğlu kimya alanında öncüdür.'], explain: 'Mavi Vatan denizcilerimiz ve Çağını Aşanlar bilginlerimiz bilime ve tarihe yön vermiştir.' },
        { type: 'match', q: '5. Ünite genel tekrar — Ayırt edici özellikleri doğru olayla eşleştir:', pairs: [{ left: 'Genleşme / Büzülme', right: 'Termostat (Metal Çifti) ve Gravzant Halkası' }, { left: 'Erime / Donma Noktası', right: 'Buzun 0 °C’ta, Stearik Asidin 70 °C’ta sabit kalması' }, { left: 'Kaynama Noktası', right: 'Aseton (56°C), Etil Alkol (78°C), Su (100°C)' }, { left: 'Buzun Yoğunluğu (0,9 < 1,0)', right: 'Göllerin üstten donup balıkların yaşaması' }], hints: ['Her kavramı 5. Ünite’nin ilgili haftasıyla eşleştir!', '0,9 < 1,0 buzun su üstünde yüzmesidir.'], explain: 'Genleşme, erime–donma noktası, kaynama noktası ve yoğunluk maddelerin ayırt edici özellikleridir.' }
      ]
    },

    // ==================== 2. DÖNEM: 6. ÜNİTE — ELEKTRİĞİN İLETİMİ VE DİRENÇ (Hafta 26–30) ====================
    {
      week: 26, term: 2, dateRange: '5–9 Nisan', unitId: 'u6', unitName: '6. Ünite: Elektriğin İletimi ve Direnç',
      topic: 'Elektriğin İletimi — Katı ve Sıvı İletken / Yalıtkan Maddeler', rich: true,
      outcomes: [
        { code: 'FB.6.6.1', text: 'Maddelerin elektriği iletme durumlarını gösteren deney yapabilme' }
      ],
      summary: 'Elektrik enerjisini ileten maddeler (iletken) ve iletmeyen maddeler (yalıtkan) katı ve sıvı test devreleriyle incelenir; metaller ile tuzlu/asitli sıvıların iletken, plastik/cam/porselen ile şekerli/alkollü sıvıların yalıtkan olduğu keşfedilir.',
      sections: [
        {
          title: '1. Katı İletkenler ve Katı Yalıtkanlar',
          text: 'Basit bir elektrik devresindeki (pil, duy, ampul, anahtar, test uçları) boşluğa yerleştirilen madde ampulü yakıyorsa İLETKEN, yakmıyorsa YALITKANDIR:',
          bullets: [
            'Katı İletkenler: Bakır, alüminyum, gümüş, altın, demir, metal vida, demir anahtar ve metal olmayan ama iletken olan kurşun kalem ucu (grafit).',
            'Katı Yalıtkanlar: Plastik, cam, porselen, kuru tahta, kauçuk, silgi ve kâğıt.'
          ]
        },
        {
          title: '2. Sıvı İletkenler ve Sıvı Yalıtkanlar (Beherglas Test Devresi)',
          text: 'Sıvıların iletkenliğini ölçerken beherglas içine daldırılan iki metal levha birbirine DEĞMEMELİDİR!',
          bullets: [
            'Sıvı İletkenler: Tuzlu su, sirke, limon suyu, sabunlu su ve musluk (çeşme) suyu.',
            'Sıvı Yalıtkanlar: Saf su, şekerli su, alkollü su, kolonya ve sıvı yağ.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Saf Su Yalıtkan Olduğu Hâlde Neden Islak Elle Prize Dokunmak Tehlikelidir?',
        text: 'Laboratuvardaki tamamen arıtılmış saf su yalıtkandır; ancak evimizdeki musluk suyu ve terimiz içinde çözünmüş tuzlar ve mineraller barındırdığı için ELEKTRİĞİ İLETİR! Bu yüzden ıslak ellerle elektrikli aletlere asla dokunulmaz.'
      },
      causes: [
        { cause: 'Test uçları arasına bakır tel veya tuzlu su konulması', process: 'Elektrik enerjisi devre boyunca kesintisiz taşınır.', effect: 'Devre tamamlanır ve ampul parlak yanar (İletken).' },
        { cause: 'Test uçları arasına plastik çubuk veya şekerli su konulması', process: 'Madde elektrik akımının geçişini engeller.', effect: 'Devre tamamlanamaz ve ampul yanmaz (Yalıtkan).' }
      ],
      qa: [
        { q: 'Sıvı test devresinde beherglastaki iki metal levha birbirine değerse ne olur?', a: 'Akım sıvıdan değil doğrudan metal levhalardan geçer; yalıtkan bir sıvıda bile ampul yanar ve deney sonucu hatalı çıkar!' },
        { q: 'Tuzlu su iletkenken şekerli su neden yalıtkandır?', a: 'Tuz suda çözündüğünde elektrik yükü taşıyan tanecikler (iyonlar) oluşturur; şeker ise suda moleküler çözündüğü için elektriği iletmez.' }
      ],
      scientists: [
        { name: 'Alessandro Volta (1745–1827)', era: 'Çağını Aşanlar • İlk Elektrik Pili', note: 'Tuzlu suya batırılmış bezlerle ayırdığı metal diskler sayesinde sürekli elektrik akımı üreten ilk elektrik pilini (Volta pili) icat etti.' }
      ],
      flashcards: [
        { front: 'Elektrik enerjisini ileten ve iletmeyen maddelere ne ad verilir?', back: 'İletenlere İLETKEN, iletmeyenlere YALITKAN denir.', detail: 'Test devresinde iletkenler ampulü yakar, yalıtkanlar yakmaz.' },
        { front: 'Katı iletken maddelere 5 örnek ver!', back: 'Bakır, alüminyum, gümüş, altın, demir (ve metal vida / grafit).', detail: 'Kablolarda ekonomik ve iyi iletken olduğu için en çok bakır kullanılır.' },
        { front: 'Katı yalıtkan maddelere 5 örnek ver!', back: 'Plastik, cam, porselen, kuru tahta, kauçuk (ve silgi).', detail: 'Priz, kablo dışı ve elektrik direklerindeki izolatörler yalıtkandır.' },
        { front: 'Sıvı iletken maddelere 4 örnek ver!', back: 'Tuzlu su, sirke, limon suyu, sabunlu su (ve çeşme suyu).', detail: 'İçlerinde elektrik yükü taşıyan çözünmüş maddeler vardır.' },
        { front: 'Sıvı yalıtkan maddelere 4 örnek ver!', back: 'Şekerli su, alkollü su, kolonya ve saf su.', detail: 'Şeker suda çözünse de elektriği iletmez!' },
        { front: 'Sıvı iletkenlik deneyinde iki metal levha neden birbirine değmemelidir?', back: 'Değerlerse akım sıvıdan değil doğrudan metallerden geçer ve yanlış ölçüm yapılır.', detail: 'Levhalar yalnızca sıvı üzerinden akım taşıyacak kadar aralıklı olmalıdır.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Basit elektrik test devresinin test uçları arasına aşağıdakilerden hangisi konulursa ampul PARLAK YANAR?', options: ['Cam çubuk', 'Porselen fincan', 'Bakır tel', 'Plastik cetvel'], answer: 2, hints: ['Metallerin çoğu elektriği çok iyi iletir.', 'Kabloların içindeki kırmızımsı metal hangisidir?'], explain: 'Bakır tel elektriği çok iyi ileten katı bir iletkendir; ampulü yakar.' },
        { type: 'mcq', q: 'Beherglas içindeki aşağıdaki sıvılardan hangisi elektrik devresindeki ampulün yanmasını SAĞLAMAZ (yalıtkandır)?', options: ['Tuzlu su', 'Limon suyu', 'Sirke', 'Şekerli su'], answer: 3, hints: ['Tuzlu, limonlu ve sirkeli sular iletkendir!', 'Şeker suda elektriği ileten iyonlar oluşturur mu?'], explain: 'Şekerli su (tıpkı saf su ve kolonya gibi) elektriği iletmeyen yalıtkan bir sıvıdır.' },
        { type: 'mcq', q: 'Aşağıdaki maddelerden hangisi metal olmadığı hâlde elektriği ileten bir KATI İLETKENDİR?', options: ['Silgi', 'Kurşun kalem ucu (Grafit)', 'Tahta çubuk', 'Kauçuk'], answer: 1, hints: ['Yazı yazarken kullandığımız siyah uç karbon (grafit) yapılıdır!', 'Test devresinde ampulü yakar.'], explain: 'Kurşun kalem ucundaki grafit metal olmamasına rağmen elektriği ileten katı bir maddedir.' },
        { type: 'mcq', q: 'Sıvıların iletkenliğini test ederken öğrenci iki metal levhayı şekerli suyun içinde yanlışlıkla birbirine değdiriyor ve ampul yanıyor. Bunun sebebi nedir?', options: ['Şekerli suyun aniden iletkene dönüşmesi', 'Elektrik akımının sıvıdan değil doğrudan metal levhalardan geçmesi', 'Beherglasın cam olması', 'Pilin bitmesi'], answer: 1, hints: ['İki metal levha birbirine değdiğinde ne oluşur?', 'Akım en kolay yolu (metalleri) seçer!'], explain: 'Levhalar birbirine değince akım sıvıya girmeden doğrudan metalden geçtiği için yanlış sonuç oluşur.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Tuzlu su, sirke, limon suyu ve sabunlu su elektriği ileten sıvı iletkenlere örnektir.', answer: true, hints: ['Hafta 26 test tezgahındaki sıvıları hatırla!', 'Dördü de ampulü yakar mı?'], explain: 'Doğru! Tuzlu su, sirke, limon suyu ve sabunlu su sıvı iletkenlerdir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Alkollü su ve kolonya elektrik akımını çok iyi ileten sıvılardır.', answer: false, hints: ['Kolonya deneyinde ampul yandı mı yoksa sönük mü kaldı?', 'Alkol bazlı sıvılar yalıtkandır.'], explain: 'Yanlış! Alkollü su, kolonya ve şekerli su sıvı yalıtkanlardır.' },
        { type: 'fill', q: 'Elektrik enerjisinin geçişine izin veren maddelere ______, izin vermeyen maddelere yalıtkan madde denir.', accepted: ['iletken'], placeholder: 'Kavramı yaz...', hints: ['"İ" harfi ile başlar.', 'Bakır ve tuzlu su bu gruba girer.'], explain: 'Elektrik enerjisini ileten maddelere iletken denir.' },
        { type: 'fill', q: 'Saf su yalıtkan olduğu hâlde içine ______ eklendiğinde elde edilen çözelti elektrik akımını iletir.', accepted: ['tuz', 'limon', 'sirke', 'sabun'], placeholder: 'Maddeyi yaz...', hints: ['Mutfakta yemeklere kattığımız beyaz kristal (tuz)!', 'Veya limon/sirke de sıvıyı iletken yapar.'], explain: 'Saf suya tuz (veya limon/sirke) eklendiğinde iletken bir sıvı elde edilir.' },
        { type: 'match', q: 'Maddeleri katı/sıvı iletken–yalıtkan gruplarıyla eşleştir:', pairs: [{ left: 'Bakır tel & Metal vida', right: 'Katı İletken' }, { left: 'Tuzlu su & Limon suyu', right: 'Sıvı İletken' }, { left: 'Porselen & Plastik', right: 'Katı Yalıtkan' }, { left: 'Şekerli su & Kolonya', right: 'Sıvı Yalıtkan' }], hints: ['Metaller katı iletken, plastik/porselen katı yalıtkandır.', 'Tuzlu su iletken, şekerli su yalıtkandır.'], explain: 'Maddeler katı ve sıvı hâlde iletken veya yalıtkan olarak sınıflandırılır.' },
        { type: 'match', q: 'Devre elemanlarını görevleriyle eşleştir:', pairs: [{ left: 'Pil', right: 'Devreye elektrik enerjisi sağlar' }, { left: 'Anahtar', right: 'Devreyi açıp kapatarak akımı kontrol eder' }, { left: 'Test Uçları (A–B)', right: 'İletkenliği denenecek maddenin bağlandığı yer' }, { left: 'Ampul', right: 'Akım geçtiğinde ışık vererek iletkenliği gösterir' }], hints: ['Pil enerji kaynağı, anahtar açma-kapama elemanıdır.', 'Ampul yanarsa madde iletkendir.'], explain: 'Test devresindeki her elemanın belirli bir görevi vardır.' }
      ]
    },
    {
      week: 27, term: 2, dateRange: '12–16 Nisan', unitId: 'u6', unitName: '6. Ünite: Elektriğin İletimi ve Direnç',
      topic: 'Günlük Hayatta Elektrik Yalıtımı, İş Güvenliği ve Özel Durumlar', rich: true,
      outcomes: [
        { code: 'FB.6.6.1', text: 'Maddelerin elektriği iletme durumlarını gösteren deney yapabilme' }
      ],
      summary: 'Priz, elektrik anahtarı ve bağlantı kablolarında iletken–yalıtkan ikilisi; havanın normalde yalıtkan olup şimşek/yıldırımda iletken hâle gelebilmesi ve elektrik teknisyenlerinin iş güvenliği ekipmanları incelenir.',
      sections: [
        {
          title: '1. Günlük Hayatta İletken ve Yalıtkanların Birlikte Kullanımı',
          text: 'Elektriği hem verimli taşımak hem de insanları korumak için iletkenler ve yalıtkanlar bir arada kullanılır:',
          bullets: [
            'Elektrik Kablosu: İçinde elektriği taşıyan BAKIR tel (iletken), dışında çarpılmayı önleyen PLASTİK/KAUÇUK kılıf (yalıtkan) bulunur.',
            'Priz, Fiş ve Elektrik Anahtarı: Dokunduğumuz dış gövdeler plastik/mika/porselen (yalıtkan), içerideki kontak ve uçlar metaldir (iletken).',
            'Yüksek Gerilim Direkleri: Metal direğe akım geçmesin diye tellerin bağlandığı yerde porselen/cam izolatörler (yalıtkan) bulunur.'
          ]
        },
        {
          title: '2. Özel Durumlar (Hava & Yıldırım) ve İş Güvenliği',
          text: 'Yalıtkan maddeler belirli ekstrem koşullarda iletken hâle gelebilir!',
          bullets: [
            'Hava ve Yıldırım: Kuru normal hava YALITKANDIR; ancak yağışlı ve çok yüksek enerjili fırtınalarda şimşek/yıldırım anında hava İLETKEN hâle gelebilir! Ayrıca kuru tahta yalıtkan iken ıslak tahta iletken olur.',
            'İş Güvenliği Ekipmanları: Elektrik direğinde çalışan teknisyenler mutlaka yalıtkan kauçuk eldiven, yalıtkan ayakkabı, baret, yalıtkan saplı pense ve pano önünde izole halı kullanır.',
            'Ev Güvenliği: Islak elle prizlere dokunulmamalı, soyulmuş kablolar kullanılmamalı, prizlere metal cisim sokulmamalıdır.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Kuru Tahta Yalıtkan Olduğu Hâlde Yağmurda Islanmış Tahta Sopa Neden Tehlikelidir?',
        text: 'Kuru tahta elektriği iletmez; ancak yağmur suyu ve içindeki mineraller tahtanın gözeneklerine işlediğinde ıslak tahta elektriği iletmeye başlar! Bu yüzden yalıtkanların kuru ve sağlam olması hayati önem taşır.'
      },
      causes: [
        { cause: 'Elektrik kablosunun dışının plastik kılıfla kaplanması', process: 'Plastik yalıtkan olduğu için içteki bakır telden elimize akım geçmesini engeller.', effect: 'Elektrikli aletleri güvenle tutabiliriz.' },
        { cause: 'Yağışlı fırtına bulutlarında çok yüksek elektrik enerjisi birikmesi', process: 'Normalde yalıtkan olan hava aşırı enerjiyle geçici olarak iletken hâle gelir.', effect: 'Bulutlar arasında şimşek, bulut ile yer arasında yıldırım oluşur.' }
      ],
      qa: [
        { q: 'Elektrik teknisyeni yüksek gerilim panosu önünde neden izole halı üzerinde durur?', a: 'İzole halı yalıtkan kauçuktan yapılır; vücuttan toprağa elektrik akımı geçmesini engelleyerek çarpılma riskini önler.' },
        { q: 'Binaların çatısına neden paratoner (yıldırımsavar) takılır?', a: 'Yıldırım düştüğünde yüksek elektrik enerjisini iletken bakır kabloyla binaya zarar vermeden güvenle toprağa iletmek için!' }
      ],
      scientists: [
        { name: 'Benjamin Franklin (1706–1790)', era: 'Çağını Aşanlar • Yıldırım ve Paratoner', note: 'Yıldırımın dev bir elektrik boşalması olduğunu kanıtlayıp binaları koruyan paratoneri (yıldırımsavar) icat etti.' }
      ],
      flashcards: [
        { front: 'Elektrik kablolarının içi ve dışı hangi maddelerden yapılır, neden?', back: 'İçi BAKIR (iletken — elektriği taşır), dışı PLASTİK (yalıtkan — çarpılmayı önler).', detail: 'Priz, fiş ve elektrik anahtarlarında da aynı ilke geçerlidir.' },
        { front: 'Hava iletken midir yoksa yalıtkan mıdır? İstisnası nedir?', back: 'Normalde YALITKANDIR; ancak şimşek ve yıldırım gibi çok yüksek enerjili yağışlı havalarda İLETKEN olabilir!', detail: 'Yıldırımlı havada yüksek ağaç ve metal direklerden uzak durulmalıdır.' },
        { front: 'Elektrik direğindeki teknisyen hangi 4 koruyucu ekipmanı kullanır?', back: 'Yalıtkan eldiven, yalıtkan ayakkabı, izole halı ve yalıtkan saplı aletler (pense/tornavida).', detail: 'Tümü elektrik akımının vücuda geçmesini engeller.' },
        { front: 'Kuru tahta ile ıslak tahtanın iletkenliği aynı mıdır?', back: 'Hayır! Kuru tahta yalıtkandır, ancak ıslak tahta suyun etkisiyle iletken hâle gelebilir.', detail: 'İnsan vücudu da ıslakken elektriği çok daha kolay iletir.' },
        { front: 'Elektrik çarpmasından korunmak için evde dikkat edilecek 3 temel kural nedir?', back: 'Islak elle prize dokunmamak, soyulmuş kabloyu kullanmamak, prize metal cisim sokmamak.', detail: 'Arızalı priz veya kablolar mutlaka yetişkin/elektrikçi tarafından onarılmalıdır.' },
        { front: 'Yıldırımın elektrik olayı olduğunu kanıtlayıp paratoneri icat eden bilim insanı kimdir?', back: 'Benjamin Franklin', detail: 'Paratoner yıldırım enerjisini güvenle toprağa aktarır.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Elektrik bağlantı kablolarının iç kısmında bakır, dış kısmında ise plastik kullanılmasının sebebi nedir?', options: ['Plastiğin elektriği daha iyi iletmesi', 'Bakırın elektriği iletmesi, plastiğin yalıtkan olarak bizi koruması', 'Bakırın daha hafif olması', 'Plastiğin ucuz olması dışında bir sebebi yoktur'], answer: 1, hints: ['İçteki metal ne iş yapar, dıştaki plastik kimi korur?', 'İletken + Yalıtkan birlikte kullanılır.'], explain: 'Bakır iletken olduğu için elektriği taşır; plastik yalıtkan olduğu için elektrik çarpmasını önler.' },
        { type: 'mcq', q: 'Normal koşullarda YALITKAN olduğu hâlde şimşek ve yıldırım olaylarında geçici olarak İLETKEN hâle gelebilen madde aşağıdakilerden hangisidir?', options: ['Porselen', 'Hava', 'Kauçuk', 'Cam'], answer: 1, hints: ['Yıldırım bulutla yer arasında hangi ortamdan geçer?', 'Kuru iken elektriği iletmeyen gaz karışımı.'], explain: 'Normal kuru hava yalıtkandır; ancak yağışlı ve çok yüksek enerjili fırtınalarda yıldırım anında iletken olabilir.' },
        { type: 'mcq', q: 'Aşağıdakilerden hangisi elektrik panosunda bakım yapan bir teknisyenin iş güvenliği için kullanması gereken YALITKAN ekipmanlardan biri DEĞİLDİR?', options: ['Yalıtkan kauçuk eldiven', 'İzole halı', 'Kalın lastik tabanlı ayakkabı', 'Islak pamuk eldiven ve metal bilezik'], answer: 3, hints: ['İş güvenliğinde iletken ve ıslak eşyalardan kaçınılır!', 'Hangi seçenek elektriği iletir?'], explain: 'Islak eldiven ve metal takılar elektriği ilettiği için son derece tehlikelidir.' },
        { type: 'mcq', q: 'Banyodan yeni çıkmış ıslak elli bir öğrencinin saç kurutma makinesini prize takmadan önce ne yapması en doğrudur?', options: ['Ellerini iyice kurulayarak kuru elle plastik fişten tutması', 'Islak elle hızlıca fişi takması', 'Metal maşa ile fişi itmesi', 'Makineyi küvetin içine koyması'], answer: 0, hints: ['Musluk suyu iletkendir!', 'Önce ellerin kuru olması gerekir.'], explain: 'Musluk suyu iletken olduğu için elektrikli cihazlara daima kuru elle ve yalıtkan tutma yerinden dokunulmalıdır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Priz ve elektrik anahtarlarının dış gövdesi plastik veya mika gibi yalıtkan maddelerden yapılır.', answer: true, hints: ['Elimizle dokunduğumuz yüzey iletken olsaydı ne olurdu?', 'Plastik ve mika yalıtkandır.'], explain: 'Doğru! Dokunduğumuz dış kısımlar güvenliğimiz için yalıtkan maddelerden üretilir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Kuru tahta yalıtkan olduğu için yağmurda tamamen ıslanmış bir ağaç dalı da kesinlikle yalıtkandır.', answer: false, hints: ['Yağmur suyu ve mineraller tahtanın içine işlerse ne olur?', 'Yalıtkanlar koşul değişince iletken olabilir.'], explain: 'Yanlış! Islak tahta, üzerindeki su nedeniyle elektriği iletebilir; elektrik tellerine ıslak dal ile asla dokunulmaz.' },
        { type: 'fill', q: 'Normalde yalıtkan olan ______ maddesi, gök gürültülü ve yağışlı fırtınalarda şimşek ve yıldırım anında iletken hâle gelebilir.', accepted: ['hava'], placeholder: 'Maddeyi yaz...', hints: ['"H" harfi ile başlar.', 'Soluduğumuz gaz karışımıdır.'], explain: 'Hava normalde yalıtkan olup yüksek voltajlı yıldırım anında iletken olabilir.' },
        { type: 'fill', q: 'Elektrik teknisyenlerinin pano önünde ayaklarının altına serdikleri yalıtkan güvenlik paspasına ______ halı denir.', accepted: ['izole', 'yalıtkan', 'yalitkan'], placeholder: 'Kelimeyi yaz...', hints: ['"İ" harfi ile başlar (yalıtılmış anlamında).', 'İzole ...'], explain: 'Pano önünde kullanılan yalıtkan paspasa izole halı denir.' },
        { type: 'match', q: 'Elektrik güvenliği ve yalıtım örneklerini eşleştir:', pairs: [{ left: 'Kablo Dış Kılıfı', right: 'Plastik/Kauçuk (Yalıtkan koruma)' }, { left: 'Pense Tutma Sapı', right: 'Yalıtkan plastik kaplama' }, { left: 'Paratoner (Yıldırımsavar)', right: 'Yıldırımı güvenle toprağa ileten iletken sistem' }, { left: 'Yüksek Gerilim Direği Fincanı', right: 'Porselen/Cam yalıtkan izolatör' }], hints: ['Direklerdeki beyaz/yeşil fincanlar porselen/cam yalıtkandır.', 'Paratoner yıldırımı toprağa aktarır.'], explain: 'Elektrik sistemlerinde iletkenlik ve yalıtkanlık bilinçli biçimde birlikte kullanılır.' },
        { type: 'match', q: 'Riskli durumları doğru güvenlik önlemiyle eşleştir:', pairs: [{ left: 'Islak elle fiş takma', right: 'Ellerini mutlaka tamamen kurula' }, { left: 'Soyulmuş çıplak kablo', right: 'Fişi çek, çıplak elle dokunmadan tamir ettir' }, { left: 'Yıldırımlı fırtına', right: 'Yüksek ağaç ve metal direklerden uzak dur' }, { left: 'Priz deliği', right: 'Asla metal cisim sokma, güvenlik kapağı tak' }], hints: ['Her tehlikeye karşı çarpılmayı önleyen en güvenli davranışı seç!'], explain: 'Elektrik kazalarının neredeyse tamamı temel yalıtım kurallarına uyularak önlenebilir.' }
      ]
    },
    {
      week: 28, term: 2, dateRange: '19–23 Nisan', unitId: 'u6', unitName: '6. Ünite: Elektriğin İletimi ve Direnç',
      topic: 'Elektriksel Direnç ve Bağlı Olduğu Faktörler (Uzunluk, Kalınlık, Cins)', rich: true,
      outcomes: [
        { code: 'FB.6.6.2', text: 'Elektrik devresindeki ampulün parlaklığının bağlı olduğu değişkenleri belirlemeye yönelik deney yapabilme' }
      ],
      summary: 'İletken maddelerin elektrik akımına karşı gösterdiği zorluk (elektriksel direnç — birimi Ohm Ω), Araba–Yol benzetmesi, direncin telin uzunluğu, dik kesit alanı (kalınlığı) ve cinsine bağlılığı ile ampul filamanının çalışması incelenir.',
      sections: [
        {
          title: '1. Elektriksel Direnç Nedir? Birimi Ohm (Ω)',
          text: 'Maddelerin elektrik enerjisinin iletimine karşı gösterdiği zorluğa ELEKTRİKSEL DİRENÇ denir:',
          bullets: [
            'Direncin birimi Ohm’dur ve Ω (Omega) sembolüyle gösterilir (Alman fizikçi Georg Simon Ohm).',
            'Devredeki direnç ARTARSA elektrik akımı zorlanır ve ampul parlaklığı AZALIR! (Direnç ↔ Parlaklık TERS ORANTILIDIR.)',
            'Yalıtkanların direnci çok çok büyük, iletkenlerin direnci ise küçüktür.'
          ]
        },
        {
          title: '2. Direncin Bağlı Olduğu 3 Faktör (MEB Araba–Yol Benzetmesi)',
          text: 'Bir iletken telin direnci 3 şeye bağlıdır:',
          bullets: [
            '1) Telin Uzunluğu (L): Uzun yol arabayı daha çok yorar → Tel UZADIKÇA direnç ARTAR, ampul parlaklığı AZALIR.',
            '2) Dik Kesit Alanı / Kalınlığı (S): Geniş yolda arabalar rahat gider, dar yolda sıkışır → Tel KALINLAŞTIKÇA direnç AZALIR (parlaklık artar); tel İNCELDİKÇE direnç ARTAR!',
            '3) İletkenin Cinsi: Asfalt yol vs. toprak yol → Her metalin direnci farklıdır (Gümüş < Bakır < Demir < Nikel-Krom).',
            'Ampul Filamanı: Ampul içindeki tungsten tel çok İNCE, UZUN (sarmal) ve yüksek dirençli olduğu için akım geçince kızarıp ışık yayar!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Gümüş En İyi İletkense Evlerin Elektrik Kabloları Neden Gümüşten Değil Bakırdan Yapılır?',
        text: 'Gümüşün elektriksel direnci bakırdan bile biraz daha düşüktür; ancak gümüş çok pahalı bir kıymetli metaldir! Bakır ise hem çok düşük dirençli hem kolay işlenebilir hem de ekonomik olduğu için elektrik kablolarında en çok tercih edilen iletkendir.'
      },
      causes: [
        { cause: 'Devredeki telin uzunluğunun 2 katına çıkarılması (L → 2L)', process: 'Elektrik akımının kat ettiği zorlu yol uzadığı için direnç 2 kat artar.', effect: 'Ampulün parlaklığı azalır.' },
        { cause: 'Aynı boy ve cinsteki daha kalın tel kullanılması (S → 3S)', process: 'Akımın geçebileceği kesit alanı genişlediği için direnç azalır.', effect: 'Ampul çok daha parlak yanar.' }
      ],
      qa: [
        { q: 'Ampulün içindeki tungsten filaman neden kalın ve kısa değil de ince ve sarmal (uzun) yapılır?', a: 'İnce ve uzun telin direnci çok yüksek olur; yüksek direnç sayesinde tel üzerinden akım geçerken kızarıp parlak ışık verir!' },
        { q: 'Aynı boy ve kalınlıkta Gümüş, Bakır ve Demir tellerden hangisi ampulü en parlak yakar?', a: 'Direnci en küçük olan GÜMÜŞ tel ampulü en parlak yakar (Parlaklık: Gümüş > Bakır > Demir).' }
      ],
      scientists: [
        { name: 'Georg Simon Ohm (1789–1854)', era: 'Çağını Aşanlar • Ohm Yasası ve Direnç Birimi', note: 'İletken tellerin uzunluğu, kalınlığı ve cinsinin elektrik akımına gösterdiği zorluğu matematiksel olarak ortaya koydu; direnç birimi Ohm (Ω) onun adını taşır.' }
      ],
      flashcards: [
        { front: 'Elektriksel direnç nedir ve birimi nedir?', back: 'Maddelerin elektrik enerjisinin iletimine karşı gösterdiği zorluktur; birimi Ohm (Ω)’dur.', detail: 'Alman fizikçi Georg Simon Ohm’un adından gelir.' },
        { front: 'Elektriksel direnç hangi 3 faktöre bağlıdır?', back: '1) İletkenin Uzunluğu (L) • 2) Dik Kesit Alanı / Kalınlığı (S) • 3) İletkenin Cinsi', detail: 'Araba–Yol benzetmesi: Yolun uzunluğu, genişliği ve zemini!' },
        { front: 'Telin UZUNLUĞU artarsa direnç ve ampul parlaklığı nasıl değişir?', back: 'Direnç ARTAR, ampul parlaklığı AZALIR!', detail: 'Uzun yol arabayı daha çok zorlar.' },
        { front: 'Telin KALINLIĞI (kesit alanı) artarsa direnç ve ampul parlaklığı nasıl değişir?', back: 'Direnç AZALIR, ampul parlaklığı ARTAR!', detail: 'Geniş yolda arabalar rahat ilerler.' },
        { front: 'Eşit boy ve kalınlıktaki Gümüş, Bakır, Demir ve Nikel tellerin direnç sırası nasıldır?', back: 'Gümüş < Bakır < Demir < Nikel (En düşük direnç Gümüş, en yüksek Nikel).', detail: 'Bu yüzden ampul en parlak Gümüşte, en sönük Nikelde yanar.' },
        { front: 'Ampulün içindeki ince ve sarmal tungsten tel (filaman) neden ışık verir?', back: 'İnce ve uzun olduğu için direnci çok yüksektir; akım geçerken aşırı ısınıp akkorlaşarak ışık yayar!', detail: 'Tungstenin erime noktası çok yüksek olduğu için hemen erimez.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Maddelerin elektrik akımına karşı gösterdiği zorluğa elektriksel direnç denir. Direncin birimi ve sembolü aşağıdakilerden hangisidir?', options: ['Newton (N)', 'Ohm (Ω)', 'Gram (g)', 'Metre (m)'], answer: 1, hints: ['Alman fizikçi Georg Simon ...’un soyadıdır!', 'Sembolü Ω (Omega) harfidir.'], explain: 'Elektriksel direncin birimi Ohm’dur ve Ω sembolü ile gösterilir.' },
        { type: 'mcq', q: 'MEB kitabındaki Araba–Yol benzetmesine göre "Dar ve uzun bir toprak yol" hangi özellikteki iletken teli temsil eder?', options: ['Kısa, kalın bakır tel (En düşük direnç)', 'Uzun, ince ve direnci yüksek tel (En yüksek direnç)', 'Kısa, ince gümüş tel', 'Direnci sıfır olan tel'], answer: 1, hints: ['Uzun yol = uzun tel, dar yol = ince tel, toprak yol = direnci yüksek cins!', 'Bu telde direnç en büyük müdür?'], explain: 'Uzun, ince ve direnci büyük maddeden yapılmış tel en yüksek dirence sahiptir.' },
        { type: 'mcq', q: 'Aynı cins ve aynı kalınlıktaki (2S) iki bakır telden K teli 10 cm, L teli 30 cm uzunluğundadır. K ve L ayrı ayrı özdeş devrelere bağlanırsa hangisi doğrudur?', options: ['L telinin direnci küçüktür, ampul daha parlak yanar', 'K telinin direnci küçüktür, ampul daha parlak yanar', 'İkisinin direnci eşittir', 'İkisinde de ampul yanmaz'], answer: 1, hints: ['Kısa tel (10 cm) mi yoksa uzun tel (30 cm) mi daha az direnç gösterir?', 'Az direnç = daha parlak ampul!'], explain: 'K teli daha kısa olduğu için direnci daha küçüktür ve ampulü daha parlak yakar.' },
        { type: 'mcq', q: 'Aşağıdaki tellerden hangisi özdeş bir test devresine bağlandığında ampulün EN PARLAK yanmasını sağlar?', options: ['3L uzunluk, 1S kalınlık, Demir tel', '1L uzunluk, 3S kalınlık, Gümüş tel', '3L uzunluk, 1S kalınlık, Nikel tel', '2L uzunluk, 1S kalınlık, Bakır tel'], answer: 1, hints: ['En parlak ampul için EN KÜÇÜK direnç gerekir!', 'Kısa (1L), kalın (3S) ve direnci en düşük metali (Gümüş) seç!'], explain: 'En kısa (1L), en kalın (3S) ve en düşük dirençli Gümüş tel en parlak ışığı verir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Bir iletken telin kalınlığı (dik kesit alanı) arttırıldığında elektriksel direnci azalır ve ampul daha parlak yanar.', answer: true, hints: ['Geniş yol benzetmesini düşün!', 'Kalın telden elektrik akımı daha rahat mı geçer?'], explain: 'Doğru! Kalınlık (kesit alanı) arttıkça direnç azalır ve ampul parlaklığı artar.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Devredeki elektriksel direnç arttıkça ampulün parlaklığı da doğru orantılı olarak artar.', answer: false, hints: ['Direnç akıma gösterilen ZORLUKTUR!', 'Zorluk artarsa ampul daha parlak mı yoksa daha sönük mü yanar?'], explain: 'Yanlış! Direnç ile ampul parlaklığı ters orantılıdır; direnç artarsa ampul parlaklığı azalır.' },
        { type: 'fill', q: 'Elektriksel direncin birimi ______ olup Ω sembolüyle gösterilir.', accepted: ['ohm'], placeholder: 'Birimi yaz...', hints: ['"O" harfi ile başlar, 3 harflidir.', 'Georg Simon ...'], explain: 'Elektriksel direncin birimi Ohm (Ω)’dur.' },
        { type: 'fill', q: 'Ampulün içinde ince ve sarmal yapısıyla yüksek direnç oluşturarak ışık yayan tungsten tele ______ denir.', accepted: ['filaman', 'flaman'], placeholder: 'Parçanın adını yaz...', hints: ['"F" harfi ile başlar.', 'Ampulün ortasındaki ince yay şeklindeki tel.'], explain: 'Ampulde ışık veren yüksek dirençli ince tungsten tele filaman denir.' },
        { type: 'match', q: 'Araba–Yol benzetmesini elektriksel direnç faktörleriyle eşleştir:', pairs: [{ left: 'Kısa Yol / Uzun Yol', right: 'Telin Uzunluğu (L)' }, { left: 'Geniş Yol / Dar Yol', right: 'Telin Dik Kesit Alanı / Kalınlığı (S)' }, { left: 'Asfalt Yol / Toprak Yol', right: 'İletkenin Cinsi (Bakır / Demir)' }, { left: 'Arabaların İlerlemesi', right: 'Elektrik Akımı' }], hints: ['Uzunluk, genişlik ve zemin türü 3 temel değişkendir!'], explain: 'Araba–Yol modeli direncin 3 değişkenini günlük hayattan somutlaştırır.' },
        { type: 'match', q: 'Değişikliklerin dirence ve parlaklığa etkisini eşleştir:', pairs: [{ left: 'Tel uzatılırsa (L → 3L)', right: 'Yol uzadığı için direnç artar, parlaklık azalır' }, { left: 'Tel kalınlaştırılırsa (S → 3S)', right: 'Kesit genişlediği için direnç azalır, parlaklık artar' }, { left: 'Bakır yerine Nikel-Krom takılırsa', right: 'Cins değişimiyle direnç artar, tel ısınır ve ampul sönükleşir' }, { left: 'Demir yerine Gümüş takılırsa', right: 'En iyi iletken seçildiği için direnç en aza iner, parlaklık en çok artar' }], hints: ['Uzunluk ↑ direnç ↑; Kalınlık ↑ direnç ↓; Gümüş en düşük dirençli metaldir.'], explain: 'Tel uzadıkça ve yüksek dirençli cins (Nikel-Krom) seçildikçe direnç artıp parlaklık azalır; tel kalınlaştıkça ve iyi iletken (Gümüş) seçildikçe direnç azalıp parlaklık artar.' }
      ]
    },
    {
      week: 29, term: 2, dateRange: '26–30 Nisan', unitId: 'u6', unitName: '6. Ünite: Elektriğin İletimi ve Direnç',
      topic: 'Bağımlı–Bağımsız–Kontrol Değişkeni ile Direnç Deneyleri', rich: true,
      outcomes: [
        { code: 'FB.6.6.2', text: 'Elektrik devresindeki ampulün parlaklığının bağlı olduğu değişkenleri belirlemeye yönelik deney yapabilme' }
      ],
      summary: 'Bilimsel kontrollü deneylerde bağımsız (değiştirilen), bağımlı (sonuç/ampul parlaklığı) ve kontrol edilen (sabit tutulan) değişkenlerin belirlenmesi, Kartonla Gizlenmiş Tel deneyi ve yüksek dirençli ısıtıcı cihazların çalışması incelenir.',
      sections: [
        {
          title: '1. Kontrollü Deneyde 3 Değişken Nasıl Belirlenir?',
          text: 'Direnç deneylerinde bilimsel sonuç çıkarabilmek için her seferinde SADECE 1 ÖZELLİK değiştirilir:',
          bullets: [
            'Bağımsız Değişken: Deneyi yapanın bilerek DEĞİŞTİRDİĞİ tek özelliktir (ör. yalnızca telin uzunluğu).',
            'Bağımlı Değişken: Değişiklikten etkilenerek gözlenen SONUÇTUR (elektriksel direnç / ampul parlaklığı).',
            'Kontrol Edilen (Sabit) Değişkenler: Her iki devrede AYNI tutulan özelliklerdir (pil sayısı, ampul özdeşliği ve test edilmeyen diğer 2 tel özelliği!).'
          ]
        },
        {
          title: '2. Âşık Veysel Kodlaması & Yüksek Dirençli Isıtıcı Cihazlar',
          text: 'Yüksek direnç her zaman istenmeyen bir durum değildir; günlük hayatta ısı üretmek için yüksek dirençten yararlanırız:',
          bullets: [
            'Âşık Veysel’in "Uzun ince bir yoldayım" dizesi: Uzun + İnce tel = EN YÜKSEK DİRENÇ!',
            'Isıtıcı Cihazlar: Elektrikli fırın, ütü, tost makinesi, elektrikli soba ve saç kurutma makinesinde yüksek dirençli nikel-krom sarmal teller elektrik enerjisini ISI enerjisine dönüştürür.',
            'Kartonla Gizlenmiş Tel Dedektifi: İki devrede 2 özellik sabitken parlaklık farkına bakarak gizlenen telin uzunluğunu, kalınlığını veya cinsini tümdengelimle bulabiliriz!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Tost Makinesinin Fiş Kablosu Isınmazken İçindeki Tel Neden Kıpkırmızı Olur?',
        text: 'Fiş kablosunun içi düşük dirençli BAKIR telden yapılır, bu yüzden akımı neredeyse hiç ısınmadan taşır. Tost makinesinin içindeki rezistans ise çok yüksek dirençli uzun ve ince NİKEL-KROM teldir; akım buradan geçerken zorlanır ve elektrik enerjisi hızla ısıya dönüşür!'
      },
      causes: [
        { cause: 'Cins ve kalınlık sabit tutulup yalnızca tel uzunluğunun değiştirilmesi', process: 'Bağımsız değişken uzunluk, kontrol değişkenleri cins ve kalınlık olur.', effect: 'Ampul parlaklığındaki farkın kesinlikle uzunluktan kaynaklandığı kanıtlanır.' },
        { cause: 'Yüksek dirençli nikel-krom telden elektrik akımı geçirilmesi', process: 'Tel akıma büyük zorluk (direnç) gösterir.', effect: 'Elektrik enerjisi ısı enerjisine dönüşür (fırın, ütü, saç kurutma).' }
      ],
      qa: [
        { q: 'Bir öğrenci hem telin uzunluğunu hem de cinsini aynı anda değiştirirse uzunluğun etkisini test edebilir mi?', a: 'Hayır! İki değişken aynı anda değişirse parlaklıktaki farkın hangisinden kaynaklandığı bilinemez; bilimsel kontrollü deneyde yalnızca 1 bağımsız değişken olmalıdır.' },
        { q: 'Gizli tel devresinde aynı cins ve aynı kalınlıkta tel varken ampul referanstan daha PARLAK yanıyorsa gizli tel nasıldır?', a: 'Daha parlak yandığına göre direnci daha KÜÇÜKTÜR; yani gizli tel referans telden daha KISADIR!' }
      ],
      scientists: [
        { name: 'James Prescott Joule (1818–1889)', era: 'Çağını Aşanlar • Elektrik Akımının Isı Etkisi', note: 'Yüksek dirençli bir iletkenden elektrik akımı geçtiğinde ne kadar ısı enerjisi açığa çıktığını deneysel olarak keşfetti.' }
      ],
      flashcards: [
        { front: 'Kontrollü bir deneyde "Bağımsız Değişken" nedir?', back: 'Araştırmacının etkisini merak ederek bilerek DEĞİŞTİRDİĞİ tek özelliktir.', detail: 'Örn: Telin uzunluğunu test ederken bağımsız değişken uzunluktur.' },
        { front: 'Direnç deneylerinde "Bağımlı Değişken" (sonuç) genellikle nedir?', back: 'Ampulün parlaklığı (veya elektriksel direnç değeri).', detail: 'Bağımsız değişkene bağlı olarak değişen gözlem sonucudur.' },
        { front: 'Kontrol Edilen (Sabit) Değişken ne demektir?', back: 'Deneyin adil olması için her iki düzenekte de AYNI tutulan tüm şartlardır.', detail: 'Pil sayısı, ampul cinsi ve incelenmeyen tel özellikleri sabit tutulur.' },
        { front: 'Âşık Veysel’in "Uzun ince bir yoldayım" dizesi bize hangi direnç kuralını hatırlatır?', back: 'Bir tel hem UZUN hem İNCE olursa direnci EN YÜKSEK olur!', detail: 'Kısa ve kalın telde ise direnç en küçüktür.' },
        { front: 'Yüksek dirençli tellerin ısınma özelliğinden yararlanan 4 ev aleti say!', back: 'Elektrikli fırın, ütü, tost makinesi ve saç kurutma makinesi (ve su ısıtıcısı).', detail: 'İçlerinde genellikle yüksek dirençli nikel-krom teller bulunur.' },
        { front: 'Aynı cins ve uzunluktaki gizli tel ampulü referanstan daha SÖNÜK yakıyorsa kalınlığı nasıldır?', back: 'Referans telden daha İNCEDİR (kesit alanı daha küçüktür)!', detail: 'İnce telin direnci daha büyük olduğu için ampul sönük yanar.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Bir öğrenci "İletkenin kalınlığı ampul parlaklığını nasıl etkiler?" sorusunu araştırmak için iki devre kuruyor. Bu deneyde BAĞIMSIZ DEĞİŞKEN hangisidir?', options: ['Pil sayısı', 'Telin kalınlığı (dik kesit alanı)', 'Ampul parlaklığı', 'Telin cinsi'], answer: 1, hints: ['Araştırma sorusunda etkisi merak edilip değiştirilen özellik hangisi?', 'Kalınlık değiştirilir, parlaklık gözlenir.'], explain: 'Kalınlığın etkisi araştırıldığı için bilerek değiştirilen tel kalınlığı bağımsız değişkendir.' },
        { type: 'mcq', q: 'Yukarıdaki kalınlık deneyinde KONTROL EDİLEN (SABİT) değişkenler aşağıdakilerden hangisi olmalıdır?', options: ['Telin uzunluğu, telin cinsi, pil ve ampul sayısı', 'Yalnızca telin kalınlığı', 'Sadece ampul parlaklığı', 'Hiçbir şey sabit tutulmaz'], answer: 0, hints: ['Kalınlık dışındaki her şey aynı olmalıdır!', 'Uzunluk ve cins sabit kalmalıdır.'], explain: 'Yalnızca kalınlık değiştirilmeli; uzunluk, cins, pil ve ampul özellikleri sabit (kontrol) tutulmalıdır.' },
        { type: 'mcq', q: 'Kartonla gizlenmiş tel deneyinde Devre 1’de 2L uzunlukta, 1S kalınlıkta Bakır tel var. Devre 2’de aynı uzunluk ve cinsteki gizli tel ampulü DAHA PARLAK yakıyorsa gizli tel nasıldır?', options: ['1S’den daha ince (0,5S)', '1S’den daha kalın (ör. 3S)', 'Aynı kalınlıkta (1S)', 'Plastikten yapılmış'], answer: 1, hints: ['Daha parlak yandığına göre gizli telin direnci daha KÜÇÜKTÜR!', 'Hangi telin direnci daha küçüktür: kalın mı ince mi?'], explain: 'Ampul daha parlak yandığı için gizli telin direnci küçüktür; yani referanstan daha KALINDIR.' },
        { type: 'mcq', q: 'Aşağıdaki ev aletlerinden hangisi elektrik enerjisini ISI enerjisine çevirmek için yüksek dirençli tellerden yararlanmaz?', options: ['Tost makinesi', 'Elektrikli fırın', 'Saç kurutma makinesi', 'Mekanik kol saati (pilsiz kurmalı)'], answer: 3, hints: ['Isıtma amaçlı çalışan elektrikli aletleri ele!', 'Hangisi elektrikle ısıtma yapmaz?'], explain: 'Tost makinesi, fırın ve saç kurutma makinesi yüksek dirençli ısıtıcı tellerle çalışır; kurmalı saat elektrikli ısıtıcı değildir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Direnç deneylerinde ampulün parlaklığı, bağımsız değişkene bağlı olarak değişen BAĞIMLI DEĞİŞKENDİR.', answer: true, hints: ['Deneyde ölçtüğümüz/gözlediğimiz sonuç hangisidir?', 'Sonuç = bağımlı değişken!'], explain: 'Doğru! Ampul parlaklığı teldeki değişikliğe bağlı olarak değiştiği için bağımlı değişkendir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Âşık Veysel’in "Uzun ince bir yoldayım" sözüyle kodladığımız gibi, uzun ve ince tellerin direnci en düşüktür.', answer: false, hints: ['Uzunluk direnci artırır, incelik de direnci artırır!', 'İkisi birleşince direnç en düşük mü olur en yüksek mü?'], explain: 'Yanlış! Uzun ve ince telin elektriksel direnci EN YÜKSEK olur.' },
        { type: 'fill', q: 'Kontrollü bir deneyde araştırmacının bilerek değiştirdiği tek özelliğe ______ değişken denir.', accepted: ['bağımsız', 'bagimsiz'], placeholder: 'Değişken türünü yaz...', hints: ['"B" harfi ile başlar.', 'Diğer değişkenlere bağlı olmadan bizim seçtiğimiz!'], explain: 'Deneyi yapanın bilerek değiştirdiği tek özelliğe bağımsız değişken denir.' },
        { type: 'fill', q: 'Elektrikli fırın, ütü ve saç kurutma makinesinde elektrik enerjisini ısıya çevirmek için direnci çok ______ teller kullanılır.', accepted: ['yüksek', 'yuksek', 'büyük', 'buyuk', 'fazla'], placeholder: 'Sıfatı yaz...', hints: ['Akım geçerken telin kızarması için direnç az mı çok mu olmalıdır?', '"Y" veya "B" harfiyle başlar.'], explain: 'Isıtıcı cihazlarda elektrik enerjisini ısıya dönüştürmek için direnci yüksek (nikel-krom) teller kullanılır.' },
        { type: 'match', q: 'Bilimsel deney değişkenlerini direnç örneğiyle eşleştir:', pairs: [{ left: 'Bağımsız Değişken', right: 'Bizim değiştirdiğimiz tek özellik (ör. tel uzunluğu)' }, { left: 'Bağımlı Değişken', right: 'Gözlenen sonuç (ampul parlaklığı)' }, { left: 'Kontrol Değişkeni', right: 'Sabit tutulan şartlar (pil, cins, kalınlık)' }, { left: 'Yüksek Dirençli Isıtıcı', right: 'Fırın, tost makinesi ve ütü rezistansı' }], hints: ['Bağımsız = değiştirilen, Bağımlı = sonuç, Kontrol = sabit!'], explain: 'Kontrollü deney değişkenlerini doğru ayırmak bilimsel yöntemin temelidir.' },
        { type: 'match', q: 'Kartonla gizlenmiş tel vakalarını doğru çıkarımla eşleştir:', pairs: [{ left: 'Cins & kalınlık aynı, ampul SÖNÜK', right: 'Gizli tel daha UZUN' }, { left: 'Cins & uzunluk aynı, ampul PARLAK', right: 'Gizli tel daha KALIN' }, { left: 'Uzunluk & kalınlık aynı, ampul çok SÖNÜK', right: 'Gizli tel yüksek dirençli (Nikel-Krom)' }, { left: 'Uzun + İnce Tel', right: 'En yüksek elektriksel direnç' }], hints: ['Sönük ampul = yüksek direnç, parlak ampul = düşük direnç!'], explain: 'Ampul parlaklığından yola çıkarak gizli telin direncini ve fiziksel özelliğini belirleyebiliriz.' }
      ]
    },
    {
      week: 30, term: 2, dateRange: '3–7 Mayıs', unitId: 'u6', unitName: '6. Ünite: Elektriğin İletimi ve Direnç',
      topic: 'Ayarlanabilir Direnç: Reosta ve 6. Ünite Tekrarı', rich: true,
      outcomes: [
        { code: 'FB.6.6.3', text: 'Ayarlanabilir direncin ampulün parlaklığına etkilerine yönelik bilimsel çıkarım yapabilme' }
      ],
      summary: 'Devreye dâhil olan iletken telin uzunluğunu değiştirerek direnci ve akımı ayarlayan Reosta (ayarlanabilir direnç), günlük hayat kullanımları (radyo ses ayarı, ütü, fırın, dimmer lamba) ve 6. Ünite Çağını Aşanlar bilginleri incelenir.',
      sections: [
        {
          title: '1. Reosta (Ayarlanabilir Direnç) Nasıl Çalışır?',
          text: 'Bir elektrik devresindeki direnci istediğimiz gibi artırıp azaltmamızı sağlayan araç REOSTA (ayarlanabilir direnç) olarak adlandırılır:',
          bullets: [
            'Reosta, üzerinde hareketli bir SÜRGÜ bulunan direnç bobinidir; direncin TEL UZUNLUĞUNA BAĞLILIĞI ilkesiyle çalışır!',
            'Sürgü, akımın geçtiği aktif tel uzunluğunu KISALTACAK yöne (1 yönü) çekilirse → Direnç AZALIR → Ampul PARLAK YANAR!',
            'Sürgü, akımın geçtiği aktif tel uzunluğunu UZATACAK yöne (2 yönü) çekilirse → Direnç ARTAR → Ampul SÖNÜK YANAR!'
          ]
        },
        {
          title: '2. Günlük Hayatta Reosta & 6. Ünite Çağını Aşanlar',
          text: 'Reosta evimizdeki birçok ayar düğmesinin arkasında gizlidir:',
          bullets: [
            'Kullanım Alanları: Radyo/hoparlör ses ayarı, elektrikli ütü ve fırın sıcaklık kademesi, dimmer (kısılabilir) oda lambaları, elektrikli süpürge güç ayarı, elektrikli gitar ses düğmesi.',
            'Thomas Edison (1847–1931): Uzun ömürlü elektrik ampulünü ve elektrik dağıtım sistemini geliştirdi.',
            'Nikola Tesla (1856–1943): Alternatif akım (AC) sistemini icat ederek elektriğin uzak şehirlere taşınmasını sağladı.',
            'Emin Kalmuk & Fuat Külünk: Türkiye’de elektrik mühendisliği ve enerji eğitiminin kurucu öncüleridir.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Salondaki Kısılabilir Lambanın Düğmesini Çevirince Işık Nasıl Kısılır?',
        text: 'Düğmeyi ışığı kısacak yönde çevirdiğinde içindeki ayarlanabilir direnç (reosta) sürgüsü elektrik akımının daha UZUN bir direnç telinden geçmesini sağlar. Direnç arttığı için ampule ulaşan akım azalır ve ışık yumuşakça kısılır!'
      },
      causes: [
        { cause: 'Reosta sürgüsünün aktif tel uzunluğunu kısaltacak yöne kaydırılması', process: 'Elektrik akımı daha kısa direnç telinden geçer, toplam direnç azalır.', effect: 'Ampul parlaklığı ARTAR!' },
        { cause: 'Reosta sürgüsünün aktif tel uzunluğunu uzatacak yöne kaydırılması', process: 'Akım daha uzun direnç telinden geçmek zorunda kalır, direnç artar.', effect: 'Ampul parlaklığı AZALIR!' }
      ],
      qa: [
        { q: 'Reosta direncin hangi özelliğini kullanarak direnci değiştirir?', a: 'Reosta sabit cins ve kalınlıktaki bir bobin üzerinde sürgüyü kaydırarak yalnızca TELİN UZUNLUĞUNU değiştirir!' },
        { q: 'Parlaklık grafiğinde K konumundan M konumuna geçerken parlaklık düştüyse sürgü hangi yöne çekilmiştir?', a: 'Parlaklık düştüğüne göre direnç artmıştır; yani sürgü akımın geçtiği tel uzunluğunu UZATACAK yöne kaydırılmıştır.' }
      ],
      scientists: [
        { name: 'Thomas Edison & Nikola Tesla', era: 'Çağını Aşanlar • Aydınlanma ve Alternatif Akım', note: 'Edison ampulü günlük hayata kazandırdı; Tesla alternatif akım (AC) motorları ve iletimiyle modern elektrik çağını başlattı.' },
        { name: 'Emin Kalmuk & Fuat Külünk', era: 'Çağını Aşanlar • Türk Elektrik Mühendisliği', note: 'İTÜ ve ülkemiz yükseköğretiminde elektrik mühendisliği kürsülerinin kurulmasına öncülük ederek yüzlerce mühendis yetiştirdiler.' }
      ],
      flashcards: [
        { front: 'Ayarlanabilir direnç sağlayan devre elemanının adı nedir?', back: 'REOSTA', detail: 'Sürgüsü hareket ettirilerek devredeki direnç değiştirilir.' },
        { front: 'Reosta direncin hangi 3 faktöründen hangisini değiştirerek çalışır?', back: 'İletken telin UZUNLUĞUNU değiştirerek çalışır!', detail: 'Bobin telinin cinsi ve kalınlığı sabit kalır.' },
        { front: 'Reosta sürgüsü akımın geçtiği tel uzunluğunu KISALTIRSA ampul parlaklığı ne olur?', back: 'Direnç AZALIR → Ampul parlaklığı ARTAR!', detail: 'Kısa tel = az direnç = parlak ampul.' },
        { front: 'Reosta sürgüsü akımın geçtiği tel uzunluğunu UZATIRSA ampul parlaklığı ne olur?', back: 'Direnç ARTAR → Ampul parlaklığı AZALIR!', detail: 'Uzun tel = çok direnç = sönük ampul.' },
        { front: 'Reostanın günlük hayatta kullanıldığı 4 cihaz nedir?', back: 'Radyo ses ayarı, ütü sıcaklık ayarı, elektrikli fırın ve kısılabilir (dimmer) lamba.', detail: 'Süpürge hız/güç düğmesinde de reosta mantığı kullanılır.' },
        { front: '6. Ünite "Çağını Aşanlar" bölümündeki 4 bilim/mühendislik öncüsü kimlerdir?', back: 'Thomas Edison, Nikola Tesla, Emin Kalmuk ve Fuat Külünk.', detail: 'Ampul, alternatif akım (AC) ve Türk elektrik mühendisliğinin öncüleri.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Bir elektrik devresindeki direnci sürgü yardımıyla isteğimize göre değiştirerek ampul parlaklığını ayarlayan araç aşağıdakilerden hangisidir?', options: ['Dinamometre', 'Reosta', 'Termometre', 'Dereceli silindir'], answer: 1, hints: ['Ayarlanabilir direnç olarak da bilinir.', '"R" harfi ile başlar.'], explain: 'Reosta, devreye dâhil olan tel uzunluğunu değiştirerek direnci ayarlayan araçtır.' },
        { type: 'mcq', q: 'Reostalı bir devrede sürgü, elektrik akımının geçtiği tel uzunluğunu KISALTACAK yöne (1 yönü) çekilirse aşağıdakilerden hangisi gerçekleşir?', options: ['Direnç artar, ampul sönük yanar', 'Direnç azalır, ampul daha parlak yanar', 'Direnç değişmez, parlaklık artar', 'Ampul tamamen söner'], answer: 1, hints: ['Tel kısalırsa direnç artar mı azalır mı?', 'Direnç azalınca ampul nasıl yanar?'], explain: 'Tel uzunluğu kısalınca elektriksel direnç azalır ve ampul daha parlak yanar.' },
        { type: 'mcq', q: 'Bir öğrenci reosta sürgüsünü K’den L’ye çektiğinde ampul çok parlıyor; L’den M’ye çektiğinde ise oldukça sönükleşiyor. Direnç değerlerinin küçükten büyüğe sıralaması nasıldır?', options: ['L < K < M', 'M < K < L', 'K < L < M', 'Hepsi eşittir'], answer: 0, hints: ['En parlak olan L’de direnç EN KÜÇÜKTÜR!', 'En sönük olan M’de direnç EN BÜYÜKTÜR.'], explain: 'Parlaklıkla direnç ters orantılıdır; en parlak L en küçük dirence, en sönük M en büyük dirence sahiptir (L < K < M).' },
        { type: 'mcq', q: '6. Ünite Çağını Aşanlar bilginlerinden alternatif akım (AC) sistemini geliştirerek elektriğin uzak mesafelere taşınmasını sağlayan mucit kimdir?', options: ['Nikola Tesla', 'Arşimet', 'Biruni', 'Piri Reis'], answer: 0, hints: ['Edison ile aynı çağda yaşamış büyük elektrik mucidi!', 'AC (Alternatif Akım) onun eseridir.'], explain: 'Nikola Tesla alternatif akım (AC) teknolojisinin öncüsüdür.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Reosta, devredeki telin uzunluğunu değiştirerek direnci ve ampul parlaklığını kontrol eder.', answer: true, hints: ['Sürgü hareket edince telin kalınlığı mı değişir yoksa akımın geçtiği uzunluk mu?'], explain: 'Doğru! Reosta akımın geçtiği aktif tel uzunluğunu değiştirerek direnci ayarlar.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Radyo ses düğmesi, ütü sıcaklık ayarı ve kısılabilir oda lambaları reosta (ayarlanabilir direnç) mantığıyla çalışır.', answer: true, hints: ['Bu cihazların hepsinde kademeli bir ayar düğmesi vardır!', 'Reosta günlük hayatta nerede kullanılır?'], explain: 'Doğru! Ses, ışık ve sıcaklık ayar düğmeleri ayarlanabilir direnç (reosta) prensibini kullanır.' },
        { type: 'fill', q: 'Sürgüsü hareket ettirilerek elektrik direncini artırıp azaltmaya yarayan ayarlanabilir direnç aracına ______ denir.', accepted: ['reosta'], placeholder: 'Aracın adını yaz...', hints: ['"R" harfi ile başlar.', '6. ünitenin son konusu!'], explain: 'Ayarlanabilir dirence reosta denir.' },
        { type: 'fill', q: 'Uzun ömürlü elektrik ampulünü geliştiren mucit Thomas ______, alternatif akımı geliştiren mucit ise Nikola Tesla’dır.', accepted: ['edison', 'Edison'], placeholder: 'Soyadı yaz...', hints: ['"E" harfi ile başlar.', 'Ampul denince akla gelen ilk isim!'], explain: 'Uzun ömürlü ampulü geliştiren mucit Thomas Edison’dur.' },
        { type: 'match', q: '6. Ünite Çağını Aşanlar bilginlerini katkılarıyla eşleştir:', pairs: [{ left: 'Georg Simon Ohm', right: 'Elektriksel direnç birimi Ohm (Ω)' }, { left: 'Thomas Edison', right: 'Uzun ömürlü elektrik ampulü' }, { left: 'Nikola Tesla', right: 'Alternatif akım (AC) sistemi' }, { left: 'Emin Kalmuk & Fuat Külünk', right: 'Türkiye’de elektrik mühendisliği öncüleri' }], hints: ['Ohm = direnç birimi, Edison = ampul, Tesla = AC.'], explain: 'Elektrik biliminin gelişiminde hem dünya hem Türk mühendislerinin büyük emeği vardır.' },
        { type: 'match', q: '6. Ünite genel tekrar — Kavramları doğru sonuçla eşleştir:', pairs: [{ left: 'Tuzlu Su & Bakır', right: 'İletken maddeler (Ampul yanar)' }, { left: 'Şekerli Su & Plastik', right: 'Yalıtkan maddeler (Ampul yanmaz)' }, { left: 'Reosta: Tel Kısalırsa', right: 'Direnç azalır, ampul parlak yanar' }, { left: 'Reosta: Tel Uzarsa', right: 'Direnç artar, ampul sönük yanar' }], hints: ['Kısa tel az direnç, uzun tel çok direnç!'], explain: '6. Ünitede iletken–yalıtkan ayrımı, direnç değişkenleri ve reostayı tamamladık.' }
      ]
    },

    // ==================== 2. DÖNEM: 7. ÜNİTE — SÜRDÜRÜLEBİLİR YAŞAM VE ETKİLEŞİM (Hafta 31–36) ====================
    {
      week: 31, term: 2, dateRange: '10–14 Mayıs', unitId: 'u7', unitName: '7. Ünite: Sürdürülebilir Yaşam ve Etkileşim',
      topic: 'Biyoçeşitlilik, Tür, Habitat ve Ekosistem', rich: true,
      outcomes: [
        { code: 'FB.6.7.1', text: 'Biyoçeşitliliğin doğal yaşam için önemini sorgulayabilme' }
      ],
      summary: 'Tür, habitat (canlının doğal yaşam adresi), ekosistem (canlı + cansız varlıklar) ve biyoçeşitlilik kavramları; "Yeşil Vadi Köyü" arı–çiçek zinciri ve 1539 Kanuni Sultan Süleyman’ın ilk Çevre Koruma Kanunu ile kavranır.',
      sections: [
        {
          title: '1. Tür, Habitat, Ekosistem ve Biyoçeşitlilik İlişkisi',
          text: 'Doğadaki canlıların birbirleriyle ve çevreleriyle kurduğu düzen 4 temel kavramla açıklanır:',
          bullets: [
            'Tür: Ortak özelliklere sahip, aralarında üreyerek verimli yavrular verebilen canlı grubudur (ör. hamsi, karaçam, bal arısı).',
            'Habitat: Bir canlının beslenip barındığı ve ürediği DOĞAL YAŞAM ADRESİDİR (ör. hamsinin habitatı Karadeniz, kutup ayısının habitatı Kuzey Kutbu).',
            'Ekosistem: Belirli bir alandaki tüm CANLI varlıklar (bitki, hayvan, mantar, bakteri) ile CANSIZ varlıkların (su, toprak, hava, güneş ışığı, sıcaklık) oluşturduğu bütündür (ör. orman, göl, çöl).',
            'Biyoçeşitlilik: Bir bölgedeki tüm canlı türlerinin çeşitliliği, sayısı ve ekosistem zenginliğidir.'
          ]
        },
        {
          title: '2. "Yeşil Vadi Köyü" Zinciri ve 1539 Çevre Koruma Kanunu',
          text: 'Ekosistemdeki tek bir canlının bile azalması tüm doğayı ve insan yaşamını zincirleme etkiler:',
          bullets: [
            'Yeşil Vadi Köyü Örneği: Köyde arılar azaldığında çiçeklerin tozlaşması düşer → meyve ve sebze üretimi azalır → bal üretimi durur → hem doğadaki kuşlar hem köy halkı olumsuz etkilenir!',
            'Tarihimizden Çevre Bilinci: 1539 yılında Kanuni Sultan Süleyman tarafından çıkarılan düzenleme, suların, sokakların ve doğal çevrenin temiz tutulmasını emreden tarihin ilk çevre koruma kanunlarından biridir.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Ormandaki Tek Bir Arı Türü Yok Olursa Soframızdaki Elma Neden Azalır?',
        text: 'Çiçekli bitkilerin meyve ve tohum oluşturabilmesi için polenlerin taşınması (tozlaşma) gerekir. Arılar doğanın baş tozlaştırıcılarıdır! Arılar azaldığında elma, kiraz, domates ve ayçiçeği gibi onlarca besinin verimi hızla düşer.'
      },
      causes: [
        { cause: 'Yeşil Vadi Köyü’nde arı nüfusunun azalması', process: 'Çiçeklerin tozlaşması ciddi ölçüde yavaşlar.', effect: 'Meyve, sebze ve bal üretimi zincirleme düşer.' },
        { cause: 'Bir bölgedeki canlı ve cansız unsurların dengede olması', process: 'Besin zinciri ve doğal döngüler kesintisiz işler.', effect: 'Ekosistem sağlıklı kalır ve biyoçeşitlilik korunur.' }
      ],
      qa: [
        { q: 'Habitat ile Ekosistem arasındaki en temel fark nedir?', a: 'Habitat tek bir türün doğal yaşam adresidir (ör. hamsinin habitatı Karadeniz); Ekosistem ise o bölgedeki TÜM canlıların cansız çevreyle (su, ışık, toprak) oluşturduğu büyük sistemdir.' },
        { q: 'Sadece hayvanlar mı biyoçeşitliliği oluşturur?', a: 'Hayır! Bitkiler, hayvanlar, mantarlar ve gözle görülmeyen mikroskobik canlıların TÜMÜ biyoçeşitliliğin parçasıdır.' }
      ],
      scientists: [
        { name: 'Kanuni Sultan Süleyman (1539 Çevre Kanunu)', era: 'Tarihten Çevre Bilinci • 1539', note: 'Şehirlerin, su kaynaklarının ve doğanın temizliğini yasal güvence altına alan ilk kapsamlı çevre düzenlemelerinden birini yürürlüğe koydu.' }
      ],
      flashcards: [
        { front: 'Habitat nedir? Bir örnek ver!', back: 'Bir canlının doğal yaşam adresidir (Örn: Hamsinin habitatı Karadeniz).', detail: 'Canlı beslenme, barınma ve üreme ihtiyaçlarını habitatında karşılar.' },
        { front: 'Ekosistem neleri kapsar?', back: 'Belirli bir alandaki tüm CANLI varlıklar ile CANSIZ varlıkların (su, toprak, hava, ışık) karşılıklı etkileşimidir.', detail: 'Orman, göl, deniz ve çöl birer ekosistemdir.' },
        { front: 'Biyoçeşitlilik ne demektir?', back: 'Bir bölgedeki bitki, hayvan, mantar ve mikroskobik canlı türlerinin çeşitliliği ve zenginliğidir.', detail: 'Biyoçeşitlilik ne kadar fazlaysa ekosistem o kadar güçlüdür.' },
        { front: 'Yeşil Vadi Köyü örneğinde arılar azalınca hangi 3 şey zincirleme azaldı?', back: '1) Çiçeklenme/tozlaşma • 2) Meyve ve sebze üretimi • 3) Bal üretimi.', detail: 'Doğada her canlı birbirine görünmez bağlarla bağlıdır.' },
        { front: '1539 yılında ilk çevre koruma ve düzenleme kanunlarından birini kim çıkardı?', back: 'Kanuni Sultan Süleyman', detail: 'Su yollarının ve çevrenin temiz tutulması zorunlu kılınmıştır.' },
        { front: 'Ekosistemin CANSIZ (abiyotik) unsurlarına 4 örnek ver!', back: 'Su, toprak, hava, güneş ışığı (ve sıcaklık).', detail: 'Canlılar yaşamlarını sürdürmek için cansız unsurlara muhtaçtır.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Bir canlının doğal olarak beslendiği, barındığı ve ürediği yaşam adresine (örneğin hamsi için Karadeniz) ne ad verilir?', options: ['Ekosistem', 'Habitat', 'Direnç', 'Büzülme'], answer: 1, hints: ['Canlının "ev adresi" gibi düşün!', '"H" harfi ile başlar.'], explain: 'Canlının doğal yaşam alanına habitat denir.' },
        { type: 'mcq', q: 'Aşağıdakilerden hangisi bir orman EKOSİSTEMİNİN cansız unsurlarından biridir?', options: ['Sincap', 'Çam ağacı', 'Şapkalı mantar', 'Toprak, su ve güneş ışığı'], answer: 3, hints: ['Ekosistem = Canlılar + Cansızlar.', 'Canlı olmayan seçeneği bul!'], explain: 'Toprak, su, hava ve güneş ışığı ekosistemin cansız unsurlarıdır.' },
        { type: 'mcq', q: 'Yeşil Vadi Köyü’nde arıların hızla azalması aşağıdakilerden hangisine DOĞRUDAN yol açar?', options: ['Meyve, sebze ve bal üretiminin azalmasına', 'Biyoçeşitliliğin artmasına', 'Toprağın demire dönüşmesine', 'Denizlerin donmasına'], answer: 0, hints: ['Arılar bitkilerin tozlaşmasını sağlar!', 'Tozlaşma azalırsa meyve ve bal ne olur?'], explain: 'Arılar azalınca tozlaşma düşer; çiçekli bitkilerin meyve, sebze ve bal üretimi zincirleme azalır.' },
        { type: 'mcq', q: '1539 yılında su kaynaklarının ve çevrenin temiz tutulmasına yönelik tarihteki ilk çevre koruma düzenlemelerinden birini çıkaran Osmanlı padişahı kimdir?', options: ['Kanuni Sultan Süleyman', 'Çaka Bey', 'Piri Reis', 'Kâtip Çelebi'], answer: 0, hints: ['1539 yılı 16. yüzyıldır.', 'Kanunlarıyla ünlü padişah!'], explain: '1539 yılında Kanuni Sultan Süleyman çevreyi ve su kaynaklarını koruyan önemli düzenlemeler çıkarmıştır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Biyoçeşitlilik yalnızca büyük hayvanları değil; bitkileri, mantarları ve mikroskobik canlıları da kapsar.', answer: true, hints: ['"Biyo" canlı demektir; canlıların tüm gruplarını düşün!'], explain: 'Doğru! Bir bölgedeki tüm canlı türlerinin çeşitliliği biyoçeşitliliği oluşturur.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Bir ekosistemde yalnızca bir canlı türünün yok olması diğer canlıları ve insanları hiçbir şekilde etkilemez.', answer: false, hints: ['Yeşil Vadi Köyü’ndeki arı örneğini hatırla!', 'Ekosistem bir zincir gibidir.'], explain: 'Yanlış! Ekosistemdeki canlılar birbirine bağlıdır; bir türün azalması zincirleme olarak diğerlerini ve insanı etkiler.' },
        { type: 'fill', q: 'Bir bölgedeki canlı varlıklar ile su, toprak, hava gibi cansız varlıkların etkileşerek oluşturduğu bütüne ______ denir.', accepted: ['ekosistem'], placeholder: 'Kavramı yaz...', hints: ['"E" harfi ile başlar.', 'Orman ve göl birer ... örneğidir.'], explain: 'Canlı ve cansız varlıkların oluşturduğu etkileşimli bütüne ekosistem denir.' },
        { type: 'fill', q: 'Bir bölgedeki tüm canlı türlerinin sayıca ve çeşitçe zenginliğine ______ denir.', accepted: ['biyoçeşitlilik', 'biyocesitlilik', 'biyolojik çeşitlilik', 'biyolojik cesitlilik'], placeholder: 'Kavramı yaz...', hints: ['"Biyo" + "çeşitlilik" birleşiminden oluşur!'], explain: 'Canlı türlerinin zenginliğine biyoçeşitlilik denir.' },
        { type: 'match', q: 'Ekoloji kavramlarını örnekleriyle eşleştir:', pairs: [{ left: 'Tür', right: 'Hamsi balığı veya bal arısı' }, { left: 'Habitat', right: 'Hamsinin yaşadığı Karadeniz' }, { left: 'Ekosistem', right: 'Ormandaki canlılar + su, toprak, ışık' }, { left: 'Biyoçeşitlilik', right: 'Bir bölgedeki tüm canlı türü zenginliği' }], hints: ['Tür → Habitat → Ekosistem → Biyoçeşitlilik sırasını hatırla!'], explain: 'Bu 4 kavram doğadaki yaşam organizasyonunu küçükten büyüğe açıklar.' },
        { type: 'match', q: 'Yeşil Vadi Köyü zincirini neden–sonuçla eşleştir:', pairs: [{ left: 'Arıların azalması', right: 'Tozlaşmanın ve meyve veriminin düşmesi' }, { left: 'Ağaçların korunması', right: 'Kuşlar ve orman canlılarının barınması' }, { left: 'Temiz su kaynakları', right: 'Balık ve su canlılarının sağlıklı yaşamı' }, { left: '1539 Çevre Kanunu', right: 'Kanuni Sultan Süleyman’ın çevre koruma düzenlemesi' }], hints: ['Her unsur ekosistemin sağlıklı işlemesine katkı sağlar.'], explain: 'Ekosistem dengesini korumak insan yaşamı için de zorunludur.' }
      ]
    },
    {
      week: 32, term: 2, dateRange: '17–21 Mayıs', unitId: 'u7', unitName: '7. Ünite: Sürdürülebilir Yaşam ve Etkileşim',
      topic: 'Türkiye’nin Endemik Canlıları ve Biyoçeşitliliğin Önemi', rich: true,
      outcomes: [
        { code: 'FB.6.7.1', text: 'Biyoçeşitliliğin doğal yaşam için önemini sorgulayabilme' }
      ],
      summary: 'Yalnızca belirli bir coğrafyada doğal olarak yaşayan endemik canlılar, Türkiye’nin zengin endemik hayvan ve bitki hazinesi ile biyoçeşitliliğin ekonomi ve doğal afet (sel, heyelan) önlemedeki rolü incelenir.',
      sections: [
        {
          title: '1. Endemik Tür Nedir? Türkiye’nin Endemik Hazinesi',
          text: 'Dünyada yalnızca belirli bir bölgeye özgü olarak doğal yetişen veya yaşayan canlılara ENDEMİK TÜR denir. Ülkemiz 3 kıtanın kesişiminde yer aldığı için Avrupa kıtasının tamamına yakın endemik bitki zenginliğine sahiptir!',
          bullets: [
            'Endemik Hayvanlarımız: Denizli horozu, Van kedisi, Ankara keçisi, Kangal köpeği (Sivas), inci kefali (Van Gölü), Türk tazısı, çizgili sırtlan ve turna.',
            'Endemik Bitkilerimiz: Kardelen, ters lale, sığla/günlük ağacı (Muğla), Datça hurması, Kazdağı göknarı, beyaz çiçekli çakal nergisi (Fethiye), yanar döner / sevgi çiçeği (Ankara Gölbaşı), Eber sarısı (Akşehir–Eber Gölü).'
          ]
        },
        {
          title: '2. Biyoçeşitliliğin Ekonomi ve Doğal Afetlere Katkısı',
          text: 'Biyoçeşitlilik yalnızca görsel bir güzellik değil, doğrudan hayatta kalma ve kalkınma güvencemizdir:',
          bullets: [
            'Ekonomi & Sağlık: Tarım, hayvancılık, balıkçılık, eczacılık/ilaç ham maddeleri (kardelen, sığla yağı), dokuma (Ankara tiftiği) ve doğa turizmi biyoçeşitliliğe dayanır.',
            'Doğal Afetleri Önleme: Ormanlar ve bitki kökleri toprağı sıkıca tutarak SEL, HEYELAN ve EROZYONU önler; havayı temizleyip iklimi dengeler.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Van Gölü’nün İnci Kefali Neden Akıntıya Karşı "Uçarak" Yüzer?',
        text: 'İnci kefali dünyada yalnızca Van Gölü’nün tuzlu ve sodalı sularına uyum sağlamış endemik bir balıktır. Ancak yumurtalarını bırakabilmek için ilkbaharda tatlı akarsulara göç etmek zorundadır! Üreme dönemindeki avlanma yasağına uymak bu eşsiz türün devamı için çok önemlidir.'
      },
      causes: [
        { cause: 'Türkiye’nin farklı iklim, yükselti ve yeryüzü şekillerine sahip olması', process: 'Kısa mesafelerde farklı yaşam alanları (habitatlar) oluşur.', effect: 'Ülkemiz binlerce endemik bitki ve hayvan türüne ev sahipliği yapar.' },
        { cause: 'Eğimli yamaçlarda bitki örtüsü ve ormanların korunması', process: 'Ağaç kökleri toprağı tutar ve yağmur suyunu emerek yavaşlatır.', effect: 'Sel, heyelan ve erozyon felaketleri önlenir.' }
      ],
      qa: [
        { q: 'Ülkemize özgü bir endemik bitkiyi izinsiz koparıp yurt dışına götürmek neden yasaktır?', a: 'Buna "biyokaçakçılık" denir; endemik türler ülkemizin benzersiz doğal mirası ve genetik hazinesidir, koparılmaları türün yok olmasına yol açar.' },
        { q: 'Yanar döner (sevgi çiçeği) ve Eber sarısı nerede yetişir?', a: 'Yanar döner (sevgi çiçeği) Ankara Gölbaşı çevresinde, Eber sarısı ise Afyon–Konya arasındaki Eber ve Akşehir Gölleri çevresinde yetişen nadide endemik bitkilerimizdir.' }
      ],
      scientists: [
        { name: 'Prof. Dr. Hikmet Birand (1904–1972)', era: 'Çağını Aşanlar • Anadolu Bitki Bilimcisi', note: 'Anadolu bozkırlarını ve Türkiye’nin endemik bitki örtüsünü yıllarca gezerek inceledi; "Alıç Ağacı ile Sohbetler" eseriyle doğa sevgisini nesillere aktardı.' }
      ],
      flashcards: [
        { front: 'Endemik tür ne demektir?', back: 'Dünyada yalnızca belirli bir bölgeye/ülkeye özgü olarak doğal yetişen veya yaşayan canlı türüdür.', detail: 'Türkiye endemik türler bakımından dünyanın en zengin ülkelerindendir.' },
        { front: 'Türkiye’nin 5 ünlü endemik hayvanını say!', back: 'Van kedisi, Denizli horozu, Ankara keçisi, Kangal köpeği, İnci kefali.', detail: 'Ayrıca Türk tazısı, çizgili sırtlan ve turna da değerlerimizdendir.' },
        { front: 'Türkiye’nin 5 ünlü endemik bitkisini say!', back: 'Ters lale, sığla/günlük ağacı, Datça hurması, Kazdağı göknarı, kardelen (ve yanar döner / Eber sarısı).', detail: 'Tıbbi ve ekonomik değerleri çok yüksektir.' },
        { front: 'Yanar döner (sevgi çiçeği) ve Eber sarısı hangi bölgelerimize özgüdür?', back: 'Yanar döner → Ankara/Gölbaşı • Eber sarısı → Akşehir/Eber Gölü çevresi.', detail: 'Her ikisi de koruma altındaki nadir endemiklerimizdir.' },
        { front: 'Biyoçeşitlilik hangi doğal afetleri önlemeye yardımcı olur?', back: 'Sel, heyelan ve erozyon!', detail: 'Ağaç ve bitki kökleri toprağı tutar, suyu dengeler.' },
        { front: 'Biyoçeşitlilik ülke ekonomisine hangi alanlarda katkı sağlar?', back: 'Tarım, hayvancılık, eczacılık/ilaç, tekstil (tiftik), parfümeri (sığla) ve ekoturizm.', detail: 'Doğayı korumak ekonomiyi de korumaktır.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Dünyada yalnızca belirli bir coğrafi bölgede doğal olarak yaşayabilen veya yetişebilen canlı türlerine ne ad verilir?', options: ['Fosil tür', 'Endemik tür', 'İletken tür', 'Yapay tür'], answer: 1, hints: ['Van kedisi ve Kazdağı göknarı bu gruptadır.', '"E" harfi ile başlar.'], explain: 'Yalnızca belirli bir bölgeye özgü canlılara endemik tür denir.' },
        { type: 'mcq', q: 'Aşağıdakilerden hangisi Türkiye’nin ENDEMİK BİTKİLERİNDEN biridir?', options: ['İnci kefali', 'Kangal köpeği', 'Kazdağı göknarı ve Sığla ağacı', 'Kutup ayısı'], answer: 2, hints: ['Bitki olan seçeneği bul!', 'İnci kefali ve Kangal hayvandır.'], explain: 'Kazdağı göknarı, sığla ağacı, ters lale ve Datça hurması Türkiye’nin endemik bitkileridir.' },
        { type: 'mcq', q: 'Van Gölü’nün sodalı sularında yaşayıp üremek için akarsulara göç eden endemik balığımız hangisidir?', options: ['İnci kefali', 'Köpek balığı', 'Piranha', 'Yunus'], answer: 0, hints: ['Van ilimizle özdeşleşen endemik balık!', '"İ" harfi ile başlar.'], explain: 'İnci kefali yalnızca Van Gölü havzasında yaşayan endemik bir balık türüdür.' },
        { type: 'mcq', q: 'Ormanların ve bitki biyoçeşitliliğinin korunması aşağıdakilerden hangisinin ÖNLENMESİNE doğrudan katkı sağlar?', options: ['Deprem dalgalarının hızlanması', 'Sel, heyelan ve erozyon', 'Gezegenlerin dönmesi', 'Elektrik direncinin artması'], answer: 1, hints: ['Ağaç kökleri toprağı ve yağmur suyunu ne yapar?', 'Toprak kayması ve su baskını!'], explain: 'Bitki kökleri toprağı sıkıca tutarak sel, heyelan ve erozyonu önler.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Yanar döner (sevgi çiçeği) Ankara Gölbaşı’na, Eber sarısı ise Eber–Akşehir Gölü çevresine özgü endemik bitkilerimizdendir.', answer: true, hints: ['Hafta 32 Türkiye Endemik Türler Keşif Haritasını hatırla!'], explain: 'Doğru! Yanar döner Ankara Gölbaşı’nın, Eber sarısı ise Eber–Akşehir Gölü çevresinin endemik hazinesidir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Endemik bitkilerin yalnızca süs değeri vardır; eczacılık, ekonomi veya ekosistem için bir faydaları yoktur.', answer: false, hints: ['Sığla yağı, kardelen ve Ankara keçisi tiftiğini düşün!', 'İlaç ham maddeleri nereden elde edilir?'], explain: 'Yanlış! Endemik türler ilaç, gıda, tekstil, turizm ve ekosistem dengesi için paha biçilmez değerdedir.' },
        { type: 'fill', q: 'Sivas yöresine özgü güçlü ve sadık endemik sürü koruma köpeğimiz ______ köpeğidir.', accepted: ['kangal', 'Kangal'], placeholder: 'Türün adını yaz...', hints: ['"K" harfi ile başlar.', 'Sivas’ın ünlü ilçesinin adını taşır.'], explain: 'Sivas yöresine özgü endemik ırk Kangal köpeğidir.' },
        { type: 'fill', q: 'Muğla çevresinde yetişen, yağı ilaç ve parfümeride kullanılan ünlü endemik ağacımız ______ (günlük) ağacıdır.', accepted: ['sığla', 'sigla'], placeholder: 'Ağacın adını yaz...', hints: ['"S" harfi ile başlar.', 'Köyceğiz ve Fethiye çevresinde yetişir.'], explain: 'Muğla yöresinin endemik ağacı sığla (günlük) ağacıdır.' },
        { type: 'match', q: 'Türkiye’nin endemik canlılarını yaşam alanlarıyla eşleştir:', pairs: [{ left: 'Denizli Horozu', right: 'Denizli' }, { left: 'Van Kedisi & İnci Kefali', right: 'Van' }, { left: 'Yanar Döner (Sevgi Çiçeği)', right: 'Ankara / Gölbaşı' }, { left: 'Sığla Ağacı & Çakal Nergisi', right: 'Muğla / Fethiye' }], hints: ['Şehir isimleri ve harita deneyindeki konumları hatırla!'], explain: 'Anadolu’nun her köşesi farklı endemik canlılara ev sahipliği yapar.' },
        { type: 'match', q: 'Endemik canlıları hayvan / bitki grubuyla eşleştir:', pairs: [{ left: 'Ankara Keçisi & Türk Tazısı', right: 'Endemik Hayvan' }, { left: 'Ters Lale & Kardelen', right: 'Endemik Bitki' }, { left: 'Datça Hurması & Kazdağı Göknarı', right: 'Endemik Ağaç' }, { left: 'Eber Sarısı', right: 'Akşehir–Eber Gölü Endemik Bitkisi' }], hints: ['Keçi/tazı hayvan; lale, kardelen, hurma, göknar bitkidir.'], explain: 'Türkiye hem endemik hayvan hem endemik bitki açısından olağanüstü zengindir.' }
      ]
    },
    {
      week: 33, term: 2, dateRange: '24–28 Mayıs', unitId: 'u7', unitName: '7. Ünite: Sürdürülebilir Yaşam ve Etkileşim',
      topic: 'Biyoçeşitliliği Tehdit Eden Faktörler ve Nesli Tükenen / Tehlikedeki Türler', rich: true,
      outcomes: [
        { code: 'FB.6.7.2', text: 'Biyoçeşitliliği tehdit eden faktörleri araştırma verilerine dayalı tahmin edebilme' }
      ],
      summary: 'Ülkemizde ve dünyada nesli tükenmiş canlılar ile nesli tükenme tehlikesi altındaki canlılar; aşırı avlanma, anız yakma, habitat tahribatı ve kirlilik gibi tehditler ile 22 Mayıs Dünya Biyolojik Çeşitlilik Günü incelenir.',
      sections: [
        {
          title: '1. Nesli Tükenen ve Nesli Tehlike Altındaki Türler (4 Grup)',
          text: 'MEB 2025 2. Kitap sınıflandırmasına göre canlıların koruma durumları 4 ana başlıkta incelenir:',
          bullets: [
            'Ülkemizde Nesli Tükenenler: Asya fili, çita, kunduz, Asya kaplanı, Kafkas bizonu, yılanboyun kuşu.',
            'Dünyada Nesli Tükenenler: Dinozor, dodo kuşu, moa kuşu, mamut.',
            'Ülkemizde Tehlikede Olanlar: Akdeniz foku, kelaynak (Birecik), deniz kaplumbağası (Caretta caretta), flamingo, alageyik, sülün, mersin balığı, Eber sarısı, yanar döner.',
            'Dünyada Tehlikede Olanlar: Gergedan, orangutan, Afrika fili, kutup ayısı.'
          ]
        },
        {
          title: '2. Biyoçeşitliliği Tehdit Eden Faktörler & 22 Mayıs',
          text: 'Canlı türlerinin yok olmasının başlıca nedenleri ne yazık ki insan kaynaklıdır:',
          bullets: [
            'Başlıca Tehditler: Aşırı ve kaçak avlanma, orman yangınları, anız yakma, sulak alanların kurutulması, plansız kentleşme, çevre kirliliği ve küresel iklim değişikliği.',
            'Koruma Çözümleri: Millî parklar ve yaban hayatı koruma alanları kurmak, av yasaklarına uymak, ağaçlandırma yapmak ve çevre bilinci oluşturmak.',
            '22 Mayıs — Dünya Biyolojik Çeşitlilik Günü: Tüm dünyada türlerin korunması için farkındalık günüdür.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Tarlada "Anız Yakmak" Neden Hem Toprağa Hem Biyoçeşitliliğe Büyük Zarar Verir?',
        text: 'Hasat sonrası tarlada kalan sapları (anız) yakmak; topraktaki yararlı solucanları, böcekleri, kuş yuvalarını ve organik mineralleri yok eder! Ayrıca kontrolden çıkan anız ateşleri büyük orman yangınlarına sebep olur.'
      },
      causes: [
        { cause: 'Aşırı avlanma, anız yakma ve sulak alanların kurutulması', process: 'Canlıların habitatları daralır ve üreme hızları düşer.', effect: 'Türler nesli tükenme tehlikesine girer veya tamamen yok olur.' },
        { cause: 'Millî parkların kurulması ve üreme dönemi av yasaklarına uyulması', process: 'Tehlikedeki türler güvenli yaşam ve üreme alanına kavuşur.', effect: 'Kelaynak ve Caretta caretta gibi türlerin nüfusu yeniden artar.' }
      ],
      qa: [
        { q: 'Ülkemizde nesli tükenen "Asya fili" ile dünyada nesli tükenen "Dodo kuşu" arasındaki fark nedir?', a: 'Asya fili bugün Hindistan gibi ülkelerde hâlâ yaşamaktadır ama Türkiye topraklarında nesli tükenmiştir; Dodo kuşu, Mamut ve Dinozor ise Dünya’nın hiçbir yerinde kalmamıştır!' },
        { q: 'Kutup ayılarının nesli neden tehlike altındadır?', a: 'Küresel iklim değişikliği nedeniyle kutuplardaki deniz buzulları erimekte ve kutup ayılarının avlanma/yaşam alanı hızla küçülmektedir.' }
      ],
      scientists: [
        { name: 'Hayrettin Karaca (1922–2020)', era: 'Çağını Aşanlar • Toprak Dede (TEMA)', note: 'Erozyonla mücadele, ağaçlandırma ve Türkiye’nin biyoçeşitliliğini koruma uğruna ömrünü adayarak milyonlarca insanı bilinçlendirdi.' }
      ],
      flashcards: [
        { front: 'Ülkemizde nesli tükenen 4 hayvanı say!', back: 'Asya fili, çita, Asya kaplanı, Kafkas bizonu (ayrıca kunduz ve yılanboyun kuşu).', detail: 'Bir zamanlar Anadolu topraklarında yaşıyorlardı.' },
        { front: 'Dünyada nesli tamamen tükenen 4 canlıyı say!', back: 'Dinozor, dodo kuşu, moa kuşu ve mamut.', detail: 'Artık Dünya’nın hiçbir yerinde yaşamıyorlar.' },
        { front: 'Ülkemizde nesli tehlike altında olan 5 canlıyı say!', back: 'Akdeniz foku, kelaynak, deniz kaplumbağası (Caretta), alageyik, flamingo (ve mersin balığı, sülün).', detail: 'Özel koruma alanlarıyla sayıları artırılmaya çalışılıyor.' },
        { front: 'Dünyada nesli tehlike altında olan 4 hayvanı say!', back: 'Kutup ayısı, orangutan, gergedan ve Afrika fili.', detail: 'İklim değişikliği, orman kaybı ve kaçak avlanma en büyük tehditlerdir.' },
        { front: 'Biyoçeşitliliği tehdit eden 4 insan faaliyetini say!', back: 'Aşırı/kaçak avlanma, anız yakma, habitat tahribatı/orman yangınları ve çevre kirliliği.', detail: 'Ağaçlandırma ve millî parklar ise olumlu koruma adımlarıdır.' },
        { front: 'Dünya Biyolojik Çeşitlilik Günü her yıl hangi tarihte kutlanır?', back: '22 Mayıs', detail: 'Biyoçeşitliliği koruma konusunda küresel farkındalık günüdür.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Aşağıdaki canlılardan hangisinin nesli DÜNYADA tamamen tükenmiştir?', options: ['Akdeniz foku', 'Kelaynak', 'Dodo kuşu ve Mamut', 'Kutup ayısı'], answer: 2, hints: ['Dünyanın hiçbir yerinde kalmayan canlıları seç!', 'Akdeniz foku, kelaynak ve kutup ayısı tehlikede ama hâlâ yaşıyor.'], explain: 'Dinozor, dodo kuşu, moa kuşu ve mamutun nesli dünyada tamamen tükenmiştir.' },
        { type: 'mcq', q: 'Aşağıdaki canlılardan hangisi ÜLKEMİZDE nesli tükenme tehlikesi altında olup koruma altına alınan türlerdendir?', options: ['Dinozor', 'Akdeniz foku ve Kelaynak', 'Moa kuşu', 'Mamut'], answer: 1, hints: ['Şanlıurfa Birecik’te korunan kuş ve kıyılarımızdaki nadir fok!', 'Hâlâ yaşayan ama koruma gereken türler.'], explain: 'Akdeniz foku, kelaynak, Caretta caretta, alageyik ve mersin balığı ülkemizde tehlike altındaki türlerdir.' },
        { type: 'mcq', q: 'Aşağıdaki insan faaliyetlerinden hangisi biyoçeşitliliği OLUMSUZ etkileyen bir tehdit DEĞİLDİR?', options: ['Tarlada anız yakmak', 'Üreme döneminde aşırı avlanmak', 'Millî parklar ve yaban hayatı koruma alanları oluşturmak', 'Sulak alanları kurutmak'], answer: 2, hints: ['Doğayı koruyan OLUMLU faaliyeti seç!'], explain: 'Millî parklar ve koruma alanları kurmak biyoçeşitliliği koruyan olumlu bir uygulamadır.' },
        { type: 'mcq', q: 'Asya fili, çita, Kafkas bizonu ve yılanboyun kuşu hangi koruma grubunda yer alır?', options: ['Ülkemizde nesli tükenenler', 'Dünyada nesli tamamen tükenenler', 'Evcil hayvanlar', 'Endemik bitkiler'], answer: 0, hints: ['Asya fili ve çita başka kıtalarda hâlâ yaşıyor ama Türkiye’de artık yok!', 'Hafta 33 tablosunun 1. sekmesini hatırla.'], explain: 'Asya fili, çita, Asya kaplanı, kunduz, Kafkas bizonu ve yılanboyun kuşu ülkemizde nesli tükenen canlılardır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? 22 Mayıs, tüm dünyada "Dünya Biyolojik Çeşitlilik Günü" olarak kutlanır.', answer: true, hints: ['Mayıs ayının 22. gününü hatırla!'], explain: 'Doğru! 22 Mayıs Dünya Biyolojik Çeşitlilik Günü’dür.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Tarlada hasat sonrası anız yakmak toprağın verimini artırır ve canlılara hiçbir zarar vermez.', answer: false, hints: ['Ateş topraktaki solucanlara, böceklere ve yakındaki ormanlara ne yapar?'], explain: 'Yanlış! Anız yakmak toprağı öldürür, canlı yaşamını yok eder ve orman yangınlarına neden olur.' },
        { type: 'fill', q: 'Dünyada nesli tamamen tükenmiş büyük tarih öncesi canlılara dinozor, dodo kuşu, moa kuşu ve ______ örnek verilebilir.', accepted: ['mamut'], placeholder: 'Canlıyı yaz...', hints: ['"M" harfi ile başlar.', 'Buzul çağının tüylü dev fili!'], explain: 'Mamut, dinozor, dodo ve moa kuşu dünyada nesli tamamen tükenen canlılardır.' },
        { type: 'fill', q: 'Ülkemizde Şanlıurfa Birecik’te koruma altında tutulan, nesli tehlikedeki ünlü kuş türü ______ kuşudur.', accepted: ['kelaynak'], placeholder: 'Kuşun adını yaz...', hints: ['"K" harfi ile başlar.', 'Birecik denince akla gelen nadir kuş!'], explain: 'Kelaynak ülkemizde nesli tehlikede olan ve özenle korunan bir kuştur.' },
        { type: 'match', q: 'Canlıları doğru koruma kategorisiyle eşleştir:', pairs: [{ left: 'Asya Kaplanı & Kafkas Bizonu', right: 'Ülkemizde Nesli Tükenenler' }, { left: 'Dodo Kuşu & Moa Kuşu', right: 'Dünyada Nesli Tükenenler' }, { left: 'Akdeniz Foku & Caretta caretta', right: 'Ülkemizde Tehlikede Olanlar' }, { left: 'Orangutan & Kutup Ayısı', right: 'Dünyada Tehlikede Olanlar' }], hints: ['4 sekmeli koruma panosunu hatırla!'], explain: 'Türlerin koruma durumunu bilmek doğru koruma stratejileri geliştirmemizi sağlar.' },
        { type: 'match', q: 'İnsan faaliyetlerini biyoçeşitliliğe etkisiyle eşleştir:', pairs: [{ left: 'Kaçak ve aşırı avlanma', right: 'Olumsuz (Tür nüfusunu hızla azaltır)' }, { left: 'Anız yakma', right: 'Olumsuz (Toprak canlılarını yok eder)' }, { left: 'Ağaçlandırma çalışması', right: 'Olumlu (Yeni habitat oluşturur)' }, { left: '22 Mayıs', right: 'Dünya Biyolojik Çeşitlilik Günü' }], hints: ['Zarar verenler olumsuz, koruyanlar olumludur.'], explain: 'Bilinçli insan faaliyetleri biyoçeşitliliği korur.' }
      ]
    },
    {
      week: 34, term: 2, dateRange: '31 Mayıs–4 Haziran', unitId: 'u7', unitName: '7. Ünite: Sürdürülebilir Yaşam ve Etkileşim',
      topic: 'Isınma Amaçlı Yakıtlar ve Karbon Monoksit (CO) Güvenliği', rich: true,
      outcomes: [
        { code: 'FB.6.7.3', text: 'Isınma amaçlı yakıt kullanımının insan ve çevre üzerine etkilerini tartışabilme' }
      ],
      summary: 'Katı, sıvı ve gaz yakıtların sınıflandırılması; fosil yakıtların çevreye etkileri ile renksiz ve kokusuz karbon monoksit (CO) zehirlenmesine karşı 10 temel güvenlik önlemi ve 187/112 acil numaraları incelenir.',
      sections: [
        {
          title: '1. Yakıtların Sınıflandırılması (Katı • Sıvı • Gaz)',
          text: 'Yakıldığında ısı enerjisi açığa çıkaran maddelere YAKIT denir:',
          bullets: [
            'Katı Yakıtlar: Kömür (taş kömürü, linyit, kok), odun. Yanınca en çok kül, is ve zehirli gaz çıkarırlar.',
            'Sıvı Yakıtlar: Benzin, mazot (motorin), gaz yağı, fuel-oil. Ham petrolün rafinerilerde damıtılmasıyla elde edilir.',
            'Gaz Yakıtlar: Doğal gaz ve LPG. Katı ve sıvı fosil yakıtlara göre daha az atık bırakır ve daha verimli ısınma sağlar.'
          ]
        },
        {
          title: '2. Karbon Monoksit (CO) Zehirlenmesi ve 10 Güvenlik Önlemi',
          text: 'Kömür, odun, doğal gaz veya LPG tam yanmadığında RENKSİZ, KOKUSUZ ve TATSIZ son derece zehirli KARBON MONOKSİT (CO) gazı oluşur!',
          bullets: [
            'Soba Güvenliği: Soba ÜSTTEN yakılmalı ve ağzına kadar doldurulmamalı; yatmadan önce yeni kömür atılmamalı; fazla dirsekli boru kullanılmamalı.',
            'Baca ve Lodos: Bacalar yılda en az 1 kez temizlenmeli ve baca şapkası takılmalı; ters rüzgârlı LODOSLU gecelerde soba kesinlikle söndürülmeli!',
            'Şofben & Havalandırma: Şofben asla banyoda veya penceresiz dar odada olmamalı; doğal gaz menfezleri kapatılmamalı; TSE belgeli cihaz ve CO dedektörü kullanılmalı.',
            'Acil Durum: Gaz kokusu veya baş dönmesi/mide bulantısı hissedildiğinde camlar açılıp temiz havaya çıkılmalı, hemen 187 Doğal Gaz Acil veya 112 Acil Çağrı aranmalıdır!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Doğal Gaz Aslında Kokusuzsa Sızıntı Olduğunda Neden Çürük Sarımsak Gibi Kokar?',
        text: 'Doğal gazın kendisi renksiz ve kokusuzdur; ancak insanlar bir sızıntı olduğunda hemen fark edebilsin diye dağıtım istasyonlarında içine zararsız ama çok keskin kokulu bir uyarı maddesi (merkaptan) eklenir! Buna karşın soba dumanındaki karbon monoksit (CO) tamamen kokusuzdur.'
      },
      causes: [
        { cause: 'Lodoslu rüzgârda tıkanmış bacadan soba dumanının odaya geri tepmesi', process: 'Odaya renksiz ve kokusuz karbon monoksit (CO) gazı dolar.', effect: 'Fark edilmeden ağır zehirlenme riski doğar; lodoslu gecede soba söndürülmelidir!' },
        { cause: 'Sobanın alttan değil ÜSTTEN yakılması ve bacanın temizlenmesi', process: 'Yakıt oksijenle daha tam yanar, duman bacadan rahatça çekilir.', effect: 'Hem daha az karbon monoksit oluşur hem yakıttan tasarruf sağlanır.' }
      ],
      qa: [
        { q: 'Evdeki doğal gaz havalandırma menfezini kışın soğuk geliyor diye poşetle kapatmak doğru mudur?', a: 'KESİNLİKLE HAYIR! Menfez odaya temiz oksijen girmesini ve olası gaz birikiminin tahliyesini sağlar; kapatılması hayati tehlike oluşturur.' },
        { q: 'Yenilenebilir enerji kaynakları (güneş, rüzgâr, jeotermal) neden fosil yakıtlara tercih edilmelidir?', a: 'Tükenmezler, havayı kirleten zararlı gazlar ve karbon monoksit yaymazlar; çevre ve insan sağlığı dostudurlar.' }
      ],
      scientists: [
        { name: 'Prof. Dr. Nejat Veziroğlu (1924–2024)', era: 'Çağını Aşanlar • Temiz Hidrojen Enerjisi', note: 'Fosil yakıt kirliliğine karşı temiz hidrojen enerjisi alanında dünya çapında öncü çalışmalar yürüterek "Hidrojenin Babası" olarak anıldı.' }
      ],
      flashcards: [
        { front: 'Katı, sıvı ve gaz yakıtlara ikişer örnek ver!', back: 'Katı: Kömür, odun • Sıvı: Benzin, mazot (fuel-oil, gaz yağı) • Gaz: Doğal gaz, LPG.', detail: 'Gaz yakıtlar katı yakıtlara göre daha temiz yanar.' },
        { front: 'Soba ve şofben zehirlenmesine yol açan renksiz ve kokusuz gaz hangisidir?', back: 'Karbon monoksit (CO) gazı!', detail: 'Kokusuz olduğu için fark edilmez; bu yüzden önlem almak şarttır.' },
        { front: 'Soba nasıl yakılmalıdır: Alttan mı yoksa ÜSTTEN mi?', back: 'ÜSTTEN yakılmalı ve tıka basa doldurulmamalıdır!', detail: 'Üstten yakma daha tam yanma ve daha az zehirli gaz sağlar.' },
        { front: 'Lodoslu (ters rüzgârlı) gecelerde soba için ne yapılmalıdır?', back: 'Baca gazı geri tepebileceği için soba mutlaka SÖNDÜRÜLMELİDİR!', detail: 'Ayrıca bacalara şapka takılmalı ve yılda 1 kez temizletilmelidir.' },
        { front: 'Şofben neden penceresiz küçük banyolara takılmamalıdır?', back: 'Oksijeni hızla tüketip zehirli CO gazı birikmesine yol açabilir!', detail: 'Havalandırmalı alanlara ve TSE belgeli olarak monte edilmelidir.' },
        { front: 'Doğal gaz kaçağı veya CO zehirlenmesi şüphesinde hangi acil numaralar aranır?', back: '187 Doğal Gaz Acil ve 112 Acil Çağrı Merkezi!', detail: 'Önce camlar açılıp temiz havaya çıkılmalı, elektrik düğmesine dokunulmamalıdır.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Aşağıdaki yakıt – fiziksel hâl eşleştirmelerinden hangisi YANLIŞTIR?', options: ['Kömür — Katı yakıt', 'Fuel-oil ve mazot — Sıvı yakıt', 'Doğal gaz ve LPG — Gaz yakıt', 'Odun — Sıvı yakıt'], answer: 3, hints: ['Odun katı mı sıvı mıdır?', 'Yanlış eşleştirmeyi seç!'], explain: 'Odun ve kömür katı yakıttır; sıvı yakıt değildir.' },
        { type: 'mcq', q: 'Soba ve bacalardan sızarak fark edilmeden zehirlenmeye yol açan, renksiz ve kokusuz zehirli gaz aşağıdakilerden hangisidir?', options: ['Oksijen', 'Karbon monoksit (CO)', 'Su buharı', 'Azot'], answer: 1, hints: ['Sembolü CO olan zehirli gaz!', 'Tam yanmama sonucu oluşur.'], explain: 'Karbon monoksit (CO) renksiz, kokusuz ve son derece zehirli bir gazdır.' },
        { type: 'mcq', q: 'Karbon monoksit zehirlenmesinden korunmak için aşağıdakilerden hangisi DOĞRU bir güvenlik önlemidir?', options: ['Sobayı alttan yakıp ağzına kadar doldurmak', 'Kışın soğuk girmesin diye menfezi bantla kapatmak', 'Bacaları düzenli temizletmek, baca şapkası takmak ve lodoslu gecede sobayı söndürmek', 'Şofbeni penceresiz küçük banyoya takmak'], answer: 2, hints: ['Güvenli Ev Risk Denetçisi deneyindeki doğru önlemi seç!'], explain: 'Baca temizliği, baca şapkası, üstten yakma ve lodoslu gecede sobayı söndürmek hayati güvenlik önlemleridir.' },
        { type: 'mcq', q: 'Evde yoğun doğal gaz kokusu hisseden bir kişinin ilk yapması gerekenlerden biri aşağıdakilerden hangisidir?', options: ['Kibrit yakıp kaçağı aramak', 'Elektrik lambasını açıp kapatmak', 'Camları açıp gaz vanasını kapatmak, dışarı çıkıp 187’yi aramak', 'Hiçbir şey yapmadan uyumak'], answer: 2, hints: ['Kıvılcım (kibrit veya elektrik anahtarı) patlamaya yol açabilir!', 'Doğal Gaz Acil numarası 187’dir.'], explain: 'Kıvılcım çıkaracak hiçbir şeye dokunmadan ortam havalandırılmalı, vana kapatılmalı ve dışarıdan 187 aranmalıdır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Soba zehirlenmelerini önlemek için soba üstten yakılmalı ve yatmadan önce sobaya yeni kömür eklenmemelidir.', answer: true, hints: ['10 güvenlik önleminden ikisini hatırla!'], explain: 'Doğru! Üstten yakma ve gece yeni kömür atmamak karbon monoksit riskini büyük ölçüde azaltır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Katı yakıt olan kömür, gaz yakıt olan doğal gaza göre havayı çok daha az kirletir.', answer: false, hints: ['Kömür yakıldığında kül, kurum ve yoğun duman çıkar!', 'Hangi yakıt daha temiz yanar?'], explain: 'Yanlış! Kömür (katı yakıt) doğal gaza göre çok daha fazla kül, duman ve zararlı gaz çıkarır.' },
        { type: 'fill', q: 'Ters esen rüzgârla baca dumanının eve geri tepmesine neden olan ______ havalarda soba yakılmamalı ve gece söndürülmelidir.', accepted: ['lodos', 'lodoslu'], placeholder: 'Rüzgâr adını yaz...', hints: ['"L" harfi ile başlar.', 'Güneybatıdan esen sıcak ve sert rüzgâr!'], explain: 'Lodoslu havalarda baca gazı geri tepebileceğinden soba yakılmamalıdır.' },
        { type: 'fill', q: 'Doğal gaz kaçağı veya acil tehlike durumunda aranması gereken Doğal Gaz Acil hattının numarası ______’dir.', accepted: ['187'], placeholder: '3 haneli numara...', hints: ['180’li bir numara! (1-8-7)', 'Sağlık/genel acil 112, Doğal Gaz Acil ...'], explain: 'Doğal Gaz Acil hattının numarası 187’dir.' },
        { type: 'match', q: 'Yakıtları fiziksel hâlleriyle eşleştir:', pairs: [{ left: 'Taş kömürü, linyit, odun', right: 'Katı Yakıt' }, { left: 'Benzin, mazot, fuel-oil', right: 'Sıvı Yakıt' }, { left: 'Doğal gaz, LPG', right: 'Gaz Yakıt' }, { left: 'Güneş ve Rüzgâr Enerjisi', right: 'Temiz Yenilenebilir Enerji' }], hints: ['Katı, sıvı, gaz ve yenilenebilir grupları ayır!'], explain: 'Yakıtlar fiziksel hâllerine göre katı, sıvı ve gaz olarak sınıflandırılır.' },
        { type: 'match', q: 'Ev içi riskleri doğru önlemle eşleştir:', pairs: [{ left: 'Tıkalı ve şapkasız baca', right: 'Yıllık baca temizliği ve şapka takılması' }, { left: 'Kapatılmış havalandırma menfezi', right: 'Menfezi açıp düzenli havalandırma' }, { left: 'Banyoda şofben', right: 'Havalandırmalı güvenli alana taşınması' }, { left: '187 & 112', right: 'Doğal Gaz Acil ve Acil Çağrı hatları' }], hints: ['Güvenli Ev deneyindeki 6 risk noktasını hatırla!'], explain: 'Doğru önlemlerle karbon monoksit zehirlenmeleri %100 önlenebilir.' }
      ]
    },
    {
      week: 35, term: 2, dateRange: '7–11 Haziran', unitId: 'u7', unitName: '7. Ünite: Sürdürülebilir Yaşam ve Etkileşim',
      topic: 'Çevre Kirliliği, Orman Yangınları ve İnsan Sağlığı', rich: true,
      outcomes: [
        { code: 'FB.6.7.3', text: 'Isınma amaçlı yakıt kullanımının insan ve çevre üzerine etkilerini tartışabilme' },
        { code: 'FB.6.7.4', text: 'Yakın çevresindeki veya ülkemizdeki bir çevre problemini çözebilme' }
      ],
      summary: 'Su, toprak ve hava kirliliğinin insan sağlığına ve canlı nüfuslarına etkileri; doğal ve insan kaynaklı orman yangınları, ormansızlaşma, temiz çözüm yolları ve 5 Haziran Dünya Çevre Günü (1972 Stockholm) incelenir.',
      sections: [
        {
          title: '1. Su, Toprak ve Hava Kirliliği İnsan Sağlığını Nasıl Etkiler?',
          text: 'Çevreyi kirlettiğimizde bu kirlilik su, hava ve besin zinciri yoluyla doğrudan bize geri döner:',
          bullets: [
            'Su Kirliliği: Fabrika atıkları, kanalizasyon ve plastikler suları kirletir; balıklar ölür ve insanlarda tifo, kolera, dizanteri, sarılık gibi bulaşıcı hastalıklar görülür.',
            'Toprak Kirliliği: Toprağa atılan atık piller (ağır metaller) ve aşırı tarım ilaçları toprağı zehirler; bitkilere geçerek besin zinciriyle sağlığımızı bozar.',
            'Hava Kirliliği: Filtresiz baca ve egzoz gazları astım, bronşit gibi solunum hastalıklarını tetikler ve küresel iklim değişikliğini artırır.'
          ]
        },
        {
          title: '2. Orman Yangınları, Çözüm Yolları ve 5 Haziran Dünya Çevre Günü',
          text: 'Doğamızı kurtarmak için somut ve bilimsel çözümler elimizdedir:',
          bullets: [
            'Orman Yangınları: Yıldırım gibi doğal nedenler azdır; yangınların büyük çoğunluğu insan kaynaklıdır (piknik ateşi, kırık cam şişe, sigara izmariti, anız yakma).',
            'Çözümler: Fabrika bacalarına filtre takmak, atık su arıtma tesisleri kurmak, atık pilleri pil kutusuna atmak, güneş/rüzgâr enerjisine geçmek ve ağaçlandırma yapmak.',
            '5 Haziran Dünya Çevre Günü: 1972 Stockholm Çevre Konferansı’ndan bu yana her yıl çevre bilincini güçlendirmek için kutlanır.'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Ormana Bırakılan Kırık Bir Cam Şişe Neden Dev Bir Yangın Çıkarabilir?',
        text: '4. Ünitede öğrendiğimiz ışık kurallarını hatırla! Güneş ışığı kırık bir cam şişenin içinden geçerken tıpkı bir büyüteç gibi tek bir noktada toplanır; sıcak yaz gününde kuru otları tutuşturarak binlerce ağacın kül olmasına yol açabilir!'
      },
      causes: [
        { cause: 'Fabrika bacalarına filtre takılması ve yenilenebilir enerjiye geçilmesi', process: 'Havaya salınan zehirli gaz ve parçacık miktarı hızla azalır.', effect: 'Solunum hastalıkları düşer, kuş ve orman canlılarının nüfusu iyileşir.' },
        { cause: 'Atık pillerin toprağa değil atık pil kutusuna atılması ve su arıtma kurulması', process: 'Ağır metaller ve zehirli atıklar toprağa ve nehirlere karışmaz.', effect: 'Toprak, su canlıları ve insan besin zinciri temiz kalır.' }
      ],
      qa: [
        { q: 'Atık pilleri normal çöpe veya toprağa atarsak ne olur?', a: 'Pillerin içindeki cıva, kurşun ve kadmiyum gibi ağır metaller toprağa ve yer altı sularına sızarak yıllarca doğayı ve besin zincirini zehirler!' },
        { q: '5 Haziran Dünya Çevre Günü hangi uluslararası toplantıdan sonra ilan edilmiştir?', a: '1972 yılında İsveç’te düzenlenen Birleşmiş Milletler Stockholm Çevre Konferansı’nın anısına 5 Haziran ilan edilmiştir.' }
      ],
      scientists: [
        { name: 'Rachel Louise Carson (1907–1964)', era: 'Çağını Aşanlar • Modern Çevre Hareketi', note: '"Sessiz Bahar" kitabıyla DDT gibi zehirli tarım ilaçlarının toprak, su, kuşlar ve insan sağlığı üzerindeki yıkıcı etkilerini tüm dünyaya kanıtladı.' }
      ],
      flashcards: [
        { front: 'Kirli sulardan insanlara bulaşan 4 hastalık hangileridir?', back: 'Tifo, kolera, dizanteri ve sarılık.', detail: 'Atık su arıtma tesisleri su kirliliğini ve bu hastalıkları önler.' },
        { front: 'Hava kirliliği insanlarda hangi sağlık sorunlarını artırır?', back: 'Astım, bronşit gibi solunum yolu hastalıkları (ve küresel iklim değişikliği).', detail: 'Baca filtreleri ve toplu taşıma/temiz enerji havayı korur.' },
        { front: 'Toprak kirliliğinin insan sağlığına ulaşma yolu nedir?', back: 'Atık pil ve tarım ilaçları toprağa → bitkilere → BESİN ZİNCİRİ ile insanlara geçer!', detail: '1 atık pil metrekarelerce toprağı kirletebilir.' },
        { front: 'Orman yangınlarının başlıca insan kaynaklı sebepleri nelerdir?', back: 'Söndürülmemiş piknik ateşi, doğaya atılan cam şişe, sigara izmariti ve anız yakma.', detail: 'Yangınların büyük çoğunluğu insan ihmalinden kaynaklanır.' },
        { front: '5 Haziran Dünya Çevre Günü hangi yıl ve hangi konferansla başlamıştır?', back: '1972 Stockholm Çevre Konferansı', detail: 'Her yıl 5 Haziran’da küresel çevre koruma etkinlikleri yapılır.' },
        { front: 'Kirli bir vadiyi/şehri kurtarmak için alınabilecek 5 temel önlem nedir?', back: 'Baca filtresi, atık su arıtma, atık pil kutusu, güneş/rüzgâr enerjisi ve ağaçlandırma.', detail: 'Şehir & Doğa Kurtarma Simülatöründe 5 adımla doğa %100 iyileşir.' }
      ],
      quiz: [
        { type: 'mcq', q: 'Tifo, kolera, dizanteri ve sarılık gibi bulaşıcı hastalıklar öncelikle hangi kirlilik türü nedeniyle insanlara bulaşır?', options: ['Ses kirliliği', 'Su kirliliği', 'Işık kirliliği', 'Manyetik kirlilik'], answer: 1, hints: ['İçme ve kullanma sularının kirlenmesiyle yayılan hastalıklar!'], explain: 'Kirli ve arıtılmamış sular tifo, kolera, dizanteri ve sarılık gibi hastalıklara yol açar.' },
        { type: 'mcq', q: 'Astım ve bronşit gibi solunum yolu hastalıklarının artmasının ve küresel iklim değişikliğinin hızlanmasının başlıca nedeni aşağıdakilerden hangisidir?', options: ['Hava kirliliği', 'Güneş enerjisi kullanmak', 'Ağaçlandırma yapmak', 'Atık pilleri ayrı toplamak'], answer: 0, hints: ['Soluduğumuz ortamdaki kirlilik!', 'Filtresiz bacalar ve egzoz gazları.'], explain: 'Hava kirliliği astım, bronşit gibi solunum hastalıklarını ve küresel iklim değişikliğini artırır.' },
        { type: 'mcq', q: 'Aşağıdakilerden hangisi insan kaynaklı orman yangınlarını ÖNLEMEK için alınması gereken doğru bir davranıştır?', options: ['Piknik sonrası cam şişeleri ormanda bırakmak', 'Tarlada anız yakmak', 'Piknik ateşini tamamen söndürmek ve cam/çöp bırakmamak', 'Kuru otların yanına izmarit atmak'], answer: 2, hints: ['Ormanda cam şişe ve sönmemiş ateş büyük tehlikedir!'], explain: 'Ateşi tamamen söndürmek ve kırık cam/atık bırakmamak insan kaynaklı orman yangınlarını önler.' },
        { type: 'mcq', q: '1972 Stockholm Çevre Konferansı anısına her yıl tüm dünyada kutlanan özel gün aşağıdakilerden hangisidir?', options: ['5 Haziran Dünya Çevre Günü', '29 Ekim Cumhuriyet Bayramı', '1 Ocak Yılbaşı', '14 Şubat'], answer: 0, hints: ['Haziran ayının 5. günü!', 'Hafta 35 notunu hatırla.'], explain: '5 Haziran, 1972 Stockholm Konferansı’ndan bu yana Dünya Çevre Günü olarak kutlanır.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Toprağa atılan atık piller ve aşırı tarım ilaçları besin zinciri yoluyla insan sağlığına da zarar verir.', answer: true, hints: ['Topraktaki zehirli maddeler bitkilere, bitkilerden kime geçer?'], explain: 'Doğru! Toprak kirliliği bitkiler ve besin zinciri üzerinden insan sağlığını doğrudan tehdit eder.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Fabrika bacalarına filtre takmak ve atık su arıtma tesisleri kurmak yalnızca insanları değil, K, L, M, N gibi tüm doğal canlı türlerinin nüfusunu iyileştirir.', answer: true, hints: ['Şehir & Doğa Kurtarma Simülatöründeki nüfus grafiğini hatırla!'], explain: 'Doğru! Kirlilik önlendiğinde hem insan sağlığı hem de tüm ekosistemdeki canlı nüfusları hızla iyileşir.' },
        { type: 'fill', q: 'Bitmiş pillerin toprağı ve yer altı sularını zehirlememesi için evsel çöpe değil ______ pil toplama kutusuna atılması gerekir.', accepted: ['atık', 'atik'], placeholder: 'Kelimeyi yaz...', hints: ['"A" harfi ile başlar.', 'Kullanılmış anlamında (... pil kutusu).'], explain: 'Kullanılmış piller mutlaka atık pil toplama kutularına atılmalıdır.' },
        { type: 'fill', q: 'Birleşmiş Milletler tarafından 1972 Stockholm Konferansı anısına ilan edilen Dünya Çevre Günü her yıl 5 ______ tarihinde kutlanır.', accepted: ['haziran', 'Haziran'], placeholder: 'Ay adını yaz...', hints: ['Yazın ilk ayı!', '"H" harfi ile başlar.'], explain: '5 Haziran Dünya Çevre Günü olarak kutlanır.' },
        { type: 'match', q: 'Kirlilik türlerini yol açtığı sonuçlarla eşleştir:', pairs: [{ left: 'Su Kirliliği', right: 'Tifo, kolera, dizanteri, sarılık' }, { left: 'Hava Kirliliği', right: 'Astım, bronşit ve iklim değişikliği' }, { left: 'Toprak Kirliliği', right: 'Atık pil ve tarım ilacının besin zincirine geçmesi' }, { left: 'Orman Yangını', right: 'Ormansızlaşma, oksijen azalması ve habitat kaybı' }], hints: ['Her kirlilik türünü ilgili hastalık veya sonuçla eşleştir!'], explain: 'Su, hava, toprak kirliliği ve orman yangınları doğayı ve insan sağlığını birlikte tehdit eder.' },
        { type: 'match', q: 'Çevre sorunlarını bilimsel çözümleriyle eşleştir:', pairs: [{ left: 'Fabrika dumanı', right: 'Baca filtresi ve güneş/rüzgâr enerjisi' }, { left: 'Nehre akan atık su', right: 'Atık su arıtma tesisi' }, { left: 'Toprağa atılan piller', right: 'Atık pil toplama ve geri dönüşüm' }, { left: 'Yanmış çıplak yamaç', right: 'Ağaçlandırma ve orman koruma' }], hints: ['Her kirliliğe uygun temiz çözümü seç!'], explain: 'Doğru çevre mühendisliği çözümleriyle ekosistemler yeniden canlandırılabilir.' }
      ]
    },
    {
      week: 36, term: 2, dateRange: '14–18 Haziran', unitId: 'u7', unitName: '7. Ünite: Sürdürülebilir Yaşam ve Etkileşim',
      topic: '7. Ünite Tekrarı, Bilim İnsanları ve 6. Sınıf Yıl Sonu Büyük Fen Finali', rich: true,
      outcomes: [
        { code: 'FB.6.7.4', text: 'Yakın çevresindeki veya ülkemizdeki bir çevre problemini çözebilme' }
      ],
      summary: '7. Ünite Çağını Aşanlar bilginleri (Kâtip Çelebi, Evliya Çelebi, Rachel Carson, Edward O. Wilson), sürdürülebilir yaşam bilinci ve 6. Sınıf Fen Bilimleri’nin tüm 7 ünitesini kapsayan yıl sonu büyük final değerlendirmesi yapılır.',
      sections: [
        {
          title: '1. 7. Ünite "Çağını Aşanlar" (Doğa ve Biyoçeşitlilik Öncüleri)',
          text: 'Doğayı gözlemleyen, belgeleyen ve koruyan 4 büyük isim:',
          bullets: [
            'Kâtip Çelebi (1609–1657): Ünlü "Cihannüma" eseriyle dünya coğrafyasını, iklimleri ve doğal yaşamı bilimsel bir bakışla yazdı.',
            'Evliya Çelebi (1611–1682): 10 ciltlik "Seyahatname"sinde Anadolu ve çevresinin bitki örtüsünü, hayvanlarını ve doğasını ayrıntılarıyla kaydetti.',
            'Rachel Louise Carson (1907–1964): "Sessiz Bahar" kitabıyla DDT tarım ilacının doğaya verdiği zararı kanıtlayarak modern çevre koruma hareketini başlattı.',
            'Edward Osborne Wilson (1929–2021): "Biyoçeşitlilik" kavramını bilim dünyasına ve tüm insanlığa kazandıran koruma biyolojisinin öncüsüdür.'
          ]
        },
        {
          title: '2. 6. Sınıf 7 Ünite Büyük Özeti (Yıl Sonu Fen Atlası)',
          text: '36 hafta boyunca tamamladığımız 7 büyük bilimsel durak:',
          bullets: [
            '1. & 2. Ünite: Güneş Sistemi (8 gezegen), tutulmalar (Yeni Ay/Dolunay), bileşke kuvvet, dengelenmiş kuvvet ve sabit sürat (v = x / t).',
            '3. & 4. Ünite: Canlılarda üreme, çimlenme (ışık gerekmez!), sinir–hormon sistemleri; yansıma, aynalar, ışığın soğurulması ve RGB renkler.',
            '5., 6. & 7. Ünite: Genleşme–büzülme, erime–kaynama noktası, yoğunluk (d = m / V) ve buzun yüzmesi; iletken–yalıtkan, direnç (Ω), reosta; biyoçeşitlilik, endemik türler, CO güvenliği ve sürdürülebilir yaşam!'
          ]
        }
      ],
      bridgeStation: {
        title: 'Köprü İstasyonu: Sürdürülebilir Yaşam İçin Bir 6. Sınıf Öğrencisi Bugün Ne Yapabilir?',
        text: 'Gereksiz yanan lambayı kapatmak, musluğu açık bırakmamak, atık pilleri pil kutusuna atmak, plastik/kâğıt/camı geri dönüşüme ayırmak, piknikte ateş ve çöp bırakmamak ve doğayı merakla gözlemlemek gezegenimizi koruyan en güçlü günlük alışkanlıklardır!'
      },
      causes: [
        { cause: 'Geri dönüşüm, enerji tasarrufu ve sıfır atık alışkanlıklarının yaygınlaşması', process: 'Doğal kaynak tüketimi ve atık kirliliği azalır.', effect: 'Gelecek nesiller için temiz ve sürdürülebilir bir dünya korunur.' },
        { cause: '6. sınıfın 7 ünitesinde edinilen bilimsel düşünme becerisinin günlük hayatta kullanılması', process: 'Öğrenci gözlem yapar, hipotez kurar ve kontrollü deneyle doğrular.', effect: 'Bilinçli, doğaya saygılı ve problem çözen bir Fen Kaşifi yetişir!' }
      ],
      qa: [
        { q: 'Kâtip Çelebi ve Evliya Çelebi’nin ünlü eserleri hangileridir?', a: 'Kâtip Çelebi’nin ünlü eseri "Cihannüma", Evliya Çelebi’nin 10 ciltlik gezi ve gözlem eseri ise "Seyahatname"dir.' },
        { q: 'Rachel Carson hangi zehirli kimyasala karşı tüm dünyayı uyarmıştır?', a: 'Böcek ilacı olarak kontrolsüz kullanılan DDT’nin kuşlara, sulara ve insan sağlığına zararlarını "Sessiz Bahar" kitabıyla dünyaya duyurmuştur.' }
      ],
      scientists: [
        { name: 'Kâtip Çelebi & Evliya Çelebi', era: 'Çağını Aşanlar • Cihannüma & Seyahatname', note: 'Coğrafya, doğa ve Anadolu’nun canlı zenginliğini yüzyıllar öncesinden özenle belgeleyen iki büyük Türk bilgini ve seyyahı.' },
        { name: 'Rachel Louise Carson & Edward O. Wilson', era: 'Çağını Aşanlar • Çevre ve Biyoçeşitlilik', note: 'Carson DDT tehlikesini ortaya çıkardı; Wilson "biyoçeşitlilik" kavramını dünyaya kazandırarak türlerin korunmasına öncülük etti.' }
      ],
      flashcards: [
        { front: 'Kâtip Çelebi ve Evliya Çelebi’nin doğa ve coğrafya alanındaki ünlü eserleri nelerdir?', back: 'Kâtip Çelebi → Cihannüma • Evliya Çelebi → Seyahatname.', detail: 'Anadolu ve dünyanın coğrafi ve biyolojik zenginliklerini belgelemişlerdir.' },
        { front: 'Rachel Louise Carson hangi zararlı tarım ilacına karşı dünyayı uyarmıştır?', back: 'DDT tarım ilacı ("Sessiz Bahar" kitabıyla).', detail: 'Modern çevre koruma yasalarının doğmasına öncülük etmiştir.' },
        { front: '"Biyoçeşitlilik" kavramını bilim dünyasına kazandıran ünlü biyolog kimdir?', back: 'Edward Osborne Wilson', detail: 'Karıncalar ve biyoçeşitlilik koruma çalışmalarıyla tanınır.' },
        { front: 'Sürdürülebilir yaşamın 3 temel alışkanlığı nedir?', back: '1) Atıkları geri dönüşüme ayırmak (Sıfır Atık) • 2) Su ve elektrik tasarrufu • 3) Doğayı ve canlıları korumak.', detail: 'Gelecek nesillerin haklarını koruyarak bugünü yaşamaktır.' },
        { front: '6. Sınıfta öğrendiğimiz iki temel formülü (Sürat ve Yoğunluk) yaz!', back: 'Sabit Sürat: v = x / t (m/s) • Yoğunluk: d = m / V (g/cm³).', detail: '2. Ünite ve 5. Ünite’nin altın formülleri!' },
        { front: '6. Sınıf Fen Bilimleri’nin 7 ünitesini sırayla hatırla!', back: '1. Uzay • 2. Kuvvet • 3. Sistemler • 4. Işık • 5. Madde • 6. Elektrik • 7. Sürdürülebilir Yaşam.', detail: '36 haftalık büyük yolculuğun tamamı!' }
      ],
      quiz: [
        { type: 'mcq', q: 'Ünlü "Cihannüma" eseriyle coğrafya ve doğa bilimine büyük katkı sağlayan 7. Ünite Çağını Aşanlar bilgini kimdir?', options: ['Kâtip Çelebi', 'Nikola Tesla', 'Isaac Newton', 'Georg Simon Ohm'], answer: 0, hints: ['17. yüzyıl Osmanlı coğrafyacısı!', 'Eserinin adı Cihannüma.'], explain: 'Cihannüma eserinin yazarı büyük Türk bilgini Kâtip Çelebi’dir.' },
        { type: 'mcq', q: '"Sessiz Bahar" kitabıyla DDT adlı zararlı tarım ilacının doğaya ve kuşlara verdiği zararı dünyaya duyuran bilim insanı kimdir?', options: ['Rachel Louise Carson', 'Thomas Edison', 'Arşimet', 'Ali Kuşcu'], answer: 0, hints: ['Modern çevre koruma hareketinin öncüsü kadın biyolog!'], explain: 'Rachel Louise Carson DDT tehlikesini kanıtlayarak çevre koruma hareketini başlatmıştır.' },
        { type: 'mcq', q: 'Aşağıdakilerden hangisi 6. Sınıf Fen Bilimleri konularından DOĞRU bir yıl sonu bilgisidir?', options: ['Güneş Tutulması Dolunay evresinde gerçekleşir', 'Tohumun çimlenmesi için güneş ışığı kesinlikle zorunludur', 'Buzun yoğunluğu (0,9) sudan (1,0) küçük olduğu için göller üstten donar', 'Reosta tel uzunluğunu artırırsa ampul daha parlak yanar'], answer: 2, hints: ['Her şıkkı ilgili üniteye göre kontrol et: 1., 3., 5. ve 6. Ünite!', '5. Ünitedeki donan göl deneyini hatırla.'], explain: 'Buzun yoğunluğu sudan küçük olduğu için buz yüzer, göller üstten donar ve alttaki canlılar yaşar.' },
        { type: 'mcq', q: 'Sürdürülebilir bir yaşam için aşağıdakilerden hangisi bir öğrencinin uygulayabileceği EN DOĞRU davranıştır?', options: ['Atık pilleri, cam ve kâğıtları ayrı geri dönüşüm kutularına atmak ve enerji tasarrufu yapmak', 'Suyu ve ışıkları sürekli açık bırakmak', 'Piknik sonrası çöpleri doğada bırakmak', 'Tek kullanımlık plastikleri artırmak'], answer: 0, hints: ['Sıfır atık ve tasarruf ilkesini seç!'], explain: 'Geri dönüşüm, sıfır atık ve enerji/su tasarrufu sürdürülebilir yaşamın temelidir.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Edward Osborne Wilson, "biyoçeşitlilik" kavramının yaygınlaşmasına ve türlerin korunmasına öncülük eden bilim insanıdır.', answer: true, hints: ['7. Ünite Çağını Aşanlar galerisindeki 4. kartı hatırla!'], explain: 'Doğru! Edward O. Wilson biyoçeşitlilik ve koruma biyolojisinin öncüsüdür.' },
        { type: 'tf', q: 'Doğru mu, Yanlış mı? Kâtip Çelebi "Seyahatname"yi, Evliya Çelebi ise "Cihannüma"yı yazmıştır.', answer: false, hints: ['Eserlerin yerleri karışmış olabilir mi?', 'Evliya Çelebi ünlü seyyah olduğuna göre Seyahatname kimin eseridir?'], explain: 'Yanlış! Tam tersi: Evliya Çelebi "Seyahatname"yi, Kâtip Çelebi ise "Cihannüma"yı yazmıştır.' },
        { type: 'fill', q: '10 ciltlik "Seyahatname" eserinde Anadolu’nun doğasını, bitki ve hayvanlarını anlatan ünlü seyyahımız ______ Çelebi’dir.', accepted: ['evliya', 'Evliya'], placeholder: 'İsmi yaz...', hints: ['"E" harfi ile başlar.', 'Gezgin/seyyah denince akla ilk gelen isim!'], explain: 'Ünlü Seyahatname eserinin yazarı Evliya Çelebi’dir.' },
        { type: 'fill', q: 'Doğal kaynakları gelecek nesillerin hakkını gözeterek koruma ve dengeli kullanma anlayışına ______ yaşam denir.', accepted: ['sürdürülebilir', 'surdurulebilir'], placeholder: 'Kelimeyi yaz...', hints: ['7. Ünitenin başlığında yer alan kelime!', '"S" harfi ile başlar.'], explain: 'Doğayı gelecek nesillere aktaracak şekilde korumaya sürdürülebilir yaşam denir.' },
        { type: 'match', q: '7. Ünite Çağını Aşanlar bilginlerini eser ve katkılarıyla eşleştir:', pairs: [{ left: 'Kâtip Çelebi', right: 'Cihannüma (Coğrafya ve doğa)' }, { left: 'Evliya Çelebi', right: 'Seyahatname (Anadolu doğa gözlemleri)' }, { left: 'Rachel Louise Carson', right: 'DDT uyarısı ve Sessiz Bahar' }, { left: 'Edward Osborne Wilson', right: 'Biyoçeşitlilik ve koruma biyolojisi' }], hints: ['4 bilim/kültür öncüsünü kendi eseriyle eşleştir!'], explain: 'Doğayı tanımak ve korumak tarihten günümüze pek çok bilginin ortak mirasıdır.' },
        { type: 'match', q: '6. Sınıf Yıl Sonu Büyük Final — Üniteleri ana kavramlarıyla eşleştir:', pairs: [{ left: '1. & 2. Ünite', right: 'Tutulmalar, Bileşke Kuvvet ve Sabit Sürat' }, { left: '3. & 4. Ünite', right: 'Sinir/Hormon Sistemleri, Aynalar ve RGB Renkler' }, { left: '5. Ünite', right: 'Genleşme, Hâl Değişim Noktası ve Yoğunluk' }, { left: '6. & 7. Ünite', right: 'İletken–Direnç–Reosta ve Biyoçeşitlilik' }], hints: ['7 ünitenin tamamını yıl sonu atlasından hatırla!'], explain: 'Tebrikler! 6. Sınıf Fen Bilimleri’nin 36 haftalık tüm ünitelerini başarıyla tamamladın!' }
      ]
    }
  ];

  /**
   * Bir haftanın çevirmeli bilgi kartlarını döndürür.
   * Hafta 1–9 için özel hazırlanmış 6'şar kartı verir;
   * Hafta 10–36 için mevcut kazanım, özet ve sorulardan otomatik kart türetir (boş hafta kalmaz).
   */
  function getFenWeekFlashcards(weekObj) {
    if (!weekObj) return [];
    if (Array.isArray(weekObj.flashcards) && weekObj.flashcards.length > 0) {
      return weekObj.flashcards.map(function (c, i) {
        return Object.assign({ id: 'w' + weekObj.week + '_c' + i, week: weekObj.week, topic: weekObj.topic }, c);
      });
    }

    const derived = [];
    if (weekObj.summary) {
      derived.push({
        id: 'w' + weekObj.week + '_sum',
        week: weekObj.week,
        topic: weekObj.topic,
        front: weekObj.week + '. Hafta Ana Fikri: "' + weekObj.topic + '" konusunda temel bilgi nedir?',
        back: weekObj.summary,
        detail: weekObj.unitName
      });
    }
    (weekObj.outcomes || []).forEach(function (o, idx) {
      derived.push({
        id: 'w' + weekObj.week + '_out_' + idx,
        week: weekObj.week,
        topic: weekObj.topic,
        front: 'MEB Kazanımı (' + o.code + '): Bu haftada hangi beceriyi kazanıyoruz?',
        back: o.text,
        detail: weekObj.summary || weekObj.topic
      });
    });
    (weekObj.quiz || []).forEach(function (q, idx) {
      if (derived.length >= 5) return;
      if (q.options && typeof q.answer === 'number' && q.options[q.answer]) {
        derived.push({
          id: 'w' + weekObj.week + '_qcard_' + idx,
          week: weekObj.week,
          topic: weekObj.topic,
          front: q.q,
          back: q.options[q.answer],
          detail: q.explain || weekObj.summary || ''
        });
      }
    });
    return derived.slice(0, 5);
  }

  global.FEN_UNITS = FEN_UNITS;
  global.FEN_HOLIDAYS = FEN_HOLIDAYS;
  global.FEN_WARMUP_CARDS = FEN_WARMUP_CARDS;
  global.FEN_WEEKS = FEN_WEEKS;
  global.getFenWeekFlashcards = getFenWeekFlashcards;
})(window);
