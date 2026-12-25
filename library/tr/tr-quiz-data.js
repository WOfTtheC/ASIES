/**
 * ASIES — 6. Sınıf Türkçe 108 Soruluk Test Bankası (tr-quiz-data.js)
 * 6 Tema × 18 Özgün Soru (Çoktan Seçmeli + Paragraf Anlama, Doğru/Yanlış, Boşluk Doldurma)
 * Her soruda kademeli ipucu ve MEB 1. & 2. Ders Kitabı uyumlu çözümlü açıklama bulunur.
 */
(function (global) {
  'use strict';

  const QUIZ_BANK = {
    /* ======================================================================
       1. TEMA: DİLİMİZİN ZENGİNLİĞİ (15 Soru)
       ====================================================================== */
    t1: [
      {
        id: 'q-t1-01',
        topic: 'Söz Varlığı',
        q: 'Kaşgarlı Mahmut’un Türk boylarını dolaşarak 7500 kelimeyi, atasözü ve deyimleri derlediği ilk Türkçe sözlük aşağıdakilerden hangisidir?',
        options: ['Kitâb-ı Bahriye', 'Dîvânu Lugâti’t-Türk', 'Orhun Yazıtları', 'Mesnevi'],
        answer: 1,
        hint: '1. Temadaki "Bir Kelime Seyyahı" metninin giriş notunu hatırla.',
        explain: 'Kaşgarlı Mahmut’un yazdığı Dîvânu Lugâti’t-Türk, Türkçenin ilk sözlüğüdür.'
      },
      {
        id: 'q-t1-02',
        topic: 'Türkçe Karşılıklar',
        q: 'Yabancı sözcüklerin yerine Türkçe karşılıklarını kullanmak isteyen bir öğrenci aşağıdaki cümlelerin hangisinde doğru bir tercih yapmıştır?',
        options: [
          'Notların fotokopisini arkadaşlarıma verdim.',
          'Gezide yüksekten görüntü almak için uçangöz kullandılar.',
          'Yeni bir mouse almak için mağazaya gittik.',
          'O sanatçı ülkemizin en büyük starıdır.'
        ],
        answer: 1,
        hint: '"Drone" sözcüğünün TDK karşılığını ara.',
        explain: '"Uçangöz", yabancı "drone" sözcüğünün Türkçe karşılığıdır.'
      },
      {
        id: 'q-t1-03',
        topic: 'Metin Yapısı',
        q: 'Açıklayıcı bir metinde konunun genel hatlarıyla sunulduğu ve temel bilgilerin verildiği ilk bölüme ne ad verilir?',
        options: ['Sonuç', 'Düğüm', 'Tanıtım', 'Detaylandırma'],
        answer: 2,
        hint: 'Açıklayıcı metnin 3 bölümü: Tanıtım, Açıklama/Detaylandırma, Sonuç.',
        explain: 'Açıklayıcı metinlerde konu ilk olarak "Tanıtım" bölümünde genel hatlarıyla sunulur.'
      },
      {
        id: 'q-t1-04',
        topic: 'Virgül',
        q: '"Elindeki sözlüğü uzattı. Öğrencisine, — Dil her kapıyı açar, dedi." cümlesinde ilk virgül hangi görevde kullanılmıştır?',
        options: [
          'Eş görevli kelimeleri ayırmak için',
          'Edebî eserlerde konuşma bölümünden önceki ifadenin sonuna konmak için',
          'Ret ve kabul bildirmek için',
          'Sıralı cümleleri ayırmak için'
        ],
        answer: 1,
        hint: 'Konuşma çizgisinden (—) hemen önceki "Öğrencisine," ifadesine dikkat et.',
        explain: 'Edebî metinlerde konuşma çizgisinden önceki ifadeyi belirtmek için virgül kullanılır.'
      },
      {
        id: 'q-t1-05',
        topic: 'Yazım Kuralları',
        q: 'Aşağıdaki cümlelerin hangisinde "ki"nin yazımı DOĞRUDUR?',
        options: [
          'Oysa ki bütün yaz şiir dinletisi için hazırlanmıştım.',
          'Pamuk’un tüyleri beyaz, Zeytin’in ki simsiyah.',
          'Oysaki bütün yaz şiir dinletisi için hazırlanmıştım.',
          'Duydumki yeni bir sözlük almışsın.'
        ],
        answer: 2,
        hint: 'SOMBaHÇeM kuralını hatırla: kalıplaşmış "oysaki" bitişik yazılır.',
        explain: '"Oysaki" kalıplaşmış bir bağlaçtır ve bitişik yazılır. "Zeytin’inki" bitişik, "Duydum ki" ayrı olmalıdır.'
      },
      {
        id: 'q-t1-06',
        topic: 'Yazım Kuralları',
        q: 'Aşağıdaki cümlelerin hangisinde soru eki "mi"nin yazımında YANLIŞLIK yapılmıştır?',
        options: [
          'Elime kalemi aldım mı beni kimse tutamaz!',
          'Tavsiye ettiğim kitabı okudunmu?',
          'Yarın da masal anlatacak mısın?',
          'Türkçenin en uzun kelimesini biliyor musun?'
        ],
        answer: 1,
        hint: 'Soru eki mı/mi/mu/mü her zaman kendinden önceki sözcükten ayrı yazılır.',
        explain: '"okudunmu" yanlış, "okudun mu?" doğru yazımdır.'
      },
      {
        id: 'q-t1-07',
        topic: 'Şiir Bilgisi',
        q: 'Şiirde her bir satıra "dize", dört dizelik bölümlere ise "dörtlük" denir. Buna göre 6 dörtlükten oluşan bir şiirde toplam kaç dize vardır?',
        options: ['18', '20', '24', '28'],
        answer: 2,
        hint: 'Her dörtlükte 4 dize bulunduğunu unutma.',
        explain: '6 × 4 = 24 dize bulunur.'
      },
      {
        id: 'q-t1-08',
        topic: 'Söz Varlığı',
        q: '"Gözü Boynuz İle İzi Yaldız" metnine göre Türkçemizin zenginliğini gösteren kabuk adlarından "bağa" hangi canlıların kabuğudur?',
        options: ['Salyangoz', 'Kaplumbağa ve kurbağa', 'İpekböceği', 'Ağaç gövdesi'],
        answer: 1,
        hint: 'Kelime aslında hayvanın kendi adının içinde saklı!',
        explain: 'Kaplumbağa ve kurbağa kabuğuna "bağa", salyangoz kabuğuna ise "kavkı" denir.'
      },
      {
        id: 'q-t1-09',
        topic: 'Virgül',
        q: '"Evet, dersler başlıyor." ve "Peki, siz bu durum için ne düşünürsünüz?" cümlelerinde virgülün ortak görevi nedir?',
        options: [
          'Tırnaksız alıntı cümlesini göstermek',
          'Ret, kabul ve teşvik bildiren sözcüklerden sonra kullanılmak',
          'Eş görevli sözcükleri ayırmak',
          'Hitap sözlerini ayırmak'
        ],
        answer: 1,
        hint: '"Evet" ve "Peki" sözcüklerinin cümleye kattığı anlama bak.',
        explain: 'Kabul, ret ve teşvik bildiren "evet, hayır, peki, haydi" gibi sözcüklerden sonra virgül konur.'
      },
      {
        id: 'q-t1-10',
        topic: 'Okuma Stratejisi',
        q: 'Metnin başlığından, görsellerinden ve okunan kısımlarından ipuçları toplayarak ileride ne olacağını gerekçesiyle öngörmeye ne ad verilir?',
        options: ['Özetleme stratejisi', 'Tahmin etme stratejisi', 'Kısaltma kuralı', 'Ses benzeşmesi'],
        answer: 1,
        hint: '"Bir Kelime Seyyahı" metnini okurken numaralı duraklarda uyguladığımız stratejiyi düşün.',
        explain: 'Metindeki ipuçlarını kullanarak ilerleyen bölümleri gerekçesiyle öngörmek "tahmin etme stratejisi"dir.'
      },
      {
        id: 'q-t1-11',
        topic: 'Deyimler & Atasözleri',
        q: 'Aşağıdaki sözlerden hangisi uzun deneyimlere dayanan ve öğüt veren bir ATASÖZÜDÜR?',
        options: [
          'Göz göze gelmek',
          'Aklınla bin yaşa',
          'Ev alma, komşu al.',
          'Kulak kesilmek'
        ],
        answer: 2,
        hint: 'Atasözleri genellikle tam bir yargı (cümle) hâlindedir ve öğüt verir.',
        explain: '"Ev alma, komşu al." yargı bildiren ve öğüt veren bir atasözüdür; diğerleri deyim ve kalıp ifadedir.'
      },
      {
        id: 'q-t1-12',
        topic: 'Dil Tarihi',
        q: '"Bugünden sonra divanda, dergâhta, bârgâhta, mecliste ve meydanda Türkçeden başka dil kullanılmayacaktır." fermanını yayımlayan Türk beyi kimdir?',
        options: ['Kaşgarlı Mahmut', 'Karamanoğlu Mehmet Bey', 'Piri Reis', 'Bilge Kağan'],
        answer: 1,
        hint: '1. Temadaki "Türkçenin Beyliği" metnini hatırla.',
        explain: '13 Mayıs 1277’de Türkçeyi resmî dil ilan eden Karamanoğlu Mehmet Bey’dir.'
      },
      {
        id: 'q-t1-13',
        topic: 'Türkçe Karşılıklar',
        q: '"Tıpkıçekim" sözcüğü dilimize yabancı dillerden giren hangi sözcüğün Türkçe karşılığıdır?',
        options: ['Slime', 'Fotokopi', 'Teraryum', 'Karavan'],
        answer: 1,
        hint: 'Bir belgenin aynısını ("tıpkısını") çekmek anlamından yola çık.',
        explain: 'Fotokopi yerine TDK’nin önerdiği Türkçe karşılık "tıpkıçekim"dir.'
      },
      {
        id: 'q-t1-14',
        topic: 'Virgül',
        q: '"Her gün sabah erken kalkar, kahvaltısını yapardı." cümlesinde virgül hangi amaçla kullanılmıştır?',
        options: [
          'Sıralı cümleleri birbirinden ayırmak için',
          'Alıntı cümleyi belirtmek için',
          'Ret/kabul sözcüğünü ayırmak için',
          'Ünlem anlamı katmak için'
        ],
        answer: 0,
        hint: 'Cümlede kaç tane yüklem ("kalkar", "yapardı") olduğuna bak.',
        explain: '"kalkar" ve "yapardı" yüklemleriyle kurulan iki sıralı cümle virgülle ayrılmıştır.'
      },
      {
        id: 'q-t1-15',
        topic: 'Anlam Bilgisi',
        q: '"Bir Kelime Seyyahı" metninde geçen "seyyah" kelimesinin TDK Güncel Türkçe Sözlük’teki anlamı hangisidir?',
        options: [
          'Sözlük yazarı',
          'Gezmek, tanımak ve görmek amacıyla geziye çıkan kimse; gezgin',
          'Hükümdar yardımcısı',
          'Kütüphane görevlisi'
        ],
        answer: 1,
        hint: '"Seyahat" sözcüğüyle aynı kökten geldiğini düşün.',
        explain: 'Seyyah; gezen, dolaşan kimse yani gezgin demektir.'
      },
      {
        id: 'q-t1-16',
        type: 'mcq',
        topic: 'Paragraf & Deyim',
        passage: '“Otoparktaki koca arabaların arasında kendi arabamızı bir türlü bulamıyorduk. Kızım elindeki kırmızı uçan balonu antenimize bağlamayı önerdi. Bu pratik fikri duyunca annesi gülümseyerek ona ‘Aklınla bin yaşa!’ dedi.” (1. Kitap s. 63)',
        q: 'Bu metinde annenin söylediği "Aklınla bin yaşa!" deyimi hangi anlamda kullanılmıştır?',
        options: [
          'Çok zekice ve yerinde bir çözüm bulan kişiyi övmek için',
          'Bir kişinin yaşıyla ilgili tahminde bulunmak için',
          'Otoparkın çok büyük olduğunu belirtmek için',
          'Kızına sitem etmek için'
        ],
        answer: 0,
        hint: 'Kızın balonla arabayı kolayca bulma fikri nasıl karşılanmıştır?',
        explain: '"Aklınla bin yaşa!" akıllıca ve pratik bir çözüm üreten kimseyi takdir etmek için kullanılan bir kalıp ifadedir.'
      },
      {
        id: 'q-t1-17',
        type: 'tf',
        topic: 'Doğru / Yanlış — Yazım',
        q: 'Soru eki "mı / mi / mu / mü", cümleye zaman veya koşul anlamı katsa bile (ör. "Elime kalemi aldım mı...") kendinden önceki sözcükten DAİMA ayrı yazılır.',
        options: ['Doğru', 'Yanlış'],
        answer: 0,
        hint: '1. Kitap s. 64 Yazım Labirenti etkinliğini hatırla.',
        explain: 'Doğru! "mı/mi/mu/mü" soru dışında zaman ya da pekiştirme anlamı katsa da her zaman ayrı yazılır.'
      },
      {
        id: 'q-t1-18',
        type: 'fill',
        topic: 'Boşluk Doldurma — Türkçe Karşılık',
        q: 'Yabancı kökenli "fotokopi" sözcüğünün TDK tarafından önerilen Türkçe karşılığı "________" sözcüğüdür.',
        accepted: ['tıpkıçekim'],
        placeholder: 'Türkçe karşılığı yaz (ör. uçangöz)',
        hint: '1. Kitap s. 31 "Dilimiz Türkçe" yarışmasını hatırla ("tıpkı..." ile başlar, bitişik yazılır).',
        explain: '"Fotokopi" sözcüğünün TDK Türkçe karşılığı "tıpkıçekim"dir.'
      }
    ],

    /* ======================================================================
       2. TEMA: BAĞIMSIZLIK YOLU (15 Soru)
       ====================================================================== */
    t2: [
      {
        id: 'q-t2-01',
        topic: 'Kök ve Ekler',
        q: '"Marşımız duygu doludur." cümlesindeki "duygu" kelimesinin kökü ve aldığı ekin türü hangi seçenekte doğru verilmiştir?',
        options: [
          'duy- (fiil kökü) + -gu (yapım eki)',
          'duy- (isim kökü) + -gu (çekim eki)',
          'duygu (kök) + ek almamış',
          'du- (fiil kökü) + -ygu (çekim eki)'
        ],
        answer: 0,
        hint: '"duy-" fiilinden yeni bir isim ("duygu") türediğine dikkat et.',
        explain: '"duy-" fiil köküne gelen "-gu" eki anlamı ve türü değiştirip yeni kelime türettiği için yapım ekidir.'
      },
      {
        id: 'q-t2-02',
        topic: 'Kök ve Ekler',
        q: 'Aşağıdaki kelimelerin hangisi yalnızca ÇEKİM EKİ almıştır (anlamı değişmemiştir)?',
        options: ['kitaplık', 'kitapçı', 'düşünce', 'kitaplar'],
        answer: 3,
        hint: 'Yeni bir varlık ya da kavram adı oluşturmayan sözcüğü seç.',
        explain: '"-lar" çoğul ekidir; "kitap" sözcüğünün anlamını değiştirmediği için çekim ekidir.'
      },
      {
        id: 'q-t2-03',
        topic: 'Kök ve Ekler',
        q: 'Aşağıdaki kelime çiftlerinden hangisi aynı kökten türemiş bir kelime ailesi oluşturur?',
        options: [
          'bal – balık',
          'düş – düşünce – düşünceli',
          'kar – karga',
          'gül – güvercin'
        ],
        answer: 1,
        hint: 'Kök ile türeyen sözcükler arasında mutlaka ANLAM BAĞI olmalıdır.',
        explain: 'düş → düşün- → düşünce → düşünceli sözcüklerinin tümü anlamca bağlantılı olarak aynı kökten türemiştir.'
      },
      {
        id: 'q-t2-04',
        topic: 'Benzetme',
        q: '"Bir gemi açılır engine / Bir yenilmez donanma heybetinde / İçinde bir asker var, bin asker gibi" dizelerinde kullanılan söz sanatı hangisidir?',
        options: ['Konuşturma', 'Benzetme', 'Zıtlık', 'Tanımlama'],
        answer: 1,
        hint: '"bin asker gibi" ifadesindeki edata dikkat et.',
        explain: 'Tek bir gemi yenilmez bir donanmaya, tek bir asker de bin askere benzetilmiştir.'
      },
      {
        id: 'q-t2-05',
        topic: '-da/-de Yazımı',
        q: 'Aşağıdaki cümlelerin hangisinde "da / de"nin yazımı YANLIŞTIR?',
        options: [
          'Antalya’da masmavi bir deniz vardır.',
          'Gülcemâl’de ahırın önünde bekliyordu.',
          'Köylüler evlerindeki erzakları da paylaştı.',
          'Edirne’de Selimiye Camii yükselir.'
        ],
        answer: 1,
        hint: 'Bağlaç olan "da/de" özel isme kesme işaretiyle bağlanabilir mi?',
        explain: '"Gülcemâl de ahırın önünde bekliyordu." cümlesinde "de" bağlaçtır; ayrı yazılmalı ve kesme işareti kullanılmamalıdır.'
      },
      {
        id: 'q-t2-06',
        topic: '-da/-de Yazımı',
        q: 'Aşağıdaki cümlelerin hangisindeki "-da / -de" cümleden çıkarıldığında cümlenin anlamı BOZULUR?',
        options: [
          'Bastonunu da askere uzattı.',
          'Bu marşı ben de çok seviyorum.',
          'Mektubu eyerde saklamıştı.',
          'Öğretmenimiz de törene katıldı.'
        ],
        answer: 2,
        hint: 'Anlamı bozan "-de" bulunma hâl ekidir; bozmayan ise bağlaçtır.',
        explain: '"Mektubu eyer saklamıştı." anlamsızdır; bu nedenle "eyerde"deki "-de" bulunma hâl ekidir.'
      },
      {
        id: 'q-t2-07',
        topic: 'Hikâye Unsurları',
        q: '"Cepheye Koşan At" metninde Ahmet’in, kısrağı Gülcemâl’i Tekâlif-i Millîye çağrısı üzerine orduya bağışlaması metinde hangi temel değeri öne çıkarır?',
        options: ['Kıskançlık', 'Fedakârlık ve vatanseverlik', 'Kararsızlık', 'Kayıtsızlık'],
        answer: 1,
        hint: 'Ahmet’in en sevdiği dostundan vatanı için vazgeçmesini düşün.',
        explain: 'Metin, Millî Mücadele’de Türk halkının gösterdiği büyük fedakârlık ve vatan sevgisini işler.'
      },
      {
        id: 'q-t2-08',
        topic: 'Yazma Stratejileri',
        q: 'Yazma sürecinin 4 aşaması hangi seçenekte doğru sırayla verilmiştir?',
        options: [
          'Taslak → Planlama → Paylaşma → Gözden Geçirme',
          'Planlama → Taslak Oluşturma → Gözden Geçirme → Paylaşma',
          'Paylaşma → Planlama → Taslak → Gözden Geçirme',
          'Gözden Geçirme → Planlama → Taslak → Paylaşma'
        ],
        answer: 1,
        hint: 'Önce hazırlanırız, sonra yazarız, kontrol ederiz ve en son sunarız.',
        explain: '2. Tema "Hatırlayalım" kutusuna göre yazma sırası: Planlama → Taslak Oluşturma → Gözden Geçirme → Paylaşma.'
      },
      {
        id: 'q-t2-09',
        topic: 'Anlam Bilgisi',
        q: 'Aşağıdaki sözcük çiftlerinden hangisi ZIT (karşıt) anlamlı DEĞİLDİR?',
        options: ['siyah – beyaz', 'soğuk – sıcak', 'aşağı – yukarı', 'siyah – kara'],
        answer: 3,
        hint: 'Aynı anlama gelen (eş anlamlı) çifti ayır.',
        explain: '"siyah" ve "kara" zıt değil, eş anlamlı sözcüklerdir.'
      },
      {
        id: 'q-t2-10',
        topic: 'Okuma Anlama',
        q: '"1071’den 1922’ye Tek Millet İki Zafer" metnine göre Malazgirt Savaşı ve Büyük Taarruz’un tarihî takvimdeki ortak günü hangisidir?',
        options: ['26 Ağustos', '19 Mayıs', '30 Ağustos', '23 Nisan'],
        answer: 0,
        hint: 'İki büyük harekât da 851 yıl arayla ağustos ayının aynı gününde başlamıştır.',
        explain: 'Malazgirt (26 Ağustos 1071) ve Büyük Taarruz (26 Ağustos 1922) aynı günde başlamıştır.'
      },
      {
        id: 'q-t2-11',
        topic: 'Söz Varlığı',
        q: '"Vatan" şiirinde geçen "Kale duvarlarından daha yüksek, yuvarlak veya çok köşeli kale çıkıntısı" tanımı hangi kelimeye aittir?',
        options: ['Hare', 'Burç', 'Kaşağı', 'Bakraç'],
        answer: 1,
        hint: '"Eski Harput’ta … yıkılmış bir kaledir" dizesini hatırla.',
        explain: 'Kalenin yüksek çıkıntılarına "burç" denir.'
      },
      {
        id: 'q-t2-12',
        topic: 'Kök ve Ekler',
        q: '"Bayraksız olamam!" dizesindeki "bayraksız" sözcüğünde kullanılan "-sız" ekinin türü nedir?',
        options: ['Çekim eki', 'Yapım eki', 'Soru eki', 'Kişi eki'],
        answer: 1,
        hint: '"bayrak" isminden "bayrağı olmayan" anlamında yeni bir sıfat türettiğine bak.',
        explain: '"-sız/-siz" eki isimden yeni anlamlı sözcük türeten bir yapım ekidir.'
      },
      {
        id: 'q-t2-13',
        topic: 'Anlam Bilgisi',
        q: '"Bülbülü altın kafese koymuşlar, ‘ah vatanım’ demiş." atasözüyle anlatılmak istenen temel düşünce nedir?',
        options: [
          'Kuşlar kafeste yaşamayı sever.',
          'İnsan ne kadar rahat ve varlıklı yerde olsa da kendi vatanını özler.',
          'Altın en değerli madendir.',
          'Farklı ülkelere gitmek gereksizdir.'
        ],
        answer: 1,
        hint: '"Altın kafes" lüks ve imkânı, "vatan" ise özgürlük ve aidiyeti simgeler.',
        explain: 'Atasözü, hiçbir maddi imkânın insanın özgür vatanının yerini tutamayacağını vurgular.'
      },
      {
        id: 'q-t2-14',
        topic: 'Özetleme',
        q: 'Bir metni özetlerken aşağıdakilerden hangisini yapmak YANLIŞTIR?',
        options: [
          'Olayları kronolojik sırayla vermek',
          'Gereksiz ayrıntıları ayıklamak',
          'Metindeki tüm cümleleri kelimesi kelimesine kopyalamak',
          'Ana olayları kendi cümlelerimizle kısa biçimde aktarmak'
        ],
        answer: 2,
        hint: 'Özet, metnin kopyası değil özlü bir aktarımıdır.',
        explain: 'Özetlemede metin aynen kopyalanmaz; önemli bilgiler seçilip kendi cümlelerimizle aktarılır.'
      },
      {
        id: 'q-t2-15',
        topic: '-da/-de Yazımı',
        q: 'Aşağıdaki cümlelerden hangisinde bağlaç olan "da / de" DOĞRU yazılmıştır?',
        options: [
          'Yarın kitap ta okuyacağız.',
          'Sen de bizimle kütüphaneye gel.',
          'Sınıf da öğrenciler sessizce çalıştı.',
          'Atatürk’de eğitime çok önem vermiştir.'
        ],
        answer: 1,
        hint: 'Bağlaç da/de ayrı yazılır, asla ta/te olmaz ve kesme işareti almaz.',
        explain: '"Sen de bizimle kütüphaneye gel." cümlesinde bağlaç "de" ayrı ve doğru yazılmıştır.'
      },
      {
        id: 'q-t2-16',
        type: 'mcq',
        topic: 'Şiirde Ana Duygu',
        passage: '“Bir çocuksam / Kucaksız, oyuncaksız / Bir delikanlıysam / Atsız, pusatsız olabilirim… / Her şeysiz kalabilirim, her şeysiz olabilirim / Bayraksız olamam, Bayraksız olamam!” (Arif Nihat Asya — 1. Kitap s. 113)',
        q: 'Bu dizelerde şairin vurguladığı ana duygu aşağıdakilerden hangisidir?',
        options: [
          'Bağımsızlık ve bayrak sevgisinin her şeyden üstün olması',
          'Çocukluk oyuncaklarına duyulan özlem',
          'Köy yaşamının zorlukları',
          'Seyahat etme isteği'
        ],
        answer: 0,
        hint: 'Şairin "asla olamam" dediği ve tekrar ettiği simgeye dikkat et.',
        explain: 'Arif Nihat Asya, "Olamam" şiirinde bayrağın ve bağımsızlığın vazgeçilmez değerini işler.'
      },
      {
        id: 'q-t2-17',
        type: 'tf',
        topic: 'Doğru / Yanlış — Millî Kültür',
        q: 'Mehmet Âkif Ersoy, "o benim değil, milletimindir" düşüncesiyle İstiklâl Marşı’nı bütün şiirlerini topladığı "Safahat" adlı eserine dâhil etmemiştir.',
        options: ['Doğru', 'Yanlış'],
        answer: 0,
        hint: '1. Kitap s. 115 "Haydi, Bitirelim!" 5. etkinliği hatırla.',
        explain: 'Doğru! Mehmet Âkif Ersoy, İstiklâl Marşı’nı Türk milletine armağan ettiği için Safahat’a koymamıştır.'
      },
      {
        id: 'q-t2-18',
        type: 'fill',
        topic: 'Boşluk Doldurma — Zıt Anlam',
        q: '1. Kitap s. 114’teki "Karın şiddeti iyice azalmıştı." cümlesinde "azalmıştı" sözcüğünün karşıt (zıt) anlamlısı "________" sözcüğüdür.',
        accepted: ['artmıştı', 'çoğalmıştı'],
        placeholder: 'Zıt anlamlı sözcüğü yaz',
        hint: '"Azalmak" fiilinin karşıtını ("art..." veya "çoğal...") aynı zaman ekiyle yaz.',
        explain: '"Azalmıştı" sözcüğünün bağlama uygun karşıt anlamlısı "artmıştı" (veya "çoğalmıştı") şeklindedir.'
      }
    ],

    /* ======================================================================
       3. TEMA: FARKLI DÜNYALAR (15 Soru)
       ====================================================================== */
    t3: [
      {
        id: 'q-t3-01',
        topic: 'Ünlü Düşmesi',
        q: '"Sabah uyandığımda burnuma yeni pişmiş çavdar ekmeğinin kokusu geldi." cümlesindeki hangi sözcükte ÜNLÜ DÜŞMESİ vardır?',
        options: ['uyandığımda', 'burnuma', 'ekmeğinin', 'kokusu'],
        answer: 1,
        hint: 'Kökü "burun" olan sözcüğe bak!',
        explain: 'burun + um + a → burnuma olurken "u" ünlüsü düşmüştür.'
      },
      {
        id: 'q-t3-02',
        topic: 'Ünlü Daralması',
        q: 'Aşağıdaki cümlelerin hangisinde altı çizili olabilecek sözcükte ÜNLÜ DARALMASI gerçekleşmiştir?',
        options: [
          'Bugün Mısır’da humus yiyelim.',
          'Norveç fiyortları çok büyüktür.',
          'Sıcaklık sıfırın altına düştü.',
          'Ağaçtan olgun elmalar topladık.'
        ],
        answer: 0,
        hint: 'Kökü "ye-" olan fiile dikkat et!',
        explain: '"ye-" fiili "-yelim" ekini alırken "e" geniş ünlüsü "i"ye daralarak "yiyelim" olmuştur.'
      },
      {
        id: 'q-t3-03',
        topic: 'Ünsüz Yumuşaması',
        q: '"Bangladeş’te hava sıcaklığı yıl boyunca sıfırın altına düşmez." cümlesindeki "sıcaklığı" sözcüğünde hangi ses olayı vardır?',
        options: ['Ünsüz benzeşmesi', 'Ünsüz yumuşaması', 'Ünlü düşmesi', 'Ünsüz türemesi'],
        answer: 1,
        hint: '"sıcaklık" kelimesinin sonundaki "k" harfine ne olduğuna bak.',
        explain: 'sıcaklık + ı → sıcaklığı olurken "k" sert ünsüzü "ğ"ye dönüşmüştür (ünsüz yumuşaması).'
      },
      {
        id: 'q-t3-04',
        topic: 'Ünsüz Benzeşmesi',
        q: 'Aşağıdaki sözcüklerin hangisinde ÜNSÜZ BENZEŞMESİ (sertleşmesi) vardır?',
        options: ['kitabı', 'mutfakta', 'alnım', 'biricik'],
        answer: 1,
        hint: 'FıSTıKÇı ŞaHaP ünsüzlerinden sonra "c, d, g"nin "ç, t, k"ye döndüğü kelimeyi bul.',
        explain: 'mutfak + da → mutfakta (k sert ünsüzü, d’yi t’ye sertleştirmiştir).'
      },
      {
        id: 'q-t3-05',
        topic: 'Ünsüz Türemesi',
        q: '"His" ve "af" sözcükleri "etmek" fiiliyle birleştiğinde hangi ses olayı gerçekleşir?',
        options: ['Ünlü türemesi', 'Ünsüz türemesi', 'Ünlü daralması', 'Kaynaştırma'],
        answer: 1,
        hint: 'hissetmek ve affetmek kelimelerindeki ikiz harflere dikkat et.',
        explain: 'Kelimenin sonundaki ünsüz tekrarlanır (his+etmek → hissetmek, af+etmek → affetmek): ünsüz türemesi.'
      },
      {
        id: 'q-t3-06',
        topic: 'Ünlü Türemesi',
        q: '"Gemimiz daracık buz kanalından ilerlerken azıcık suyumuz kalmıştı." cümlesinde hangi ses olayına iki örnek verilmiştir?',
        options: ['Ünlü türemesi', 'Ünlü düşmesi', 'Ünsüz türemesi', 'Ünsüz yumuşaması'],
        answer: 0,
        hint: 'dar + cık → daracık, az + cık → azıcık kelimelerinde araya hangi harfler girdi?',
        explain: 'Tek heceli kelimelere "-cık" eki geldiğinde araya ünlü girmesi (dar-a-cık, az-ı-cık) ünlü türemesidir.'
      },
      {
        id: 'q-t3-07',
        topic: 'Kaynaştırma',
        q: '"Her ülke için ikişer kişilik gruplara ayrıldık." cümlesinde iki ünlü arasına giren yardımcı (kaynaştırma) ünsüzü hangisidir?',
        options: ['y', 'ş', 's', 'n'],
        answer: 1,
        hint: '"iki" sayısına "-er" eki getirilirken araya hangi harf girmiştir?',
        explain: 'iki + er → iki-ş-er sözcüğünde "ş" kaynaştırma ünsüzüdür.'
      },
      {
        id: 'q-t3-08',
        topic: 'Yapım Ekleri',
        q: 'Aşağıdaki kelimelerin hangisinde "-cı / -ci" yapım eki "alışkanlık / huy" anlamı katmıştır?',
        options: ['balıkçı', 'kitapçı', 'inatçı', 'demirci'],
        answer: 2,
        hint: 'Üç seçenek meslek adı, biri ise bir kişilik alışkanlığıdır.',
        explain: 'Balıkçı, kitapçı ve demirci meslek adı; "inatçı" ise alışkanlık/nitelik adıdır.'
      },
      {
        id: 'q-t3-09',
        topic: 'Sayısal Veriler',
        q: 'Aşağıdaki cümlelerden hangisinde anlatımı güçlendirmek için SAYISAL VERİLERDEN YARARLANILMIŞTIR?',
        options: [
          'Keops Piramidi dünyanın en etkileyici yapısıdır.',
          'Keops Piramidi, 130 metre yüksekliğe ve 5 milyon ton ağırlığa sahiptir.',
          'İspanya mutfağı çok renklidir.',
          'Norveç fiyortları masalsı bir güzellik sunar.'
        ],
        answer: 1,
        hint: 'Kesin ölçü, miktar veya rakam içeren cümleyi bul.',
        explain: '130 metre ve 5 milyon ton verileri sayısal verilerden yararlanma örneğidir.'
      },
      {
        id: 'q-t3-10',
        topic: 'Tanık Gösterme',
        q: 'Bir metinde yazarın kendi görüşünü desteklemek için alanında tanınmış bir kişinin sözünü doğrudan alıntılamasına ne denir?',
        options: ['Karşılaştırma', 'Örneklendirme', 'Tanık gösterme', 'Abartma'],
        answer: 2,
        hint: 'Atatürk’ün "Dünyada her şey için en gerçek yol gösterici ilimdir, fendir." sözünün metinde alıntılanmasını hatırla.',
        explain: 'Tanınan ve sözüne güvenilen bir kişinin sözünü alıntılamak "tanık gösterme"dir.'
      },
      {
        id: 'q-t3-11',
        topic: 'Öznel – Nesnel',
        q: 'Aşağıdaki cümlelerden hangisi ÖZNEL bir yargı içermektedir?',
        options: [
          'Bir İskandinav ülkesi olan Norveç’in başkenti Oslo’dur.',
          'Paella, içinde safran bulunan bir pilav türüdür.',
          'Kuzey ışıkları dünyanın en büyüleyici ve eşsiz manzarasıdır.',
          'Danimarka’da her yerin denize uzaklığı en fazla 52 kilometredir.'
        ],
        answer: 2,
        hint: 'Kişisel beğeni ve yorum ("en büyüleyici", "eşsiz") içeren cümleyi seç.',
        explain: '"en büyüleyici ve eşsiz" ifadeleri kişiden kişiye değişen öznel yargılardır.'
      },
      {
        id: 'q-t3-12',
        topic: 'Geçiş İfadeleri',
        q: '"Bu kitap kolaymış gibi görünse de aslında oldukça zor; lakin sonunu çok beğendim." cümlesinde düşüncenin yönünü değiştiren sözcük hangisidir?',
        options: ['kitap', 'kolaymış', 'lakin', 'sonunu'],
        answer: 2,
        hint: '"ama, fakat, ancak" ile aynı görevde olan bağlacı bul.',
        explain: '"lakin", olumlu ve olumsuz yönlü iki düşünceyi birbirine bağlayan zıtlık ifadesidir.'
      },
      {
        id: 'q-t3-13',
        topic: 'İki Nokta (:)',
        q: '"Norveç’in en ünlü fiyortları: Nordonfiyort ve Hardangerfiyort." cümlesinde iki noktanın kullanım amacı nedir?',
        options: [
          'Kendisinden sonra örnek verilecek cümlenin sonuna konmuştur.',
          'Karşılıklı konuşma başlatmıştır.',
          'Hece ayrımı yapmıştır.',
          'Soru anlamı katmıştır.'
        ],
        answer: 0,
        hint: 'İki noktadan sonra ünlü fiyortların örnek adları sıralanmıştır.',
        explain: 'Kendisinden sonra örnek verilecek ifadenin sonunda iki nokta kullanılır.'
      },
      {
        id: 'q-t3-14',
        topic: 'Yazım Kuralları',
        q: '"Babamın Türkiye’de ki görevi nedeniyle iki yıl daha burada kalacağız." cümlesindeki yazım yanlışı hangi sözcüktedir?',
        options: ['Babamın', 'Türkiye’de ki', 'nedeniyle', 'kalacağız'],
        answer: 1,
        hint: 'Sıfat yapan "-ki" nasıl yazılır?',
        explain: 'Sıfat yapan "-ki" bitişik yazılır: "Türkiye’deki".'
      },
      {
        id: 'q-t3-15',
        topic: 'Metin Bölümleri',
        q: 'Öyküleyici bir metinde olayların sonucunun açıklandığı ve merakın giderildiği son bölüme ne ad verilir?',
        options: ['Serim', 'Düğüm', 'Çözüm', 'Giriş'],
        answer: 2,
        hint: 'Öyküleyici metnin üç aşaması: Serim, Düğüm, …',
        explain: 'Öyküleyici metnin son bölümü "Çözüm"dür.'
      },
      {
        id: 'q-t3-16',
        type: 'mcq',
        topic: 'Paragraf Anlama',
        passage: '“Sivas’ta kış aylarında hava sıcaklığı sıfırın altına düşünce Tödürge ve Hafik göllerinin yüzeyi kalın buz tabakasıyla kaplanır. Balıkçılar buzda açtıkları deliklerden tıpkı kutuplardaki Eskimolar gibi balık avlar.” (1. Kitap s. 169)',
        q: 'Bu metinde Sivas’taki balık avının "Eskimo usulü" olarak adlandırılmasının sebebi nedir?',
        options: [
          'Buz tutmuş göl yüzeyinde delik açılarak avlanılması',
          'Balıkların yalnızca yaz aylarında tutulması',
          'Sivas’ın Kuzey Kutbu’nda yer alması',
          'Bölgede iglu evlerin bulunması'
        ],
        answer: 0,
        hint: 'Sivaslı balıkçılar ile Eskimolar arasındaki benzer yönteme odaklan.',
        explain: 'Buz tutan su yüzeyini delerek balık tutma yöntemi Eskimoların yöntemine benzetildiği için bu ad verilmiştir.'
      },
      {
        id: 'q-t3-17',
        type: 'tf',
        topic: 'Doğru / Yanlış — Kültür',
        q: '1. Kitap s. 170’teki Eski Mısır Sayı Sistemi’nde sıfır (0) rakamını gösteren özel bir hiyeroglif sembolü bulunmaktadır.',
        options: ['Doğru', 'Yanlış'],
        answer: 1,
        hint: '1=çizgi, 10=yay, 100=sarmal ip, 1000=çiçek vardı; peki 0 var mıydı?',
        explain: 'Yanlış! Eski Mısır hiyeroglif sayı sisteminde sıfır (0) için bir sembol yoktu.'
      },
      {
        id: 'q-t3-18',
        type: 'fill',
        topic: 'Boşluk Doldurma — Ses Olayları',
        q: '"ağaç + dan" birleşiminde ünsüz benzeşmesi (sertleşmesi) gerçekleşerek sözcük "________" biçiminde yazılır.',
        accepted: ['ağaçtan'],
        placeholder: 'Doğru yazılışı yaz',
        hint: 'FıSTıKÇı ŞaHaP ünsüzlerinden "ç" sonrası "d" hangi harfe dönüşür?',
        explain: 'Sert ünsüz "ç"den sonra "d" sertleşip "t" olur: ağaçtan.'
      }
    ],

    /* ======================================================================
       4. TEMA: İLETİŞİM VE SOSYAL İLİŞKİLER (15 Soru)
       ====================================================================== */
    t4: [
      {
        id: 'q-t4-01',
        topic: 'Abartma',
        q: 'Bir durumu veya özelliği gerçekte olduğundan çok daha büyük ya da çok daha küçük göstermeye ne ad verilir?',
        options: ['Benzetme', 'Abartma (Mübalağa)', 'Kişileştirme', 'Tanımlama'],
        answer: 1,
        hint: '"Koltukların yerini bir milyonuncu kez değiştirmek" örneğini hatırla.',
        explain: 'Olduğundan aşırı büyük veya küçük gösterme sanatına abartma (mübalağa) denir.'
      },
      {
        id: 'q-t4-02',
        topic: 'Çıkarım Yapma',
        q: '"Faruk, bayram sabahı mahalledeki sıcak karşılamadan sonra defterindeki tüm maddelerin üstünü çizip ‘Sadece ilk bayramı bekle!’ yazdı." Bu cümleden hangi çıkarıma ulaşılabilir?',
        options: [
          'Faruk eski mahallesine geri taşınmaya karar vermiştir.',
          'Faruk yeni mahallesine ve komşularına artık ısınmıştır.',
          'Faruk defterini kaybetmiştir.',
          'Faruk bayramları sevmemektedir.'
        ],
        answer: 1,
        hint: 'Alışma kurallarının üstünü çizmesi artık zorlanmadığını gösterir.',
        explain: 'Komşuların ilgisiyle yeni mahallesine alışan Faruk, uzun kılavuz maddelerine gerek kalmadığını fark etmiştir.'
      },
      {
        id: 'q-t4-03',
        topic: 'Ben Dili – Sen Dili',
        q: 'Aşağıdaki cümlelerden hangisi etkili iletişimi güçlendiren BEN DİLİNE örnektir?',
        options: [
          'Çok kabasın, kimseyi dinlemiyorsun!',
          'Sürekli gürültü yaparak dersi bozuyorsun!',
          'Gürültü olduğunda derse odaklanmakta zorlanıyorum.',
          'Hiç sorumluluk almıyorsun!'
        ],
        answer: 2,
        hint: 'Karşı tarafı suçlamak yerine kendi hissettiği etkiyi anlatan cümleyi bul.',
        explain: 'Ben dili kişiyi değil davranışı ve kendi üzerindeki etkisini ("odaklanmakta zorlanıyorum") ifade eder.'
      },
      {
        id: 'q-t4-04',
        topic: 'Metin Yapıları',
        q: 'İki farklı iletişim aracının (örneğin mektup ile e-postanın) benzer ve farklı özelliklerini "oysa, benzer olarak, fakat" gibi ifadelerle ele alan metin yapısı hangisidir?',
        options: [
          'Karşılaştırma ve Zıtlık Metin Yapısı',
          'Öyküleyici Metin Yapısı',
          'Şiir Yapısı',
          'Mâni Yapısı'
        ],
        answer: 0,
        hint: '2. Kitap 23. sayfadaki "Birlikte Uygulayalım" stratejisini hatırla.',
        explain: 'İki unsurun ortak ve farklı yönlerini kıyaslayan metin düzenine Karşılaştırma ve Zıtlık Metin Yapısı denir.'
      },
      {
        id: 'q-t4-05',
        topic: 'Kronolojik Yapı',
        q: '"İlk olarak selam verin, ardından göz teması kurup gülümseyin, daha sonra kendinizi tanıtın, en son da karşınızdakini dikkatle dinleyin." paragrafı hangi metin yapısına örnektir?',
        options: ['Sıralı / Kronolojik yapı', 'Zıtlık yapısı', 'Şiir', 'Fabl'],
        answer: 0,
        hint: '"ilk olarak, ardından, daha sonra, en son" ifadeleri neyi gösterir?',
        explain: 'Adımları ve zamanı sırayla verdiği için sıralı (kronolojik) metin yapısıdır.'
      },
      {
        id: 'q-t4-06',
        topic: 'Ses Olaylı Yazım',
        q: 'Aşağıdaki kelimelerden hangisinin yazımı ses olayları açısından YANLIŞTIR?',
        options: ['başlayacaktım', 'sevincimi', 'çaldıkdan', 'hissediyordum'],
        answer: 2,
        hint: '"çaldık" sert ünsüz "k" ile biter; "-dan" eki nasıl değişmelidir?',
        explain: 'Ünsüz benzeşmesi gereği "çaldıkdan" değil "çaldıktan" yazılmalıdır.'
      },
      {
        id: 'q-t4-07',
        topic: 'Ses Olaylı Yazım',
        q: '"Okula nihayet başlıyacaktım." cümlesindeki yazım yanlışının nedeni nedir?',
        options: [
          'Gereksiz ünlü daralması yapılması ("başlayacaktım" olmalı)',
          'Ünsüz benzeşmesi unutulması',
          'Büyük harf hatası',
          'Kesme işareti eksikliği'
        ],
        answer: 0,
        hint: 'Kelimede "-yor" eki var mı?',
        explain: '"-acak" eki daralma yapmaz; doğru yazım "başlayacaktım"dır.'
      },
      {
        id: 'q-t4-08',
        topic: 'İletişim & Beden Dili',
        q: '"Ekrana Bakma Bana Bak!" metnine göre tüm insanların dil fark etmeksizin kullandığı ortak ve güçlü beden dili aracı hangisidir?',
        options: ['Mors alfabesi', 'Gülümsemek', 'Kısaltma kullanmak', 'Hızlı yazmak'],
        answer: 1,
        hint: 'Hem yüz ifademizi güzelleştiren hem ruh sağlığımıza iyi gelen ifadeyi hatırla.',
        explain: 'Metinde gülümsemenin tüm insanlığın ortak ve en güçlü iletişim aracı olduğu vurgulanır.'
      },
      {
        id: 'q-t4-09',
        topic: 'Geçiş İfadeleri',
        q: 'Aşağıdaki geçiş ve bağlantı ifadelerinden hangisi bir görüşü ÖRNEKLENDİREREK açıklamaya yarar?',
        options: ['mesela / örneğin', 'hâlbuki / oysa', 'sonuç olarak', 'ama / fakat'],
        answer: 0,
        hint: 'Örnek verirken cümlenin başına hangi kelimeleri getiririz?',
        explain: '"mesela" ve "örneğin", düşünceleri somut örneklerle destekleyen açıklayıcı geçiş ifadeleridir.'
      },
      {
        id: 'q-t4-10',
        topic: 'Deyimler & Kalıp İfadeler',
        q: 'Aşağıdakilerden hangisi iletişimde nezaket ve samimiyet sağlayan KALIP İFADELERE örnektir?',
        options: ['Hoş bulduk / Kolay gelsin', 'Hiyeroglif', 'Biyomimetik', 'Fiyort'],
        answer: 0,
        hint: 'Günlük selamlaşma ve teşekkürde kalıplaşmış sözleri seç.',
        explain: '"Hoş bulduk", "kolay gelsin", "ellerine sağlık" iletişimdeki nezaket kalıp ifadeleridir.'
      },
      {
        id: 'q-t4-11',
        topic: 'Okuma Anlama',
        q: 'Orhan Veli Kanık’ın "Sokrates’in Sözü" şiirinde Sokrates’in "Evim sahici dostlarımı alacak ancak." sözüyle vermek istediği ileti nedir?',
        options: [
          'Büyük evler gereksizdir.',
          'Gerçek (sahici) dost hayatta çok az bulunur.',
          'İnsanlar evlerini başkalarına göstermemelidir.',
          'Herkesle dost olunabilir.'
        ],
        answer: 1,
        hint: 'Şiirin son dizesini hatırla: "Dost ne kadar az bulunur gerçekte!"',
        explain: 'Şiir, gerçek ve samimi dostların sayıca az ama çok kıymetli olduğunu vurgular.'
      },
      {
        id: 'q-t4-12',
        topic: 'İyi Dinleyici',
        q: '4. Tema "Haydi Bitirelim" etkinliğine göre aşağıdakilerden hangisi İYİ BİR DİNLEYİCİNİN özelliği DEĞİLDİR?',
        options: [
          'Dikkatini konuşmacıya yoğunlaştırır.',
          'Önemli bulduğu noktaları not alır.',
          'Konuşmacının sözünü keserek aklına gelen soruyu hemen sorar.',
          'Görgü kurallarına uygun davranır.'
        ],
        answer: 2,
        hint: 'Saygılı dinlemede soru ne zaman sorulur?',
        explain: 'İyi bir dinleyici konuşmacının sözünü kesmez, uygun zamanı veya konuşma sonunu bekleyip söz alarak sorusunu sorar.'
      },
      {
        id: 'q-t4-13',
        topic: 'Ses Olaylı Yazım',
        q: '"Okuduğum kitapdaki macera beni çok etkiledi." cümlesindeki yazım yanlışı nasıl düzeltilmelidir?',
        options: ['kitabdaki', 'kitaptaki', 'kitap da ki', 'kitapta ki'],
        answer: 1,
        hint: '"p" sert ünsüzünden sonra gelen "-da" eki nasıl sertleşir?',
        explain: 'kitap + da + ki → kitaptaki (ünsüz benzeşmesi).'
      },
      {
        id: 'q-t4-14',
        topic: 'Yazım Kuralları',
        q: '2. Kitap 15. sayfadaki "Doğrusunu Bilelim" kutusuna göre aşağıdakilerden hangisinin günümüz yazımı DOĞRUDUR?',
        options: ['gazete kağıdının', 'gazete kâğıdının', 'adet tendir', 'bir milyon uncu'],
        answer: 1,
        hint: '"kâğıt" sözcüğündeki düzeltme (şapka) işaretine dikkat et.',
        explain: 'TDK’ye göre "kâğıt" sözcüğü düzeltme işaretiyle (kâğıdının) yazılır.'
      },
      {
        id: 'q-t4-15',
        topic: 'Kavram Bilgisi',
        q: 'Kendini karşısındaki kişinin yerine koyarak onun duygularını ve bakış açısını anlamaya çalışmaya ne ad verilir?',
        options: ['Empati', 'Eleştiri', 'Abartma', 'Kısaltma'],
        answer: 0,
        hint: '4. Temadaki "Tüm Yönleriyle …" okuma metnini hatırla.',
        explain: 'Başkasının duygu ve düşüncelerini onun bakış açısıyla kavrayabilme becerisine empati (duygudaşlık) denir.'
      },
      {
        id: 'q-t4-16',
        type: 'mcq',
        topic: 'Paragraf Anlama',
        passage: '“Tüm hayatım akıllı telefon ekranları üzerinden ilerliyordu. Geçen hafta sağ elimde ve bileğimde şiddetli bir sızıyla uyandım. Doktor bunun sebebinin telefonu aşırı kullanmam olduğunu söyledi. Üstelik telefon beni arkadaşlarımdan da uzaklaştırmış; bir hafta oldu, geçmiş olsun diye kapımı çalan olmadı.” (2. Kitap s. 61)',
        q: 'Bu metnin ana fikri aşağıdakilerden hangisidir?',
        options: [
          'Akıllı telefonun gereğinden fazla kullanımı hem sağlığımıza hem sosyal ilişkilerimize zarar verir.',
          'Yeni çıkan teknolojik ürünleri mutlaka yakından takip etmeliyiz.',
          'Sağlık kuruluşlarına düzenli olarak yürüyerek gitmeliyiz.',
          'Not defteri ve kamera taşımak günümüzde zorlaşmıştır.'
        ],
        answer: 0,
        hint: 'Anlatıcının yaşadığı iki büyük olumsuz sonuca (ağrı + yalnızlık) dikkat et.',
        explain: 'Metin, aşırı ekran kullanımının fiziksel ağrılara yol açtığını ve kişiyi gerçek arkadaşlarından kopardığını anlatır.'
      },
      {
        id: 'q-t4-17',
        type: 'tf',
        topic: 'Doğru / Yanlış — İyi Dinleyici',
        q: 'İyi bir dinleyici, konuşmacıya soracağı bir soru aklına geldiğinde beklemeden konuşmacının sözünü kesip sorusunu hemen sorar.',
        options: ['Doğru', 'Yanlış'],
        answer: 1,
        hint: '2. Kitap s. 61 "İyi Bir Dinleyicinin Özellikleri" D/Y etkinliğini hatırla.',
        explain: 'Yanlış! İyi bir dinleyici görgü kurallarına uyar, konuşmacının sözünü kesmez ve uygun zamanda söz alarak sorusunu sorar.'
      },
      {
        id: 'q-t4-18',
        type: 'fill',
        topic: 'Boşluk Doldurma — Geçiş İfadeleri',
        q: 'Konuşmada dinleyiciyi farklı/zıt bir düşünceye yönlendirmek için kullanılan, "oysa + ki" kalıplaşmasıyla BİTİŞİK yazılan bağlaç "________" sözcüğüdür.',
        accepted: ['oysaki'],
        placeholder: 'Bağlacı yaz',
        hint: '2. Kitap s. 63 geçiş ifadeleri tablosunu ve SOMBaHÇeM kuralını hatırla.',
        explain: '"Oysaki" kalıplaşmış bir bağlaçtır, bitişik yazılır ve cümlede yön değiştirme işlevi görür.'
      }
    ],

    /* ======================================================================
       5. TEMA: BİLİM VE TEKNOLOJİ (15 Soru)
       ====================================================================== */
    t5: [
      {
        id: 'q-t5-01',
        topic: 'Kısaltmalar',
        q: 'Aşağıdaki kısaltma ve ek yazımlarından hangisi DOĞRUDUR?',
        options: ['TDK’dan', 'TTK’nun', 'TDK’den', 'TRT’da'],
        answer: 2,
        hint: 'Türkçede "K" harfi "ka" değil "ke" olarak okunur!',
        explain: 'Büyük harfli harf harf okunan kısaltmalarda son harfin okunuşu esas alınır: Te-De-Ke’den → TDK’den.'
      },
      {
        id: 'q-t5-02',
        topic: 'Kısaltmalar',
        q: 'Küçük harflerle yapılan kısaltmalara gelen eklerde kelimenin açılımı esas alınır. Buna göre hangisi DOĞRUDUR?',
        options: ['10 cm’ı ölçtüm.', '3 kg’dan fazla elma aldık.', '5 mm’dan kalın tel.', '2 kg’den ağır çanta.'],
        answer: 1,
        hint: '"kg" = kilogram → "kilogramdan" nasıl ek alır?',
        explain: '"kilogramdan" → kg’dan doğrudur. Diğerleri cm’yi, mm’den, kg’dan olmalıydı.'
      },
      {
        id: 'q-t5-03',
        topic: 'Kısaltmalar',
        q: 'Büyük harfli olduğu hâlde bir kelime gibi okunan kısaltmalara (ASELSAN, NATO, UNESCO) gelen eklerde ne esas alınır?',
        options: [
          'Son harfin tek başına okunuşu',
          'Kısaltmanın kelime gibi okunuşu',
          'İlk harfin okunuşu',
          'Kısaltmaya ek gelmez'
        ],
        answer: 1,
        hint: '"ASELSAN’ın", "NATO’dan", "UNESCO’ya" örneklerini düşün.',
        explain: 'Kelime gibi okunan kısaltmalarda kısaltmanın okunuşu esas alınır (ASELSAN’ın, UNESCO’ya).'
      },
      {
        id: 'q-t5-04',
        topic: 'Eğik Çizgi (/)',
        q: '"Üstümüzde gök çadır / Yeryüzü uykudadır / Gökteki yıldızların / Gölgeleri sudadır" örneğinde eğik çizgi (/) hangi görevde kullanılmıştır?',
        options: [
          'Kök ve ekleri ayırmak için',
          'Yan yana yazılan şiir dizelerini ayırmak için',
          'Tarih yazmak için',
          'Heceleri göstermek için'
        ],
        answer: 1,
        hint: 'Alt alta yazılması gereken mısralar tek satıra sığdırılmış.',
        explain: 'Şiir dizeleri yan yana yazıldığında aralarına eğik çizgi (/) konur.'
      },
      {
        id: 'q-t5-05',
        topic: 'Kısa Çizgi (-)',
        q: '"‘Buluş’ kelimesi ‘bul-’ kökünden türetilmiştir. Heceleri ise bi-yo-mi-mik-ri şeklindedir." cümlelerinde kısa çizginin (-) hangi iki görevi örneklendirilmiştir?',
        options: [
          'Fiil kökünü gösterme ve hecelere ayırma',
          'Alıntı yapma ve soru sorma',
          'Sayı bölme ve tarih yazma',
          'Dizeleri ayırma ve hitap etme'
        ],
        answer: 0,
        hint: '"bul-" ve "bi-yo-mi-mik-ri" yazılışlarına dikkat et.',
        explain: 'Kısa çizgi fiil kök/gövdelerini göstermek ve kelimeleri hecelerine ayırmak için kullanılır.'
      },
      {
        id: 'q-t5-06',
        topic: 'Özne–Yüklem Uyumu',
        q: '"Annem, babam, kardeşim ve ben TEKNOFEST’e gittim." cümlesindeki bozukluğun nedeni nedir?',
        options: [
          'Özne "biz" (1. çoğul) olduğu hâlde yüklem 1. tekil ("gittim") çekimlenmiştir.',
          'Zaman eki eksiktir.',
          'Virgül yanlış yerdedir.',
          'Kısaltma yanlış yazılmıştır.'
        ],
        answer: 0,
        hint: 'Giden kişi sadece "ben" mi, yoksa "biz" mi?',
        explain: 'Özne "biz" anlamına geldiği için yüklem "gittik" olmalıdır.'
      },
      {
        id: 'q-t5-07',
        topic: 'Özne–Yüklem Uyumu',
        q: 'Aşağıdaki cümlelerden hangisinde özne–yüklem kişi uyumu YANLIŞTIR?',
        options: [
          'Biz gözlükle dünyaya uzaydan baktık.',
          'Ada da bana duygularını anlattı.',
          'Keşke biz de uçabilseydiniz!',
          'Ben o gösteriyi çok beğendim.'
        ],
        answer: 2,
        hint: 'Özne "biz" iken yüklemde kimin kişi eki var?',
        explain: '"Keşke biz de uçabilseydik!" olmalıdır; "-niz" 2. çoğul ekidir ve "biz" ile uyumsuzdur.'
      },
      {
        id: 'q-t5-08',
        topic: 'Şart İfadeleri',
        q: '"Şayet uçak icat edilmeseydi kıtalar arası yolculuklar günler sürerdi." cümlesinde koşul anlamını sağlayan söz varlıkları hangileridir?',
        options: ['kıtalar – arası', 'şayet – -seydi', 'günler – sürerdi', 'uçak – icat'],
        answer: 1,
        hint: 'Şart işlevli ek ve bağlacı birlikte bul.',
        explain: '"Şayet" bağlacı ve "-se" dilek-şart kipi cümleye koşul anlamı katmıştır.'
      },
      {
        id: 'q-t5-09',
        topic: 'Söz Sanatları',
        q: '"Yanından geçerken Satürn bana göz kırptı." cümlesinde kullanılan söz sanatı hangisidir?',
        options: ['Kişileştirme', 'Konuşturma', 'Abartma', 'Benzetme'],
        answer: 0,
        hint: 'Satürn bir söz söylemiyor ama insana özgü bir hareket yapıyor.',
        explain: 'İnsana özgü "göz kırpmak" davranışı Satürn gezegenine verildiği için kişileştirme (teşhis) vardır.'
      },
      {
        id: 'q-t5-10',
        topic: 'Söz Sanatları',
        q: '"Plüton, gezegenlikten çıkarıldığı için çok üzgün olduğunu söyledi." cümlesindeki söz sanatı hangisidir?',
        options: ['Benzetme', 'Konuşturma', 'Abartma', 'Sayısal veri'],
        answer: 1,
        hint: 'Plüton’un söz söylemesine dikkat et.',
        explain: 'İnsan dışındaki bir varlığın konuşturulmasına konuşturma (intak) sanatı denir.'
      },
      {
        id: 'q-t5-11',
        topic: 'Biyomimetik',
        q: '"Teknoloji Doğayı Taklit Ediyor" metnine göre mühendisler su geçirmeyen, toz tutmayan kumaşları doğadaki hangi canlıdan esinlenerek geliştirmiştir?',
        options: ['Yarasa', 'Nilüfer çiçeği (Lotus)', 'Yalıçapkını', 'Albatros'],
        answer: 1,
        hint: 'Çamurlu göllerde açsa bile yaprakları hep tertemiz kalan çiçeği hatırla.',
        explain: 'Nilüfer çiçeğinin toz ve su iten özel yüzeyi tekstil sektörüne ilham olmuştur.'
      },
      {
        id: 'q-t5-12',
        topic: 'Düşünceyi Geliştirme',
        q: '"Eastgate binasının 31.000 m² alanı, termit yuvasının 30,5 °C sabit sıcaklığından esinlenerek doğal olarak soğutulur." cümlesinde hangi düşünceyi geliştirme yolu belirgindir?',
        options: ['Tanık gösterme', 'Sayısal verilerden yararlanma', 'Tanımlama', 'Konuşturma'],
        answer: 1,
        hint: '31.000 m² ve 30,5 °C değerlerine bak.',
        explain: 'Kesin alan ve sıcaklık ölçüleri verildiği için sayısal verilerden yararlanma vardır.'
      },
      {
        id: 'q-t5-13',
        topic: 'Terim Anlam',
        q: '"Dünya, Güneş çevresinde elips yörüngesinde ve kendi ekseninde döner." cümlesinde kaç tane astronomi/fen TERİMİ kullanılmıştır?',
        options: ['Hiç yok', '1', '3 (elips, yörünge, eksen)', '7'],
        answer: 2,
        hint: 'Sadece bilim/matematik dalına özel anlam taşıyan sözcükleri say.',
        explain: '"elips", "yörünge" ve "eksen" bilim/astronomi terimleridir.'
      },
      {
        id: 'q-t5-14',
        topic: 'Yazım Kuralları',
        q: '"Bu Festival Bir Başka" metnindeki "Doğrusunu Bilelim" kutusuna göre belirli bir tarih bildirmeyen gün adı "Cumartesi" nasıl yazılmalıdır?',
        options: ['Büyük harfle: Cumartesi', 'Küçük harfle: cumartesi', 'Kesme işaretiyle: Cumartesi’', 'Kısaltılarak: Cmt'],
        answer: 1,
        hint: 'Yanında kesin bir gün/ay sayısı (ör. 12 Mayıs Cumartesi) yoksa gün adları nasıl yazılır?',
        explain: 'Belirli bir tarih bildirmeyen ay ve gün adları küçük harfle yazılır: "geçtiğimiz hafta cumartesi günü".'
      },
      {
        id: 'q-t5-15',
        topic: 'Okuma Stratejisi',
        q: 'Bir metni okumadan önce başlık ve görsellere bakarak o konu hakkında önceden bildiklerini not alıp okuma sonrası yeni öğrendikleriyle karşılaştırmak hangi stratejidir?',
        options: [
          'Ön bilgileri harekete geçirme ve kullanma',
          'Kısaltma stratejisi',
          'Ünsüz benzeşmesi',
          'Empati kurma'
        ],
        answer: 0,
        hint: '"Bu Festival Bir Başka" metninin başında uyguladığımız stratejiyi hatırla.',
        explain: 'Eski bilgilerle yeni bilgileri ilişkilendirme yöntemine "ön bilgileri harekete geçirme ve kullanma" denir.'
      },
      {
        id: 'q-t5-16',
        type: 'mcq',
        topic: 'Paragraf & Karşılaştırma',
        passage: '“Eastgate binasının soğutma sistemi, termit yuvalarından esinlenerek tasarlandığı için kendi boyutundaki binalardan %90 daha az elektrik harcar. Nilüfer bitkisini inceleyen bir firma ise su geçirmez ve kimyasal kullanmadan temizlenen dış cephe boyası geliştirmiştir.” (2. Kitap s. 110)',
        q: 'Bu iki bilimsel gelişmenin ortak özelliği aşağıdakilerden hangisidir?',
        options: [
          'Her ikisi de doğadaki canlılardan ilham alarak (biyomimetik) çevre dostu çözüm üretmiştir.',
          'Her ikisi de yalnızca uzay araçlarında kullanılmaktadır.',
          'Her ikisi de elektrik tüketimini iki katına çıkarmıştır.',
          'Her ikisi de yalnızca soğuk kutup bölgeleri için üretilmiştir.'
        ],
        answer: 0,
        hint: 'Termit yuvası ve nilüfer bitkisi mühendislere nasıl bir ortak ilham verdi?',
        explain: 'İki metin de doğadaki canlıların özelliklerini örnek alarak (biyomimetik) enerji ve kimyasal tasarrufu sağlayan tasarımları anlatır.'
      },
      {
        id: 'q-t5-17',
        type: 'tf',
        topic: 'Doğru / Yanlış — Metin Analizi',
        q: '2. Kitap s. 111’deki mesajlaşma etkinliğinde "Dost kara günde belli olur." atasözünü gerçek anlamıyla "kara dostlar karanlık günlerde ortaya çıkar" diye yanlış anlayan taraf yapay zekâdır.',
        options: ['Doğru', 'Yanlış'],
        answer: 0,
        hint: 'İnsan mecaz ve atasözünün bağlamını hemen kavrarken diğer taraf ne demişti?',
        explain: 'Doğru! Yapay zekâ atasözündeki mecaz anlamı kavramakta zorlanarak "kara dostlar" şeklinde gerçek anlamla yanıt vermiştir.'
      },
      {
        id: 'q-t5-18',
        type: 'fill',
        topic: 'Boşluk Doldurma — Kısaltmalar',
        q: 'Büyük harfli kısaltmada son harf "ke" okunduğu için "TDK" kısaltmasına ayrılma hâl eki (-den/-dan) geldiğinde doğru yazımı "________" olur.',
        accepted: ["tdk'den", 'tdk’den'],
        placeholder: "Örn: TRT'de",
        hint: '2. Kitap s. 83 kuralı: T-D-Ke + kesme işareti + ince ünlülü ek!',
        explain: 'Büyük "K" harfi "ke" okunduğu için doğru yazım TDK’den şeklindedir.'
      }
    ],

    /* ======================================================================
       6. TEMA: LİDER RUHLAR (15 Soru)
       ====================================================================== */
    t6: [
      {
        id: 'q-t6-01',
        topic: 'Çok Anlamlılık',
        q: '"Yunus Emre, sevgi dolu dizeleriyle çağlara ışık tutan bir ozandır." cümlesindeki "ışık" sözcüğü hangi anlamda kullanılmıştır?',
        options: ['Gerçek anlam', 'Mecaz anlam', 'Terim anlam', 'Eş sesli anlam'],
        answer: 1,
        hint: 'Burada bir lambanın verdiği aydınlıktan mı, yoksa yol göstericilikten mi söz ediliyor?',
        explain: '"ışık tutmak" yol göstermek, aydınlatmak anlamında mecazlı kullanılmıştır.'
      },
      {
        id: 'q-t6-02',
        topic: 'Çok Anlamlılık',
        q: '"Yunus Emrem" şiirinde geçen "Sırat kıldan ince imiş / Pir ne imiş, post ne imiş" dizelerinde "post" sözcüğü hangi anlamda kullanılmıştır?',
        options: ['Hayvan derisi', 'Makam / mevki', 'Mektup kutusu', 'Yün halı'],
        answer: 1,
        hint: '6. Tema 125. sayfadaki anlam tahmin etkinliğini hatırla.',
        explain: 'Şiirde "post" sözcüğü dervişlik/yöneticilik anlamındaki "makam" karşılığında kullanılmıştır.'
      },
      {
        id: 'q-t6-03',
        topic: 'Terim Anlam',
        q: '"Yer yuvarlağının yapısını ve zaman içindeki değişimini inceleyen bilim insanı" tanımı hangi sözcüğe aittir?',
        options: ['Arkeolog', 'Jeolog', 'Astronom', 'Biyolog'],
        answer: 1,
        hint: '6. Tema sonundaki "Haydi Bitirelim" bilim terimleri etkinliğini hatırla.',
        explain: 'Yer bilimiyle uğraşan uzmana "jeolog" denir.'
      },
      {
        id: 'q-t6-04',
        topic: 'Benzerlik İfadeleri',
        q: '"İbni Sina, 200’ü aşkın kitabıyla sanki bir yazı makinesidir; bir astronom gibi gökyüzünü incelemiştir." cümlesinde benzerlik işlevli söz varlıkları hangileridir?',
        options: ['aşkın – gökyüzünü', 'sanki – gibi', 'kitabıyla – incelemiştir', '200’ü – bir'],
        answer: 1,
        hint: 'İki şeyi birbirine yakıştıran kelimeleri bul.',
        explain: '"sanki" ve "gibi", benzerlik işlevli söz varlıklarıdır.'
      },
      {
        id: 'q-t6-05',
        topic: 'Yazım Kuralları',
        q: 'Aşağıdaki cümlelerden hangisinde düzeltme işaretli (şapkalı) sözcüğün yazımı DOĞRUDUR?',
        options: [
          'İbni Sina adeta rakipsiz bir otoritedir.',
          'İbni Sina âdeta rakipsiz bir otoritedir.',
          'Bu resimler rengarenk görünüyor.',
          'Hava halen çok soğuk.'
        ],
        answer: 1,
        hint: '"âdeta, rengârenk, hâlâ" sözcüklerinin TDK yazımını hatırla.',
        explain: 'TDK’ye göre "âdeta" düzeltme işaretiyle yazılır (diğerleri: rengârenk, hâlâ).'
      },
      {
        id: 'q-t6-06',
        topic: 'Noktalama Pekiştirme',
        q: '"Başarıyla ilgili şu sözü not aldı( ) ‘Düşünmek kolay fakat yaşamak güçtür.’" cümlesinde yay ayraç içine hangi noktalama işareti gelmelidir?',
        options: ['Virgül (,)', 'İki nokta (:)', 'Kısa çizgi (-)', 'Eğik çizgi (/)'],
        answer: 1,
        hint: 'Kendisinden sonra bir açıklama/alıntı söz verileceğine dikkat et.',
        explain: 'Açıklama ve alıntı cümle öncesinde iki nokta (:) kullanılır.'
      },
      {
        id: 'q-t6-07',
        topic: 'Noktalama Pekiştirme',
        q: 'Aşağıdaki cümlelerin hangisinde KISA ÇİZGİ (-) kelimenin kök ve ekini göstermek amacıyla kullanılmıştır?',
        options: [
          '"Bilim" kelimesinin yapısı "bil-im" şeklindedir.',
          'Ankara – İstanbul yolu açıldı.',
          '09.00 – 12.00 arası çalışıyoruz.',
          'Küçük bir not – bunu unutma – yazdım.'
        ],
        answer: 0,
        hint: '"bil-" köküne "-im" ekinin geldiği seçeneği bul.',
        explain: 'A seçeneğinde kısa çizgi kök ve eki ("bil-im") ayırmak için kullanılmıştır.'
      },
      {
        id: 'q-t6-08',
        topic: 'Metin Türleri',
        q: 'Sümeyye Boyacı’nın kendi hayat hikâyesini "Ben, 2003 yılında Eskişehir’de dünyaya geldim…" diyerek bizzat kendi ağzından anlattığı metin türü hangisidir?',
        options: ['Biyografi', 'Otobiyografi', 'Masal', 'Fabl'],
        answer: 1,
        hint: '"Oto-" kendi demek! Kişinin kendi yaşamını yazması hangi türdür?',
        explain: 'Bir kişinin kendi yaşam öyküsünü 1. kişi ağzıyla yazmasına otobiyografi denir.'
      },
      {
        id: 'q-t6-09',
        topic: 'Metin Türleri',
        q: '"Masal Babası: Eflatun Cem Güney" metninde yazarın hayatı 3. kişi ağzıyla anlatılmaktadır. Bu metin hangi türdedir?',
        options: ['Otobiyografi', 'Biyografi', 'Tiyatro', 'Şiir'],
        answer: 1,
        hint: 'Tanınmış bir kişinin yaşamını başkasının anlatması.',
        explain: 'Başkasının yaşam öyküsünü nesnel bilgilerle anlatan metin türü biyografidir.'
      },
      {
        id: 'q-t6-10',
        topic: '5N1K Analizi',
        q: '"Şanlıurfa’daki Soğmatar Antik Kenti’nde yapılan kazılarda 5 bin yıllık oyuncak at arabası bulundu." haberinde aşağıdaki 5N1K sorularından hangisinin cevabı YOKTUR?',
        options: ['Nerede?', 'Ne bulundu?', 'Kim buldu (arkeoloğun adı)?', 'Ne kadar eski?'],
        answer: 2,
        hint: 'Cümlede bulan kişinin adı geçiyor mu kontrol et.',
        explain: 'Cümlede yer (Şanlıurfa / Soğmatar) ve ne bulunduğu (5 bin yıllık oyuncak) vardır; ancak bulan kişinin adı ("Kim?") belirtilmemiştir.'
      },
      {
        id: 'q-t6-11',
        topic: 'Okuma Anlama',
        q: 'Piri Reis’in gittiği her kıyıya sandalla çıkıp bitkileri, toprağı ve uzaklıkları ölçerek dikkatle not alması onun hangi liderlik özelliğini gösterir?',
        options: ['Sabırsızlık', 'Araştırmacılık, merak ve titizlik', 'Unutkanlık', 'Çekingenlik'],
        answer: 1,
        hint: 'Gözlem yapıp not tutmak hangi bilimsel tutumu yansıtır?',
        explain: 'Piri Reis’in gözlemleyip ölçerek not alması onun araştırmacı, meraklı ve disiplinli yönünü gösterir.'
      },
      {
        id: 'q-t6-12',
        topic: 'Çoklu Ortam',
        q: 'Bir sunumda ya da metinde, anlatılan bilgiyi pekiştirmek için metnin yanına ilgili bir fotoğraf veya harita eklemek çoklu ortam ögelerinin hangi işlevidir?',
        options: ['Anlamı destekleme', 'Kısaltma yapma', 'Ses düşmesi', 'Abartma'],
        answer: 0,
        hint: 'Görsel, yazının yerine tek başına geçmiyor; yazıyı güçlendiriyor.',
        explain: 'Görselin metinde anlatılanları pekiştirmesi "anlamı destekleme" işlevidir.'
      },
      {
        id: 'q-t6-13',
        topic: 'Problem Çözme',
        q: 'Bir problemle karşılaştığımızda çözüm üretme sürecinin ilk ve temel adımı hangisidir?',
        options: [
          'Problemi hiç düşünmeden ilk akla geleni uygulamak',
          'Problemi doğru biçimde tanımlamak ve nedenlerini anlamak',
          'Başkalarını suçlamak',
          'Konuyu değiştirmek'
        ],
        answer: 1,
        hint: 'Çözüme ulaşmak için önce sorunun ne olduğunu netleştirmek gerekir.',
        explain: 'Sağlıklı problem çözme, önce problemi açıkça tanımlayıp nedenlerini incelemekle başlar.'
      },
      {
        id: 'q-t6-14',
        topic: 'Söz Varlığı',
        q: '"Yunus Emre çağları aşıp da giden bir HOŞ SEDA olup kalır." dizesindeki "hoş seda" ifadesinin anlamı nedir?',
        options: [
          'Yüksek gürültü',
          'İnsanın ardından sevgi ve iyilikle anılmasını sağlayan güzel iz',
          'Rüzgâr uğultusu',
          'Müzik aleti'
        ],
        answer: 1,
        hint: 'İnsanların hatırladığında yüzünde tebessüm bırakan güzel bir ün/iz.',
        explain: 'Hoş seda, geride bırakılan güzel ün, hayırla anılan iz demektir.'
      },
      {
        id: 'q-t6-15',
        topic: 'Noktalama Pekiştirme',
        q: 'Aşağıdaki cümlelerin hangisinde EĞİK ÇİZGİ (/) doğru kullanılmıştır?',
        options: [
          'Kırmızı gülün alı var / Kolay kolay gelir miydi bir Mustafa Kemal',
          'Evet / bugün sınava çalıştım.',
          'TDK / den yeni sözlük aldım.',
          'Kelimenin kökü bil / im şeklindedir.'
        ],
        answer: 0,
        hint: 'Yan yana yazılan şiir dizelerini ara.',
        explain: 'Eğik çizgi (/) yan yana yazılan şiir dizelerini ayırmak için doğru biçimde A seçeneğinde kullanılmıştır.'
      },
      {
        id: 'q-t6-16',
        type: 'mcq',
        topic: 'Paragraf & Bilim İnsanları',
        passage: '“İhsan Ketin, 1948’de Kuzey Anadolu Fay Hattı’nı ortaya koyan Türk jeologdur. Canan Dağdeviren pilsiz çalışan giyilebilir kalp çipi geliştiren fizik mühendisidir. Feryal Özel ise milyonlarca ışık yılı uzaktaki bir kara deliği ilk kez görüntüleyen NASA ekibinde yer alan astrofizikçidir.” (2. Kitap s. 153)',
        q: 'Bu üç Türk bilim insanının metinden çıkarılabilecek en belirgin ortak özelliği aşağıdakilerden hangisidir?',
        options: [
          'Bilimsel merak ve azimleriyle dünya çapında öncü çalışmalara imza atmaları',
          'Üçünün de aynı yıl doğmuş olması',
          'Üçünün de yalnızca yer bilimi (jeoloji) alanında çalışması',
          'Üçünün de yalnızca şiir kitapları yazması'
        ],
        answer: 0,
        hint: 'Farklı bilim dallarında dünya çapında hangi ortak başarıyı yakalamışlardır?',
        explain: 'İhsan Ketin, Canan Dağdeviren ve Feryal Özel; araştırmacılık, kararlılık ve öncü bilimsel katkılarıyla ortak bir liderlik ruhu taşır.'
      },
      {
        id: 'q-t6-17',
        type: 'tf',
        topic: 'Doğru / Yanlış — Problem Çözme',
        q: '2. Kitap s. 154’teki rol kartlarına göre finansal bilince sahip abla, Efe’nin düşüncelerine saygı duyarak birikime devam etmesinin hem akıllı saati hem başka hedeflerini gerçekleştirmesini sağlayacağını önermiştir.',
        options: ['Doğru', 'Yanlış'],
        answer: 0,
        hint: 'Ablanın Efe’ye yaklaşım biçimini (saygılı ve planlı öneri) düşün.',
        explain: 'Doğru! Abla, Efe’nin fikrine saygı duyarak uzun vadeli finansal bilinç kazandıran yapıcı bir öneri sunmuştur.'
      },
      {
        id: 'q-t6-18',
        type: 'fill',
        topic: 'Boşluk Doldurma — Terim Anlam',
        q: 'Işığın uzayda bir yılda aldığı çok büyük uzaklık birimine "________" denir. (2. Kitap s. 153)',
        accepted: ['ışık yılı', 'isik yili'],
        placeholder: 'İki kelimelik terimi yaz',
        hint: 'Feryal Özel metnindeki astronomi terimini hatırla ("ışık ...").',
        explain: 'Işığın boşlukta bir yılda katettiği uzaklığa "ışık yılı" denir.'
      }
    ]
  };

  global.ASIES_TR_QUIZ = QUIZ_BANK;
})(window);
