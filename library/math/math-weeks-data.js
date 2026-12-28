/**
 * ASIES — 6. Sınıf Matematik (12–13 Yaş) 36 Haftalık MEB TYMM Müfredatı & 108 Soruluk Soru Bankası
 * Hafta 1–18: MEB 2025 TYMM 6. Sınıf Matematik 1. Kitap (224 s., 4 Tema) birebir referanslı.
 * Hafta 19–36: MEB TYMM 6. Sınıf Matematik 2. Kitap (Cebirsel Düşünme, Geometri/Alan, Çember/Hacim & Tekrar).
 * Her hafta: Mikro-öğrenme (5–8 dk), Bilgi Kutusu, Çözümlü Örnek ve 3 farklı tipte (mcq, tf, fill, match)
 * kademeli 2 ipuçlu soru içerir.
 */
(function (global) {
  'use strict';

  const THEMES = [
    { id: 't1', term: 1, badge: '1. Tema', title: 'Sayılar ve Nicelikler (1)', color: '#6F854C', weeks: [1, 5] },
    { id: 't2', term: 1, badge: '2. Tema', title: 'Veriden Olasılığa', color: '#B88B36', weeks: [6, 8] },
    { id: 't3', term: 1, badge: '3. Tema', title: 'Sayılar ve Nicelikler (2)', color: '#4E806D', weeks: [9, 14] },
    { id: 't4', term: 1, badge: '4. Tema', title: 'İstatistiksel Araştırma Süreci', color: '#786694', weeks: [15, 18] },
    { id: 't5', term: 2, badge: '5. Tema', title: 'Cebirsel Düşünme ve Oran', color: '#A66642', weeks: [19, 24] },
    { id: 't6', term: 2, badge: '6. Tema', title: 'Açılar, Çokgenler ve Alan Ölçme', color: '#4D7094', weeks: [25, 30] },
    { id: 't7', term: 2, badge: '7. Tema', title: 'Çember, Hacim ve Sıvı Ölçme', color: '#5D7D4E', weeks: [31, 36] }
  ];

  const WEEKS = [
    // ======================== 1. TEMA: SAYILAR VE NİCELİKLER (1) — 1. Kitap s. 12–59 ========================
    {
      week: 1, themeId: 't1', duration: '6 dk', bookPages: '1. Kitap • s. 14–20',
      title: 'Doğal Sayıların Çarpanları ve Bölenleri',
      summary: 'Bir doğal sayıyı iki doğal sayının çarpımı şeklinde ifade etme ve çarpan = bölen ilişkisini kavrama.',
      microBullets: [
        'Her doğal sayı iki doğal sayının çarpımı şeklinde yazılabilir; bu sayılara o sayının çarpanları denir.',
        'Bir doğal sayının çarpanları aynı zamanda o sayıyı kalansız böler (Çarpan = Bölen).',
        '0 hariç her doğal sayının en küçük çarpanı 1, en büyük çarpanı sayının kendisidir ve çarpan sayısı sınırlıdır.'
      ],
      infoBox: '15 = 1 × 15 = 3 × 5 olduğundan 15’in çarpanları (bölenleri) 1, 3, 5 ve 15’tir.',
      example: {
        q: '24 doğal sayısının tüm çarpanlarını (bölenlerini) ve toplam çarpan sayısını bulunuz.',
        steps: ['1 × 24 = 24', '2 × 12 = 24', '3 × 8 = 24', '4 × 6 = 24'],
        ans: '1, 2, 3, 4, 6, 8, 12, 24 (Toplam 8 çarpan)'
      },
      tip: 'Çarpanları 1’den başlayıp çiftler halinde yazarsan hiçbir böleni atlamazsın!',
      quiz: [
        {
          id: 'w1-q1', type: 'mcq',
          prompt: 'Aşağıdakilerden hangisi 36 sayısının bir çarpanı (böleni) DEĞİLDİR?',
          options: ['4', '6', '8', '9'], correct: 2,
          hints: ['36 sayısını seçeneklerdeki sayılara bölerek kalansız bölünmeyeni ara.', '36 ÷ 8 işleminde 4 × 8 = 32 olur, 4 kalanı kalır.'],
          explanation: '36 sayısı 4, 6 ve 9’a kalansız bölünür; 8’e bölündüğünde ise 4 kalanını verir.'
        },
        {
          id: 'w1-q2', type: 'tf',
          prompt: 'Sıfır hariç her doğal sayının en büyük çarpanı o sayının kendisidir.',
          correct: true,
          hints: ['Herhangi bir sayı için 1 × N çarpımını düşün.', 'Bir sayının kendisinden büyük bir doğal sayı böleni olabilir mi?'],
          explanation: 'Doğru! Her doğal sayı kendisine kalansız bölünür ve kendisinden büyük böleni olamaz.'
        },
        {
          id: 'w1-q3', type: 'fill',
          prompt: '18 sayısının toplam kaç tane doğal sayı çarpanı vardır? (Sayı yaz)',
          answer: '6',
          hints: ['18’in çarpan çiftlerini yaz: 1×18, 2×9, 3×6.', 'Bulduğun farklı çarpanları say: 1, 2, 3, 6, 9, 18.'],
          explanation: '18’in çarpanları {1, 2, 3, 6, 9, 18} olmak üzere toplam 6 tanedir.'
        }
      ]
    },
    {
      week: 2, themeId: 't1', duration: '6 dk', bookPages: '1. Kitap • s. 21–26',
      title: 'Doğal Sayıların Katları',
      summary: 'Sayma sayılarıyla çarparak bir doğal sayının katlarını bulma ve çarpan–kat farkını analiz etme.',
      microBullets: [
        'Bir doğal sayının sayma sayıları (1, 2, 3, 4, ...) ile çarpılmasıyla o sayının katları elde edilir.',
        'Doğal sayılar sonsuz olduğu için bir sayının katları da sonsuz tanedir.',
        'Bir doğal sayının çarpanlarının en büyüğü, katlarının ise en küçüğü sayının kendisine eşittir.'
      ],
      infoBox: '15’in katları: 15×1 = 15, 15×2 = 30, 15×3 = 45, 15×4 = 60, ... (sınırsızdır).',
      example: {
        q: 'Çarpanları 1, 2, 4, 5, 10 ve 20 olan doğal sayının 100’den küçük katlarını bulunuz.',
        steps: ['En büyük çarpan 20 olduğu için sayı 20’dir.', 'Katları: 20, 40, 60, 80'],
        ans: '20, 40, 60, 80'
      },
      tip: 'Çarpanlar sonlu (sınırlı), katlar ise sonsuz (sınırsız) sayıdadır!',
      quiz: [
        {
          id: 'w2-q1', type: 'mcq',
          prompt: '14 sayısının 60’tan büyük en küçük katı kaçtır?',
          options: ['56', '64', '70', '84'], correct: 2,
          hints: ['14’ün katlarını sırayla say: 14, 28, 42, 56...', '56’nın bir sonraki katı 56 + 14 olur.'],
          explanation: '14 × 4 = 56 (60’tan küçük), 14 × 5 = 70 (60’tan büyük en küçük kat).'
        },
        {
          id: 'w2-q2', type: 'tf',
          prompt: 'Bir doğal sayının en küçük katı ile en büyük çarpanı aynı sayıdır.',
          correct: true,
          hints: ['Örneğin 12 için en küçük kat (12×1) ve en büyük çarpanı karşılaştır.', 'Her ikisi de sayının kendisine eşit değil midir?'],
          explanation: 'Doğru! Her iki değer de o doğal sayının kendisine eşittir.'
        },
        {
          id: 'w2-q3', type: 'fill',
          prompt: '15 sayısının 40 ile 80 arasındaki katlarının en büyüğü kaçtır?',
          answer: '75',
          hints: ['15’in katlarını yaz: 15, 30, 45, 60, 75, 90.', '40 ile 80 aralığında kalan en büyük sayıyı seç.'],
          explanation: '15 × 5 = 75 sayısı 40 ile 80 arasındaki en büyük kattır.'
        }
      ]
    },
    {
      week: 3, themeId: 't1', duration: '8 dk', bookPages: '1. Kitap • s. 27–37',
      title: 'Kalansız Bölünebilme Kriterleri (2, 3, 4, 5, 6, 9, 10)',
      summary: 'Bölme işlemi yapmadan bir doğal sayının 2, 3, 4, 5, 6, 9 ve 10’a tam bölünebilirliğini inceleme.',
      microBullets: [
        '2: Birler basamağı 0, 2, 4, 6, 8 | 5: Birler basamağı 0 veya 5 | 10: Birler basamağı 0.',
        '3 ve 9: Rakamları toplamı sırasıyla 3’ün veya 9’un katı olmalıdır (9’a bölünen her sayı 3’e de bölünür).',
        '4: Son iki basamağı 00 veya 4’ün katı | 6: Hem 2’ye hem 3’e kalansız bölünmelidir.'
      ],
      infoBox: '5 basamaklı bir fiyat etiketinde 4, 5 ve 9 taksit tam çıkıyorsa sayı hem 4, hem 5, hem de 9 ile tam bölünür!',
      example: {
        q: '38.480 sayısı 2, 4, 5 ve 10 ile kalansız bölünür mü?',
        steps: ['Son basamak 0 → 2, 5 ve 10’a tam bölünür.', 'Son iki basamak 80 = 4 × 20 → 4’e de tam bölünür.'],
        ans: 'Evet; 2, 4, 5 ve 10’a tam bölünür (rakam toplamı 23 olduğu için 3 ve 9’a bölünmez).'
      },
      tip: '6 ile bölünebilmeyi test ederken önce çift mi diye bak, sonra rakamlarını topla!',
      quiz: [
        {
          id: 'w3-q1', type: 'match',
          prompt: 'Bölünebilme kriterlerini doğru açıklamalarıyla eşleştir:',
          pairs: [
            { left: '3 ile bölünebilme', right: 'Rakamları toplamı 3’ün katı' },
            { left: '4 ile bölünebilme', right: 'Son iki basamağı 4’ün katı' },
            { left: '6 ile bölünebilme', right: 'Hem 2’ye hem 3’e bölünür' }
          ],
          hints: ['4 kuralı sayının son iki basamağına bakar.', '6 = 2 × 3 olduğu için her iki kuralı da sağlamalıdır.'],
          explanation: '3 → rakam toplamı, 4 → son iki basamak, 6 → hem 2 hem 3.'
        },
        {
          id: 'w3-q2', type: 'fill',
          prompt: '34■ üç basamaklı sayısı 9 ile kalansız bölünüyorsa ■ yerine hangi rakam gelmelidir?',
          answer: '2',
          hints: ['3 + 4 + ■ toplamı 9’un katı olmalıdır.', '7’ye kaç eklersen 9 elde edersin?'],
          explanation: '3 + 4 + 2 = 9 olduğu için ■ = 2 olur.'
        },
        {
          id: 'w3-q3', type: 'mcq',
          prompt: 'Aşağıdaki sayılardan hangisi hem 3 hem de 4 ile kalansız bölünür?',
          options: ['124', '216', '318', '422'], correct: 1,
          hints: ['4’e bölünmek için son iki basamak 4’ün katı olmalı (24 ve 16 uyar).', 'Şimdi 124 ve 216’nın rakamları toplamını 3’e göre kontrol et.'],
          explanation: '216’nın rakamları toplamı 9 (3’ün katı) ve son iki basamağı 16 (4’ün katı) olduğundan ikisine de tam bölünür.'
        }
      ]
    },
    {
      week: 4, themeId: 't1', duration: '7 dk', bookPages: '1. Kitap • s. 38–48',
      title: 'Asal Sayılar, Eratosthenes Kalburu ve Asal Çarpanlar',
      summary: 'Asal sayıları Eratosthenes Kalburu ile keşfetme ve doğal sayıları asal çarpanlarına çözümleme.',
      microBullets: [
        'Sadece iki farklı doğal sayı çarpanı (1 ve kendisi) olan sayılara asal sayı denir (ör. 23 = 1 × 23).',
        'En küçük asal sayı 2’dir ve 2’den başka çift asal sayı yoktur. 1’in tek çarpanı olduğu için asal DEĞİLDİR.',
        'Bir doğal sayının çarpanlarından asal sayı olanlara asal çarpan denir.'
      ],
      infoBox: 'İlk 10 asal sayı: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29. (Eratosthenes Kalburu ile 1 elenir, 2-3-5-7’nin katları elenir.)',
      example: {
        q: '72 sayısını asal çarpanlarının çarpımı şeklinde yazınız.',
        steps: ['72 ÷ 2 = 36, 36 ÷ 2 = 18, 18 ÷ 2 = 9', '9 ÷ 3 = 3, 3 ÷ 3 = 1'],
        ans: '72 = 2³ × 3² (Asal çarpanları: 2 ve 3)'
      },
      tip: '51 (3×17) ve 91 (7×13) sayıları asal gibi görünür ama asal değildir — dikkat!',
      quiz: [
        {
          id: 'w4-q1', type: 'mcq',
          prompt: 'Aşağıdakilerden hangisi asal sayıdır?',
          options: ['1', '21', '29', '51'], correct: 2,
          hints: ['1 asal değildir; 21 ve 51 rakamları toplamından dolayı 3’e bölünür.', 'Yalnızca 1 ve kendisine bölünebilen sayıyı seç.'],
          explanation: '29’un yalnızca iki çarpanı (1 ve 29) vardır; dolayısıyla asal sayıdır.'
        },
        {
          id: 'w4-q2', type: 'tf',
          prompt: '2 sayısından başka çift asal sayı yoktur.',
          correct: true,
          hints: ['4, 6, 8 gibi diğer çift sayılar 2’ye kalansız bölünür.', 'Bu yüzden 2 dışındaki çift sayıların en az 3 çarpanı vardır.'],
          explanation: 'Doğru! 2 en küçük ve tek çift asal sayıdır.'
        },
        {
          id: 'w4-q3', type: 'mcq',
          prompt: '48 sayısının asal çarpanları aşağıdakilerden hangisidir?',
          options: ['2 ve 3', '2, 3 ve 4', '2 ve 6', '3 ve 8'], correct: 0,
          hints: ['48 = 2 × 2 × 2 × 2 × 3 şeklinde ayrılır.', '4, 6 ve 8 asal sayı olmadığı için asal çarpan olamaz.'],
          explanation: '48 = 2⁴ × 3 olduğundan asal çarpanları yalnızca 2 ve 3’tür.'
        }
      ]
    },
    {
      week: 5, themeId: 't1', duration: '7 dk', bookPages: '1. Kitap • s. 49–59',
      title: 'Ortak Kat, Ortak Bölen ve Aralarında Asal Sayılar',
      summary: 'İki doğal sayının ortak kat ve ortak bölenlerini günlük yaşam problemlerinde yorumlama ve aralarında asal sayılar.',
      microBullets: [
        'İki doğal sayının katlarından ortak olanlara ortak kat, bölenlerinden ortak olanlara ortak bölen denir.',
        'Sıfırdan farklı iki doğal sayının ortak bölenlerinin en küçüğü her zaman 1’dir.',
        'İki doğal sayının 1’den başka ortak böleni yoksa bu sayılara aralarında asal sayılar denir.'
      ],
      infoBox: '8’in bölenleri {1, 2, 4, 8} ve 21’in bölenleri {1, 3, 7, 21}. Tek ortak bölen 1 olduğu için 8 ile 21 aralarında asaldır.',
      example: {
        q: '72 cm ve 60 cm uzunluğundaki iki kumaş hiç artmayacak şekilde eşit parçalara ayrılacaktır. Bir parçanın uzunluğu cm cinsinden kaç farklı doğal sayı değeri alabilir?',
        steps: ['60 ve 72’nin ortak bölenleri: 1, 2, 3, 4, 6, 12', 'Toplam 6 farklı değer alabilir.'],
        ans: '6 farklı uzunluk (1, 2, 3, 4, 6, 12 cm)'
      },
      tip: 'Aralarında asal sayıların kendilerinin asal olması gerekmez; örneğin ardışık 8 ve 9 her zaman aralarında asaldır!',
      quiz: [
        {
          id: 'w5-q1', type: 'mcq',
          prompt: 'Aşağıdaki sayı çiftlerinden hangisi ARALARINDA ASALDIR?',
          options: ['6 ve 9', '8 ve 15', '10 ve 14', '12 ve 18'], correct: 1,
          hints: ['Çift sayı çiftleri 2’ye, 6 ve 9 ise 3’e bölünür.', '8’in bölenleri {1,2,4,8} ile 15’in bölenleri {1,3,5,15} kümesini kesiştir.'],
          explanation: '8 ve 15’in 1’den başka ortak böleni olmadığı için aralarında asaldır.'
        },
        {
          id: 'w5-q2', type: 'fill',
          prompt: 'Bir paketteki misket sayısı 80’den fazladır ve hem dörder hem altışar sayılabilmektedir. Pakette EN AZ kaç misket vardır?',
          answer: '84',
          hints: ['4 ve 6’nın ortak katları 12’nin katlarıdır: 12, 24, ..., 72, 84, 96.', '80’den büyük ilk ortak katı bul.'],
          explanation: '4 ve 6’nın ortak katlarından 80’den büyük en küçüğü 84’tür (Kitap s. 56).'
        },
        {
          id: 'w5-q3', type: 'tf',
          prompt: 'Aralarında asal olan iki sayının kendilerinin de mutlaka asal sayı olması gerekir.',
          correct: false,
          hints: ['8 ve 21 sayılarını düşün: İkisi de asal mı?', '8 = 2×4 ve 21 = 3×7 asal değil ama ortak bölenleri sadece 1!'],
          explanation: 'Yanlış! 8 ve 21 asal olmadıkları halde 1’den başka ortak bölenleri olmadığı için aralarında asaldır.'
        }
      ]
    },

    // ======================== 2. TEMA: VERİDEN OLASILIĞA — 1. Kitap s. 60–83 ========================
    {
      week: 6, themeId: 't2', duration: '6 dk', bookPages: '1. Kitap • s. 60–65',
      title: 'Olasılık Spektrumu, Deney, Çıktı ve Olay',
      summary: 'İmkânsız (0) ile Kesin (1) arasında olasılık spektrumunda tahmin yapma; deney, çıktı ve olay kavramları.',
      microBullets: [
        'Olası sonuçları iyi belirlenmiş, tekrarlanabilir ve her tekrarda tek bir sonuç veren işlemlere deney denir.',
        'Bir deneyin olası sonuçlarının her birine çıktı (ör. madenî parada yazı, tura), bir ya da birden fazla duruma olay denir.',
        'Olasılık spektrumu 0 (İmkânsız) ile 1 (Kesin) arasındadır; bir olayın olasılığı 0’dan küçük veya 1’den büyük olamaz.'
      ],
      infoBox: 'Zar atma deneyinde çıktılar {1, 2, 3, 4, 5, 6}’dır. Üst yüze çift sayı gelmesi bir olaydır.',
      example: {
        q: 'Rastgele seçilen bir doğal sayının aynı anda hem tek hem çift sayı olma olasılığı olasılık spektrumunda nerededir?',
        steps: ['Hiçbir doğal sayı hem tek hem çift olamaz.', 'Gerçekleşmesi mümkün değildir.'],
        ans: '0 (İmkânsız Olay)'
      },
      tip: 'Deney = İşlem, Çıktı = Her tekil sonuç, Olay = Beklediğimiz/incelediğimiz durum.',
      quiz: [
        {
          id: 'w6-q1', type: 'match',
          prompt: 'Olasılık kavramlarını doğru açıklamalarıyla eşleştir:',
          pairs: [
            { left: 'Deney', right: 'Tekrarlanabilir gözlem işlemi' },
            { left: 'Çıktı', right: 'Deneyin olası her bir sonucu' },
            { left: 'İmkânsız Olay', right: 'Olasılık değeri 0 olan olay' }
          ],
          hints: ['Para atmak bir deneydir; yazı veya tura gelmesi çıktıdır.'],
          explanation: 'Deney gözlem işlemi, çıktı tekil sonuç, imkânsız olay ise 0 olasılıklıdır.'
        },
        {
          id: 'w6-q2', type: 'tf',
          prompt: 'Bir olayın olasılık değeri %120 veya 1,3 olabilir.',
          correct: false,
          hints: ['Olasılık spektrumunun en sağındaki değer nedir?', 'Kesin olayın olasılığı 1 (%100)’dir; daha büyük olabilir mi?'],
          explanation: 'Yanlış! Olasılık değeri her zaman 0 ile 1 (%0 ile %100) arasındadır.'
        },
        {
          id: 'w6-q3', type: 'mcq',
          prompt: 'Bir madenî para havaya atılıyor. Bu deneyin çıktıları nelerdir?',
          options: ['1, 2, 3, 4, 5, 6', 'Yazı ve Tura', 'Sadece Tura', 'Mavi ve Kırmızı'], correct: 1,
          hints: ['Madenî paranın iki yüzünü düşün.'],
          explanation: 'Madenî para atma deneyinin olası sonuçları (çıktıları) yazı ve turadır.'
        }
      ]
    },
    {
      week: 7, themeId: 't2', duration: '7 dk', bookPages: '1. Kitap • s. 66–75',
      title: 'Göreli Sıklık ve Deneysel Olasılık',
      summary: 'Tekrarlanan deneylerden çetele/nokta grafiğiyle göreli sıklık ve deneysel olasılık hesaplama.',
      microBullets: [
        'Bir olayın gerçekleşme sayısının toplam deney sayısının kaçta kaçı olduğunu gösteren kesre göreli sıklık denir.',
        'Bir deneyin birçok kez tekrarlanması sonucu verilere dayanarak bulunan olasılığa deneysel olasılık denir.',
        'Bir deneyde bir olayın göreli sıklığı, o olayın deneysel olasılık değerine eşittir.'
      ],
      infoBox: 'Deneysel Olasılık (Göreli Sıklık) = (Olayın Gerçekleşme Sıklığı) / (Toplam Deney Sayısı)',
      example: {
        q: 'Bir sayı küpü 200 kez atılıyor. Üst yüze 1 sayısı 28 kez, 2 sayısı 40 kez geliyor. 1 ve 2’nin deneysel olasılığı nedir?',
        steps: ['1 için: 28 / 200 = 14 / 100 = %14 = 0,14', '2 için: 40 / 200 = 20 / 100 = %20 = 0,20'],
        ans: '1 için %14 (0,14), 2 için %20 (0,20) — (Kitap s. 81)'
      },
      tip: 'Deneysel olasılık kesir (28/200), ondalık (0,14) veya yüzde (%14) biçiminde gösterilebilir!',
      quiz: [
        {
          id: 'w7-q1', type: 'mcq',
          prompt: 'Bir madenî para 50 kez atıldığında 27 kez tura geliyor. Tura gelmesinin deneysel olasılığı nedir?',
          options: ['23/50', '27/50', '27/23', '1/27'], correct: 1,
          hints: ['İstenen gerçekleşme sayısını paya, toplam deney sayısını paydaya yaz.', '27 kez tura, toplam 50 deney.'],
          explanation: 'Göreli sıklık = 27 / 50 = deneysel olasılık.'
        },
        {
          id: 'w7-q2', type: 'fill',
          prompt: 'Bir zar 25 kez atıldığında 5 kez "6" gelmiştir. 6 gelmesinin göreli sıklığı ondalık olarak kaçtır? (Örn: 0,2)',
          answer: '0,2',
          hints: ['Kesir olarak 5/25 = 1/5 yaz.', 'Paydayı 10 yapmak için 2 ile genişlet: 2/10.'],
          explanation: '5/25 = 1/5 = 2/10 = 0,2.'
        },
        {
          id: 'w7-q3', type: 'tf',
          prompt: 'Deneysel olasılık sadece kesirle ifade edilir; yüzde (%) veya ondalık gösterimle yazılamaz.',
          correct: false,
          hints: ['Örneğin 1/4 kesrini 0,25 veya %25 diye yazamaz mıyız?'],
          explanation: 'Yanlış! Göreli sıklık kesir, ondalık gösterim veya yüzde biçiminde ifade edilebilir.'
        }
      ]
    },
    {
      week: 8, themeId: 't2', duration: '6 dk', bookPages: '1. Kitap • s. 76–83',
      title: 'Gözleme Dayalı Tahmin ve Deney Karşılaştırması',
      summary: 'Deney tekrar sayısı arttıkça göreli sıklığın davranışını yorumlama ve olasılık tahminlerini doğrulama.',
      microBullets: [
        'İki arkadaş aynı deneyi az sayıda yaptığında sonuçları farklı çıkabilir; deney sayısı arttıkça tahminler kararlı hale gelir.',
        'Kavanozdan geri koymalı çekimlerde her renk boncuğun çekilme sıklığı çetele ve nokta grafiği ile izlenir.',
        'Deney sonuçları olasılık spektrumundaki ön tahminle karşılaştırılır ve nedenleri tartışılır.'
      ],
      infoBox: 'Atölyeler sekmesindeki Deneysel Olasılık Simülatörü ile 50–100 atış yapıp göreli sıklığın nasıl dengelendiğini gözlemle!',
      example: {
        q: 'Bir torbadan rastgele çekilen topun renk olasılıkları: Kırmızı 1/20, Beyaz 1/3, Yeşil 1/4, Siyah 1/5’tir. Deney en az kaç kez yapılmıştır?',
        steps: ['Paydalar 20, 3, 4 ve 5’tir.', 'Hepsinin ortak katı olan en küçük sayı: 60'],
        ans: 'En az 60 kez tekrarlanmıştır (Kitap s. 83).'
      },
      tip: 'Deney sayısı arttıkça rastlantısal sapmalar azalır ve deneysel olasılık gerçeğe yaklaşır.',
      quiz: [
        {
          id: 'w8-q1', type: 'mcq',
          prompt: 'Bir torbada 2 sarı, 6 yeşil, 2 mor özdeş bilye vardır. Çekilen bilyenin hangi renkte olma olasılığı en fazladır?',
          options: ['Sarı', 'Yeşil', 'Mor', 'Hepsi eşit'], correct: 1,
          hints: ['Torbada sayısı en fazla olan rengin çıkma sıklığı en yüksek olur.'],
          explanation: '6 yeşil bilye diğerlerinden fazla olduğu için yeşil gelme olasılığı en yüksektir.'
        },
        {
          id: 'w8-q2', type: 'fill',
          prompt: '20 öğrencilik bir sınıfta 5 öğrencinin göz rengi eladır. Rastgele seçilen bir öğrencinin ela gözlü olma deneysel olasılığı yüzde kaçtır? (Sadece sayı yaz)',
          answer: '25',
          hints: ['Kesir: 5 / 20 = 1 / 4.', '1/4 kesrini 25 ile genişletirsen 25/100 olur.'],
          explanation: '5/20 = 25/100 = %25 (Kitap s. 82).'
        },
        {
          id: 'w8-q3', type: 'tf',
          prompt: 'Bir deneyde tekrar sayısı artırıldığında deneysel olasılık tahminimiz daha güvenilir hale gelir.',
          correct: true,
          hints: ['10 atış mı yoksa 200 atış mı gerçeğe daha yakın sonuç verir?'],
          explanation: 'Doğru! Deney tekrar sayısı arttıkça göreli sıklık gerçek olasılığa yaklaşır.'
        }
      ]
    },

    // ======================== 3. TEMA: SAYILAR VE NİCELİKLER (2) — 1. Kitap s. 84–163 ========================
    {
      week: 9, themeId: 't3', duration: '7 dk', bookPages: '1. Kitap • s. 86–96',
      title: 'Ondalık Gösterimlerde Basamak Değeri ve Yuvarlama',
      summary: 'Ondalık gösterimlerin ondalık kısmını paydası 10, 100, 1000 olan kesir toplamıyla çözümleme ve yuvarlama.',
      microBullets: [
        'Virgülden sonraki basamaklar: onda birler (1/10 = 0,1), yüzde birler (1/100 = 0,01), binde birler (1/1000 = 0,001).',
        'Bir ondalık gösterimin ondalık kısmı paydası 10, 100, 1000 olan kesirlerin toplamı biçiminde çözümlenir.',
        'Yuvarlamada hedef basamağın sağındaki rakam 5 veya büyükse basamak 1 artırılır; 5’ten küçükse aynı kalır, sağdakiler atılır.'
      ],
      infoBox: '0,47 = 4/10 + 7/100 = 4 × 0,1 + 7 × 0,01. Yuvarlama: 0,86 onda birler basamağına yuvarlanınca 0,9 olur.',
      example: {
        q: 'Elmanın kilogram fiyatı 4×10 + 5×1 + 6×(1/10) + 4×(1/100) TL ise ondalık gösterimi nedir?',
        steps: ['Onlar: 4, Birler: 5 → Tam kısım 45', 'Onda birler: 6, Yüzde birler: 4 → Ondalık kısım 64'],
        ans: '45,64 TL (Kitap s. 159)'
      },
      tip: 'Eksik olan bir basamağın yerine çözümlemede 0 yazmayı unutma (ör. 3×1 + 5×0,01 = 3,05)!',
      quiz: [
        {
          id: 'w9-q1', type: 'mcq',
          prompt: '8,347 ondalık gösteriminin yüzde birler basamağına yuvarlanmış hali nedir?',
          options: ['8,3', '8,34', '8,35', '8,4'], correct: 2,
          hints: ['Yüzde birler basamağındaki rakam 4’tür.', '4’ün sağındaki binde birler rakamı 7’dir (7 ≥ 5).'],
          explanation: 'Sağındaki rakam 7 ≥ 5 olduğundan 4 bir artar ve sonuç 8,35 olur.'
        },
        {
          id: 'w9-q2', type: 'fill',
          prompt: '3×10 + 9×1 + 2×(1/10) + 5×(1/100) çözümlenmiş sayının ondalık gösterimi nedir?',
          answer: '39,25',
          hints: ['Tam kısım: 3×10 + 9×1 = 39.', 'Ondalık kısım: onda birler 2, yüzde birler 5.'],
          explanation: '39 tam yüzde 25 → 39,25 (Kitap s. 159).'
        },
        {
          id: 'w9-q3', type: 'tf',
          prompt: '4,29 ondalık gösteriminde 9 rakamının basamak değeri 0,9’dur.',
          correct: false,
          hints: ['9 virgülden sonraki kaçıncı basamaktadır?', 'İkinci basamak yüzde birlerdir: 9 × 0,01.'],
          explanation: 'Yanlış! 9 yüzde birler basamağındadır, dolayısıyla basamak değeri 0,09’dur.'
        }
      ]
    },
    {
      week: 10, themeId: 't3', duration: '7 dk', bookPages: '1. Kitap • s. 97–106',
      title: 'Kesir–Bölme İlişkisi ve Devirli Ondalık Gösterimler',
      summary: 'Payı paydaya bölerek ondalık gösterim elde etme; sonlu ve devirli ondalık gösterimler.',
      microBullets: [
        'Bir kesrin ondalık gösterimini bulmanın bir diğer yolu payın paydaya bölünmesidir (a/b = a ÷ b).',
        'Paydası 10, 100 ve 1000 olacak şekilde genişletilemeyen kesirlerde ondalık kısımda belirli sayılar sürekli tekrar eder.',
        'Tekrar eden rakamların üzerine çizgi konularak devirli ondalık gösterim yazılır: 0,1666... = 0,16̄.'
      ],
      infoBox: 'Sonlu ondalık: 3/4 = 0,75  |  Devirli ondalık: 2/3 = 0,666... = 0,6̄  |  1/6 = 0,1666... = 0,16̄',
      example: {
        q: '5/6 kesrini payı paydaya bölerek ondalık gösterim biçiminde yazınız.',
        steps: ['5 ÷ 6 = 0,8333...', '8’den sonraki 3 rakamı sonsuza kadar tekrar eder.'],
        ans: '0,83̄ (Devirli ondalık gösterim)'
      },
      tip: 'Devir çizgisi sadece tekrar eden rakam veya rakam öbeğinin üzerine konur!',
      quiz: [
        {
          id: 'w10-q1', type: 'mcq',
          prompt: '1/3 kesrinin ondalık gösterimi aşağıdakilerden hangisidir?',
          options: ['0,3', '0,3̄ (0,333...)', '0,13', '3,1'], correct: 1,
          hints: ['1’i 3’e böldüğünde bölümde hangi rakam sürekli tekrar eder?', '10 ÷ 3 = 3, kalan 1 döngüsü hep sürer.'],
          explanation: '1 ÷ 3 = 0,333... yani devirli ondalık 0,3̄ olur.'
        },
        {
          id: 'w10-q2', type: 'tf',
          prompt: '3/8 kesri sonlu ondalık gösterime sahiptir (0,375).',
          correct: true,
          hints: ['8 × 125 = 1000 olduğundan payda 1000 yapılabilir mi?', '3 ÷ 8 bölme işlemini de kontrol edebilirsin.'],
          explanation: 'Doğru! 3/8 = 375/1000 = 0,375 sonlu ondalık gösterimdir.'
        },
        {
          id: 'w10-q3', type: 'fill',
          prompt: '7/5 kesrinin ondalık gösterimi nedir?',
          answer: '1,4',
          hints: ['7’yi 5’e böl veya kesri 2 ile genişlet (14/10).'],
          explanation: '7 ÷ 5 = 14/10 = 1,4.'
        }
      ]
    },
    {
      week: 11, themeId: 't3', duration: '7 dk', bookPages: '1. Kitap • s. 107–118',
      title: 'Kesirlerle Toplama–Çıkarma ve 7 Adımlı Problem Çözme',
      summary: 'Eş büyüklükteki birim kesirlerle (payda eşitleyerek) toplama–çıkarma ve 7 adımlı gerçek yaşam problemleri.',
      microBullets: [
        'Kesirlerde toplama ve çıkarma işlemleri eş büyüklükteki birim kesirlerle (eşit paydalarla) mümkündür.',
        'Tam sayılı kesirlerle işlem yaparken önce bileşik kesre dönüştürmek hata riskini azaltır; doğal sayının paydası 1’dir.',
        'Problem Çözme Stratejisi: Sayıları/ilişkiyi belirle → Matematiksel gösterime dök → Tahmin et → Stratejiyi uygula → Kontrol et.'
      ],
      infoBox: 'Paydalar eşitlendikten sonra yalnızca paylar toplanır veya çıkarılır; ortak payda sonucun paydasına aynen yazılır.',
      example: {
        q: '1 1/2 + 2/3 işleminin sonucunu bileşik kesre çevirerek bulunuz.',
        steps: ['1 1/2 = 3/2', 'Ortak payda 6: 3/2 = 9/6 ve 2/3 = 4/6', '9/6 + 4/6 = 13/6 = 2 1/6'],
        ans: '13/6 (veya 2 1/6)'
      },
      tip: 'Toplama ve çıkarmada paydaları ASLA toplama ya da çıkarma!',
      quiz: [
        {
          id: 'w11-q1', type: 'mcq',
          prompt: '2/3 − 1/4 işleminin sonucu kaçtır?',
          options: ['1/1', '5/12', '1/12', '11/12'], correct: 1,
          hints: ['3 ve 4’ün ortak katı 12’dir.', '8/12 − 3/12 işlemini yap.'],
          explanation: '8/12 − 3/12 = 5/12.'
        },
        {
          id: 'w11-q2', type: 'fill',
          prompt: '120 tavuğun 2/5’i beyazdır. Çiftlikte kaç tane beyaz tavuk vardır?',
          answer: '48',
          hints: ['120’yi 5 eşit parçaya böl (120 ÷ 5 = 24).', 'Sonra 2 parçasını al (24 × 2).'],
          explanation: '120 × (2/5) = 48 beyaz tavuk (Kitap s. 87).'
        },
        {
          id: 'w11-q3', type: 'tf',
          prompt: 'Kesirlerle toplama yaparken paylar kendi arasında, paydalar da kendi arasında toplanır.',
          correct: false,
          hints: ['Payda bütünün kaç eş parçaya bölündüğünü gösterir, değişir mi?'],
          explanation: 'Yanlış! Paydalar eşitlendikten sonra sadece paylar toplanır, ortak payda aynen kalır.'
        }
      ]
    },
    {
      week: 12, themeId: 't3', duration: '8 dk', bookPages: '1. Kitap • s. 119–128',
      title: 'Kesirlerle Çarpma ve Bölme İşlemleri',
      summary: 'Kesirlerde çarpma–bölme algoritmaları ve 1’den küçük kesirle çarpma/bölmenin sonuca etkisi.',
      microBullets: [
        'İki kesir çarpılırken paylar çarpımı paya, paydalar çarpımı paydaya yazılır; tam sayılı kesirler önce bileşik kesre çevrilir.',
        'Bir doğal sayı 1’den küçük bir kesirle çarpıldığında sonuç o doğal sayıdan KÜÇÜK olur.',
        'Bir kesri başka bir kesre bölerken birinci kesir aynen kalır, ikinci kesir ters çevrilip çarpılır (veya paydalar eşitlenip paylar bölünür).'
      ],
      infoBox: '(a/b) × (c/d) = (a×c)/(b×d)  |  (a/b) ÷ (c/d) = (a/b) × (d/c)',
      example: {
        q: '12 litre süt, 3/4 litrelik şişelere paylaştırılırsa kaç şişe dolar?',
        steps: ['12 ÷ (3/4) = (12/1) × (4/3)', '48 / 3 = 16'],
        ans: '16 şişe'
      },
      tip: 'Çapraz sadeleştirmeyi kullanırsan büyük sayılarla uğraşmadan hızlı ve hatasız çarparsın!',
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
          prompt: 'Bir doğal sayı 1’den küçük bir kesirle çarpıldığında sonuç başlangıçtaki doğal sayıdan küçük olur.',
          correct: true,
          hints: ['Örneğin 20 × (1/2) işleminin sonucunu 20 ile karşılaştır.'],
          explanation: 'Doğru! 20 × (1/2) = 10 < 20 (Kitap s. 118).'
        },
        {
          id: 'w12-q3', type: 'fill',
          prompt: '(3/4) × (8/9) işleminin en sade sonucu nedir? (Örn: 2/3)',
          answer: '2/3',
          hints: ['Payları çarp (24), paydaları çarp (36).', '24/36 kesrini 12 ile sadeleştir.'],
          explanation: '24/36 = 2/3.'
        }
      ]
    },
    {
      week: 13, themeId: 't3', duration: '8 dk', bookPages: '1. Kitap • s. 129–151',
      title: 'Ondalık Gösterimlerle Dört İşlem ve 10-100-1000 Kısa Yolları',
      summary: 'Ondalık sayılarla toplama, çıkarma, çarpma, bölme ve 10, 100, 1000 ile kısa yoldan işlemler.',
      microBullets: [
        'Toplama/Çıkarma: Virgüller aynı hizaya yazılır, eksik basamaklara sağdan 0 eklenir.',
        'Çarpma: Virgülsüz çarpılır; çarpanlardaki virgül sonrası toplam basamak sayısı kadar sağdan sola virgül ayrılır.',
        '10, 100, 1000 ile kısa yoldan çarpmada virgül 1, 2, 3 basamak SAĞA; bölmede ise SOLA kaydırılır.'
      ],
      infoBox: '1’den küçük bir ondalık sayı ile çarpma sayıyı küçültür; 1’den küçük bir ondalık sayıya bölme ise sayıyı BÜYÜTÜR!',
      example: {
        q: '2,45 × 3,7 işlemini hesaplayınız.',
        steps: ['245 × 37 = 9065', 'Toplam ondalık basamak: 2 + 1 = 3 → Sağdan 3 basamak ayır: 9,065'],
        ans: '9,065 (Kitap s. 135)'
      },
      tip: 'Ondalık bölmede hem bölüneni hem böleni aynı sayıda 10 ile çarpıp virgülü yok etmek işlemi süper kolaylaştırır!',
      quiz: [
        {
          id: 'w13-q1', type: 'mcq',
          prompt: '0,6 × 0,4 işleminin sonucu kaçtır?',
          options: ['2,4', '0,24', '0,024', '24'], correct: 1,
          hints: ['6 × 4 = 24 bulunur.', 'Çarpanlarda toplam 2 ondalık basamak olduğu için sağdan 2 basamak kaydır.'],
          explanation: 'Sağdan sola 2 basamak kaydırılınca 0,24 elde edilir.'
        },
        {
          id: 'w13-q2', type: 'fill',
          prompt: '4,5 ÷ 0,5 işleminin sonucu kaçtır?',
          answer: '9',
          hints: ['Her iki sayıyı 10 ile genişletirsen virgüller kalkar.', '45 ÷ 5 işlemini hesapla.'],
          explanation: '4,5 ÷ 0,5 = 45 ÷ 5 = 9.'
        },
        {
          id: 'w13-q3', type: 'tf',
          prompt: 'Bir doğal sayı 0,5 gibi 1’den küçük bir ondalık sayıya bölündüğünde sonuç başlangıçtaki sayıdan BÜYÜK olur.',
          correct: true,
          hints: ['Örneğin 10 ÷ 0,5 işlemini düşün (10’un içinde kaç tane yarım vardır?).'],
          explanation: 'Doğru! 10 ÷ 0,5 = 20 > 10 (Kitap s. 139).'
        }
      ]
    },
    {
      week: 14, themeId: 't3', duration: '7 dk', bookPages: '1. Kitap • s. 152–163',
      title: 'Uzunluk Ölçme Birimleri ve Dönüşümler',
      summary: 'Temel birim metre (m), ast katları (dm, cm, mm) ve üst katları (dam, hm, km) arası dönüşümler.',
      microBullets: [
        'Uzunluk ölçme temel birimi metredir (m). Üst katları dam, hm, km; ast katları dm, cm, mm’dir.',
        'Üst basamaktan alt basamağa inerken her adımda 10 ile çarpılır.',
        'Alt basamaktan üst basamağa çıkarken her adımda 10’a bölünür.'
      ],
      infoBox: '1 m = 10 dm = 100 cm = 1000 mm  |  1 km = 1000 m  |  1 m = 0,001 km',
      example: {
        q: 'Etkileşimli tahtanın genişliği 1,44 metredir. Bu uzunluk kaç santimetredir?',
        steps: ['Metreden santimetreye 2 basamak aşağı inilir (× 100).', '1,44 × 100 = 144 cm'],
        ans: '144 cm (Kitap s. 158)'
      },
      tip: 'Sıralamayı unutma: km — hm — dam — m — dm — cm — mm!',
      quiz: [
        {
          id: 'w14-q1', type: 'fill',
          prompt: '3,5 metre kaç santimetredir? (Sadece sayı yaz)',
          answer: '350',
          hints: ['Metreden santimetreye 2 basamak aşağı inilir (× 100).', '3,5 sayısında virgülü 2 basamak sağa kaydır.'],
          explanation: '3,5 × 100 = 350 cm.'
        },
        {
          id: 'w14-q2', type: 'mcq',
          prompt: '4500 mm kaç metredir?',
          options: ['45 m', '4,5 m', '0,45 m', '450 m'], correct: 1,
          hints: ['mm → cm → dm → m toplam 3 basamak yukarı çıkılır.', '4500 sayısını 1000’e böl.'],
          explanation: '4500 ÷ 1000 = 4,5 m.'
        },
        {
          id: 'w14-q3', type: 'match',
          prompt: 'Eşit uzunlukları birbiriyle eşleştir:',
          pairs: [
            { left: '1 kilometre', right: '1000 metre' },
            { left: '250 santimetre', right: '2,5 metre' },
            { left: '1800 milimetre', right: '180 santimetre' }
          ],
          hints: ['1 km = 1000 m ve 1 cm = 10 mm’dir (Kitap s. 158).'],
          explanation: '1 km = 1000 m, 250 cm = 2,5 m, 1800 mm = 180 cm.'
        }
      ]
    },

    // ======================== 4. TEMA: İSTATİSTİKSEL ARAŞTIRMA SÜRECİ — 1. Kitap s. 164–219 ========================
    {
      week: 15, themeId: 't4', duration: '6 dk', bookPages: '1. Kitap • s. 164–177',
      title: 'Araştırma Sorusu Oluşturma, Kategorik ve Nicel Veriler',
      summary: 'Kategorik ve nicel (kesikli) verileri ayırt etme, 4 ölçüte uygun araştırma ve anket sorusu planlama.',
      microBullets: [
        'Göz rengi, saç rengi, cinsiyet gibi niteliksel veriler KATEGORİK; nüfus, okunan kitap sayısı gibi sayılabilen veriler NİCEL (KESİKLİ) veridir.',
        'Araştırma sorusu 4 ölçütü sağlamalıdır: Net amaç, belirlenebilir değişkenler, veri toplanarak cevaplanabilirlik ve veride değişebilirlik.',
        'İki veya daha fazla grubu karşılaştıran araştırma soruları kurulabilir; veriye yakın çevreden veya MEB/TÜİK gibi resmî kanallardan ulaşılır.'
      ],
      infoBox: 'Birden fazla veri grubunu karşılaştırma sorusu: "6A ve 6B sınıfı öğrencilerinin haftalık kitap okuma sayıları nasıl farklılık gösterir?"',
      example: {
        q: '"Okulumuzda sınıflara göre uzun boylu öğrenci sayısı kaçtır?" sorusu neden uygun bir araştırma sorusu değildir?',
        steps: ['"Uzun boylu" ifadesi kişiden kişiye değişen belirsiz bir kavramdır.', 'Değişken net ölçütlerle belirlenebilir olmalıdır.'],
        ans: 'Amaç ve değişken net olmadığı için uygun araştırma sorusu değildir (Kitap s. 172).'
      },
      tip: 'Herkesten aynı tek cevabı alan veya belirsiz ("uzun, güzel") sıfatlar içeren sorular istatistiksel araştırma sorusu olmaz!',
      quiz: [
        {
          id: 'w15-q1', type: 'match',
          prompt: 'Veri ve soru örneklerini doğru sınıflarıyla eşleştir:',
          pairs: [
            { left: 'En sevilen meyve türü', right: 'Kategorik Veri' },
            { left: 'Aylık okunan kitap sayısı', right: 'Nicel (Kesikli) Veri' },
            { left: 'Tek cevaplı bilgi sorusu', right: 'Araştırma Sorusu Değil' }
          ],
          hints: ['Sayılarak elde edilenler nicel (kesikli), nitelik bildirenler kategoriktir.'],
          explanation: 'Meyve türü kategorik, kitap sayısı nicel, tek cevaplı soru ise araştırma sorusu değildir.'
        },
        {
          id: 'w15-q2', type: 'tf',
          prompt: 'Bir istatistiksel araştırma sorusunda elde edilecek verilerin kişiden kişiye değişebilirlik göstermesi gerekir.',
          correct: true,
          hints: ['Araştırma sorusunun 4 temel ölçütünden birini hatırla (Kitap s. 172).'],
          explanation: 'Doğru! Veride değişebilirlik yoksa araştırma yapılmasına gerek kalmaz.'
        },
        {
          id: 'w15-q3', type: 'mcq',
          prompt: 'Aşağıdakilerden hangisi iki grubu karşılaştırmayı gerektiren geçerli bir araştırma sorusudur?',
          options: [
            'Türkiye’nin en yüksek dağı hangisidir?',
            '6A ve 6B öğrencilerinin en sevdiği spor dalları nelerdir?',
            'Sınıfımızdaki en güzel resim hangisidir?',
            '1 saat kaç dakikadır?'
          ], correct: 1,
          hints: ['İki ayrı sınıfı karşılaştıran, net ve veriyle cevaplanabilir soruyu bul.'],
          explanation: '6A ve 6B sınıflarının spor tercihleri veri toplanarak karşılaştırılabilir net bir araştırma sorusudur.'
        }
      ]
    },
    {
      week: 16, themeId: 't4', duration: '7 dk', bookPages: '1. Kitap • s. 178–183',
      title: 'Verileri Görselleştirme: Kök-Yaprak Gösterimi',
      summary: 'Nicel veri setlerini küçükten büyüğe sıralayıp kök ve yaprak kısımlarına ayırarak tablo oluşturma.',
      microBullets: [
        'Kök-yaprak gösteriminde birler basamağı YAPRAĞI, birler basamağı dışındaki basamaklar KÖKÜ temsil eder.',
        'Kökler bir kez yazılırken aynı yapraklar veri setinde tekrar ettiği sayı kadar yan yana yazılır.',
        'Bir basamaklı doğal sayılar için kök kısmına 0 yazılır; yaprağı bulunmayan boş kökler de sıraya dahil edilebilir.'
      ],
      infoBox: '12, 15, 15, 20, 20, 34 verileri → Kök 1 | 2 5 5,  Kök 2 | 0 0,  Kök 3 | 4',
      example: {
        q: '7 | 0 0 2 4 4 8 8   ve   8 | 0 2 2 2 6 6 kök-yaprak gösteriminde en küçük değer ve 80’li verilerin adedi nedir?',
        steps: ['7 kökü ve 0 yaprağı → En küçük değer 70.', '8 kökünde 0, 2, 2, 2, 6, 6 olmak üzere 6 yaprak vardır.'],
        ans: 'En küçük: 70, 80’li veri adedi: 6 (Kitap s. 218)'
      },
      tip: 'Yaprakları yazmadan önce tüm veri setini küçükten büyüğe sıralamayı sakın unutma!',
      quiz: [
        {
          id: 'w16-q1', type: 'mcq',
          prompt: 'Bir kök-yaprak gösteriminde "3 | 2 5 5" satırı hangi verileri temsil eder?',
          options: ['3, 2, 5, 5', '32, 35, 35', '23, 53, 53', '3255'], correct: 1,
          hints: ['Kök onlar basamağını, her yaprak ise bir verinin birler basamağını gösterir.'],
          explanation: 'Kök 3 ile 2, 5 ve 5 yaprakları birleşince 32, 35 ve 35 verilerini oluşturur.'
        },
        {
          id: 'w16-q2', type: 'fill',
          prompt: '5, 14, 18, 22 veri setini kök-yaprak gösteriminde yazarken "5" sayısı için KÖK kısmına hangi rakam yazılır?',
          answer: '0',
          hints: ['Tek basamaklı doğal sayıların onlar basamağında hangi rakam vardır?'],
          explanation: 'Bir basamaklı sayılar için kök kısmına 0 yazılır (0 | 5) — Kitap s. 181.'
        },
        {
          id: 'w16-q3', type: 'tf',
          prompt: 'Kök-yaprak gösteriminde aynı sayı veri setinde 3 kez geçiyorsa yaprak kısmına sadece 1 kez yazılır.',
          correct: false,
          hints: ['Veri sayısı ile yaprak sayısı aynı olmalıdır.'],
          explanation: 'Yanlış! Kök bir kez yazılır ama tekrar eden yapraklar tekrar ettiği sayı kadar yazılır.'
        }
      ]
    },
    {
      week: 17, themeId: 't4', duration: '8 dk', bookPages: '1. Kitap • s. 184–195',
      title: 'Merkezî Eğilim Ölçüleri: Ortalama, Ortanca ve Tepe Değer',
      summary: 'Aritmetik ortalama, ortanca (medyan) ve tepe değer (mod) hesaplama; veri setine göre en uygun ölçüyü seçme.',
      microBullets: [
        'Aritmetik Ortalama: Tüm verilerin toplamının veri sayısına bölümüdür (dengeli dağılımlarda en uygun).',
        'Ortanca (Medyan): Sıralı verinin tam ortasındaki değerdir; çift sayıda veri varsa ortadaki iki değerin ortalamasıdır (uç değerler varsa en uygun!).',
        'Tepe Değer (Mod): En sık tekrar eden değerdir (sık tekrarlarda en uygun; hem nicel hem kategorik veride kullanılır, birden fazla olabilir).'
      ],
      infoBox: 'Önemli: Bir veri setinin merkezi, veri setinin bir elemanı olmak zorunda değildir (ör. 3, 3, 5, 5 ortalaması = 4).',
      example: {
        q: '10, 15, 15, 20, 25, 35 sayılarının aritmetik ortalaması, ortancası ve tepe değeri nedir?',
        steps: ['Toplam = 120, Veri sayısı = 6 → Ortalama = 120 ÷ 6 = 20', 'Ortadaki iki veri: 15 ve 20 → Ortanca = (15+20)÷2 = 17,5', 'En çok tekrar eden: 15 → Tepe Değer = 15'],
        ans: 'Ortalama: 20, Ortanca: 17,5, Tepe Değer: 15 (Kitap s. 216)'
      },
      tip: 'Veri grubunda aşırı büyük/küçük bir UÇ DEĞER varsa aritmetik ortalama yerine ORTANCA kullan!',
      quiz: [
        {
          id: 'w17-q1', type: 'fill',
          prompt: '4, 7, 10, 12, 17 veri setinin ortancası (medyanı) kaçtır?',
          answer: '10',
          hints: ['Veriler küçükten büyüğe sıralı; 5 verinin tam ortasındaki 3. sayıyı bul.'],
          explanation: 'Tam ortadaki sayı 10’dur.'
        },
        {
          id: 'w17-q2', type: 'mcq',
          prompt: 'Aşırı küçük ya da büyük uç değerlerin bulunduğu bir veri setini temsil etmek için en uygun merkezî eğilim ölçüsü hangisidir?',
          options: ['Aritmetik Ortalama', 'Ortanca (Medyan)', 'Açıklık', 'Toplam'], correct: 1,
          hints: ['Uç değerler ortalamayı yukarı veya aşağı çeker ama sıralı listenin tam ortasını bozmaz.'],
          explanation: 'Ortanca uç değerlerden etkilenmediği için en uygun temsilcidir (Kitap s. 188).'
        },
        {
          id: 'w17-q3', type: 'tf',
          prompt: 'Bir veri setinin aritmetik ortalaması her zaman o veri setindeki sayılardan birine eşit olmak zorundadır.',
          correct: false,
          hints: ['3, 3, 5, 5 veri setinin ortalaması kaçtır?'],
          explanation: 'Yanlış! 3, 3, 5, 5 verisinin ortalaması 4’tür ve veri setinde yer almaz (Kitap s. 189).'
        }
      ]
    },
    {
      week: 18, themeId: 't4', duration: '7 dk', bookPages: '1. Kitap • s. 196–219',
      title: 'Sonuçları Yorumlama, Yanlı Sorular ve Hatalı Grafikler',
      summary: 'Katılımcıyı yönlendiren yanlı anket sorularını ve yanlış ölçeklendirilmiş grafikleri belirleme.',
      microBullets: [
        'Katılımcıların cevaplarını etkileyecek ve onları yönlendirecek şekilde oluşturulan sorular uygun anket sorusu değildir (yanlıdır).',
        'Sütun grafiğinde verilerin bulunduğu eksen 0’dan başlamaz veya eşit ölçeklendirilmezse grafik hatalı yorumlara yol açar.',
        'Daire ve sıklık tablolarında verilen sayıların yüzdelerle/açılarla tutarlılığı mutlaka kontrol edilmelidir.'
      ],
      infoBox: '1. Kitap Finali: Grafik ekseni 0 yerine 10’dan veya 50’den başlatılırsa küçük farklar görsel olarak abartılı görünür!',
      example: {
        q: '"Çok faydalı olan sabah sporunu herkesin yapması gerektiğini düşünüyor musunuz?" anket sorusu neden hatalıdır?',
        steps: ['"Çok faydalı" ve "herkesin yapması" ifadeleri katılımcıyı "Evet" demeye yönlendirir.'],
        ans: 'Yanlı (yönlendirici) bir anket sorusudur (Kitap s. 204–205).'
      },
      tip: 'Bir grafik yorumlamadan önce mutlaka dikey eksenin 0’dan başlayıp başlamadığını ve aralıkların eşit olup olmadığını kontrol et!',
      quiz: [
        {
          id: 'w18-q1', type: 'tf',
          prompt: 'Sütun grafiğinde dikey eksen uygun ölçeklendirilmezse hatalı ve yanıltıcı yorumlara yol açabilir.',
          correct: true,
          hints: ['Eksen 0 yerine 10’dan veya 90’dan başlarsa sütun boyları gerçeği çarpıtır.'],
          explanation: 'Doğru! Uygun ölçeklendirilmeyen grafikler yanlış karşılaştırmalara yol açar (Kitap s. 211 & 219).'
        },
        {
          id: 'w18-q2', type: 'mcq',
          prompt: 'Aşağıdaki anket sorularından hangisi YANLI (yönlendirici) DEĞİLDİR?',
          options: [
            'Harika okul yemeğimizi beğeniyorsunuz değil mi?',
            'Günde kaç saat dijital ekran kullanıyorsunuz?',
            'Zararlı abur cuburlardan uzak duruyorsunuz değil mi?',
            'Herkesin sevdiği futbolu siz de seviyorsunuz değil mi?'
          ], correct: 1,
          hints: ['İçinde övgü, yergi veya "değil mi?" yönlendirmesi olmayan soruyu seç.'],
          explanation: '"Günde kaç saat dijital ekran kullanıyorsunuz?" sorusu tarafsızdır.'
        },
        {
          id: 'w18-q3', type: 'fill',
          prompt: '25 gıda ürününden 6 tanesi gerçekten doğaldır. Gerçek doğal ürünlerin yüzdesi kaçtır? (Sadece sayı yaz)',
          answer: '24',
          hints: ['Kesir: 6 / 25.', 'Paydayı 100 yapmak için 4 ile genişlet.'],
          explanation: '6/25 = 24/100 = %24 (Kitap s. 217).'
        }
      ]
    },

    // ======================== 5. TEMA: CEBİRSEL DÜŞÜNME VE ORAN (2. Kitap • Hafta 19–24) ========================
    {
      week: 19, themeId: 't5', duration: '6 dk', bookPages: '2. Kitap • 5. Tema',
      title: 'Tam Sayılar ve Sayı Doğrusunda Sıralama',
      summary: 'Pozitif (+) ve negatif (−) tam sayıları günlük hayat durumlarıyla ilişkilendirme ve karşılaştırma.',
      microBullets: [
        '0’ın sağındaki sayılar pozitif (+1, +2...), solundaki sayılar negatif (−1, −2...) tam sayılardır; 0 işaretsizdir.',
        'Sayı doğrusunda sağa doğru gidildikçe sayılar büyür, sola gidildikçe küçülür (ör. −2 > −10).'
      ],
      infoBox: 'Termometreyi düşün: −3°C, −12°C’den daha sıcaktır yani −3 > −12.',
      example: { q: '−8, +2, −1, 0 tam sayılarını küçükten büyüğe sıralayınız.', steps: ['En soldaki −8 en küçüktür.', 'Sırayla sağa doğru: −8 < −1 < 0 < +2'], ans: '−8 < −1 < 0 < +2' },
      tip: 'Negatif sayılarda sıfıra yakın olan her zaman daha büyüktür!',
      quiz: [
        { id: 'w19-q1', type: 'mcq', prompt: 'Aşağıdaki tam sayılardan hangisi en büyüktür?', options: ['−15', '−9', '−2', '−20'], correct: 2, hints: ['Sayı doğrusunda 0’a en yakın olan negatif sayı hangisidir?'], explanation: '−2, diğerlerine göre sayı doğrusunda en sağdadır.' },
        { id: 'w19-q2', type: 'tf', prompt: 'Sıfır (0) pozitif bir tam sayıdır.', correct: false, hints: ['0 başlangıç noktasıdır; artı veya eksi işareti var mıdır?'], explanation: 'Yanlış! 0 ne pozitif ne de negatiftir.' },
        { id: 'w19-q3', type: 'fill', prompt: 'Deniz seviyesinin 18 metre altı tam sayı olarak nasıl gösterilir? (Örn: -5)', answer: '-18', hints: ['Deniz seviyesi 0 kabul edilir, altı negatif (−) işaretlidir.'], explanation: 'Deniz seviyesinin 18 m altı −18 ile gösterilir.' }
      ]
    },
    {
      week: 20, themeId: 't5', duration: '6 dk', bookPages: '2. Kitap • 5. Tema',
      title: 'Mutlak Değer',
      summary: 'Bir tam sayının sayı doğrusunda başlangıç noktasına (0’a) olan uzaklığını hesaplama.',
      microBullets: [
        'Bir tam sayının 0’a olan uzaklığına mutlak değer denir ve |a| şeklinde gösterilir.',
        'Uzaklık negatif olamayacağı için mutlak değerin sonucu asla negatif olmaz (|−7| = 7, |+7| = 7).'
      ],
      infoBox: '|−9| + |+4| − |−3| = 9 + 4 − 3 = 10',
      example: { q: '|−11| − |−5| işleminin sonucu kaçtır?', steps: ['|−11| = 11 ve |−5| = 5', '11 − 5 = 6'], ans: '6' },
      tip: 'Mutlak değer çubukları içindeki eksiyi artıya dönüştürür!',
      quiz: [
        { id: 'w20-q1', type: 'fill', prompt: '|−8| + |+3| işleminin sonucu kaçtır?', answer: '11', hints: ['|−8| = 8 ve |+3| = 3.', '8 ile 3’ü topla.'], explanation: '8 + 3 = 11.' },
        { id: 'w20-q2', type: 'tf', prompt: 'Mutlak değeri 5 olan iki farklı tam sayı vardır.', correct: true, hints: ['0’a 5 birim uzaklıkta hem sağda hem solda sayı var mı?'], explanation: 'Doğru! −5 ve +5 sayılarının mutlak değeri 5’tir.' },
        { id: 'w20-q3', type: 'mcq', prompt: '|−12| ÷ |−4| işleminin sonucu kaçtır?', options: ['−3', '3', '8', '16'], correct: 1, hints: ['|−12| = 12 ve |−4| = 4’tür.'], explanation: '12 ÷ 4 = 3.' }
      ]
    },
    {
      week: 21, themeId: 't5', duration: '7 dk', bookPages: '2. Kitap • 5. Tema',
      title: 'Cebirsel İfadeler: Değişken, Terim ve Katsayı',
      summary: 'Sözel ifadeleri cebirsel yazma; terim, katsayı, değişken ve sabit terimi belirleme.',
      microBullets: [
        'Bilinmeyen sayıyı temsil eden harflere (x, y, a, n) değişken denir.',
        '4x − 7 ifadesinde terimler 4x ve −7; katsayılar 4 ve −7; sabit terim −7’dir.'
      ],
      infoBox: 'Önündeki eksi (−) işareti o terimin katsayısına ve sabit terimine dahildir!',
      example: { q: '"Bir sayının 3 katının 5 fazlası" sözel durumunu cebirsel ifade olarak yazınız.', steps: ['Sayı x olsun → 3 katı 3x → 5 fazlası 3x + 5'], ans: '3x + 5' },
      tip: 'Sabit terimi söylerken önündeki + veya − işaretini mutlaka birlikte al!',
      quiz: [
        { id: 'w21-q1', type: 'mcq', prompt: '5a − 9 cebirsel ifadesinin sabit terimi kaçtır?', options: ['5', '9', '−9', 'a'], correct: 2, hints: ['Yanında değişken bulunmayan terimi işaretiyle al.'], explanation: 'Sabit terim −9’dur.' },
        { id: 'w21-q2', type: 'tf', prompt: '3x + 2y − 4 cebirsel ifadesi 3 terimlidir.', correct: true, hints: ['Toplama ve çıkarma işaretleriyle ayrılan parçaları say.'], explanation: 'Doğru! Terimler 3x, 2y ve −4 olmak üzere 3 tanedir.' },
        { id: 'w21-q3', type: 'fill', prompt: '6k + 11 ifadesindeki değişkenin katsayısı kaçtır?', answer: '6', hints: ['k harfinin önündeki çarpana bak.'], explanation: 'Değişkenin önündeki katsayı 6’dır.' }
      ]
    },
    {
      week: 22, themeId: 't5', duration: '6 dk', bookPages: '2. Kitap • 5. Tema',
      title: 'Cebirsel İfadelerde Değer Bulma ve Örüntüler',
      summary: 'Örüntünün kuralını harfle ifade etme ve değişken yerine sayı yazarak değer hesaplama.',
      microBullets: [
        '3x ifadesi 3 × x anlamına gelir; değişken yerine verilen sayı konup işlem önceliğine göre çözülür.',
        'Sayı örüntülerinin genel kuralı n. adım için cebirsel ifade olarak yazılabilir (ör. 3, 6, 9, ... → 3n).'
      ],
      infoBox: 'x = 4 için 2x + 7 = 2×4 + 7 = 15',
      example: { q: '4, 7, 10, 13, ... örüntüsünün kuralı 3n + 1’dir. 10. adımdaki sayı kaçtır?', steps: ['n = 10 yazalım: 3 × 10 + 1 = 31'], ans: '31' },
      tip: 'Harf ile sayı yan yana ise aralarında gizli çarpma işlemi vardır.',
      quiz: [
        { id: 'w22-q1', type: 'fill', prompt: 'x = 5 için 3x + 4 cebirsel ifadesinin değeri kaçtır?', answer: '19', hints: ['x yerine 5 yazıp önce çarpmayı yap: 3 × 5 + 4.'], explanation: '15 + 4 = 19.' },
        { id: 'w22-q2', type: 'mcq', prompt: 'Genel kuralı 5n − 2 olan örüntünün 4. adımı kaçtır?', options: ['18', '20', '22', '16'], correct: 0, hints: ['n yerine 4 yaz: 5 × 4 − 2.'], explanation: '20 − 2 = 18.' },
        { id: 'w22-q3', type: 'tf', prompt: 'a = 1 için 7a − 7 işleminin sonucu 0’dır.', correct: true, hints: ['7 × 1 − 7 hesapla.'], explanation: 'Doğru! 7 − 7 = 0.' }
      ]
    },
    {
      week: 23, themeId: 't5', duration: '7 dk', bookPages: '2. Kitap • 5. Tema',
      title: 'Oran: Birimli ve Birimsiz Oran',
      summary: 'İki çokluğu bölerek karşılaştırma; birimli ve birimsiz oran farkını kavrama.',
      microBullets: [
        'Aynı birimdeki iki çokluğun oranı birimsizdir; birimler sadeleşir (20 cm / 50 cm = 2/5).',
        'Farklı birimdeki iki çokluğun oranı birimlidir (120 km / 2 saat = 60 km/saat).'
      ],
      infoBox: 'Oranda ilk söylenen çokluk paya, ikinci söylenen çokluk paydaya yazılır (sıra kritiktir!).',
      example: { q: '12 kız ve 18 erkek öğrencinin olduğu sınıfta kızların tüm sınıfa oranı nedir?', steps: ['Tüm sınıf = 12 + 18 = 30', 'Kız / Tüm Sınıf = 12 / 30 = 2 / 5'], ans: '2/5' },
      tip: 'Oran sonucunu her zaman en sade kesir biçiminde yaz!',
      quiz: [
        { id: 'w23-q1', type: 'tf', prompt: '90 km / 3 saat oranı birimli bir orandır.', correct: true, hints: ['km ve saat farklı birimler midir?'], explanation: 'Doğru! Farklı birimlerin oranı birimli orandır (30 km/saat).' },
        { id: 'w23-q2', type: 'mcq', prompt: 'Bir sepette 8 elma ve 12 armut vardır. Elmaların armutlara oranı kaçtır?', options: ['3/2', '2/3', '2/5', '3/5'], correct: 1, hints: ['Elma / Armut = 8 / 12 yaz ve 4 ile sadeleştir.'], explanation: '8/12 = 2/3.' },
        { id: 'w23-q3', type: 'fill', prompt: '3 saatte 240 km yol giden bir aracın saatteki hızı kaç km/saattir? (Sadece sayı yaz)', answer: '80', hints: ['Yol / Zaman = 240 ÷ 3.'], explanation: '240 ÷ 3 = 80 km/saat.' }
      ]
    },
    {
      week: 24, themeId: 't5', duration: '6 dk', bookPages: '2. Kitap • 5. Tema',
      title: 'Oran, Yüzde ve Günlük Yaşam Problemleri',
      summary: 'Oranları yüzdeye çevirme, indirim/zam ve paylaştırma problemlerini çözme.',
      microBullets: [
        'Bir oran paydası 100 olacak şekilde genişletilerek yüzde (%) olarak yazılabilir.',
        'Bir bütünün a : b oranında paylaşımında toplam parça sayısı a + b alınır.'
      ],
      infoBox: '2 : 3 oranında paylaşım = toplam 5 parça demektir (2/5 ve 3/5).',
      example: { q: '4500 TL’lik gitar %20 indirimle kaç TL’ye satılır?', steps: ['4500 × (20/100) = 900 TL indirim', '4500 − 900 = 3600 TL'], ans: '3600 TL (1. Kitap s. 161 bağlantılı)' },
      tip: '100 üzerinden %20 indirim demek fiyatın %80’ini ödemek demektir!',
      quiz: [
        { id: 'w24-q1', type: 'fill', prompt: '40 TL değerindeki bir defter %25 indirimle kaç TL olur?', answer: '30', hints: ['40’ın %25’i (çeyreği) 10 TL’dir.', '40 − 10 işlemini yap.'], explanation: '10 TL indirimle 30 TL olur.' },
        { id: 'w24-q2', type: 'mcq', prompt: '20 bilye 2 : 3 oranında iki arkadaşa paylaştırılırsa küçük pay kaç bilyedir?', options: ['4', '8', '10', '12'], correct: 1, hints: ['Toplam 2 + 3 = 5 parça vardır.', 'Her parça 20 ÷ 5 = 4 bilye; küçük pay 2 parçadır.'], explanation: '4 × 2 = 8 bilye.' },
        { id: 'w24-q3', type: 'tf', prompt: '3/4 oranı %75’e eşittir.', correct: true, hints: ['3/4 kesrini 25 ile genişlet.'], explanation: 'Doğru! 75/100 = %75.' }
      ]
    },

    // ======================== 6. TEMA: AÇILAR, ÇOKGENLER VE ALAN (2. Kitap • Hafta 25–30) ========================
    {
      week: 25, themeId: 't6', duration: '6 dk', bookPages: '2. Kitap • 6. Tema',
      title: 'Açı Kavramı, Açı Çeşitleri ve Eş Açılar',
      summary: 'Açıyı isimlendirme, dar/dik/geniş/doğru açıları tanıma ve eş açı çizme.',
      microBullets: [
        'Ölçüleri birbirine eşit olan açılara eş açılar denir.',
        'Dar Açı (<90°), Dik Açı (=90°), Geniş Açı (90°–180°), Doğru Açı (=180°).'
      ],
      infoBox: 'Açı isimlendirilirken köşe harfi daima ortaya yazılır: ∠ABC (Köşe B noktasıdır).',
      example: { q: 'Ölçüsü 115° olan açı hangi açı çeşididir?', steps: ['90° < 115° < 180°'], ans: 'Geniş Açı' },
      tip: 'Açıyı 3 harfle okurken köşe noktasını her zaman ortaya koy!',
      quiz: [
        { id: 'w25-q1', type: 'mcq', prompt: 'Ölçüsü 89° olan açı hangi tür açıdır?', options: ['Dar Açı', 'Dik Açı', 'Geniş Açı', 'Doğru Açı'], correct: 0, hints: ['90°’den küçük olan açılar hangi sınıftadır?'], explanation: '89° < 90° olduğu için dar açıdır.' },
        { id: 'w25-q2', type: 'tf', prompt: 'Doğru açının ölçüsü 180°’dir.', correct: true, hints: ['İki dik açının toplamını düşün.'], explanation: 'Doğru! Doğru açı 180°’dir.' },
        { id: 'w25-q3', type: 'fill', prompt: 'Ölçüsü 72° olan açıyla eş olan diğer açının ölçüsü kaç derecedir? (Sadece sayı yaz)', answer: '72', hints: ['Eş açıların ölçüleri nasıldır?'], explanation: 'Eş açıların ölçüleri eşittir: 72°.' }
      ]
    },
    {
      week: 26, themeId: 't6', duration: '7 dk', bookPages: '2. Kitap • 6. Tema',
      title: 'Komşu, Tümler, Bütünler ve Ters Açılar',
      summary: 'Tümler (90°), bütünler (180°) ve kesişen doğrulardaki ters açı ilişkilerini çözme.',
      microBullets: [
        'Ölçüleri toplamı 90° olan iki açıya tümler, 180° olan iki açıya bütünler açılar denir.',
        'Kesişen iki doğrunun oluşturduğu karşılıklı (ters) açıların ölçüleri birbirine eşittir.'
      ],
      infoBox: 'Tümler = 90° − a  |  Bütünler = 180° − a  |  Ters Açılar: a = c',
      example: { q: 'Bütünleri 125° olan açının tümleri kaç derecedir?', steps: ['Açı = 180° − 125° = 55°', 'Tümleri = 90° − 55° = 35°'], ans: '35°' },
      tip: 'Tümler (6 harf → 90°), Bütünler (8 harf → 180°). Kısa kelime küçük açı!',
      quiz: [
        { id: 'w26-q1', type: 'fill', prompt: '42°’lik açının tümleri kaç derecedir? (Sadece sayı yaz)', answer: '48', hints: ['90 − 42 işlemini yap.'], explanation: '90° − 42° = 48°.' },
        { id: 'w26-q2', type: 'mcq', prompt: '65°’lik açının bütünleri kaç derecedir?', options: ['25°', '115°', '125°', '105°'], correct: 1, hints: ['Bütünler açıların toplamı 180°’dir.'], explanation: '180° − 65° = 115°.' },
        { id: 'w26-q3', type: 'tf', prompt: 'Kesişen iki doğrunun oluşturduğu ters açıların ölçüleri toplamı her zaman 90°’dir.', correct: false, hints: ['Ters açılar birbirine eşittir, toplamları 90° olmak zorunda değildir.'], explanation: 'Yanlış! Ters açıların ölçüleri birbirine eşittir.' }
      ]
    },
    {
      week: 27, themeId: 't6', duration: '7 dk', bookPages: '2. Kitap • 6. Tema',
      title: 'Üçgende Yükseklik ve Alan Ölçme',
      summary: 'Üçgenin bir kenarına ait yüksekliği çizme ve alan bağıntısını kullanma.',
      microBullets: [
        'Yükseklik, bir köşeden karşı kenara veya uzantısına dik (90°) inen doğru parçasıdır.',
        'Üçgenin Alanı = (Taban × O tabana ait Yükseklik) ÷ 2.'
      ],
      infoBox: 'A = (a × h) ÷ 2. Aynı taban ve yüksekliğe sahip üçgen, paralelkenarın alanının tam yarısıdır.',
      example: { q: 'Tabanı 10 cm, bu tabana ait yüksekliği 6 cm olan üçgenin alanı kaç cm²’dir?', steps: ['(10 × 6) ÷ 2 = 60 ÷ 2 = 30 cm²'], ans: '30 cm²' },
      tip: 'Üçgen alanında 2’ye bölmeyi asla unutma!',
      quiz: [
        { id: 'w27-q1', type: 'fill', prompt: 'Tabanı 8 cm, yüksekliği 5 cm olan üçgenin alanı kaç cm²’dir?', answer: '20', hints: ['(8 × 5) ÷ 2 formülünü uygula.'], explanation: '40 ÷ 2 = 20 cm².' },
        { id: 'w27-q2', type: 'mcq', prompt: 'Alanı 24 cm² ve tabanı 8 cm olan üçgenin yüksekliği kaç cm’dir?', options: ['3', '6', '12', '4'], correct: 1, hints: ['(8 × h) ÷ 2 = 24 ise 8 × h = 48 olmalıdır.'], explanation: '48 ÷ 8 = 6 cm.' },
        { id: 'w27-q3', type: 'tf', prompt: 'Geniş açılı bir üçgende iki kenara ait yükseklik üçgenin dış bölgesine düşebilir.', correct: true, hints: ['Köşeden karşı kenarın uzantısına dik inildiğini düşün.'], explanation: 'Doğru! Geniş açılı üçgenlerde iki yükseklik dışarıda kalır.' }
      ]
    },
    {
      week: 28, themeId: 't6', duration: '7 dk', bookPages: '2. Kitap • 6. Tema',
      title: 'Paralelkenarda Yükseklik ve Alan Ölçme',
      summary: 'Paralelkenarın alan bağıntısını oluşturma ve farklı kenar-yükseklik eşleştirmeleri.',
      microBullets: [
        'Paralelkenarın Alanı = Taban × O tabana ait Yükseklik (A = a × h).',
        'Aynı paralelkenarda uzun kenar × kısa yükseklik = kısa kenar × uzun yükseklik = Alan.'
      ],
      infoBox: 'A = a × h (Paralelkenarda 2’ye bölünmez!)',
      example: { q: 'Tabanı 9 cm, bu tabana ait yüksekliği 4 cm olan paralelkenarın alanı nedir?', steps: ['9 × 4 = 36 cm²'], ans: '36 cm²' },
      tip: 'Hangi kenarı taban seçtiysen o kenara inen dik yüksekliği çarpmalısın!',
      quiz: [
        { id: 'w28-q1', type: 'mcq', prompt: 'Tabanı 12 cm, yüksekliği 5 cm olan paralelkenarın alanı kaç cm²’dir?', options: ['30', '60', '34', '17'], correct: 1, hints: ['Taban × Yükseklik formülünü kullan.'], explanation: '12 × 5 = 60 cm².' },
        { id: 'w28-q2', type: 'fill', prompt: 'Alanı 48 cm² ve yüksekliği 6 cm olan paralelkenarın ilgili tabanı kaç cm’dir?', answer: '8', hints: ['Taban × 6 = 48 ise 48 ÷ 6 hesapla.'], explanation: '48 ÷ 6 = 8 cm.' },
        { id: 'w28-q3', type: 'tf', prompt: 'Paralelkenarın alanı hesaplanırken taban ile yükseklik çarpılıp 2’ye bölünür.', correct: false, hints: ['2’ye bölme kuralı üçgen için mi yoksa paralelkenar için mi?'], explanation: 'Yanlış! Paralelkenar alanında 2’ye bölünmez (A = a × h).' }
      ]
    },
    {
      week: 29, themeId: 't6', duration: '6 dk', bookPages: '2. Kitap • 6. Tema',
      title: 'Alan ve Arazi Ölçme Birimleri',
      summary: 'm², cm², km² alan dönüşümleri ile ar (a), dekar (daa / dönüm) ve hektar (ha) arazi birimleri.',
      microBullets: [
        'Alan birimleri her basamakta 100 kat (×100 / ÷100) değişir (1 m² = 10.000 cm²).',
        'Arazi ölçü birimleri: 1 ar (a) = 100 m², 1 dekar (daa / dönüm) = 1000 m², 1 hektar (ha) = 10.000 m².'
      ],
      infoBox: '1 ha = 10 daa = 100 a = 10.000 m²',
      example: { q: '3 dönüm (dekar) tarla kaç m²’dir?', steps: ['1 dönüm = 1000 m²', '3 × 1000 = 3000 m²'], ans: '3000 m²' },
      tip: 'Uzunlukta ×10, alanda ×100, hacimde ×1000 katsayısını kullan!',
      quiz: [
        { id: 'w29-q1', type: 'fill', prompt: '2 hektar kaç dekar (dönüm) eder?', answer: '20', hints: ['1 hektar = 10 dekardır.'], explanation: '2 × 10 = 20 dekar.' },
        { id: 'w29-q2', type: 'mcq', prompt: '4 m² kaç cm²’dir?', options: ['400', '4000', '40.000', '40'], correct: 2, hints: ['m² → dm² → cm² iki basamak aşağı inilir; her basamak ×100’dür.'], explanation: '4 × 100 × 100 = 40.000 cm².' },
        { id: 'w29-q3', type: 'tf', prompt: '1 dönüm (dekar) arazi 1000 metrekareye eşittir.', correct: true, hints: ['1 ar = 100 m², 1 dekar = 10 ardır.'], explanation: 'Doğru! 1 dekar = 1000 m².' }
      ]
    },
    {
      week: 30, themeId: 't6', duration: '6 dk', bookPages: '2. Kitap • 6. Tema',
      title: '6. Tema Geometri & Alan Karma Problemleri',
      summary: 'Bileşik çokgensel bölgelerin alanı ve açı kurallarını birleştiren problemler.',
      microBullets: [
        'Bileşik şekilleri üçgen, dikdörtgen ve paralelkenarlara bölerek veya bütünden çıkararak alan bulabilirsin.',
        'Tüm verilen ölçüleri şekil üzerine yazıp adım adım ilerlemek işlem hatasını azaltır.'
      ],
      infoBox: 'Taralı Alan = Bütün Şeklin Alanı − Çıkarılan Parçanın Alanı',
      example: { q: 'Kenarı 6 cm olan kareden alanı 10 cm² olan üçgen kesilirse kalan alan nedir?', steps: ['Kare alanı = 6 × 6 = 36 cm²', 'Kalan alan = 36 − 10 = 26 cm²'], ans: '26 cm²' },
      tip: 'Paralel doğrular ve üçgen yüksekliklerinde birimlerin (cm, dm, m) aynı olmasına dikkat et!',
      quiz: [
        { id: 'w30-q1', type: 'mcq', prompt: 'Bütünleri 130° olan açının tümleri kaç derecedir?', options: ['50°', '40°', '60°', '30°'], correct: 1, hints: ['Önce açıyı bul: 180 − 130 = 50°.', 'Şimdi 50°’nin tümlerini hesapla: 90 − 50.'], explanation: 'Açı 50°, tümleri 90° − 50° = 40°.' },
        { id: 'w30-q2', type: 'fill', prompt: 'Kenarı 10 cm olan kare şeklindeki kartondan tabanı 6 cm, yüksekliği 4 cm olan bir üçgen kesilip atılıyor. Kalan alan kaç cm²’dir?', answer: '88', hints: ['Kare alanı = 100 cm².', 'Üçgen alanı = (6 × 4) ÷ 2 = 12 cm². 100 − 12 hesapla.'], explanation: '100 − 12 = 88 cm².' },
        { id: 'w30-q3', type: 'tf', prompt: 'Bir dikdörtgenin köşegeni dikdörtgeni eşit alanlı iki dik üçgene ayırır.', correct: true, hints: ['Dikdörtgenin alanı a×b, her üçgenin alanı (a×b)÷2 olur.'], explanation: 'Doğru! İki eş dik üçgen oluşur.' }
      ]
    },

    // ======================== 7. TEMA: ÇEMBER, HACİM VE SIVI ÖLÇME (2. Kitap • Hafta 31–36) ========================
    {
      week: 31, themeId: 't7', duration: '6 dk', bookPages: '2. Kitap • 7. Tema',
      title: 'Çember, Merkez, Yarıçap ve Çap',
      summary: 'Çemberin temel elemanlarını tanıma ve çap (R = 2r) ile yarıçap ilişkisini kurma.',
      microBullets: [
        'Merkezden çembere çizilen doğru parçasına yarıçap (r) denir.',
        'Merkezden geçip çemberin iki noktasını birleştiren en uzun doğru parçasına çap (R) denir ve R = 2r.'
      ],
      infoBox: 'Çap = 2 × Yarıçap  |  Yarıçap = Çap ÷ 2',
      example: { q: 'Çapı 18 cm olan çemberin yarıçapı kaç cm’dir?', steps: ['r = 18 ÷ 2 = 9 cm'], ans: '9 cm' },
      tip: 'Soruda verilen uzunluğun yarıçap mı çap mı olduğunu mutlaka daire içine al!',
      quiz: [
        { id: 'w31-q1', type: 'fill', prompt: 'Çapı 14 cm olan çemberin yarıçapı kaç cm’dir?', answer: '7', hints: ['Yarıçap çapın yarısıdır.'], explanation: '14 ÷ 2 = 7 cm.' },
        { id: 'w31-q2', type: 'mcq', prompt: 'Yarıçapı 9 cm olan çemberin çapı kaç cm’dir?', options: ['4,5', '9', '18', '27'], correct: 2, hints: ['Çap = 2 × r.'], explanation: '2 × 9 = 18 cm.' },
        { id: 'w31-q3', type: 'tf', prompt: 'Bir çemberde çap uzunluğu, aynı çemberin en uzun kirişidir.', correct: true, hints: ['Merkezden geçen doğru parçası en uzun mesafedir.'], explanation: 'Doğru!' }
      ]
    },
    {
      week: 32, themeId: 't7', duration: '7 dk', bookPages: '2. Kitap • 7. Tema',
      title: 'Çemberin Çevresi ve Pi (π) Sayısı',
      summary: 'Çevre / çap oranının sabit (π) olduğunu keşfetme ve çember çevre problemlerini çözme.',
      microBullets: [
        'Tüm çemberlerde çevre uzunluğunun çap uzunluğuna oranı sabittir ve bu sayıya Pi (π) denir.',
        'Çevre Formülü: Ç = 2 × π × r veya Ç = π × R.'
      ],
      infoBox: 'Soruda π = 3, π = 3,14 veya π = 22/7 verilmesine göre işlem yapılır.',
      example: { q: 'Yarıçapı 5 cm olan çemberin çevresi kaç cm’dir? (π = 3)', steps: ['Ç = 2 × 3 × 5 = 30 cm'], ans: '30 cm' },
      tip: 'Bir tekerlek 1 tam tur attığında çevresi kadar yol alır!',
      quiz: [
        { id: 'w32-q1', type: 'mcq', prompt: 'Yarıçapı 4 cm olan çemberin çevresi kaç cm’dir? (π = 3)', options: ['12', '24', '48', '16'], correct: 1, hints: ['Ç = 2 × π × r formülünü uygula.'], explanation: '2 × 3 × 4 = 24 cm.' },
        { id: 'w32-q2', type: 'fill', prompt: 'Çevresi 36 cm olan çemberin yarıçapı kaç cm’dir? (π = 3 alınız)', answer: '6', hints: ['2 × 3 × r = 36 ise 6 × r = 36.'], explanation: '36 ÷ 6 = 6 cm.' },
        { id: 'w32-q3', type: 'tf', prompt: 'Yarıçapı 2 katına çıkarılan bir çemberin çevresi de 2 katına çıkar.', correct: true, hints: ['Çevre formülü 2 × π × r yarıçapla doğru orantılıdır.'], explanation: 'Doğru!' }
      ]
    },
    {
      week: 33, themeId: 't7', duration: '7 dk', bookPages: '2. Kitap • 7. Tema',
      title: 'Dikdörtgenler Prizması ve Hacim Ölçme',
      summary: 'Birim küplerle hacim kavramını oluşturma; dikdörtgenler prizması ve küp hacmi hesaplama.',
      microBullets: [
        'Bir cismin uzayda kapladığı boşluğa hacim denir.',
        'Dikdörtgenler Prizmasının Hacmi = En × Boy × Yükseklik (V = a × b × c). Küpün hacmi = a³.'
      ],
      infoBox: 'V = Taban Alanı × Yükseklik = a × b × c',
      example: { q: 'Ayrıtları 3 cm, 4 cm ve 5 cm olan prizmanın hacmi kaç cm³’tür?', steps: ['3 × 4 × 5 = 60 cm³'], ans: '60 cm³' },
      tip: 'Aynı birimdeki 3 ayrıtı çarptığın için birim üzerine ³ (küp) koymayı unutma!',
      quiz: [
        { id: 'w33-q1', type: 'fill', prompt: 'Bir ayrıtı 4 cm olan küpün hacmi kaç cm³’tür?', answer: '64', hints: ['4 × 4 × 4 işlemini hesapla.'], explanation: '4 × 4 × 4 = 64 cm³.' },
        { id: 'w33-q2', type: 'mcq', prompt: 'Taban alanı 20 cm² ve yüksekliği 6 cm olan dikdörtgenler prizmasının hacmi kaç cm³’tür?', options: ['26', '60', '120', '240'], correct: 2, hints: ['Hacim = Taban Alanı × Yükseklik.'], explanation: '20 × 6 = 120 cm³.' },
        { id: 'w33-q3', type: 'tf', prompt: 'Bir ayrıtı 1 cm olan birim küplerden 12 tanesiyle oluşturulan yapının hacmi 12 cm³’tür.', correct: true, hints: ['Her birim küpün hacmi 1 cm³’tür.'], explanation: 'Doğru!' }
      ]
    },
    {
      week: 34, themeId: 't7', duration: '6 dk', bookPages: '2. Kitap • 7. Tema',
      title: 'Hacim ve Sıvı Ölçme Birimleri (1 dm³ = 1 Litre)',
      summary: 'm³, dm³, cm³ dönüşümleri; litre/mililitre ve 1 dm³ = 1 L köprüsü.',
      microBullets: [
        'Hacim birimleri her basamakta 1000 kat değişir: 1 m³ = 1000 dm³, 1 dm³ = 1000 cm³.',
        'Altın Köprü: 1 dm³ = 1 Litre (L), 1 cm³ = 1 mililitre (mL) ve 1 L = 1000 mL.'
      ],
      infoBox: 'Akvaryumun hacmini dm³ bulduğunda doğrudan kaç litre su alacağını bulmuş olursun!',
      example: { q: 'Ayrıtları 5 dm, 2 dm ve 4 dm olan dikdörtgenler prizması şeklindeki kap en fazla kaç litre su alır?', steps: ['Hacim = 5 × 2 × 4 = 40 dm³', '1 dm³ = 1 L olduğundan 40 L su alır.'], ans: '40 litre' },
      tip: 'Hacim birimlerinde 3 sıfır (×1000 / ÷1000), sıvı ölçme basamaklarında 1 sıfır (×10 / ÷10)!',
      quiz: [
        { id: 'w34-q1', type: 'mcq', prompt: '3000 cm³ kaç dm³’tür?', options: ['0,3', '3', '30', '300'], correct: 1, hints: ['cm³’ten dm³’e çıkarken 1000’e böl.'], explanation: '3000 ÷ 1000 = 3 dm³.' },
        { id: 'w34-q2', type: 'fill', prompt: '3,2 litre su kaç mililitredir?', answer: '3200', hints: ['1 L = 1000 mL olduğuna göre 3,2 × 1000 hesapla.'], explanation: '3,2 × 1000 = 3200 mL.' },
        { id: 'w34-q3', type: 'tf', prompt: '4 dm³ hacmindeki bir sürahi tam olarak 4 litre su alır.', correct: true, hints: ['1 dm³ = 1 L eşitliğini hatırla.'], explanation: 'Doğru! 4 dm³ = 4 L.' }
      ]
    },
    {
      week: 35, themeId: 't7', duration: '7 dk', bookPages: 'Genel Tekrar 1 (1. Kitap)',
      title: '1. Dönem Büyük Tekrar (Tema 1–4)',
      summary: 'Çarpanlar, bölünebilme, deneysel olasılık, devirli ondalık, kesir-ondalık işlemler ve merkezî eğilim.',
      microBullets: [
        '1. Tema: Asal sayılar, bölünebilme (2,3,4,5,6,9,10) ve aralarında asal sayılar.',
        '2–3. Tema: Göreli sıklık, devirli ondalık, 7 adımlı problem çözme ve uzunluk birimleri.',
        '4. Tema: Kök-yaprak gösterimi, ortalama, ortanca, tepe değer ve yanlı sorular/grafikler.'
      ],
      infoBox: 'Hata Kutundaki soruları aralıklı tekrar ile temizleyerek 1. dönem temalarını eksiksiz pekiştir!',
      example: { q: '5, 8, 8, 11, 28 veri grubunun tepe değeri ve ortancası nedir?', steps: ['En çok tekrar eden: 8 (Tepe Değer)', 'Tam ortadaki 3. değer: 8 (Ortanca)'], ans: 'Tepe Değer: 8, Ortanca: 8' },
      tip: 'Analiz raporundan %75 altındaki temalara öncelik vererek eksiklerini hızla kapatabilirsin.',
      quiz: [
        { id: 'w35-q1', type: 'mcq', prompt: 'Aşağıdakilerden hangisi hem 2 hem 3 hem de 5 ile kalansız bölünür?', options: ['45', '50', '60', '75'], correct: 2, hints: ['2 ve 5 için son rakam 0 olmalı.', 'Rakamları toplamı da 3’ün katı olmalı.'], explanation: '60 çift, son rakamı 0 ve 6+0=6 (3’ün katı).' },
        { id: 'w35-q2', type: 'fill', prompt: '5/2 kesrinin ondalık gösterimi nedir?', answer: '2,5', hints: ['5 ÷ 2 veya kesri 5 ile genişlet (25/10).'], explanation: '25/10 = 2,5.' },
        { id: 'w35-q3', type: 'tf', prompt: 'Veri setinde çok büyük bir uç değer varsa veriyi ortalamadan çok ortanca (medyan) daha iyi temsil eder.', correct: true, hints: ['1. Kitap 4. Tema kuralını hatırla.'], explanation: 'Doğru!' }
      ]
    },
    {
      week: 36, themeId: 't7', duration: '7 dk', bookPages: 'Genel Tekrar 2 • Yıl Sonu Finali',
      title: 'Yıl Sonu Final Değerlendirmesi (Tema 5–7)',
      summary: 'Tam sayılar, cebir, oran, açılar, alan, çember ve hacim kazanımlarının final pekiştirmesi.',
      microBullets: [
        'Tebrikler! 36 haftalık 6. Sınıf Matematik müfredatının final durağına ulaştın.',
        'Cebir, oran, açılar, alan, çember ve hacim konularını son kez test ederek 7. sınıfa tam donanımla geç!'
      ],
      infoBox: '36. haftayı tamamladığında "6. Sınıf Matematik Uzmanı" rozetini ve Başarı Belgeni kazanırsın!',
      example: { q: 'Yarıçapı 3 cm olan çemberin çevresi ile tabanı 6 cm yüksekliği 4 cm olan üçgenin alanının toplamı kaçtır? (π = 3)', steps: ['Çevre = 2 × 3 × 3 = 18', 'Üçgen Alanı = (6 × 4) ÷ 2 = 12', 'Toplam = 30'], ans: '30' },
      tip: 'Düzenli aralıklarla tekrar yapmak öğrendiklerini kalıcı hale getirir — harika iş çıkardın!',
      quiz: [
        { id: 'w36-q1', type: 'mcq', prompt: 'x = 3 için 4x + 5 cebirsel ifadesinin değeri kaçtır?', options: ['12', '17', '20', '14'], correct: 1, hints: ['4 × 3 + 5 işlemini yap.'], explanation: '12 + 5 = 17.' },
        { id: 'w36-q2', type: 'tf', prompt: '1 dm³ hacmindeki bir kap tam olarak 1 litre sıvı alır.', correct: true, hints: ['Hacim–sıvı köprüsünü hatırla.'], explanation: 'Doğru! 1 dm³ = 1 L.' },
        { id: 'w36-q3', type: 'fill', prompt: 'Tabanı 10 cm ve yüksekliği 6 cm olan paralelkenarın alanı kaç cm²’dir?', answer: '60', hints: ['Paralelkenar alanı = taban × yükseklik.'], explanation: '10 × 6 = 60 cm².' }
      ]
    }
  ];

  const BADGES = [
    { id: 'first-step', icon: '🌱', title: 'İlk Adım', desc: 'İlk haftanı tamamla' },
    { id: 'streak-3', icon: '🔥', title: '3 Günlük Seri', desc: '3 gün üst üste çalış' },
    { id: 'bug-hunter', icon: '🎯', title: 'Hata Avcısı', desc: 'Hata kutusundan en az 1 soruyu doğru çöz' },
    { id: 'flawless', icon: '⭐', title: 'Hatasız Hafta', desc: 'Bir haftanın testini hiç hata yapmadan bitir' },
    { id: 'lab-explorer', icon: '🔬', title: 'Analitik Kâşif', desc: 'En az 1 interaktif görev tamamla' },
    { id: 'xp-300', icon: '🏆', title: 'Haftanın Şampiyonu', desc: 'Toplam 300 XP’ye ulaş' },
    { id: 'term1-master', icon: '📘', title: '1. Kitap Ustası', desc: '1. Dönem’den (Hafta 1–18) en az 5 hafta tamamla' },
    { id: 'math-master', icon: '🎓', title: '6. Sınıf Uzmanı', desc: '36. haftayı tamamla' }
  ];

  // Haftalık 6. Sınıf Liderlik Tablosu (Redis Sorted Set senaryosuna uyumlu)
  const LEAGUE_PEERS = [
    { name: 'Zeynep K. (6-A)', xp: 460, streak: 6 },
    { name: 'Kerem A. (6-B)', xp: 390, streak: 5 },
    { name: 'Elif N. (6-A)', xp: 310, streak: 4 },
    { name: 'Mert Y. (6-C)', xp: 245, streak: 3 },
    { name: 'Defne S. (6-B)', xp: 170, streak: 2 },
    { name: 'Arda T. (6-C)', xp: 95, streak: 1 }
  ];

  global.ASIES_MATH_36 = {
    themes: THEMES,
    weeks: WEEKS,
    badges: BADGES,
    leaguePeers: LEAGUE_PEERS
  };
})(window);
