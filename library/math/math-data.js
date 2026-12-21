/**
 * ASIES — 6. Sınıf Matematik Müfredat, Test ve Kavram Kartı Veri Bankası
 * Yeni konu, soru veya kavram kartı eklemek için bu dosyadaki dizileri genişletmek yeterlidir.
 */
(function (global) {
  'use strict';

  const MATH_UNITS = [
    {
      id: 'u1',
      number: '1. Ünite',
      title: 'Doğal Sayılarla İşlemler',
      subtitle: 'Üslü ifadeler, işlem önceliği, bölünebilme ve asal sayılar',
      topics: [
        {
          id: 'u1-t1',
          title: 'Üslü İfadeler ve İşlem Önceliği',
          summary: 'Tekrarlı çarpımları üslü ifade olarak yazma ve çok adımlı işlemleri doğru sırayla çözme.',
          explanation: [
            'Bir doğal sayının kendisi ile tekrarlı çarpımının kısa gösterimine üslü ifade denir. Örneğin 3 × 3 × 3 × 3 = 3⁴ şeklinde yazılır. Burada 3 taban, 4 ise üstür (kuvvettir).',
            'Her doğal sayının 1. kuvveti kendisine eşittir (a¹ = a). Sıfır hariç her doğal sayının 0. kuvveti 1’e eşittir (a⁰ = 1). 1’in tüm doğal sayı kuvvetleri 1’dir.',
            'Birden fazla işlemin bulunduğu ifadelerde işlem önceliği sırasına uyulur: önce üslü ifadeler, sonra parantez içi işlemler, ardından çarpma veya bölme (soldan sağa), en son toplama veya çıkarma (soldan sağa) yapılır.'
          ],
          formulas: [
            'aⁿ = a × a × ... × a  (n tane a’nın çarpımı)',
            'İşlem Sırası: Üslü → Parantez → Çarpma/Bölme → Toplama/Çıkarma'
          ],
          examples: [
            {
              question: '2⁴ + 3 × (12 − 4) ÷ 6 işleminin sonucu kaçtır?',
              steps: [
                '1) Üslü ifade: 2⁴ = 2 × 2 × 2 × 2 = 16',
                '2) Parantez içi: 12 − 4 = 8',
                '3) Çarpma ve bölme (soldan sağa): 3 × 8 = 24, sonra 24 ÷ 6 = 4',
                '4) Toplama: 16 + 4 = 20'
              ],
              answer: '20'
            }
          ],
          tip: 'Çarpma ile bölme aynı önceliğe sahiptir; hangisi soldaysa önce o yapılır! Aynı kural toplama ve çıkarma için de geçerlidir.',
          quickNote: {
            title: 'Üslü İfadeler ve İşlem Önceliği',
            content: 'İşlem sırası: 1) Üslü ifadeler 2) Parantez içi 3) Çarpma/Bölme (soldan sağa) 4) Toplama/Çıkarma (soldan sağa). Ayrıca a¹ = a ve a⁰ = 1 (a ≠ 0).'
          }
        },
        {
          id: 'u1-t2',
          title: 'Bölünebilme Kuralları',
          summary: '2, 3, 4, 5, 6, 9 ve 10 ile kalansız bölünebilmeyi bölme yapmadan bulma.',
          explanation: [
            '2 ile bölünebilme: Birler basamağı çift (0, 2, 4, 6, 8) olan tüm sayılar 2 ile tam bölünür.',
            '3 ile bölünebilme: Rakamları toplamı 3’ün katı olan sayılar 3 ile tam bölünür. 9 ile bölünebilme: Rakamları toplamı 9’un katı olmalıdır.',
            '4 ile bölünebilme: Son iki basamağı 00 veya 4’ün katı olan sayılar 4’e tam bölünür.',
            '5 ile bölünebilme: Birler basamağı 0 veya 5 olmalıdır. 10 ile bölünebilme: Birler basamağı 0 olmalıdır.',
            '6 ile bölünebilme: Hem 2’ye hem de 3’e tam bölünebilen sayılar 6 ile tam bölünür.'
          ],
          formulas: [
            '6 ile bölünebilme ⇔ (2 ile tam bölünür) VE (3 ile tam bölünür)',
            '9 ile tam bölünen her sayı 3 ile de tam bölünür.'
          ],
          examples: [
            {
              question: '4.356 sayısı 2, 3, 4, 5, 6 ve 9 sayılarından hangilerine kalansız bölünür?',
              steps: [
                'Birler basamağı 6 (çift) → 2 ile tam bölünür, 5 ile bölünmez.',
                'Rakamları toplamı: 4 + 3 + 5 + 6 = 18 → hem 3’ün hem 9’un katı (3 ve 9 ile bölünür).',
                'Hem 2 hem 3 ile bölündüğü için 6 ile de tam bölünür.',
                'Son iki basamak 56 = 4 × 14 → 4 ile tam bölünür.'
              ],
              answer: '2, 3, 4, 6 ve 9 ile tam bölünür.'
            }
          ],
          tip: '3 ve 9 kuralları rakamlar toplamına, 2-5-10 kuralları son basamağa, 4 kuralı ise son iki basamağa bakar.',
          quickNote: {
            title: 'Bölünebilme Kuralları Özeti',
            content: '2: Son rakam çift | 3: Rakamlar toplamı 3’ün katı | 4: Son iki rakam 4’ün katı | 5: Son rakam 0/5 | 6: 2 ve 3’e bölünür | 9: Rakamlar toplamı 9’un katı | 10: Son rakam 0.'
          }
        },
        {
          id: 'u1-t3',
          title: 'Çarpanlar, Katlar ve Asal Sayılar',
          summary: 'Bir sayının çarpanlarını bulma, asal sayıları tanıma ve asal çarpanlara ayırma.',
          explanation: [
            'Bir doğal sayıyı kalansız bölen her doğal sayıya o sayının çarpanı (böleni) denir. Örneğin 12’nin çarpanları: 1, 2, 3, 4, 6, 12.',
            '1 ve kendisinden başka böleni olmayan 1’den büyük doğal sayılara asal sayı denir. İlk asal sayılar: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29...',
            'En küçük asal sayı 2’dir ve 2’den başka çift asal sayı yoktur. 1 sayısı asal değildir!'
          ],
          formulas: [
            'En küçük asal sayı = 2 (tek çift asal sayı)',
            'Örnek Asal Çarpan Ayrımı: 60 = 2² × 3 × 5'
          ],
          examples: [
            {
              question: '72 sayısını asal çarpanlarının çarpımı şeklinde yazınız.',
              steps: [
                '72 ÷ 2 = 36',
                '36 ÷ 2 = 18',
                '18 ÷ 2 = 9',
                '9 ÷ 3 = 3, 3 ÷ 3 = 1',
                'Sonuç: 2 × 2 × 2 × 3 × 3 = 2³ × 3²'
              ],
              answer: '2³ × 3² (Asal çarpanları: 2 ve 3)'
            }
          ],
          tip: '1 sayısı asal değildir! Sınavlarda en sık düşülen tuzak 1’i veya 9’u (3×3) asal sanmaktır.',
          quickNote: {
            title: 'Asal Sayılar ve Çarpanlar',
            content: 'Asal sayılar yalnızca 1’e ve kendisine bölünür (2, 3, 5, 7, 11, 13, 17, 19...). 1 asal değildir. 2 en küçük ve tek çift asal sayıdır.'
          }
        }
      ]
    },
    {
      id: 'u2',
      number: '2. Ünite',
      title: 'Tam Sayılar ve Kesirlerle İşlemler',
      subtitle: 'Pozitif/negatif tam sayılar, mutlak değer ve kesirlerde dört işlem',
      topics: [
        {
          id: 'u2-t1',
          title: 'Tam Sayılar ve Mutlak Değer',
          summary: 'Sayı doğrusunda tam sayıları sıralama ve bir sayının sıfıra uzaklığını (mutlak değer) bulma.',
          explanation: [
            'Sıfırın sağındaki sayılar pozitif tam sayılar (+1, +2, +3...), solundaki sayılar negatif tam sayılar (−1, −2, −3...) olarak adlandırılır. 0’ın işareti yoktur (ne pozitif ne negatif).',
            'Sayı doğrusunda sağa doğru gidildikçe sayılar büyür, sola doğru gidildikçe küçülür. Bu yüzden −2 sayısı −10’dan büyüktür (−2 > −10).',
            'Bir tam sayının sayı doğrusunda 0’a olan uzaklığına mutlak değer denir ve |a| ile gösterilir. Uzaklık negatif olamayacağı için mutlak değer sonucu asla negatif olmaz.'
          ],
          formulas: [
            '|−7| = 7   |   |+7| = 7   |   |0| = 0',
            'Negatif sayılarda 0’a yakın olan daha büyüktür: −1 > −5'
          ],
          examples: [
            {
              question: '|−9| + |+4| − |−3| işleminin sonucu kaçtır?',
              steps: [
                '|−9| = 9',
                '|+4| = 4',
                '|−3| = 3',
                '9 + 4 − 3 = 10'
              ],
              answer: '10'
            }
          ],
          tip: 'Sıcaklık −2°C iken −8°C’den daha sıcaktır. Negatif sayıları sıralarken termometreyi düşün!',
          quickNote: {
            title: 'Tam Sayılar & Mutlak Değer',
            content: 'Sayı doğrusunda sağdaki sayı her zaman büyüktür (−1 > −8). Mutlak değer |x| sayının 0’a uzaklığıdır ve her zaman ≥ 0 olur: |−6| = 6.'
          }
        },
        {
          id: 'u2-t2',
          title: 'Kesirlerle Toplama ve Çıkarma',
          summary: 'Paydaları eşitleyerek kesirlerle toplama ve çıkarma işlemleri yapma.',
          explanation: [
            'Kesirlerle toplama veya çıkarma yapabilmek için paydaların eşit olması gerekir. Paydalar eşit değilse genişletme veya sadeleştirme ile paydalar eşitlenir.',
            'Paydalar eşitlendikten sonra yalnızca paylar toplanır ya da çıkarılır; ortak payda aynen yazılır.',
            'Tam sayılı kesirlerle işlem yaparken önce bileşik kesre çevirmek hata riskini büyük ölçüde azaltır.'
          ],
          formulas: [
            'a/c + b/c = (a + b) / c',
            'a/c − b/c = (a − b) / c'
          ],
          examples: [
            {
              question: '2/3 + 1/4 işleminin sonucu kaçtır?',
              steps: [
                'Ortak payda 12’dir: 2/3 kesrini 4 ile, 1/4 kesrini 3 ile genişletiriz.',
                '8/12 + 3/12 = 11/12'
              ],
              answer: '11/12'
            }
          ],
          tip: 'Paydaları asla toplama veya çıkarma! İşlem sonunda kesri en sade haline getirmeyi unutma.',
          quickNote: {
            title: 'Kesirlerde Toplama & Çıkarma',
            content: 'Önce paydaları eşitle (genişlet/sadeleştir), sonra sadece payları topla veya çıkar; ortak payda aynı kalır.'
          }
        },
        {
          id: 'u2-t3',
          title: 'Kesirlerle Çarpma ve Bölme',
          summary: 'Payları ve paydaları çarparak çarpma, ikinci kesri ters çevirip çarparak bölme yapma.',
          explanation: [
            'Kesirlerle çarpma yaparken payda eşitlemeye gerek yoktur! Paylar çarpılıp paya, paydalar çarpılıp paydaya yazılır. Çapraz sadeleştirme yapmak işlemi çok kolaylaştırır.',
            'Kesirlerle bölme yaparken birinci kesir aynen yazılır, ikinci kesir ters çevrilir (pay ile payda yer değiştirir) ve çarpma işlemi yapılır.',
            'Bir doğal sayı ile kesir çarpılırken veya bölünürken doğal sayının gizli paydası 1 olarak yazılır (örneğin 5 = 5/1).'
          ],
          formulas: [
            'Çarpma: (a/b) × (c/d) = (a × c) / (b × d)',
            'Bölme: (a/b) ÷ (c/d) = (a/b) × (d/c)'
          ],
          examples: [
            {
              question: '(3/5) ÷ (9/10) işleminin sonucu kaçtır?',
              steps: [
                'Birinci kesri aynen yaz, ikinciyi ters çevirip çarp: (3/5) × (10/9)',
                'Çapraz sadeleştir: 3 ile 9 → 1 ve 3; 10 ile 5 → 2 ve 1',
                'Çarp: (1 × 2) / (1 × 3) = 2/3'
              ],
              answer: '2/3'
            }
          ],
          tip: 'Bölmede akılda tut: "Birinci aynen kalır, ikinci takla atar, işlem çarpmaya döner!"',
          quickNote: {
            title: 'Kesirlerde Çarpma & Bölme',
            content: 'Çarpma: pay×pay / payda×payda (payda eşitleme yok). Bölme: 1. kesir aynen × 2. kesrin tersi.'
          }
        }
      ]
    },
    {
      id: 'u3',
      number: '3. Ünite',
      title: 'Ondalık Gösterim ve Oran',
      subtitle: 'Ondalık çözümleme, yuvarlama, çarpma-bölme ve iki çokluğun oranı',
      topics: [
        {
          id: 'u3-t1',
          title: 'Ondalık Gösterim Çözümleme ve Yuvarlama',
          summary: 'Ondalık basamak adlarını tanıma, çözümleme ve istenen basamağa yuvarlama.',
          explanation: [
            'Virgülden sonraki ilk basamak onda birler (0,1), ikinci basamak yüzde birler (0,01), üçüncü basamak binde birler (0,001) basamağıdır.',
            'Bir ondalık gösterimi basamak değerlerinin toplamı şeklinde yazmaya çözümleme denir.',
            'Yuvarlama yaparken istenen basamağın hemen sağındaki rakama bakılır: 5 veya 5’ten büyükse basamak 1 artırılır, 5’ten küçükse aynen kalır; sağındaki tüm rakamlar atılır.'
          ],
          formulas: [
            '24,37 = 2×10 + 4×1 + 3×0,1 + 7×0,01',
            'Sağdaki rakam ≥ 5 → +1 artır | < 5 → aynı kalsın'
          ],
          examples: [
            {
              question: '7,468 sayısını onda birler basamağına yuvarlayınız.',
              steps: [
                'Onda birler basamağındaki rakam 4’tür.',
                'Hemen sağındaki rakam 6’dır (6 ≥ 5).',
                '4 rakamı 1 artarak 5 olur, sağdakiler atılır → 7,5'
              ],
              answer: '7,5'
            }
          ],
          tip: 'Ondalık sayının en sağına eklenen sıfırlar sayının değerini değiştirmez: 2,4 = 2,40 = 2,400.',
          quickNote: {
            title: 'Ondalık Çözümleme & Yuvarlama',
            content: 'Basamaklar: onda birler (0,1), yüzde birler (0,01), binde birler (0,001). Yuvarlamada sağdaki rakam ≥ 5 ise basamak 1 artar.'
          }
        },
        {
          id: 'u3-t2',
          title: 'Ondalık Gösterimlerle Çarpma ve Bölme',
          summary: 'Virgüllü sayılarla çarpma ve bölme kuralları.',
          explanation: [
            'Çarpma yaparken önce virgül yokmuş gibi doğal sayılar çarpılır. Sonra çarpanlardaki toplam ondalık basamak sayısı kadar sonuçta sağdan sola virgül kaydırılır.',
            'Bölme yaparken bölen sayıyı virgülden kurtarmak için hem bölünen hem bölen aynı 10’un kuvvetiyle (10, 100, 1000) çarpılır, ardından normal bölme yapılır.'
          ],
          formulas: [
            '1,2 × 0,4 → 12 × 4 = 48 → 2 basamak kaydır → 0,48',
            '3,6 ÷ 0,9 = 36 ÷ 9 = 4'
          ],
          examples: [
            {
              question: '2,5 × 0,3 işleminin sonucu kaçtır?',
              steps: [
                'Virgülsüz çarp: 25 × 3 = 75',
                'Toplam ondalık basamak sayısı: 1 + 1 = 2',
                '75’te sağdan sola 2 basamak kaydır: 0,75'
              ],
              answer: '0,75'
            }
          ],
          tip: 'Bir ondalık sayıyı 10 ile çarpmak virgülü 1 basamak sağa, 10’a bölmek 1 basamak sola kaydırır.',
          quickNote: {
            title: 'Ondalık Çarpma & Bölme',
            content: 'Çarpmada virgülsüz çarp, toplam ondalık basamak kadar sola virgül koy. Bölmede bölen ve bölüneni aynı sayıda virgül sağa kaydır.'
          }
        },
        {
          id: 'u3-t3',
          title: 'Oran',
          summary: 'İki çokluğun bölme yoluyla karşılaştırılması, birimli ve birimsiz oran.',
          explanation: [
            'İki çokluğun birbirine bölünerek karşılaştırılmasına oran denir. a’nın b’ye oranı a/b, a:b veya "a bölü b" şeklinde gösterilir.',
            'Aynı birimdeki iki çokluğun oranına birimsiz oran denir (örneğin 30 cm / 50 cm = 3/5).',
            'Farklı birimdeki iki çokluğun oranına birimli oran denir (örneğin 180 km / 2 saat = 90 km/saat).'
          ],
          formulas: [
            'a’nın b’ye oranı = a / b  (sıra çok önemlidir!)',
            'Hız = Yol / Zaman (birimli oran örneği)'
          ],
          examples: [
            {
              question: 'Bir sınıfta 12 kız, 18 erkek öğrenci vardır. Kız öğrencilerin tüm sınıfa oranı kaçtır?',
              steps: [
                'Tüm sınıf = 12 + 18 = 30 öğrenci',
                'Kızlar / Tüm sınıf = 12 / 30',
                '6 ile sadeleştir: 2 / 5'
              ],
              answer: '2/5'
            }
          ],
          tip: 'Oranda ilk söylenen çokluk paya, ikinci söylenen çokluk paydaya yazılır!',
          quickNote: {
            title: 'Oran (Birimli ve Birimsiz)',
            content: 'İlk söylenen paya, ikinci paydaya yazılır. Aynı birimler sadeleşir (birimsiz oran), farklı birimler kalır (ör. km/saat — birimli oran).'
          }
        }
      ]
    },
    {
      id: 'u4',
      number: '4. Ünite',
      title: 'Cebirsel İfadeler ve Veri Analizi',
      subtitle: 'Değişkenler, katsayılar, sabit terim, aritmetik ortalama ve açıklık',
      topics: [
        {
          id: 'u4-t1',
          title: 'Cebirsel İfadeler ve Değer Bulma',
          summary: 'Sözel ifadeleri cebirsel yazma, terim-katsayı-sabit terim belirleme ve değişken yerine değer koyma.',
          explanation: [
            'En az bir değişken (x, y, a, n gibi harfler) ve işlem içeren ifadelere cebirsel ifade denir. Örnek: 3x + 5.',
            'Toplama veya çıkarma işaretleriyle ayrılan her bir parçaya terim, değişkenin önündeki sayıya katsayı, yanında değişken bulunmayan terime sabit terim denir.',
            'Cebirsel ifadenin değerini bulmak için değişkenin yerine verilen sayı yazılır ve işlem önceliğine göre hesaplanır.'
          ],
          formulas: [
            '4x − 7 ifadesinde: Terimler = 4x, −7 | Katsayılar = 4, −7 | Sabit terim = −7',
            'x = 5 için 4x − 7 = 4×5 − 7 = 13'
          ],
          examples: [
            {
              question: '"Bir sayının 3 katının 4 eksiği" ifadesini cebirsel yazınız ve x = 6 için değerini bulunuz.',
              steps: [
                'Sayı x olsun → 3 katı 3x → 4 eksiği 3x − 4',
                'x = 6 yazalım: 3 × 6 − 4 = 18 − 4 = 14'
              ],
              answer: '3x − 4 ve değeri 14'
            }
          ],
          tip: 'Bir terimin önündeki eksi (−) işareti o terimin katsayısına dahildir! (4x − 7’de sabit terim 7 değil, −7’dir.)',
          quickNote: {
            title: 'Cebirsel İfadeler',
            content: 'Değişken: harf | Katsayı: sayı çarpanı (işaretiyle birlikte!) | Sabit terim: harfsiz terim. Değer bulurken harf yerine sayı yaz.'
          }
        },
        {
          id: 'u4-t2',
          title: 'Aritmetik Ortalama ve Açıklık',
          summary: 'Veri gruplarını ortalama ve açıklık değerleriyle yorumlama ve karşılaştırma.',
          explanation: [
            'Aritmetik ortalama, bir veri grubundaki tüm sayıların toplamının veri sayısına bölünmesiyle bulunur.',
            'Açıklık, bir veri grubundaki en büyük değer ile en küçük değer arasındaki farktır. Açıklık ne kadar küçükse veriler birbirine o kadar yakındır (tutarlıdır).'
          ],
          formulas: [
            'Aritmetik Ortalama = (Verilerin Toplamı) ÷ (Veri Sayısı)',
            'Açıklık = En Büyük Veri − En Küçük Veri'
          ],
          examples: [
            {
              question: '70, 85, 90, 75 notlarının aritmetik ortalamasını ve açıklığını bulunuz.',
              steps: [
                'Toplam: 70 + 85 + 90 + 75 = 320',
                'Ortalama: 320 ÷ 4 = 80',
                'Açıklık: 90 − 70 = 20'
              ],
              answer: 'Ortalama: 80, Açıklık: 20'
            }
          ],
          tip: 'İki öğrencinin ortalaması eşitse, açıklığı daha küçük olan öğrenci daha istikrarlı (tutarlı) performans göstermiştir.',
          quickNote: {
            title: 'Aritmetik Ortalama ve Açıklık',
            content: 'Ortalama = Toplam ÷ Adet. Açıklık = En Büyük − En Küçük. Küçük açıklık = daha tutarlı veriler.'
          }
        }
      ]
    },
    {
      id: 'u5',
      number: '5. Ünite',
      title: 'Açılar ve Alan Ölçme',
      subtitle: 'Tümler, bütünler, ters açılar; üçgen ve paralelkenarın alanı',
      topics: [
        {
          id: 'u5-t1',
          title: 'Tümler, Bütünler ve Ters Açılar',
          summary: 'Açı çiftlerini tanıma ve verilmeyen açı ölçülerini hesaplama.',
          explanation: [
            'Ölçüleri toplamı 90° olan iki açıya tümler açılar denir. Örneğin 35°’nin tümleri 90° − 35° = 55°’dir.',
            'Ölçüleri toplamı 180° olan iki açıya bütünler açılar denir. Örneğin 110°’nin bütünleri 180° − 110° = 70°’dir.',
            'Kesişen iki doğrunun oluşturduğu karşılıklı açılara ters açılar denir ve ters açıların ölçüleri her zaman birbirine eşittir.'
          ],
          formulas: [
            'Tümler Açılar: a + b = 90°',
            'Bütünler Açılar: a + b = 180°',
            'Ters Açılar: Karşılıklı açılar eşittir (a = c)'
          ],
          examples: [
            {
              question: 'Bütünleri 125° olan açının tümleri kaç derecedir?',
              steps: [
                'Önce açıyı bulalım: 180° − 125° = 55°',
                '55°’nin tümleri: 90° − 55° = 35°'
              ],
              answer: '35°'
            }
          ],
          tip: 'Harf sayısından hatırla: "Tümler" (6 harf → 90°), "Bütünler" (8 harf → 180°). Daha uzun kelime daha büyük açı!',
          quickNote: {
            title: 'Tümler, Bütünler & Ters Açılar',
            content: 'Tümler toplamı 90°, Bütünler toplamı 180°. Kesişen doğrularda karşılıklı ters açılar birbirine eşittir.'
          }
        },
        {
          id: 'u5-t2',
          title: 'Üçgen ve Paralelkenarın Alanı',
          summary: 'Taban ve yüksekliği kullanarak üçgen ve paralelkenar alanlarını hesaplama.',
          explanation: [
            'Paralelkenarın alanı, bir kenar uzunluğu (taban) ile o kenara ait yüksekliğin çarpımına eşittir.',
            'Üçgenin alanı ise bir kenar uzunluğu ile o kenara ait yüksekliğin çarpımının yarısına eşittir.',
            'Dikkat: Yükseklik her zaman seçilen tabana dik (90°) inen doğru parçasıdır!'
          ],
          formulas: [
            'Paralelkenar Alanı = taban × yükseklik  (A = a × h)',
            'Üçgen Alanı = (taban × yükseklik) ÷ 2  (A = (a × h) / 2)'
          ],
          examples: [
            {
              question: 'Tabanı 12 cm ve bu tabana ait yüksekliği 7 cm olan üçgenin alanı kaç cm²’dir?',
              steps: [
                'Formül: (taban × yükseklik) ÷ 2',
                '(12 × 7) ÷ 2 = 84 ÷ 2 = 42 cm²'
              ],
              answer: '42 cm²'
            }
          ],
          tip: 'Üçgen alanında 2’ye bölmeyi asla unutma! Aynı taban ve yüksekliğe sahip üçgen, paralelkenarın tam yarısıdır.',
          quickNote: {
            title: 'Üçgen ve Paralelkenar Alanı',
            content: 'Paralelkenar Alanı = a × h. Üçgen Alanı = (a × h) ÷ 2. Yükseklik her zaman ilgili tabana dik olmalıdır.'
          }
        }
      ]
    },
    {
      id: 'u6',
      number: '6. Ünite',
      title: 'Çember, Hacim ve Sıvı Ölçme',
      subtitle: 'Çemberin çevresi, pi sayısı, dikdörtgenler prizması hacmi ve litre dönüşümleri',
      topics: [
        {
          id: 'u6-t1',
          title: 'Çemberin Çevresi ve Pi (π) Sayısı',
          summary: 'Yarıçap, çap kavramları ve çemberin çevre uzunluğunu hesaplama.',
          explanation: [
            'Çemberin merkezinden çember üzerindeki herhangi bir noktaya olan uzaklığa yarıçap (r), merkezden geçen ve çemberin iki noktasını birleştiren doğru parçasına çap (R = 2r) denir.',
            'Tüm çemberlerde çevre uzunluğunun çap uzunluğuna oranı sabittir ve bu sayıya Pi (π) denir. Sorularda genellikle π = 3 veya π = 3,14 alınır.'
          ],
          formulas: [
            'Çap: R = 2 × r',
            'Çevre: Ç = 2 × π × r  (veya Ç = π × R)'
          ],
          examples: [
            {
              question: 'Yarıçapı 5 cm olan çemberin çevresi kaç cm’dir? (π = 3 alınız.)',
              steps: [
                'Ç = 2 × π × r',
                'Ç = 2 × 3 × 5 = 30 cm'
              ],
              answer: '30 cm'
            }
          ],
          tip: 'Soruda verilen değerin yarıçap (r) mı yoksa çap (R) mı olduğuna mutlaka dikkat et!',
          quickNote: {
            title: 'Çemberin Çevresi',
            content: 'Çap R = 2r. Çevre = 2 × π × r = π × R. Soruda π için verilen değere (3, 3,14 veya 22/7) dikkat et.'
          }
        },
        {
          id: 'u6-t2',
          title: 'Dikdörtgenler Prizması Hacmi ve Sıvı Ölçme',
          summary: 'Prizma hacmini hesaplama ve hacim ile sıvı ölçü birimleri arasında dönüşüm yapma.',
          explanation: [
            'Bir cismin uzayda kapladığı yere hacim denir. Dikdörtgenler prizmasının hacmi üç farklı ayrıtının (en, boy, yükseklik) çarpımıyla bulunur.',
            'Hacim birimleri biner biner büyür ve küçülür (1 m³ = 1000 dm³, 1 dm³ = 1000 cm³).',
            'Sıvı ölçmede en kritik köprü: 1 dm³ = 1 litre (L) ve 1 cm³ = 1 mililitre (mL)!'
          ],
          formulas: [
            'Prizma Hacmi = en × boy × yükseklik  (V = a × b × c)',
            '1 dm³ = 1 L   |   1 L = 1000 mL   |   1 cm³ = 1 mL'
          ],
          examples: [
            {
              question: 'Ayrıtları 4 dm, 3 dm ve 5 dm olan akvaryum en fazla kaç litre su alır?',
              steps: [
                'Hacim = 4 × 3 × 5 = 60 dm³',
                '1 dm³ = 1 L olduğu için 60 dm³ = 60 litre'
              ],
              answer: '60 litre'
            }
          ],
          tip: 'Hacim birimlerinde her basamak 1000 kat değişir, sıvı birimlerinde (L → dL → cL → mL) her basamak 10 kat değişir.',
          quickNote: {
            title: 'Hacim ve Sıvı Ölçme Köprüsü',
            content: 'Dikdörtgenler Prizması V = a × b × c. Temel eşitlikler: 1 dm³ = 1 L, 1 cm³ = 1 mL, 1 L = 1000 mL.'
          }
        }
      ]
    }
  ];

  const MATH_QUIZ = [
    // Ünite 1
    {
      id: 'q1',
      unitId: 'u1',
      question: '3³ + 2⁴ ÷ 4 işleminin sonucu kaçtır?',
      options: ['29', '31', '35', '11'],
      correctIndex: 1,
      explanation: 'Önce üslü ifadeler: 3³ = 27 ve 2⁴ = 16. Sonra bölme: 16 ÷ 4 = 4. En son toplama: 27 + 4 = 31.'
    },
    {
      id: 'q2',
      unitId: 'u1',
      question: 'Aşağıdaki sayılardan hangisi hem 3 hem de 4 ile kalansız bölünür?',
      options: ['124', '216', '318', '422'],
      correctIndex: 1,
      explanation: '216’nın rakamları toplamı 2+1+6 = 9 (3’e bölünür) ve son iki basamağı 16 (4’e bölünür).'
    },
    {
      id: 'q3',
      unitId: 'u1',
      question: 'Aşağıdakilerden hangisi asal sayı değildir?',
      options: ['2', '13', '29', '51'],
      correctIndex: 3,
      explanation: '51 sayısının rakamları toplamı 5+1 = 6 olduğu için 3’e bölünür (51 = 3 × 17); bu yüzden asal değildir.'
    },
    {
      id: 'q4',
      unitId: 'u1',
      question: '48 sayısının asal çarpanları aşağıdakilerden hangisidir?',
      options: ['2 ve 3', '2, 3 ve 4', '2 ve 6', '3 ve 4'],
      correctIndex: 0,
      explanation: '48 = 2⁴ × 3 olduğundan asal çarpanları yalnızca 2 ve 3’tür.'
    },
    // Ünite 2
    {
      id: 'q5',
      unitId: 'u2',
      question: '−7, +2, −1, 0, −12 tam sayılarından en küçüğü hangisidir?',
      options: ['−1', '0', '−7', '−12'],
      correctIndex: 3,
      explanation: 'Sayı doğrusunda en solda bulunan sayı −12 olduğu için en küçük sayı −12’dir.'
    },
    {
      id: 'q6',
      unitId: 'u2',
      question: '|−8| + |−5| − |+3| işleminin sonucu kaçtır?',
      options: ['0', '10', '16', '−10'],
      correctIndex: 1,
      explanation: '|−8| = 8, |−5| = 5 ve |+3| = 3’tür. 8 + 5 − 3 = 10 bulunur.'
    },
    {
      id: 'q7',
      unitId: 'u2',
      question: '(3/4) × (8/9) işleminin en sade sonucu kaçtır?',
      options: ['1/3', '2/3', '3/2', '6/13'],
      correctIndex: 1,
      explanation: 'Paylar çarpımı 24, paydalar çarpımı 36 → 24/36, 12 ile sadeleşirse 2/3 olur.'
    },
    {
      id: 'q8',
      unitId: 'u2',
      question: '(2/5) ÷ (4/15) işleminin sonucu kaçtır?',
      options: ['8/75', '3/2', '2/3', '6/5'],
      correctIndex: 1,
      explanation: '(2/5) × (15/4) = 30/20 = 3/2 bulunur.'
    },
    // Ünite 3
    {
      id: 'q9',
      unitId: 'u3',
      question: '14,758 ondalık gösteriminin onda birler basamağına yuvarlanmış hali nedir?',
      options: ['14,7', '14,8', '14,76', '15'],
      correctIndex: 1,
      explanation: 'Onda birler basamağındaki 7’nin sağında 5 olduğu için 7 bir artar → 14,8.'
    },
    {
      id: 'q10',
      unitId: 'u3',
      question: '0,6 × 0,4 işleminin sonucu kaçtır?',
      options: ['2,4', '0,24', '0,024', '24'],
      correctIndex: 1,
      explanation: '6 × 4 = 24. Toplam 2 ondalık basamak olduğu için sağdan sola 2 basamak kaydırılır → 0,24.'
    },
    {
      id: 'q11',
      unitId: 'u3',
      question: '4,5 ÷ 0,5 işleminin sonucu kaçtır?',
      options: ['0,9', '9', '90', '0,09'],
      correctIndex: 1,
      explanation: 'Her iki sayıyı 10 ile çarparsak 45 ÷ 5 = 9 olur.'
    },
    {
      id: 'q12',
      unitId: 'u3',
      question: 'Bir sepette 8 elma ve 12 armut vardır. Elmaların armutlara oranı kaçtır?',
      options: ['3/2', '2/3', '2/5', '3/5'],
      correctIndex: 1,
      explanation: 'Elma / Armut = 8 / 12 = 2 / 3.'
    },
    // Ünite 4
    {
      id: 'q13',
      unitId: 'u4',
      question: '5x − 9 cebirsel ifadesinde x = 4 için değer kaçtır?',
      options: ['11', '29', '16', '1'],
      correctIndex: 0,
      explanation: '5 × 4 − 9 = 20 − 9 = 11.'
    },
    {
      id: 'q14',
      unitId: 'u4',
      question: '6a + 3b − 8 cebirsel ifadesinin sabit terimi kaçtır?',
      options: ['8', '−8', '6', '3'],
      correctIndex: 1,
      explanation: 'Yanında değişken bulunmayan terim işaretiyle birlikte −8’dir.'
    },
    {
      id: 'q15',
      unitId: 'u4',
      question: '12, 18, 24, 26 sayılarının aritmetik ortalaması kaçtır?',
      options: ['18', '19', '20', '21'],
      correctIndex: 2,
      explanation: 'Toplam = 12 + 18 + 24 + 26 = 80. Ortalama = 80 ÷ 4 = 20.'
    },
    {
      id: 'q16',
      unitId: 'u4',
      question: '15, 29, 8, 42, 19 veri grubunun açıklığı kaçtır?',
      options: ['27', '34', '33', '24'],
      correctIndex: 1,
      explanation: 'En büyük değer 42, en küçük değer 8’dir. Açıklık = 42 − 8 = 34.'
    },
    // Ünite 5
    {
      id: 'q17',
      unitId: 'u5',
      question: '38°’lik açının tümleri kaç derecedir?',
      options: ['142°', '52°', '62°', '42°'],
      correctIndex: 1,
      explanation: 'Tümler açıların toplamı 90°’dir: 90° − 38° = 52°.'
    },
    {
      id: 'q18',
      unitId: 'u5',
      question: '65°’lik açının bütünleri kaç derecedir?',
      options: ['25°', '125°', '115°', '105°'],
      correctIndex: 2,
      explanation: 'Bütünler açıların toplamı 180°’dir: 180° − 65° = 115°.'
    },
    {
      id: 'q19',
      unitId: 'u5',
      question: 'Tabanı 10 cm, bu tabana ait yüksekliği 6 cm olan üçgenin alanı kaç cm²’dir?',
      options: ['60', '30', '16', '32'],
      correctIndex: 1,
      explanation: 'Üçgenin alanı = (10 × 6) ÷ 2 = 30 cm².'
    },
    {
      id: 'q20',
      unitId: 'u5',
      question: 'Tabanı 9 cm, yüksekliği 5 cm olan paralelkenarın alanı kaç cm²’dir?',
      options: ['22,5', '45', '28', '90'],
      correctIndex: 1,
      explanation: 'Paralelkenarın alanı = taban × yükseklik = 9 × 5 = 45 cm².'
    },
    // Ünite 6
    {
      id: 'q21',
      unitId: 'u6',
      question: 'Yarıçapı 7 cm olan çemberin çevresi kaç cm’dir? (π = 3 alınız.)',
      options: ['21', '42', '28', '14'],
      correctIndex: 1,
      explanation: 'Çevre = 2 × π × r = 2 × 3 × 7 = 42 cm.'
    },
    {
      id: 'q22',
      unitId: 'u6',
      question: 'Ayrıtları 2 cm, 5 cm ve 6 cm olan dikdörtgenler prizmasının hacmi kaç cm³’tür?',
      options: ['13', '30', '60', '120'],
      correctIndex: 2,
      explanation: 'Hacim = 2 × 5 × 6 = 60 cm³.'
    },
    {
      id: 'q23',
      unitId: 'u6',
      question: '4 dm³ su kaç litreye eşittir?',
      options: ['0,4 L', '4 L', '40 L', '4000 L'],
      correctIndex: 1,
      explanation: '1 dm³ = 1 L olduğu için 4 dm³ = 4 litredir.'
    },
    {
      id: 'q24',
      unitId: 'u6',
      question: '2,5 litre süt kaç mililitredir?',
      options: ['25 mL', '250 mL', '2500 mL', '25000 mL'],
      correctIndex: 2,
      explanation: '1 L = 1000 mL olduğu için 2,5 × 1000 = 2500 mL.'
    }
  ];

  const MATH_FLASHCARDS = [
    { unitId: 'u1', term: 'Üslü İfade (aⁿ)', definition: 'a tabanının kendisiyle n kez çarpımının kısa yazılışıdır. (a⁰ = 1, a ≠ 0)' },
    { unitId: 'u1', term: 'İşlem Önceliği', definition: 'Sıra: 1) Üslü ifadeler, 2) Parantez içi, 3) Çarpma/Bölme (soldan sağa), 4) Toplama/Çıkarma.' },
    { unitId: 'u1', term: 'Asal Sayı', definition: 'Yalnızca 1’e ve kendisine bölünebilen 1’den büyük doğal sayılardır. En küçüğü 2’dir.' },
    { unitId: 'u1', term: '6 ile Bölünebilme', definition: 'Hem 2’ye (çift) hem de 3’e (rakamları toplamı 3’ün katı) kalansız bölünen sayılar 6’ya bölünür.' },
    { unitId: 'u2', term: 'Mutlak Değer |a|', definition: 'Bir tam sayının sayı doğrusunda 0’a olan uzaklığıdır. Asla negatif olamaz.' },
    { unitId: 'u2', term: 'Kesirlerde Çarpma', definition: 'Payda eşitlemeden paylar çarpılıp paya, paydalar çarpılıp paydaya yazılır.' },
    { unitId: 'u2', term: 'Kesirlerde Bölme', definition: 'Birinci kesir aynen yazılır, ikinci kesir ters çevrilip çarpılır.' },
    { unitId: 'u3', term: 'Ondalık Yuvarlama', definition: 'İstenen basamağın sağındaki rakam 5 veya büyükse basamak 1 artar, 5’ten küçükse değişmez.' },
    { unitId: 'u3', term: 'Birimli Oran', definition: 'Farklı birimlerdeki iki çokluğun karşılaştırılmasıdır (örneğin km/saat).' },
    { unitId: 'u3', term: 'Birimsiz Oran', definition: 'Aynı birimdeki iki çokluğun oranıdır; birimler sadeleşir (örneğin 3 cm / 5 cm = 3/5).' },
    { unitId: 'u4', term: 'Sabit Terim', definition: 'Cebirsel ifadede yanında değişken (harf) bulunmayan terimdir; önündeki işaretle alınır.' },
    { unitId: 'u4', term: 'Aritmetik Ortalama', definition: 'Tüm verilerin toplamının veri sayısına bölümüdür.' },
    { unitId: 'u4', term: 'Açıklık', definition: 'Veri grubundaki en büyük değer ile en küçük değer arasındaki farktır.' },
    { unitId: 'u5', term: 'Tümler Açılar', definition: 'Ölçüleri toplamı 90° olan iki açıdır.' },
    { unitId: 'u5', term: 'Bütünler Açılar', definition: 'Ölçüleri toplamı 180° olan iki açıdır.' },
    { unitId: 'u5', term: 'Üçgenin Alanı', definition: 'Bir kenar (taban) ile o kenara ait yüksekliğin çarpımının yarısıdır: (a × h) ÷ 2.' },
    { unitId: 'u6', term: 'Çemberin Çevresi', definition: 'Ç = 2 × π × r veya Ç = π × R formülüyle hesaplanır.' },
    { unitId: 'u6', term: '1 dm³ = 1 Litre', definition: 'Hacim ve sıvı ölçme birimleri arasındaki temel dönüşüm köprüsüdür (1 cm³ = 1 mL).' }
  ];

  global.ASIES_MATH_DATA = {
    units: MATH_UNITS,
    quiz: MATH_QUIZ,
    flashcards: MATH_FLASHCARDS
  };
})(window);
