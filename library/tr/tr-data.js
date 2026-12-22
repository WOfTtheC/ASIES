/**
 * ASIES — 6. Sınıf Türkçe Etkileşimli Veri Katmanı (tr-data.js)
 * Kaynak: MEB 2025/2026 TYMM 6. Sınıf Türkçe Ders Kitabı 1. ve 2. Kitap (6 Tema)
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

  const THEMES = [
    /* ======================================================================
       1. TEMA — DİLİMİZİN ZENGİNLİĞİ (1. Kitap, s. 10–65)
       ====================================================================== */
    {
      id: 't1',
      number: 1,
      book: 1,
      bookLabel: '1. Kitap • 1. Dönem',
      pages: 's. 10–65',
      title: 'Dilimizin Zenginliği',
      subtitle: 'Kaşgarlı Mahmut’tan günümüze söz varlığımız, açıklayıcı metinler, şiirde ahenk ve virgül.',
      texts: [
        { name: 'Bir Kelime Seyyahı', kind: 'Okuma' },
        { name: 'Türkçenin Beyliği', kind: 'Okuma' },
        { name: 'Türküz, Türkçe Konuşuruz', kind: 'Şiir' },
        { name: 'Türk Dil Kurumu Sunar (Kaşık)', kind: 'Dinleme/İzleme' },
        { name: 'Azerbaycan–Türkiye', kind: 'Serbest Okuma' }
      ],
      keywords: [
        'Türkçe', 'Söz Varlığı', 'Atasözü ve Deyimler', 'Türkü / Mâni / Tekerleme',
        'Tahmin Stratejisi', 'Açıklayıcı Metin', 'Dize ve Dörtlük', 'Virgül', 'de / ki / mi'
      ],
      lessons: [
        {
          id: 't1-l1',
          category: 'Söz Varlığı & Kültür',
          title: 'Türkçemizin Söz Varlığı ve Türkçe Karşılıklar',
          duration: '6 dk',
          textRef: 'Bir Kelime Seyyahı & Türkçenin Beyliği',
          remember: 'Kaşgarlı Mahmut, Türk boylarını gezerek Türkçenin ilk sözlüğü Dîvânu Lugâti’t-Türk’ü yazmıştır. Eserde 7500 kelime ile atasözü ve deyimler yer alır. Karamanoğlu Mehmet Bey ise 1277’de Türkçeyi resmî dil ilan etmiştir.',
          sections: [
            {
              heading: 'Söz Varlığımızı Oluşturan Hazineler',
              body: 'Bir dilin gücü; atasözleri, deyimleri, türküleri, mânileri, ninnileri, tekerlemeleri, bilmeceleri ve günlük kalıp ifadeleriyle ölçülür. "Bir Kelime Seyyahı" metninde Mahmut’un "tepük" oyununun adını "tepmek" fiilinden geldiğini keşfetmesi, kelimelerin köklü geçmişini gösterir.',
              points: [
                'Atasözü: Uzun gözlem ve deneyimlere dayanan, öğüt veren kalıplaşmış sözlerdir (Örn: "Komşu komşunun külüne muhtaçtır.", "Mart kapıdan baktırır; kazma, kürek yaktırır.").',
                'Deyim: Bir durumu etkileyici ve kısa yoldan anlatan kalıplaşmış söz gruplarıdır (Örn: "göz göze gelmek", "kaşıkla verip kepçeyle geri almak", "kırk yıl düşünsem aklıma gelmez").',
                'Kalıp İfadeler: Günlük iletişimde saygı ve sıcaklık katan sözlerdir (Örn: "Hayırlı tezkereler", "Ellerine sağlık", "Aklınla bin yaşa").'
              ]
            },
            {
              heading: 'Yabancı Sözcüklere Türkçe Karşılıklar',
              body: 'Dilimizi korumak için yabancı dillerden giren ve henüz yerleşmemiş sözcükler yerine TDK’nin önerdiği Türkçe karşılıkları kullanmalıyız.',
              table: {
                headers: ['Yabancı Sözcük', 'Türkçe Karşılığı', 'Örnek Kullanım'],
                rows: [
                  ['Drone (Dıron)', 'Uçangöz', 'Belgesel çekiminde uçangöz kullandılar.'],
                  ['Fotokopi', 'Tıpkıçekim', 'Notların tıpkıçekimini arkadaşlarına dağıttı.'],
                  ['Mouse (Maus)', 'Fare', 'Bilgisayar faresi masanın üstündeydi.'],
                  ['Star', 'Yıldız', 'Cüneyt Arkın sinemamızın unutulmaz bir yıldızıdır.'],
                  ['Selfie', 'Özçekim', 'Gezide sınıfça hatıra özçekimi yaptık.'],
                  ['Online', 'Çevrim içi', 'TDK sözlüğüne çevrim içi ulaşabilirsin.']
                ]
              }
            }
          ],
          tip: 'Doğrusunu Bilelim: "İslâmiyet" yerine günümüz yazımında "İslamiyet", "adet" (sayı) ile karışmaması için gelenek anlamında "âdet" yazılır.',
          noteTemplate: {
            title: '1. Tema — Söz Varlığı ve Türkçe Karşılıklar',
            content: '• Dîvânu Lugâti’t-Türk: Kaşgarlı Mahmut (7500 kelime).\n• Karamanoğlu Mehmet Bey (1277): Türkçeyi resmî dil ilan etti.\n• Türkçe karşılıklar: drone → uçangöz, fotokopi → tıpkıçekim, mouse → fare, star → yıldız, selfie → özçekim, online → çevrim içi.'
          },
          check: [
            {
              q: 'Kaşgarlı Mahmut’un Türk boylarını gezerek hazırladığı ve 7500 kelimeyi içeren ilk Türkçe sözlük hangisidir?',
              options: ['Dîvânu Lugâti’t-Türk', 'Kutadgu Bilig', 'Orhun Yazıtları', 'Kitâb-ı Bahriye'],
              answer: 0,
              explain: 'Bir Kelime Seyyahı metninde de belirtildiği gibi Kaşgarlı Mahmut’un eseri Dîvânu Lugâti’t-Türk’tür.'
            },
            {
              q: 'Aşağıdaki yabancı sözcük – Türkçe karşılık eşleştirmelerinden hangisi doğrudur?',
              options: ['Fotokopi – Uçangöz', 'Drone – Tıpkıçekim', 'Fotokopi – Tıpkıçekim', 'Mouse – Yıldız'],
              answer: 2,
              explain: 'Fotokopinin Türkçe karşılığı "tıpkıçekim", drone’un karşılığı ise "uçangöz"dür.'
            },
            {
              q: '"Tepük" oyununun adı Mahmut’un keşfine göre hangi fiilden türemiştir?',
              options: ['Atmak', 'Tepmek', 'Tutmak', 'Koşmak'],
              answer: 1,
              explain: 'Topa ayakla vurup tepildiği için "tepmek" fiilinden "tepük" adı türetilmiştir.'
            }
          ]
        },
        {
          id: 't1-l2',
          category: 'Metin & Strateji',
          title: 'Tahmin Stratejisi ve Açıklayıcı Metin Yapısı',
          duration: '6 dk',
          textRef: 'Birlikte Uygulayalım: Karagöz, Salyangoz, Tonyukuk Yazıtı',
          remember: 'Strateji, önceden belirlenen bir amaca ulaşmak için izlenen yoldur. Açıklayıcı metinler bir konuda bilgi vermek, bir işin nasıl yapılacağını anlatmak veya önemini açıklamak için yazılır.',
          sections: [
            {
              heading: 'Tahmin Etme Stratejisi & Anahtar Kelime',
              body: 'Bir metni okumadan önce başlık, alt başlık ve görsellerden hareketle konuyu tahmin etmek anlamayı güçlendirir. Okuma sırasında belirli duraklarda "Bundan sonra ne olacak?" sorusunu sorup gerekçe üretmek dikkatimizi canlı tutar.',
              points: [
                'Yüzey Anlam: Metinde açıkça yazılan, doğrudan ulaşılabilen bilgilerdir.',
                'Anahtar Kelime: Metnin konusunu ve ana fikrini taşıyan, metni özetleyen temel sözcüklerdir.',
                'Akıcı Okuma: Doğru telaffuz, uygun hız ve noktalama işaretlerine göre duraklayarak okumaktır.'
              ]
            },
            {
              heading: 'Açıklayıcı Metnin 3 Temel Bölümü',
              body: 'Ders kitapları, ansiklopediler, kullanma kılavuzları ve haber metinleri açıklayıcı metin yapısını kullanır. Bilgileri düzenli kavramak için metni üç bölümde inceleriz:',
              table: {
                headers: ['Bölüm', 'Görevi', 'Odak Sorusu'],
                rows: [
                  ['1. Tanıtım', 'Konu genel hatlarıyla tanıtılır, temel bilgiler verilir.', 'Metinde hangi varlık, durum veya kavram tanıtılıyor?'],
                  ['2. Açıklama / Detaylandırma', 'Konu ayrıntılandırılır; örnek, tanım ve alt başlıklarla desteklenir.', 'Konu hangi örnekler ve ayrıntılarla açıklanıyor?'],
                  ['3. Sonuç', 'Ana fikir özetlenir, vurgulanan önemli noktalar hatırlatılır.', 'Yazar en önemli hangi bilgiyi vurgulayarak bitiriyor?']
                ]
              }
            }
          ],
          tip: 'Önemli bilgileri kavram haritası veya tablo hâline getirerek not almak, açıklayıcı metinleri akılda tutmayı büyük ölçüde kolaylaştırır.',
          noteTemplate: {
            title: '1. Tema — Açıklayıcı Metin Yapısı',
            content: 'Açıklayıcı metin 3 bölümden oluşur:\n1) Tanıtım: Konu genel hatlarıyla verilir.\n2) Açıklama / Detaylandırma: Örnekler, açıklamalar ve alt başlıklarla konu derinleştirilir.\n3) Sonuç: Ana fikir özetlenir ve temel mesaj hatırlatılır.'
          },
          check: [
            {
              q: 'Açıklayıcı bir metinde konunun örneklerle desteklenip ayrıntılandırıldığı bölüm hangisidir?',
              options: ['Tanıtım', 'Açıklama / Detaylandırma', 'Sonuç', 'Başlık'],
              answer: 1,
              explain: 'Tanıtım bölümünde genel bilgi verilir; Açıklama/Detaylandırma bölümünde ise konu örneklerle ve alt başlıklarla açılır.'
            },
            {
              q: 'Aşağıdakilerden hangisi açıklayıcı metin yapısının tipik bir örneği değildir?',
              options: ['Kullanma kılavuzu', 'Ansiklopedi maddesi', 'Ders kitabı bölümü', 'Ninni'],
              answer: 3,
              explain: 'Ninni, duygusal ve ezgili bir halk edebiyatı ürünüdür; açıklayıcı bilgilendirme metni değildir.'
            },
            {
              q: 'Okuma sırasında başlık ve ipuçlarından yola çıkarak sonraki olayları öngörmeye ne ad verilir?',
              options: ['Tahmin etme stratejisi', 'Özetleme', 'Benzetme', 'Ses benzeşmesi'],
              answer: 0,
              explain: 'Metindeki ipuçlarından yararlanarak ilerleyen bölümleri öngörmeye tahmin etme stratejisi denir.'
            }
          ]
        },
        {
          id: 't1-l3',
          category: 'Şiir Bilgisi',
          title: 'Şiirde Dize, Dörtlük ve Ahenk Unsurları',
          duration: '5 dk',
          textRef: 'Türküz, Türkçe Konuşuruz & Azerbaycan–Türkiye',
          remember: 'Şiirin her bir satırına "dize" (mısra), dört dizelik bölümlerden oluşan şiir birimlerine ise "dörtlük" denir.',
          sections: [
            {
              heading: 'Şiiri Düz Yazıdan Ayıran Güç: Ahenk',
              body: '"Türküz, Türkçe Konuşuruz" şiirinde 8 dörtlük ve 32 dize vardır. Şair, her dörtlüğün sonunda "Türküz, Türkçe konuşuruz." dizesini tekrarlayarak hem ritim hem de güçlü bir duygu birliği kurmuştur.',
              examples: [
                {
                  text: 'Türkçem, Dertli’nin sazında, / Parlar her atasözünde. / Yunus Emre’nin izinde, / Türküz, Türkçe konuşuruz.',
                  note: 'Dize sonlarındaki ses benzerlikleri ve tekrarlanan son dize (nakarat) şiire müziksel bir ahenk kazandırır.'
                },
                {
                  text: 'Bir ananın iki oğlu, / Bir çınarın iki kolu / O da ulu, bu da ulu / Azerbaycan — Türkiye',
                  note: 'Bahtiyar Vahabzade’nin şiirinde "oğlu – kolu – ulu" ses uyumu ve kardeşlik duygusu ön plandadır.'
                }
              ]
            },
            {
              heading: 'Şiir Okuma ve Anlama İpuçları',
              body: 'Şiirlerde kelimeler yalnızca sözlük anlamıyla değil, duygusal ve mecazlı çağrışımlarla da kullanılır.',
              points: [
                '"Türkçem, benim ses bayrağım" dizesinde Türkçe, milletin bağımsızlığını simgeleyen bayrağa benzetilmiştir.',
                '"Yurdun tapusu dilimiz" dizesi, dilin bir milletin kimliği ve varlık belgesi olduğunu vurgular.',
                'Şiir okurken duyguya uygun vurgu ve tonlama yapmak dinleyicinin anlamı hissetmesini sağlar.'
              ]
            }
          ],
          tip: 'Doğrusunu Bilelim: Şiirde eski basım gereği ayrı geçen "ata sözü" ifadesi günümüz TDK Yazım Kılavuzu’na göre "atasözü" şeklinde bitişik yazılır.',
          noteTemplate: {
            title: '1. Tema — Şiirde Dize, Dörtlük ve Ahenk',
            content: '• Dize (mısra): Şiirin her bir satırı.\n• Dörtlük: Dört dizeden oluşan bölüm.\n• Ahenk: Dize sonlarındaki ses benzerlikleri, ritim ve tekrarlanan dizelerle sağlanır.\n• Yazım notu: "atasözü" bitişik yazılır.'
          },
          check: [
            {
              q: '8 dörtlükten oluşan bir şiirde toplam kaç dize bulunur?',
              options: ['16', '24', '32', '40'],
              answer: 2,
              explain: 'Her dörtlükte 4 dize vardır: 8 × 4 = 32 dize.'
            },
            {
              q: '"Türkçem, benim ses bayrağım" dizesinde şair Türkçeyi neye benzetmektedir?',
              options: ['Bayrağa', 'Denize', 'Dağa', 'Kuşa'],
              answer: 0,
              explain: 'Dilimizi milletin sesi olan bir "ses bayrağı"na benzetmiştir.'
            },
            {
              q: 'Aşağıdaki sözcüklerden hangisinin günümüz yazım kurallarına göre yazılışı doğrudur?',
              options: ['ata sözü', 'atasözü', 'ata-sözü', 'atasıözü'],
              answer: 1,
              explain: 'TDK kurallarına göre "atasözü" bitişik yazılır.'
            }
          ]
        },
        {
          id: 't1-l4',
          category: 'Yazım & Noktalama',
          title: 'Virgülün İşlevleri ve de / ki / mi’nin Yazımı',
          duration: '7 dk',
          textRef: 'Bir Kelime Seyyahı, Türkçenin Beyliği & Haydi Bitirelim',
          remember: 'Virgül (,), cümlede anlam karışıklığını önleyen, duraklama ve sıralama sağlayan en sık kullandığımız noktalama işaretlerinden biridir.',
          sections: [
            {
              heading: 'Virgülün (,) 6 Temel İşlevi',
              body: '1. Tema boyunca hem "Bir Kelime Seyyahı" hem "Türkçenin Beyliği" etkinliklerinde virgülün altı önemli görevini öğrendik:',
              table: {
                headers: ['Virgülün İşlevi', 'Örnek Cümle'],
                rows: [
                  ['Eş görevli sözcükleri ayırır', 'Umduk, bekledik, düşündük.'],
                  ['Sıralı cümleleri birbirinden ayırır', 'Her gün sabah erken kalkar, kahvaltısını yapardı.'],
                  ['Ret, kabul ve teşvik sözcüklerinden sonra konur', 'Evet, dersler başlıyor. / Peki, siz ne düşünürsünüz?'],
                  ['Anlam karışıklığını önlemek için özneden sonra konur', 'O, Türkçenin zenginliklerini bilen biriydi.'],
                  ['Tırnak içinde olmayan alıntı cümlesinden sonra konur', 'Atatürk, Türk dili dillerin en zenginlerindendir, dedi.'],
                  ['Edebî eserlerde konuşmadan önceki ifadenin ve konuşma çizgisi sonrası alıntının sonuna konur', 'Öğrencisine, — Dil her kapıyı açar, dedi.']
                ]
              }
            },
            {
              heading: 'de, ki ve mi’nin Altın Yazım Kuralları',
              body: 'Tema sonundaki "Haydi Bitirelim" yazım labirenti, en sık karıştırılan üç kuralı ölçer:',
              points: [
                'Bağlaç olan "da / de" DAİMA ayrı yazılır, cümleden çıkarılınca anlam bozulmaz ("Uyusun da büyüsün ninni.", "Bin bilsen de bir bilene danış.").',
                'Soru eki "mı / mi / mu / mü" DAİMA ayrı yazılır ("Tavsiye ettiğim kitabı okudun mu?", "Elime kalemi aldım mı beni kimse tutamaz!").',
                'İlgi zamiri ve sıfat yapan "-ki" bitişik ("Zeytin’inki simsiyah"), bağlaç olan "ki" ayrı yazılır. Kalıplaşmış "oysaki, sanki, hâlbuki, çünkü, mademki, belki, meğerki" (SOMBaHÇeM) bitişik yazılır!'
              ]
            }
          ],
          tip: 'Hızlı Test: "Oysa ki" yanlış, "oysaki" doğrudur! "okudunmu" yanlış, "okudun mu" doğrudur! "Zeytin’in ki" yanlış, "Zeytin’inki" doğrudur!',
          noteTemplate: {
            title: '1. Tema — Virgül ve de / ki / mi Kuralları',
            content: 'Virgül: Eş görevli sözcükler, sıralı cümleler, ret/kabul (Evet, Peki,), tırnaksız alıntı sonu, konuşma çizgisi öncesi ve sonrası.\nYazım: Bağlaç da/de ayrı; soru eki mı/mi ayrı; kalıplaşmış SOMBaHÇeM (sanki, oysaki, mademki, belki, hâlbuki, çünkü, meğerki) bitişik!'
          },
          check: [
            {
              q: 'Aşağıdaki cümlelerin hangisinde yazım yanlışı YOKTUR?',
              options: [
                'Tavsiye ettiğim kitabı okudunmu?',
                'Bin bilsende bir bilene danış.',
                'Oysa ki bütün yaz hazırlanmıştım.',
                'Uyusun da büyüsün ninni.'
              ],
              answer: 3,
              explain: '"Uyusun da büyüsün" cümlesinde bağlaç olan "da" ayrı yazıldığı için doğrudur. Diğerlerinde "okudun mu", "bilsen de", "oysaki" olmalıydı.'
            },
            {
              q: '"— Türkçenin en uzun kelimesi nedir, diye sordu." cümlesinde virgül hangi görevde kullanılmıştır?',
              options: [
                'Eş görevli sözcükleri ayırmak',
                'Konuşma çizgisinden sonraki alıntı cümlenin bitimini göstermek',
                'Ret veya kabul bildirmek',
                'Sayıları ayırmak'
              ],
              answer: 1,
              explain: 'Konuşma çizgisinden sonra gelen alıntı cümlelerin bitiminde virgül kullanılır.'
            },
            {
              q: '"Pamuk’un tüyleri bembeyaz, Zeytin’in ki simsiyah." cümlesindeki yazım yanlışı nasıl düzeltilir?',
              options: ['Zeytin’inki', 'Zeytininki’', 'Zeytin inki', 'Zeytin’in de'],
              answer: 0,
              explain: 'İlgi zamiri olan "-ki" önceki sözcüğe bitişik yazılır: Zeytin’inki.'
            }
          ]
        }
      ]
    },

    /* ======================================================================
       2. TEMA — BAĞIMSIZLIK YOLU (1. Kitap, s. 66–115)
       ====================================================================== */
    {
      id: 't2',
      number: 2,
      book: 1,
      bookLabel: '1. Kitap • 1. Dönem',
      pages: 's. 66–115',
      title: 'Bağımsızlık Yolu',
      subtitle: 'Millî Mücadele ruhu, kök ve ekler (yapım–çekim), benzetme sanatı, -da/-de yazımı ve hikâye unsurları.',
      texts: [
        { name: 'Cepheye Koşan At', kind: 'Okuma' },
        { name: 'Vatan', kind: 'Şiir' },
        { name: 'Rafadan Tayfa – İstiklâl Marşı', kind: 'Dinleme/İzleme' },
        { name: '1071’den 1922’ye Tek Millet İki Zafer', kind: 'Okuma' },
        { name: 'Mustafa Kemal Paşa’nın Samsun’a Çıkışı', kind: 'Serbest Okuma' }
      ],
      keywords: [
        'Millî Mücadele', 'Kök ve Ekler', 'Yapım Eki', 'Çekim Eki',
        'Benzetme', '-da/-de Yazımı', 'Hikâye Unsurları', 'Özetleme', 'Yazma Stratejileri'
      ],
      lessons: [
        {
          id: 't2-l1',
          category: 'Dil Bilgisi',
          title: 'Kök, Yapım Eki ve Çekim Eki',
          duration: '7 dk',
          textRef: 'Cepheye Koşan At, Vatan & Rafadan Tayfa – İstiklâl Marşı',
          remember: 'Bir kelimenin anlamlı en küçük, ek almamış parçasına KÖK denir. Kök ile kelimenin bütünü arasında mutlaka anlam bağı bulunmalıdır.',
          sections: [
            {
              heading: 'Yapım Eki ve Çekim Eki Arasındaki Fark',
              body: 'Kitabımızdaki "duygu" ve "oldu" örnekleri bu ayrımı çok net gösterir:',
              table: {
                headers: ['Ek Türü', 'Görevi', 'Ders Kitabından Örnekler'],
                rows: [
                  ['Yapım Eki', 'İsim ya da fiil kök/gövdelerine gelerek ANLAMI (ve bazen türü) DEĞİŞEN YENİ KELİME türetir.', 'duy- → duygu • kitap → kitaplık, kitapçı • düşün- → düşünce → düşünceli • bayrak → bayraksız'],
                  ['Çekim Eki', 'Yeni kelime türetmez; kelimenin cümlede görevini, hâlini, sayısını, zamanını veya kişisini belirler.', 'ol- → oldu • kitap → kitaplarım, kitaba • koş- → koşuyor • vatan → vatanımız']
                ]
              }
            },
            {
              heading: 'Aynı Kökten Türeyen Kelime Ailesi',
              body: '2. Temadaki "Vatan" şiiri etkinliğinde "düş" kökünden nasıl yeni sözcükler doğduğunu gördük:',
              points: [
                'düş (isim kökü: rüya) → düşün- (fiil oldu: akıldan geçirmek) → düşünce (isim oldu: fikir) → düşünceli (sıfat/nitelik).',
                'kitap (isim kökü) → kitaplık (kitap konulan yer), kitapçı (kitap satan kişi) = YAPIM EKİ.',
                'kitap + lar + ım + da (çoğul + iyelik + bulunma) → hâlâ aynı varlıktan söz eder = ÇEKİM EKİ.'
              ]
            }
          ],
          tip: 'Kolay Yöntem: Kökü bulurken "balık" kelimesinin kökü "bal" DEĞİLDİR! Çünkü bal ile balık arasında anlam ilgisi yoktur. Anlam bağı şarttır!',
          noteTemplate: {
            title: '2. Tema — Kök, Yapım Eki ve Çekim Eki',
            content: '• Kök: Kelimenin anlamlı en küçük parçası (kelimeyle anlam bağı şart).\n• Yapım Eki: Yeni anlamda kelime türetir (duy-gu, kitap-lık, kitap-çı, düşün-ce).\n• Çekim Eki: Anlamı değiştirmez; zaman, kişi, hâl, çoğul bildirir (ol-du, kitap-lar, kitab-a).'
          },
          check: [
            {
              q: 'Aşağıdaki kelimelerden hangisi YAPIM EKİ alarak yeni bir varlığın adı olmuştur?',
              options: ['kitaplar', 'kitaba', 'kitaplık', 'kitabım'],
              answer: 2,
              explain: '"kitaplık" kelimesi "-lık" yapım eki alarak kitapların konulduğu mobilyanın adı olmuştur.'
            },
            {
              q: '"Akşam oldu, güvercinler acıkmıştır." cümlesindeki "oldu" kelimesindeki "-du" ekinin türü nedir?',
              options: ['Yapım eki', 'Çekim eki', 'Soru eki', 'Ön ek'],
              answer: 1,
              explain: '"-du" eki yeni bir kelime türetmez, yalnızca eylemin geçmiş zamanda gerçekleştiğini bildirir (çekim eki).'
            },
            {
              q: 'Aşağıdaki kelimelerden hangisinin kökü diğerlerinden farklı bir türdedir (isim/fiil)?',
              options: ['duygu', 'sevgi', 'kitapçı', 'bilgi'],
              answer: 2,
              explain: 'duy-, sev-, bil- fiil köküdür; "kitap" ise isim köküdür.'
            }
          ]
        },
        {
          id: 't2-l2',
          category: 'Söz Sanatları',
          title: 'Benzetme (Teşbih) ve Şiirde Derin Anlam',
          duration: '5 dk',
          textRef: 'Vatan & Mustafa Kemal Paşa’nın Samsun’a Çıkışı',
          remember: 'Aralarında ilgi bulunan iki varlık ya da kavramdan zayıf olanın güçlü olana benzetilmesine BENZETME (Teşbih) denir.',
          sections: [
            {
              heading: 'Vatan Şiirinde Benzetme Örnekleri',
              body: '"Vatan" şiirinde şair, yurdumuzun dört bir yanını canlı ve unutulmaz görüntülere benzeterek vatan sevgisini derinleştirir:',
              examples: [
                {
                  text: '"Vatan, Isparta halısında bir gül / Ve Kütahya çinisinde ateşten bir lâledir."',
                  note: 'Vatan; Isparta halısındaki güle ve Kütahya çinisindeki ateşten lâleye benzetilmiştir.'
                },
                {
                  text: '"Vatan, Ayder Yaylası’nın yeşilliğinde / Dağların, bulutların gözyaşı / Bir şelâledir."',
                  note: 'Şelale, dağların ve bulutların gözyaşına benzetilmiştir.'
                },
                {
                  text: '"Bir ordu gibi çıkar o tek asker Samsun’a…"',
                  note: 'Mustafa Kemal Paşa tek başına bir orduya benzetilmiştir ("gibi" benzetme edatı kullanılmıştır).'
                }
              ]
            },
            {
              heading: 'Yüzey Anlam ve Derin Anlam',
              body: 'Okuduğumuz her metinde iki anlam katmanı vardır:',
              points: [
                'Yüzey Anlam: Metinde doğrudan söylenen bilgi ("10 Ağustos 1921 tarihinde Kırıkkale’de kuraklık vardı.").',
                'Derin Anlam: Satır aralarından çıkardığımız duygu, değer ve ana mesaj ("Türk milleti en zor anda bile elindekini vatanı için paylaşır.").'
              ]
            }
          ],
          tip: 'Benzetmede her zaman "gibi" veya "kadar" sözcüğü bulunmak zorunda değildir! "Vatan, Edirne’de bir ince minaredir." dizesi de doğrudan benzetmedir.',
          noteTemplate: {
            title: '2. Tema — Benzetme (Teşbih) ve Derin Anlam',
            content: '• Benzetme: Bir varlığı başka bir varlığın özellikleriyle anlatmaktır.\n• Örnek: "Bir ordu gibi çıkar o tek asker Samsun’a" (Atatürk → orduya benzetilmiş).\n• Yüzey anlam: Açıkça yazılan bilgi. Derin anlam: Satır arası ileti ve değer.'
          },
          check: [
            {
              q: '"İçinde bir asker var, bin asker gibi" dizesinde hangi söz sanatı kullanılmıştır?',
              options: ['Benzetme', 'Konuşturma', 'Tezat', 'Soru sorma'],
              answer: 0,
              explain: 'Bir asker, "gibi" benzetme edatıyla bin askere benzetilmiştir.'
            },
            {
              q: '"Vatan, sade bir toprak parçası değil, toprakla büyüyen kutsal bir düşüncedir." dizelerinde hangi anlam katmanı ağır basar?',
              options: ['Yalnızca coğrafi ölçü', 'Derin ve duygusal anlam', 'Sayısal veri', 'Terim anlam'],
              answer: 1,
              explain: 'Vatanın yalnızca toprak değil kutsal bir bağ olduğu vurgulanarak derin anlam öne çıkarılmıştır.'
            },
            {
              q: 'Aşağıdaki cümlelerden hangisinde benzetme vardır?',
              options: [
                'Bugün kütüphaneden iki kitap aldım.',
                'Eski kitapçı, kitabı bir hazine gibi tutuyordu.',
                'Yağmur öğleden sonra dinecekmiş.',
                'Malazgirt Zaferi 1071 yılında kazanıldı.'
              ],
              answer: 1,
              explain: '"Kitabı bir hazine gibi tutuyordu" cümlesinde kitap, hazineye benzetilmiştir.'
            }
          ]
        },
        {
          id: 't2-l3',
          category: 'Yazım Kuralları',
          title: 'Bulunma Eki (-da/-de) ve Bağlaç (da/de) Ayrımı',
          duration: '6 dk',
          textRef: 'Vatan Şiiri & BOM Oyunu',
          remember: 'Türkçede iki farklı "da/de" vardır: Bitişik yazılan bulunma hâl eki (-da/-de/-ta/-te) ve her zaman ayrı yazılan bağlaç (da/de).',
          sections: [
            {
              heading: 'İki "de/da"yı 3 Saniyede Ayırma Rehberi',
              body: '"Vatan" şiirindeki BOM oyununda olduğu gibi, bir "de/da"nın ek mi bağlaç mı olduğunu anlamak çok kolaydır:',
              table: {
                headers: ['Özellik', 'Bulunma Hâl Eki (-da / -de / -ta / -te)', 'Bağlaç (da / de)'],
                rows: [
                  ['Yazılış', 'Önceki kelimeye BİTİŞİK yazılır.', 'Önceki kelimeden AYRI yazılır.'],
                  ['Cümleden çıkarılırsa', 'Cümlenin anlamı BOZULUR.', 'Cümlenin anlamı BOZULMAZ (sadece daralır).'],
                  ['Sertleşme (-ta/-te)', 'Olur! (Posof’ta, Harput’ta, sınıfta)', 'ASLA "ta/te" olmaz! Her zaman "da/de"dir.'],
                  ['Örnek (Vatan şiiri)', 'Antalya’da, Edirne’de, Isparta halısında', 'Bu bilgiyi de hazine sandığına attın mı?']
                ]
              }
            },
            {
              heading: 'Özel İsimlerde Kesme İşareti',
              body: 'Özel adlara gelen bulunma hâl eki kesme işaretiyle (’) ayrılır; ancak bağlaç olan "da/de" zaten ayrı bir sözcük olduğu için ASLA kesme işaretiyle ayrılmaz.',
              examples: [
                { text: 'Sivas Yaylası’nda karlar eridi.', note: 'DOĞRU — Bulunma eki özel isme kesmeyle bağlandı.' },
                { text: 'Kerem de bizimle parka geldi.', note: 'DOĞRU — Bağlaç ayrı yazıldı, kesme işareti yok.' },
                { text: 'Kerem’de bizimle parka geldi.', note: 'YANLIŞ! Bağlaç asla kesme işaretiyle birleştirilmez.' }
              ]
            }
          ],
          tip: 'Unutma: "ta / te" diye bir bağlaç yoktur! "Kitap ta aldım" değil, "Kitap da aldım" yazılır.',
          noteTemplate: {
            title: '2. Tema — -da/-de Eki ve da/de Bağlacı',
            content: '• Hâl Eki (-da/-de/-ta/-te): Bitişik yazılır, cümleden çıkınca anlam bozulur, -ta/-te olabilir.\n• Bağlaç (da/de): Ayrı yazılır, cümleden çıkınca anlam bozulmaz, asla ta/te olmaz ve özel isimde kesme almaz.'
          },
          check: [
            {
              q: 'Aşağıdaki cümlelerin hangisinde "de / da"nın yazımı YANLIŞTIR?',
              options: [
                'Hakkâri’de sıra dağlar yükselir.',
                'Ahmet de Gülcemâl’i çok seviyordu.',
                'Bastonunu da askere uzattı.',
                'Bende o şiiri ezbere biliyorum.'
              ],
              answer: 3,
              explain: '"Ben de o şiiri ezbere biliyorum." cümlesinde "de" bağlaçtır, cümleden çıkarılınca anlam bozulmaz; ayrı yazılmalıdır.'
            },
            {
              q: '"Posof’ta bir çorak tarla" dizesindeki "-ta" için hangisi doğrudur?',
              options: [
                'Bağlaçtır, ayrı yazılmalıdır.',
                'Bulunma hâl ekidir, ünsüz benzeşmesiyle -ta olmuştur.',
                'Yapım ekidir.',
                'Soru ekidir.'
              ],
              answer: 1,
              explain: 'Posof sözcüğü sert ünsüz "f" ile bittiği için bulunma hâl eki "-da" sertleşerek "-ta" biçimini almıştır.'
            },
            {
              q: 'Hangi seçenekte "da/de" cümleden çıkarıldığında cümlenin anlamı BOZULUR?',
              options: [
                'Sen de kitabı okumalısın.',
                'Annesi de avluda bekliyordu.',
                'Mektubu eyerde unutmuştu.',
                'Bu yarışı da kazanacağız.'
              ],
              answer: 2,
              explain: '"Mektubu eyer unutmuştu." anlamsız olur; bu yüzden "eyerde" sözcüğündeki "-de" bulunma hâl ekidir.'
            }
          ]
        },
        {
          id: 't2-l4',
          category: 'Anlama & Yazma',
          title: 'Hikâye Unsurları, Özetleme ve Yazma Süreci',
          duration: '6 dk',
          textRef: 'Cepheye Koşan At & 1071’den 1922’ye Tek Millet İki Zafer',
          remember: 'Öyküleyici metinler dört temel hikâye unsurundan oluşur: Olay Örgüsü, Şahıs ve Varlık Kadrosu, Yer (Mekân) ve Zaman.',
          sections: [
            {
              heading: 'Hikâye Unsurları ve Olay Örgüsü Zinciri',
              body: '"Cepheye Koşan At" metninde bu unsurlar bir zincirin halkaları gibi birbirine bağlıdır:',
              points: [
                'Şahıs ve Varlık Kadrosu: Ahmet (çocuk), kısrağı Gülcemâl, subay, köylüler, ihtiyar ana.',
                'Yer (Mekân): Kırıkkale – Bedesten Köyü, ahır, köy meydanı.',
                'Zaman: 10 Ağustos 1921 (Millî Mücadele / Tekâlif-i Millîye günleri).',
                'Olay Örgüsü: Kurak bir yaz günü Ahmet’in kısrağını tımar etmesi → Subayın Tekâlif-i Millîye çağrısı → Köylülerin fedakârca yardımları → Ahmet’in Gülcemâl’i cepheye uğurlaması.'
              ]
            },
            {
              heading: 'Etkili Özetleme ve 4 Adımda Yazma Stratejisi',
              body: 'Metni özetlerken "Kim? Ne yapmak istedi? Hangi sorunla karşılaştı? Nasıl çözdü? Sonunda ne oldu?" sorularını kronolojik sırayla yanıtlarız. Yazı yazarken ise şu 4 basamağı izleriz:',
              table: {
                headers: ['Aşama', 'Ne Yapılır?'],
                rows: [
                  ['1. Planlama', 'Konu, amaç, hedef kitle ve ana düşünceler belirlenir.'],
                  ['2. Taslak Oluşturma', 'Düşünceler giriş–gelişme–sonuç düzeninde ilk kez kâğıda dökülür.'],
                  ['3. Gözden Geçirme', 'İçerik akışı, yazım kuralları ve noktalama işaretleri kontrol edilip düzeltilir.'],
                  ['4. Paylaşma', 'Yazının son hâli arkadaşlarla, panoda veya dijital ortamda paylaşılır.']
                ]
              }
            }
          ],
          tip: 'Özet çıkarırken metindeki gereksiz ayrıntıları ve uzun konuşmaları atıp yalnızca ana olayları kendi cümlelerinle sırala!',
          noteTemplate: {
            title: '2. Tema — Hikâye Unsurları ve Yazma Stratejileri',
            content: '• Hikâye Unsurları: Olay örgüsü, şahıs/varlık kadrosu, yer, zaman.\n• Özetleme Soruları: Kim? Ne istedi? Hangi sorun çıktı? Nasıl çözdü? Sonunda ne oldu?\n• Yazma Basamakları: 1) Planlama 2) Taslak 3) Gözden Geçirme 4) Paylaşma.'
          },
          check: [
            {
              q: 'Taslak metni içerik, yazım ve noktalama yönünden kontrol edip düzenlediğimiz yazma aşaması hangisidir?',
              options: ['Planlama', 'Taslak oluşturma', 'Gözden geçirme', 'Paylaşma'],
              answer: 2,
              explain: 'Yazım, noktalama ve anlatım düzeltmeleri "Gözden Geçirme" aşamasında yapılır.'
            },
            {
              q: '"10 Ağustos 1921 tarihinde Kırıkkale’nin Bedesten Köyü’nde..." ifadesi hangi iki hikâye unsurunu verir?',
              options: ['Olay ve kahraman', 'Zaman ve yer (mekân)', 'Kahraman ve zaman', 'Ana fikir ve konu'],
              answer: 1,
              explain: '10 Ağustos 1921 zamanı, Kırıkkale Bedesten Köyü ise yer (mekân) unsurunu bildirir.'
            },
            {
              q: '"1071 Malazgirt" ile "1922 Büyük Taarruz" zaferlerinin en dikkat çekici ortak günü hangisidir?',
              options: ['19 Mayıs', '26 Ağustos', '29 Ekim', '23 Nisan'],
              answer: 1,
              explain: 'İki büyük zafer de 851 yıl arayla 26 Ağustos günü başlamıştır.'
            }
          ]
        }
      ]
    },

    /* ======================================================================
       3. TEMA — FARKLI DÜNYALAR (1. Kitap, s. 116–171)
       ====================================================================== */
    {
      id: 't3',
      number: 3,
      book: 1,
      bookLabel: '1. Kitap • 1. Dönem',
      pages: 's. 116–171',
      title: 'Farklı Dünyalar',
      subtitle: 'Dünya kültürleri, 7 ses olayının tamamı, yapım eklerinin işlevleri, sayısal veriler, tanık gösterme ve iki nokta.',
      texts: [
        { name: 'Ova Çocuk', kind: 'Şiir' },
        { name: 'Mısır – İspanya – Norveç', kind: 'Gezi Yazısı' },
        { name: 'Çocuklar Neredeyse Okulları Orada', kind: 'Dinleme/İzleme' },
        { name: 'Ay Avcısı Eskimolar', kind: 'Okuma' },
        { name: 'Gelin "Türk Dünyasını" Keşfedelim', kind: 'Serbest Okuma' }
      ],
      keywords: [
        'Ünlü Düşmesi', 'Ünlü Daralması', 'Ünlü Türemesi', 'Ünsüz Yumuşaması',
        'Ünsüz Benzeşmesi', 'Ünsüz Türemesi', 'Kaynaştırma (y, ş, s, n)',
        'Sayısal Veriler', 'Tanık Gösterme', 'İki Nokta (:)', 'Öznel / Nesnel'
      ],
      lessons: [
        {
          id: 't3-l1',
          category: 'Dil Bilgisi • Ses Olayları 1',
          title: 'Ünlülerle İlgili Ses Olayları ve Kaynaştırma',
          duration: '7 dk',
          textRef: 'Ova Çocuk, Mısır–İspanya–Norveç & Ay Avcısı Eskimolar',
          remember: 'Türkçede kelimeler ek aldıklarında söyleyişi kolaylaştırmak ve dilin ahengini korumak için ünlülerde düşme, daralma, türeme veya araya kaynaştırma ünsüzü girmesi gerçekleşir.',
          sections: [
            {
              heading: '4 Temel Ses Olayı (Kitaptan Birebir Örneklerle)',
              body: '3. Temada işlenen ünlülerle ilgili ses olayları ve yardımcı (kaynaştırma) ünsüzleri şunlardır:',
              table: {
                headers: ['Ses Olayı', 'Kural', 'Ders Kitabı Örnekleri'],
                rows: [
                  ['Kaynaştırma (y, ş, s, n)', 'Türkçede iki ünlü yan yana gelmez; araya y, ş, s, n yardımcı ünsüzleri girer ("YaŞaSıN").', 'Danimarka-n-ın, Danimarka-y-a, iki-ş-er, araba-s-ı'],
                  ['Ünlü Düşmesi', 'İkinci hecesinde dar ünlü (ı, i, u, ü) bulunan bazı sözcüklere ünlüyle başlayan ek gelince dar ünlü düşer.', 'burun → burnu • alın → alnıma • akıl → aklınızı • gönül → gönlümce • sızıla- → sızla-'],
                  ['Ünlü Daralması', 'Geniş ünlü (a, e) ile biten fiillere "-yor" (veya ye-/de- fiillerine y kaynaştırması) gelince a/e daralıp ı, i, u, ü olur.', 'selamla-yor → selamlıyor • iste-yor → istiyor • parla-yor → parlıyor • de-ye → diye • ye-yelim → yiyelim'],
                  ['Ünlü Türemesi', 'Tek heceli bazı sözcüklere "-cık/-cik" küçültme eki geldiğinde arada yeni bir ünlü türer.', 'dar + cık → daracık • genç + cik → gencecik • az + cık → azıcık • bir + cik → biricik']
                ]
              }
            }
          ],
          tip: 'Dikkat! "başlıyacaktım" YANLIŞ, "başlayacaktım" DOĞRUDUR! Çünkü "-yor" eki yoksa (ye-/de-/ne- istisnası hariç) yazıda daralma yapılmaz.',
          noteTemplate: {
            title: '3. Tema — Ünlü Ses Olayları ve Kaynaştırma',
            content: '• Kaynaştırma: y, ş, s, n (YaŞaSıN) → Danimarka’nın, ikişer.\n• Ünlü Düşmesi: burun→burnu, alın→alnı, akıl→aklı, sızıla→sızla.\n• Ünlü Daralması: a/e + -yor → selamlıyor, istiyor, parlıyor; de-ye→diye, ye-yelim→yiyelim.\n• Ünlü Türemesi: daracık, gencecik, azıcık, biricik.'
          },
          check: [
            {
              q: 'Aşağıdaki kelimelerin hangisinde ÜNLÜ DÜŞMESİ gerçekleşmiştir?',
              options: ['parlıyor', 'burnuma', 'daracık', 'ikişer'],
              answer: 1,
              explain: 'burun + um + a → "burnuma" olurken ikinci hecedeki "u" ünlüsü düşmüştür.'
            },
            {
              q: '"Bugün humus yiyelim." cümlesindeki "yiyelim" sözcüğünde hangi ses olayı vardır?',
              options: ['Ünlü daralması', 'Ünlü düşmesi', 'Ünsüz yumuşaması', 'Ünsüz türemesi'],
              answer: 0,
              explain: '"ye-" fiili "-yelim" ekini alırken "e" geniş ünlüsü "i" dar ünlüsüne dönüşmüştür (ünlü daralması).'
            },
            {
              q: '"Geminin genç kaptanı" ifadesindeki "genç" sözcüğüne "-cik" eki getirildiğinde oluşan "gencecik" kelimesinde hangi ses olayı görülür?',
              options: ['Ünlü düşmesi', 'Ünlü türemesi', 'Ünsüz benzeşmesi', 'Kaynaştırma'],
              answer: 1,
              explain: 'genç + cik → gencecik olurken araya "e" ünlüsü girmiştir (ünlü türemesi; aynı zamanda ç→c yumuşaması da vardır).'
            }
          ]
        },
        {
          id: 't3-l2',
          category: 'Dil Bilgisi • Ses Olayları 2',
          title: 'Ünsüzlerle İlgili Ses Olayları ve Yapım Ekleri',
          duration: '7 dk',
          textRef: 'Mısır–İspanya–Norveç, Çocuklar Neredeyse Okulları Orada & Ay Avcısı',
          remember: 'Sert ünsüzlerimiz (FıSTıKÇı ŞaHaP: f, s, t, k, ç, ş, h, p) ve süreksiz sertler (p, ç, t, k) kelimeler ek alırken yumuşama veya benzeşme oluşturur.',
          sections: [
            {
              heading: 'Ünsüzlerle İlgili 3 Temel Ses Olayı',
              body: '3. Tema etkinliklerinde adım adım keşfettiğimiz 3 ünsüz ses olayı:',
              table: {
                headers: ['Ses Olayı', 'Kural', 'Ders Kitabı Örnekleri'],
                rows: [
                  ['Ünsüz Yumuşaması', 'p, ç, t, k ile biten kelimeler ünlüyle başlayan ek aldığında b, c, d, g/ğ’ye dönüşür.', 'sıcaklık → sıcaklığı • kitap → kitabı • geçit → geçidi • ağaç → ağacı • sevinç → sevincimi'],
                  ['Ünsüz Benzeşmesi (Sertleşme)', 'f, s, t, k, ç, ş, h, p ile biten kelimelere c, d, g ile başlayan ek gelince ek ç, t, k’ye sertleşir.', 'ağaç + dan → ağaçtan • kitap + cı → kitapçı • mutfak + da → mutfakta • çalış + gan → çalışkan'],
                  ['Ünsüz Türemesi', 'Bazı kelimeler ünlüyle başlayan ek aldığında veya "etmek/olmak" ile birleştiğinde son ünsüz ikizleşir.', 'his + etmek → hissetmek • af + etmek → affetmek • hak + ı → hakkı • sır + ı → sırrı']
                ]
              }
            },
            {
              heading: 'Yapım Eklerinin İşlevleri (-ca, -cı, -cık, -lık)',
              body: 'Kitabımızın 163. sayfasında 4 yaygın yapım ekinin kattığı anlam görevleri sınıflandırılır:',
              points: [
                '-ca / -ce: Dil ve lehçe adları yapar (Türkçe) • Benzerlik / -e görelik katar (bence).',
                '-cı / -ci: Meslek adları yapar (balıkçı) • Alışkanlık/nitelik adları yapar (inatçı).',
                '-cık / -cik: Küçültme/sevgi katar (yavrucuk) • Organ veya bitki adı yapar (bademcik, kızılcık).',
                '-lık / -lik: Soyutluk katar (iyilik) • Alet/eşya adı (yağmurluk) • Rütbe/makam adı yapar (müdürlük).'
              ]
            }
          ],
          tip: 'FıSTıKÇı ŞaHaP kuralını unutma! "kitapdaki" ve "çaldıkdan" YANLIŞ, "kitaptaki" ve "çaldıktan" DOĞRUDUR!',
          noteTemplate: {
            title: '3. Tema — Ünsüz Ses Olayları ve Yapım Ekleri',
            content: '• Ünsüz Yumuşaması: p,ç,t,k → b,c,d,g/ğ (kitabı, ağacı, sıcaklığı).\n• Ünsüz Benzeşmesi: FıSTıKÇı ŞaHaP + c,d,g → ç,t,k (ağaçtan, mutfakta, kitapçı, çalışkan).\n• Ünsüz Türemesi: hissetmek, affetmek, hakkı.\n• Yapım Ekleri: -ca (Türkçe), -cı (balıkçı), -cık (bademcik/yavrucuk), -lık (iyilik/müdürlük).'
          },
          check: [
            {
              q: '"Ağaçdan" yerine "ağaçtan" yazmamızın nedeni hangi ses olayıdır?',
              options: ['Ünsüz yumuşaması', 'Ünsüz benzeşmesi (sertleşmesi)', 'Ünsüz türemesi', 'Ünlü düşmesi'],
              answer: 1,
              explain: '"ağaç" sert ünsüz "ç" ile bittiği için "-dan" eki "-tan" biçimine sertleşir (ünsüz benzeşmesi).'
            },
            {
              q: '"Af + etmek" birleşiminde oluşan "affetmek" sözcüğünde hangi ses olayı vardır?',
              options: ['Ünsüz türemesi', 'Ünlü türemesi', 'Ünsüz yumuşaması', 'Kaynaştırma'],
              answer: 0,
              explain: '"af" sözcüğü "etmek" ile birleşirken "f" ünsüzü tekrarlanır: affetmek (ünsüz türemesi).'
            },
            {
              q: 'Aşağıdaki kelimelerin hangisinde "-lık" eki "rütbe/makam adı" yapma işlevinde kullanılmıştır?',
              options: ['iyilik', 'yağmurluk', 'müdürlük', 'gözlük'],
              answer: 2,
              explain: 'Kitaptaki sınıflamaya göre "müdürlük" makam/rütbe, "iyilik" soyutluk, "yağmurluk" giysi/araç adı yapar.'
            }
          ]
        },
        {
          id: 't3-l3',
          category: 'Düşünce & Anlam',
          title: 'Sayısal Veriler, Tanık Gösterme, Öznel–Nesnel ve Zıtlık İfadeleri',
          duration: '6 dk',
          textRef: 'Mısır–İspanya–Norveç & Çocuklar Neredeyse Okulları Orada',
          remember: 'Yazarlar düşüncelerini daha inandırıcı ve anlaşılır kılmak için sayısal verilerden, tanık göstermeden ve karşılaştırmadan yararlanırlar.',
          sections: [
            {
              heading: 'Sayısal Verilerden Yararlanma ve Tanık Gösterme',
              body: 'Bilgilendirici metinlerde okuyucuyu ikna etmenin iki güçlü yolu:',
              examples: [
                {
                  text: 'Keops Piramidi, 130 metre uzunluğa ve 5 milyon tonluk bir ağırlığa sahiptir.',
                  note: 'Sayısal Verilerden Yararlanma: Sayı, ölçü, tarih ve yüzdelik verilerle anlatımı somutlaştırır.'
                },
                {
                  text: 'Başöğretmenimiz Atatürk, "Dünyada her şey için en gerçek yol gösterici ilimdir, fendir." sözleriyle eğitimin önemini vurgular.',
                  note: 'Tanık Gösterme: Alanında tanınan ve güvenilen bir kişinin sözünü alıntılayarak güvenilirlik ve inandırıcılık katar.'
                }
              ]
            },
            {
              heading: 'Öznel–Nesnel Cümleler ve Düşüncenin Yönünü Değiştiren İfadeler',
              body: 'Gezi yazılarında hem kanıtlanabilir bilgiler hem kişisel beğeniler yer alır:',
              points: [
                'Nesnel Cümle: Kişiden kişiye değişmeyen, kanıtlanabilir yargı ("Norveç’in başkenti Oslo’dur.").',
                'Öznel Cümle: Kişisel duygu, beğeni veya yorum içeren yargı ("Norveç, güzelliğini eşsiz fiyortlarından alıyor.").',
                'Düşüncenin Yönünü Değiştiren (Zıtlık) İfadeler: Olumlu bir durumdan olumsuza (veya tam tersi) geçiş yapar: ama, fakat, ancak, lakin, hâlbuki, oysa, tam tersine, ne var ki.'
              ]
            }
          ],
          tip: 'Sadece bir yazarın adını anmak örneklendirmedir; o kişinin SÖZÜNÜ (genellikle tırnak içinde) aktarmak ise TANIK GÖSTERMEdir!',
          noteTemplate: {
            title: '3. Tema — Düşünceyi Geliştirme & Öznel–Nesnel',
            content: '• Sayısal Veri: 130 metre, 5 milyon ton, %80 gibi ölçü ve rakamlar.\n• Tanık Gösterme: Güvenilen bir kişinin sözünden doğrudan alıntı yapmak.\n• Nesnel: Kanıtlanabilir. Öznel: Kişisel yorum içerir.\n• Zıtlık ifadeleri: ama, fakat, ancak, lakin, hâlbuki, oysa, tam tersine.'
          },
          check: [
            {
              q: '"Bu ülkede yiyecekler lezzetli ama pahalı." cümlesindeki "ama" sözcüğünün işlevi nedir?',
              options: [
                'Aynı yöndeki düşünceleri bağlar',
                'Düşüncenin yönünü değiştirerek zıt durumları bağlar',
                'Örnek verir',
                'Zaman sırası bildirir'
              ],
              answer: 1,
              explain: '"lezzetli" (olumlu) ile "pahalı" (olumsuz) ifadelerini birbirine bağlayarak düşüncenin yönünü değiştirmiştir.'
            },
            {
              q: 'Aşağıdaki cümlelerden hangisi NESNEL bir yargı bildirir?',
              options: [
                'Norveç dünyanın en büyüleyici ülkesidir.',
                'Paella, İspanya mutfağının en lezzetli yemeğidir.',
                'Keops Piramidi 130 metre yüksekliğindedir.',
                'Kuzey ışıkları izlemesi çok keyifli bir şölendir.'
              ],
              answer: 2,
              explain: '130 metre yükseklik ölçülebilen, kişiden kişiye değişmeyen nesnel bir bilgidir.'
            },
            {
              q: 'Bir yazarın savunduğu görüşü desteklemek için Atatürk’ün eğitimle ilgili bir sözünü tırnak içinde vermesi hangi düşünceyi geliştirme yoludur?',
              options: ['Tanık gösterme', 'Benzetme', 'Tanımlama', 'Sayısal veri'],
              answer: 0,
              explain: 'Tanınan bir kişinin sözünden alıntı yapmak tanık göstermedir.'
            }
          ]
        },
        {
          id: 't3-l4',
          category: 'Noktalama & Metin Yapısı',
          title: 'İki Nokta (:), Soru Sorma Stratejisi ve Metin Bölümleri',
          duration: '5 dk',
          textRef: 'Mısır–İspanya–Norveç & Ay Avcısı Eskimolar',
          remember: 'İki nokta (:), kendisinden sonra açıklama, örnek verilecek veya karşılıklı konuşma başlayacak yerlerde kullanılır.',
          sections: [
            {
              heading: 'İki Noktanın (:) 3 Temel Kullanım Alanı',
              body: 'Kitabımızın 140–141. sayfalarında iki noktanın üç ana görevi örneklendirilmiştir:',
              table: {
                headers: ['İşlev', 'Örnek (Ders Kitabından)'],
                rows: [
                  ['Kendisinden sonra ÖRNEK verilecek cümlenin sonuna konur', 'Norveç’in eşsiz fiyortlarından en ünlüleri: Nordonfiyort ve Hardangerfiyort.'],
                  ['Kendisinden sonra AÇIKLAMA yapılacak cümlenin sonuna konur', 'Paella: Tavuk ve balık etinden yapılan, safran nedeniyle sarı renkli bir pilav türüdür.'],
                  ['Karşılıklı KONUŞMALARDA konuşan kişiden sonra konur', 'Ayşe: Merhaba! / Mina: Selamün Aleyküm! / Sofia: Hola!']
                ]
              }
            },
            {
              heading: 'Soru Sorma Stratejisi ve Metnin Bölümleri',
              body: '3. Temadaki "Birlikte Uygulayalım" stratejisi, metinle etkileşime geçmemizi sağlar:',
              points: [
                'Soru Sorma Stratejisi: Okuma/izleme ÖNCESİNDE (başlık ve görsellerden), SIRASINDA (merak edilen ayrıntılardan) ve SONRASINDA (öğrenilenleri kontrol için) sorular üretmektir.',
                'Bilgilendirici Metin Bölümleri: Giriş (konunun tanıtımı) → Gelişme (ayrıntılar, kanıtlar) → Sonuç (özet ve yargı).',
                'Öyküleyici Metin Bölümleri: Serim (kişi, yer, zaman tanıtımı) → Düğüm (olayların merak ve gerilim kazandığı bölüm) → Çözüm (olayların sonuca bağlanması).'
              ]
            }
          ],
          tip: 'İki noktadan sonra tam bir cümle (açıklama) geliyorsa BÜYÜK harfle, yalnızca örnekler sıralanıyorsa (özel ad değilse) küçük harfle başlanır!',
          noteTemplate: {
            title: '3. Tema — İki Nokta (:) ve Metin Bölümleri',
            content: '• İki Nokta (:): 1) Örnek öncesi 2) Açıklama öncesi 3) Karşılıklı konuşmada kişiden sonra.\n• Bilgilendirici Metin: Giriş – Gelişme – Sonuç.\n• Öyküleyici Metin: Serim – Düğüm – Çözüm.'
          },
          check: [
            {
              q: '"Ayşe: Merhaba! / Sofia: Hola!" örneğinde iki nokta hangi görevde kullanılmıştır?',
              options: [
                'Örnek vermek için',
                'Karşılıklı konuşmalarda konuşan kişiyi belirtmek için',
                'Sayıları bölmek için',
                'Dizeleri ayırmak için'
              ],
              answer: 1,
              explain: 'Karşılıklı konuşma metinlerinde konuşan kişilerin adından sonra iki nokta konur.'
            },
            {
              q: 'Öyküleyici metinlerde olayların düğümlenip heyecanın arttığı bölüm hangisidir?',
              options: ['Serim', 'Düğüm', 'Çözüm', 'Giriş'],
              answer: 1,
              explain: 'Öyküleyici metnin üç bölümü Serim, Düğüm ve Çözüm’dür; merakın arttığı bölüm Düğüm’dür.'
            },
            {
              q: 'Bilgilendirici bir metnin bölümleri hangi seçenekte doğru sıralanmıştır?',
              options: [
                'Serim – Düğüm – Çözüm',
                'Giriş – Gelişme – Sonuç',
                'Başlık – Dörtlük – İmza',
                'Örnek – Soru – Cevap'
              ],
              answer: 1,
              explain: 'Bilgilendirici metinler Giriş, Gelişme ve Sonuç bölümlerinden oluşur.'
            }
          ]
        }
      ]
    },

    /* ======================================================================
       4. TEMA — İLETİŞİM VE SOSYAL İLİŞKİLER (2. Kitap, s. 10–63)
       ====================================================================== */
    {
      id: 't4',
      number: 4,
      book: 2,
      bookLabel: '2. Kitap • 2. Dönem',
      pages: 's. 10–63',
      title: 'İletişim ve Sosyal İlişkiler',
      subtitle: 'Etkili iletişim, Ben Dili – Sen Dili, abartma sanatı, karşılaştırma–zıtlık ve sıralı metin yapıları, ses yazımı.',
      texts: [
        { name: 'Yeni Mahalleye Alışma Kılavuzu', kind: 'Okuma' },
        { name: 'Ekrana Bakma Bana Bak!', kind: 'Okuma' },
        { name: 'Zeynir ve Peytin', kind: 'Şiir / Öykü' },
        { name: 'Gündelik Hayatın Bilimi', kind: 'Dinleme/İzleme' },
        { name: 'Sokrates’in Sözü', kind: 'Serbest Okuma' }
      ],
      keywords: [
        'Etkili İletişim', 'Ben Dili / Sen Dili', 'Abartma', 'Karşılaştırma–Zıtlık Metni',
        'Kronolojik Yapı', 'Çıkarım Yapma', 'Geçiş ve Bağlantı İfadeleri', 'Ses Olaylı Yazım', 'Empati'
      ],
      lessons: [
        {
          id: 't4-l1',
          category: 'Söz Sanatları',
          title: 'Abartma (Mübalağa) ve Çıkarım Yapma',
          duration: '5 dk',
          textRef: 'Yeni Mahalleye Alışma Kılavuzu',
          remember: 'Bir şeyin özelliklerini, bir olayı veya bir durumu olduğundan daha BÜYÜK ya da daha KÜÇÜK göstermeye ABARTMA (Mübalağa) denir.',
          sections: [
            {
              heading: 'Metinden Abartma Örnekleri',
              body: '"Yeni Mahalleye Alışma Kılavuzu" metninde yazar, annenin taşınma telaşını canlı ve mizahi biçimde hissettirmek için abartmaya başvurmuştur:',
              examples: [
                {
                  text: '"…diye seslendi annesi, salondaki koltukların yerlerini bir milyonuncu kez değiştirirken."',
                  note: 'Bir insan koltukları gerçekten bir milyon kez değiştiremez; çok sık değiştirdiğini vurgulamak için abartılmıştır.'
                },
                {
                  text: '"Büyükler, kırk yıllık ahbaplar gibi neşeyle sohbet ediyorlardı."',
                  note: 'Yeni tanışan komşuların hemen samimi olması abartma ve benzetmeyle anlatılmıştır.'
                }
              ]
            },
            {
              heading: 'Çıkarım Yapma Stratejisi',
              body: 'Çıkarım yapma; metindeki ipuçları ile kendi ön bilgilerimizi birleştirerek metinde DOĞRUDAN yazmayan bilgilere ulaşmaktır.',
              points: [
                'Örnek İpucu: "Anne ve babasının dikiz aynasına yansıyan yüzleri, onların da teselliye ihtiyacı olduğunu ele veriyordu."',
                'Çıkarım: Anne ve baba Faruk’a güçlü görünmeye çalışsalar da onlar da eski mahallelerinden ayrıldıkları için üzgündür.',
                'Örnek İpucu: Faruk’un defterindeki tüm maddelerin üstünü çizip "Sadece ilk bayramı bekle!" yazması → Komşuların sıcaklığıyla mahalleye tamamen alıştığı çıkarılır.'
              ]
            }
          ],
          tip: 'Abartma sadece büyütmek değildir! "Bir damla kadar küçücük bir oda" veya "iğne deliği kadar yer" gibi aşırı küçültmeler de abartmadır.',
          noteTemplate: {
            title: '4. Tema — Abartma ve Çıkarım Yapma',
            content: '• Abartma: Bir durumu olduğundan çok büyük veya çok küçük göstermek ("koltukları bir milyonuncu kez değiştirmek").\n• Çıkarım: Metindeki ipuçları + ön bilgilerimizle satır arasında gizli anlamı bulmak.'
          },
          check: [
            {
              q: '"Salondaki koltukların yerlerini bir milyonuncu kez değiştirirken…" cümlesinde hangi söz sanatı vardır?',
              options: ['Konuşturma', 'Abartma', 'Tezat', 'Soru sorma'],
              answer: 1,
              explain: 'Gerçekte mümkün olmayan "bir milyonuncu kez" ifadesiyle durum büyütülerek abartma yapılmıştır.'
            },
            {
              q: 'Aşağıdaki cümlelerden hangisinde abartma YOKTUR?',
              options: [
                'Seni beklerken gözyaşlarım sel oldu.',
                'Dünyalar kadar ödevim var.',
                'Komşular kapıyı çalıp çay ve kek getirdi.',
                'Bir ah çeksem dağı taşı eritir.'
              ],
              answer: 2,
              explain: 'Komşuların çay ve kek getirmesi günlük, gerçekçi bir olaydır; abartma içermez.'
            },
            {
              q: 'Metinde doğrudan ifade edilmeyen bilgilere ipuçlarını kullanarak ulaşmaya ne denir?',
              options: ['Çıkarım yapma', 'Heceleme', 'Alıntılama', 'Kısaltma'],
              answer: 0,
              explain: 'İpuçları ve ön bilgiler yardımıyla örtük bilgiye ulaşmaya çıkarım yapma denir.'
            }
          ]
        },
        {
          id: 't4-l2',
          category: 'Metin Yapıları',
          title: 'Karşılaştırma–Zıtlık ve Sıralı (Kronolojik) Metin Yapıları',
          duration: '6 dk',
          textRef: 'Birlikte Uygulayalım (Empati, Televizyon, E-posta) & Ekrana Bakma Bana Bak!',
          remember: 'Yazarlar metindeki bilgileri okuyucunun kolay kavraması için belirli metin yapılarına göre düzenlerler: Açıklayıcı, Karşılaştırma–Zıtlık ve Sıralı (Kronolojik) yapı.',
          sections: [
            {
              heading: '1. Karşılaştırma ve Zıtlık Metin Yapısı',
              body: 'İki veya daha fazla varlığın/kavramın hem benzer hem farklı (zıt) yönlerini bir arada sunar. Ders kitabındaki "Televizyon" ve "Elektronik Posta" metinleri bu yapıya örnektir:',
              points: [
                'Örnek: "Postaya verilen bir mektubun ulaşması günler sürer; oysa e-posta yalnızca birkaç saniyede ulaşır."',
                'İpucu Kelimeler: aynı şekilde, benzer olarak, oysa, fakat, ancak, hâlbuki, öte yandan, aksine, buna karşılık.'
              ]
            },
            {
              heading: '2. Sıralı / Kronolojik Metin Yapısı',
              body: 'Olayların ya da bir sürecin adımlarının gerçekleşme sırasına göre anlatıldığı yapıdır.',
              points: [
                'Örnek: Mağara duvarı hiyeroglifleri → Dumanla haberleşme → Güvercin → Mors alfabesi → 1 ve 0’lardan oluşan ikili kod sistemi.',
                'İpucu Kelimeler: ilk olarak, önce, sonra, daha sonra, ardından, aynı anda, o esnada, en son, sonuç olarak.'
              ]
            }
          ],
          tip: 'Bir metinde "oysa, buna karşın, benzer biçimde" görüyorsan Karşılaştırma–Zıtlık; "önce, ardından, daha sonra, en son" görüyorsan Sıralı/Kronolojik yapı vardır!',
          noteTemplate: {
            title: '4. Tema — Karşılaştırma–Zıtlık ve Kronolojik Yapı',
            content: '• Karşılaştırma–Zıtlık: İki konunun benzer/farklı yönlerini verir (oysa, fakat, benzer olarak, öte yandan).\n• Sıralı/Kronolojik Yapı: Olayları zaman/adım sırasıyla verir (ilk olarak, önce, sonra, ardından, en son).'
          },
          check: [
            {
              q: '"Mektuplar günler içinde ulaşır; oysa e-posta birkaç saniyede alıcıya varır." cümlesinde hangi metin yapısının izi vardır?',
              options: ['Karşılaştırma / Zıtlık', 'Kronolojik sıralama', 'Şiir', 'Mâni'],
              answer: 0,
              explain: 'Mektup ile e-posta hız yönünden "oysa" ifadesiyle karşılaştırılmıştır.'
            },
            {
              q: 'Aşağıdaki ifadelerden hangisi sıralı (kronolojik) metin yapısında sıklıkla kullanılır?',
              options: ['ilk olarak, ardından, en son', 'oysa, aksine, tam tersine', 'sanki, gibi, kadar', 'mesela, örneğin'],
              answer: 0,
              explain: 'Zaman ve öncelik-sonralık bildiren ifadeler kronolojik yapının temel göstergesidir.'
            },
            {
              q: 'İletişim araçlarının tarihî sırası hangisinde doğrudur?',
              options: [
                'Mors → Hiyeroglif → İkili kod',
                'Hiyeroglif → Duman → Mors alfabesi → İkili kod',
                'İkili kod → Duman → Hiyeroglif',
                'E-posta → Mektup → Güvercin'
              ],
              answer: 1,
              explain: '4. Temadaki "Gündelik Hayatın Bilimi" etkinliğinde hiyerogliften günümüz ikili kod sistemine kronolojik gelişim işlenmiştir.'
            }
          ]
        },
        {
          id: 't4-l3',
          category: 'İletişim & Düşünce',
          title: 'Etkili İletişim: Ben Dili – Sen Dili ve Geçiş İfadeleri',
          duration: '6 dk',
          textRef: 'Ekrana Bakma Bana Bak! & Zeynir ve Peytin',
          remember: 'Sağlıklı iletişim; empati kurmak, göz teması ve gülümseme gibi beden dili unsurlarını kullanmak ve suçlayıcı olmayan "Ben Dili" ile konuşmakla başlar.',
          sections: [
            {
              heading: 'Ben Dili ve Sen Dili Karşılaştırması',
              body: 'Kitabımızın 44–45. sayfalarındaki "Ben Dili mi? Sen Dili mi?" metninden birebir örnekler:',
              table: {
                headers: ['Sen Dili (Suçlayıcı)', 'Ben Dili (Duygu ve Etkiyi Anlatan)', 'İletişime Etkisi'],
                rows: [
                  ['"Çok kabasın!"', '"Kaba davranman beni üzüyor."', 'Karşı taraf savunmaya geçmez, empati kurar.'],
                  ['"Çok gürültü yapıyorsun!"', '"Gürültü olduğunda derse odaklanamıyorum."', 'Sorunu kişiliğe değil davranışa odaklar.'],
                  ['"Hep geç kalıyorsun!"', '"Geç kalınca seni merak ediyorum."', 'Kırgınlık yerine çözüm ve anlayış doğurur.']
                ]
              }
            },
            {
              heading: 'Geçiş ve Bağlantı İfadelerinin Görevleri',
              body: 'Düşüncelerimizi mantıklı biçimde birbirine bağlayan ifadeler anlatımı güçlendirir:',
              points: [
                'Destekleyici ve Açıklayıcı İfadeler: yani, mesela, örneğin, özellikle, başka bir deyişle.',
                'Düşüncenin Yönünü Değiştirenler: ama, fakat, bununla birlikte, öte yandan, hâlbuki.',
                'Özetleyen ve Sonuç Bildirenler: sonuç olarak, kısacası, özetle, böylece, demek ki.'
              ]
            }
          ],
          tip: 'Ben Dili formülü: [Durum/Davranış] + [Bende Oluşturduğu Etki/Duygu]. Kişiyi yargılamaz, kendi hissimizi paylaşırız!',
          noteTemplate: {
            title: '4. Tema — Ben Dili / Sen Dili ve Geçiş İfadeleri',
            content: '• Ben Dili: Duygumuzu suçlamadan anlatır ("Gürültü olduğunda odaklanamıyorum.").\n• Sen Dili: Suçlayıcıdır ("Çok gürültü yapıyorsun.").\n• Geçiş İfadeleri: yani, örneğin (açıklama); ama, öte yandan (yön değiştirme); sonuç olarak, böylece (özetleme).'
          },
          check: [
            {
              q: 'Aşağıdaki cümlelerden hangisi BEN DİLİ ile kurulmuştur?',
              options: [
                'Her zaman sözümü kesiyorsun!',
                'Çok dikkatsiz davranıyorsun.',
                'Sözüm kesildiğinde düşüncemi toparlamakta zorlanıyorum.',
                'Hiç düzenli değilsin.'
              ],
              answer: 2,
              explain: 'Karşı tarafı suçlamak yerine davranışın kendi üzerindeki etkisini anlattığı için "Ben Dili"dir.'
            },
            {
              q: '"Zeynir ve Peytin görünüşleri gibi düşünceleri de farklı iki arkadaştır." cümlesinde "gibi" ne işlevle kullanılmıştır?',
              options: ['Benzerlik / karşılaştırma', 'Şart', 'Soru', 'Özetleme'],
              answer: 0,
              explain: 'Görünüşleri ile düşüncelerinin farklı olması yönünden benzerlik kurmuştur.'
            },
            {
              q: 'Aşağıdakilerden hangisi özetleyici ve sonuç bildirici bir geçiş ifadesidir?',
              options: ['örneğin', 'sonuç olarak', 'ama', 'mesela'],
              answer: 1,
              explain: '"sonuç olarak", anlatılanları toparlayıp sonuca bağlayan bir geçiş ifadesidir.'
            }
          ]
        },
        {
          id: 't4-l4',
          category: 'Yazım Kuralları',
          title: 'Ses Olaylarına Bağlı Yazım Yanlışlarını Düzeltme',
          duration: '6 dk',
          textRef: 'Yeni Mahalleye Alışma Kılavuzu — 5. Anlatalım',
          remember: 'Ses olaylarını doğru bilmek, yazım yanlışlarını önlemenin anahtarıdır! Gerektiği yerde ses olayını göstermemek de, olmaması gereken yerde daralma yapmak da yazım yanlışıdır.',
          sections: [
            {
              heading: 'Ders Kitabındaki Klasik Hatalar ve Doğruları',
              body: '2. Kitap 21. sayfadaki "Okuldaki ilk günümdü…" etkinliğinde tam 6 kritik ses olayı yazım hatası işlenmiştir:',
              table: {
                headers: ['Yanlış Yazım', 'Doğru Yazım', 'Neden? (Ses Olayı Kuralı)'],
                rows: [
                  ['başlıyacaktım', 'başlayacaktım', '-yor eki yok; gereksiz ünlü daralması yapılmaz!'],
                  ['sevinçimi', 'sevincimi', 'Ünsüz yumuşaması uygulanmalı: ç → c.'],
                  ['kitapdaki', 'kitaptaki', 'Ünsüz benzeşmesi (p + d → t) uygulanmalı!'],
                  ['çaldıkdan', 'çaldıktan', 'Ünsüz benzeşmesi (k + d → t) uygulanmalı!'],
                  ['hisediyordum', 'hissediyordum', 'Ünsüz türemesi (his + etmek → hissetmek) uygulanmalı!'],
                  ['bircik', 'biricik', 'Ünlü türemesi (bir + cik → biricik) uygulanmalı!'],
                  ['dinleyordu', 'dinliyordu', 'Ünlü daralması (dinle- + yor → dinliyordu) uygulanmalı!']
                ]
              }
            }
          ],
          tip: 'Şapkalı (düzeltme işaretli) yazım hatırlatması (Doğrusunu Bilelim, s. 15): "gazete kâğıdının", "âdettendir" sözcüklerinde düzeltme işareti kullanılır.',
          noteTemplate: {
            title: '4. Tema — Ses Olaylı Yazım Yanlışları',
            content: '• başlıyacaktım ❌ → başlayacaktım ✅ (gereksiz daralma yok)\n• sevinçimi ❌ → sevincimi ✅ (yumuşama)\n• kitapdaki / çaldıkdan ❌ → kitaptaki / çaldıktan ✅ (benzeşme)\n• hisediyordum ❌ → hissediyordum ✅ (ünsüz türemesi)\n• bircik ❌ → biricik ✅ (ünlü türemesi)\n• dinleyordu ❌ → dinliyordu ✅ (ünlü daralması)'
          },
          check: [
            {
              q: 'Aşağıdaki sözcüklerden hangisinin yazımı DOĞRUDUR?',
              options: ['kitapdaki', 'çaldıkdan', 'hissediyordum', 'başlıyacaktım'],
              answer: 2,
              explain: 'his + etmek → hissediyordum (ünsüz türemesi doğru yazılmıştır). Diğerlerinin doğrusu: kitaptaki, çaldıktan, başlayacaktım.'
            },
            {
              q: '"Yeni arkadaşlarım bircik öğretmenimizi dinleyordu." cümlesinde kaç yazım yanlışı vardır?',
              options: ['0', '1', '2', '3'],
              answer: 2,
              explain: 'İki yanlış vardır: "bircik → biricik" (ünlü türemesi) ve "dinleyordu → dinliyordu" (ünlü daralması).'
            },
            {
              q: '"Sevinçimi gizleyemedim." cümlesindeki yazım yanlışı hangi ses olayına uyulmadığı için oluşmuştur?',
              options: ['Ünsüz yumuşaması', 'Ünsüz benzeşmesi', 'Ünlü düşmesi', 'Ünsüz türemesi'],
              answer: 0,
              explain: '"sevinç" sözcüğü ünlüyle başlayan ek aldığında "ç" yumuşayarak "c" olur: sevincimi.'
            }
          ]
        }
      ]
    },

    /* ======================================================================
       5. TEMA — BİLİM VE TEKNOLOJİ (2. Kitap, s. 64–111)
       ====================================================================== */
    {
      id: 't5',
      number: 5,
      book: 2,
      bookLabel: '2. Kitap • 2. Dönem',
      pages: 's. 64–111',
      title: 'Bilim ve Teknoloji',
      subtitle: 'Biyomimetik ve TEKNOFEST, kısaltmalara gelen ekler, eğik & kısa çizgi, özne–yüklem uyumu, şart ifadeleri ve söz sanatları.',
      texts: [
        { name: 'Dünya ve Zaman', kind: 'Şiir' },
        { name: 'Sesli Asistan', kind: 'Dinleme/İzleme' },
        { name: 'Teknoloji Doğayı Taklit Ediyor', kind: 'Okuma' },
        { name: 'Bu Festival Bir Başka', kind: 'Okuma' },
        { name: 'Bitmek Bilmez...', kind: 'Serbest Okuma' }
      ],
      keywords: [
        'Biyomimetik', 'Kısaltmaların Yazımı', 'Eğik Çizgi (/)', 'Kısa Çizgi (-)',
        'Özne–Yüklem Uyumu', 'Şart İfadeleri', 'Düşünceyi Geliştirme', 'Kişileştirme & Konuşturma', 'Terim Anlam'
      ],
      lessons: [
        {
          id: 't5-l1',
          category: 'Yazım & Noktalama',
          title: 'Kısaltmalara Gelen Ekler, Eğik Çizgi (/) ve Kısa Çizgi (-)',
          duration: '7 dk',
          textRef: 'Dünya ve Zaman, Sesli Asistan & Haydi Bitirelim',
          remember: 'Kısaltmalara getirilen eklerin doğru yazımı, kısaltmanın küçük harfli mi, büyük harfli tek tek okunan mı, yoksa kelime gibi okunan mı olduğuna göre belirlenir.',
          sections: [
            {
              heading: 'Kısaltmalara Gelen Eklerin 3 Altın Kuralı (s. 84)',
              body: 'Ders kitabımızdaki 3 temel kural ve örnekler:',
              table: {
                headers: ['Kısaltma Türü', 'Kural', 'Doğru Örnekler'],
                rows: [
                  ['Küçük harfli kısaltmalar', 'Kelimenin AÇILIMININ okunuşu esas alınır.', 'cm’yi (santimetreyi) • kg’dan (kilogramdan) • mm’den (milimetreden)'],
                  ['Büyük harfli (tek tek okunan)', 'Kısaltmanın SON HARFİNİN okunuşu esas alınır ("ka" değil "ke"!).', 'TDK’den (Te-De-Ke’den) • TRT’de • TTK’nin • THY’de'],
                  ['Büyük harfli (kelime gibi okunan)', 'Kısaltmanın KELİME OKUNUŞU esas alınır.', 'ASELSAN’ın • ASELSAN’da • NATO’dan • UNESCO’ya • TÜBİTAK’ın']
                ]
              }
            },
            {
              heading: 'Eğik Çizgi (/) ve Kısa Çizginin (-) Görevleri',
              body: '5. Temada şiir dizeleri ve kök-hece ayrımında kullanılan iki noktalama işareti:',
              points: [
                'Eğik Çizgi (/): Şiir dizeleri yan yana yazıldığında aralarına konur ("Üstümüzde gök çadır / Yeryüzü uykudadır").',
                'Kısa Çizgi (-): Fiil köklerini göstermek ("bul-"), kelimeleri kök ve eklerine ayırmak ("bil-im") ve hecelere ayırmak ("bi-yo-mi-mik-ri") için kullanılır.'
              ]
            }
          ],
          tip: 'En Büyük Tuzak: Türkçede "k" harfi "ka" değil "ke" diye okunur! Bu yüzden "TDK’dan" ve "TTK’nun" YANLIŞ; "TDK’den" ve "TTK’nin" DOĞRUDUR!',
          noteTemplate: {
            title: '5. Tema — Kısaltma Ekleri, Eğik ve Kısa Çizgi',
            content: '• Küçük harfli: Açılıma göre (kg’dan, cm’yi).\n• Büyük harfli harf harf: Son harfe göre (TDK’den, TRT’de, TTK’nin).\n• Kelime gibi okunan: Okunuşa göre (ASELSAN’ın, NATO’dan).\n• Eğik çizgi (/): Yan yana dizeleri ayırır.\n• Kısa çizgi (-): Kök, ek ve hece ayırır.'
          },
          check: [
            {
              q: 'Aşağıdaki kısaltma yazımlarından hangisi DOĞRUDUR?',
              options: ['TDK’dan', 'TTK’nun', 'TRT’da', 'ASELSAN’ın'],
              answer: 3,
              explain: 'ASELSAN kelime gibi okunduğu için "ASELSAN’ın" doğrudur. Diğerleri: TDK’den, TTK’nin, TRT’de olmalıydı.'
            },
            {
              q: '"kg" kısaltmasına gelecek doğru ek aşağıdakilerden hangisidir?',
              options: ['kg’den', 'kg’dan', 'kg’yi', 'kg’nın'],
              answer: 1,
              explain: 'Küçük harfli kısaltmalarda açılım okunur: "kilogramdan" → kg’dan.'
            },
            {
              q: 'Şiir dizeleri düz yazı gibi yan yana yazıldığında dizelerin arasına hangi noktalama işareti konur?',
              options: ['Kısa çizgi (-)', 'Eğik çizgi (/)', 'İki nokta (:)', 'Ünlem (!)'],
              answer: 1,
              explain: 'Yan yana yazılan şiir dizeleri arasına eğik çizgi (/) konur.'
            }
          ]
        },
        {
          id: 't5-l2',
          category: 'Dil Bilgisi',
          title: 'Özne–Yüklem Uyumu ve Şart İşlevli Söz Varlığı',
          duration: '6 dk',
          textRef: 'Bu Festival Bir Başka (TEKNOFEST)',
          remember: 'Türkçede özne (işi yapan) ile yüklem (işi/yargıyı bildiren) kişi yönünden uyumlu olmalıdır. Yüklem her zaman özneye uygun kişi ekini alır.',
          sections: [
            {
              heading: 'Özne–Yüklem Kişi Uyumu Kuralı (s. 104)',
              body: 'Öznede "ben" varsa yüklem "biz" (1. çoğul) eki alır; öznede "sen" ve "o" varsa yüklem "siz" (2. çoğul) eki alır:',
              table: {
                headers: ['Yanlış Cümle (Kitaptan)', 'Doğru Cümle', 'Açıklama'],
                rows: [
                  ['Annem, babam, kardeşim ve ben TEKNOFEST’e gittim.', '… TEKNOFEST’e gittik.', 'Özne "biz" (birden fazla kişi + ben) olduğu için yüklem 1. çoğul (-k) alır.'],
                  ['Ada da bana orada neler hissettiğini anlattık.', 'Ada da bana … anlattı.', 'Özne tekil "Ada (O)" olduğu için yüklem 3. tekil olmalıdır.'],
                  ['Keşke biz de uçabilseydiniz!', 'Keşke biz de uçabilseydik!', 'Özne "biz" olduğu için yüklem "-dik" (1. çoğul) almalıdır.']
                ]
              }
            },
            {
              heading: 'Şart İşlevli Söz Varlığı',
              body: 'Bir olayın veya durumun gerçekleşmesini başka bir koşula bağlayan ek ve sözcüklerdir:',
              points: [
                'Ekler: -sa / -se ("Uçak icat edilmeseydi…"), -dıkça / -dikçe, -ınca / -ince, -dı mı.',
                'Sözcükler: eğer, şayet, ise, şu şartla, ancak, yalnız, mutlaka, lazım.',
                'Örnek: "Şayet uzak mesafelere gitmek günler sürseydi seyahatler azalırdı."'
              ]
            }
          ],
          tip: 'Özne–yüklem uyumunu kontrol etmek için yükleme "Kim?" sorusunu sor; bulduğun öznenin yerine Ben/Sen/O/Biz/Siz/Onlar koyup yüklemle eşleştir!',
          noteTemplate: {
            title: '5. Tema — Özne–Yüklem Uyumu ve Şart İfadeleri',
            content: '• Özne–Yüklem Uyumu: Yüklem, öznenin kişisine uygun ek alır (Ben + diğerleri = Biz → gittik).\n• Şart İfadeleri: -sa/-se, eğer, şayet, ise, -dıkça, -ınca, şu şartla.'
          },
          check: [
            {
              q: '"Annem, kardeşim ve ben bilim merkezine gittim." cümlesindeki anlatım bozukluğu nasıl giderilir?',
              options: ['"gittim" → "gittik"', '"gittim" → "gittiler"', '"ben" → "o"', '"annem" kelimesini atarak'],
              answer: 0,
              explain: 'Özne "Annem, kardeşim ve ben" (yani BİZ) olduğu için yüklem "gittik" olmalıdır.'
            },
            {
              q: 'Aşağıdaki cümlelerden hangisinde ŞART (koşul) anlamı vardır?',
              options: [
                'Hürkuş ve Gökbey gökyüzünde gösteri yaptı.',
                'Eğer doğayı dikkatle gözlemlersen harika tasarımlar üretebilirsin.',
                'TEKNOFEST geçen cumartesi açıldı.',
                'Nilüfer yaprağı suyu iter.'
              ],
              answer: 1,
              explain: '"Eğer ... gözlemlersen" ifadesiyle tasarım üretmenin şartı belirtilmiştir.'
            },
            {
              q: 'Hangi cümlede özne–yüklem kişi uyumu DOĞRUDUR?',
              options: [
                'Keşke biz de uçabilseydiniz!',
                'Sen ve kardeşin yarışmaya katıldınız.',
                'Ali bana duygularını anlattık.',
                'Biz o filmi dün izledim.'
              ],
              answer: 1,
              explain: '"Sen ve kardeşin" = SİZ → yüklem "katıldınız" (2. çoğul) tam uyumludur.'
            }
          ]
        },
        {
          id: 't5-l3',
          category: 'Söz Sanatları & Anlam',
          title: '4 Söz Sanatı ve Örtük İletiler (Benzetme, Kişileştirme, Konuşturma, Abartma)',
          duration: '6 dk',
          textRef: 'Dünya ve Zaman & Bu Festival Bir Başka (Uzay Gezisi)',
          remember: 'Yazarlar ve şairler anlatımı renklendirmek ve örtük (satır arası) iletileri güçlendirmek için söz sanatlarından yararlanırlar.',
          sections: [
            {
              heading: '6. Sınıfta Bilmemiz Gereken 4 Temel Söz Sanatı (s. 103)',
              body: '5. Temadaki "Uzay Gezisi" puanlama tablosundan birebir örnekler:',
              table: {
                headers: ['Söz Sanatı', 'Tanımı', 'Ders Kitabından Örnek'],
                rows: [
                  ['Benzetme (Teşbih)', 'Zayıf olan bir varlığı güçlü olana benzetme', '"Gittiğim gezegenin yüzeyi bir paten pisti gibi kaygandı."'],
                  ['Kişileştirme (Teşhis)', 'İnsan dışındaki varlıklara insana özgü özellikler verme', '"Yanından geçerken Satürn bana göz kırptı." • "Afacan aydede yusyuvarlak gülümserken…"'],
                  ['Konuşturma (İntak)', 'İnsan dışındaki varlıkları konuşturma (söz söyletme)', '"Plüton, gezegenlikten çıkarıldığı için çok üzgün olduğunu söyledi."'],
                  ['Abartma (Mübalağa)', 'Bir durumu olduğundan çok büyük veya küçük gösterme', '"Böyle bir uzay gezisinin hayalini binlerce kez kurmuştum."']
                ]
              }
            },
            {
              heading: 'Bilim ve Sanat Terimleri (Terim Anlam)',
              body: '"Dünya ve Zaman" şiirinde geçen "elips, yörünge, eksen, gezegen" sözcükleri astronomi/fen bilimlerine özgü TERİM anlamlı sözcüklerdir. Bir bilim, sanat, spor veya meslek dalına özgü özel anlam taşıyan sözcüklere terim denir.'
            }
          ],
          tip: 'Önemli İpucu: Her KONUŞTURMA sanatında aynı zamanda KİŞİLEŞTİRME vardır; ama her kişileştirmede konuşturma yoktur! (Göz kırpmak = kişileştirme; söz söylemek = konuşturma.)',
          noteTemplate: {
            title: '5. Tema — 4 Söz Sanatı ve Terim Anlam',
            content: '• Benzetme: Yüzeyi paten pisti gibi kaygandı.\n• Kişileştirme: Satürn göz kırptı / Aydede gülümsedi.\n• Konuşturma: Plüton üzgün olduğunu söyledi.\n• Abartma: Hayalini binlerce kez kurmuştum.\n• Terim: Bilim/sanat/spor dalına özel kavram (yörünge, elips, eksen).'
          },
          check: [
            {
              q: '"Gökyüzünde afacan aydede, yusyuvarlak gülümserken…" dizesinde hangi söz sanatı vardır?',
              options: ['Kişileştirme', 'Konuşturma', 'Abartma', 'Karşılaştırma'],
              answer: 0,
              explain: 'Aydedeye insana özgü "afacan olma" ve "gülümseme" özellikleri verilmiştir (kişileştirme).'
            },
            {
              q: '"Plüton, gezegenlikten çıkarıldığı için çok üzgün olduğunu söyledi." cümlesinde öne çıkan söz sanatı hangisidir?',
              options: ['Benzetme', 'Konuşturma', 'Abartma', 'Sayısal veri'],
              answer: 1,
              explain: 'İnsan dışı bir varlık olan Plüton’a söz söyletildiği için konuşturma (intak) sanatı vardır.'
            },
            {
              q: '"Dünya, elips yörüngesinde ve kendi ekseninde döner." cümlesindeki "elips, yörünge, eksen" kelimeleri hangi anlam özelliğini taşır?',
              options: ['Mecaz anlam', 'Terim anlam', 'Deyim', 'Pekiştirme'],
              answer: 1,
              explain: 'Astronomi/fen bilimine özgü kavramlar oldukları için terim anlamlıdır.'
            }
          ]
        },
        {
          id: 't5-l4',
          category: 'Düşünceyi Geliştirme',
          title: '6 Düşünceyi Geliştirme Yolu ve Biyomimetik',
          duration: '6 dk',
          textRef: 'Teknoloji Doğayı Taklit Ediyor & Ön Bilgileri Harekete Geçirme',
          remember: 'Biyomimetik, insanların günlük yaşam problemlerini çözmek için doğadaki canlıların özelliklerinden ilham almasıdır (nilüfer → su tutmayan kumaş, yarasa → radar, yalıçapkını → hızlı tren, termit yuvası → doğal soğutmalı bina).',
          sections: [
            {
              heading: '6 Düşünceyi Geliştirme Yolu Tam Tablosu (s. 89)',
              body: '"Teknoloji Doğayı Taklit Ediyor" metnindeki karar ağacında 6 yolun tamamı yer alır:',
              table: {
                headers: ['Yol (Kısaltma)', 'Nasıl Tanırız?', 'Örnek'],
                rows: [
                  ['Tanımlama (T)', '"... nedir?" sorusuna cevap verir ("...denir / ...dir").', 'Doğadan ilham alarak tasarım yapmaya biyomimetik denir.'],
                  ['Örneklendirme (Ö)', 'Düşünceyi somutlaştırmak için örnekler sıralar.', 'Su tutmayan kumaşlar, hızlı trenler ve radarlar buna örnektir.'],
                  ['Karşılaştırma (K)', 'İki varlığı benzerlik/farklılık yönünden kıyaslar.', 'Yeni yapıştırıcı, eski yapıştırıcılara göre çok daha güçlüdür.'],
                  ['Benzetme (B)', 'Bir varlığı başka bir varlığa benzetir.', 'Hızlı trenin burnu yalıçapkını gagasına benzetilmiştir.'],
                  ['Sayısal Veriler (SV)', 'Sayı, derece, ölçü, yüzde kullanır.', 'Termit yuvasının içi 30,5 °C sıcaklıkta sabit kalır.'],
                  ['Tanık Gösterme (TG)', 'Uzman/tanınan kişinin sözünü alıntılar.', 'Bilim insanı, "Doğa en büyük laboratuvardır." diyor.']
                ]
              }
            }
          ],
          tip: 'Ön Bilgileri Harekete Geçirme Stratejisi: Okumadan önce "Bu konuda ne biliyorum?" diye not al, okuduktan sonra "Yeni ne öğrendim?" diye karşılaştır!',
          noteTemplate: {
            title: '5. Tema — 6 Düşünceyi Geliştirme Yolu',
            content: '1) Tanımlama ("...nedir?")\n2) Örneklendirme\n3) Karşılaştırma\n4) Benzetme\n5) Sayısal Verilerden Yararlanma (30,5 °C, 31.000 m²)\n6) Tanık Gösterme (uzman sözü alıntısı)'
          },
          check: [
            {
              q: '"Termit yuvasının içinin 30,5 °C sıcaklıkta sabit kalması gerekir." cümlesinde hangi düşünceyi geliştirme yolu vardır?',
              options: ['Sayısal verilerden yararlanma', 'Tanık gösterme', 'Tanımlama', 'Konuşturma'],
              answer: 0,
              explain: '30,5 °C ölçüsü sayısal verilerden yararlanma örneğidir.'
            },
            {
              q: '"Doğanın iyi fikirlerini insan kullanımına uyarlama bilimine biyomimetik denir." cümlesinde hangi yol kullanılmıştır?',
              options: ['Karşılaştırma', 'Tanımlama', 'Tanık gösterme', 'Abartma'],
              answer: 1,
              explain: '"Biyomimetik nedir?" sorusuna açık cevap verdiği için tanımlamadır.'
            },
            {
              q: 'Aşağıdaki doğa–teknoloji (biyomimetik) eşleştirmelerinden hangisi metinde geçmektedir?',
              options: [
                'Yarasa – Radar sistemleri',
                'Nilüfer çiçeği – Su tutmayan kumaş',
                'Yalıçapkını kuşu – Hızlı tren tasarımı',
                'Hepsi'
              ],
              answer: 3,
              explain: 'Üç eşleştirmenin tamamı "Teknoloji Doğayı Taklit Ediyor" metninde yer alır.'
            }
          ]
        }
      ]
    },

    /* ======================================================================
       6. TEMA — LİDER RUHLAR (2. Kitap, s. 112–155)
       ====================================================================== */
    {
      id: 't6',
      number: 6,
      book: 2,
      bookLabel: '2. Kitap • 2. Dönem',
      pages: 's. 112–155',
      title: 'Lider Ruhlar',
      subtitle: 'Sümeyye Boyacı, Yunus Emre, Jale İnan ve Piri Reis; çok anlamlılık, benzerlik ifadeleri, noktalama pekiştirme ve 5N1K.',
      texts: [
        { name: 'Avrupa Şampiyonu Dünya İkincisi Sümeyye Boyacı', kind: 'Otobiyografi' },
        { name: 'Yunus Emrem', kind: 'Şiir' },
        { name: 'Tarihimizin Gizli Kahramanları: Jale İnan', kind: 'Dinleme/İzleme' },
        { name: 'Türk Denizcileri – Piri Reis', kind: 'Biyografi / Okuma' },
        { name: 'Masal Babası: Eflatun Cem Güney', kind: 'Serbest Okuma' }
      ],
      keywords: [
        'Çok Anlamlılık', 'Gerçek / Mecaz / Terim', 'Benzerlik İfadeleri',
        'Noktalama Pekiştirme', '5N1K ve Problem Çözme', 'Metin Eleştirme',
        'Biyografi / Otobiyografi', 'Azim ve Kararlılık'
      ],
      lessons: [
        {
          id: 't6-l1',
          category: 'Sözcükte Anlam',
          title: 'Çok Anlamlılık: Gerçek, Mecaz ve Terim Anlam',
          duration: '6 dk',
          textRef: 'Yunus Emrem & Haydi Bitirelim',
          remember: 'Türkçede bir sözcük kullanıldığı cümleye (bağlama) göre birden fazla anlam kazanabilir. Bu özelliğe ÇOK ANLAMLILIK denir.',
          sections: [
            {
              heading: 'Yunus Emrem Şiirinde Bağlama Göre Anlam (s. 125)',
              body: 'Aynı sözcüğün farklı anlamlarını bağlamdan ayırt etmek çok önemlidir:',
              table: {
                headers: ['Kelime', '1. Anlamı', 'Şiirdeki / Bağlamdaki Anlamı'],
                rows: [
                  ['Er', 'Rütbesiz asker / erkek', 'İşini iyi bilen, yetenekli, olgun kimse ("Bir Tek Er’sin Hak yolunda")'],
                  ['Post', 'Tüylü hayvan derisi', 'Makam, mevki ("Pir ne imiş, post ne imiş")'],
                  ['Gönül', 'İstek, arzu', 'Sevgi, düşünüş, anma, hatır duygularının kaynağı'],
                  ['Sıcak', 'Isısı yüksek (Gerçek)', '"Misafirlere karşı çok sıcaktı" → Samimi, içten (Mecaz)']
                ]
              }
            },
            {
              heading: 'Üç Anlam Boyutu Bir Arada',
              body: 'Bir kelimeyi incelerken hangi katmanda kullanıldığına bakarız:',
              points: [
                'Gerçek (Temel) Anlam: Sözcük söylendiğinde akla gelen ilk anlam ("Odanın ışığı yandı.").',
                'Mecaz Anlam: Sözcüğün gerçek anlamından tamamen uzaklaşarak kazandığı yeni anlam ("Yunus Emre çağlara ışık tuttu.").',
                'Terim Anlam: Bilim, sanat, spor veya meslek dalına özgü anlam ("Işık yılı", "fay", "jeolog", "süpernova").'
              ]
            }
          ],
          tip: 'Bir kelimenin gerçek mi mecaz mı olduğunu tek başına bakarak değil, HER ZAMAN cümlenin tamamını (bağlamı) okuyarak belirle!',
          noteTemplate: {
            title: '6. Tema — Çok Anlamlılık (Gerçek–Mecaz–Terim)',
            content: '• Gerçek Anlam: İlk, sözlük anlamı.\n• Mecaz Anlam: Gerçek anlamdan uzaklaşmış yeni anlam ("çağlara ışık tutmak", "sıcak davranmak").\n• Terim Anlam: Bilim/sanat/meslek kavramı (ışık yılı, fay, jeolog, yörünge).\n• Bağlam: Kelimenin cümledeki anlamını belirler (post → makam, er → yetenekli kimse).'
          },
          check: [
            {
              q: '"Bu gezegende yaşayanlar misafirlere karşı çok sıcaktı." cümlesindeki "sıcak" sözcüğü hangi anlamda kullanılmıştır?',
              options: ['Gerçek anlam', 'Mecaz anlam', 'Terim anlam', 'Zıt anlam'],
              answer: 1,
              explain: 'Isı ölçüsü değil "samimi ve güler yüzlü" anlamı taşıdığı için mecaz anlamdadır.'
            },
            {
              q: '"Yunus Emrem" şiirinde geçen "post" sözcüğü aşağıdaki anlamlardan hangisiyle kullanılmıştır?',
              options: ['Tüylü hayvan derisi', 'Makam / mevki', 'Mektup dağıtımı', 'Kıyafet'],
              answer: 1,
              explain: '"Pir ne imiş, post ne imiş" dizesinde post, "makam" anlamında kullanılmıştır.'
            },
            {
              q: '"Işığın uzayda bir yılda aldığı yol" tanımı aşağıdaki bilim terimlerinden hangisine aittir?',
              options: ['Fay', 'Işık yılı', 'Şarj', 'Jeolog'],
              answer: 1,
              explain: '6. Tema "Haydi Bitirelim" etkinliğindeki astronomi terimi "ışık yılı"dır.'
            }
          ]
        },
        {
          id: 't6-l2',
          category: 'Anlatım & Söz Varlığı',
          title: 'Benzerlik İşlevli Söz Varlığı',
          duration: '5 dk',
          textRef: 'Türk Denizcileri – Piri Reis (İbni Sina Etkinliği, s. 146)',
          remember: 'Varlıklar, kişiler veya kavramlar arasındaki benzerlikleri vurgulamak için "gibi, sanki, âdeta, benzer şekilde, tıpkı" gibi benzerlik işlevli söz varlıklarından yararlanırız.',
          sections: [
            {
              heading: 'İbni Sina Metninden Benzerlik İfadeleri',
              body: 'Ders kitabımızın 146. sayfasındaki İbni Sina paragrafı bu ifadelerin kullanımını ustalıkla gösterir:',
              examples: [
                {
                  text: '"200’ü aşkın kitabı, 450’den fazla makalesiyle SANKİ bir yazı makinesidir."',
                  note: '"sanki" sözcüğü üretkenliğini bir yazı makinesine benzetmiştir.'
                },
                {
                  text: '"İbni Sina ÂDETA rakipsiz bir otorite olarak kabul edilir."',
                  note: '"âdeta" (neredeyse/sanki) güçlü benzerlik vurgusu yapar.'
                },
                {
                  text: '"Bir astronom GİBİ gökyüzünü incelemiş… BENZER ŞEKİLDE bir jeologmuş GİBİ kayaçlar hakkında yazılar kaleme almıştır."',
                  note: '"gibi" ve "benzer şekilde" ifadeleri farklı alanlardaki uzmanlığını somutlaştırır.'
                }
              ]
            }
          ],
          tip: 'Doğrusunu Bilelim: "adeta" değil "âdeta" şeklinde düzeltme işaretli (şapkalı) yazılır!',
          noteTemplate: {
            title: '6. Tema — Benzerlik İşlevli Söz Varlığı',
            content: '• Benzerlik ifadeleri: gibi, sanki, âdeta, benzer şekilde, tıpkı, andırır.\n• Yazım notu: "âdeta" şapkalı yazılır.'
          },
          check: [
            {
              q: 'Aşağıdaki cümlelerden hangisinde benzerlik işlevli söz varlığı KULLANILMAMIŞTIR?',
              options: [
                'Sanki bir yazı makinesidir.',
                'Bir astronom gibi gökyüzünü inceledi.',
                'Benzer şekilde kayaçlar hakkında yazılar yazdı.',
                'Eserleri 1960’lı yıllarda müzeye taşındı.'
              ],
              answer: 3,
              explain: 'D seçeneği yalnızca tarihî bir bilgi verir; benzerlik ifadesi içermez.'
            },
            {
              q: '"İbni Sina âdeta rakipsiz bir otoritedir." cümlesinde "âdeta" sözcüğü yerine hangisi getirilebilir?',
              options: ['sanki', 'oysa', 'çünkü', 'fakat'],
              answer: 0,
              explain: '"âdeta" ve "sanki" benzerlik/yakıştırma işleviyle birbirinin yerine kullanılabilir.'
            },
            {
              q: 'Aşağıdaki yazımlardan hangisi TDK’ye göre doğrudur?',
              options: ['adeta', 'âdeta', 'ade-ta', 'adetâ'],
              answer: 1,
              explain: 'TDK Yazım Kılavuzu’na göre "âdeta" şeklinde yazılır.'
            }
          ]
        },
        {
          id: 't6-l3',
          category: 'Noktalama Pekiştirme',
          title: '6. Sınıf Noktalama İşaretleri Genel Tekrarı',
          duration: '6 dk',
          textRef: 'Sümeyye Boyacı (Deniz Feneri Etkinliği, s. 122) & Haydi Bitirelim',
          remember: 'Yıl boyunca öğrendiğimiz 4 ana noktalama işareti (Virgül, İki Nokta, Kısa Çizgi, Eğik Çizgi) 6. Temadaki "Deniz Feneri" etkinliğinde bir arada pekiştirilir.',
          sections: [
            {
              heading: 'Deniz Feneri Noktalama Haritası (s. 122)',
              body: 'Dört temel işareti tek tabloda ayırt edelim:',
              table: {
                headers: ['İşaret', 'Ana Görevi', 'Kitaptaki Örnek'],
                rows: [
                  ['Virgül (,)', 'Ret, kabul, teşvik sözcükleri; sıralama ve alıntı sonu', 'Evet, İdil Biret Türkiye’nin dünyaca ünlü piyanistlerinden biridir.'],
                  ['İki Nokta (:)', 'Açıklama, örnekleme veya liste öncesi; konuşma başı', 'Başarıyla ilgili şu sözü not aldı: "Düşünmek kolay fakat yaşamak güçtür."'],
                  ['Kısa Çizgi (-)', 'Kök, gövde, ek ve hece ayrımı', '"Bilim" kelimesinin kökü ve eki "bil-im" şeklinde gösterilir.'],
                  ['Eğik Çizgi (/)', 'Şiir dizeleri yan yana yazıldığında ayırma', 'Kırmızı gülün alı var / Kolay kolay gelir miydi bir Mustafa Kemal']
                ]
              }
            }
          ],
          tip: 'Şiir dizeleri yan yana yazılınca araya eğik çizgi (/) konur; her dizenin ilk harfi büyük yazılmaya devam eder!',
          noteTemplate: {
            title: '6. Tema — Noktalama Genel Tekrarı',
            content: '• Virgül (,): Evet, Hayır, Peki sonrası; eş görevli sözcükler; tırnaksız alıntı.\n• İki Nokta (:): Açıklama, örnek, liste ve konuşma öncesi.\n• Kısa Çizgi (-): bil-im, bul-, bi-yo-mi-mik-ri.\n• Eğik Çizgi (/): Yan yana şiir dizeleri.'
          },
          check: [
            {
              q: '"Evet ( ) İdil Biret dünyaca ünlü bir piyanisttir." cümlesinde yay ayraç içine hangi işaret gelmelidir?',
              options: ['Virgül (,)', 'İki nokta (:)', 'Eğik çizgi (/)', 'Kısa çizgi (-)'],
              answer: 0,
              explain: 'Ret, kabul ve teşvik bildiren "evet, hayır, peki" gibi sözcüklerden sonra virgül konur.'
            },
            {
              q: '"‘Buluş’ kelimesi ‘bul( )’ kökünden türetilmiştir." cümlesinde paranteze hangi işaret konmalıdır?',
              options: ['Virgül (,)', 'Kısa çizgi (-)', 'İki nokta (:)', 'Nokta (.)'],
              answer: 1,
              explain: 'Fiil kök ve gövdelerini göstermek için kısa çizgi (-) kullanılır: bul-.'
            },
            {
              q: '"Şair şöyle diyor( ) Bir küçük çocukla ( ) Bir küçücük kuş ( ) Arkadaş olmuş." boşluklarına sırasıyla hangileri gelir?',
              options: ['(: ) ( / ) ( / )', '( , ) ( - ) ( - )', '( . ) ( : ) ( , )', '( ! ) ( / ) ( - )'],
              answer: 0,
              explain: 'Alıntı açıklaması öncesi iki nokta (:), yan yana yazılan dizeler arasında eğik çizgi (/) kullanılır.'
            }
          ]
        },
        {
          id: 't6-l4',
          category: 'Üst Düzey Okuma & Türler',
          title: 'Biyografi – Otobiyografi, 5N1K ile Problem Çözme ve Metin Eleştirme',
          duration: '6 dk',
          textRef: 'Sümeyye Boyacı, Jale İnan, Piri Reis & Eflatun Cem Güney',
          remember: '6. Tema, lider ruhlu insanları tanırken onların yaşam öykülerini (biyografi/otobiyografi) incelemeyi, 5N1K ile problem çözmeyi ve metinleri ölçütlerle eleştirmeyi öğretir.',
          sections: [
            {
              heading: 'Biyografi ve Otobiyografi Farkı',
              body: '6. Temada iki yaşam öyküsü türünü yan yana gördük:',
              table: {
                headers: ['Tür', 'Kim Anlatır?', '6. Temadaki Örnek'],
                rows: [
                  ['Otobiyografi', 'Kişi kendi yaşamını 1. kişi ağzıyla ("Ben...") anlatır.', '"Merhaba arkadaşlar. Ben, Sümeyye Boyacı. 2003 yılında Eskişehir’de dünyaya geldim."'],
                  ['Biyografi', 'Ünlü/örnek bir kişinin yaşamı başkası tarafından 3. kişi ağzıyla ("O...") anlatılır.', 'Piri Reis, Jale İnan (Yorgun Herkül), Eflatun Cem Güney ("Masal Babası").']
                ]
              }
            },
            {
              heading: '5N1K, Problem Çözme ve Çoklu Ortam İşlevleri',
              body: 'Eleştirel okur olmak için metni üç açıdan değerlendiririz:',
              points: [
                '5N1K Soruları: Ne? Nerede? Ne zaman? Nasıl? Neden/Niçin? Kim? (Haber ve problem analizinin temeli).',
                'Problem Çözme Adımları: 1) Problemi tanımla 2) Neden ve sonuçlarını incele 3) Birden fazla çözüm üret 4) En uygun çözümü gerekçesiyle seç.',
                'Çoklu Ortam Ögelerinin 3 İşlevi: 1) Tek başına anlam oluşturma 2) Anlamı destekleme (metni görselle güçlendirme) 3) Eş anlam oluşturma (aynı bilgiyi hem yazı hem görselle verme).'
              ]
            }
          ],
          tip: 'Yapıcı Eleştiri: Bir metni eleştirmek sadece kusur bulmak değildir! Hem güçlü yanlarını ("...çünkü ilham verici") hem de geliştirilebilecek yanlarını gerekçesiyle belirtmektir.',
          noteTemplate: {
            title: '6. Tema — Biyografi/Otobiyografi, 5N1K ve Eleştiri',
            content: '• Otobiyografi: Kişinin kendi yaşamını anlatması (1. kişi — Sümeyye Boyacı).\n• Biyografi: Başkasının yaşamını anlatma (3. kişi — Piri Reis, Jale İnan).\n• 5N1K: Ne, Nerede, Ne zaman, Nasıl, Neden, Kim.\n• Çoklu Ortam İşlevleri: Tek başına anlam, Anlamı destekleme, Eş anlam oluşturma.'
          },
          check: [
            {
              q: '"Merhaba arkadaşlar. Ben, Sümeyye Boyacı. 2003 yılında Eskişehir’de dünyaya geldim." metni hangi türdedir?',
              options: ['Otobiyografi', 'Masal', 'Fabl', 'Şiir'],
              answer: 0,
              explain: 'Kişi kendi hayatını kendi ağzından (1. kişi) anlattığı için otobiyografidir.'
            },
            {
              q: 'Aşağıdakilerden hangisi 5N1K sorularından biri DEĞİLDİR?',
              options: ['Nerede?', 'Ne zaman?', 'Kim?', 'Kaç lira?'],
              answer: 3,
              explain: '5N1K: Ne, Nerede, Ne zaman, Nasıl, Neden/Niçin ve Kim sorularından oluşur.'
            },
            {
              q: 'Antalya Perge kazılarında çalışan ve "Yorgun Herkül" heykelinin yurda dönmesi için mücadele eden arkeologumuz kimdir?',
              options: ['Jale İnan', 'Sümeyye Boyacı', 'Sabiha Gökçen', 'İdil Biret'],
              answer: 0,
              explain: '6. Temadaki "Tarihimizin Gizli Kahramanları" içeriği ünlü arkeolog Prof. Dr. Jale İnan’ı anlatır.'
            }
          ]
        }
      ]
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

    // 3. Kısaltma Ek Makinesi (5. Tema, s. 84)
    abbreviations: [
      { abbr: 'TDK', full: 'Türk Dil Kurumu', kind: 'Büyük harfli (tek tek okunan)', rule: 'Son harf "ke" okunur.', options: ["TDK'den", "TDK'dan", "TDK'nın"], correct: "TDK'den" },
      { abbr: 'TRT', full: 'Türkiye Radyo ve Televizyon Kurumu', kind: 'Büyük harfli (tek tek okunan)', rule: 'Son harf "te" okunur.', options: ["TRT'de", "TRT'da", "TRT'a"], correct: "TRT'de" },
      { abbr: 'TTK', full: 'Türk Tarih Kurumu', kind: 'Büyük harfli (tek tek okunan)', rule: 'Son harf "ke" okunur.', options: ["TTK'nin", "TTK'nun", "TTK'na"], correct: "TTK'nin" },
      { abbr: 'THY', full: 'Türk Hava Yolları', kind: 'Büyük harfli (tek tek okunan)', rule: 'Son harf "ye" okunur.', options: ["THY'de", "THY'da", "THY'nın"], correct: "THY'de" },
      { abbr: 'ASELSAN', full: 'Askerî Elektronik Sanayi', kind: 'Kelime gibi okunan kısaltma', rule: 'Kısaltmanın okunuşu (ASELSAN) esas alınır.', options: ["ASELSAN'ın", "ASELSAN'nin", "ASELSAN'de"], correct: "ASELSAN'ın" },
      { abbr: 'NATO', full: 'Kuzey Atlantik Antlaşması Örgütü', kind: 'Kelime gibi okunan kısaltma', rule: 'Kelime gibi (NATO) okunur.', options: ["NATO'dan", "NATO'den", "NATO'ya"], correct: "NATO'dan" },
      { abbr: 'UNESCO', full: 'BM Eğitim, Bilim ve Kültür Örgütü', kind: 'Kelime gibi okunan kısaltma', rule: 'Kelime gibi (YUNESKO) okunur.', options: ["UNESCO'ya", "UNESCO'ye", "UNESCO'den"], correct: "UNESCO'ya" },
      { abbr: 'kg', full: 'kilogram', kind: 'Küçük harfli kısaltma', rule: 'Açılım (kilogram) esas alınır.', options: ["kg'dan", "kg'den", "kg'yi"], correct: "kg'dan" },
      { abbr: 'cm', full: 'santimetre', kind: 'Küçük harfli kısaltma', rule: 'Açılım (santimetre) esas alınır.', options: ["cm'yi", "cm'ı", "cm'dan"], correct: "cm'yi" },
      { abbr: 'mm', full: 'milimetre', kind: 'Küçük harfli kısaltma', rule: 'Açılım (milimetre) esas alınır.', options: ["mm'den", "mm'dan", "mm'yı"], correct: "mm'den" }
    ],

    // 4. Söz Sanatları & Düşünceyi Geliştirme Analizörü
    rhetoricCards: [
      { group: 'sanat', tag: 'Benzetme', sentence: 'Gittiğim gezegenin yüzeyi bir paten pisti gibi kaygandı.', clue: '"gibi" edatıyla gezegenin yüzeyi paten pistine benzetilmiş.' },
      { group: 'sanat', tag: 'Benzetme', sentence: 'Bir ordu gibi çıkar o tek asker Samsun’a…', clue: 'Mustafa Kemal Paşa bir orduya benzetilmiştir.' },
      { group: 'sanat', tag: 'Kişileştirme', sentence: 'Yanından geçerken Satürn bana göz kırptı.', clue: 'İnsana özgü "göz kırpmak" özelliği Satürn gezegenine verilmiştir.' },
      { group: 'sanat', tag: 'Kişileştirme', sentence: 'Gökyüzünde afacan aydede, yusyuvarlak gülümserken…', clue: 'Ay’a "afacan" ve "gülümsemek" gibi insan özellikleri yüklenmiştir.' },
      { group: 'sanat', tag: 'Konuşturma', sentence: 'Plüton, gezegenlikten çıkarıldığı için çok üzgün olduğunu söyledi.', clue: 'İnsan dışındaki Plüton gezegeni konuşturulmuştur.' },
      { group: 'sanat', tag: 'Abartma', sentence: 'Salondaki koltukların yerlerini bir milyonuncu kez değiştirirken seslendi.', clue: 'Koltuk değiştirme sayısı gerçekleşemeyecek kadar büyütülmüştür.' },
      { group: 'sanat', tag: 'Abartma', sentence: 'Böyle bir uzay gezisinin hayalini binlerce kez kurmuştum.', clue: 'Hayal kurma sayısı abartılarak duygusal etki artırılmıştır.' },

      { group: 'dusunce', tag: 'Tanımlama', sentence: 'Ben dili, kişinin karşılaştığı durum karşısında hissettiği duygu ve düşüncelerini ifade etmesidir.', clue: '"Ben dili nedir?" sorusuna açık cevap vermiştir.' },
      { group: 'dusunce', tag: 'Karşılaştırma', sentence: 'İspanya’nın nüfusu, Norveç’in nüfusundan daha fazladır.', clue: 'İki ülkenin nüfusları "daha fazla" ifadesiyle kıyaslanmıştır.' },
      { group: 'dusunce', tag: 'Örneklendirme', sentence: 'Paletler, hızlı trenler ve su tutmayan kumaşlar doğadan esinlenerek üretilmiştir.', clue: 'Biyomimetik düşüncesi somut ürün örnekleriyle desteklenmiştir.' },
      { group: 'dusunce', tag: 'Sayısal Veriler', sentence: 'Keops Piramidi, 130 metre uzunluğa ve 5 milyon tonluk ağırlığa sahiptir.', clue: '130 metre ve 5 milyon ton gibi kesin sayısal ölçüler kullanılmıştır.' },
      { group: 'dusunce', tag: 'Tanık Gösterme', sentence: 'Atatürk, "Dünyada her şey için en gerçek yol gösterici ilimdir, fendir." diyerek bilimi vurgular.', clue: 'Önemli bir liderin sözü doğrudan alıntılanarak inandırıcılık sağlanmıştır.' },
      { group: 'dusunce', tag: 'Benzetme', sentence: 'Hızlı trenlerin ön kısmı yalıçapkını kuşunun gagasına benzetilerek tasarlanmıştır.', clue: 'Tren tasarımı kuş gagasına benzetilerek somutlaştırılmıştır.' }
    ]
  };

  /* ==========================================================================
     4 ETKİLEŞİMLİ OYUN VERİLERİ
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
