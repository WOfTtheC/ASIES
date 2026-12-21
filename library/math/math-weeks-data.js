/**
 * ASIES — 6. Sınıf Matematik 36 Haftalık Müfredat, Mikro-Ders ve Çoklu Tipli Quiz Veri Bankası
 * Hafta 1–18: MEB 2025 TYMM 6. Sınıf Matematik 1. Kitap (4 Tema) birebir uyumlu.
 * Hafta 19–36: 2. Dönem 6. Sınıf Matematik temaları ve yıl sonu genel tekrar.
 */
(function (global) {
  'use strict';

  const THEMES = [
    { id: 't1', term: 1, badge: '1. Tema', title: 'Sayılar ve Nicelikler (1)', color: '#7A9A52', weeks: [1, 5] },
    { id: 't2', term: 1, badge: '2. Tema', title: 'Veriden Olasılığa', color: '#C49A45', weeks: [6, 8] },
    { id: 't3', term: 1, badge: '3. Tema', title: 'Sayılar ve Nicelikler (2)', color: '#5A8F7B', weeks: [9, 14] },
    { id: 't4', term: 1, badge: '4. Tema', title: 'İstatistiksel Araştırma Süreci', color: '#8A74A6', weeks: [15, 18] },
    { id: 't5', term: 2, badge: '5. Tema', title: 'Cebirsel Düşünme ve Değişkenler', color: '#B87449', weeks: [19, 23] },
    { id: 't6', term: 2, badge: '6. Tema', title: 'Geometrik Şekiller, Açılar ve Alan', color: '#5B7FA6', weeks: [24, 29] },
    { id: 't7', term: 2, badge: '7. Tema', title: 'Çember, Hacim ve Sıvı Ölçme', color: '#6E8F5E', weeks: [30, 36] }
  ];

  // Her hafta: 5-8 dk mikro-ders + görsel şema türü + kademeli ipuçlu çoklu tipli mini quiz (mcq, tf, fill, match)
  const WEEKS = [
    // ======================== 1. TEMA (Hafta 1–5) ========================
    {
      week: 1, themeId: 't1', duration: '6 dk', bookPages: 's. 14–20',
      title: 'Doğal Sayıların Çarpanları ve Bölenleri',
      visualType: 'factors',
      summary: 'Bir doğal sayıyı iki doğal sayının çarpımı şeklinde yazma ve çarpan–bölen ilişkisini kavrama.',
      microBullets: [
        'Her doğal sayı iki doğal sayının çarpımı şeklinde yazılabilir; bu sayılara o sayının çarpanları denir.',
        'Bir doğal sayının çarpanları aynı zamanda o sayıyı kalansız böler (çarpan = bölen).',
        '0 hariç her doğal sayının en küçük çarpanı 1, en büyük çarpanı sayının kendisidir ve çarpan sayısı sınırlıdır.'
      ],
      infoBox: 'Örnek: 15 = 1 × 15 ve 15 = 3 × 5 olduğundan 15’in çarpanları (bölenleri) 1, 3, 5 ve 15’tir.',
      example: {
        q: '24 doğal sayısının tüm çarpanlarını (bölenlerini) bulunuz.',
        steps: ['1 × 24 = 24', '2 × 12 = 24', '3 × 8 = 24', '4 × 6 = 24'],
        ans: '1, 2, 3, 4, 6, 8, 12, 24 (Toplam 8 çarpan)'
      },
      tip: 'Çarpanları 1’den başlayıp çiftler halinde yazarsan hiçbir böleni atlamazsın!',
      quiz: [
        {
          id: 'w1-q1', type: 'mcq',
          prompt: 'Aşağıdakilerden hangisi 36 sayısının bir çarpanı (böleni) DEĞİLDİR?',
          options: ['4', '6', '8', '9'], correct: 2,
          hints: ['36’yı seçeneklerdeki sayılara bölerek kalansız bölünmeyeni bul.', '36 ÷ 8 işleminde kalan 4 olur.'],
          explanation: '36 sayısı 4, 6 ve 9’a kalansız bölünür ama 8’e tam bölünmez (8 × 4 = 32, kalan 4).'
        },
        {
          id: 'w1-q2', type: 'tf',
          prompt: 'Sıfır hariç her doğal sayının en büyük çarpanı o sayının kendisidir.',
          correct: true,
          hints: ['Örneğin 15’in en büyük çarpanını düşün: 1 × 15 = 15.'],
          explanation: 'Doğru! Her doğal sayı kendisine kalansız bölünür ve kendisinden büyük bir böleni olamaz.'
        },
        {
          id: 'w1-q3', type: 'fill',
          prompt: '18 sayısının toplam kaç tane doğal sayı çarpanı vardır? (Sayı yaz)',
          answer: '6',
          hints: ['18’in çarpan çiftlerini yaz: 1×18, 2×9, 3×6.', 'Bu sayıları tek tek say: 1, 2, 3, 6, 9, 18.'],
          explanation: '18’in çarpanları 1, 2, 3, 6, 9 ve 18 olmak üzere toplam 6 tanedir.'
        }
      ]
    },
    {
      week: 2, themeId: 't1', duration: '6 dk', bookPages: 's. 21–26',
      title: 'Doğal Sayıların Katları',
      visualType: 'multiples',
      summary: 'Bir doğal sayının katlarını bulma ve çarpan–kat farkını ayırt etme.',
      microBullets: [
        'Bir doğal sayının sayma sayıları (1, 2, 3, 4, ...) ile çarpılmasıyla o sayının katları elde edilir.',
        'Doğal sayılar sonsuz olduğu için bir sayının katları da sonsuz tanedir.',
        'Bir sayının en büyük çarpanı ile en küçük katı her zaman o sayının kendisine eşittir.'
      ],
      infoBox: '15’in katları: 15×1=15, 15×2=30, 15×3=45, 15×4=60, ... şeklinde sonsuza kadar devam eder.',
      example: {
        q: '12 sayısının 50’den küçük tüm katlarını yazınız.',
        steps: ['12 × 1 = 12', '12 × 2 = 24', '12 × 3 = 36', '12 × 4 = 48 (12 × 5 = 60 > 50)'],
        ans: '12, 24, 36, 48'
      },
      tip: 'Çarpanlar sınırlı (sonlu), katlar ise sınırsız (sonsuz) sayıdadır!',
      quiz: [
        {
          id: 'w2-q1', type: 'mcq',
          prompt: '14 sayısının 60’tan büyük en küçük katı kaçtır?',
          options: ['56', '64', '70', '84'], correct: 2,
          hints: ['14’ün katlarını sırayla say: 14, 28, 42, 56...', '56’dan bir sonraki kat 56 + 14 olur.'],
          explanation: '14 × 4 = 56 (60’tan küçük), 14 × 5 = 70 (60’tan büyük en küçük kat).'
        },
        {
          id: 'w2-q2', type: 'tf',
          prompt: 'Bir doğal sayının katları sınırlı sayıdadır.',
          correct: false,
          hints: ['Sayma sayıları (1, 2, 3, ...) hiç biter mi?'],
          explanation: 'Yanlış! Çarpanlar sınırlıdır ama katlar sonsuz sayıdadır.'
        }
      ]
    },
    {
      week: 3, themeId: 't1', duration: '8 dk', bookPages: 's. 27–37',
      title: 'Kalansız Bölünebilme Kuralları (2, 3, 4, 5, 6, 9, 10)',
      visualType: 'divisibility',
      summary: 'Bölme işlemi yapmadan bir sayının 2, 3, 4, 5, 6, 9 ve 10’a tam bölünüp bölünmediğini bulma.',
      microBullets: [
        '2: Birler basamağı çift (0, 2, 4, 6, 8) | 5: Birler basamağı 0 veya 5 | 10: Birler basamağı 0.',
        '3 ve 9: Rakamları toplamı sırasıyla 3’ün veya 9’un katı olmalıdır.',
        '4: Son iki basamağı 00 veya 4’ün katı | 6: Hem 2’ye hem 3’e tam bölünmelidir.'
      ],
      infoBox: '9 ile kalansız bölünebilen her doğal sayı, 3 ile de mutlaka kalansız bölünür.',
      example: {
        q: '2.436 sayısı 2, 3, 4, 5, 6 ve 9’dan hangilerine tam bölünür?',
        steps: ['Son rakam 6 (çift) → 2’ye bölünür, 5’e bölünmez.', 'Rakamlar toplamı 2+4+3+6=15 → 3’e bölünür, 9’a bölünmez.', 'Son iki basamak 36 → 4’e bölünür. Hem 2 hem 3’e bölündüğü için 6’ya da bölünür.'],
        ans: '2, 3, 4 ve 6 ile kalansız bölünür.'
      },
      tip: '6 kuralını unutma: Önce çift mi diye bak, sonra rakamlarını topla!',
      quiz: [
        {
          id: 'w3-q1', type: 'match',
          prompt: 'Bölünebilme kurallarını doğru açıklamalarıyla eşleştir:',
          pairs: [
            { left: '3 ile bölünebilme', right: 'Rakamları toplamı 3’ün katı' },
            { left: '4 ile bölünebilme', right: 'Son iki basamağı 4’ün katı' },
            { left: '6 ile bölünebilme', right: 'Hem 2’ye hem 3’e bölünür' }
          ],
          hints: ['4 kuralı son iki basamağa, 3 kuralı rakamlar toplamına bakar.'],
          explanation: '3 → rakamlar toplamı, 4 → son iki basamak, 6 → hem 2 hem 3 kuralı.'
        },
        {
          id: 'w3-q2', type: 'fill',
          prompt: '34■ dört basamaklı değil, 3 basamaklı sayısı 9 ile tam bölünüyorsa ■ rakamı kaç olmalıdır?',
          answer: '2',
          hints: ['3 + 4 + ■ toplamı 9’un katı olmalı.', '3 + 4 = 7; 9’a tamamlamak için kaç eklemelisin?'],
          explanation: '3 + 4 + 2 = 9 olduğu için ■ = 2 olur.'
        }
      ]
    },
    {
      week: 4, themeId: 't1', duration: '7 dk', bookPages: 's. 38–48',
      title: 'Asal Sayılar, Eratosthenes Kalburu ve Asal Çarpanlar',
      visualType: 'primes',
      summary: 'Asal sayıları tanıma, Eratosthenes Kalburu ile bulma ve sayıları asal çarpanlarına ayırma.',
      microBullets: [
        'Sadece iki farklı doğal sayı çarpanı (1 ve kendisi) olan sayılara asal sayı denir.',
        'En küçük asal sayı 2’dir ve 2’den başka çift asal sayı yoktur. 1 sayısı asal DEĞİLDİR.',
        'Bir sayının çarpanlarından asal olanlara asal çarpan denir (ör. 12’nin asal çarpanları: 2 ve 3).'
      ],
      infoBox: 'İlk 10 asal sayı: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.',
      example: {
        q: '60 sayısının asal çarpanlarını bulunuz.',
        steps: ['60 ÷ 2 = 30', '30 ÷ 2 = 15', '15 ÷ 3 = 5', '5 ÷ 5 = 1'],
        ans: '60 = 2² × 3 × 5 → Asal çarpanları: 2, 3 ve 5'
      },
      tip: '51 ve 91 sınav tuzaklarıdır! 51 = 3 × 17 ve 91 = 7 × 13 olduğu için asal değildirler.',
      quiz: [
        {
          id: 'w4-q1', type: 'mcq',
          prompt: 'Aşağıdakilerden hangisi asal sayıdır?',
          options: ['1', '21', '29', '51'], correct: 2,
          hints: ['1 asal değildir; 21 ve 51 üçe bölünür.', 'Sadece 1 ve kendisine bölünen sayıyı seç.'],
          explanation: '29’un yalnızca iki çarpanı (1 ve 29) vardır; dolayısıyla asal sayıdır.'
        },
        {
          id: 'w4-q2', type: 'tf',
          prompt: '2 sayısından başka çift asal sayı yoktur.',
          correct: true,
          hints: ['4, 6, 8 gibi diğer tüm çift sayılar 2’ye bölünür.'],
          explanation: 'Doğru! 2 dışındaki tüm çift sayılar 2’ye bölündüğü için en az 3 çarpana sahiptir.'
        }
      ]
    },
    {
      week: 5, themeId: 't1', duration: '7 dk', bookPages: 's. 49–59',
      title: 'Ortak Kat, Ortak Bölen ve Aralarında Asal Sayılar',
      visualType: 'common',
      summary: 'İki sayının ortak kat ve ortak bölenlerini bulma, aralarında asal sayıları belirleme.',
      microBullets: [
        'İki doğal sayının katlarından ortak olanlara ortak kat, bölenlerinden ortak olanlara ortak bölen denir.',
        'İki doğal sayının 1’den başka ortak böleni yoksa bu sayılara aralarında asal sayılar denir.',
        'Aralarında asal sayıların kendilerinin asal olması şart değildir (örneğin 8 ve 21 aralarında asaldır).'
      ],
      infoBox: '8’in bölenleri {1, 2, 4, 8} ve 21’in bölenleri {1, 3, 7, 21}. Tek ortak bölen 1 olduğu için 8 ile 21 aralarında asaldır.',
      example: {
        q: '4 ve 6 dakikada bir çalan iki zil saat 09.00’da birlikte çaldı. Bir sonraki birlikte çalma kaç dakika sonradır?',
        steps: ['4’ün katları: 4, 8, 12, 16, 20, 24...', '6’nın katları: 6, 12, 18, 24...', 'En küçük ortak kat = 12'],
        ans: '12 dakika sonra (09.12’de)'
      },
      tip: 'Ardışık iki doğal sayı (ör. 8 ve 9, 14 ve 15) her zaman aralarında asaldır!',
      quiz: [
        {
          id: 'w5-q1', type: 'mcq',
          prompt: 'Aşağıdaki sayı çiftlerinden hangisi ARALARINDA ASALDIR?',
          options: ['6 ve 9', '8 ve 15', '10 ve 14', '12 ve 18'], correct: 1,
          hints: ['Çift sayı çiftleri 2’ye bölünür; 6 ve 9 üçe bölünür.', '8’in bölenleri {1,2,4,8}, 15’in bölenleri {1,3,5,15}.'],
          explanation: '8 ve 15’in 1’den başka ortak böleni olmadığı için aralarında asaldır.'
        },
        {
          id: 'w5-q2', type: 'fill',
          prompt: '12 ve 18 sayılarının en büyük ortak böleni kaçtır?',
          answer: '6',
          hints: ['12’nin bölenleri: 1, 2, 3, 4, 6, 12.', '18’in bölenleri: 1, 2, 3, 6, 9, 18. En büyüğünü seç!'],
          explanation: 'Ortak bölenler 1, 2, 3, 6; en büyüğü 6’dır.'
        }
      ]
    },

    // ======================== 2. TEMA (Hafta 6–8) ========================
    {
      week: 6, themeId: 't2', duration: '6 dk', bookPages: 's. 60–65',
      title: 'Olasılık Spektrumu, Deney, Çıktı ve Olay',
      visualType: 'probability',
      summary: 'İmkânsız (0) ile Kesin (1) arasında olasılık tahmini yapma; deney, çıktı ve olay kavramlarını tanıma.',
      microBullets: [
        'Tekrarlanabilir ve her tekrarda tek bir sonuç veren işlemlere deney denir (ör. madenî para atma).',
        'Bir deneyin olası sonuçlarının her birine çıktı (yazı, tura), istenen durumlara olay denir.',
        'Olasılık spektrumunda 0 imkânsız olayı, 1 kesin olayı, 1/2 ise eş olasılıklı durumu gösterir.'
      ],
      infoBox: 'Zar atma deneyinde çıktılar {1, 2, 3, 4, 5, 6}’dır. "Üst yüze çift sayı gelmesi" bir olaydır.',
      example: {
        q: 'Rastgele seçilen bir doğal sayının hem tek hem çift olması olasılık spektrumunda nerededir?',
        steps: ['Hiçbir doğal sayı aynı anda hem tek hem çift olamaz.', 'Bu olay imkânsızdır.'],
        ans: '0 (İmkânsız Olay)'
      },
      tip: 'Bir olayın olasılığı asla 0’dan küçük ve 1’den büyük olamaz!',
      quiz: [
        {
          id: 'w6-q1', type: 'match',
          prompt: 'Olasılık kavramlarını doğru açıklamalarıyla eşleştir:',
          pairs: [
            { left: 'Deney', right: 'Tekrarlanabilir gözlem işlemi' },
            { left: 'Çıktı', right: 'Deneyin olası her bir sonucu' },
            { left: 'İmkânsız Olay', right: 'Olasılık değeri 0 olan olay' }
          ],
          hints: ['Para atmak deney, yazı gelmesi çıktıdır.'],
          explanation: 'Deney işlem, çıktı tekil sonuç, imkânsız olay ise 0 değerlidir.'
        },
        {
          id: 'w6-q2', type: 'tf',
          prompt: 'Bir olayın olasılık değeri 1’den büyük olabilir.',
          correct: false,
          hints: ['Olasılık spektrumu hangi iki sayı arasındadır?'],
          explanation: 'Yanlış! Olasılık değeri her zaman 0 ile 1 arasındadır (0 ve 1 dahil).'
        }
      ]
    },
    {
      week: 7, themeId: 't2', duration: '7 dk', bookPages: 's. 66–75',
      title: 'Göreli Sıklık ve Deneysel Olasılık',
      visualType: 'probability',
      summary: 'Tekrarlanan deneylerden elde edilen verilerle göreli sıklık ve deneysel olasılık hesaplama.',
      microBullets: [
        'Bir olayın gerçekleşme sayısının toplam deney sayısına oranına göreli sıklık denir.',
        'Bir deneyin birçok kez tekrarlanmasıyla bulunan olasılığa deneysel olasılık denir.',
        'Bir deneyde olayın göreli sıklığı, o olayın deneysel olasılık değerine eşittir.'
      ],
      infoBox: 'Deneysel Olasılık (Göreli Sıklık) = (Olayın Gerçekleşme Sayısı) / (Toplam Deney Sayısı)',
      example: {
        q: 'Bir pinpon topu 20 kez bardağa atılıyor ve 7 kez içine giriyor. Topun bardağa girme deneysel olasılığı nedir?',
        steps: ['Gerçekleşme sayısı = 7', 'Toplam deney sayısı = 20'],
        ans: '7/20 (veya 0,35)'
      },
      tip: 'Deney sayısı ne kadar artarsa deneysel olasılık gerçek olasılığa o kadar yaklaşır!',
      quiz: [
        {
          id: 'w7-q1', type: 'mcq',
          prompt: 'Bir madeni para 50 kez atıldığında 27 kez tura geliyor. Tura gelmesinin deneysel olasılığı nedir?',
          options: ['23/50', '27/50', '27/23', '1/27'], correct: 1,
          hints: ['İstenen olayın gerçekleşme sayısını toplam deney sayısına böl.', '27 kez tura, toplam 50 atış.'],
          explanation: 'Göreli sıklık = 27 / 50 = deneysel olasılık.'
        },
        {
          id: 'w7-q2', type: 'fill',
          prompt: 'Bir zar 25 kez atıldığında 5 kez "6" gelmiştir. 6 gelmesinin göreli sıklığı ondalık olarak kaçtır? (Örn: 0,2)',
          answer: '0,2',
          hints: ['Kesir olarak 5/25 = 1/5 olur.', '1/5’i 2 ile genişletirsen 2/10 olur.'],
          explanation: '5/25 = 1/5 = 2/10 = 0,2.'
        }
      ]
    },
    {
      week: 8, themeId: 't2', duration: '6 dk', bookPages: 's. 76–83',
      title: '2. Tema Tekrar ve Gözleme Dayalı Tahmin',
      visualType: 'probability',
      summary: 'Çetele tablosu ve nokta grafiği verilerini kullanarak olasılık tahmini ve karşılaştırma yapma.',
      microBullets: [
        'Farklı kişilerin yaptığı deneylerde deney sayısı azsa sonuçlar birbirinden farklı çıkabilir.',
        'Kavanozdan geri koymalı çekimlerde her renk boncuğun çekilme sıklığı çetele tablosuyla izlenir.',
        'Deney sonuçları olasılık spektrumundaki ön tahminle karşılaştırılır.'
      ],
      infoBox: 'Laboratuvar sekmesindeki "Deneysel Olasılık Simülatörü" ile 50 atış yapıp göreli sıklığın 0,5’e yaklaşmasını gözlemle!',
      example: {
        q: '3 kırmızı, 5 mavi boncuklu kavanozdan rastgele çekimde hangi rengin gelmesi daha olasıdır?',
        steps: ['Mavi boncuk sayısı (5) > Kırmızı boncuk sayısı (3).', 'Bu yüzden mavi çekme olayı daha olasıdır.'],
        ans: 'Mavi boncuk gelmesi daha olasıdır.'
      },
      tip: 'Deney sayısı arttıkça rastlantısal dalgalanmalar azalır.',
      quiz: [
        {
          id: 'w8-q1', type: 'mcq',
          prompt: 'Bir torbada 2 sarı, 6 yeşil, 2 mor bilye vardır. Rastgele çekilen bilyenin hangi renkte olma olasılığı en fazladır?',
          options: ['Sarı', 'Yeşil', 'Mor', 'Hepsi eşit'], correct: 1,
          hints: ['Torbada sayısı en fazla olan rengin çıkma olasılığı en büyüktür.'],
          explanation: '6 adet yeşil bilye diğerlerinden fazla olduğu için yeşil gelme olasılığı en yüksektir.'
        }
      ]
    },

    // ======================== 3. TEMA (Hafta 9–14) ========================
    {
      week: 9, themeId: 't3', duration: '7 dk', bookPages: 's. 86–96',
      title: 'Ondalık Gösterimlerde Basamak Değeri ve Yuvarlama',
      visualType: 'decimals',
      summary: 'Ondalık gösterimleri kesir toplamı olarak çözümleme ve istenen basamağa yuvarlama.',
      microBullets: [
        'Virgülden sonraki basamaklar: onda birler (1/10), yüzde birler (1/100), binde birler (1/1000).',
        'Yuvarlama kuralı: İstenen basamağın hemen sağındaki rakam 5 veya büyükse basamak 1 artar; 5’ten küçükse değişmez.',
        'Yuvarlanan basamağın sağındaki tüm rakamlar atılır.'
      ],
      infoBox: '0,47 = 4/10 + 7/100 = 4 × 0,1 + 7 × 0,01',
      example: {
        q: '12,684 sayısını onda birler basamağına yuvarlayınız.',
        steps: ['Onda birler basamağı: 6', 'Sağındaki rakam: 8 (8 ≥ 5)', '6 bir artarak 7 olur → 12,7'],
        ans: '12,7'
      },
      tip: 'Sağdaki rakam 0,1,2,3,4 ise basamak aynı kalır; 5,6,7,8,9 ise 1 artar!',
      quiz: [
        {
          id: 'w9-q1', type: 'mcq',
          prompt: '8,347 ondalık gösteriminin yüzde birler basamağına yuvarlanmış hali nedir?',
          options: ['8,3', '8,34', '8,35', '8,4'], correct: 2,
          hints: ['Yüzde birler basamağındaki rakam 4’tür.', '4’ün hemen sağında 7 var (7 ≥ 5).'],
          explanation: '4 rakamı 1 artar ve 8,35 olur.'
        },
        {
          id: 'w9-q2', type: 'fill',
          prompt: '4,29 sayısında yüzde birler basamağındaki rakam kaçtır?',
          answer: '9',
          hints: ['Virgülden sonra 1. basamak onda birler, 2. basamak yüzde birlerdir.'],
          explanation: 'Virgülden sonraki ikinci basamak 9’dur.'
        }
      ]
    },
    {
      week: 10, themeId: 't3', duration: '7 dk', bookPages: 's. 97–106',
      title: 'Kesir–Bölme İlişkisi ve Devirli Ondalık Gösterimler',
      visualType: 'decimals',
      summary: 'Payı paydaya bölerek ondalık gösterim bulma; sonlu ve devirli ondalık gösterimleri ayırt etme.',
      microBullets: [
        'Her a/b kesri aynı zamanda a ÷ b bölme işlemini ifade eder.',
        'Paydası 10, 100, 1000 yapılamayan kesirlerin ondalık kısmında belirli bir rakam veya rakam grubu sonsuza dek tekrar eder.',
        'Tekrar eden kısmın üzerine çizgi konularak gösterilir: 2/3 = 0,666... = 0,6̄'
      ],
      infoBox: 'Sonlu ondalık: 3/4 = 0,75  |  Devirli ondalık: 1/6 = 0,1666... = 0,16̄',
      example: {
        q: '5/6 kesrini ondalık gösterim olarak yazınız.',
        steps: ['5 ÷ 6 = 0,8333...', '3 rakamı sonsuza kadar tekrar eder.'],
        ans: '0,83̄ (Devirli ondalık gösterim)'
      },
      tip: 'Çizgi sadece tekrar eden rakamların üzerine konur!',
      quiz: [
        {
          id: 'w10-q1', type: 'mcq',
          prompt: '1/3 kesrinin ondalık gösterimi aşağıdakilerden hangisidir?',
          options: ['0,3', '0,3̄ (0,333...)', '0,13', '3,1'], correct: 1,
          hints: ['1’i 3’e böldüğünde bölümde hangi rakam sürekli tekrar eder?'],
          explanation: '1 ÷ 3 = 0,333... yani devirli ondalık 0,3̄ olur.'
        },
        {
          id: 'w10-q2', type: 'tf',
          prompt: '3/8 kesri sonlu ondalık gösterime sahiptir (0,375).',
          correct: true,
          hints: ['8 × 125 = 1000 olduğundan payda 1000 yapılabilir.'],
          explanation: 'Doğru! 3/8 = 375/1000 = 0,375 sonlu ondalıktır.'
        }
      ]
    },
    {
      week: 11, themeId: 't3', duration: '7 dk', bookPages: 's. 107–118',
      title: 'Kesirlerle Toplama ve Çıkarma Problemleri',
      visualType: 'fractions',
      summary: 'Eş birim kesirler oluşturarak (payda eşitleyerek) kesirlerle toplama–çıkarma ve gerçek yaşam problemleri.',
      microBullets: [
        'Kesirlerde toplama ve çıkarma ancak eş büyüklükteki birim kesirlerle (eşit paydalarla) yapılabilir.',
        'Tam sayılı kesirleri önce bileşik kesre çevirmek işlem hatasını önler.',
        'Doğal sayının gizli paydası 1’dir (ör. 3 = 3/1).'
      ],
      infoBox: 'Paydalar eşitlendikten sonra yalnızca paylar toplanır/çıkarılır; ortak payda aynen kalır.',
      example: {
        q: 'Bir kitabın ilk gün 1/3’ünü, ikinci gün 2/5’ini okuyan Ali toplam kaçta kaçını okumuştur?',
        steps: ['Ortak payda 15: 1/3 = 5/15 ve 2/5 = 6/15', '5/15 + 6/15 = 11/15'],
        ans: '11/15'
      },
      tip: 'Paydaları ASLA toplama veya çıkarma!',
      quiz: [
        {
          id: 'w11-q1', type: 'mcq',
          prompt: '2/3 − 1/4 işleminin sonucu kaçtır?',
          options: ['1/1', '5/12', '1/12', '11/12'], correct: 1,
          hints: ['Ortak payda 12’dir: 8/12 − 3/12.'],
          explanation: '8/12 − 3/12 = 5/12.'
        }
      ]
    },
    {
      week: 12, themeId: 't3', duration: '8 dk', bookPages: 's. 119–128',
      title: 'Kesirlerle Çarpma ve Bölme Problemleri',
      visualType: 'fractions',
      summary: 'Kesirlerde çarpma–bölme kuralları ve 1’den küçük kesirle çarpma/bölmenin sonuca etkisi.',
      microBullets: [
        'Çarpma: Pay × Pay / Payda × Payda (payda eşitlemeye gerek yoktur).',
        'Bir doğal sayı 1’den küçük bir kesirle çarpıldığında sonuç o doğal sayıdan KÜÇÜK olur.',
        'Bölme: Birinci kesir aynen yazılır, ikinci kesir ters çevrilip çarpılır (veya paydalar eşitlenip paylar bölünür).'
      ],
      infoBox: '(a/b) × (c/d) = (a×c)/(b×d)  |  (a/b) ÷ (c/d) = (a/b) × (d/c)',
      example: {
        q: '12 litre süt, 3/4 litrelik şişelere doldurulursa kaç şişe gerekir?',
        steps: ['12 ÷ (3/4) = (12/1) × (4/3)', '48 / 3 = 16'],
        ans: '16 şişe'
      },
      tip: '1’den küçük bir kesre böldüğünde sonuç büyür; 1’den küçük kesirle çarptığında sonuç küçülür!',
      quiz: [
        {
          id: 'w12-q1', type: 'mcq',
          prompt: '(3/5) ÷ (9/10) işleminin en sade sonucu kaçtır?',
          options: ['27/50', '2/3', '3/2', '1/3'], correct: 1,
          hints: ['İkinci kesri ters çevirip çarp: (3/5) × (10/9).', '30/45 kesrini 15 ile sadeleştir.'],
          explanation: '(3/5) × (10/9) = 30/45 = 2/3.'
        },
        {
          id: 'w12-q2', type: 'tf',
          prompt: '20 sayısı 1/2 ile çarpıldığında sonuç 20’den küçük olur.',
          correct: true,
          hints: ['20 × (1/2) = 10’dur.'],
          explanation: 'Doğru! 1’den küçük bir kesirle çarpma sayıyı küçültür.'
        }
      ]
    },
    {
      week: 13, themeId: 't3', duration: '8 dk', bookPages: 's. 129–151',
      title: 'Ondalık Gösterimlerle Dört İşlem ve 10-100-1000 Kısa Yolları',
      visualType: 'decimals',
      summary: 'Ondalık sayılarla toplama, çıkarma, çarpma, bölme ve 10, 100, 1000 ile kısa yoldan işlemler.',
      microBullets: [
        'Toplama/Çıkarma: Virgüller alt alta yazılır, eksik basamaklara 0 eklenir.',
        'Çarpma: Virgülsüz çarpılır, toplam ondalık basamak sayısı kadar sağdan sola virgül konur.',
        '10, 100, 1000 ile kısa yoldan çarpmada virgül sağa; bölmede virgül sola (1, 2, 3 basamak) kaydırılır.'
      ],
      infoBox: '3,45 × 100 = 345  |  42,5 ÷ 10 = 4,25',
      example: {
        q: 'Kilogramı 89,4 TL olan zeytinden 0,5 kg alan Zühal Hanım kaç TL öder?',
        steps: ['Virgülsüz çarp: 894 × 5 = 4470', 'Toplam 2 ondalık basamak → 44,70 TL'],
        ans: '44,70 TL'
      },
      tip: 'Bir doğal sayıyı 1’den küçük bir ondalık sayıya bölersen sonuç o doğal sayıdan BÜYÜK çıkar!',
      quiz: [
        {
          id: 'w13-q1', type: 'mcq',
          prompt: '0,6 × 0,4 işleminin sonucu kaçtır?',
          options: ['2,4', '0,24', '0,024', '24'], correct: 1,
          hints: ['6 × 4 = 24; toplam 2 ondalık basamak var.'],
          explanation: 'Sağdan sola 2 basamak kaydırılınca 0,24 bulunur.'
        },
        {
          id: 'w13-q2', type: 'fill',
          prompt: '4,5 ÷ 0,5 işleminin sonucu kaçtır?',
          answer: '9',
          hints: ['Her iki sayıyı 10 ile genişlet: 45 ÷ 5.'],
          explanation: '45 ÷ 5 = 9.'
        }
      ]
    },
    {
      week: 14, themeId: 't3', duration: '7 dk', bookPages: 's. 152–163',
      title: 'Uzunluk Ölçme Birimleri ve Dönüşümler',
      visualType: 'length',
      summary: 'Metre, üst katları (dam, hm, km) ve ast katları (dm, cm, mm) arasında dönüşüm yapma.',
      microBullets: [
        'Temel uzunluk ölçme birimi metredir (m).',
        'Merdiven sırası: km → hm → dam → m → dm → cm → mm.',
        'Aşağı inerken her basamakta 10 ile çarpılır, yukarı çıkarken her basamakta 10’a bölünür.'
      ],
      infoBox: '1 km = 1000 m  |  1 m = 100 cm  |  1 cm = 10 mm',
      example: {
        q: '2,4 km uzunluğundaki yürüyüş yolu kaç metredir?',
        steps: ['km’den m’ye 3 basamak aşağı inilir (× 1000).', '2,4 × 1000 = 2400 m'],
        ans: '2400 m'
      },
      tip: 'Kodlama: "KaMİL HaLa DaMda MeHmet DaYım CaMda MeRHaBa" (km-hm-dam-m-dm-cm-mm)!',
      quiz: [
        {
          id: 'w14-q1', type: 'fill',
          prompt: '3,5 metre kaç santimetredir? (Sadece sayı yaz)',
          answer: '350',
          hints: ['Metreden santimetreye 2 basamak aşağı inilir (× 100).'],
          explanation: '3,5 × 100 = 350 cm.'
        },
        {
          id: 'w14-q2', type: 'mcq',
          prompt: '4500 mm kaç metredir?',
          options: ['45 m', '4,5 m', '0,45 m', '450 m'], correct: 1,
          hints: ['mm’den m’ye 3 basamak yukarı çıkılır (÷ 1000).'],
          explanation: '4500 ÷ 1000 = 4,5 m.'
        }
      ]
    },

    // ======================== 4. TEMA (Hafta 15–18) ========================
    {
      week: 15, themeId: 't4', duration: '6 dk', bookPages: 's. 164–177',
      title: 'Araştırma Sorusu Oluşturma, Kategorik ve Nicel Veriler',
      visualType: 'stats',
      summary: 'Kategorik ve nicel (kesikli) verileri ayırt etme, ölçütlere uygun araştırma ve anket sorusu hazırlama.',
      microBullets: [
        'Göz rengi, sevilen spor gibi niteliksel veriler KATEGORİK; okunan kitap sayısı, öğrenci sayısı gibi sayılabilen veriler NİCEL (KESİKLİ) veridir.',
        'İyi bir araştırma sorusunda amaç net olmalı, değişken belirlenebilir olmalı, veri toplanarak cevaplanabilmeli ve veride değişebilirlik bulunmalıdır.',
        'Veri toplamada yakın çevre anketleri veya TÜİK/MEB gibi resmî kaynaklar kullanılabilir.'
      ],
      infoBox: 'İki grubu karşılaştıran araştırma sorusu örneği: "6A ve 6B sınıflarındaki öğrencilerin haftalık okuduğu kitap sayıları nasıl değişmektedir?"',
      example: {
        q: '"Türkiye’nin başkenti neresidir?" sorusu bir istatistiksel araştırma sorusu mudur?',
        steps: ['Tek bir kesin cevabı vardır (Ankara).', 'Veride değişebilirlik yoktur.'],
        ans: 'Hayır, istatistiksel araştırma sorusu değildir.'
      },
      tip: 'Herkesten aynı tek cevabı alan sorular araştırma sorusu OLMAZ!',
      quiz: [
        {
          id: 'w15-q1', type: 'match',
          prompt: 'Veri örneklerini doğru veri türüyle eşleştir:',
          pairs: [
            { left: 'En sevilen meyve', right: 'Kategorik Veri' },
            { left: 'Aylık okunan kitap sayısı', right: 'Nicel (Kesikli) Veri' },
            { left: 'Tek cevaplı bilgi sorusu', right: 'Araştırma Sorusu Değil' }
          ],
          hints: ['Sayılarak bulunanlar nicel, özellik bildirenler kategoriktir.'],
          explanation: 'Meyve kategorik, kitap sayısı nicel, tek cevaplı soru araştırma sorusu değildir.'
        }
      ]
    },
    {
      week: 16, themeId: 't4', duration: '7 dk', bookPages: 's. 178–183',
      title: 'Verileri Görselleştirme: Kök-Yaprak Gösterimi',
      visualType: 'stemleaf',
      summary: 'Nicel veri setlerini küçükten büyüğe sıralayıp kök-yaprak gösterimiyle düzenleme.',
      microBullets: [
        'Kök-yaprak gösteriminde birler basamağı YAPRAĞI, diğer basamaklar KÖKÜ temsil eder.',
        'Kökler bir kez yazılır; aynı yapraklar tekrar ettiği sayı kadar yan yana yazılır.',
        'Bir basamaklı sayılar (ör. 7) için kök kısmına 0 yazılır (0 | 7).'
      ],
      infoBox: '12, 15, 15, 23 verileri → Kök 1 | Yaprak 2, 5, 5  ve  Kök 2 | Yaprak 3',
      example: {
        q: '8, 14, 19, 20, 24 verilerinde 1 kökünün yaprakları nelerdir?',
        steps: ['10’lu sayılar: 14 ve 19', 'Birler basamakları: 4 ve 9'],
        ans: '1 | 4, 9'
      },
      tip: 'Kök-yaprak oluşturmadan önce verileri mutlaka küçükten büyüğe sırala!',
      quiz: [
        {
          id: 'w16-q1', type: 'mcq',
          prompt: 'Bir kök-yaprak gösteriminde "3 | 2 5 5" satırı hangi verileri temsil eder?',
          options: ['3, 2, 5, 5', '32, 35, 35', '23, 53, 53', '3255'], correct: 1,
          hints: ['Kök onlar basamağını, her yaprak bir sayının birler basamağını gösterir.'],
          explanation: 'Kök 3 ile 2, 5 ve 5 yaprakları birleşince 32, 35 ve 35 verilerini oluşturur.'
        }
      ]
    },
    {
      week: 17, themeId: 't4', duration: '8 dk', bookPages: 's. 184–195',
      title: 'Merkezî Eğilim Ölçüleri: Ortalama, Ortanca ve Tepe Değer',
      visualType: 'stats',
      summary: 'Aritmetik ortalama, ortanca (medyan) ve tepe değer (mod) hesaplama ve en uygun ölçüyü seçme.',
      microBullets: [
        'Aritmetik Ortalama = Verilerin Toplamı ÷ Veri Sayısı (dengeli dağılımlarda en uygun).',
        'Ortanca (Medyan) = Sıralı verinin tam ortasındaki değer (uç değerler varsa en uygun!).',
        'Tepe Değer (Mod) = En sık tekrar eden değer (kategorik verilerde de kullanılabilir, birden fazla olabilir).'
      ],
      infoBox: 'Çift sayıda veri varsa ortanca, ortadaki iki sayının aritmetik ortalamasıdır.',
      example: {
        q: '10, 12, 12, 14, 52 veri setinin ortancası ve tepe değeri kaçtır?',
        steps: ['Veri zaten sıralı (5 adet): tam ortadaki 3. veri = 12 (Ortanca).', 'En çok tekrar eden = 12 (Tepe Değer).', '52 uç değer olduğu için veriyi en iyi ortanca temsil eder.'],
        ans: 'Ortanca: 12, Tepe Değer: 12'
      },
      tip: 'Veri grubunda çok büyük veya çok küçük bir UÇ DEĞER varsa aritmetik ortalama yerine ORTANCA kullan!',
      quiz: [
        {
          id: 'w17-q1', type: 'fill',
          prompt: '4, 7, 10, 12, 17 veri setinin ortancası (medyanı) kaçtır?',
          answer: '10',
          hints: ['Veriler zaten küçükten büyüğe sıralı; 5 verinin tam ortasındaki (3.) sayıyı bul.'],
          explanation: 'Tam ortadaki sayı 10’dur.'
        },
        {
          id: 'w17-q2', type: 'mcq',
          prompt: 'Uç değerlerin (aşırı büyük/küçük sayıların) bulunduğu bir veri setini temsil etmek için en uygun ölçü hangisidir?',
          options: ['Aritmetik Ortalama', 'Ortanca (Medyan)', 'Açıklık', 'Toplam'], correct: 1,
          hints: ['Uç değerler ortalamayı çok etkiler ama tam ortadaki değeri etkilemez.'],
          explanation: 'Ortanca uç değerlerden etkilenmediği için en uygun temsilcidir.'
        }
      ]
    },
    {
      week: 18, themeId: 't4', duration: '7 dk', bookPages: 's. 196–219',
      title: 'Sonuçları Yorumlama, Yanlı Sorular ve Hatalı Grafikler',
      visualType: 'stats',
      summary: 'Yönlendirici (yanlı) anket sorularını ve hatalı ölçeklendirilmiş grafikleri tespit etme.',
      microBullets: [
        'Katılımcıların cevabını yönlendiren sorular (ör. "Harika matematik dersini seviyorsunuz değil mi?") yanlıdır ve uygun anket sorusu değildir.',
        'Sütun grafiğinde dikey eksen 0’dan başlamaz veya aralıklar eşit ölçeklendirilmezse farklar olduğundan büyük/küçük görünerek yanıltıcı olur.',
        'İstatistiksel yorum yaparken verinin kaynağı ve grafik ölçeği mutlaka kontrol edilmelidir.'
      ],
      infoBox: '1. Dönem (MEB 1. Kitap) bu hafta ile tamamlanır! Tebrikler!',
      example: {
        q: '"Sağlıksız fast-food yerine sağlıklı ev yemeği yemeyi tercih edersiniz, değil mi?" sorusu uygun mudur?',
        steps: ['Soru içinde "sağlıksız" ve "sağlıklı" diyerek yönlendirme yapıyor.'],
        ans: 'Hayır, yanlı (yönlendirici) bir sorudur.'
      },
      tip: 'Bir grafiğe baktığında ilk önce dikey eksenin 0’dan başlayıp başlamadığına bak!',
      quiz: [
        {
          id: 'w18-q1', type: 'tf',
          prompt: 'Sütun grafiğinde dikey eksen uygun ölçeklendirilmezse hatalı yorumlara yol açabilir.',
          correct: true,
          hints: ['Örneğin eksen 90’dan başlarsa 92 ile 96 arasındaki küçük fark devasa görünür.'],
          explanation: 'Doğru! Yanlış ölçeklendirme görsel yanılsama oluşturur.'
        }
      ]
    },

    // ======================== 2. DÖNEM: 5., 6. VE 7. TEMALAR (Hafta 19–36) ========================
    {
      week: 19, themeId: 't5', duration: '6 dk', bookPages: '2. Kitap • 5. Tema',
      title: 'Tam Sayılar ve Sayı Doğrusunda Sıralama',
      visualType: 'integers',
      summary: 'Pozitif ve negatif tam sayıları günlük hayatla ilişkilendirme ve sıralama.',
      microBullets: [
        '0’ın sağındakiler pozitif (+), solundakiler negatif (−) tam sayılardır; 0’ın işareti yoktur.',
        'Sayı doğrusunda sağa gidildikçe sayılar büyür: −2 > −10.'
      ],
      infoBox: 'Termometre gibi düşün: −3°C, −12°C’den daha sıcaktır (−3 > −12).',
      example: { q: '−8, +2, −1, 0 sayılarını küçükten büyüğe sıralayınız.', steps: ['En soldaki en küçüktür: −8 < −1 < 0 < +2'], ans: '−8 < −1 < 0 < +2' },
      tip: 'Negatif sayılarda sıfıra yakın olan daha büyüktür!',
      quiz: [{ id: 'w19-q1', type: 'mcq', prompt: 'Aşağıdaki tam sayılardan hangisi en büyüktür?', options: ['−15', '−9', '−2', '−20'], correct: 2, hints: ['Sayı doğrusunda 0’a en yakın olan negatif sayı en büyüktür.'], explanation: '−2, diğer negatif sayılara göre sayı doğrusunda en sağdadır.' }]
    },
    {
      week: 20, themeId: 't5', duration: '6 dk', bookPages: '2. Kitap • 5. Tema',
      title: 'Mutlak Değer',
      visualType: 'integers',
      summary: 'Bir tam sayının sıfıra olan uzaklığını (mutlak değer) hesaplama.',
      microBullets: [
        'Bir sayının 0’a uzaklığına mutlak değer denir ve |a| ile gösterilir.',
        'Uzaklık negatif olamayacağından |−7| = 7 ve |+7| = 7 olur.'
      ],
      infoBox: '|−9| + |+4| = 9 + 4 = 13',
      example: { q: '|−11| − |−5| kaçtır?', steps: ['|−11| = 11, |−5| = 5', '11 − 5 = 6'], ans: '6' },
      tip: 'Mutlak değer çubukları içindeki eksiyi artıya çevirir!',
      quiz: [{ id: 'w20-q1', type: 'fill', prompt: '|−8| + |+3| işleminin sonucu kaçtır?', answer: '11', hints: ['|−8| = 8 ve |+3| = 3.'], explanation: '8 + 3 = 11.' }]
    },
    {
      week: 21, themeId: 't5', duration: '6 dk', bookPages: '2. Kitap • 5. Tema',
      title: 'Cebirsel İfadeler: Değişken, Terim ve Katsayı',
      visualType: 'algebra',
      summary: 'Sözel ifadeleri cebirsel yazma; terim, katsayı ve sabit terimi belirleme.',
      microBullets: [
        'Harfler bilinmeyen sayıyı (değişkeni) temsil eder.',
        '4x − 7 ifadesinde terimler 4x ve −7; katsayılar 4 ve −7; sabit terim −7’dir.'
      ],
      infoBox: 'Önündeki eksi (−) işareti katsayıya dahildir!',
      example: { q: '"Bir sayının 3 katının 5 fazlası" ifadesini yazınız.', steps: ['Sayı x → 3 katı 3x → 5 fazlası 3x + 5'], ans: '3x + 5' },
      tip: 'Sabit terimi söylerken önündeki işareti unutma!',
      quiz: [{ id: 'w21-q1', type: 'mcq', prompt: '5a − 9 cebirsel ifadesinin sabit terimi kaçtır?', options: ['5', '9', '−9', 'a'], correct: 2, hints: ['Yanında harf olmayan terimi işaretiyle birlikte al.'], explanation: 'Sabit terim −9’dur.' }]
    },
    {
      week: 22, themeId: 't5', duration: '6 dk', bookPages: '2. Kitap • 5. Tema',
      title: 'Cebirsel İfadelerde Değer Bulma',
      visualType: 'algebra',
      summary: 'Değişkenin yerine verilen sayısal değeri koyarak sonucu hesaplama.',
      microBullets: [
        '3x ifadesi 3 × x demektir.',
        'Değişken yerine sayı yazılırken işlem önceliğine uyulur.'
      ],
      infoBox: 'x = 4 için 2x + 7 = 2×4 + 7 = 15',
      example: { q: 'n = 6 için 4n − 5 kaçtır?', steps: ['4 × 6 − 5 = 24 − 5 = 19'], ans: '19' },
      tip: 'Harf ile sayı yan yana ise aralarında gizli çarpma vardır.',
      quiz: [{ id: 'w22-q1', type: 'fill', prompt: 'x = 5 için 3x + 4 kaçtır?', answer: '19', hints: ['3 × 5 + 4 işlemini yap.'], explanation: '15 + 4 = 19.' }]
    },
    {
      week: 23, themeId: 't5', duration: '6 dk', bookPages: '2. Kitap • 5. Tema',
      title: 'Oran: Birimli ve Birimsiz Oran',
      visualType: 'algebra',
      summary: 'İki çokluğu bölerek karşılaştırma; birimli ve birimsiz oran farkı.',
      microBullets: [
        'Aynı birimlerin oranı birimsizdir (20 cm / 50 cm = 2/5).',
        'Farklı birimlerin oranı birimlidir (120 km / 2 saat = 60 km/saat).'
      ],
      infoBox: 'Oranda ilk söylenen paya, ikinci söylenen paydaya yazılır.',
      example: { q: '10 kız, 15 erkek olan sınıfta kızların erkeklere oranı nedir?', steps: ['10 / 15 = 2 / 3'], ans: '2/3' },
      tip: 'Oran sonucunu daima en sade kesirle ifade et!',
      quiz: [{ id: 'w23-q1', type: 'tf', prompt: '90 km / 3 saat oranı birimli bir orandır.', correct: true, hints: ['km ve saat farklı birimlerdir.'], explanation: 'Doğru! Farklı birimlerin oranı birimli orandır (30 km/saat).' }]
    },
    {
      week: 24, themeId: 't6', duration: '6 dk', bookPages: '2. Kitap • 6. Tema',
      title: 'Açı Kavramı ve Eş Açılar',
      visualType: 'angles',
      summary: 'Açıyı isimlendirme, açı çeşitleri ve eş açı çizimi.',
      microBullets: [
        'Ölçüleri eşit olan açılara eş açılar denir.',
        'Dar (<90°), Dik (=90°), Geniş (90°–180°), Doğru (=180°).'
      ],
      infoBox: 'Açı isimlendirilirken köşe harfi daima ortaya yazılır: ∠ABC.',
      example: { q: 'Ölçüsü 115° olan açı hangi türdür?', steps: ['90° < 115° < 180°'], ans: 'Geniş Açı' },
      tip: 'Köşe noktası her zaman ortada!',
      quiz: [{ id: 'w24-q1', type: 'mcq', prompt: 'Ölçüsü 89° olan açı hangi tür açıdır?', options: ['Dar Açı', 'Dik Açı', 'Geniş Açı', 'Doğru Açı'], correct: 0, hints: ['90°’den küçük açılar hangi türdür?'], explanation: '89° < 90° olduğu için dar açıdır.' }]
    },
    {
      week: 25, themeId: 't6', duration: '7 dk', bookPages: '2. Kitap • 6. Tema',
      title: 'Tümler, Bütünler ve Ters Açılar',
      visualType: 'angles',
      summary: 'Tümler (90°), bütünler (180°) ve kesişen doğrulardaki ters açı ilişkileri.',
      microBullets: [
        'Tümler açıların toplamı 90°, bütünler açıların toplamı 180°’dir.',
        'Kesişen iki doğrunun karşılıklı (ters) açıları birbirine eşittir.'
      ],
      infoBox: 'Tümler = 90° − a  |  Bütünler = 180° − a',
      example: { q: '35°’lik açının tümleri ve bütünleri kaçtır?', steps: ['Tümleri: 90 − 35 = 55°', 'Bütünleri: 180 − 35 = 145°'], ans: '55° ve 145°' },
      tip: 'Tümler (kısa kelime → 90°), Bütünler (uzun kelime → 180°)!',
      quiz: [{ id: 'w25-q1', type: 'fill', prompt: '42°’lik açının tümleri kaç derecedir? (Sadece sayı yaz)', answer: '48', hints: ['90 − 42 işlemini yap.'], explanation: '90° − 42° = 48°.' }]
    },
    {
      week: 26, themeId: 't6', duration: '7 dk', bookPages: '2. Kitap • 6. Tema',
      title: 'Üçgende Yükseklik ve Alan Ölçme',
      visualType: 'area',
      summary: 'Üçgenin bir kenarına ait yüksekliği çizme ve alan hesaplama.',
      microBullets: [
        'Yükseklik, bir köşeden karşı kenara (veya uzantısına) inen dik doğru parçasıdır.',
        'Üçgenin Alanı = (Taban × Yükseklik) ÷ 2.'
      ],
      infoBox: 'A = (a × h) / 2',
      example: { q: 'Tabanı 10 cm, yüksekliği 6 cm olan üçgenin alanı kaç cm²’dir?', steps: ['(10 × 6) ÷ 2 = 30'], ans: '30 cm²' },
      tip: 'Üçgen alanında 2’ye bölmeyi asla unutma!',
      quiz: [{ id: 'w26-q1', type: 'fill', prompt: 'Tabanı 8 cm, yüksekliği 5 cm olan üçgenin alanı kaç cm²’dir?', answer: '20', hints: ['(8 × 5) ÷ 2 hesapla.'], explanation: '40 ÷ 2 = 20 cm².' }]
    },
    {
      week: 27, themeId: 't6', duration: '7 dk', bookPages: '2. Kitap • 6. Tema',
      title: 'Paralelkenarda Yükseklik ve Alan Ölçme',
      visualType: 'area',
      summary: 'Paralelkenarın alan bağıntısını oluşturma ve problemler çözme.',
      microBullets: [
        'Paralelkenarın Alanı = Taban × O tabana ait Yükseklik.',
        'Aynı paralelkenarda farklı iki kenar ve yükseklikleri çarpımı aynı alanı verir.'
      ],
      infoBox: 'A = a × h',
      example: { q: 'Tabanı 9 cm, yüksekliği 4 cm olan paralelkenarın alanı nedir?', steps: ['9 × 4 = 36'], ans: '36 cm²' },
      tip: 'Paralelkenar alanında 2’ye BÖLÜNMEZ!',
      quiz: [{ id: 'w27-q1', type: 'mcq', prompt: 'Tabanı 12 cm, yüksekliği 5 cm olan paralelkenarın alanı kaç cm²’dir?', options: ['30', '60', '34', '17'], correct: 1, hints: ['Taban ile yüksekliği çarp.'], explanation: '12 × 5 = 60 cm².' }]
    },
    {
      week: 28, themeId: 't6', duration: '6 dk', bookPages: '2. Kitap • 6. Tema',
      title: 'Alan ve Arazi Ölçme Birimleri',
      visualType: 'area',
      summary: 'm², cm², km² dönüşümleri ile ar (a), dekar (daa / dönüm) ve hektar (ha) birimleri.',
      microBullets: [
        'Alan birimleri yüzer yüzer (×100 / ÷100) büyür ve küçülür.',
        '1 ar = 100 m², 1 dekar (dönüm) = 1000 m², 1 hektar = 10.000 m².'
      ],
      infoBox: '1 ha = 10 daa = 100 a = 10.000 m²',
      example: { q: '3 dönüm (dekar) tarla kaç m²’dir?', steps: ['1 dönüm = 1000 m²', '3 × 1000 = 3000 m²'], ans: '3000 m²' },
      tip: 'Uzunlukta ×10, alanda ×100, hacimde ×1000!',
      quiz: [{ id: 'w28-q1', type: 'fill', prompt: '2 hektar kaç dekar (dönüm) eder?', answer: '20', hints: ['1 hektar = 10 dekardır.'], explanation: '2 × 10 = 20 dekar.' }]
    },
    {
      week: 29, themeId: 't6', duration: '6 dk', bookPages: '2. Kitap • 6. Tema',
      title: '6. Tema Alan ve Açı Karma Problemleri',
      visualType: 'area',
      summary: 'Birleşik şekillerin alanı ve açı problemleriyle pekiştirme.',
      microBullets: [
        'Karmaşık şekillerin alanını üçgen ve dikdörtgen/paralelkenarlara bölerek hesaplayabilirsin.',
        'Bütünler ve ters açı özelliklerini şekil üzerinde adım adım işaretle.'
      ],
      infoBox: 'Büyük şeklin alanından çıkarılan parçanın alanını çıkararak taralı alanı bulabilirsin.',
      example: { q: 'Kenarı 6 cm olan kareden alanı 10 cm² olan üçgen kesilirse kalan alan nedir?', steps: ['Kare alanı = 36 cm²', '36 − 10 = 26 cm²'], ans: '26 cm²' },
      tip: 'Şeklin üzerine verilen tüm uzunlukları yazmak çözümü yarı yarıya kolaylaştırır.',
      quiz: [{ id: 'w29-q1', type: 'mcq', prompt: 'Bütünleri 130° olan açının tümleri kaç derecedir?', options: ['50°', '40°', '60°', '30°'], correct: 1, hints: ['Önce açıyı bul: 180 − 130 = 50°.', 'Şimdi 50°’nin tümlerini bul: 90 − 50.'], explanation: 'Açı 50°, tümleri 90° − 50° = 40°.' }]
    },
    {
      week: 30, themeId: 't7', duration: '6 dk', bookPages: '2. Kitap • 7. Tema',
      title: 'Çember, Merkez, Yarıçap ve Çap',
      visualType: 'circle',
      summary: 'Çemberin temel elemanlarını tanıma ve çap–yarıçap ilişkisini kullanma.',
      microBullets: [
        'Merkezden çembere çizilen doğru parçasına yarıçap (r) denir.',
        'Merkezden geçen en uzun doğru parçasına çap (R) denir ve R = 2r.'
      ],
      infoBox: 'Yarıçapı 6 cm olan çemberin çapı 12 cm’dir.',
      example: { q: 'Çapı 18 cm olan çemberin yarıçapı kaç cm’dir?', steps: ['r = 18 ÷ 2 = 9 cm'], ans: '9 cm' },
      tip: 'Soruda verilenin çap mı yarıçap mı olduğuna mutlaka bak!',
      quiz: [{ id: 'w30-q1', type: 'fill', prompt: 'Çapı 14 cm olan çemberin yarıçapı kaç cm’dir?', answer: '7', hints: ['Yarıçap çapın yarısıdır.'], explanation: '14 ÷ 2 = 7 cm.' }]
    },
    {
      week: 31, themeId: 't7', duration: '7 dk', bookPages: '2. Kitap • 7. Tema',
      title: 'Çemberin Çevresi ve Pi (π) Sayısı',
      visualType: 'circle',
      summary: 'Çevre/çap oranının sabit (π) olduğunu keşfetme ve çember çevresi hesaplama.',
      microBullets: [
        'Tüm çemberlerde Çevre ÷ Çap = π (pi) sabittir.',
        'Çevre Formülü: Ç = 2 × π × r veya Ç = π × R.'
      ],
      infoBox: 'Soruda π = 3 veya π = 3,14 verilmesine dikkat et!',
      example: { q: 'Yarıçapı 5 cm olan çemberin çevresi kaç cm’dir? (π = 3)', steps: ['Ç = 2 × 3 × 5 = 30 cm'], ans: '30 cm' },
      tip: 'Tekerlek 1 tam tur attığında çevresi kadar yol alır!',
      quiz: [{ id: 'w31-q1', type: 'mcq', prompt: 'Yarıçapı 4 cm olan çemberin çevresi kaç cm’dir? (π = 3)', options: ['12', '24', '48', '16'], correct: 1, hints: ['Ç = 2 × π × r formülünü kullan.'], explanation: '2 × 3 × 4 = 24 cm.' }]
    },
    {
      week: 32, themeId: 't7', duration: '7 dk', bookPages: '2. Kitap • 7. Tema',
      title: 'Dikdörtgenler Prizması ve Hacim Ölçme',
      visualType: 'volume',
      summary: 'Birim küplerle hacim kavramını oluşturma ve prizma hacmi hesaplama.',
      microBullets: [
        'Bir cismin uzayda kapladığı yere hacim denir.',
        'Dikdörtgenler Prizması Hacmi = En × Boy × Yükseklik (V = a × b × c).'
      ],
      infoBox: 'Küpün hacmi = a × a × a = a³',
      example: { q: 'Ayrıtları 3 cm, 4 cm ve 5 cm olan prizmanın hacmi kaç cm³’tür?', steps: ['3 × 4 × 5 = 60 cm³'], ans: '60 cm³' },
      tip: 'Aynı birimdeki 3 ayrıtı çarptığın için sonuç birimküp (cm³) olur.',
      quiz: [{ id: 'w32-q1', type: 'fill', prompt: 'Bir ayrıtı 4 cm olan küpün hacmi kaç cm³’tür?', answer: '64', hints: ['4 × 4 × 4 işlemini yap.'], explanation: '4 × 4 × 4 = 64 cm³.' }]
    },
    {
      week: 33, themeId: 't7', duration: '6 dk', bookPages: '2. Kitap • 7. Tema',
      title: 'Hacim Ölçme Birimleri',
      visualType: 'volume',
      summary: 'm³, dm³ ve cm³ hacim birimleri arasında biner biner dönüşüm yapma.',
      microBullets: [
        'Hacim birimleri her basamakta 1000 kat değişir.',
        '1 m³ = 1000 dm³  |  1 dm³ = 1000 cm³.'
      ],
      infoBox: 'Aşağı inerken ×1000, yukarı çıkarken ÷1000!',
      example: { q: '2,5 dm³ kaç cm³’tür?', steps: ['2,5 × 1000 = 2500 cm³'], ans: '2500 cm³' },
      tip: 'Üzerindeki 3 rakamı her adımda 3 sıfır (1000) anlamına gelir!',
      quiz: [{ id: 'w33-q1', type: 'mcq', prompt: '3000 cm³ kaç dm³’tür?', options: ['0,3', '3', '30', '300'], correct: 1, hints: ['cm³’ten dm³’e çıkarken 1000’e böl.'], explanation: '3000 ÷ 1000 = 3 dm³.' }]
    },
    {
      week: 34, themeId: 't7', duration: '6 dk', bookPages: '2. Kitap • 7. Tema',
      title: 'Sıvı Ölçme Birimleri ve Hacim Köprüsü',
      visualType: 'volume',
      summary: 'Litre, mililitre dönüşümleri ve 1 dm³ = 1 L köprüsü.',
      microBullets: [
        'Sıvı ölçme temel birimi litredir (L) ve 1 L = 1000 mL’dir.',
        'Altın Köprü: 1 dm³ = 1 L ve 1 cm³ = 1 mL.'
      ],
      infoBox: 'Akvaryumun hacmini dm³ bulursan doğrudan kaç litre su alacağını bulmuş olursun!',
      example: { q: 'Ayrıtları 5 dm, 2 dm, 4 dm olan kap kaç litre su alır?', steps: ['V = 5 × 2 × 4 = 40 dm³', '40 dm³ = 40 L'], ans: '40 litre' },
      tip: '1 dm³ = 1 L eşitliğini aklına kazı!',
      quiz: [{ id: 'w34-q1', type: 'fill', prompt: '3,2 litre su kaç mililitredir?', answer: '3200', hints: ['1 L = 1000 mL olduğuna göre 3,2 × 1000 hesapla.'], explanation: '3,2 × 1000 = 3200 mL.' }]
    },
    {
      week: 35, themeId: 't7', duration: '7 dk', bookPages: 'Genel Tekrar 1',
      title: '1. Dönem Büyük Tekrar (Tema 1–4)',
      visualType: 'stats',
      summary: 'Çarpanlar, bölünebilme, deneysel olasılık, kesirler, ondalıklar ve merkezî eğilim tekrarı.',
      microBullets: [
        '1. Tema: Asal sayılar, bölünebilme (2,3,4,5,6,9,10) ve aralarında asal sayılar.',
        '2–3. Tema: Göreli sıklık, devirli ondalık, kesir-ondalık dört işlem ve uzunluk birimleri.',
        '4. Tema: Kök-yaprak gösterimi, ortalama, ortanca, tepe değer ve yanlı sorular.'
      ],
      infoBox: 'Hatalarım & Tekrar kutusundaki tüm soruları temizleyerek bu haftayı taçlandır!',
      example: { q: '5, 8, 8, 11, 28 veri grubunun tepe değeri ve ortancası nedir?', steps: ['En çok tekrar eden: 8', 'Tam ortadaki (3.) değer: 8'], ans: 'Tepe Değer: 8, Ortanca: 8' },
      tip: 'Zayıf gördüğün temayı Başarım & Lig sekmesindeki analiz raporundan kontrol et!',
      quiz: [{ id: 'w35-q1', type: 'mcq', prompt: 'Hangisi hem 2 hem 3 hem de 5 ile kalansız bölünür?', options: ['45', '50', '60', '75'], correct: 2, hints: ['Son rakamı 0 olmalı ve rakamlar toplamı 3’ün katı olmalı.'], explanation: '60 çift, son rakamı 0 ve 6+0=6 (3’ün katı).' }]
    },
    {
      week: 36, themeId: 't7', duration: '7 dk', bookPages: 'Genel Tekrar 2 • Final',
      title: 'Yıl Sonu Final Maratonu ve Mezuniyet',
      visualType: 'circle',
      summary: 'Tüm 36 haftalık 6. sınıf Matematik yolculuğunun final değerlendirmesi.',
      microBullets: [
        'Tebrikler! 36 haftalık 6. Sınıf Matematik yolculuğunun final durağına ulaştın.',
        'Cebir, açılar, alan, çember ve hacim kazanımlarını son kez pekiştirerek 7. sınıfa hazır ol!'
      ],
      infoBox: '36. haftayı tamamladığında "6. Sınıf Matematik Ustası" rozetini kazanırsın!',
      example: { q: 'Yarıçapı 3 cm olan çemberin çevresi ile tabanı 6 cm yüksekliği 4 cm olan üçgenin alanının toplamı kaçtır? (π=3)', steps: ['Çevre = 2 × 3 × 3 = 18', 'Üçgen Alanı = (6 × 4) ÷ 2 = 12', 'Toplam = 30'], ans: '30' },
      tip: 'Düzenli küçük adımlar büyük başarılar getirir — harika iş çıkardın!',
      quiz: [
        { id: 'w36-q1', type: 'mcq', prompt: 'x = 3 için 4x + 5 cebirsel ifadesinin değeri kaçtır?', options: ['12', '17', '20', '14'], correct: 1, hints: ['4 × 3 + 5 işlemini yap.'], explanation: '12 + 5 = 17.' },
        { id: 'w36-q2', type: 'tf', prompt: '1 dm³ hacmindeki bir kap tam olarak 1 litre sıvı alır.', correct: true, hints: ['Hacim–sıvı köprüsünü hatırla.'], explanation: 'Doğru! 1 dm³ = 1 L.' }
      ]
    }
  ];

  const BADGES = [
    { id: 'first-step', icon: '🌱', title: 'İlk Adım', desc: 'İlk haftanı tamamla' },
    { id: 'streak-3', icon: '🔥', title: '3 Günlük Seri', desc: '3 gün üst üste çalış' },
    { id: 'bug-hunter', icon: '🎯', title: 'Hata Avcısı', desc: 'Hata kutusundan en az 1 soruyu doğru çöz' },
    { id: 'flawless', icon: '⭐', title: 'Hatasız Hafta', desc: 'Bir haftanın mini quizini hiç hata yapmadan bitir' },
    { id: 'lab-explorer', icon: '🧪', title: 'Laboratuvar Kaşifi', desc: 'Matematik Laboratuvarını kullan' },
    { id: 'xp-300', icon: '🏆', title: 'Haftanın Şampiyonu', desc: 'Toplam 300 XP’ye ulaş' },
    { id: 'term1-master', icon: '📘', title: '1. Kitap Ustası', desc: '1. Dönem’den (Hafta 1–18) en az 5 hafta tamamla' },
    { id: 'math-master', icon: '👑', title: '6. Sınıf Ustası', desc: '36. haftayı tamamla' }
  ];

  // Haftalık Lig için örnek sınıf arkadaşları (Redis Sorted Set entegrasyonuna hazır)
  const LEAGUE_PEERS = [
    { name: 'Zeynep K.', xp: 460, streak: 6 },
    { name: 'Kerem A.', xp: 390, streak: 5 },
    { name: 'Elif N.', xp: 310, streak: 4 },
    { name: 'Mert Y.', xp: 245, streak: 3 },
    { name: 'Defne S.', xp: 170, streak: 2 },
    { name: 'Arda T.', xp: 95, streak: 1 }
  ];

  global.ASIES_MATH_36 = {
    themes: THEMES,
    weeks: WEEKS,
    badges: BADGES,
    leaguePeers: LEAGUE_PEERS
  };
})(window);
