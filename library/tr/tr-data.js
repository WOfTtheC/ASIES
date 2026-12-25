/**
 * ASIES — 6. Sınıf Türkçe Etkileşimli Veri Katmanı (tr-data.js)
 * Kaynak: MEB 2025/2026 TYMM 6. Sınıf Türkçe Ders Kitabı 1. Kitap (177 s.) ve 2. Kitap (160 s.)
 * İçerik: Rütbeler, 6 Tema Metası, 4 Canlı Dil Atölyesi, 6 Etkileşimli Oyun,
 *         54 Kartlık Hazine Sandığı ve 12 Hızlı Tekrar Hap Kartı.
 */
(function (global) {
  'use strict';

  const RANKS = [
    { minXp: 0, title: 'Çırak Okur', badge: 'Sayfa I' },
    { minXp: 120, title: 'Kelime Seyyahı', badge: 'Sayfa II' },
    { minXp: 300, title: 'Söz Ustası', badge: 'Sayfa III' },
    { minXp: 550, title: 'Dil Kâşifi', badge: 'Sayfa IV' },
    { minXp: 850, title: 'Türkçe Bilgini', badge: 'Baş Bilge' }
  ];

  /* ==========================================================================
     6 TEMA META BİLGİLERİ (1. & 2. DERS KİTABI)
     ========================================================================== */
  const THEMES = [
    {
      id: 't1',
      number: 1,
      book: 1,
      bookLabel: '1. Kitap • 1. Dönem',
      pages: 's. 10–65',
      title: 'Dilimizin Zenginliği',
      subtitle: 'Söz varlığımız, Türkçe karşılıklar, açıklayıcı metin yapısı, virgül ve de/ki/mi yazımı.'
    },
    {
      id: 't2',
      number: 2,
      book: 1,
      bookLabel: '1. Kitap • 1. Dönem',
      pages: 's. 66–115',
      title: 'Bağımsızlık Yolu',
      subtitle: 'Kök, yapım ve çekim ekleri, benzetme, hikâye unsurları, zıt anlam ve da/de yazımı.'
    },
    {
      id: 't3',
      number: 3,
      book: 1,
      bookLabel: '1. Kitap • 1. Dönem',
      pages: 's. 116–171',
      title: 'Farklı Dünyalar',
      subtitle: '7 ses olayı, soru sorma stratejisi, sayısal veriler, tanık gösterme ve iki nokta (:).'
    },
    {
      id: 't4',
      number: 4,
      book: 2,
      bookLabel: '2. Kitap • 2. Dönem',
      pages: 's. 10–63',
      title: 'İletişim ve Sosyal İlişkiler',
      subtitle: 'Abartma, ben dili–sen dili, geçiş-bağlantı ifadeleri, kronolojik ve karşılaştırma metinleri.'
    },
    {
      id: 't5',
      number: 5,
      book: 2,
      bookLabel: '2. Kitap • 2. Dönem',
      pages: 's. 64–111',
      title: 'Bilim ve Teknoloji',
      subtitle: 'Kısaltma ekleri, biyomimetik, özne–yüklem uyumu, 4 söz sanatı, eğik (/) ve kısa (-) çizgi.'
    },
    {
      id: 't6',
      number: 6,
      book: 2,
      bookLabel: '2. Kitap • 2. Dönem',
      pages: 's. 112–155',
      title: 'Lider Ruhlar',
      subtitle: 'Çok anlamlılık, biyografi/otobiyografi, 5N1K problem çözme ve noktalama pekiştirme.'
    }
  ];

  /* ==========================================================================
     CANLI ATÖLYE VERİLERİ (4 Etkileşimli Laboratuvar)
     ========================================================================== */
  const LABS = {
    // 1. Ses Olayları Dedektörü (7 Ses Olayı + Hata Düzeltme Paragrafı)
    soundEvents: [
      { type: 'ünlü-düşmesi', label: 'Ünlü Düşmesi', root: 'burun', suffix: '-u', result: 'burnu', rule: 'İkinci hecedeki dar ünlü "u" düşer.', highlight: 'burnu' },
      { type: 'ünlü-düşmesi', label: 'Ünlü Düşmesi', root: 'alın', suffix: '-ım', result: 'alnım', rule: 'İkinci hecedeki dar ünlü "ı" düşer.', highlight: 'alnım' },
      { type: 'ünlü-düşmesi', label: 'Ünlü Düşmesi', root: 'akıl', suffix: '-ınız', result: 'aklınız', rule: 'İkinci hecedeki dar ünlü "ı" düşer.', highlight: 'aklınız' },
      { type: 'ünlü-düşmesi', label: 'Ünlü Düşmesi', root: 'sızı', suffix: '-la-mak', result: 'sızlamak', rule: 'Türetme sırasında "ı" ünlüsü düşer.', highlight: 'sızlamak' },

      { type: 'ünlü-daralması', label: 'Ünlü Daralması', root: 'selamla-', suffix: '-yor', result: 'selamlıyor', rule: '"a" geniş ünlüsü "-yor" etkisiyle "ı"ya daralır.', highlight: 'selamlıyor' },
      { type: 'ünlü-daralması', label: 'Ünlü Daralması', root: 'iste-', suffix: '-yor', result: 'istiyor', rule: '"e" geniş ünlüsü "-yor" etkisiyle "i"ye daralır.', highlight: 'istiyor' },
      { type: 'ünlü-daralması', label: 'Ünlü Daralması', root: 'parla-', suffix: '-yor', result: 'parlıyor', rule: '"a" geniş ünlüsü "ı"ya daralır.', highlight: 'parlıyor' },
      { type: 'ünlü-daralması', label: 'Ünlü Daralması', root: 'ye-', suffix: '-yelim', result: 'yiyelim', rule: 'ye- fiili "y" etkisiyle daralarak "yi-" olur.', highlight: 'yiyelim' },
      { type: 'ünlü-daralması', label: 'Ünlü Daralması', root: 'de-', suffix: '-yecek', result: 'diyecek', rule: 'de- fiili "y" etkisiyle daralarak "di-" olur.', highlight: 'diyecek' },

      { type: 'ünlü-türemesi', label: 'Ünlü Türemesi', root: 'dar', suffix: '-cık', result: 'daracık', rule: 'Tek heceli köke "-cık" gelince "a" ünlüsü türer.', highlight: 'daracık' },
      { type: 'ünlü-türemesi', label: 'Ünlü Türemesi', root: 'genç', suffix: '-cik', result: 'gencecik', rule: 'Tek heceli köke "-cik" gelince "e" ünlüsü türer (ç→c yumuşar).', highlight: 'gencecik' },
      { type: 'ünlü-türemesi', label: 'Ünlü Türemesi', root: 'az', suffix: '-cık', result: 'azıcık', rule: 'Arada "ı" ünlüsü türer.', highlight: 'azıcık' },
      { type: 'ünlü-türemesi', label: 'Ünlü Türemesi', root: 'bir', suffix: '-cik', result: 'biricik', rule: 'Arada "i" ünlüsü türer.', highlight: 'biricik' },

      { type: 'ünsüz-yumuşaması', label: 'Ünsüz Yumuşaması', root: 'kitap', suffix: '-ı', result: 'kitabı', rule: 'Sert "p", ünlüyle başlayan ekle "b"ye yumuşar.', highlight: 'kitabı' },
      { type: 'ünsüz-yumuşaması', label: 'Ünsüz Yumuşaması', root: 'ağaç', suffix: '-ı', result: 'ağacı', rule: 'Sert "ç", ünlüyle başlayan ekle "c"ye yumuşar.', highlight: 'ağacı' },
      { type: 'ünsüz-yumuşaması', label: 'Ünsüz Yumuşaması', root: 'geçit', suffix: '-i', result: 'geçidi', rule: 'Sert "t", ünlüyle başlayan ekle "d"ye yumuşar.', highlight: 'geçidi' },
      { type: 'ünsüz-yumuşaması', label: 'Ünsüz Yumuşaması', root: 'sıcaklık', suffix: '-ı', result: 'sıcaklığı', rule: 'Sert "k", ünlüyle başlayan ekle "ğ"ye yumuşar.', highlight: 'sıcaklığı' },

      { type: 'ünsüz-benzeşmesi', label: 'Ünsüz Benzeşmesi', root: 'ağaç', suffix: '-dan', result: 'ağaçtan', rule: 'FıSTıKÇı ŞaHaP (ç) sonrası "d", "t"ye sertleşir.', highlight: 'ağaçtan' },
      { type: 'ünsüz-benzeşmesi', label: 'Ünsüz Benzeşmesi', root: 'kitap', suffix: '-cı', result: 'kitapçı', rule: 'Sert "p" sonrası "c", "ç"ye sertleşir.', highlight: 'kitapçı' },
      { type: 'ünsüz-benzeşmesi', label: 'Ünsüz Benzeşmesi', root: 'mutfak', suffix: '-da', result: 'mutfakta', rule: 'Sert "k" sonrası "d", "t"ye sertleşir.', highlight: 'mutfakta' },
      { type: 'ünsüz-benzeşmesi', label: 'Ünsüz Benzeşmesi', root: 'çalış-', suffix: '-gan', result: 'çalışkan', rule: 'Sert "ş" sonrası "g", "k"ye sertleşir.', highlight: 'çalışkan' },

      { type: 'ünsüz-türemesi', label: 'Ünsüz Türemesi', root: 'his', suffix: '+ etmek', result: 'hissetmek', rule: 'Yardımcı fiille birleşirken "s" ünsüzü ikizleşir.', highlight: 'hissetmek' },
      { type: 'ünsüz-türemesi', label: 'Ünsüz Türemesi', root: 'af', suffix: '+ etmek', result: 'affetmek', rule: 'Yardımcı fiille birleşirken "f" ünsüzü ikizleşir.', highlight: 'affetmek' },
      { type: 'ünsüz-türemesi', label: 'Ünsüz Türemesi', root: 'hak', suffix: '-ı', result: 'hakkı', rule: 'Ünlüyle başlayan ekle "k" ünsüzü ikizleşir.', highlight: 'hakkı' },

      { type: 'kaynaştırma', label: 'Kaynaştırma (y, ş, s, n)', root: 'Danimarka', suffix: '-ın', result: 'Danimarka’nın', rule: 'İki ünlü arasına "n" yardımcı ünsüzü girer.', highlight: 'Danimarka’nın' },
      { type: 'kaynaştırma', label: 'Kaynaştırma (y, ş, s, n)', root: 'Danimarka', suffix: '-a', result: 'Danimarka’ya', rule: 'İki ünlü arasına "y" yardımcı ünsüzü girer.', highlight: 'Danimarka’ya' },
      { type: 'kaynaştırma', label: 'Kaynaştırma (y, ş, s, n)', root: 'iki', suffix: '-er', result: 'ikişer', rule: 'İki ünlü arasına "ş" yardımcı ünsüzü girer.', highlight: 'ikişer' },
      { type: 'kaynaştırma', label: 'Kaynaştırma (y, ş, s, n)', root: 'araba', suffix: '-ı', result: 'arabası', rule: 'İki ünlü arasına "s" yardımcı ünsüzü girer.', highlight: 'arabası' }
    ],

    // 2. Kök & Ek Çözümleyici (2. & 3. Tema)
    rootSuffixWords: [
      { word: 'duygu', root: 'duy-', rootKind: 'Fiil Kökü', parts: [{ text: '-gu', type: 'yapim', info: 'Fiilden isim yapan yapım eki' }] },
      { word: 'oldu', root: 'ol-', rootKind: 'Fiil Kökü', parts: [{ text: '-du', type: 'cekim', info: 'Geçmiş zaman çekim eki' }] },
      { word: 'kitaplığımda', root: 'kitap', rootKind: 'İsim Kökü', parts: [{ text: '-lık', type: 'yapim', info: 'Yer/eşya adı yapan yapım eki (k→ğ)' }, { text: '-ım', type: 'cekim', info: '1. tekil iyelik çekim eki' }, { text: '-da', type: 'cekim', info: 'Bulunma hâl çekim eki' }] },
      { word: 'kitapçılar', root: 'kitap', rootKind: 'İsim Kökü', parts: [{ text: '-çı', type: 'yapim', info: 'Meslek adı yapan yapım eki (c→ç)' }, { text: '-lar', type: 'cekim', info: 'Çoğul çekim eki' }] },
      { word: 'düşünceli', root: 'düş', rootKind: 'İsim Kökü', parts: [{ text: '-ün', type: 'yapim', info: 'İsimden fiil yapım eki' }, { text: '-ce', type: 'yapim', info: 'Fiilden isim yapım eki' }, { text: '-li', type: 'yapim', info: 'Nitelik bildiren yapım eki' }] },
      { word: 'bayraksız', root: 'bayrak', rootKind: 'İsim Kökü', parts: [{ text: '-sız', type: 'yapim', info: 'Yokluk bildiren yapım eki' }] },
      { word: 'Türkçe', root: 'Türk', rootKind: 'İsim Kökü', parts: [{ text: '-çe', type: 'yapim', info: 'Dil adı yapan yapım eki (c→ç)' }] },
      { word: 'müdürlük', root: 'müdür', rootKind: 'İsim Kökü', parts: [{ text: '-lük', type: 'yapim', info: 'Rütbe/makam adı yapan yapım eki' }] },
      { word: 'iyilikler', root: 'iyi', rootKind: 'İsim Kökü', parts: [{ text: '-lik', type: 'yapim', info: 'Soyut isim yapan yapım eki' }, { text: '-ler', type: 'cekim', info: 'Çoğul çekim eki' }] },
      { word: 'balıkçılar', root: 'balık', rootKind: 'İsim Kökü', parts: [{ text: '-çı', type: 'yapim', info: 'Meslek adı yapan yapım eki' }, { text: '-lar', type: 'cekim', info: 'Çoğul çekim eki' }] },
      { word: 'bilim', root: 'bil-', rootKind: 'Fiil Kökü', parts: [{ text: '-im', type: 'yapim', info: 'Fiilden isim yapan yapım eki' }] },
      { word: 'vatanımızdan', root: 'vatan', rootKind: 'İsim Kökü', parts: [{ text: '-ımız', type: 'cekim', info: '1. çoğul iyelik çekim eki' }, { text: '-dan', type: 'cekim', info: 'Ayrılma hâl çekim eki' }] }
    ],

    // 3. Kısaltma Ek Makinesi (2. Kitap, 5. Tema, s. 83)
    abbreviations: [
      { id: 'abbr-tdk', abbr: 'TDK', full: 'Türk Dil Kurumu', kind: 'Büyük harfli (tek tek okunan)', rule: 'Son harf "ke" okunur: TDK’den.', options: ["TDK'den", "TDK'dan", "TDK'nın"], correct: "TDK'den" },
      { id: 'abbr-trt', abbr: 'TRT', full: 'Türkiye Radyo ve Televizyon Kurumu', kind: 'Büyük harfli (tek tek okunan)', rule: 'Son harf "te" okunur: TRT’de.', options: ["TRT'de", "TRT'da", "TRT'a"], correct: "TRT'de" },
      { id: 'abbr-ttk', abbr: 'TTK', full: 'Türk Tarih Kurumu', kind: 'Büyük harfli (tek tek okunan)', rule: 'Son harf "ke" okunur: TTK’nin.', options: ["TTK'nin", "TTK'nun", "TTK'na"], correct: "TTK'nin" },
      { id: 'abbr-thy', abbr: 'THY', full: 'Türk Hava Yolları', kind: 'Büyük harfli (tek tek okunan)', rule: 'Son harf "ye" okunur: THY’de.', options: ["THY'de", "THY'da", "THY'nın"], correct: "THY'de" },
      { id: 'abbr-aselsan', abbr: 'ASELSAN', full: 'Askerî Elektronik Sanayi', kind: 'Kelime gibi okunan kısaltma', rule: 'Kısaltmanın okunuşu (ASELSAN) esas alınır: ASELSAN’ın.', options: ["ASELSAN'ın", "ASELSAN'nin", "ASELSAN'de"], correct: "ASELSAN'ın" },
      { id: 'abbr-nato', abbr: 'NATO', full: 'Kuzey Atlantik Antlaşması Örgütü', kind: 'Kelime gibi okunan kısaltma', rule: 'Kelime gibi (NATO) okunur ve kalın ünlü uyumu alır: NATO’dan.', options: ["NATO'dan", "NATO'den", "NATO'ye"], correct: "NATO'dan" },
      { id: 'abbr-unesco', abbr: 'UNESCO', full: 'BM Eğitim, Bilim ve Kültür Örgütü', kind: 'Kelime gibi okunan kısaltma', rule: 'Kelime gibi (YUNESKO) okunur: UNESCO’ya.', options: ["UNESCO'ya", "UNESCO'ye", "UNESCO'den"], correct: "UNESCO'ya" },
      { id: 'abbr-kg', abbr: 'kg', full: 'kilogram', kind: 'Küçük harfli kısaltma', rule: 'Açılım (kilogram) esas alınır: kg’dan.', options: ["kg'dan", "kg'den", "kg'yi"], correct: "kg'dan" },
      { id: 'abbr-cm', abbr: 'cm', full: 'santimetre', kind: 'Küçük harfli kısaltma', rule: 'Açılım (santimetre) esas alınır: cm’yi.', options: ["cm'yi", "cm'ı", "cm'dan"], correct: "cm'yi" },
      { id: 'abbr-mm', abbr: 'mm', full: 'milimetre', kind: 'Küçük harfli kısaltma', rule: 'Açılım (milimetre) esas alınır: mm’den.', options: ["mm'den", "mm'dan", "mm'yı"], correct: "mm'den" }
    ],

    // 4. Söz Sanatları & Düşünceyi Geliştirme Analizörü
    rhetoricCards: [
      { id: 'rh-01', group: 'sanat', tag: 'Benzetme', sentence: 'Gittiğim gezegenin yüzeyi bir paten pisti gibi kaygandı.', clue: '"gibi" edatıyla gezegenin yüzeyi paten pistine benzetilmiş.' },
      { id: 'rh-02', group: 'sanat', tag: 'Benzetme', sentence: 'Bir ordu gibi çıkar o tek asker Samsun’a…', clue: 'Mustafa Kemal Paşa bir orduya benzetilmiştir.' },
      { id: 'rh-03', group: 'sanat', tag: 'Kişileştirme', sentence: 'Yanından geçerken Satürn bana göz kırptı.', clue: 'İnsana özgü "göz kırpmak" özelliği Satürn gezegenine verilmiştir.' },
      { id: 'rh-04', group: 'sanat', tag: 'Kişileştirme', sentence: 'Gökyüzünde afacan aydede, yusyuvarlak gülümserken…', clue: 'Ay’a "afacan" ve "gülümsemek" gibi insan özellikleri yüklenmiştir.' },
      { id: 'rh-05', group: 'sanat', tag: 'Konuşturma', sentence: 'Plüton, gezegenlikten çıkarıldığı için çok üzgün olduğunu söyledi.', clue: 'İnsan dışındaki Plüton gezegeni konuşturulmuştur.' },
      { id: 'rh-06', group: 'sanat', tag: 'Abartma', sentence: 'Salondaki koltukların yerlerini bir milyonuncu kez değiştirirken seslendi.', clue: 'Koltuk değiştirme sayısı gerçekleşemeyecek kadar büyütülmüştür.' },
      { id: 'rh-07', group: 'sanat', tag: 'Abartma', sentence: 'Böyle bir uzay gezisinin hayalini binlerce kez kurmuştum.', clue: 'Hayal kurma sayısı abartılarak duygusal etki artırılmıştır.' },

      { id: 'rh-08', group: 'dusunce', tag: 'Tanımlama', sentence: 'Ben dili, kişinin karşılaştığı durum karşısında hissettiği duygu ve düşüncelerini ifade etmesidir.', clue: '"Ben dili nedir?" sorusuna açık cevap vermiştir.' },
      { id: 'rh-09', group: 'dusunce', tag: 'Karşılaştırma', sentence: 'İspanya’nın nüfusu, Norveç’in nüfusundan daha fazladır.', clue: 'İki ülkenin nüfusları "daha fazla" ifadesiyle kıyaslanmıştır.' },
      { id: 'rh-10', group: 'dusunce', tag: 'Örneklendirme', sentence: 'Paletler, hızlı trenler ve su tutmayan kumaşlar doğadan esinlenerek üretilmiştir.', clue: 'Biyomimetik düşüncesi somut ürün örnekleriyle desteklenmiştir.' },
      { id: 'rh-11', group: 'dusunce', tag: 'Sayısal Veriler', sentence: 'Keops Piramidi, 130 metre uzunluğa ve 5 milyon tonluk ağırlığa sahiptir.', clue: '130 metre ve 5 milyon ton gibi kesin sayısal ölçüler kullanılmıştır.' },
      { id: 'rh-12', group: 'dusunce', tag: 'Tanık Gösterme', sentence: 'Atatürk, "Dünyada her şey için en gerçek yol gösterici ilimdir, fendir." diyerek bilimi vurgular.', clue: 'Önemli bir liderin sözü doğrudan alıntılanarak inandırıcılık sağlanmıştır.' },
      { id: 'rh-13', group: 'dusunce', tag: 'Benzetme', sentence: 'Hızlı trenlerin ön kısmı yalıçapkını kuşunun gagasına benzetilerek tasarlanmıştır.', clue: 'Tren tasarımı kuş gagasına benzetilerek somutlaştırılmıştır.' }
    ]
  };

  /* ==========================================================================
     6 ETKİLEŞİMLİ OYUN VERİLERİ (MEB 1. & 2. KİTAP UYUMLU)
     ========================================================================== */
  const GAMES = {
    // Oyun 1: Yabancı Sözcüğe Türkçe Karşılık ("Dilimiz Türkçe" Yarışması)
    turkishEquivalents: [
      { foreign: 'Drone (Dıron)', correct: 'Uçangöz', options: ['Uçangöz', 'Tıpkıçekim', 'Özçekim', 'Yerleşke'], hint: 'Havadan görüntü alan insansız hava aracı.' },
      { foreign: 'Fotokopi', correct: 'Tıpkıçekim', options: ['Uçangöz', 'Tıpkıçekim', 'Bağlantı', 'Duyuru'], hint: 'Bir belgenin aynısını çoğaltma.' },
      { foreign: 'Mouse (Maus)', correct: 'Fare', options: ['Düğme', 'Fare', 'Ekran', 'Yazıcı'], hint: 'Bilgisayarda imleci yöneten araç.' },
      { foreign: 'Star', correct: 'Yıldız', options: ['Öncü', 'Yıldız', 'Usta', 'Seyyah'], hint: 'Sinema veya müzikte çok ünlü sanatçı.' },
      { foreign: 'Selfie', correct: 'Özçekim', options: ['Özçekim', 'Tıpkıçekim', 'Görüntü', 'Bakış'], hint: 'Kişinin kendi fotoğrafını çekmesi.' },
      { foreign: 'Online', correct: 'Çevrim içi', options: ['Çevrim dışı', 'Çevrim içi', 'Genel ağ', 'Sanal'], hint: 'İnternete bağlı olma durumu.' },
      { foreign: 'Link', correct: 'Bağlantı', options: ['Belge', 'Bağlantı', 'Duyuru', 'Kılavuz'], hint: 'Başka bir sayfaya yönlendiren adres.' },
      { foreign: 'Kampüs', correct: 'Yerleşke', options: ['Yerleşke', 'Meydan', 'Kütüphane', 'Bölüm'], hint: 'Üniversite veya okul binalarının bulunduğu alan.' },
      { foreign: 'Doküman', correct: 'Belge', options: ['Belge', 'Defter', 'Özet', 'Dize'], hint: 'Resmî veya yazılı evrak.' },
      { foreign: 'Anons', correct: 'Duyuru', options: ['Söyleşi', 'Duyuru', 'Tartışma', 'Karar'], hint: 'Hoparlör veya yayınla yapılan bildirim.' },
      { foreign: 'Orijinal', correct: 'Özgün', options: ['Özgün', 'Sıradan', 'Yapay', 'Eski'], hint: 'Başkasına benzemeyen, ilk ve kendine has.' },
      { foreign: 'Global', correct: 'Küresel', options: ['Bölgesel', 'Küresel', 'Yerel', 'Ulusal'], hint: 'Tüm dünyayı kapsayan.' },
      { foreign: 'Trend', correct: 'Eğilim', options: ['Kural', 'Eğilim', 'Gelenek', 'Ölçüt'], hint: 'Bir dönemde yaygınlaşan yönelim.' },
      { foreign: 'Laptop', correct: 'Dizüstü bilgisayar', options: ['Masaüstü', 'Dizüstü bilgisayar', 'Akıllı saat', 'Yazıcı'], hint: 'Taşınabilir bilgisayar.' },
      { foreign: 'İnternet', correct: 'Genel ağ', options: ['Genel ağ', 'İkili kod', 'Kablo', 'Ekran'], hint: 'Dünya çapındaki bilgisayar ağı.' },
      { foreign: 'Empati', correct: 'Duygudaşlık', options: ['Duygudaşlık', 'Paylaşım', 'Eleştiri', 'Uyum'], hint: 'Kendini başkasının yerine koyabilme.' }
    ],

    // Oyun 2: Hızlı Yazım & BOM Avı (Doğru mu / Yanlış mı?)
    spellingBom: [
      { text: 'Uyusun da büyüsün ninni.', isCorrect: true, explain: 'Bağlaç olan "da" ayrı yazıldığı için doğrudur.' },
      { text: 'Tavsiye ettiğim kitabı okudunmu?', isCorrect: false, explain: 'Soru eki "mu" her zaman ayrı yazılır: okudun mu?' },
      { text: 'Oysa ki bütün yaz hazırlanmıştım.', isCorrect: false, explain: 'Kalıplaşmış "oysaki" (SOMBaHÇeM) bitişik yazılır.' },
      { text: 'Bin bilsende bir bilene danış.', isCorrect: false, explain: 'Bağlaç olan "de" ayrı yazılır: bilsen de.' },
      { text: 'Pamuk’un tüyleri beyaz, Zeytin’inki simsiyah.', isCorrect: true, explain: 'İlgi zamiri "-ki" önceki kelimeye bitişik yazıldığı için doğrudur.' },
      { text: 'Elime kalemi aldım mı beni kimse durduramaz!', isCorrect: true, explain: '"mı" eki zaman/koşul anlamı katsa da her zaman ayrı yazılır.' },
      { text: 'Okuduğum kitapdaki bina çok büyüktü.', isCorrect: false, explain: 'Ünsüz benzeşmesi gerekir: kitaptaki.' },
      { text: 'Zil çaldıktan sonra bahçeye çıktık.', isCorrect: true, explain: 'k + d → t benzeşmesi doğru uygulanmıştır: çaldıktan.' },
      { text: 'Yeni okulumu çok seveceğimi hisediyordum.', isCorrect: false, explain: 'Ünsüz türemesi gerekir: hissediyordum.' },
      { text: 'Öğretmenimiz TDK’den yeni sözlük önerdi.', isCorrect: true, explain: '"K" harfi "ke" okunduğu için TDK’den doğrudur.' },
      { text: 'ASELSAN’ın geliştirdiği projeyi inceledik.', isCorrect: true, explain: 'Kelime gibi okunan kısaltmaya okunuşa göre ek gelmiştir.' },
      { text: 'Pazardan 3 kg’den fazla elma aldık.', isCorrect: false, explain: 'Küçük harfli kısaltmada açılım (kilogramdan) okunur: kg’dan.' },
      { text: 'Bende yeni mahalleye hemen alıştım.', isCorrect: false, explain: 'Bağlaç olan "de" ayrı yazılır: Ben de.' },
      { text: 'Hakkâri’de sıra dağlar yükselir.', isCorrect: true, explain: 'Bulunma hâl eki özel isimden kesme işaretiyle ayrılmıştır.' },
      { text: 'Okula nihayet başlıyacaktım.', isCorrect: false, explain: 'Gereksiz daralma yapılmaz: başlayacaktım.' },
      { text: 'Yeni arkadaşlarım biricik öğretmenimizi dinliyordu.', isCorrect: true, explain: 'Hem ünlü türemesi (biricik) hem daralma (dinliyordu) doğrudur.' }
    ],

    // Oyun 3: Ses Olayı Avcısı
    soundHunter: [
      { word: 'burnu', hint: 'burun + u', correct: 'Ünlü Düşmesi', options: ['Ünlü Düşmesi', 'Ünlü Daralması', 'Ünsüz Yumuşaması', 'Ünsüz Benzeşmesi'] },
      { word: 'selamlıyor', hint: 'selamla- + yor', correct: 'Ünlü Daralması', options: ['Ünlü Düşmesi', 'Ünlü Daralması', 'Ünlü Türemesi', 'Kaynaştırma'] },
      { word: 'ağaçtan', hint: 'ağaç + dan', correct: 'Ünsüz Benzeşmesi', options: ['Ünsüz Yumuşaması', 'Ünsüz Benzeşmesi', 'Ünsüz Türemesi', 'Ünlü Düşmesi'] },
      { word: 'kitabı', hint: 'kitap + ı', correct: 'Ünsüz Yumuşaması', options: ['Ünsüz Yumuşaması', 'Ünsüz Benzeşmesi', 'Ünsüz Türemesi', 'Kaynaştırma'] },
      { word: 'affetmek', hint: 'af + etmek', correct: 'Ünsüz Türemesi', options: ['Ünsüz Türemesi', 'Ünlü Türemesi', 'Ünsüz Benzeşmesi', 'Ünlü Düşmesi'] },
      { word: 'daracık', hint: 'dar + cık', correct: 'Ünlü Türemesi', options: ['Ünlü Türemesi', 'Ünlü Düşmesi', 'Ünlü Daralması', 'Kaynaştırma'] },
      { word: 'ikişer', hint: 'iki + er', correct: 'Kaynaştırma', options: ['Kaynaştırma', 'Ünsüz Türemesi', 'Ünsüz Benzeşmesi', 'Ünlü Türemesi'] },
      { word: 'mutfakta', hint: 'mutfak + da', correct: 'Ünsüz Benzeşmesi', options: ['Ünsüz Benzeşmesi', 'Ünsüz Yumuşaması', 'Ünlü Düşmesi', 'Ünlü Daralması'] },
      { word: 'alnıma', hint: 'alın + ım + a', correct: 'Ünlü Düşmesi', options: ['Ünlü Düşmesi', 'Ünlü Türemesi', 'Ünsüz Yumuşaması', 'Kaynaştırma'] },
      { word: 'yiyelim', hint: 'ye- + yelim', correct: 'Ünlü Daralması', options: ['Ünlü Daralması', 'Ünlü Düşmesi', 'Ünlü Türemesi', 'Ünsüz Yumuşaması'] },
      { word: 'sıcaklığı', hint: 'sıcaklık + ı', correct: 'Ünsüz Yumuşaması', options: ['Ünsüz Yumuşaması', 'Ünsüz Benzeşmesi', 'Kaynaştırma', 'Ünsüz Türemesi'] },
      { word: 'hissetmek', hint: 'his + etmek', correct: 'Ünsüz Türemesi', options: ['Ünsüz Türemesi', 'Ünsüz Benzeşmesi', 'Ünlü Türemesi', 'Kaynaştırma'] },
      { word: 'azıcık', hint: 'az + cık', correct: 'Ünlü Türemesi', options: ['Ünlü Türemesi', 'Ünlü Düşmesi', 'Ünlü Daralması', 'Ünsüz Yumuşaması'] },
      { word: 'çalışkan', hint: 'çalış- + gan', correct: 'Ünsüz Benzeşmesi', options: ['Ünsüz Benzeşmesi', 'Ünsüz Yumuşaması', 'Ünsüz Türemesi', 'Kaynaştırma'] },
      { word: 'Danimarka’nın', hint: 'Danimarka + ın', correct: 'Kaynaştırma', options: ['Kaynaştırma', 'Ünsüz Türemesi', 'Ünlü Türemesi', 'Ünlü Düşmesi'] },
      { word: 'sevincimi', hint: 'sevinç + im + i', correct: 'Ünsüz Yumuşaması', options: ['Ünsüz Yumuşaması', 'Ünsüz Benzeşmesi', 'Ünlü Düşmesi', 'Ünlü Daralması'] }
    ],

    // Oyun 4: Deyim, Atasözü & Kavram Eşleştirme (4 Tur × 4 Çift)
    matchRounds: [
      {
        title: '1. Tur — Dilimizin Deyimleri',
        pairs: [
          { left: 'Göz göze gelmek', right: 'İki kişinin bakışlarının karşılaşması' },
          { left: 'Kaşıkla verip kepçeyle geri almak', right: 'Az bir iyilik yapıp karşılığında çok fazlasını almak' },
          { left: 'Küllerinden yeniden doğmak', right: 'Büyük bir yıkımdan sonra yeniden güçlenip canlanmak' },
          { left: 'İpe un sermek', right: 'Bir işi yapmamak için geçersiz bahaneler üretmek' }
        ]
      },
      {
        title: '2. Tur — Atasözlerimiz',
        pairs: [
          { left: 'Dost kara günde belli olur', right: 'Gerçek arkadaşlık zor zamanlarda anlaşılır' },
          { left: 'Komşu komşunun külüne muhtaçtır', right: 'İnsanlar en küçük ihtiyaçta bile birbirine gereksinim duyar' },
          { left: 'Derdini söylemeyen derman bulamaz', right: 'Sorununu paylaşmayan kişi çözüm de bulamaz' },
          { left: 'Yatan aslandan gezen tilki yeğdir', right: 'Çalışıp çabalayan, tembel durandan daha başarılı olur' }
        ]
      },
      {
        title: '3. Tur — Söz Sanatları',
        pairs: [
          { left: 'Satürn bana göz kırptı', right: 'Kişileştirme (Teşhis)' },
          { left: 'Koltukları bir milyonuncu kez değiştirdi', right: 'Abartma (Mübalağa)' },
          { left: 'Plüton üzgün olduğunu söyledi', right: 'Konuşturma (İntak)' },
          { left: 'Bir ordu gibi çıkar o tek asker', right: 'Benzetme (Teşbih)' }
        ]
      },
      {
        title: '4. Tur — Metin ve Dil Kavramları',
        pairs: [
          { left: 'Biyomimetik', right: 'Doğadaki canlılardan ilham alarak teknoloji geliştirme' },
          { left: 'Otobiyografi', right: 'Kişinin kendi yaşam öyküsünü anlatması' },
          { left: 'Tanık gösterme', right: 'Görüşü desteklemek için tanınan birinin sözünü alıntılama' },
          { left: 'Ben dili', right: 'Suçlamadan kendi duygu ve etkisini ifade etme' }
        ]
      }
    ],

    // Oyun 5: Noktalama Ustası (MEB 1. & 2. Kitap Noktalama Etkinlikleri)
    punctuationMaster: [
      {
        sentence: 'Evet ( ) İdil Biret ülkemizin dünyaca ünlü piyanistidir.',
        correct: ', (Virgül)',
        options: [', (Virgül)', ': (İki Nokta)', '/ (Eğik Çizgi)', '- (Kısa Çizgi)'],
        hint: 'Ret, kabul ve teşvik bildiren sözcükten sonra ne konur? (2. Kitap s. 121)',
        explain: 'Evet, hayır, peki gibi kabul/ret/teşvik sözcüklerinden sonra virgül (,) konur.'
      },
      {
        sentence: 'Şair Ahmet Efe şöyle diyor bir şiirinde ( ) "Bir küçük çocukla..."',
        correct: ': (İki Nokta)',
        options: [', (Virgül)', ': (İki Nokta)', '/ (Eğik Çizgi)', '- (Kısa Çizgi)'],
        hint: 'Kendisiyle ilgili açıklama veya alıntı verilecek cümlenin sonuna bak (2. Kitap s. 111).',
        explain: 'Alıntı ve açıklama yapılacağını bildiren ifadenin sonuna iki nokta (:) konur.'
      },
      {
        sentence: 'Bir küçük çocukla ( ) Bir küçücük kuş ( ) Rüyalar içinde ( ) Arkadaş olmuş.',
        correct: '/ (Eğik Çizgi)',
        options: [', (Virgül)', ': (İki Nokta)', '/ (Eğik Çizgi)', '- (Kısa Çizgi)'],
        hint: 'Şiir dizeleri alt alta değil yan yana yazılmış! (2. Kitap s. 111)',
        explain: 'Dizeler yan yana yazıldığında aralarına eğik çizgi (/) konur.'
      },
      {
        sentence: '“Buluş” kelimesi “bul ( )” fiil kökünden türetilmiştir.',
        correct: '- (Kısa Çizgi)',
        options: [', (Virgül)', ': (İki Nokta)', '/ (Eğik Çizgi)', '- (Kısa Çizgi)'],
        hint: 'Fiil kök ve gövdelerini göstermek için kullanılır (2. Kitap s. 111).',
        explain: 'Fiil kök ve gövdelerini göstermek için kısa çizgi (-) kullanılır: bul-.'
      },
      {
        sentence: 'Söylemesi zor kelimeyi heceledim: bi ( ) yo ( ) mi ( ) mik ( ) ri.',
        correct: '- (Kısa Çizgi)',
        options: [', (Virgül)', ': (İki Nokta)', '/ (Eğik Çizgi)', '- (Kısa Çizgi)'],
        hint: 'Sözcüğü hecelerine ayırmak için hangi işaret kullanılır? (2. Kitap s. 111)',
        explain: 'Heceleri göstermek için kısa çizgi (-) kullanılır.'
      },
      {
        sentence: '“Bilim” kelimesi kök ve ekine “bil ( ) im” şeklinde ayrılır.',
        correct: '- (Kısa Çizgi)',
        options: [', (Virgül)', ': (İki Nokta)', '/ (Eğik Çizgi)', '- (Kısa Çizgi)'],
        hint: 'Kök, gövde ve ekleri birbirinden ayırma görevi (2. Kitap s. 121).',
        explain: 'Kelimelerin kök, gövde ve eklerini ayırmak için kısa çizgi (-) konur.'
      },
      {
        sentence: 'Kırmızı gülün alı var ( ) Kolay kolay gelir miydi bir Mustafa Kemal.',
        correct: '/ (Eğik Çizgi)',
        options: [', (Virgül)', ': (İki Nokta)', '/ (Eğik Çizgi)', '- (Kısa Çizgi)'],
        hint: 'Deniz Feneri etkinliği (2. Kitap s. 121): İki dize yan yana yazılmış.',
        explain: 'Yan yana yazılan şiir dizelerini ayırmak için eğik çizgi (/) kullanılır.'
      },
      {
        sentence: 'Her gün sabah erken kalkar ( ) kahvaltısını yapardı.',
        correct: ', (Virgül)',
        options: [', (Virgül)', ': (İki Nokta)', '/ (Eğik Çizgi)', '- (Kısa Çizgi)'],
        hint: '"kalkar" ve "yapardı" iki ayrı yüklemdir (1. Kitap s. 23).',
        explain: 'Sıralı cümleleri birbirinden ayırmak için virgül (,) konur.'
      },
      {
        sentence: 'Öğrencisine ( ) — Dil her kapıyı açar, dedi.',
        correct: ', (Virgül)',
        options: [', (Virgül)', ': (İki Nokta)', '/ (Eğik Çizgi)', '- (Kısa Çizgi)'],
        hint: 'Edebî eserlerde konuşma çizgisinden önceki ifadeye bak (1. Kitap s. 33).',
        explain: 'Edebî eserlerde konuşma bölümünden önceki ifadenin sonuna virgül (,) konur.'
      },
      {
        sentence: 'Abdurrahim Karakoç’un şu dörtlüğüne kulak verelim ( ) Sinan’da estetik...',
        correct: ': (İki Nokta)',
        options: [', (Virgül)', ': (İki Nokta)', '/ (Eğik Çizgi)', '- (Kısa Çizgi)'],
        hint: '2. Kitap s. 155: Bir örnek veya dörtlük aktarılacak.',
        explain: 'Kendisiyle ilgili örnek verilecek cümlenin sonuna iki nokta (:) konur.'
      },
      {
        sentence: '— Türkçenin en uzun kelimesi nedir ( ) diye sordu.',
        correct: ', (Virgül)',
        options: [', (Virgül)', ': (İki Nokta)', '/ (Eğik Çizgi)', '- (Kısa Çizgi)'],
        hint: 'Konuşma çizgisinden sonraki alıntı cümlenin bitişine dikkat et (1. Kitap s. 33).',
        explain: 'Konuşma çizgisinden sonraki alıntı cümlenin bitimine virgül (,) konur.'
      },
      {
        sentence: 'Dünya’nın iki temel hareketi vardır ( ) kendi ekseninde dönme ve Güneş çevresinde dolanma.',
        correct: ': (İki Nokta)',
        options: [', (Virgül)', ': (İki Nokta)', '/ (Eğik Çizgi)', '- (Kısa Çizgi)'],
        hint: 'Ardından açıklama ve iki maddelik sıralama geliyor (1. Kitap s. 155).',
        explain: 'Açıklama ve örnekleme yapılacak cümlenin sonuna iki nokta (:) konur.'
      }
    ],

    // Oyun 6: Metin Dedektifi (MEB 1. & 2. Kitap Paragraf & Anlam Avı)
    textDetective: [
      {
        passage: '“Eastgate binasının 31.000 m² alanının soğutmasını doğal havalandırma yapar. Termit yuvalarının içi 30,5 °C’ta sabit kalır. Bu bina kendi boyutundaki binalardan %90 daha az elektrik harcar.”',
        question: 'Bu paragrafta hangi düşünceyi geliştirme yolu özellikle öne çıkmaktadır?',
        correct: 'Sayısal Verilerden Yararlanma',
        options: ['Sayısal Verilerden Yararlanma', 'Tanık Gösterme', 'Konuşturma', 'Abartma'],
        hint: '31.000 m², 30,5 °C ve %90 ifadelerine dikkat et (2. Kitap s. 110).',
        explain: 'Ölçüm, alan, sıcaklık ve yüzde değerleri kullanılarak sayısal verilerden yararlanılmıştır.'
      },
      {
        passage: '“Her şeysiz kalabilirim, her şeysiz olabilirim / Bayraksız olamam, Bayraksız olamam!” (Arif Nihat Asya)',
        question: '1. Kitap s. 113’teki bu dizelerin ana duygusu aşağıdakilerden hangisidir?',
        correct: 'Vatan ve bayrak sevgisi',
        options: ['Vatan ve bayrak sevgisi', 'Doğa özlemi', 'Bilim merakı', 'Yalnızlık korkusu'],
        hint: 'Şair her şeyden vazgeçebileceğini ama bir değerden asla vazgeçemeyeceğini söylüyor.',
        explain: 'Şiirde bayrağın ve bağımsızlığın vazgeçilmezliği, güçlü bir vatan ve bayrak sevgisiyle işlenir.'
      },
      {
        passage: '“Bir karga ağzında dal parçasıyla geldi. Dalı kullanarak peynir kutusunun kapağını açtı. Meğer kargalar alet kullanabilen, deneyip yanılarak öğrenebilen hayvanlarmış.”',
        question: '2. Kitap s. 109’daki bu metinden çıkarılabilecek en doğru yargı hangisidir?',
        correct: 'Kargalar çevrelerini gözlemleyip alet kullanarak problem çözebilir.',
        options: [
          'Kargalar çevrelerini gözlemleyip alet kullanarak problem çözebilir.',
          'Kuşlar sadece serçe ve güvercinlerden oluşur.',
          'Balkona yem koymak bilimsel gözlem için yasaktır.',
          'Kargalar yalnızca kışın uçar.'
        ],
        hint: 'Karganın dal parçasını kutu açmak için nasıl kullandığına bak.',
        explain: 'Metin, kargaların alet kullanabilen ve deneyip yanılarak öğrenebilen zeki canlılar olduğunu gösterir.'
      },
      {
        passage: '“Akıllı telefonların hayatımı kolaylaştırdığını düşünürken sağlığıma zarar verdiğini geç de olsa anladım. Üstelik beni arkadaşlarımdan da uzaklaştırmış.”',
        question: '2. Kitap s. 61’deki bu parçanın vermek istediği temel mesaj nedir?',
        correct: 'Teknolojinin aşırısı hem sağlığı hem sosyal ilişkileri olumsuz etkiler.',
        options: [
          'Teknolojinin aşırısı hem sağlığı hem sosyal ilişkileri olumsuz etkiler.',
          'Her yeni telefon modeli mutlaka alınmalıdır.',
          'Kâğıt ve kalem artık tamamen gereksizdir.',
          'Akıllı telefonlar yalnızlığı tamamen bitirir.'
        ],
        hint: 'Yazarın bileğindeki ağrı ve kapısını kimsenin çalmamasına dikkat et.',
        explain: 'Metin, ekran bağımlılığının fiziksel sağlığa ve yüz yüze arkadaşlıklara zarar verdiğini vurgular.'
      },
      {
        passage: '“Gürültü olduğunda okuduğum kitaba odaklanamıyorum ve biraz yoruluyorum.”',
        question: 'Bu cümle 4. Temadaki iletişim becerilerine göre hangi dil türüne örnektir?',
        correct: 'Ben Dili',
        options: ['Ben Dili', 'Sen Dili', 'Abartma', 'Kalıp İfade'],
        hint: 'Karşı tarafı suçlamak yerine kendi duygusunu ve etkisini anlatıyor.',
        explain: 'Suçlayıcı olmayan, konuşanın kendi duygusunu ve ihtiyacını açıklayan yapıcı dil "Ben Dili"dir.'
      },
      {
        passage: '“Ben, 2003 yılında Eskişehir’de doğdum. Yüzmeye olan tutkumla yıllarca çalıştım ve dünya şampiyonluğuna ulaştım.”',
        question: 'Kişinin kendi yaşam öyküsünü 1. kişi ağzıyla anlattığı bu metin türü hangisidir?',
        correct: 'Otobiyografi',
        options: ['Otobiyografi', 'Biyografi', 'Masal', 'Fabl'],
        hint: '6. Tema Sümeyye Boyacı metnini hatırla: Anlatıcı "Ben" diyor.',
        explain: 'Bir kimsenin kendi hayatını kendi kaleminden anlatmasına otobiyografi denir.'
      },
      {
        passage: '“İhsan Ketin, 1914–1995 yılları arasında yaşamış Türk jeologdur. 1948’de Kuzey Anadolu Fay Hattı’nın varlığını ortaya koydu.”',
        question: '2. Kitap s. 153’teki bu metinde "jeolog" ve "fay hattı" hangi anlam özelliğine örnektir?',
        correct: 'Terim Anlam',
        options: ['Terim Anlam', 'Mecaz Anlam', 'Deyim', 'Benzetme'],
        hint: 'Yer bilimine özgü kavramlara dikkat et.',
        explain: 'Bilim, sanat veya meslek alanına özgü belirli bir kavramı karşılayan sözcükler terim anlamlıdır.'
      },
      {
        passage: '“Dost kara günde belli olur.” sözünü mesajlaşmada “Kara dostlar karanlık günlerde çıkar.” diye yorumlayan taraf hangisidir?',
        question: '2. Kitap s. 111’deki etkinliğe göre bu yanlış yorumu kim yapmıştır?',
        correct: 'Yapay Zekâ (mecaz ve atasözünü gerçek anlamıyla aldığı için)',
        options: [
          'Yapay Zekâ (mecaz ve atasözünü gerçek anlamıyla aldığı için)',
          'Atasözünü çok iyi bilen gerçek bir arkadaş',
          'Türk Dil Kurumu uzmanı',
          'Şair Ahmet Efe'
        ],
        hint: 'Atasözündeki "kara gün" mecazını anlayamayan kimdi?',
        explain: 'Atasözündeki mecaz anlamı ("zor zaman") kaçırıp sözcükleri gerçek anlamıyla alan taraf yapay zekâdır.'
      },
      {
        passage: '“Atatürk, ‘Toplumun düşmanı cehalet, cehaletin düşmanı öğretmendir.’ sözüyle eğitimin değerini vurgular.”',
        question: '1. Kitap s. 114’teki bu cümlede hangi düşünceyi geliştirme yolu kullanılmıştır?',
        correct: 'Tanık Gösterme',
        options: ['Tanık Gösterme', 'Sayısal Veriler', 'Tanımlama', 'Konuşturma'],
        hint: 'Güvenilen ve tanınan bir liderin sözü tırnak içinde alıntılanmış.',
        explain: 'Bir düşünceyi inandırıcı kılmak için tanınan bir kişinin sözünü aktarmaya tanık gösterme denir.'
      },
      {
        passage: '“Yunus Emre çağları aşıp gönüllere ışık tutan bir hoş seda olup kaldı.”',
        question: 'Bu cümledeki "ışık tutmak" ifadesi hangi anlamda kullanılmıştır?',
        correct: 'Mecaz Anlam',
        options: ['Mecaz Anlam', 'Gerçek (Temel) Anlam', 'Terim Anlam', 'Sayısal Veri'],
        hint: 'Elinde lamba tutmaktan değil, yol göstermekten söz ediliyor.',
        explain: 'Gerçek anlamından uzaklaşarak "yol göstermek, aydınlatmak" anlamı kazandığı için mecaz anlamdır.'
      },
      {
        passage: '“Nilüfer çiçeği çamurun içinde doğduğu hâlde birkaç su damlasıyla tertemiz olur. Firmalar bundan esinlenerek kir tutmayan boya üretti.”',
        question: 'Bu metnin konusu aşağıdaki bilim/tasarım kavramlarından hangisidir?',
        correct: 'Biyomimetik (Doğadan esinlenme)',
        options: ['Biyomimetik (Doğadan esinlenme)', 'Arkeoloji', 'Kronoloji', 'Etimoloji'],
        hint: '5. Temadaki "Teknoloji Doğayı Taklit Ediyor" metnini hatırla (2. Kitap s. 85 & 110).',
        explain: 'Doğadaki canlıların özelliklerinden ilham alarak teknoloji geliştirmeye biyomimetik denir.'
      },
      {
        passage: '“Çok çalıştık, ne var ki hava koşulları nedeniyle gözlemi ertesi güne erteledik.”',
        question: 'Bu cümledeki "ne var ki" geçiş ifadesinin işlevi nedir?',
        correct: 'Düşüncenin yönünü farklı/zıt yöne çevirmek',
        options: [
          'Düşüncenin yönünü farklı/zıt yöne çevirmek',
          'Konuyu özetleyip sonlandırmak',
          'Örnek vererek desteklemek',
          'Zaman sırası bildirmek'
        ],
        hint: '2. Kitap s. 63’teki 3’lü geçiş ifadeleri tablosunu hatırla.',
        explain: '"ne var ki, fakat, ancak, oysaki, hâlbuki" ifadeleri düşünceyi farklı veya zıt yöne çevirir.'
      }
    ]
  };

  /* ==========================================================================
     KAŞGARLI MAHMUT'UN HAZİNE SANDIĞI — 54 SÖZ VARLIĞI KARTI (6 Tema × 9 Kart)
     ========================================================================== */
  const VOCAB = [
    // 1. Tema
    { id: 'v1', theme: 't1', type: 'Kelime', word: 'Seyyah', meaning: 'Gezmek, tanımak, görmek amacıyla geziye çıkan kimse; gezgin.', example: 'Kaşgarlı Mahmut, Türk boylarını gezen bir kelime seyyahıydı.', source: 'Bir Kelime Seyyahı' },
    { id: 'v2', theme: 't1', type: 'Kelime', word: 'Tepük', meaning: 'Eski Türklerde ayakla topa vurularak oynanan, futbolu andıran geleneksel oyun.', example: 'Mahmut, "tepmek" fiilinden tepük adının türediğini keşfetti.', source: 'Bir Kelime Seyyahı' },
    { id: 'v3', theme: 't1', type: 'Kelime', word: 'Avlu', meaning: 'Bir yapının veya yapı grubunun ortasında kalan üstü açık, duvarla çevrili alan.', example: 'Yemekten sonra dedesiyle avluda oturup sohbet ettiler.', source: 'Bir Kelime Seyyahı' },
    { id: 'v4', theme: 't1', type: 'Kelime', word: 'Lonca', meaning: 'Aynı zanaat veya meslek kolundaki esnafın yardımlaşma ve düzen için kurduğu birlik.', example: 'Anadolu Ahileri loncalar kurarak esnafı korudular.', source: 'Türkçenin Beyliği' },
    { id: 'v5', theme: 't1', type: 'Kelime', word: 'Kavkı', meaning: 'Salyangoz ve benzeri yumuşakçaların sert kabuğu.', example: 'Türkçemizde her kabuğun ayrı adı vardır; salyangoz kabuğuna kavkı denir.', source: 'Gözü Boynuz İle İzi Yaldız' },
    { id: 'v6', theme: 't1', type: 'Kelime', word: 'Bağa', meaning: 'Kaplumbağa ve kurbağanın sert kabuğu.', example: 'Kaplumbağa sözcüğünün içinde "bağa" kelimesi saklıdır.', source: 'Gözü Boynuz İle İzi Yaldız' },
    { id: 'v7', theme: 't1', type: 'Deyim', word: 'Göz göze gelmek', meaning: 'İki kişinin bakışlarının karşılaşması.', example: 'Dedesiyle göz göze gelen Mahmut sevinçle gülümsedi.', source: 'Bir Kelime Seyyahı' },
    { id: 'v8', theme: 't1', type: 'Deyim', word: 'Aklınla bin yaşa', meaning: 'Çok zekice, yerinde bir çözüm bulan kişiyi övmek için söylenen söz.', example: 'Annesi balon fikrini duyunca "Aklınla bin yaşa!" dedi.', source: 'Haydi, Bitirelim!' },
    { id: 'v9', theme: 't1', type: 'Atasözü', word: 'Mart kapıdan baktırır; kazma, kürek yaktırır', meaning: 'Mart ayında bahar gelmiş sanılsa da beklenmedik sert soğuklar yaşanabilir.', example: 'Kışlıkları hemen kaldırma; mart kapıdan baktırır, kazma kürek yaktırır.', source: 'TDK Sunar: Kaşık' },

    // 2. Tema
    { id: 'v10', theme: 't2', type: 'Kelime', word: 'Kaşağı', meaning: 'At, eşek gibi hayvanların tüylerini temizleyip taramaya yarayan dişli araç.', example: 'Çocuk duvarda asılı kaşağıyı alıp Gülcemâl’i tımar etti.', source: 'Cepheye Koşan At' },
    { id: 'v11', theme: 't2', type: 'Kelime', word: 'Tımar etmek', meaning: 'At gibi binek hayvanlarını kaşağı ve fırça ile temizleyip bakımını yapmak.', example: 'Ahmet, kısrağını sevgiyle tımar ederken onunla konuşuyordu.', source: 'Cepheye Koşan At' },
    { id: 'v12', theme: 't2', type: 'Kelime', word: 'Muvaffak olmak', meaning: 'Başarılı olmak, amacına ulaşmak.', example: 'Subay, "Birlik olursak mutlaka muvaffak olacağız!" dedi.', source: 'Cepheye Koşan At' },
    { id: 'v13', theme: 't2', type: 'Kelime', word: 'Bakraç', meaning: 'Çoğunlukla bakırdan yapılan küçük, kulplu kova.', example: 'Bir bakraç su getirip atın üzerindeki çamurları temizledi.', source: 'Cepheye Koşan At' },
    { id: 'v14', theme: 't2', type: 'Kelime', word: 'Burç', meaning: 'Kale duvarlarından daha yüksek, yuvarlak veya çok köşeli kale çıkıntısı.', example: 'Eski Harput’ta burcu yıkılmış tarihî bir kale yükselir.', source: 'Vatan' },
    { id: 'v15', theme: 't2', type: 'Kelime', word: 'Hare', meaning: 'Bazı nesne, kumaş veya gözde dalgalanır gibi görünen parlak çizgiler; meneviş.', example: 'Bayrağımız hudut boylarında hare hare dalgalanır.', source: 'Vatan' },
    { id: 'v16', theme: 't2', type: 'Kelime', word: 'Taarruz', meaning: 'Askerî birliklerin düşmana karşı başlattığı büyük saldırı harekâtı.', example: '26 Ağustos 1922’de Büyük Taarruz başlatıldı.', source: '1071’den 1922’ye Tek Millet İki Zafer' },
    { id: 'v17', theme: 't2', type: 'Deyim', word: 'Elinde avucunda ne varsa', meaning: 'Sahip olduğu bütün mal ve imkânların tamamı.', example: 'Köylüler elinde avucunda ne varsa cepheye gönderdi.', source: 'Cepheye Koşan At' },
    { id: 'v18', theme: 't2', type: 'Deyim', word: 'Küllerinden yeniden doğmak', meaning: 'Büyük bir yıkımdan sonra yılmayıp yeniden güçlenerek ayağa kalkmak.', example: 'Türk milleti Millî Mücadele ile küllerinden yeniden doğdu.', source: '1071’den 1922’ye Tek Millet İki Zafer' },

    // 3. Tema
    { id: 'v19', theme: 't3', type: 'Kelime', word: 'Fiyort', meaning: 'Buzulların aşındırmasıyla oluşmuş, karanın içine uzanan dik yamaçlı dar körfez.', example: 'Norveç, eşsiz fiyortları ve kuzey ışıklarıyla tanınır.', source: 'Mısır – İspanya – Norveç' },
    { id: 'v20', theme: 't3', type: 'Kelime', word: 'Vakur', meaning: 'Ağırbaşlı, onurlu ve sakin duruşlu.', example: 'Kuzeyin sakin ve vakur kasabalarında yürüyüş yaptım.', source: 'Ova Çocuk / Etkinlik' },
    { id: 'v21', theme: 't3', type: 'Kelime', word: 'Tasnif', meaning: 'Varlık, kavram veya bilgileri ortak özelliklerine göre sınıflandırma.', example: 'Kültür unsurlarını ayırt edici özelliklerine göre tasnif ettik.', source: 'Ova Çocuk / Etkinlik' },
    { id: 'v22', theme: 't3', type: 'Kelime', word: 'İglu', meaning: 'Kutup bölgelerinde sıkıştırılmış kar bloklarından yapılan kubbeli barınak.', example: 'Eskimolar dondurucu soğuktan korunmak için iglu inşa eder.', source: 'Ay Avcısı Eskimolar' },
    { id: 'v23', theme: 't3', type: 'Kelime', word: 'Paella', meaning: 'İspanya mutfağına özgü, safranla renklendirilen pilav yemeği.', example: 'İspanya’nın en meşhur geleneksel yemeklerinden biri paelladır.', source: 'Mısır – İspanya – Norveç' },
    { id: 'v24', theme: 't3', type: 'Kelime', word: 'Siesta', meaning: 'Özellikle İspanya gibi sıcak ülkelerde öğle saatlerinde yapılan kısa dinlenme uykusu.', example: 'Bazı ülkelerde öğle sıcağında siesta geleneği sürdürülür.', source: 'Farklı Dünyalar / Etkinlik' },
    { id: 'v25', theme: 't3', type: 'Kelime', word: 'Hiyeroglif', meaning: 'Eski Mısır’da kullanılan, nesne ve simge çizimlerine dayalı resim yazısı.', example: 'Eski Mısırlılar sayıları ve sözleri hiyeroglif sembollerle yazardı.', source: 'Haydi, Bitirelim!' },
    { id: 'v26', theme: 't3', type: 'Deyim', word: 'Aklını başından almak', meaning: 'Bir güzellik veya şaşkınlık karşısında çok etkilenmek.', example: 'Kuzey ışıklarının görsel şöleni insanın aklını başından alıyordu.', source: '3. Tema Etkinlik' },
    { id: 'v27', theme: 't3', type: 'Atasözü', word: 'Acı söz oktan yaman', meaning: 'Kırıcı ve sert sözler, fiziksel yaradan bile daha derin iz bırakır (Türkmen atasözü).', example: 'Türkmenistan’da söylenen "Acı söz oktan yaman" sözü dil birliğimizi gösterir.', source: 'Gelin Türk Dünyasını Keşfedelim' },

    // 4. Tema
    { id: 'v28', theme: 't4', type: 'Kelime', word: 'Empati', meaning: 'Kendini başkasının yerine koyarak onun duygu ve düşüncelerini anlayabilme (duygudaşlık).', example: 'Empati kurabilen insanlar iletişimde daha az çatışma yaşar.', source: 'Tüm Yönleriyle Empati' },
    { id: 'v29', theme: 't4', type: 'Kelime', word: 'Teselli', meaning: 'Üzgün bir kimsenin acısını hafifletmek için söylenen yatıştırıcı söz; avuntu.', example: 'Yeni şehre taşınırken anne ve babasının da teselliye ihtiyacı vardı.', source: 'Yeni Mahalleye Alışma Kılavuzu' },
    { id: 'v30', theme: 't4', type: 'Kelime', word: 'Ahbap', meaning: 'Yakın dost, arkadaş, samimi tanıdık.', example: 'Komşular kırk yıllık ahbaplar gibi neşeyle sohbet ediyordu.', source: 'Yeni Mahalleye Alışma Kılavuzu' },
    { id: 'v31', theme: 't4', type: 'Kelime', word: 'Beden dili', meaning: 'Söz kullanmadan yüz ifadesi, bakış, duruş ve el hareketleriyle kurulan iletişim.', example: 'Gülümsemek ve göz teması kurmak beden dilinin en güçlü ögeleridir.', source: 'Ekrana Bakma Bana Bak!' },
    { id: 'v32', theme: 't4', type: 'Kelime', word: 'Mors alfabesi', meaning: 'Harf ve rakamları kısa ve uzun işaretlerle (nokta-çizgi) aktaran haberleşme sistemi.', example: 'Mors alfabesi telgrafla uzun mesafeli haberleşmeyi hızlandırmıştır.', source: 'Gündelik Hayatın Bilimi' },
    { id: 'v33', theme: 't4', type: 'Kelime', word: 'Tenkit', meaning: 'Bir eseri, davranışı veya düşünceyi iyi ve eksik yönleriyle değerlendirme; eleştiri.', example: 'Herkes Sokrates’in yeni evinin bir yanını tenkit ediyordu.', source: 'Sokrates’in Sözü' },
    { id: 'v34', theme: 't4', type: 'Deyim', word: 'Çat kapı gelmek', meaning: 'Önceden haber vermeden samimiyetle ziyarete gelmek.', example: 'Eski mahallede komşular birbirine çat kapı gelebilirdi.', source: 'Yeni Mahalleye Alışma Kılavuzu' },
    { id: 'v35', theme: 't4', type: 'Kalıp İfade', word: 'Kolay gelsin / Hoş bulduk', meaning: 'Günlük yaşamda nezaket ve samimiyet kuran geleneksel selamlama ifadeleri.', example: '"Hoş geldiniz!" diyen komşusuna "Hoş bulduk, kolay gelsin." diye yanıt verdi.', source: 'Yeni Mahalleye Alışma Kılavuzu' },
    { id: 'v36', theme: 't4', type: 'Deyim', word: 'Kara gün dostu', meaning: 'İyi günde değil, asıl zor ve sıkıntılı zamanlarda yanında olan gerçek arkadaş.', example: 'Zor günümde ilk arayan o oldu; tam bir kara gün dostudur.', source: '4. Tema Kavram Havuzu' },

    // 5. Tema
    { id: 'v37', theme: 't5', type: 'Terim', word: 'Biyomimetik', meaning: 'Doğadaki canlıların yapı ve işleyişini inceleyerek teknolojik çözümler üretme bilimi.', example: 'Yalıçapkını gagasından hızlı tren tasarlamak biyomimetik örneğidir.', source: 'Teknoloji Doğayı Taklit Ediyor' },
    { id: 'v38', theme: 't5', type: 'Terim', word: 'Yörünge', meaning: 'Bir gök cisminin başka bir gök cismi çevresinde izlediği düzenli yol.', example: 'Dünya, Güneş çevresindeki elips yörüngesinde döner.', source: 'Dünya ve Zaman' },
    { id: 'v39', theme: 't5', type: 'Terim', word: 'Elips', meaning: 'Basık çember biçimindeki kapalı geometrik eğri.', example: 'Gezegenlerin yörüngesi tam daire değil elips şeklindedir.', source: 'Dünya ve Zaman' },
    { id: 'v40', theme: 't5', type: 'Terim', word: 'Eksen', meaning: 'Bir cismin kendi etrafında döndüğü varsayılan hayalî doğru çizgi.', example: 'Dünya kendi ekseninde dönerek gece ve gündüzü oluşturur.', source: 'Dünya ve Zaman' },
    { id: 'v41', theme: 't5', type: 'Terim', word: 'Yapay zekâ', meaning: 'Bilgisayarların öğrenme, problem çözme ve dil anlama gibi insan becerilerini taklit etmesi.', example: 'Sesli asistanlar günlük hayatta kullandığımız yapay zekâ uygulamalarıdır.', source: 'Sesli Asistan' },
    { id: 'v42', theme: 't5', type: 'Kelime', word: 'İlham kaynağı', meaning: 'Yeni bir fikir, buluş veya sanat eseri üretmeye esin veren varlık ya da olay.', example: 'Nilüfer çiçeği su geçirmez kumaşlar için ilham kaynağı olmuştur.', source: 'Teknoloji Doğayı Taklit Ediyor' },
    { id: 'v43', theme: 't5', type: 'Kelime', word: 'Pasif soğutma', meaning: 'Elektrikli klima kullanmadan doğal hava akışıyla binayı serin tutma yöntemi.', example: 'Eastgate binası termit yuvalarından esinlenen pasif soğutma kullanır.', source: 'Haydi, Bitirelim!' },
    { id: 'v44', theme: 't5', type: 'Deyim', word: 'Ağzı açık izlemek', meaning: 'Çok büyük bir hayranlık ve şaşkınlıkla seyretmek.', example: 'Hürkuş ve Gökbey’in gösterisini herkes ağzı açık izledi.', source: 'Bu Festival Bir Başka' },
    { id: 'v45', theme: 't5', type: 'Atasözü', word: 'Yatan aslandan gezen tilki yeğdir', meaning: 'Güçlü olup tembel duran kişidense, çabalayıp çalışan kişi başarıya ulaşır.', example: 'Ninem merak edip araştırdığım için "Yatan aslandan gezen tilki yeğdir." dedi.', source: '5. Tema Etkinlik' },

    // 6. Tema
    { id: 'v46', theme: 't6', type: 'Terim', word: 'Paralimpik', meaning: 'Bedensel, görme veya zihinsel engelli sporcuların katıldığı uluslararası olimpiyat oyunları.', example: 'Sümeyye Boyacı paralimpik yüzmede ülkemize büyük gurur yaşattı.', source: 'Sümeyye Boyacı' },
    { id: 'v47', theme: 't6', type: 'Kelime', word: 'Arkeoloji', meaning: 'Eski uygarlıklardan kalan eserleri kazı ve araştırmalarla inceleyen kazı bilimi.', example: 'Prof. Dr. Jale İnan, Türkiye’nin ilk kadın arkeologlarındandır.', source: 'Jale İnan' },
    { id: 'v48', theme: 't6', type: 'Kelime', word: 'Kalyon', meaning: 'Tarihte yelkenle yol alan büyük savaş veya ticaret gemisi.', example: 'Barbaros Hayrettin Paşa genç Piri Reis’e kendi kalyonunda görev verdi.', source: 'Türk Denizcileri – Piri Reis' },
    { id: 'v49', theme: 't6', type: 'Kelime', word: 'Otorite', meaning: 'Bilgisi ve uzmanlığı herkesçe kabul edilen yetkin kişi.', example: 'İbni Sina, tıp alanında yüzyıllarca rakipsiz bir otorite kabul edildi.', source: '6. Tema İbni Sina Etkinliği' },
    { id: 'v50', theme: 't6', type: 'Kelime', word: 'Hoş seda', meaning: 'İnsanın ardından iyilikle, sevgiyle anılmasını sağlayan güzel iz ve ün.', example: 'Yunus Emre çağları aşıp giden bir hoş seda olup gönüllerde yaşar.', source: 'Yunus Emrem' },
    { id: 'v51', theme: 't6', type: 'Kelime', word: 'Girişimcilik', meaning: 'Yeni bir fikir geliştirip planlı ve kararlı biçimde hayata geçirme becerisi.', example: 'Başarılı girişimciler zaman yönetimini ve finansal bilinci iyi kullanır.', source: '6. Tema Anahtar Kavramlar' },
    { id: 'v52', theme: 't6', type: 'Terim', word: 'Işık yılı', meaning: 'Işığın boşlukta bir yılda aldığı çok büyük uzaklık birimi.', example: 'Kuzey Yıldızı bizden yaklaşık 430 ışık yılı uzaklıktadır.', source: 'Haydi, Bitirelim!' },
    { id: 'v53', theme: 't6', type: 'Terim', word: 'Jeolog', meaning: 'Yer kabuğunun yapısını, kayaçları ve zaman içindeki değişimini inceleyen yer bilimci.', example: 'Jeologlar fay hatlarını ve yer yapısını bilimsel yöntemlerle inceler.', source: 'Haydi, Bitirelim!' },
    { id: 'v54', theme: 't6', type: 'Deyim', word: 'Bıyıkları yeni terlemek', meaning: 'Henüz çok genç yaşta, delikanlılık çağına yeni girmiş olmak.', example: 'Barbaros, bıyıkları yeni terlemiş bu zeki genci yanına aldı.', source: 'Türk Denizcileri – Piri Reis' }
  ];

  /* ==========================================================================
     SINAV ÖNCESİ HIZLI TEKRAR (12 HAP BİLGİ KARTI)
     ========================================================================== */
  const QUICK_CARDS = [
    {
      theme: '1. Tema',
      title: 'Virgülün (,) 6 Temel Görevi',
      bullets: [
        'Eş görevli sözcükleri ayırır: Umduk, bekledik, düşündük.',
        'Sıralı cümleleri ayırır: Erken kalkar, kahvaltısını yapardı.',
        'Ret/kabul/teşvik sonrası: Evet, başlıyoruz. / Peki, gidelim.',
        'Özneden sonra anlam karışıklığını önler: O, Türkçeyi çok severdi.',
        'Tırnaksız alıntı sonu: Türkçe zengindir, dedi.',
        'Konuşma çizgisi öncesi ve sonrası: Öğrencisine, — Dil hazinedir, dedi.'
      ]
    },
    {
      theme: '1. & 2. Tema',
      title: 'de / ki / mi Altın Kuralları',
      bullets: [
        'Bağlaç da/de DAİMA ayrı; asla ta/te olmaz, özel isimde kesme almaz.',
        'Bulunma eki -da/-de/-ta/-te bitişik; çıkınca anlam bozulur.',
        'Soru eki mı/mi/mu/mü DAİMA ayrı yazılır (okudun mu?).',
        'Kalıplaşmış "ki"ler BİTİŞİK: Sanki, Oysaki, Mademki, Belki, Hâlbuki, Çünkü, Meğerki (SOMBaHÇeM).'
      ]
    },
    {
      theme: '2. Tema',
      title: 'Kök – Yapım Eki – Çekim Eki',
      bullets: [
        'Kök: Anlamlı en küçük parça (kelimeyle anlam bağı şart).',
        'Yapım Eki: Yeni anlamlı kelime türetir (duy-gu, kitap-lık, Türk-çe, müdür-lük).',
        'Çekim Eki: Anlamı değiştirmez; çoğul, hâl, iyelik, zaman, kişi bildirir (ol-du, kitap-lar-ım).'
      ]
    },
    {
      theme: '3. Tema',
      title: 'Ünlü Ses Olayları + Kaynaştırma',
      bullets: [
        'Kaynaştırma (YaŞaSıN → y, ş, s, n): iki ünlü arasına girer (Danimarka’nın, ikişer).',
        'Ünlü Düşmesi: burun → burnu, alın → alnı, akıl → aklı, sızıla → sızla.',
        'Ünlü Daralması: a/e + -yor → selamlıyor, istiyor; ye- → yiyelim, de- → diye.',
        'Ünlü Türemesi: daracık, gencecik, azıcık, biricik.'
      ]
    },
    {
      theme: '3. & 4. Tema',
      title: 'Ünsüz Ses Olayları (FıSTıKÇı ŞaHaP)',
      bullets: [
        'Ünsüz Yumuşaması (p,ç,t,k → b,c,d,g/ğ): kitabı, ağacı, geçidi, sıcaklığı, sevincimi.',
        'Ünsüz Benzeşmesi (f,s,t,k,ç,ş,h,p + c,d,g → ç,t,k): ağaçtan, kitapçı, mutfakta, çalışkan.',
        'Ünsüz Türemesi: hissetmek, affetmek, hakkı, sırrı.'
      ]
    },
    {
      theme: '3. & 6. Tema',
      title: 'İki Nokta (:), Eğik Çizgi (/) ve Kısa Çizgi (-)',
      bullets: [
        'İki Nokta (:): Açıklama, örnek/liste öncesi ve karşılıklı konuşmalarda kişiden sonra.',
        'Eğik Çizgi (/): Şiir dizeleri yan yana yazıldığında aralarına konur.',
        'Kısa Çizgi (-): Fiil kökü (bul-), kök-ek ayrımı (bil-im) ve heceleme (bi-yo-mi-mik-ri).'
      ]
    },
    {
      theme: '5. Tema',
      title: 'Kısaltmalara Gelen Ekler',
      bullets: [
        'Küçük harfli kısaltmada AÇILIM okunur: kg’dan, cm’yi, mm’den.',
        'Büyük harfli harf harf okunanda SON HARF okunur ("k" = "ke"): TDK’den, TTK’nin, TRT’de.',
        'Kelime gibi okunanda OKUNUŞ esas alınır: ASELSAN’ın, NATO’dan, UNESCO’ya.'
      ]
    },
    {
      theme: '1. & 4. Tema',
      title: '3 Temel Metin Yapısı',
      bullets: [
        'Açıklayıcı Metin: Tanıtım → Açıklama/Detaylandırma → Sonuç.',
        'Karşılaştırma–Zıtlık: İki şeyin benzer/farklı yönleri (oysa, fakat, benzer olarak).',
        'Sıralı / Kronolojik: Zaman ve adım sırası (ilk olarak, önce, sonra, ardından, en son).'
      ]
    },
    {
      theme: '2., 4. & 5. Tema',
      title: '4 Temel Söz Sanatı',
      bullets: [
        'Benzetme: Zayıf olanı güçlüye benzetme ("paten pisti gibi kaygan").',
        'Kişileştirme: İnsan özelliği verme ("Satürn göz kırptı", "aydede gülümsedi").',
        'Konuşturma: İnsan dışı varlığı konuşturma ("Plüton üzgün olduğunu söyledi").',
        'Abartma: Olduğundan çok büyük/küçük gösterme ("bir milyonuncu kez").'
      ]
    },
    {
      theme: '3. & 5. Tema',
      title: '6 Düşünceyi Geliştirme Yolu',
      bullets: [
        'Tanımlama ("...nedir?"), Örneklendirme, Karşılaştırma, Benzetme.',
        'Sayısal Verilerden Yararlanma (130 metre, 30,5 °C, 5 milyon ton).',
        'Tanık Gösterme (tanınan kişinin sözünü tırnak içinde alıntılama).'
      ]
    },
    {
      theme: '4. & 5. Tema',
      title: 'Ben Dili, Özne–Yüklem ve Şart İfadeleri',
      bullets: [
        'Ben Dili: Suçlamadan kendi duygunu anlat ("Gürültüde odaklanamıyorum.").',
        'Özne–Yüklem Uyumu: Yüklem, öznenin kişisine uygun ek alır ("Annem ve ben gittik.").',
        'Şart İfadeleri: -sa/-se, eğer, şayet, ise, -dıkça, -ınca, şu şartla.'
      ]
    },
    {
      theme: '6. Tema',
      title: 'Çok Anlamlılık, Biyografi ve 5N1K',
      bullets: [
        'Gerçek (ilk anlam), Mecaz (değişmiş anlam: "sıcak insan"), Terim (bilim/sanat: "ışık yılı").',
        'Otobiyografi: 1. kişi (kendi hayatı) • Biyografi: 3. kişi (başkasının hayatı).',
        '5N1K: Ne, Nerede, Ne zaman, Nasıl, Neden/Niçin, Kim.'
      ]
    }
  ];

  global.ASIES_TR_DATA = {
    ranks: RANKS,
    themes: THEMES,
    labs: LABS,
    games: GAMES,
    vocab: VOCAB,
    quickCards: QUICK_CARDS
  };
})(window);
