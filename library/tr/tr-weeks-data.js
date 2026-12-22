/**
 * ASIES — 6. Sınıf Türkçe 36 Haftalık Kelime Seyyahı Yol Haritası Verileri (tr-weeks-data.js)
 * Kaynak: MEB 2025/2026 TYMM 6. Sınıf Türkçe Ders Kitabı 1. Kitap (Hafta 1–18) ve 2. Kitap (Hafta 19–36)
 * Yapı: 6 Tema × 6 Hafta = 36 Hafta • Her haftada mikro konu özeti + 4 soruluk kilit açma mini testi (144 soru)
 */
(function (global) {
  'use strict';

  const THEME_SEALS = [
    { themeId: 't1', themeNumber: 1, sealWeek: 6, term: 1, name: 'Dilimizin Zenginliği Mührü', short: 'Dil Mührü', motto: 'Kelimelerin izinde ilk mühür kazanıldı!' },
    { themeId: 't2', themeNumber: 2, sealWeek: 12, term: 1, name: 'Bağımsızlık Yolu Mührü', short: 'Bağımsızlık Mührü', motto: 'Vatan ve özgürlük bilinciyle ikinci mühür!' },
    { themeId: 't3', themeNumber: 3, sealWeek: 18, term: 1, name: 'Farklı Dünyalar Mührü', short: 'Dünya Kâşifi Mührü', motto: '7 ses olayı ve 1. dönem zaferle tamamlandı!' },
    { themeId: 't4', themeNumber: 4, sealWeek: 24, term: 2, name: 'İletişim ve Empati Mührü', short: 'İletişim Mührü', motto: 'Ben dili ve etkili iletişimle dördüncü mühür!' },
    { themeId: 't5', themeNumber: 5, sealWeek: 30, term: 2, name: 'Bilim ve Teknoloji Mührü', short: 'Bilim Mührü', motto: 'Biyomimetik ve yazım kurallarında ustalık!' },
    { themeId: 't6', themeNumber: 6, sealWeek: 36, term: 2, name: 'Lider Ruhlar Mührü', short: 'Baş Bilge Mührü', motto: '36 haftalık yolculuk tamamlandı: Türkçe Baş Bilgesi!' }
  ];

  const WEEKS = [
    /* ========================================================================
       1. DÖNEM — 1. KİTAP — 1. TEMA: DİLİMİZİN ZENGİNLİĞİ (Hafta 1–6)
       ======================================================================== */
    {
      week: 1, term: 1, book: 1, themeId: 't1', themeNumber: 1, themeTitle: 'Dilimizin Zenginliği',
      title: 'Kelime Seyyahı: Tahmin Stratejisi ve Sözlük Kültürü',
      textRef: '1. Kitap, s. 10–17 • Bir Kelime Seyyahı',
      duration: '6 dk',
      focus: 'Tahmin etme stratejisi, sözlük sevgisi ve Kaşgarlı Mahmut',
      remember: 'Tahmin etme stratejisi; bir metnin başlığı, görselleri ve metindeki ipuçlarını kullanarak ilerleyen bölümlerde neler olacağını gerekçesiyle öngörmektir.',
      points: [
        'Kaşgarlı Mahmut, Türk boylarını gezerek Türkçenin ilk sözlüğü Dîvânu Lugâti’t-Türk’ü yazmış ve 7500 kelimeyi kayıt altına almıştır.',
        'Metinde genç Mahmut, ayakla topa vurularak oynanan "tepük" oyununun adının "tepmek" fiilinden türediğini keşfeder.',
        'Okuma öncesinde başlık ve görsellere bakmak, okuma sırasında duraklayıp tahmin yürütmek anlamayı derinleştirir.'
      ],
      examples: [
        'İpucu: Mahmut topa vurmadan durup "Neden başka bir şey değil de tepük?" diye düşünür → Tahmin: Kelimenin kökenini bulacaktır.',
        'Söz Varlığı: seyyah (gezgin), avlu (etrafı duvarla çevrili açık alan), hazine (değerli şeylerin saklandığı yer).'
      ],
      tip: 'Doğrusunu Bilelim (s. 15): Metnin özgün basımında geçen "İslâmiyet" günümüz TDK yazımında "İslamiyet" şeklinde düzeltme işaretsiz yazılır.',
      quiz: [
        { q: 'Kaşgarlı Mahmut’un Türk boylarını dolaşarak yazdığı ilk Türkçe sözlük hangisidir?', options: ['Dîvânu Lugâti’t-Türk', 'Kitâb-ı Bahriye', 'Orhun Yazıtları', 'Mesnevi'], answer: 0, hint: '1. Kitap s. 12 giriş paragrafını hatırla.', explain: 'Kaşgarlı Mahmut’un 7500 kelimelik eseri Dîvânu Lugâti’t-Türk’tür.' },
        { q: '"Bir Kelime Seyyahı" metninde "tepük" oyununun adı hangi fiilden gelmektedir?', options: ['Koşmak', 'Tepmek', 'Tutmak', 'Atmak'], answer: 1, hint: 'Topa ayakla vurma eylemini düşün.', explain: 'Topa ayakla vurup tepildiği için "tepmek" fiilinden "tepük" adı türetilmiştir.' },
        { q: 'Okuma sırasında metindeki ipuçlarından yola çıkarak sonraki olayları gerekçesiyle öngörmeye ne denir?', options: ['Özetleme', 'Tahmin etme stratejisi', 'Ses benzeşmesi', 'Kısaltma'], answer: 1, hint: 'Metnin ilerisini önceden kestirme yöntemidir.', explain: 'İpuçlarına dayanarak metnin devamını öngörmek tahmin etme stratejisidir.' },
        { q: 'Aşağıdakilerden hangisi "seyyah" kelimesinin anlamıdır?', options: ['Gezmek ve tanımak amacıyla yolculuğa çıkan gezgin', 'Kütüphane yöneticisi', 'Şiir yazan kişi', 'Hükümdar'], answer: 0, hint: '"Seyahat" sözcüğüyle aynı köktendir.', explain: 'Seyyah; gezen, dolaşan, gezgin kimse demektir.' }
      ]
    },
    {
      week: 2, term: 1, book: 1, themeId: 't1', themeNumber: 1, themeTitle: 'Dilimizin Zenginliği',
      title: 'Akıcı Okuma, Anahtar Kelime ve Virgülün İlk Görevleri',
      textRef: '1. Kitap, s. 18–23 • Bir Kelime Seyyahı (Etkinlikler)',
      duration: '6 dk',
      focus: 'Akıcı okuma, tekerlemeler, anahtar kelime ve virgül (1. bölüm)',
      remember: 'Virgül (,), eş görevli sözcükleri, sıralı cümleleri, ret/kabul sözcüklerini ayırır ve özneden sonra anlam karışıklığını önler.',
      points: [
        'Akıcı okuma için göz egzersizleri, diyafram nefesi ve tekerlemeler ("Ekmeği ekmekçiye ver, bir ekmek de üste ver.") düzenli uygulanır.',
        'Eş görevli sözcüklerde virgül: "Umduk, bekledik, düşündük."',
        'Sıralı cümlelerde virgül: "Her gün sabah erken kalkar, kahvaltısını yapardı."',
        'Ret, kabul ve teşvik bildiren sözcüklerden sonra virgül: "Evet, dersler başlıyor." / "Peki, siz ne düşünürsünüz?"'
      ],
      examples: [
        'Özneden sonra anlam karışıklığını önleme: "O, Türkçenin zenginliklerini bilen biriydi."',
        'Anahtar kelime: Bir metnin konusunu ve ana mesajını taşıyan temel sözcüktür.'
      ],
      tip: 'Okurken fısıldamadan, dik oturarak ve noktalama işaretlerine uygun duraklayarak okumak okuma hızını ve anlamayı artırır.',
      quiz: [
        { q: '"Evet, dersler başlıyor." cümlesinde virgülün görevi nedir?', options: ['Sıralı cümle ayırmak', 'Kabul/onay bildiren sözcükten sonra konmak', 'Alıntı cümlesini bitirmek', 'Sayıları ayırmak'], answer: 1, hint: '"Evet, hayır, peki" gibi sözcüklerin grubunu düşün.', explain: 'Ret, kabul ve teşvik sözcüklerinden sonra virgül konur.' },
        { q: '"Her gün sabah erken kalkar, kahvaltısını yapardı." cümlesinde virgül niçin kullanılmıştır?', options: ['Sıralı cümleleri ayırmak için', 'Hitap belirtmek için', 'Soru sormak için', 'Örnek vermek için'], answer: 0, hint: '"kalkar" ve "yapardı" iki ayrı yargıdır.', explain: 'İki yüklemli sıralı cümleleri birbirinden ayırmak için virgül kullanılmıştır.' },
        { q: 'Tekerleme çalışmalarında öncelikle hangisine dikkat edilmelidir?', options: ['Soluk almadan bitirmeye', 'Hızlı değil önce doğru ve net söylemeye', 'Fısıldayarak okumaya', 'Heceleri atlamaya'], answer: 1, hint: '1. Kitap s. 21 tekerleme uyarı kutusunu hatırla.', explain: 'Tekerlemeler önce doğru, yüksek ve net biçimde söylenmelidir.' },
        { q: '"Umduk, bekledik, düşündük." cümlesinde virgül hangi görevdedir?', options: ['Eş görevli sözcükleri/sıralı yüklemleri ayırmak', 'Kısaltma göstermek', 'Konuşma başlatmak', 'Tarih belirtmek'], answer: 0, hint: 'Arka arkaya sıralanan aynı görevdeki öğelere bak.', explain: 'Aynı görevdeki sıralı sözcükler virgülle ayrılmıştır.' }
      ]
    },
    {
      week: 3, term: 1, book: 1, themeId: 't1', themeNumber: 1, themeTitle: 'Dilimizin Zenginliği',
      title: 'Türkçenin Beyliği, Türkçe Karşılıklar ve Alıntıda Virgül',
      textRef: '1. Kitap, s. 24–33 • Türkçenin Beyliği',
      duration: '6 dk',
      focus: 'Karamanoğlu Mehmet Bey, yabancı sözcüklere Türkçe karşılıklar ve alıntıda virgül',
      remember: 'Karamanoğlu Mehmet Bey 1277’de "Bugünden sonra divanda, dergâhta, bârgâhta, mecliste ve meydanda Türkçeden başka dil kullanılmayacaktır." diyerek Türkçeyi resmî dil ilan etmiştir.',
      points: [
        'Yabancı sözcüklerin yerine TDK karşılıklarını kullanırız: fotokopi → tıpkıçekim, drone → uçangöz, mouse → fare, star → yıldız.',
        'Tırnak içinde olmayan alıntı cümlesinden sonra virgül konur: "Atatürk, Türk dili dillerin en zenginlerindendir, dedi."',
        'Konuşma çizgisinden sonraki alıntı cümlenin bitimine virgül konur: "— Türkçenin en uzun kelimesi nedir, diye sordu."',
        'Edebî eserlerde konuşmadan önceki ifadenin sonuna virgül konur: "Öğrencisine, — Dil her kapıyı açar, dedi."'
      ],
      examples: [
        'Doğru tercih: "Notların fotokopisi" yerine "Notların tıpkıçekimi".',
        'Doğru noktalama: "Türkçe dersini severim, demiş."'
      ],
      tip: 'Dilimizi yabancı sözcük istilasından korumanın en etkili yolu günlük konuşmada ve yazıda Türkçe karşılıkları severek kullanmaktır.',
      quiz: [
        { q: '13 Mayıs 1277’de Türkçeyi resmî dil ilan eden ferman kime aittir?', options: ['Kaşgarlı Mahmut', 'Karamanoğlu Mehmet Bey', 'Piri Reis', 'Yunus Emre'], answer: 1, hint: '"Türkçenin Beyliği" metnini hatırla.', explain: 'Ferman Karamanoğlu Mehmet Bey tarafından yayımlanmıştır.' },
        { q: '"Drone" ve "fotokopi" sözcüklerinin Türkçe karşılıkları sırasıyla hangisidir?', options: ['Fare – Yıldız', 'Uçangöz – Tıpkıçekim', 'Özçekim – Bağlantı', 'Yerleşke – Belge'], answer: 1, hint: '1. Kitap s. 31 "Dilimiz Türkçe" yarışmasını düşün.', explain: 'Drone → uçangöz, fotokopi → tıpkıçekim olarak Türkçeleştirilmiştir.' },
        { q: '"— Bilmecenin cevabını buldun mu, dedi." cümlesinde virgülün görevi nedir?', options: ['Eş görevli sözcükleri ayırmak', 'Konuşma çizgisinden sonraki alıntı cümlenin bitimine konmak', 'Ret/kabul bildirmek', 'Örnek sıralamak'], answer: 1, hint: 'Konuşma çizgisiyle başlayan alıntının sonuna bak.', explain: 'Konuşma çizgisinden sonraki alıntı cümlelerin bitiminde virgül kullanılır.' },
        { q: '"Bu deyimin hikâyesini merak ediyorum, demiş." cümlesinde virgül neden konmuştur?', options: ['Tırnak içinde olmayan alıntı cümlesinden sonra geldiği için', 'Özne olduğu için', 'Zaman bildirdiği için', 'Sayı ayırdığı için'], answer: 0, hint: 'Tırnak işareti kullanılmadan aktarılan bir söz var.', explain: 'Tırnak içine alınmayan alıntı cümlelerin sonuna virgül konur.' }
      ]
    },
    {
      week: 4, term: 1, book: 1, themeId: 't1', themeNumber: 1, themeTitle: 'Dilimizin Zenginliği',
      title: 'Açıklayıcı Metin Yapısı (Tanıtım – Açıklama – Sonuç)',
      textRef: '1. Kitap, s. 34–41 • Karagöz, Gözü Boynuz İle İzi Yaldız, Tonyukuk Yazıtı',
      duration: '7 dk',
      focus: 'Açıklayıcı metnin 3 bölümü, kavram haritası ve bilgi düzenleme',
      remember: 'Açıklayıcı metinler bir konuda bilgi vermek, bir işin nasıl yapıldığını göstermek veya neden önemli olduğunu anlatmak için yazılır ve 3 bölümden oluşur: Tanıtım, Açıklama/Detaylandırma ve Sonuç.',
      points: [
        'Tanıtım: Konu genel hatlarıyla tanıtılır, temel bilgiler sunulur.',
        'Açıklama / Detaylandırma: Konu örneklerle, alt başlıklarla ve ayrıntılarla derinleştirilir (ör. salyangoz kabuğu "kavkı", kaplumbağa kabuğu "bağa").',
        'Sonuç: Ana fikir özetlenir ve en önemli noktalar okuyucuya hatırlatılır.',
        'Tonyukuk (720), Kül Tigin (732) ve Bilge Kağan (735) Yazıtları, Türk tarihinin ilk yazılı eserleri olan Orhun Yazıtları’nı oluşturur.'
      ],
      examples: [
        'Ders kitapları, ansiklopediler, kullanma kılavuzları ve haber metinleri açıklayıcı metin yapısındadır.',
        'Önemli bilgileri tablo veya kavram haritasına dökmek kalıcı öğrenme sağlar.'
      ],
      tip: 'Bir metni incelerken şu 3 soruyu sor: 1) Ne tanıtılıyor? 2) Hangi örneklerle detaylandırılıyor? 3) Sonuçta hangi ana fikir özetleniyor?',
      quiz: [
        { q: 'Açıklayıcı bir metnin 3 temel bölümü hangi seçenekte doğru sıralanmıştır?', options: ['Serim – Düğüm – Çözüm', 'Tanıtım – Açıklama/Detaylandırma – Sonuç', 'Başlık – Dörtlük – İmza', 'Soru – Yanıt – Not'], answer: 1, hint: '1. Kitap s. 35 şemasını hatırla.', explain: 'Açıklayıcı metinler Tanıtım, Açıklama/Detaylandırma ve Sonuç bölümlerinden oluşur.' },
        { q: '"Gözü Boynuz İle İzi Yaldız" metnine göre kaplumbağa kabuğunun Türkçe adı nedir?', options: ['Kavkı', 'Bağa', 'Koza', 'Kitin'], answer: 1, hint: 'Hayvanın kendi adının son hecesinde saklı!', explain: 'Kaplumbağa ve kurbağa kabuğuna "bağa", salyangoz kabuğuna "kavkı" denir.' },
        { q: 'Tonyukuk, Kül Tigin ve Bilge Kağan Yazıtlarının ortak adı nedir?', options: ['Orhun Yazıtları', 'Karagöz Perdesi', 'Hiyeroglifler', 'Divanlar'], answer: 0, hint: '1. Kitap s. 40 metnini hatırla.', explain: 'Bu üç anıt Türk tarihinin ilk yazılı belgeleri olan Orhun Yazıtları’nı oluşturur.' },
        { q: 'Açıklayıcı metinde ana fikrin özetlenip önemli noktaların hatırlatıldığı bölüm hangisidir?', options: ['Tanıtım', 'Detaylandırma', 'Sonuç', 'Düğüm'], answer: 2, hint: 'Metnin kapanış bölümüdür.', explain: 'Sonuç bölümünde ana fikir özetlenir ve vurgulanan noktalar hatırlatılır.' }
      ]
    },
    {
      week: 5, term: 1, book: 1, themeId: 't1', themeNumber: 1, themeTitle: 'Dilimizin Zenginliği',
      title: 'Şiirde Dize, Dörtlük ve Ahenk Unsurları',
      textRef: '1. Kitap, s. 42–49 • Türküz, Türkçe Konuşuruz',
      duration: '5 dk',
      focus: 'Dize (mısra), dörtlük, tekrarlanan dizeler ve şiirde ahenk',
      remember: 'Şiirin her bir satırına DİZE (mısra), dört dizelik bölümlerden oluşan şiir birimlerine ise DÖRTLÜK denir.',
      points: [
        '"Türküz, Türkçe Konuşuruz" şiiri 8 dörtlükten ve toplam 32 dizeden oluşur.',
        'Her dörtlüğün sonunda tekrarlanan "Türküz, Türkçe konuşuruz." dizesi ve dize sonlarındaki ses benzerlikleri şiire ahenk (uyum) kazandırır.',
        'Şiirde kelimeler mecazlı ve duygusal çağrışımlarla kullanılır: "Türkçem, benim ses bayrağım", "Yurdun tapusu dilimiz".'
      ],
      examples: [
        'Ahenk örneği: "Türkçem, Dertli’nin sazında / Parlar her atasözünde / Yunus Emre’nin izinde / Türküz, Türkçe konuşuruz."',
        'Doğrusunu Bilelim: "ata sözü" değil, bitişik olarak "atasözü" yazılır.'
      ],
      tip: 'Şiiri sesli okurken duyguya uygun vurgu ve tonlama yapmak dinleyiciye şiirin ritmini hissettirir.',
      quiz: [
        { q: 'Şiirin her bir satırına ne ad verilir?', options: ['Dörtlük', 'Dize (mısra)', 'Paragraf', 'Bölüm'], answer: 1, hint: '1. Kitap s. 45 "Hatırlayalım" kutusunu düşün.', explain: 'Şiirin her bir satırına dize (mısra) denir.' },
        { q: '8 dörtlükten oluşan "Türküz, Türkçe Konuşuruz" şiirinde toplam kaç dize vardır?', options: ['16', '24', '32', '40'], answer: 2, hint: 'Her dörtlükte 4 dize bulunur.', explain: '8 × 4 = 32 dize vardır.' },
        { q: '"Türkçem, benim ses bayrağım" dizesinde dilimiz neye benzetilmiştir?', options: ['Denize', 'Bayrağa', 'Yıldıza', 'Ormana'], answer: 1, hint: 'Milletin bağımsızlığını simgeleyen sembolü ara.', explain: 'Türkçe, bağımsızlığın ve kimliğin simgesi olan bayrağa benzetilmiştir.' },
        { q: 'Aşağıdakilerden hangisi şiirde ahengi (ritmi) sağlayan unsurlardan biridir?', options: ['Dize sonlarındaki ses benzerlikleri ve tekrarlanan dizeler', 'Sayfa numaraları', 'Dipnotlar', 'Kısaltmalar'], answer: 0, hint: 'Şiiri düz yazıdan ayıran kulağa hoş gelen uyumu düşün.', explain: 'Ses benzerlikleri, ritim ve tekrarlanan dizeler şiire ahenk kazandırır.' }
      ]
    },
    {
      week: 6, term: 1, book: 1, themeId: 't1', themeNumber: 1, themeTitle: 'Dilimizin Zenginliği', isSealWeek: true,
      title: '1. Tema Finali: Söz Varlığı ve de / ki / mi Yazım Labirenti',
      textRef: '1. Kitap, s. 50–65 • TDK Sunar (Kaşık), Azerbaycan–Türkiye & Haydi Bitirelim',
      duration: '7 dk',
      focus: 'Atasözü–deyim, kalıp ifadeler, de / ki / mi yazımı ve 1. Tema Mührü',
      remember: 'Bağlaç "da/de" ve soru eki "mı/mi/mu/mü" daima AYRI yazılır. Kalıplaşmış "sanki, oysaki, mademki, belki, hâlbuki, çünkü, meğerki" (SOMBaHÇeM) sözcükleri ise BİTİŞİK yazılır.',
      points: [
        'Atasözleri öğüt ve yargı bildirir ("Ev alma, komşu al.", "Mart kapıdan baktırır; kazma, kürek yaktırır."); deyimler durumu etkili anlatır ("kaşıkla verip kepçeyle geri almak").',
        'İlgi zamiri "-ki" bitişik yazılır: "Pamuk’un tüyleri beyaz, Zeytin’inki simsiyah."',
        'Soru eki "mı/mi" pekiştirme veya zaman anlamı katsa da her zaman ayrıdır: "Tavsiye ettiğim kitabı okudun mu?", "Elime kalemi aldım mı…"'
      ],
      examples: [
        'Yanlış: "Oysa ki çok çalıştım." → Doğru: "Oysaki çok çalıştım."',
        'Yanlış: "Bin bilsende danış." → Doğru: "Bin bilsen de bir bilene danış."'
      ],
      tip: 'Bu haftanın testinde en az 3 doğru yaparak "Dilimizin Zenginliği Mührü"nü kazan ve 2. Temaya (7. Hafta) geç!',
      quiz: [
        { q: 'Aşağıdaki cümlelerden hangisinde yazım yanlışı YOKTUR?', options: ['Tavsiye ettiğim kitabı okudunmu?', 'Oysa ki bütün yaz hazırlanmıştım.', 'Uyusun da büyüsün ninni.', 'Bin bilsende bir bilene danış.'], answer: 2, hint: '1. Kitap s. 65 yazım labirentini hatırla.', explain: '"Uyusun da büyüsün" cümlesinde bağlaç "da" ayrı yazıldığı için doğrudur.' },
        { q: '"Pamuk’un tüyleri bembeyaz, Zeytin’in ki simsiyah." cümlesindeki yanlış nasıl düzeltilir?', options: ['Zeytin’inki', 'Zeytin inki', 'Zeytinin ki', 'Zeytin’in de'], answer: 0, hint: 'İlgi zamiri olan "-ki" önceki sözcüğe bitişik yazılır.', explain: 'İlgi zamiri "-ki" bitişik yazılır: Zeytin’inki.' },
        { q: 'Aşağıdakilerden hangisi bir ATASÖZÜDÜR?', options: ['Göz göze gelmek', 'Aklınla bin yaşa', 'Komşu komşunun külüne muhtaçtır.', 'Kırk yıl düşünsem aklıma gelmez'], answer: 2, hint: 'Genel kural ve öğüt bildiren tam cümleyi bul.', explain: '"Komşu komşunun külüne muhtaçtır." bir atasözüdür.' },
        { q: '"Elime kalemi aldım mı beni kimse tutamaz!" cümlesindeki "mı"nın yazımı hakkında hangisi doğrudur?', options: ['Bitişik yazılmalıydı.', 'Doğru yazılmıştır; soru eki farklı anlam katsa da daima ayrı yazılır.', 'Kesme işareti almalıydı.', 'Büyük harfle başlamalıydı.'], answer: 1, hint: 'mı/mi/mu/mü kuralını hatırla.', explain: '"mı/mi" eki soru dışında zaman/koşul anlamı katsa da her zaman ayrı yazılır.' }
      ]
    },

    /* ========================================================================
       1. DÖNEM — 1. KİTAP — 2. TEMA: BAĞIMSIZLIK YOLU (Hafta 7–12)
       ======================================================================== */
    {
      week: 7, term: 1, book: 1, themeId: 't2', themeNumber: 2, themeTitle: 'Bağımsızlık Yolu',
      title: 'Millî Mücadele Ruhu ve Hikâye Unsurları',
      textRef: '1. Kitap, s. 66–75 • Cepheye Koşan At',
      duration: '6 dk',
      focus: 'Şahıs ve varlık kadrosu, yer (mekân), zaman ve olay örgüsü zinciri',
      remember: 'Öyküleyici metinler dört temel hikâye unsurunun birbirine bağlanmasıyla oluşur: Olay Örgüsü, Şahıs ve Varlık Kadrosu, Yer (Mekân) ve Zaman.',
      points: [
        'Şahıs ve Varlık Kadrosu: Ahmet, kısrağı Gülcemâl, subay, köylüler, bastonunu veren ihtiyar ana.',
        'Yer (Mekân): Kırıkkale – Bedesten Köyü, ahır ve köy meydanı.',
        'Zaman: 10 Ağustos 1921 (Millî Mücadele ve Tekâlif-i Millîye Emirleri dönemi).',
        'Olay Örgüsü: Olaylar bir zincirin halkaları gibi neden–sonuç sırasıyla ilerler.'
      ],
      examples: [
        'Söz Varlığı: kaşağı (at tüyü tarama aracı), tımar etmek (at bakımı yapmak), muvaffak olmak (başarılı olmak), bakraç (kulplu küçük kova).',
        'Tema Değeri: Vatan sevgisi, birlik beraberlik ve fedakârlık.'
      ],
      tip: 'Hikâyede bir unsur (örneğin zaman veya yer) değişirse olay örgüsü de tamamen farklı gelişir!',
      quiz: [
        { q: '"10 Ağustos 1921, Kırıkkale Bedesten Köyü’nde…" ifadesi hikâyenin hangi iki unsurunu verir?', options: ['Olay ve başlık', 'Zaman ve yer (mekân)', 'Ana fikir ve konu', 'Kök ve ek'], answer: 1, hint: 'Tarih neyi, köy adı neyi bildirir?', explain: '10 Ağustos 1921 zamanı, Kırıkkale Bedesten Köyü ise yer unsurunu verir.' },
        { q: '"Cepheye Koşan At" metninde geçen "muvaffak olmak" ifadesinin anlamı nedir?', options: ['Yorulmak', 'Başarılı olmak', 'Geri dönmek', 'Beklemek'], answer: 1, hint: 'Subayın "Göreceksiniz … olacağız!" sözünü hatırla.', explain: 'Muvaffak olmak, başarmak / başarılı olmak demektir.' },
        { q: 'At ve benzeri hayvanların tüylerini tarayıp temizlemeye yarayan araca ne ad verilir?', options: ['Bakraç', 'Kaşağı', 'Burç', 'Avlu'], answer: 1, hint: 'Ahmet’in ahır kapısından alıp Gülcemâl’i taradığı aleti hatırla.', explain: 'Hayvanları tımar etmek için kullanılan dişli araca kaşağı denir.' },
        { q: 'Aşağıdakilerden hangisi 4 temel hikâye unsurundan biri DEĞİLDİR?', options: ['Şahıs ve varlık kadrosu', 'Yer (mekân)', 'Zaman', 'Kaynakça'], answer: 3, hint: 'Öyküde olan biteni kuran 4 öğeyi say.', explain: 'Hikâye unsurları olay örgüsü, kişi/varlık kadrosu, yer ve zamandır; kaynakça değildir.' }
      ]
    },
    {
      week: 8, term: 1, book: 1, themeId: 't2', themeNumber: 2, themeTitle: 'Bağımsızlık Yolu',
      title: 'Kök Kavramı ve Vatan Şiirinde Derin Anlam',
      textRef: '1. Kitap, s. 76–83 • Cepheye Koşan At & Vatan',
      duration: '6 dk',
      focus: 'İsim kökü, fiil kökü, kelime ailesi, yüzey ve derin anlam',
      remember: 'Bir sözcüğün ek almamış, anlamlı en küçük parçasına KÖK denir. Kök ile sözcüğün tamamı arasında mutlaka anlam bağı bulunmalıdır.',
      points: [
        'İsim Kökü: "-mak/-mek" mastar ekini alamayan kökler (kitap, vatan, bayrak, düş).',
        'Fiil Kökü: "-mak/-mek" mastar ekini alabilen kökler (duy-, ol-, bil-, sev-, koş-).',
        'Yüzey Anlam metinde açıkça yazılan bilgidir; Derin Anlam ise satır aralarındaki duygu ve ana mesajdır ("Vatan, toprakla büyüyen bir kutsal düşüncedir.").'
      ],
      examples: [
        'Aynı kökten kelime ailesi: düş → düşün- → düşünce → düşünceli.',
        'Tuzak kontrolü: "balık" kelimesinin kökü "bal" değildir (anlam ilgisi yok!).'
      ],
      tip: 'Bir kökün isim mi fiil mi olduğunu anlamak için sonuna "-mak / -mek" getir: anlamlıysa FİİL, anlamsızsa İSİM köküdür!',
      quiz: [
        { q: 'Aşağıdaki kelimelerden hangisinin kökü FİİL KÖKÜDÜR?', options: ['kitaplık', 'bayraksız', 'duygu', 'vatanımız'], answer: 2, hint: 'Köklerin sonuna "-mak/-mek" ekleyip dene.', explain: '"duygu"nun kökü "duy-mak" fiilidir; kitap, bayrak ve vatan isim köküdür.' },
        { q: '"Balık" kelimesinin kökü neden "bal" DEĞİLDİR?', options: ['Çok kısa olduğu için', 'Bal ile balık arasında anlam bağı bulunmadığı için', 'İsim olduğu için', 'Fiil olduğu için'], answer: 1, hint: 'Kök tanımındaki en önemli şartı hatırla.', explain: 'Kök ile kelimenin bütünü arasında mutlaka anlamsal bir ilişki olmalıdır.' },
        { q: '"düş – düşünmek – düşünce – düşünceli" sözcüklerinin ortak özelliği nedir?', options: ['Aynı kökten türemiş olmaları', 'Aynı anlama gelmeleri', 'Hepsinin fiil olması', 'Ek almamaları'], answer: 0, hint: '1. Kitap s. 85 etkinliğini hatırla.', explain: 'Dört sözcük de "düş" kökünden anlam bağıyla türemiştir.' },
        { q: '"Vatan, sade bir toprak parçası değil, kutsal bir düşüncedir." dizesinde hangi anlam katmanı öne çıkar?', options: ['Sayısal veri', 'Derin anlam', 'Terim anlam', 'Kısaltma'], answer: 1, hint: 'Sözlerin ardındaki duygu ve değer mesajını düşün.', explain: 'Vatanın manevi ve duygusal değerini vurguladığı için derin anlam ağır basar.' }
      ]
    },
    {
      week: 9, term: 1, book: 1, themeId: 't2', themeNumber: 2, themeTitle: 'Bağımsızlık Yolu',
      title: 'Benzetme (Teşbih) ve -da/-de Yazımı (BOM Oyunu)',
      textRef: '1. Kitap, s. 84–89 • Vatan Şiiri & BOM Oyunu',
      duration: '6 dk',
      focus: 'Benzetme sanatı, bulunma hâl eki (-da/-de/-ta/-te) ve bağlaç (da/de) ayrımı',
      remember: 'Aralarında ilgi bulunan iki varlıktan zayıf olanı güçlü olana benzetmeye BENZETME denir. Bulunma eki "-da/-de" bitişik (çıkarılınca anlam bozulur), bağlaç "da/de" her zaman ayrı yazılır.',
      points: [
        'Vatan şiirinde benzetme: "Vatan, Isparta halısında bir gül", "Dağların, bulutların gözyaşı bir şelâledir."',
        'Bulunma hâl eki (-da/-de/-ta/-te): Bitişik yazılır, sertleşip "-ta/-te" olabilir (Posof’ta, Harput’ta), cümleden çıkınca anlam bozulur.',
        'Bağlaç (da/de): Ayrı yazılır, cümleden çıkınca anlam bozulmaz, ASLA "ta/te" olmaz ve özel isimden kesmeyle ayrılmaz.'
      ],
      examples: [
        'Doğru: "Hakkâri’de sıra dağlar var." (ek — bitişik ve kesmeli)',
        'Doğru: "Ben de o şiiri okudum." (bağlaç — ayrı, kesmesiz)'
      ],
      tip: 'BOM Kontrolü: "da/de"yi parmağınla kapat! Cümle hâlâ anlamlıysa AYRI (bağlaç), bozuluyorsa BİTİŞİK (ek) yaz!',
      quiz: [
        { q: 'Aşağıdaki cümlelerden hangisinde "de / da"nın yazımı YANLIŞTIR?', options: ['Antalya’da mavi sular parlar.', 'Posof’ta çorak tarlalar vardır.', 'Bende vatan şiirini çok sevdim.', 'Bastonunu da askere verdi.'], answer: 2, hint: '"de"yi kapatıp cümleyi oku: "Ben vatan şiirini çok sevdim."', explain: 'Cümleden çıkarılınca anlam bozulmadığı için "Ben de" şeklinde ayrı yazılmalıdır.' },
        { q: '"Eski kitapçı, bir hazine gibi tuttuğu kitaba dalmıştı." cümlesinde hangi söz sanatı vardır?', options: ['Benzetme', 'Konuşturma', 'Abartma', 'Tezat'], answer: 0, hint: '"gibi" edatına dikkat et.', explain: 'Kitap, değerli bir hazineye benzetilmiştir.' },
        { q: 'Aşağıdaki cümlelerden hangisinde "-da/-de" cümleden çıkarıldığında anlam BOZULUR?', options: ['Ahmet de köy meydanına koştu.', 'Kitap da okuyorum.', 'Mektubu eyerde unutmuştu.', 'Sen de bizimle gel.'], answer: 2, hint: 'Bulunma hâl eki olan kelimeyi bul.', explain: '"Mektubu eyer unutmuştu." anlamsızdır; "-de" bulunma hâl ekidir.' },
        { q: 'Bağlaç olan "da/de" ile ilgili aşağıdakilerden hangisi DOĞRUDUR?', options: ['Sert ünsüzden sonra "ta/te" olur.', 'Özel isimden kesme işaretiyle ayrılır.', 'Her zaman ayrı yazılır ve asla "ta/te" biçimine girmez.', 'Kelimenin anlamını tamamen değiştirir.'], answer: 2, hint: '"Kitap ta aldım" yazımı doğru mudur?', explain: 'Bağlaç da/de her zaman ayrıdır ve hiçbir zaman ta/te şeklinde yazılmaz.' }
      ]
    },
    {
      week: 10, term: 1, book: 1, themeId: 't2', themeNumber: 2, themeTitle: 'Bağımsızlık Yolu',
      title: 'Yapım Eki ve Çekim Eki Ayrımı',
      textRef: '1. Kitap, s. 90–99 • Rafadan Tayfa – İstiklâl Marşı',
      duration: '7 dk',
      focus: 'Yapım ekleri (yeni kelime türetme) ve çekim ekleri (görev, zaman, hâl, sayı)',
      remember: 'YAPIM EKİ, kök veya gövdelere gelerek anlamca YENİ kelime türetir (duy-gu, kitap-lık). ÇEKİM EKİ ise yeni kelime türetmez; kelimenin zamanını, sayısını, hâlini veya kişisini belirler (ol-du, kitap-lar).',
      points: [
        '"duygu" kelimesinde "duy-" fiiline gelen "-gu" eki yeni bir isim türetmiştir → YAPIM EKİ.',
        '"oldu" kelimesinde "ol-" fiiline gelen "-du" eki sadece geçmiş zamanı bildirir, anlam değişmez → ÇEKİM EKİ.',
        'Bir sözcük hem yapım hem çekim eki alabilir: kitap + lık (yapım) + ım (çekim) + da (çekim) → kitaplığımda.'
      ],
      examples: [
        'Yapım ekli sözcükler: kitapçı, kitaplık, duygu, düşünce, bayraksız, vatansever.',
        'Sadece çekim ekli sözcükler: kitaplar, kitaba, oldu, okudum, marşımız.'
      ],
      tip: 'Eki eklediğinde zihninde BAMBAŞKA bir varlık ya da kavram canlanıyorsa o ek YAPIM EKİDİR! (kitap ≠ kitaplık)',
      quiz: [
        { q: 'Aşağıdaki sözcüklerden hangisi YAPIM EKİ almıştır?', options: ['kitaplar', 'kitaba', 'kitapçı', 'kitabım'], answer: 2, hint: 'Yeni bir meslek/varlık adı oluşturan kelimeyi seç.', explain: '"-çı" eki kitaptan "kitap satan kişi" anlamında yeni bir isim türetmiştir.' },
        { q: '"Akşam oldu, güvercinler acıkmıştır." cümlesindeki "oldu" kelimesinin aldığı "-du" eki ne tür bir ektir?', options: ['Yapım eki', 'Çekim eki', 'Soru eki', 'Kök'], answer: 1, hint: '1. Kitap s. 95 etkinliğini hatırla.', explain: '"-du" geçmiş zaman bildiren bir çekim ekidir; yeni kelime türetmez.' },
        { q: 'Aşağıdaki cümlelerden hangisinde hem yapım hem çekim eki almış bir sözcük vardır?', options: ['Bugün eve erken geldim.', 'Kitaplığımda yeni öyküler var.', 'Kuşlar gökyüzünde uçtu.', 'Hava çok soğuk.'], answer: 1, hint: '"kitap + lık + ım + da" çözümlemesine bak.', explain: '"kitaplığımda" sözcüğünde "-lık" yapım eki, "-ım" ve "-da" çekim ekidir.' },
        { q: 'Çekim eklerinin temel görevi nedir?', options: ['Yeni anlamda sözcük türetmek', 'Kelimenin cümlede görevini, hâlini, sayısını, zamanını veya kişisini belirlemek', 'Sözcüğü kısaltmak', 'Cümleyi soru yapmak'], answer: 1, hint: 'Anlam değişmeden cümleye uyum sağlamasını düşün.', explain: 'Çekim ekleri kelimenin anlamını değiştirmeden cümledeki görevini ve durumunu belirler.' }
      ]
    },
    {
      week: 11, term: 1, book: 1, themeId: 't2', themeNumber: 2, themeTitle: 'Bağımsızlık Yolu',
      title: 'Karşılaştırma, Özetleme ve 4 Adımda Yazma Stratejileri',
      textRef: '1. Kitap, s. 100–108 • 1071’den 1922’ye Tek Millet İki Zafer',
      duration: '6 dk',
      focus: 'Malazgirt ve Büyük Taarruz karşılaştırması, kronolojik özetleme ve yazma basamakları',
      remember: 'Yazma süreci 4 düzenli adımdan oluşur: 1) Planlama 2) Taslak Oluşturma 3) Gözden Geçirme 4) Paylaşma.',
      points: [
        '26 Ağustos 1071 Malazgirt Zaferi ile Anadolu’nun kapıları açıldı; 851 yıl sonra yine 26 Ağustos 1922’de Büyük Taarruz başlatıldı ve 30 Ağustos’ta kesin zafere ulaşıldı.',
        'Özetleme yaparken şu 5 soruyu yanıtlarız: Kim? Ne yapmak istedi? Hangi sorunla karşılaştı? Nasıl çözdü? Sonunda ne oldu?',
        'Gözden geçirme aşamasında taslak metin içerik, yazım ve noktalama açısından düzeltilir.'
      ],
      examples: [
        'Karşılaştırma: İki metnin benzer yönleri (konu, duygu) ve farklı yönleri (şiir/düzyazı, anlatım biçimi) tabloda incelenir.',
        'Deyim: "Küllerinden yeniden doğmak" → büyük bir yıkımdan sonra yeniden güçlenip canlanmak.'
      ],
      tip: 'İyi bir yazar ilk yazdığı metni hemen teslim etmez; mutlaka Gözden Geçirme adımında yazım ve noktalamayı kontrol eder.',
      quiz: [
        { q: 'Malazgirt Zaferi (1071) ile Büyük Taarruz’un (1922) takvimdeki ortak başlangıç günü hangisidir?', options: ['19 Mayıs', '26 Ağustos', '29 Ekim', '23 Nisan'], answer: 1, hint: 'İki zafer de ağustos ayının aynı gününde başlamıştır.', explain: 'Her iki büyük harekât da 26 Ağustos gününde başlamıştır.' },
        { q: 'Taslak metni içerik, yazım ve noktalama bakımından kontrol edip düzelttiğimiz yazma aşaması hangisidir?', options: ['Planlama', 'Taslak oluşturma', 'Gözden geçirme', 'Paylaşma'], answer: 2, hint: '1. Kitap s. 108 "Hatırlayalım" kutusunu hatırla.', explain: 'Hataları düzeltme ve iyileştirme "Gözden geçirme" basamağında yapılır.' },
        { q: 'Özetleme yaparken aşağıdakilerden hangisi DOĞRUDUR?', options: ['Gereksiz ayrıntıları atıp ana olayları kendi cümlelerimizle sıralamak', 'Tüm metni aynen kopyalamak', 'Sadece başlığı yazmak', 'Olayların sırasını karıştırmak'], answer: 0, hint: 'Özet kısa, net ve kronolojik olmalıdır.', explain: 'Özetleme, önemli bilgileri kronolojik sırayla kendi cümlelerimizle aktarmaktır.' },
        { q: '"Küllerinden yeniden doğmak" deyiminin anlamı nedir?', options: ['Ateş yakmak', 'Büyük bir yıkımdan sonra yeniden güçlenerek ayağa kalkmak', 'Eski günleri unutmak', 'Uzaklara gitmek'], answer: 1, hint: 'Kurtuluş Savaşı sonrası Türk milletinin dirilişini düşün.', explain: 'Büyük felaket veya yenilgiden sonra yeniden toparlanıp güçlenmeyi anlatır.' }
      ]
    },
    {
      week: 12, term: 1, book: 1, themeId: 't2', themeNumber: 2, themeTitle: 'Bağımsızlık Yolu', isSealWeek: true,
      title: '2. Tema Finali: Zıt Anlamlılar ve Bağımsızlık Değerlendirmesi',
      textRef: '1. Kitap, s. 109–115 • Mustafa Kemal Paşa’nın Samsun’a Çıkışı & Haydi Bitirelim',
      duration: '6 dk',
      focus: 'Zıt anlamlı kelimeler, sınıflandırma ve 2. Tema Mührü',
      remember: 'Anlamca birbirinin tamamen karşıtı olan sözcüklere ZIT (KARŞIT) ANLAMLI sözcükler denir (siyah–beyaz, soğuk–sıcak, aşağı–yukarı, azalmak–artmak).',
      points: [
        'Bir sözcüğün olumsuzu ("gelmek – gelmemek") onun zıt anlamlısı DEĞİLDİR! ("gelmek – gitmek" zıt anlamlıdır.)',
        'Orhan Şaik Gökyay’ın şiirinde "Bir ordu gibi çıkar o tek asker Samsun’a" dizesiyle Atatürk’ün kararlılığı ve gücü benzetmeyle anlatılır.',
        'Arif Nihat Asya’nın "Olamam" şiiri, her şeysiz kalınabileceğini ama "bayraksız" (bağımsızlıksız) olunamayacağını vurgular.'
      ],
      examples: [
        'Doğru zıt çiftler: ilk–son, aşağı–yukarı, alt–üst, doğu–batı, soğuk–sıcak.',
        'Atatürk’ün sözü: "En büyük savaş, cahilliğe karşı yapılan savaştır."'
      ],
      tip: 'Bu haftanın testinde en az 3 doğru yaparak "Bağımsızlık Yolu Mührü"nü kazan ve 3. Temaya (13. Hafta) geç!',
      quiz: [
        { q: 'Aşağıdaki sözcük çiftlerinden hangisi ZIT ANLAMLI değildir?', options: ['soğuk – sıcak', 'aşağı – yukarı', 'gelmek – gelmemek', 'ilk – son'], answer: 2, hint: 'Olumsuzluk eki (-ma/-me) zıt anlam yapmaz!', explain: '"gelmemek" gelmenin olumsuzudur, zıddı "gitmek"tir.' },
        { q: '"İçinde bir asker var, bin asker gibi" dizesinde hangi söz sanatı kullanılmıştır?', options: ['Benzetme', 'Konuşturma', 'Soru sorma', 'Kısaltma'], answer: 0, hint: '"gibi" edatıyla ne neye benzetilmiş?', explain: 'Tek bir asker, gücünü vurgulamak için bin askere benzetilmiştir.' },
        { q: 'Arif Nihat Asya’nın "Olamam" şiirinde şairin "Her şeysiz olabilirim ama onsuz olamam" dediği temel değer hangisidir?', options: ['Oyuncak', 'Bayrak (bağımsızlık)', 'Saray', 'Konak'], answer: 1, hint: '1. Kitap s. 113 şiirinin nakaratını hatırla.', explain: 'Şair "Bayraksız olamam!" diyerek bağımsızlığın vazgeçilmezliğini vurgular.' },
        { q: '"Kök – Yapım Eki – Çekim Eki" bakımından aşağıdakilerden hangisi yalnızca çekim eki almıştır?', options: ['bayraksız', 'düşünce', 'vatanımız', 'kitaplık'], answer: 2, hint: 'Anlamı değişmeden kime ait olduğunu bildiren kelimeyi bul.', explain: '"vatanımız" kelimesindeki "-ımız" iyelik çekim ekidir; yeni kelime türetmez.' }
      ]
    },

    /* ========================================================================
       1. DÖNEM — 1. KİTAP — 3. TEMA: FARKLI DÜNYALAR (Hafta 13–18)
       ======================================================================== */
    {
      week: 13, term: 1, book: 1, themeId: 't3', themeNumber: 3, themeTitle: 'Farklı Dünyalar',
      title: 'Kaynaştırma Ünsüzleri (y, ş, s, n) ve Ünlü Düşmesi',
      textRef: '1. Kitap, s. 116–129 • Ova Çocuk',
      duration: '6 dk',
      focus: 'Yardımcı ünsüzler (YaŞaSıN) ve ünlü düşmesi',
      remember: 'Türkçe kelimelerde iki ünlü yan yana gelmez; araya "y, ş, s, n" yardımcı (kaynaştırma) ünsüzleri girer. İkinci hecesinde dar ünlü bulunan bazı kelimeler ünlüyle başlayan ek alınca o ünlü düşer (ünlü düşmesi).',
      points: [
        'Kaynaştırma (YaŞaSıN): Danimarka-n-ın, Danimarka-y-a, iki-ş-er, araba-s-ı.',
        'Ünlü Düşmesi (çekimde): burun → burnu, alın → alnıma, akıl → aklınız, gönül → gönlümce.',
        'Ünlü Düşmesi (türetmede): sızı + la- → sızlamak, oyun + a- → oynamak.'
      ],
      examples: [
        'Metinden (s. 129): "burnuma gelen ekmek kokusu", "aklınızı başınızdan alacak", "alnıma düşen su damlası".',
        'Kutup Yıldızı (Kuzey Yıldızı): 430 ışık yılı uzakta, yön bulmada kullanılan gök cismidir.'
      ],
      tip: 'Söyleyiş kolaylığı ipucu: "burunu" yerine "burnu", "sızılamak" yerine "sızlamak" demek ünlü düşmesinin ta kendisidir!',
      quiz: [
        { q: 'Türkçede iki ünlü arasına giren 4 kaynaştırma (yardımcı) ünsüzü hangileridir?', options: ['p, ç, t, k', 'y, ş, s, n', 'b, c, d, g', 'f, s, t, k'], answer: 1, hint: '"YaŞaSıN" şifresini hatırla!', explain: 'Kaynaştırma ünsüzleri y, ş, s, n harfleridir.' },
        { q: '"Sabah uyandığımda burnuma taze ekmek kokusu geldi." cümlesindeki "burnuma" sözcüğünde hangi ses olayı vardır?', options: ['Ünlü düşmesi', 'Ünlü türemesi', 'Ünsüz benzeşmesi', 'Ünsüz türemesi'], answer: 0, hint: 'Kelimenin kökü "burun"dur; hangi harf kaybolmuş?', explain: 'burun + um + a → burnuma olurken "u" ünlüsü düşmüştür.' },
        { q: '"Her ülke için ikişer kişilik gruplara ayrıldık." cümlesindeki kaynaştırma ünsüzü hangisidir?', options: ['y', 'ş', 's', 'n'], answer: 1, hint: '"iki + er" birleşimine bak.', explain: 'iki + er → iki-ş-er sözcüğünde "ş" kaynaştırma harfidir.' },
        { q: 'Aşağıdaki kelimelerin hangisinde ÜNLÜ DÜŞMESİ gerçekleşmiştir?', options: ['kitaplar', 'alnıma', 'ağaçtan', 'hissetti'], answer: 1, hint: 'Kökü "alın" olan sözcüğü bul.', explain: 'alın + ım + a → alnıma (ı ünlüsü düşmüştür).' }
      ]
    },
    {
      week: 14, term: 1, book: 1, themeId: 't3', themeNumber: 3, themeTitle: 'Farklı Dünyalar',
      title: 'Sayısal Veriler, Öznel–Nesnel ve Karşılaştırma',
      textRef: '1. Kitap, s. 130–139 • Mısır – İspanya – Norveç',
      duration: '6 dk',
      focus: 'Sayısal verilerden yararlanma, öznel–nesnel ayrımı ve karşılaştırma işlevli söz varlığı',
      remember: 'Yazarlar düşüncelerini daha etkili ve inandırıcı kılmak için sayı, ölçü, tarih ve yüzdelik verilerden yararlanır. Kanıtlanabilen yargılar NESNEL, kişisel beğeni içerenler ÖZNELdir.',
      points: [
        'Sayısal Veri: "Keops Piramidi, 130 metre uzunluğa ve 5 milyon tonluk ağırlığa sahiptir."',
        'Nesnel Yargı: "Bir İskandinav ülkesi olan Norveç’in başkenti Oslo’dur." (Herkesçe aynıdır, kanıtlanır.)',
        'Öznel Yargı: "Norveç, güzelliğini eşsiz fiyortlarından alıyor." (Kişisel beğeni içerir.)',
        'Karşılaştırma Söz Varlığı: ise, daha, göre, kadar, gibi ("İspanya’nın nüfusu, Norveç’in nüfusundan daha fazladır.").'
      ],
      examples: [
        'Kültürel söz varlığı: paella (İspanya’nın safranlı pilavı), fiyort (Norveç’in dik yamaçlı körfezi), falafel/humus (Mısır mutfağı).'
      ],
      tip: 'Cümlede "eşsiz, harika, en güzel, büyüleyici" gibi kişisel yorum sıfatları varsa cümle ÖZNELdir!',
      quiz: [
        { q: '"Keops Piramidi, 130 metre yüksekliğe ve 5 milyon ton ağırlığa sahiptir." cümlesinde hangi düşünceyi geliştirme yolu vardır?', options: ['Tanık gösterme', 'Sayısal verilerden yararlanma', 'Tanımlama', 'Konuşturma'], answer: 1, hint: '130 metre ve 5 milyon ton ifadelerine bak.', explain: 'Kesin ölçü ve rakamlar verildiği için sayısal verilerden yararlanma vardır.' },
        { q: 'Aşağıdaki cümlelerden hangisi NESNEL bir yargıdır?', options: ['Kuzey ışıkları dünyanın en büyüleyici manzarasıdır.', 'Paella çok lezzetli bir yemektir.', 'Norveç’in başkenti Oslo’dur.', 'Mısır gezisi herkesi hayran bırakır.'], answer: 2, hint: 'Kişiden kişiye değişmeyen, kanıtlanabilir bilgiyi bul.', explain: 'Norveç’in başkentinin Oslo olması kanıtlanabilir nesnel bir bilgidir.' },
        { q: '"La Sagrada Familia, El Hamra Sarayı’na göre daha yenidir." cümlesindeki karşılaştırma ifadesi hangisidir?', options: ['adlı yapı', 'göre daha', 'saray', 'yeni'], answer: 1, hint: 'İki yapıyı birbirine kıyaslayan sözcük grubunu seç.', explain: '"göre daha" ifadesi iki mimari yapıyı yaş bakımından karşılaştırmıştır.' },
        { q: 'Aşağıdaki cümlelerden hangisi ÖZNEL bir değerlendirme içerir?', options: ['Danimarka’da her yerin denize uzaklığı en fazla 52 km’dir.', 'İspanya’da geleneksel kıyafetin adı pollerastır.', 'Fiyortlar Norveç’e masalsı ve eşsiz bir güzellik katar.', 'Keops Piramidi Mısır’dadır.'], answer: 2, hint: '"masalsı ve eşsiz" sözcüklerine dikkat et.', explain: '"masalsı ve eşsiz" kişisel bir beğeniyi ifade ettiği için özneldir.' }
      ]
    },
    {
      week: 15, term: 1, book: 1, themeId: 't3', themeNumber: 3, themeTitle: 'Farklı Dünyalar',
      title: 'Ünlü Daralması, Ünsüz Yumuşaması ve İki Nokta (:)',
      textRef: '1. Kitap, s. 140–141 • Mısır – İspanya – Norveç (Dil Bilgisi)',
      duration: '7 dk',
      focus: 'Ünlü daralması, ünsüz yumuşaması (p,ç,t,k → b,c,d,g,ğ) ve iki noktanın 3 görevi',
      remember: 'Geniş ünlülerle (a, e) biten fiillere "-yor" gelince son ünlü daralır (ı, i, u, ü). "p, ç, t, k" ile biten kelimeler ünlüyle başlayan ek alınca "b, c, d, g, ğ"ye yumuşar.',
      points: [
        'Ünlü Daralması: selamla-yor → selamlıyor, iste-yor → istiyor, parla-yor → parlıyor; istisna: ye-yelim → yiyelim, de-ye → diye.',
        'Ünsüz Yumuşaması: kitap → kitabı, ağaç → ağacı, geçit → geçidi, sıcaklık → sıcaklığı.',
        'İki Nokta (:) 3 Görevi: 1) Örnek verilecek cümle sonu 2) Açıklama yapılacak cümle sonu 3) Karşılıklı konuşmada konuşan kişiden sonra ("Ayşe: Merhaba!").'
      ],
      examples: [
        'Örnek öncesi (:): "Norveç’in en ünlü fiyortları: Nordonfiyort ve Hardangerfiyort."',
        'Açıklama öncesi (:): "Paella: Safranla yapılan geleneksel bir İspanyol pilavıdır."'
      ],
      tip: 'İki noktadan sonra tam bir cümle geliyorsa büyük harfle, sadece cins isim örnekleri sıralanıyorsa küçük harfle başlanır.',
      quiz: [
        { q: '"Selamla- + yor → selamlıyor" değişiminde hangi ses olayı gerçekleşmiştir?', options: ['Ünlü düşmesi', 'Ünlü daralması', 'Ünlü türemesi', 'Ünsüz benzeşmesi'], answer: 1, hint: 'Geniş "a" ünlüsünün dar "ı" ünlüsüne dönüşmesine bak.', explain: '"-yor" ekinin etkisiyle geniş ünlü dar ünlüne dönüşür (ünlü daralması).' },
        { q: '"Sıcaklık + ı → sıcaklığı" sözcüğünde hangi ses olayı vardır?', options: ['Ünsüz yumuşaması', 'Ünsüz benzeşmesi', 'Ünsüz türemesi', 'Kaynaştırma'], answer: 0, hint: '"k" harfinin "ğ" harfine dönüşmesine dikkat et.', explain: 'p, ç, t, k → b, c, d, g/ğ dönüşümüne ünsüz yumuşaması denir.' },
        { q: '"Ayşe: Merhaba! / Sofia: Hola!" örneğinde iki nokta hangi işlevde kullanılmıştır?', options: ['Örnek vermek için', 'Karşılıklı konuşmalarda konuşan kişiyi belirtmek için', 'Heceleri ayırmak için', 'Alıntıyı bitirmek için'], answer: 1, hint: 'Diyaloglarda isimlerin hemen sonuna bak.', explain: 'Karşılıklı konuşmalarda konuşan kişiden sonra iki nokta konur.' },
        { q: '"Bugün humus yiyelim." cümlesindeki "yiyelim" sözcüğünde hangi ses olayı bulunur?', options: ['Ünlü daralması', 'Ünlü düşmesi', 'Ünsüz benzeşmesi', 'Ünsüz yumuşaması'], answer: 0, hint: 'Fiilin kökü "ye-"dir.', explain: '"ye-" fiili y kaynaştırması etkisiyle daralıp "yi-" olmuştur (ünlü daralması).' }
      ]
    },
    {
      week: 16, term: 1, book: 1, themeId: 't3', themeNumber: 3, themeTitle: 'Farklı Dünyalar',
      title: 'Soru Sorma Stratejisi, Tanık Gösterme ve Zıtlık İfadeleri',
      textRef: '1. Kitap, s. 142–151 • Çocuklar Neredeyse Okulları Orada',
      duration: '6 dk',
      focus: 'Soru sorma stratejisi, bilgilendirici metin bölümleri, tanık gösterme ve yön değiştiren ifadeler',
      remember: 'Tanık gösterme, yazarın savunduğu görüşe okuyucuyu inandırmak için alanında tanınan ve sözüne güvenilen bir kişinin sözünü alıntılamasıdır.',
      points: [
        'Soru Sorma Stratejisi: Metin/video öncesinde, sırasında ve sonrasında sorular üreterek aktif anlam kurma yöntemidir.',
        'Bilgilendirici metinler Giriş – Gelişme – Sonuç bölümlerinden oluşur.',
        'Tanık gösterme anlatıma güvenilirlik ve inandırıcılık katar (örn. Atatürk’ün eğitim sözünü tırnak içinde alıntılamak).',
        'Düşüncenin yönünü değiştiren zıtlık ifadeleri: ama, fakat, ancak, lakin, hâlbuki, oysa, tam tersine.'
      ],
      examples: [
        'Zıtlık ifadesi: "Bu ülkede yiyecekler lezzetli AMA pahalı." (Olumludan olumsuza geçiş!)',
        'Dünya okulları: Sibirya’da Göçebe Okul, Bangladeş’te Tekne Okul, Hindistan’da Otobüs Okul.'
      ],
      tip: 'Sadece Atatürk’ün adını geçirmek örneklendirme; Atatürk’ün SÖZÜNÜ aktarmak ise TANIK GÖSTERMEdir!',
      quiz: [
        { q: 'Yazarın düşüncesini desteklemek için Atatürk’ün "En gerçek yol gösterici ilimdir, fendir." sözünü alıntılaması nedir?', options: ['Tanık gösterme', 'Sayısal veri', 'Benzetme', 'Abartma'], answer: 0, hint: 'Tanınan bir kişinin sözünü kanıt olarak göstermek.', explain: 'Görüşüne itibar edilen birinin sözünü alıntılamaya tanık gösterme denir.' },
        { q: '"Bu ülkede yiyecekler lezzetli ama pahalı." cümlesindeki "ama" sözcüğü ne işe yaramıştır?', options: ['Aynı yöndeki düşünceleri bağlamıştır.', 'Düşüncenin yönünü değiştirerek zıt durumları bağlamıştır.', 'Zaman sırası bildirmiştir.', 'Örnek vermiştir.'], answer: 1, hint: '"lezzetli" olumlu, "pahalı" olumsuzdur.', explain: '"ama, fakat, ancak, lakin, hâlbuki" zıt yöndeki düşünceleri birbirine bağlar.' },
        { q: 'Bilgilendirici bir metnin bölümleri hangi seçenekte doğru sıralanmıştır?', options: ['Serim – Düğüm – Çözüm', 'Giriş – Gelişme – Sonuç', 'Dize – Dörtlük – Başlık', 'Örnek – İpucu – Test'], answer: 1, hint: '1. Kitap s. 148 "Hatırlayalım" kutusunu hatırla.', explain: 'Bilgilendirici metinler Giriş, Gelişme ve Sonuç bölümlerinden oluşur.' },
        { q: 'Tanık gösterme bir metne en çok hangi katkıyı sağlar?', options: ['Güvenilirlik ve inandırıcılık', 'Abartı', 'Kafiye', 'Soru anlamı'], answer: 0, hint: 'Uzman bir kişinin sözü okuyucuyu nasıl etkiler?', explain: 'Tanık gösterme, savunulan düşünceye güvenilirlik ve inandırıcılık kazandırır.' }
      ]
    },
    {
      week: 17, term: 1, book: 1, themeId: 't3', themeNumber: 3, themeTitle: 'Farklı Dünyalar',
      title: 'Ünsüz Benzeşmesi, Ünsüz ve Ünlü Türemesi, Yapım Ekleri',
      textRef: '1. Kitap, s. 152–163 • Ay Avcısı Eskimolar',
      duration: '7 dk',
      focus: 'Ünsüz benzeşmesi (FıSTıKÇı ŞaHaP), ünsüz türemesi, ünlü türemesi ve -ca/-cı/-cık/-lık',
      remember: 'Sert ünsüzle (f, s, t, k, ç, ş, h, p) biten kelimeye c, d, g ile başlayan ek gelince ek sertleşip ç, t, k olur (ünsüz benzeşmesi).',
      points: [
        'Ünsüz Benzeşmesi (Sertleşme): ağaç + dan → ağaçtan, kitap + cı → kitapçı, mutfak + da → mutfakta, çalış + gan → çalışkan.',
        'Ünsüz Türemesi: his + etmek → hissetmek, af + etmek → affetmek, hak + ı → hakkı.',
        'Ünlü Türemesi: Tek heceli bazı sözcüklere "-cık/-cik" gelince ünlü türer: daracık, gencecik, azıcık, biricik.',
        'Yapım Ekleri (s. 163): -ca (dil: Türkçe / görelik: bence), -cı (meslek: balıkçı / alışkanlık: inatçı), -cık (küçültme: yavrucuk / organ-bitki: bademcik, kızılcık), -lık (soyutluk: iyilik / makam: müdürlük / araç: yağmurluk).'
      ],
      examples: [
        'Aksel’in Mektubu (s. 151) yazım kontrolü: "Türkiye’de ki" ❌ → "Türkiye’deki" ✅, "doydumu" ❌ → "doydu mu" ✅, "çün kü" ❌ → "çünkü" ✅.'
      ],
      tip: 'Sert ünsüzleri "FıSTıKÇı ŞaHaP" diye ezberle! Bu harflerden sonra asla "-da, -dan, -cı, -gan" gelmez; "-ta, -tan, -çı, -kan" gelir!',
      quiz: [
        { q: '"Mutfak + da → mutfakta" dönüşümünde hangi ses olayı gerçekleşmiştir?', options: ['Ünsüz yumuşaması', 'Ünsüz benzeşmesi (sertleşmesi)', 'Ünlü düşmesi', 'Ünlü türemesi'], answer: 1, hint: 'Sert "k" harfi "d"yi "t"ye dönüştürmüştür.', explain: 'Sert ünsüzden sonra yumuşak ünsüzün sertleşmesine ünsüz benzeşmesi denir.' },
        { q: '"His + etmek → hissetmek" ve "af + etmek → affetmek" kelimelerindeki ses olayı nedir?', options: ['Ünsüz türemesi', 'Ünlü türemesi', 'Ünlü daralması', 'Kaynaştırma'], answer: 0, hint: 'Kelime sonundaki ünsüz harf ikizleşmiştir.', explain: 'Son ünsüzün tekrarlanmasına ünsüz türemesi denir.' },
        { q: 'Aşağıdaki kelimelerden hangisinde ÜNLÜ TÜREMESİ vardır?', options: ['burnu', 'daracık', 'kitabı', 'çalışkan'], answer: 1, hint: '"dar + cık" birleşirken araya hangi harf girmiş?', explain: 'dar + cık → dar-a-cık olurken "a" ünlüsü türemiştir.' },
        { q: 'Aşağıdaki sözcüklerden hangisinde "-lık" yapım eki "soyutluk" anlamı katmıştır?', options: ['müdürlük', 'yağmurluk', 'iyilik', 'kitaplık'], answer: 2, hint: 'Beş duyuyla algılanamayan kavramı seç.', explain: '"iyilik" soyut bir kavram adıdır; müdürlük makam, yağmurluk giysi, kitaplık eşya adıdır.' }
      ]
    },
    {
      week: 18, term: 1, book: 1, themeId: 't3', themeNumber: 3, themeTitle: 'Farklı Dünyalar', isSealWeek: true,
      title: '1. Dönem Finali: Öyküleyici Bölümler, Çoklu Ortam ve 7 Ses Olayı',
      textRef: '1. Kitap, s. 164–171 • Gelin "Türk Dünyasını" Keşfedelim & Haydi Bitirelim',
      duration: '7 dk',
      focus: 'Serim–Düğüm–Çözüm, çoklu ortam işlevleri, Türk Dünyası ve 3. Tema Mührü',
      remember: 'Öyküleyici metinler Serim, Düğüm ve Çözüm bölümlerinden oluşur. Çoklu ortam ögeleri (fotoğraf, grafik, harita, video) metinde tek başına anlam oluşturma, anlamı destekleme veya eş anlam oluşturma görevlerini üstlenir.',
      points: [
        'Serim: Kişi, yer ve zaman tanıtılır. Düğüm: Olaylar ve merak doruğa çıkar. Çözüm: Olay sonuca bağlanır.',
        'Türk Dünyası ortak söz varlığı: Özbekçe "olma" (elma), "zaytun" (zeytin); Türkmence "Acı söz oktan yaman."',
        '1. Dönem boyunca öğrendiğimiz 7 Ses Olayı: Kaynaştırma, Ünlü Düşmesi, Ünlü Daralması, Ünlü Türemesi, Ünsüz Yumuşaması, Ünsüz Benzeşmesi, Ünsüz Türemesi.'
      ],
      examples: [
        'Çoklu ortam: Metinde anlatılanı görselle güçlendirmek → "Anlamı destekleme" işlevidir.'
      ],
      tip: 'Tebrikler, 1. Kitabın son durağındasın! En az 3 doğru yaparak "Dünya Kâşifi Mührü"nü kazan ve 2. Döneme (19. Hafta) geç!',
      quiz: [
        { q: 'Öyküleyici bir metinde kişi, yer ve zamanın tanıtıldığı ilk bölüme ne ad verilir?', options: ['Serim', 'Düğüm', 'Çözüm', 'Sonuç'], answer: 0, hint: 'Öyküleyici metnin başlangıç bölümüdür.', explain: 'Öyküleyici metinler Serim (giriş), Düğüm (gelişme) ve Çözüm (sonuç) bölümlerinden oluşur.' },
        { q: 'Aşağıdaki ses olayı – örnek eşleştirmelerinden hangisi YANLIŞTIR?', options: ['Ünlü düşmesi – burnu', 'Ünsüz benzeşmesi – ağaçtan', 'Ünsüz yumuşaması – kitabı', 'Ünlü türemesi – hissetmek'], answer: 3, hint: '"hissetmek"te türeyen harf ünlü mü yoksa ünsüz mü?', explain: '"hissetmek"te "s" ünsüzü türemiştir (ünsüz türemesi); ünlü türemesi "daracık, gencecik" gibi sözcüklerdedir.' },
        { q: '"Acı söz okdan yaman" Türkmen atasözünün Türkiye Türkçesindeki karşılığı hangisidir?', options: ['Tatlı söz güzeldir.', 'Acı söz oktan kötüdür.', 'Ok çok uzağa gider.', 'Söz gümüşse sükût altındır.'], answer: 1, hint: '1. Kitap s. 165 Türk Dünyası metnini hatırla.', explain: '"yaman" kötü/keskin anlamındadır: kırıcı sözler oktan daha ağır yaralar.' },
        { q: 'Bir sunumda anlatılan metni pekiştirmek için metnin yanına ilgili bir fotoğraf koymak çoklu ortamın hangi işlevidir?', options: ['Anlamı destekleme', 'Kısaltma', 'Heceleme', 'Alıntılama'], answer: 0, hint: 'Görsel, yazının anlamını güçlendiriyor.', explain: 'Metinde anlatılanı görselle güçlendirmek "anlamı destekleme" işlevidir.' }
      ]
    }
  ];

  global.ASIES_TR_WEEKS_PART1 = WEEKS;
  global.ASIES_TR_SEALS = THEME_SEALS;
})(window);

(function (global) {
  'use strict';

  const WEEKS_PART2 = [
    /* ========================================================================
       2. DÖNEM — 2. KİTAP — 4. TEMA: İLETİŞİM VE SOSYAL İLİŞKİLER (Hafta 19–24)
       ======================================================================== */
    {
      week: 19, term: 2, book: 2, themeId: 't4', themeNumber: 4, themeTitle: 'İletişim ve Sosyal İlişkiler',
      title: 'Çıkarım Yapma Stratejisi, Kalıp İfadeler ve Abartma Sanatı',
      textRef: '2. Kitap, s. 10–19 • Yeni Mahalleye Alışma Kılavuzu',
      duration: '6 dk',
      focus: 'Çıkarım yapma, abartma (mübalağa) sanatı ve iletişim kalıp ifadeleri',
      remember: 'Çıkarım yapma; metindeki ipuçları ve ön bilgilerimizden hareketle metinde doğrudan söylenmeyen bilgilere ulaşmaktır. Bir durumu olduğundan çok büyük veya küçük göstermeye ise ABARTMA denir.',
      points: [
        'Abartma örneği (s. 16): "…diye seslendi annesi, salondaki koltukların yerlerini bir milyonuncu kez değiştirirken."',
        'Çıkarım örneği: Faruk’un bayram sabahı not defterindeki maddelerin üzerini çizip "Sadece ilk bayramı bekle!" yazması, yeni mahallesine alıştığını gösterir.',
        'Kalıp İfadeler: İletişimde sıcaklık ve nezaket sağlayan yerleşik sözlerdir ("Hoş bulduk", "Kolay gelsin", "Ellerine sağlık").'
      ],
      examples: [
        'Doğrusunu Bilelim (s. 15): "gazete kağıdının" değil "gazete kâğıdının", "adettendir" değil "âdettendir" yazılır.'
      ],
      tip: 'Abartma yalnızca aşırı büyütme değildir; bir şeyi olduğundan çok küçük göstermek de abartma sanatıdır!',
      quiz: [
        { q: '"Annesi salondaki koltukların yerlerini bir milyonuncu kez değiştiriyordu." cümlesinde hangi söz sanatı vardır?', options: ['Abartma (Mübalağa)', 'Konuşturma', 'Kişileştirme', 'Tanımlama'], answer: 0, hint: 'Gerçekte mümkün olmayan "bir milyonuncu kez" ifadesine bak.', explain: 'Koltuk değiştirme sıklığı olduğundan çok büyük gösterilerek abartma yapılmıştır.' },
        { q: 'Metinde doğrudan yazmayan bilgilere ipuçlarını ve ön bilgileri kullanarak ulaşmaya ne ad verilir?', options: ['Çıkarım yapma', 'Heceleme', 'Kısaltma', 'Alıntılama'], answer: 0, hint: '2. Kitap s. 12 "Hatırlayalım" kutusunu düşün.', explain: 'Satır aralarındaki ipuçlarından gizli bilgiye ulaşmak çıkarım yapmaktır.' },
        { q: 'Aşağıdakilerden hangisi iletişimde nezaket bildiren KALIP İFADELERE örnektir?', options: ['Kolay gelsin / Hoş bulduk', 'Fiyort / İglu', 'Elips / Yörünge', 'Kök / Ek'], answer: 0, hint: 'Günlük hayatta komşularla selamlaşırken kullandığımız sözleri seç.', explain: '"Kolay gelsin" ve "Hoş bulduk" iletişimdeki kalıp ifadelerdir.' },
        { q: 'Aşağıdaki sözcüklerden hangisinin günümüz TDK yazımı DOĞRUDUR?', options: ['gazete kağıdı', 'gazete kâğıdı', 'adet tendir', 'hoşbulduk'], answer: 1, hint: '2. Kitap s. 15 "Doğrusunu Bilelim" kutusunu hatırla.', explain: '"kâğıt" sözcüğü düzeltme işaretiyle (kâğıdı), "hoş bulduk" ise ayrı yazılır.' }
      ]
    },
    {
      week: 20, term: 2, book: 2, themeId: 't4', themeNumber: 4, themeTitle: 'İletişim ve Sosyal İlişkiler',
      title: 'Ses Olaylı Yazım Yanlışları ve Karşılaştırma–Zıtlık Metin Yapısı',
      textRef: '2. Kitap, s. 20–25 • Birlikte Uygulayalım (Empati, Televizyon, E-posta)',
      duration: '7 dk',
      focus: 'Ses olaylarından kaynaklanan yazım hataları ve karşılaştırma–zıtlık metin yapısı',
      remember: 'Karşılaştırma ve zıtlık metin yapısı, iki nesne veya kavramın hem ortak yönlerini hem farklılıklarını "oysa, fakat, benzer olarak, ancak" ifadeleriyle düzenli biçimde sunar.',
      points: [
        'Karşılaştırma–Zıtlık örneği (s. 25): "Mektubun bir kente ulaşması günler sürer; oysa e-posta yalnızca birkaç saniyede ulaşır."',
        'Sık yapılan ses olayı yazım hataları (s. 21): başlıyacaktım ❌ → başlayacaktım ✅ • sevinçimi ❌ → sevincimi ✅ • kitapdaki ❌ → kitaptaki ✅.',
        'Diğer kritik düzeltmeler: çaldıkdan ❌ → çaldıktan ✅ • hisediyordum ❌ → hissediyordum ✅ • bircik ❌ → biricik ✅ • dinleyordu ❌ → dinliyordu ✅.'
      ],
      examples: [
        'Karşılaştırma ipucu kelimeleri: aynı şekilde, benzer olarak, oysa, fakat, ancak, öte yandan, aksine.'
      ],
      tip: '"-yor" eki olmayan fiillerde yazıda daralma yapılmaz: "başlıyacak" ve "anlatmıyacak" YANLIŞ, "başlayacak" ve "anlatmayacak" DOĞRUDUR!',
      quiz: [
        { q: 'Aşağıdaki kelimelerden hangisinin yazımı ses olayları bakımından DOĞRUDUR?', options: ['kitapdaki', 'çaldıkdan', 'hissediyordum', 'başlıyacaktım'], answer: 2, hint: 'his + etmek birleşimindeki ünsüz türemesini hatırla.', explain: '"hissediyordum" doğrudur. Diğerlerinin doğrusu: kitaptaki, çaldıktan, başlayacaktım.' },
        { q: '"Mektuplar günler içinde ulaşır; oysa e-posta birkaç saniyede gider." cümlesinde hangi metin yapısı kullanılmıştır?', options: ['Karşılaştırma ve zıtlık metin yapısı', 'Şiir yapısı', 'Kronolojik sıra', 'Soru–cevap'], answer: 0, hint: '"oysa" ile mektup ve e-posta kıyaslanmıştır.', explain: 'İki iletişim aracının hız farkını vurguladığı için karşılaştırma–zıtlık metin yapısıdır.' },
        { q: '"Yeni arkadaşlarım bircik öğretmenimizi dinleyordu." cümlesinde hangi iki sözcükte yazım yanlışı vardır?', options: ['Yeni – arkadaşlarım', 'bircik – dinleyordu', 'öğretmenimizi – yeni', 'Yazım yanlışı yoktur'], answer: 1, hint: 'Ünlü türemesi ve ünlü daralmasını kontrol et!', explain: '"biricik" (ünlü türemesi) ve "dinliyordu" (ünlü daralması) şeklinde yazılmalıdır.' },
        { q: '"Sevinçimi gizleyemedim." cümlesindeki hata hangi ses olayına uyulmadığı için oluşmuştur?', options: ['Ünsüz yumuşaması', 'Ünsüz benzeşmesi', 'Ünlü düşmesi', 'Ünsüz türemesi'], answer: 0, hint: '"sevinç + im" birleşince "ç" neye dönüşür?', explain: '"ç" sert ünsüzü ünlüyle başlayan ek alınca "c"ye yumuşar: sevincimi.' }
      ]
    },
    {
      week: 21, term: 2, book: 2, themeId: 't4', themeNumber: 4, themeTitle: 'İletişim ve Sosyal İlişkiler',
      title: 'Beden Dili, Gülümseme ve Sıralı (Kronolojik) Metin Yapısı',
      textRef: '2. Kitap, s. 26–35 • Ekrana Bakma Bana Bak!',
      duration: '6 dk',
      focus: 'Beden dili, ekran dengesi ve sıralı/kronolojik metin yapısı',
      remember: 'Sıralı (kronolojik) yapıya sahip metinler giriş cümlesiyle başlar, olayları veya adımları zaman sırasıyla verir ve "ilk olarak, önce, sonra, ardından, o esnada, en son" gibi geçiş ifadelerini kullanır.',
      points: [
        'Beden dili (yüz ifadesi, göz teması, gülümseme) sözlü iletişimi güçlendiren en etkili araçtır.',
        'Gülümsemek tüm insanların ortak dilidir; hem ruh sağlığımıza iyi gelir hem sosyal bağları güçlendirir.',
        'Uzun süre ekrana maruz kalmak uykuyu, dikkati ve yüz yüze iletişim becerilerini olumsuz etkiler.'
      ],
      examples: [
        'Kronolojik zincir: İlk olarak göz teması kurarız → Ardından gülümseriz → Sonra karşımızdaki de bize gülümser → Böylece sosyal bağlarımız gelişir.'
      ],
      tip: 'İpucu: Metinde "önce, ardından, daha sonra, o esnada, en son" görüyorsan Sıralı/Kronolojik yapı; "oysa, buna karşın" görüyorsan Karşılaştırma–Zıtlık yapısı vardır!',
      quiz: [
        { q: '"Ekrana Bakma Bana Bak!" metnine göre tüm insanların dil fark etmeksizin kullandığı ortak iletişim aracı hangisidir?', options: ['Gülümsemek', 'Mors alfabesi', 'Mesajlaşmak', 'Kısaltmalar'], answer: 0, hint: '2. Kitap s. 27 paragrafını hatırla.', explain: 'Gülümsemek tüm insanlığın ortak ve çok güçlü bir beden dili aracıdır.' },
        { q: 'Aşağıdaki ifadelerden hangisi sıralı (kronolojik) metin yapısının tipik ipuçlarındandır?', options: ['ilk olarak, ardından, daha sonra, en son', 'oysa, fakat, hâlbuki', 'gibi, sanki, âdeta', 'örneğin, mesela'], answer: 0, hint: 'Zaman ve öncelik–sonralık sırası bildirenleri seç.', explain: 'Zaman ve adım sırası gösteren ifadeler kronolojik metin yapısının temel göstergesidir.' },
        { q: 'Söz kullanmadan yüz ifadesi, bakış ve el hareketleriyle kurulan iletişime ne ad verilir?', options: ['Beden dili', 'Terim anlam', 'Sayısal veri', 'Kalıp söz'], answer: 0, hint: 'Vücut ve mimiklerle anlaşma biçimidir.', explain: 'Mimik, göz teması ve duruşla kurulan iletişime beden dili denir.' },
        { q: 'Sıralı/kronolojik metinler hakkında aşağıdakilerden hangisi doğrudur?', options: ['Olayları karışık sırayla anlatır.', 'Konuyla ilgili girişle başlar, bilgileri/olayları uygun zaman sırasıyla sunar.', 'Yalnızca şiirlerde kullanılır.', 'Hiç geçiş ifadesi içermez.'], answer: 1, hint: '2. Kitap s. 35 "Hatırlayalım" kutusunu hatırla.', explain: 'Kronolojik metinler giriş cümlesiyle başlayıp olayları düzenli zaman sırasıyla verir.' }
      ]
    },
    {
      week: 22, term: 2, book: 2, themeId: 't4', themeNumber: 4, themeTitle: 'İletişim ve Sosyal İlişkiler',
      title: 'Farklılıklara Saygı, Örtük İletiler ve Geçiş İfadeleri',
      textRef: '2. Kitap, s. 36–43 • Zeynir ve Peytin',
      duration: '6 dk',
      focus: 'Karakter karşılaştırma, açık–örtük ifade ve geçiş-bağlantı ifadeleri',
      remember: 'Zeynir ve Peytin, görünüşleri ve düşünceleri birbirinden farklı olsalar da empati ve saygı sayesinde anlaşmazlıkları çözebilen iki kedidir.',
      points: [
        'Açık İfade: Söylenmek istenen doğrudan, net biçimde ifade edilir ("Bugün yağmur yağıyor.").',
        'Örtük İfade: Anlam satır aralarında, deyimlerde veya söz sanatlarında gizlidir ("Arkadaşım bana kırıldı." → üzüldü/gücendi).',
        'Geçiş ve Bağlantı İfadeleri: yani, mesela, örneğin (açıklama); ama, bununla birlikte, öte yandan (yön değiştirme); sonuç olarak, demek ki (özetleme).'
      ],
      examples: [
        'Örnek: "Zeynir beyaz benekli siyah bir kedidir; Peytin ise siyah lekeli beyaz bir kedidir. Yani görünüşleri birbirinin zıddıdır."'
      ],
      tip: 'İki karakteri karşılaştırırken önce ortak yönlerini, sonra farklı yönlerini listeleyip sonuca ulaş!',
      quiz: [
        { q: '"Arkadaşım Simit bana kırıldı." cümlesindeki "kırıldı" sözcüğü hangi anlamda kullanılmıştır?', options: ['Fiziksel olarak parçalanmak', 'Üzülmek, gücenmek (mecaz / örtük ifade)', 'Terim anlam', 'Sayısal veri'], answer: 1, hint: 'Burada bardak kırılması değil bir duygu anlatılıyor.', explain: '"kırılmak" burada gücenmek, incinmek anlamında mecazlı kullanılmıştır.' },
        { q: '"Zeynir ve Peytin" metninin temel iletisi nedir?', options: ['Sadece aynı düşünen kişiler arkadaş olabilir.', 'Farklı görüşlere sahip kişiler de saygı ve iletişimle dost olabilir.', 'Kediler peynir yememelidir.', 'Fikir ayrılıkları hiç çözülmez.'], answer: 1, hint: 'İki zıt karakterin dostluğunu hatırla.', explain: 'Metin, farklılıklara saygı duyarak ve sağlıklı konuşarak anlaşmazlıkların çözülebileceğini vurgular.' },
        { q: 'Aşağıdaki geçiş ifadelerinden hangisi bir düşünceyi ÖZETLEYİP SONUCA BAĞLAR?', options: ['sonuç olarak / demek ki', 'örneğin / mesela', 'öte yandan', 'fakat'], answer: 0, hint: 'Anlatılanların sonunda çıkarılan yargıyı başlatan ifadeyi seç.', explain: '"sonuç olarak" ve "demek ki" özetleyici/sonuç bildirici geçiş ifadeleridir.' },
        { q: 'Aşağıdaki geçiş ifadelerinden hangisi açıklamaya veya örneklendirmeye yarar?', options: ['mesela / örneğin', 'ama / lakin', 'oysa', 'hâlbuki'], answer: 0, hint: 'Bir fikri somut örnekle açarken kullandığımız sözcüklerdir.', explain: '"mesela" ve "örneğin" destekleyici/açıklayıcı ifadelerdir.' }
      ]
    },
    {
      week: 23, term: 2, book: 2, themeId: 't4', themeNumber: 4, themeTitle: 'İletişim ve Sosyal İlişkiler',
      title: 'Etkili İletişimde Ben Dili – Sen Dili ve Düşünceyi Geliştirme',
      textRef: '2. Kitap, s. 44–47 • Ben Dili mi? Sen Dili mi?',
      duration: '6 dk',
      focus: 'Ben dili ile sen dili ayrımı ve tanımlama/örnekleme ile anlatım',
      remember: 'BEN DİLİ, kişinin karşılaştığı durum karşısında kendi hissettiği duygu ve düşüncelerini suçlamadan ifade etmesidir. SEN DİLİ ise karşısındaki kişiyi suçlayıcı ve yargılayıcı bir dille eleştirmektir.',
      points: [
        'Sen Dili: "Çok kabasın!", "Çok gürültü yapıyorsun!" → Karşı tarafı savunmaya iter, iletişimi zedeler.',
        'Ben Dili: "Kaba davranman beni üzüyor.", "Gürültü olduğunda derse odaklanamıyorum." → Empati ve çözüm doğurur.',
        'Metinde "Ben dili, ... ifade etmesidir." cümlesiyle TANIMLAMA, Ben Dili ile Sen Dili kıyaslanarak KARŞILAŞTIRMA yapılmıştır.'
      ],
      examples: [
        'Ben Dili Formülü: [Davranış] + [Bende Yarattığı Duygu/Etki].'
      ],
      tip: 'Bir cümlenin Ben Dili olması için mutlaka "ben" kelimesi geçmesi gerekmez; yüklem 1. tekil ("üzülüyorum, odaklanamıyorum") olup kişiyi suçlamaması yeterlidir!',
      quiz: [
        { q: 'Aşağıdaki cümlelerden hangisi BEN DİLİ ile kurulmuştur?', options: ['Çok kabasın!', 'Sürekli çok gürültü yapıyorsun!', 'Gürültü olduğunda derse odaklanamıyorum.', 'Hiç kimseyi dinlemiyorsun!'], answer: 2, hint: 'Karşı tarafı suçlamayan, kendi üzerindeki etkiyi anlatan cümleyi bul.', explain: '"Gürültü olduğunda derse odaklanamıyorum." davranışı ve kendi hissettiği etkiyi anlattığı için Ben Dilidir.' },
        { q: '"Ben dili, kişinin karşılaştığı durum karşısında hissettiği duygu ve düşüncelerini ifade etmesidir." cümlesinde hangi düşünceyi geliştirme yolu vardır?', options: ['Tanımlama', 'Sayısal veri', 'Tanık gösterme', 'Abartma'], answer: 0, hint: '"Ben dili nedir?" sorusuna cevap veriyor!', explain: '"...nedir?" sorusunu doğrudan yanıtladığı için tanımlamadır.' },
        { q: 'Sen Dilinin iletişim üzerindeki en belirgin olumsuz etkisi nedir?', options: ['Karşı tarafı suçlayıp savunmaya geçmesine neden olması', 'Empatiyi artırması', 'Sorunu hızla çözmesi', 'Güven oluşturması'], answer: 0, hint: '"Çok dikkatsizsin!" denildiğinde insan ne hisseder?', explain: 'Sen dili yargılayıcı olduğu için karşı kişide kırgınlık ve savunma tepkisi doğurur.' },
        { q: '"Her zaman ödevini geciktiriyorsun!" (Sen Dili) cümlesini Ben Diline nasıl dönüştürürüz?', options: ['Çok tembelsin!', 'Ödevini zamanında bitirmediğinde grup çalışmamız aksıyor ve endişeleniyorum.', 'Hiç çalışmıyorsun!', 'Sana güvenmiyorum!'], answer: 1, hint: 'Suçlama yerine kendi duygumuzu ve etkiyi söylemeliyiz.', explain: 'Davranışı ve kendi hissettiği endişeyi paylaştığı için B seçeneği sağlıklı bir Ben Dilidir.' }
      ]
    },
    {
      week: 24, term: 2, book: 2, themeId: 't4', themeNumber: 4, themeTitle: 'İletişim ve Sosyal İlişkiler', isSealWeek: true,
      title: '4. Tema Finali: İletişim Tarihi, İyi Dinleyici ve Dostluk',
      textRef: '2. Kitap, s. 48–63 • Gündelik Hayatın Bilimi, Sokrates’in Sözü & Haydi Bitirelim',
      duration: '6 dk',
      focus: 'İletişimin kronolojik tarihi, iyi dinleyici özellikleri, Sokrates’in Sözü ve 4. Tema Mührü',
      remember: 'İnsanlık tarih boyunca iletişimini geliştirmiştir: Mağara duvarı hiyeroglifleri → Taşa yazılan semboller → Dumanla haberleşme → Mors alfabesi → 1 ve 0’lardan oluşan ikili kod sistemi.',
      points: [
        'İyi Bir Dinleyici: Dikkatini konuşmacıya verir, sözünü kesmeden dinler, görgü kurallarına uyar, önemli noktaları not alır ve konuşma sonunda sorularını sorar.',
        'Orhan Veli Kanık’ın "Sokrates’in Sözü" şiiri, gerçek ("sahici") dostun ne kadar nadir ve değerli olduğunu vurgular.',
        'Teknolojiyi gereğinden fazla kullanmak hem el/bilek sağlığını hem de gerçek arkadaşlık ilişkilerini olumsuz etkiler.'
      ],
      examples: [
        'Söz Varlığı: tenkit (eleştiri), sahici (gerçek, yapmacıksız), hiyeroglif (resim yazısı), Mors alfabesi (nokta–çizgi sinyalleri).'
      ],
      tip: 'Bu haftanın testinde en az 3 doğru yaparak "İletişim ve Empati Mührü"nü kazan ve 5. Temaya (25. Hafta) geç!',
      quiz: [
        { q: 'İletişim sistemlerinin geçmişten günümüze doğru sıralaması hangisidir?', options: ['İkili kod → Mors → Hiyeroglif', 'Hiyeroglif → Duman → Mors alfabesi → 1 ve 0’lı ikili kod', 'Mors → Hiyeroglif → Duman', 'E-posta → Duman → Hiyeroglif'], answer: 1, hint: '2. Kitap s. 50 sıralama etkinliğini hatırla.', explain: 'İletişim mağara hiyerogliflerinden duman, Mors alfabesi ve günümüz ikili kod sistemine evrilmiştir.' },
        { q: 'Aşağıdakilerden hangisi İYİ BİR DİNLEYİCİNİN özelliği DEĞİLDİR?', options: ['Dikkatini konuşmacıya yoğunlaştırmak', 'Önemli bilgileri not almak', 'Konuşmacının sözünü keserek aklına gelen soruyu hemen sormak', 'Görgü kurallarına uymak'], answer: 2, hint: '2. Kitap s. 61 "Haydi Bitirelim" doğru-yanlış tablosunu hatırla.', explain: 'İyi bir dinleyici konuşmacının sözünü kesmez, uygun zamanı bekleyip söz alır.' },
        { q: 'Orhan Veli’nin "Sokrates’in Sözü" şiirindeki "Evim sahici dostlarımı alacak ancak." sözü neyi vurgular?', options: ['Gerçek dostun hayatta çok az bulunduğunu', 'Küçük evlerin ucuz olduğunu', 'Herkesle hemen dost olunabileceğini', 'Büyük evlerin gerekliliğini'], answer: 0, hint: '"Dost ne kadar az bulunur gerçekte!" dizesini düşün.', explain: 'Şiir, gerçek ve samimi dostların sayıca az ama çok değerli olduğunu anlatır.' },
        { q: '"Sokrates’in Sözü" şiirinde geçen "tenkit etmek" ifadesinin anlamı nedir?', options: ['Övmek', 'Eleştirmek', 'Gizlemek', 'Ertelemek'], answer: 1, hint: '"Biri kalkıp cephesini tenkit ediyordu" dizesini hatırla.', explain: 'Tenkit etmek, bir şeyi iyi ve eksik yönleriyle eleştirmek demektir.' }
      ]
    },

    /* ========================================================================
       2. DÖNEM — 2. KİTAP — 5. TEMA: BİLİM VE TEKNOLOJİ (Hafta 25–30)
       ======================================================================== */
    {
      week: 25, term: 2, book: 2, themeId: 't5', themeNumber: 5, themeTitle: 'Bilim ve Teknoloji',
      title: 'Bilim Terimleri, Kişileştirme ve Eğik Çizgi (/)',
      textRef: '2. Kitap, s. 64–75 • Dünya ve Zaman',
      duration: '6 dk',
      focus: 'Bilim ve sanat terimleri, kişileştirme sanatı ve eğik çizgi (/)',
      remember: 'Bir bilim, sanat, spor veya meslek dalına özgü özel anlamlı kelimelere TERİM denir. Şiir dizeleri düz yazı gibi yan yana yazıldığında aralarına EĞİK ÇİZGİ (/) konur.',
      points: [
        'Astronomi / Fen Terimleri ("Dünya ve Zaman"): elips, yörünge, eksen, gezegen.',
        'Kişileştirme (Teşhis): İnsan dışındaki varlıklara insana özgü duygular veya hareketler vermektir ("afacan aydede", "yusyuvarlak gülümserken", "kucak açar yeni aylara").',
        'Eğik Çizgi (/): "Üstümüzde gök çadır / Yeryüzü uykudadır / Gökteki yıldızların / Gölgeleri sudadır"'
      ],
      examples: [
        'Terim kontrolü: "Yörünge" astronomide terimdir; "yüz" ise farklı dallarda başka anlamlara gelebilir.'
      ],
      tip: 'Eğik çizgi (/) ile yan yana yazılan şiir dizelerinde her dizenin ilk harfi yine BÜYÜK yazılır!',
      quiz: [
        { q: '"Dünya, Güneş çevresinde elips yörüngesinde ve kendi ekseninde döner." cümlesindeki terim anlamlı sözcükler hangileridir?', options: ['elips, yörünge, eksen', 'kendi, çevre, döner', 'dünya, döner', 've, kendi'], answer: 0, hint: 'Astronomi/fen bilimine özgü kavramları bul.', explain: '"elips", "yörünge" ve "eksen" fen/astronomi terimleridir.' },
        { q: '"Gökyüzünde afacan aydede, yusyuvarlak gülümserken…" dizesinde hangi söz sanatı vardır?', options: ['Kişileştirme', 'Konuşturma', 'Abartma', 'Tanımlama'], answer: 0, hint: 'Ay’a insana özgü "afacan" ve "gülümsemek" özellikleri verilmiş.', explain: 'İnsan dışı bir varlığa insan özelliği kazandırılması kişileştirmedir.' },
        { q: 'Şiir dizeleri alt alta değil yan yana yazıldığında dizelerin arasına hangi noktalama işareti konur?', options: ['Kısa çizgi (-)', 'Eğik çizgi (/)', 'İki nokta (:)', 'Soru işareti (?)'], answer: 1, hint: '2. Kitap s. 75 etkinliğini hatırla.', explain: 'Yan yana yazılan şiir dizeleri arasına eğik çizgi (/) konur.' },
        { q: 'Bir bilim, sanat, spor veya meslek dalına özgü özel anlam taşıyan sözcüklere ne ad verilir?', options: ['Mecaz anlam', 'Terim anlam', 'Zıt anlam', 'Pekiştirme'], answer: 1, hint: 'TDK’nin "Bilim ve Sanat … Sözlüğü" sekmesini düşün.', explain: 'Belirli bir alana özgü kavramları karşılayan sözcüklere terim denir.' }
      ]
    },
    {
      week: 26, term: 2, book: 2, themeId: 't5', themeNumber: 5, themeTitle: 'Bilim ve Teknoloji',
      title: 'Kısaltmalara Gelen Eklerin Yazımı ve Yapay Zekâ',
      textRef: '2. Kitap, s. 76–83 • Sesli Asistan',
      duration: '7 dk',
      focus: 'Kısaltmaların 3 yazım kuralı, ses olayları tekrarı ve empatik dinleme',
      remember: 'Kısaltmalara gelen eklerde 3 temel kural vardır: Küçük harflilerde AÇILIM, büyük harfli harf harf okunanlarda SON HARF ("k" = "ke"), kelime gibi okunanlarda KISALTMANIN OKUNUŞU esas alınır.',
      points: [
        'Küçük harfli kısaltmalar: cm’yi (santimetreyi), mm’den (milimetreden), kg’dan (kilogramdan).',
        'Büyük harfli (tek tek okunan): TDK’den, TRT’de, TTK’nin, THY’de ("ka" yok, "ke" var!).',
        'Büyük harfli (kelime gibi okunan): ASELSAN’ın, NATO’dan, UNESCO’ya, TÜBİTAK’ın.',
        'Empatik Dinleme: Dinleme/izleme sırasında kendini bir kahramanın yerine koyarak onun duygularını anlamaya çalışmaktır.'
      ],
      examples: [
        'Doğru: TDK’den ✅ | Yanlış: TDK’dan ❌',
        'Doğru: kg’dan ✅ | Yanlış: kg’den ❌',
        'Doğru: TTK’nin ✅ | Yanlış: TTK’nun ❌'
      ],
      tip: 'Sınavların 1 numaralı tuzağı: "TDK’dan" ve "TTK’nun" YANLIŞTIR! Çünkü Türkçede "K" harfi "ke" diye okunur → TDK’den, TTK’nin!',
      quiz: [
        { q: 'Aşağıdaki kısaltma yazımlarından hangisi DOĞRUDUR?', options: ['TDK’dan', 'TTK’nun', 'TRT’de', 'kg’den'], answer: 2, hint: '2. Kitap s. 83 kısaltma etkinliğini hatırla!', explain: '"TRT’de" (Te-Re-Te’de) doğrudur. Diğerleri: TDK’den, TTK’nin, kg’dan olmalıdır.' },
        { q: 'Kelime gibi okunan "ASELSAN" kısaltmasına gelecek eklerden hangisi DOĞRUDUR?', options: ['ASELSAN’ın', 'ASELSAN’nin', 'ASELSAN’de', 'ASELSAN’e'], answer: 0, hint: '"ASELSAN" tek tek harf harf değil, kelime gibi okunur.', explain: 'Kelime gibi okunan kısaltmalarda okunuş esas alınır: ASELSAN’ın, ASELSAN’da.' },
        { q: 'Küçük harfli "cm" kısaltmasına gelecek doğru ek hangisidir?', options: ['cm’ı', 'cm’yi', 'cm’dan', 'cm’e'], answer: 1, hint: 'Açılımını oku: "santimetre".', explain: 'Küçük harfli kısaltmalarda kelimenin açılımı okunur: santimetreyi → cm’yi.' },
        { q: '"TTK" (Türk Tarih Kurumu) kısaltmasına aşağıdakilerden hangisi doğru biçimde eklenmiştir?', options: ['TTK’nun', 'TTK’na', 'TTK’nin', 'TTK’dan'], answer: 2, hint: 'Son harf "K" harfi "ke" şeklinde okunur.', explain: 'Te-Te-Ke’nin → TTK’nin doğru yazımdır.' }
      ]
    },
    {
      week: 27, term: 2, book: 2, themeId: 't5', themeNumber: 5, themeTitle: 'Bilim ve Teknoloji',
      title: 'Biyomimetik ve 6 Düşünceyi Geliştirme Yolu',
      textRef: '2. Kitap, s. 84–89 • Teknoloji Doğayı Taklit Ediyor',
      duration: '7 dk',
      focus: 'Biyomimetik kavramı ve 6 düşünceyi geliştirme yolu (T, Ö, K, B, SV, TG)',
      remember: 'Biyomimetik, doğadaki canlıların harika özelliklerinden ilham alarak insanlar için yenilikçi teknolojiler tasarlama bilimidir.',
      points: [
        'Doğa–Teknoloji İlhamları: Nilüfer çiçeği → su ve toz tutmayan kumaş • Yarasa → radar sistemi • Yalıçapkını kuşu → hızlı tren burnu • Salyangoz sıvısı → güçlü yapıştırıcı.',
        '6 Düşünceyi Geliştirme Yolu (s. 89): 1) Tanımlama (T) 2) Örneklendirme (Ö) 3) Karşılaştırma (K) 4) Benzetme (B) 5) Sayısal Verilerden Yararlanma (SV) 6) Tanık Gösterme (TG).',
        'Bu yollar anlatımı daha açık, somut, ikna edici ve akılda kalıcı hâle getirir.'
      ],
      examples: [
        'Tanımlama: "Doğanın iyi fikirlerini insan kullanımına uyarlamaya biyomimetik denir."',
        'Örneklendirme: "Paletler, hızlı trenler ve denizaltılar doğadan esinlenilen tasarımlardır."'
      ],
      tip: 'Karar ağacı kontrolü: "...nedir?" cevabı = Tanımlama | Örnek sıralama = Örneklendirme | "daha / göre / oysa" = Karşılaştırma | Rakam/ölçü = Sayısal Veri | Uzman sözü = Tanık Gösterme!',
      quiz: [
        { q: 'İnsanların günlük yaşam sorunlarını çözmek için doğadaki canlılardan ilham almasına ne ad verilir?', options: ['Biyomimetik', 'Arkeoloji', 'Otobiyografi', 'Hiyeroglif'], answer: 0, hint: '2. Kitap s. 86 bulmaca şifresini hatırla.', explain: 'Doğayı taklit ederek teknoloji geliştirmeye biyomimetik denir.' },
        { q: 'Çamurlu göllerde bile tertemiz kalmasıyla su ve toz iten kumaşlara ilham veren bitki hangisidir?', options: ['Gül', 'Nilüfer çiçeği (Lotus)', 'Çam ağacı', 'Papatya'], answer: 1, hint: '2. Kitap s. 85 metninin ilk alt başlığını düşün.', explain: 'Nilüfer çiçeğinin özel yüzey kaplaması tekstil teknolojisine ilham olmuştur.' },
        { q: '"Yüzerken giydiğimiz paletler, hızlı trenler ve radarlar doğadan esinlenerek yapılmıştır." cümlesinde hangi düşünceyi geliştirme yolu vardır?', options: ['Örneklendirme', 'Tanık gösterme', 'Tanımlama', 'Sayısal veri'], answer: 0, hint: 'Düşünce somut ürünlerle desteklenmiştir.', explain: 'Palet, hızlı tren ve radar örnekleri verilerek örneklendirme yapılmıştır.' },
        { q: 'Gözleri çok iyi görmediği hâlde ses dalgalarıyla yönünü bulan ve radar sistemlerine ilham veren canlı hangisidir?', options: ['Yarasa', 'Kelebek', 'Balina', 'Karınca'], answer: 0, hint: 'Ses dalgalarıyla hiçbir yere çarpmadan uçan canlı.', explain: 'Yarasaların ses dalgası sistemi gelişmiş radarlara örnek olmuştur.' }
      ]
    },
    {
      week: 28, term: 2, book: 2, themeId: 't5', themeNumber: 5, themeTitle: 'Bilim ve Teknoloji',
      title: 'Ön Bilgileri Harekete Geçirme ve Bilgi Görselleri (TEKNOFEST)',
      textRef: '2. Kitap, s. 90–99 • Bu Festival Bir Başka',
      duration: '6 dk',
      focus: 'Ön bilgileri harekete geçirme stratejisi, hikâye unsurları etkileşimi ve tarih/gün yazımı',
      remember: 'Ön bilgileri harekete geçirme stratejisi; okumadan önce konuyla ilgili bildiklerimizi hatırlayıp okuma sırasında yeni öğrendiklerimizle karşılaştırmaktır.',
      points: [
        '"Bu Festival Bir Başka" metninde Ali ve ailesi TEKNOFEST’te robot yarışmalarını ve yerli hava araçlarımızı (Hürkuş, Gökbey, Kızılelma, Aksungur) heyecanla izler.',
        'Hikâye unsurları birbirini etkiler: "Festival hafta içi olsaydı Ali okulu nedeniyle gidemezdi."',
        'Doğrusunu Bilelim (s. 95): Belirli tarih bildirmeyen gün adı küçük yazılır ("cumartesi"); ayrıca "hâle", "âdeta", "rengârenk" düzeltme işaretiyle yazılır.'
      ],
      examples: [
        'Deyim: "Ağzı açık izlemek" → Çok büyük hayranlık ve şaşkınlıkla seyretmek.'
      ],
      tip: 'Gün ve ay adları yalnızca yanında kesin bir sayı/tarih varsa büyük yazılır: "26 Ağustos Cumartesi" ✅, "geçen hafta cumartesi" ✅!',
      quiz: [
        { q: 'Okuma öncesinde konuyla ilgili bildiklerimizi not alıp okuma sonrası yeni bilgilerimizle karşılaştırdığımız strateji hangisidir?', options: ['Ön bilgileri harekete geçirme ve kullanma', 'Soru sorma', 'Kısaltma', 'Heceleme'], answer: 0, hint: '2. Kitap s. 94 giriş yönergesini hatırla.', explain: 'Eski bilgilerle yeni bilgileri buluşturma yöntemi "ön bilgileri harekete geçirme ve kullanma"dır.' },
        { q: 'Aşağıdaki cümlelerden hangisinde gün adının yazımı DOĞRUDUR?', options: ['Geçtiğimiz hafta Cumartesi günü festivale gittik.', 'Geçtiğimiz hafta cumartesi günü festivale gittik.', 'Her Pazar kitap okurum.', 'Gelecek Salı sınav var.'], answer: 1, hint: 'Kesin tarih (sayı) yoksa gün adı küçük harfle yazılır.', explain: 'Belirli bir tarih bildirmeyen gün ve ay adları küçük harfle yazılır: "cumartesi günü".' },
        { q: '"Herkes gösterileri ağzı açık izledi." cümlesindeki deyimin anlamı nedir?', options: ['Çok acıkmak', 'Büyük bir hayranlık ve şaşkınlıkla seyretmek', 'Uykusu gelmek', 'Yüksek sesle konuşmak'], answer: 1, hint: 'Hürkuş ve Gökbey’in uçuşunu izleyen seyircilerin tepkisini düşün.', explain: '"Ağzı açık izlemek" hayranlık ve şaşkınlık içinde seyretmek demektir.' },
        { q: '2. Kitap s. 95 "Doğrusunu Bilelim" kutusuna göre hangi yazım DOĞRUDUR?', options: ['rengarenk', 'rengârenk', 'adeta', 'hale gelmek'], answer: 1, hint: 'Şapkalı (düzeltme işaretli) doğru yazılışı bul.', explain: '"rengârenk", "âdeta" ve "hâle" sözcükleri düzeltme işaretiyle yazılır.' }
      ]
    },
    {
      week: 29, term: 2, book: 2, themeId: 't5', themeNumber: 5, themeTitle: 'Bilim ve Teknoloji',
      title: 'Şart İfadeleri, 4 Söz Sanatı ve Özne–Yüklem Kişi Uyumu',
      textRef: '2. Kitap, s. 100–104 • Bu Festival Bir Başka (Dil Bilgisi)',
      duration: '7 dk',
      focus: 'Özne–yüklem kişi uyumu, şart işlevli söz varlığı ve 4 temel söz sanatı',
      remember: 'Türkçede özne ile yüklem kişi yönünden uyumlu olmalıdır: Yüklem daima özneye ait kişi ekini alır. Öznede "ben" varsa yüklem "biz" (1. çoğul) ekiyle çekimlenir.',
      points: [
        'Özne–Yüklem Uyumu (s. 104): "Annem, babam, kardeşim ve ben TEKNOFEST’e GİTTİK." (gittim ❌) • "Keşke biz de UÇABİLSEYDİK!" (uçabilseydiniz ❌).',
        'Şart İşlevli Söz Varlığı (s. 101): -sa/-se, eğer, şayet, ise, -dıkça, -ınca, -dı mı, şu şartla ("Uçak icat edilmeseydi yolculuklar günler sürerdi.").',
        '4 Söz Sanatı (s. 103): Benzetme ("paten pisti gibi kaygan"), Kişileştirme ("Satürn göz kırptı"), Konuşturma ("Plüton üzgün olduğunu söyledi"), Abartma ("binlerce kez hayal kurdum").'
      ],
      examples: [
        'Özne: Ada (O) → Yüklem: anlattı ✅ (anlattık ❌).'
      ],
      tip: 'Konuşturma (İntak) ile Kişileştirme (Teşhis) farkı: Varlık sadece insan gibi davranıyorsa Kişileştirme; ağzından SÖZ çıkıyorsa Konuşturmadır!',
      quiz: [
        { q: '"Annem, kardeşim ve ben TEKNOFEST’e gittim." cümlesindeki bozukluk nasıl düzeltilir?', options: ['"gittim" → "gittik"', '"gittim" → "gitti"', '"ben" → "sen"', 'Bozukluk yoktur'], answer: 0, hint: 'Özne "Annem, kardeşim ve ben" = BİZ!', explain: 'Özne 1. çoğul (biz) olduğu için yüklem "gittik" olmalıdır.' },
        { q: '"Plüton, gezegenlikten çıkarıldığı için çok üzgün olduğunu söyledi." cümlesindeki söz sanatı hangisidir?', options: ['Benzetme', 'Konuşturma', 'Abartma', 'Sayısal veri'], answer: 1, hint: 'Plüton’un söz söylemesine dikkat et.', explain: 'İnsan dışı bir varlığa söz söyletilmesi konuşturma (intak) sanatıdır.' },
        { q: '"Şayet akıllı tahta icat edilmeseydi derslerde görselleri bu kadar hızlı inceleyemezdik." cümlesindeki anlam ilişkisi nedir?', options: ['Şart (koşul)', 'Karşılaştırma', 'Tanımlama', 'Soru'], answer: 0, hint: '"Şayet" ve "-seydi" ifadelerine bak.', explain: 'Bir durumun gerçekleşmesi koşula bağlandığı için şart işlevli söz varlığı kullanılmıştır.' },
        { q: 'Aşağıdaki cümlelerden hangisinde özne–yüklem uyumu DOĞRUDUR?', options: ['Keşke biz de uçabilseydiniz!', 'Ada bana neler hissettiğini anlattık.', 'Sen ve arkadaşın yarışmaya katıldınız.', 'Biz o gösteriyi dün izledim.'], answer: 2, hint: '"Sen ve arkadaşın" = SİZ → yüklem nasıl bitmeli?', explain: '"Sen ve arkadaşın" (2. çoğul) ile "katıldınız" tam uyumludur.' }
      ]
    },
    {
      week: 30, term: 2, book: 2, themeId: 't5', themeNumber: 5, themeTitle: 'Bilim ve Teknoloji', isSealWeek: true,
      title: '5. Tema Finali: Kısa Çizgi (-), Pasif Soğutma ve Bilim Mührü',
      textRef: '2. Kitap, s. 105–111 • Bitmek Bilmez... & Haydi Bitirelim',
      duration: '6 dk',
      focus: 'Kısa çizginin görevleri, pasif soğutma, yapay zekâ–insan farkı ve 5. Tema Mührü',
      remember: 'Kısa çizgi (-); kelimeleri hecelerine ayırmak ("bi-yo-mi-mik-ri"), fiil kök/gövdelerini göstermek ("bul-") ve kök–ek ayrımını belirtmek ("bil-im") için kullanılır.',
      points: [
        'Pasif Soğutma (s. 110): Eastgate binasının 31.000 m² alanı, termit yuvalarının 30,5 °C’de sabit kalmasından esinlenerek doğal havalandırmayla soğutulur.',
        'İnsan vs Yapay Zekâ (s. 111): İnsanlar atasözlerini ("Dost kara günde belli olur.") bağlam ve duyguyla anlar; yapay zekâ bazen mecazı gerçek anlamıyla yanlış yorumlayabilir.',
        '"Bitmek Bilmez..." metni, bilimin başlangıcının merak ve bitmeyen sorular olduğunu gösterir.'
      ],
      examples: [
        'Noktalama (s. 111): "‘Buluş’ kelimesi ‘bul-’ kökünden türetilmiştir." • "bi-yo-mi-mik-ri".'
      ],
      tip: 'Bu haftanın testinde en az 3 doğru yaparak "Bilim ve Teknoloji Mührü"nü kazan ve son temaya (31. Hafta) geç!',
      quiz: [
        { q: '"‘Buluş’ kelimesi ‘bul( )’ kökünden türetilmiştir." cümlesinde paranteze hangi işaret gelmelidir?', options: ['Kısa çizgi (-)', 'Eğik çizgi (/)', 'Virgül (,)', 'İki nokta (:)'], answer: 0, hint: 'Fiil köklerini göstermek için hangi işaret kullanılır?', explain: 'Fiil kök ve gövdelerinin sonuna kısa çizgi (-) konur: bul-.' },
        { q: 'Eastgate binasındaki doğal (pasif) soğutma sistemine doğadaki hangi yapı ilham vermiştir?', options: ['Kuş yuvası', 'Termit yuvası', 'Arı kovanı', 'Karınca tepesi'], answer: 1, hint: '2. Kitap s. 110 "Pasif Soğutma" metnini hatırla.', explain: 'İçi 30,5 °C sabit kalan termit yuvaları mühendislere ilham olmuştur.' },
        { q: '"Söylemesi zor kelimeyi hecelerine ayırdım: bi( )yo( )mi( )mik( )ri." boşluklarına hangi işaret konur?', options: ['Eğik çizgi (/)', 'Kısa çizgi (-)', 'Virgül (,)', 'Nokta (.)'], answer: 1, hint: 'Heceleri birbirinden ayırma işaretini seç.', explain: 'Kelimeleri hecelerine ayırmak için kısa çizgi (-) kullanılır.' },
        { q: '"Şair şöyle diyor( ) Bir küçük çocukla ( ) Bir küçücük kuş ( ) Arkadaş olmuş." boşluklarına sırasıyla hangileri gelir?', options: ['(: ) ( / ) ( / )', '( , ) ( - ) ( - )', '( . ) ( : ) ( / )', '( ! ) ( - ) ( / )'], answer: 0, hint: 'Açıklama öncesi iki nokta, yan yana dizelerde eğik çizgi!', explain: 'Alıntı öncesi iki nokta (:), yan yana şiir dizeleri arasında eğik çizgi (/) konur.' }
      ]
    },

    /* ========================================================================
       2. DÖNEM — 2. KİTAP — 6. TEMA: LİDER RUHLAR (Hafta 31–36)
       ======================================================================== */
    {
      week: 31, term: 2, book: 2, themeId: 't6', themeNumber: 6, themeTitle: 'Lider Ruhlar',
      title: 'Otobiyografi, Metin Eleştirme Ölçütleri ve Azim',
      textRef: '2. Kitap, s. 112–121 • Sümeyye Boyacı',
      duration: '6 dk',
      focus: 'Otobiyografi türü, metin eleştirme ölçütleri ve Sümeyye Boyacı’nın başarı öyküsü',
      remember: 'Bir kişinin kendi yaşam öyküsünü bizzat 1. kişi ağzıyla ("Ben...") anlatmasına OTOBİYOGRAFİ denir. Metin eleştirisi ise bir metni belirlenen ölçütlere göre hem güçlü hem geliştirilebilir yönleriyle gerekçelendirerek değerlendirmektir.',
      points: [
        'Sümeyye Boyacı (d. 2003, Eskişehir), doğuştan iki kolu olmamasına rağmen azmiyle Avrupa Şampiyonu ve Dünya İkincisi paralimpik yüzücü olmuş, ayrıca 31 eserlik ebru sergisi açmıştır.',
        'Otobiyografi ipucu: "Merhaba arkadaşlar. Ben, Sümeyye Boyacı. 2003 yılında Eskişehir’de dünyaya geldim."',
        'Metin Eleştirme Ölçütleri: İlham vericilik, cümlelerin uzunluğu ve anlaşılırlığı, görsellerin uyumu.'
      ],
      examples: [
        'Yapıcı eleştiri: "Metindeki başarı hikâyesini ilham verici buldum çünkü… ancak … olsaydı daha da iyi olurdu."'
      ],
      tip: 'Unutma: "Oto-" kendi demektir! Kişi KENDİ hayatını anlatıyorsa OTOBİYOGRAFİ, başkasının hayatını anlatıyorsa BİYOGRAFİdir.',
      quiz: [
        { q: '"Merhaba arkadaşlar. Ben, Sümeyye Boyacı. 2003 yılında Eskişehir’de dünyaya geldim." metni hangi türdedir?', options: ['Otobiyografi', 'Masal', 'Fabl', 'Şiir'], answer: 0, hint: 'Yazar kendi yaşamını 1. kişi ağzıyla anlatıyor.', explain: 'Kişinin kendi yaşam öyküsünü anlatması otobiyografidir.' },
        { q: 'Bir metni eleştirirken aşağıdakilerden hangisi DOĞRU bir yaklaşımdır?', options: ['Sadece kusurlarını saymak', 'Belirli ölçütlere göre hem güçlü hem geliştirilebilir yönlerini gerekçesiyle yazmak', 'Metni okumadan yorum yapmak', 'Sadece başlığa bakmak'], answer: 1, hint: '2. Kitap s. 117 eleştiri tablosunu hatırla.', explain: 'Yapıcı eleştiri, ölçütlere dayanarak olumlu ve geliştirilebilecek yönleri gerekçelendirmektir.' },
        { q: 'Paralimpik oyunları aşağıdaki tanımlardan hangisi en doğru biçimde açıklar?', options: ['Yalnızca kış sporları yarışması', 'Bedensel, görme veya zihinsel engelli sporcuların katıldığı uluslararası olimpiyat oyunları', 'Satranç turnuvası', 'Okul içi koşu yarışı'], answer: 1, hint: 'Sümeyye Boyacı’nın madalya kazandığı uluslararası oyunları düşün.', explain: 'Paralimpik oyunlar, engelli sporcuların katıldığı uluslararası olimpiyatlardır.' },
        { q: 'Sümeyye Boyacı’nın yüzme dışında sergi açtığı geleneksel Türk sanatı hangisidir?', options: ['Ebru sanatı', 'Heykel', 'Çinicilik', 'Halı dokuma'], answer: 0, hint: '2. Kitap s. 115 metnindeki 31 tabloluk sergiyi hatırla.', explain: 'Sümeyye Boyacı 31 tablodan oluşan ilk kişisel ebru sergisini açmıştır.' }
      ]
    },
    {
      week: 32, term: 2, book: 2, themeId: 't6', themeNumber: 6, themeTitle: 'Lider Ruhlar',
      title: 'Deniz Feneri: 4 Temel Noktalama İşareti Genel Tekrarı',
      textRef: '2. Kitap, s. 120–122 • Deniz Feneri Noktalama Etkinliği',
      duration: '6 dk',
      focus: 'Virgül, iki nokta, kısa çizgi ve eğik çizgi işlevlerinin bütüncül tekrarı',
      remember: '6. Sınıf boyunca öğrendiğimiz 4 ana noktalama işareti: Virgül (,), İki Nokta (:), Kısa Çizgi (-) ve Eğik Çizgi (/) 6. Temadaki "Deniz Feneri" etkinliğinde bir arada pekiştirilir.',
      points: [
        'Virgül (,): Ret, kabul ve teşvik bildiren ifadelerden sonra konur ("Evet, İdil Biret dünyaca ünlü piyanistimizdir.").',
        'İki Nokta (:): Bir açıklama, örnekleme veya liste öncesinde konur ("Şu sözü not aldı: ‘Düşünmek kolay…’").',
        'Kısa Çizgi (-): Kelimelerin kökleri, gövdeleri ve eklerini ayırmak için kullanılır ("bil-im").',
        'Eğik Çizgi (/): Şiir dizelerini yan yana yazarken ayırmak için kullanılır.'
      ],
      examples: [
        'Eğik çizgi örneği (s. 121): "Kırmızı gülün alı var / Kolay kolay gelir miydi bir Mustafa Kemal"'
      ],
      tip: 'Noktalama sorularında önce cümlenin NE YAPTIĞINA (onaylama mı, açıklama mı, kök ayrımı mı, yan yana dize mi?) bak, işaret kendini hemen ele verir!',
      quiz: [
        { q: '"Evet, İdil Biret Türkiye’nin dünyaca ünlü piyanistlerinden biridir." cümlesinde virgülün görevi nedir?', options: ['Kabul/onay bildiren ifadeden sonra kullanılmak', 'Kök ve eki ayırmak', 'Dizeleri ayırmak', 'Örnek vermek'], answer: 0, hint: '"Evet" sözcüğünün hemen sonrasına bak.', explain: 'Ret, kabul ve teşvik bildiren sözcüklerden sonra virgül konur.' },
        { q: '"‘Bilim’ kelimesinin ek ve kökü ‘bil-im’ şeklinde gösterilir." cümlesinde kısa çizginin görevi nedir?', options: ['Kelimenin kök ve ekini birbirinden ayırmak', 'Alıntı yapmak', 'Cümleyi bitirmek', 'Soru sormak'], answer: 0, hint: '"bil-" kök, "-im" ektir.', explain: 'Kısa çizgi kelimelerin kökleri, gövdeleri ve eklerini ayırmak için kullanılır.' },
        { q: '"Başarıyla ilgili şu sözü not aldı: ‘Düşünmek kolay fakat yaşamak güçtür.’" cümlesinde iki nokta neden kullanılmıştır?', options: ['Açıklama/alıntı öncesi olduğu için', 'Sıralama yaptığı için', 'Heceleri böldüğü için', 'Şiir dizelerini ayırdığı için'], answer: 0, hint: 'İki noktadan sonra not alınan söz açıklanıyor.', explain: 'Açıklama, örnek veya alıntı cümlesi öncesinde iki nokta konur.' },
        { q: 'Aşağıdakilerden hangisi EĞİK ÇİZGİNİN (/) kullanım alanına örnektir?', options: ['Kırmızı gülün alı var / Kolay kolay gelir miydi bir Mustafa Kemal', 'Evet / yarın geliyorum.', 'bil / im', 'TDK / den'], answer: 0, hint: 'Yan yana yazılan şiir dizelerini bul.', explain: 'Şiir dizeleri yan yana yazıldığında aralarına eğik çizgi (/) konur.' }
      ]
    },
    {
      week: 33, term: 2, book: 2, themeId: 't6', themeNumber: 6, themeTitle: 'Lider Ruhlar',
      title: 'Çok Anlamlılık: Gerçek, Mecaz ve Terim Anlam',
      textRef: '2. Kitap, s. 122–129 • Yunus Emrem',
      duration: '6 dk',
      focus: 'Bağlama göre çok anlamlılık, gerçek–mecaz–terim anlam ayrımı ve Yunus Emre',
      remember: 'Bir sözcüğün farklı cümlelerde (bağlamlarda) yeni anlamlar kazanmasına ÇOK ANLAMLILIK denir. Bir sözcüğün gerçek mi mecaz mı olduğunu daima cümlenin bütünü belirler.',
      points: [
        'Gerçek Anlam: Sözcük söylendiğinde akla gelen ilk, temel anlam ("Çay çok sıcaktı.").',
        'Mecaz Anlam: Gerçek anlamdan tamamen uzaklaşarak kazanılan yeni anlam ("Misafirlere karşı çok sıcaktı.", "Çağlara ışık tuttu.").',
        '"Yunus Emrem" şiirinde bağlam (s. 125): "er" → yetenekli, olgun kimse • "post" → makam • "gönül" → sevgi ve düşünüş kaynağı • "hoş seda" → ardından iyilikle anılan güzel iz.'
      ],
      examples: [
        'Şiirden örtük anlam: "Sen olmazsan hem açım hem susuzum" → Fiziksel açlık değil, sevgi ve hoşgörü eksikliği anlatılır.'
      ],
      tip: 'Sözcükte anlam sorularında kelimenin kendisine değil, CÜMLENİN TAMAMINA bakarak karar ver!',
      quiz: [
        { q: '"Yunus Emrem" şiirinde geçen "Pir ne imiş, post ne imiş" dizesinde "post" kelimesi hangi anlamdadır?', options: ['Tüylü hayvan derisi', 'Makam / mevki', 'Mektup dağıtımı', 'Kıyafet'], answer: 1, hint: '2. Kitap s. 125 anlam eşleştirme etkinliğini hatırla.', explain: 'Bağlama göre "post", tasavvuf ve liderlik geleneğinde "makam" anlamında kullanılmıştır.' },
        { q: 'Aşağıdaki cümlelerden hangisinde "sıcak" sözcüğü MECAZ anlamda kullanılmıştır?', options: ['Sıcak çorba içimizi ısıttı.', 'Yazın hava çok sıcak oluyor.', 'Yeni komşularımız bize çok sıcak davrandı.', 'Sıcak suya elini sokma.'], answer: 2, hint: 'Isı ölçüsü değil "samimi, güler yüzlü" anlamı taşıyan cümleyi bul.', explain: '"sıcak davranmak" samimi ve içten olmak anlamında mecazdır.' },
        { q: '"Sen olmazsan hem açım hem susuzum" dizesinde şair aslında neyin eksikliğini vurgulamaktadır?', options: ['Yemek ve su bulamamanın', 'Yunus Emre’nin temsil ettiği sevgi, hoşgörü ve manevi değerlerin', 'Yolculuk yapamamanın', 'Kış mevsiminin'], answer: 1, hint: '2. Kitap s. 125 "3. Anlayalım" etkinliğini düşün.', explain: 'Şair fiziksel açlığı değil, Yunus Emre’nin sevgi ve birlik anlayışına duyulan ihtiyacı anlatır.' },
        { q: '"Yunus Emre çağları aşıp giden bir HOŞ SEDA olup kalır." dizesindeki "hoş seda" ne anlama gelir?', options: ['Yüksek gürültü', 'İnsanın ardından sevgi ve iyilikle anılmasını sağlayan güzel iz', 'Müzik aleti', 'Rüzgâr sesi'], answer: 1, hint: 'Güzel anılarla hatırlanan kalıcı ün.', explain: 'Hoş seda, geride bırakılan güzel ün ve hayırla anılan iz demektir.' }
      ]
    },
    {
      week: 34, term: 2, book: 2, themeId: 't6', themeNumber: 6, themeTitle: 'Lider Ruhlar',
      title: '5N1K ile Problem Çözme ve Kültürel Miras (Jale İnan)',
      textRef: '2. Kitap, s. 130–137 • Tarihimizin Gizli Kahramanları: Jale İnan',
      duration: '6 dk',
      focus: '5N1K analizi, problem çözme basamakları ve arkeoloji/kültürel miras bilinci',
      remember: '5N1K (Ne? Nerede? Ne zaman? Nasıl? Neden/Niçin? Kim?) soruları bir haberi, metni veya problemi eksiksiz analiz etmemizi sağlar.',
      points: [
        'Prof. Dr. Jale İnan, Türkiye’nin ilk kadın arkeologlarındandır; Perge ve Side antik kentlerinde kazılar yapmış ve yurt dışına kaçırılan "Yorgun Herkül" heykelinin iadesi için büyük mücadele vermiştir.',
        'Problem Çözme Adımları: 1) Problemi tanımla 2) Neden ve sonuçlarını belirle 3) Farklı çözüm yolları üret 4) En uygun çözümü gerekçesiyle seç.',
        'Kültürel mirasımıza sahip çıkmak, geçmiş uygarlıkların izlerini geleceğe taşımaktır (Şanlıurfa Soğmatar’daki 5 bin yıllık oyuncak, Marcus Aurelius heykelinin Türkiye’ye iadesi).'
      ],
      examples: [
        'Söz Varlığı: arkeoloji (kazı bilimi), kültürel miras, iade (geri verme).'
      ],
      tip: 'Bir haber metnini okurken 5N1K sorularını sor; hangi sorunun cevabı metinde yoksa o bilgi eksik demektir!',
      quiz: [
        { q: 'Perge antik kentinde kazılar yapan ve "Yorgun Herkül" heykelinin ülkemize dönüşü için mücadele eden arkeologumuz kimdir?', options: ['Jale İnan', 'Sümeyye Boyacı', 'İdil Biret', 'Sabiha Gökçen'], answer: 0, hint: '2. Kitap s. 130 dinleme/izleme içeriğini hatırla.', explain: 'Prof. Dr. Jale İnan, "Yorgun Herkül" heykelinin yurda dönmesinde büyük rol oynamıştır.' },
        { q: 'Eski uygarlıklardan kalan kalıntıları kazı ve bilimsel yöntemlerle inceleyen bilim dalı hangisidir?', options: ['Arkeoloji', 'Biyomimetik', 'Astronomi', 'Botanik'], answer: 0, hint: 'Jale İnan’ın uzmanlık alanı nedir?', explain: 'Kazı bilimine arkeoloji denir.' },
        { q: '"Şanlıurfa’daki Soğmatar Antik Kenti’nde 5 bin yıllık oyuncak at arabası bulundu." cümlesinde hangi 5N1K sorusunun cevabı VARDIR?', options: ['Nerede? ve Ne bulundu?', 'Kim buldu?', 'Saat kaçta bulundu?', 'Neden gömülmüştü?'], answer: 0, hint: 'Cümlede açıkça yazan yer ve nesneye bak.', explain: 'Nerede (Şanlıurfa/Soğmatar) ve Ne (5 bin yıllık oyuncak at arabası) sorularının cevabı vardır.' },
        { q: 'Problem çözme sürecinin en sağlıklı ilk adımı hangisidir?', options: ['Problemi doğru biçimde tanımlayıp nedenlerini incelemek', 'Sorunu görmezden gelmek', 'Başkalarını suçlamak', 'Düşünmeden rastgele karar vermek'], answer: 0, hint: 'Çözüm üretmeden önce neyi netleştirmeliyiz?', explain: 'Önce problem açıkça tanımlanır, ardından neden–sonuç ilişkisiyle çözüm yolları üretilir.' }
      ]
    },
    {
      week: 35, term: 2, book: 2, themeId: 't6', themeNumber: 6, themeTitle: 'Lider Ruhlar',
      title: 'Biyografi ve Benzerlik İşlevli Söz Varlığı (Piri Reis & İbni Sina)',
      textRef: '2. Kitap, s. 138–148 • Türk Denizcileri – Piri Reis',
      duration: '6 dk',
      focus: 'Biyografi türü, benzerlik işlevli söz varlığı (gibi, sanki, âdeta, benzer şekilde)',
      remember: 'Tanınmış bir kişinin yaşamını, çalışmalarını ve başarılarını 3. kişi ağzıyla ("O...") anlatan bilgilendirici metinlere BİYOGRAFİ denir.',
      points: [
        'Piri Reis, dayısı Kemal Reis’in yanında yetişmiş, Barbaros Hayrettin Paşa’nın takdirini kazanmış, gittiği her kıyıyı ölçüp not alarak ünlü Dünya Haritası’nı ve Kitâb-ı Bahriye’yi hazırlamıştır.',
        'Benzerlik İşlevli Söz Varlığı (s. 146 İbni Sina metni): sanki, âdeta, gibi, benzer şekilde, tıpkı.',
        'Örnek: "200’ü aşkın kitabıyla SANKİ bir yazı makinesidir.", "ÂDETA rakipsiz bir otoritedir.", "Bir astronom GİBİ gökyüzünü incelemiştir."'
      ],
      examples: [
        'Söz Varlığı: kalyon (büyük yelkenli gemi), otorite (alanında yetkin kişi), bıyıkları yeni terlemek (çok genç olmak).'
      ],
      tip: 'Doğrusunu Bilelim: "adeta" değil "âdeta" şeklinde düzeltme işaretli yazılır!',
      quiz: [
        { q: 'Ünlü bir kişinin hayatını başkasının 3. kişi ağzıyla anlattığı metin türü hangisidir?', options: ['Otobiyografi', 'Biyografi', 'Masal', 'Fabl'], answer: 1, hint: 'Kendi anlatırsa otobiyografi, başkası anlatırsa…', explain: 'Başkasının yaşam öyküsünü anlatan metin türü biyografidir.' },
        { q: '"İbni Sina, sanki bir yazı makinesidir; bir astronom gibi gökyüzünü incelemiştir." cümlesindeki benzerlik işlevli sözcükler hangileridir?', options: ['sanki – gibi', 'yazı – gökyüzü', 'bir – incelemiştir', 'astronom – makine'], answer: 0, hint: '2. Kitap s. 146 etkinliğini hatırla.', explain: '"sanki", "gibi", "âdeta" ve "benzer şekilde" benzerlik işlevli söz varlıklarıdır.' },
        { q: 'Piri Reis’in gittiği her kıyıya sandalla çıkıp bitkileri, toprağı ve mesafeleri ölçerek not alması onun hangi özelliğini gösterir?', options: ['Araştırmacılık, merak ve titizlik', 'Sabırsızlık', 'Dikkatsizlik', 'Unutkanlık'], answer: 0, hint: 'Dünya haritası çizebilmek için gereken bilimsel tutumu düşün.', explain: 'Gözlem yapıp düzenli not tutması Piri Reis’in araştırmacı ve titiz kişiliğini gösterir.' },
        { q: 'Aşağıdakilerden hangisi benzerlik işlevli söz varlığı İÇERMEZ?', options: ['Âdeta rakipsiz bir bilim insanıdır.', 'Benzer şekilde kayaçlar hakkında da yazmıştır.', 'Bir jeolog gibi toprağı inceledi.', '14–15 yaşlarında denize açıldı.'], answer: 3, hint: 'Sadece yaş ve olay bildiren sade cümleyi bul.', explain: 'D seçeneği yalnızca zaman bilgisi verir; benzerlik ifadesi içermez.' }
      ]
    },
    {
      week: 36, term: 2, book: 2, themeId: 't6', themeNumber: 6, themeTitle: 'Lider Ruhlar', isSealWeek: true,
      title: '36. Hafta Büyük Final: Masal Babası ve Türkçe Baş Bilgesi Sınavı',
      textRef: '2. Kitap, s. 149–155 • Masal Babası: Eflatun Cem Güney & Haydi Bitirelim',
      duration: '7 dk',
      focus: 'Eflatun Cem Güney, bilim terimleri, yıl sonu karma Türkçe pekiştirmesi ve Baş Bilge Belgesi',
      remember: 'Tebrikler! 36 haftalık Kelime Seyyahı yolculuğunun son durağındasın. Bu hafta tüm yıl boyunca öğrendiğimiz söz varlığı, ses olayları, yazım–noktalama ve anlam bilgisi becerilerini birleştiriyoruz.',
      points: [
        'Eflatun Cem Güney ("Masal Babası"), derlediği Türk masallarıyla kültürel mirasımızın gelecek nesillere aktarılmasını sağlamıştır.',
        'Bilim Terimleri (s. 153): Işık yılı (ışığın uzayda bir yılda aldığı yol), jeolog (yer bilimci), fay (kayaçların kırılma düzlemi), şarj (elektrik enerjisi yükleme).',
        'Yıl Sonu Altın Özet: 7 Ses Olayı • Kök–Yapım–Çekim Eki • Kısaltma Ekleri (TDK’den, kg’dan, ASELSAN’ın) • 4 Söz Sanatı • 6 Düşünceyi Geliştirme Yolu • 4 Noktalama İşareti.'
      ],
      examples: [
        'Finansal bilinç ve planlama (s. 154): Bir hedefe ulaşmak için birikim yapmak, zamanı ve kaynakları verimli kullanmak liderlik becerisidir.'
      ],
      tip: 'Son 4 sorudan en az 3’ünü doğru cevapla, 6. Mührü kazan ve "6. Sınıf Türkçe Baş Bilgesi" Başarı Belgeni aç!',
      quiz: [
        { q: '"Işığın uzayda bir yılda aldığı yol" tanımı aşağıdaki bilim terimlerinden hangisine aittir?', options: ['Fay', 'Işık yılı', 'Jeolog', 'Şarj'], answer: 1, hint: '2. Kitap s. 153 "Haydi Bitirelim" terim eşleştirmesini hatırla.', explain: 'Işığın bir yılda katettiği uzaklığa "ışık yılı" denir.' },
        { q: 'Derlediği masallarla Türk kültür mirasını gelecek kuşaklara aktaran ve "Masal Babası" unvanıyla tanınan yazarımız kimdir?', options: ['Eflatun Cem Güney', 'Piri Reis', 'Kaşgarlı Mahmut', 'Karamanoğlu Mehmet Bey'], answer: 0, hint: '2. Kitap s. 149 serbest okuma metninin başlığını hatırla.', explain: 'Türk edebiyatında "Masal Babası" unvanı Eflatun Cem Güney’e aittir.' },
        { q: 'Aşağıdaki cümlelerden hangisinde HİÇBİR yazım yanlışı yoktur?', options: ['TDK’dan yeni sözlük aldık.', 'Oysa ki bu kitabı çok sevmiştim.', 'Ben de TDK’den gelen sözlüğü kitaptaki notlarla karşılaştırdım.', 'Zil çaldıkdan sonra bahçeye çıktık.'], answer: 2, hint: 'de bağlacı, TDK’den kısaltması ve kitaptaki benzeşmesini kontrol et!', explain: 'C seçeneğinde bağlaç "de", kısaltma "TDK’den" ve benzeşme "kitaptaki" tamamen doğrudur.' },
        { q: 'Aşağıdaki eşleştirmelerden hangisi 6. sınıf Türkçe müfredatına göre DOĞRUDUR?', options: ['"kitaplık" → Yalnızca çekim eki almıştır.', '"burnu" → Ünlü daralması vardır.', '"Satürn bana göz kırptı." → Kişileştirme sanatı vardır.', '"kg’den" → Kısaltma eki doğru yazılmıştır.'], answer: 2, hint: 'Her seçeneği yıl boyu öğrendiğin kurallarla tek tek ele!', explain: '"Satürn bana göz kırptı." kişileştirme sanatıdır. Diğerleri: kitaplık (yapım eki), burnu (ünlü düşmesi), kg’dan (doğru ek).' }
      ]
    }
  ];

  global.ASIES_TR_WEEKS = (global.ASIES_TR_WEEKS_PART1 || []).concat(WEEKS_PART2);
})(window);

(function (global) {
  'use strict';

  /**
   * 36 Hafta İçin Renkli Özet Tablolar ve O Haftaya Özel Atölye / Oyun / Test Kısayolları
   */
  const WEEK_EXTRAS = {
    1: {
      table: {
        headers: ['Kavram', 'Açıklama', 'Metinden Örnek'],
        rows: [
          ['Tahmin Stratejisi', 'Başlık, görsel ve ipuçlarından sonrasını gerekçeli öngörme', 'Mahmut’un "tepük" kelimesinin kökenini bulacağını tahmin etme'],
          ['İlk Türkçe Sözlük', 'Kaşgarlı Mahmut’un 7500 kelimelik eseri', 'Dîvânu Lugâti’t-Türk'],
          ['Söz Varlığı', 'Metinde öğrenilen yeni ve köklü kelimeler', 'seyyah (gezgin), avlu, tepük (tepmek fiilinden)']
        ]
      },
      shortcuts: [
        { label: 'Hazine Sandığı (1. Tema Kelimeleri)', action: 'vocab', target: 't1' },
        { label: 'Deyim & Kavram Eşleştirme Oyunu', action: 'game', target: 'match' }
      ]
    },
    2: {
      table: {
        headers: ['Virgülün Görevi', 'Örnek Cümle (1. Kitap s. 22)'],
        rows: [
          ['Eş görevli sözcükleri ayırma', 'Umduk, bekledik, düşündük.'],
          ['Sıralı cümleleri ayırma', 'Her gün sabah erken kalkar, kahvaltısını yapardı.'],
          ['Ret, kabul ve teşvik sözleri', 'Evet, dersler başlıyor. / Peki, siz ne düşünürsünüz?'],
          ['Özneden sonra anlam netleştirme', 'O, Türkçenin zenginliklerini bilen biriydi.']
        ]
      },
      shortcuts: [
        { label: 'Hızlı Tekrar: Virgül Kuralları', action: 'quick', target: '' },
        { label: 'Hızlı Yazım & BOM Avı Oyunu', action: 'game', target: 'bom' }
      ]
    },
    3: {
      table: {
        headers: ['Yabancı Sözcük', 'TDK Türkçe Karşılığı', 'Alıntıda Virgül Örneği'],
        rows: [
          ['Drone (Dıron)', 'Uçangöz', 'Tırnaksız alıntı: Türkçe zengindir, dedi.'],
          ['Fotokopi', 'Tıpkıçekim', 'Konuşma çizgisi sonrası: — Cevabı buldun mu, dedi.'],
          ['Mouse / Star', 'Fare / Yıldız', 'Konuşma öncesi: Öğrencisine, — Dil hazinedir, dedi.']
        ]
      },
      shortcuts: [
        { label: 'Türkçe Karşılığını Bul Oyunu', action: 'game', target: 'equiv' },
        { label: 'Hızlı Tekrar Kartları', action: 'quick', target: '' }
      ]
    },
    4: {
      table: {
        headers: ['Açıklayıcı Metin Bölümü', 'Görevi', 'Örnek Metinler (s. 36–41)'],
        rows: [
          ['1. Tanıtım', 'Konu genel hatlarıyla sunulur.', 'Karagöz gölge oyununun tanıtımı'],
          ['2. Açıklama / Detaylandırma', 'Örnekler ve alt başlıklarla derinleştirilir.', 'Kavkı (salyangoz) & Bağa (kaplumbağa) kabuk örnekleri'],
          ['3. Sonuç', 'Ana fikir özetlenir, temel mesaj hatırlatılır.', 'Orhun Yazıtları’nın dil tarihimizdeki önemi']
        ]
      },
      shortcuts: [
        { label: 'Hazine Sandığı (1. Tema)', action: 'vocab', target: 't1' },
        { label: 'Hızlı Tekrar: 3 Metin Yapısı', action: 'quick', target: '' }
      ]
    },
    5: {
      table: {
        headers: ['Şiir Kavramı', 'Tanımı', 'Türküz, Türkçe Konuşuruz Örneği'],
        rows: [
          ['Dize (Mısra)', 'Şiirin her bir satırı', 'Toplam 32 dize'],
          ['Dörtlük', 'Dört dizeden oluşan şiir bölümü', 'Toplam 8 dörtlük (8 × 4 = 32)'],
          ['Ahenk / Nakarat', 'Ses benzerliği ve tekrarlanan dizeler', 'Her dörtlük sonunda "Türküz, Türkçe konuşuruz."']
        ]
      },
      shortcuts: [
        { label: 'Söz Sanatları Analizörü', action: 'lab', target: 'rhetoric' },
        { label: 'Hazine Sandığı (1. Tema)', action: 'vocab', target: 't1' }
      ]
    },
    6: {
      table: {
        headers: ['Kural', 'Doğru Yazım ✅', 'Yanlış Yazım ❌'],
        rows: [
          ['Bağlaç da / de (Ayrı)', 'Uyusun da büyüsün • Bin bilsen de', 'bilsende'],
          ['Soru eki mı / mi (Ayrı)', 'okudun mu? • aldım mı', 'okudunmu?'],
          ['Kalıplaşmış ki (SOMBaHÇeM)', 'oysaki, hâlbuki, sanki, çünkü', 'oysa ki, çün kü'],
          ['İlgi zamiri -ki (Bitişik)', 'Zeytin’inki simsiyah', 'Zeytin’in ki']
        ]
      },
      shortcuts: [
        { label: 'Hızlı Yazım & BOM Avı Oyunu', action: 'game', target: 'bom' },
        { label: '1. Tema 15 Soruluk Değerlendirme Testi', action: 'quiz', target: 't1' }
      ]
    },
    7: {
      table: {
        headers: ['Hikâye Unsuru', 'Cepheye Koşan At (1. Kitap s. 68–75)'],
        rows: [
          ['Şahıs / Varlık Kadrosu', 'Ahmet, kısrağı Gülcemâl, subay, köylüler, ihtiyar ana'],
          ['Yer (Mekân)', 'Kırıkkale – Bedesten Köyü, ahır, köy meydanı'],
          ['Zaman', '10 Ağustos 1921 (Millî Mücadele / Tekâlif-i Millîye)'],
          ['Olay Örgüsü', 'Atın tımarı → Yardım çağrısı → Köylülerin fedakârlığı → Gülcemâl’in uğurlanışı']
        ]
      },
      shortcuts: [
        { label: 'Hazine Sandığı (2. Tema Kelimeleri)', action: 'vocab', target: 't2' },
        { label: 'Deyim & Kavram Eşleştirme', action: 'game', target: 'match' }
      ]
    },
    8: {
      table: {
        headers: ['Kök Türü', 'Test Yöntemi ("-mak/-mek")', 'Ders Kitabı Örnekleri'],
        rows: [
          ['İsim Kökü', '"-mak/-mek" ALAMAZ', 'kitap, vatan, bayrak, düş, toprak'],
          ['Fiil Kökü', '"-mak/-mek" ALABİLİR', 'duy-mak, ol-mak, bil-mek, koş-mak'],
          ['Anlam Bağı Şartı', 'Kök ile kelime anlamca ilişkili olmalı', 'düş → düşünce ✅ | bal → balık ❌']
        ]
      },
      shortcuts: [
        { label: 'Kök & Ek Çözümleyici Atölyesi', action: 'lab', target: 'root' },
        { label: 'Hızlı Tekrar: Kök ve Ekler', action: 'quick', target: '' }
      ]
    },
    9: {
      table: {
        headers: ['Karşılaştırma', 'Bulunma Eki (-da/-de/-ta/-te)', 'Bağlaç (da / de)'],
        rows: [
          ['Yazılış', 'Önceki sözcüğe BİTİŞİK', 'Önceki sözcükten AYRI'],
          ['Çıkarılırsa', 'Cümlenin anlamı BOZULUR', 'Anlam BOZULMAZ (daralır)'],
          ['ta / te olma', 'OLUR (Posof’ta, Harput’ta)', 'ASLA ta/te OLMAZ!'],
          ['Özel isim kesmesi', 'Kesme alır (Antalya’da)', 'ASLA kesme almaz (Kerem de)']
        ]
      },
      shortcuts: [
        { label: 'Hızlı Yazım & BOM Avı Oyunu', action: 'game', target: 'bom' },
        { label: 'Söz Sanatları Analizörü (Benzetme)', action: 'lab', target: 'rhetoric' }
      ]
    },
    10: {
      table: {
        headers: ['Ek Türü', 'Etkisi', 'Örnekler (1. Kitap s. 77, 95)'],
        rows: [
          ['Yapım Eki', 'Anlamı değiştirir, YENİ kelime türetir.', 'duy-gu, kitap-lık, kitap-çı, düşün-ce, bayrak-sız'],
          ['Çekim Eki', 'Anlamı değiştirmez; zaman, hâl, çoğul, kişi verir.', 'ol-du, kitap-lar, kitab-a, vatan-ımız'],
          ['Birlikte Kullanım', 'Önce yapım, sonra çekim eki gelir.', 'kitap + lık (yapım) + ım (çekim) + da (çekim)']
        ]
      },
      shortcuts: [
        { label: 'Kök & Ek Çözümleyici Atölyesi', action: 'lab', target: 'root' },
        { label: 'Hızlı Tekrar Kartları', action: 'quick', target: '' }
      ]
    },
    11: {
      table: {
        headers: ['Yazma Basamağı', 'Bu Adımda Ne Yapılır? (1. Kitap s. 108)'],
        rows: [
          ['1. Planlama', 'Konu, amaç, hedef kitle ve ana düşünceler belirlenir.'],
          ['2. Taslak Oluşturma', 'Metnin giriş–gelişme–sonuç ana yapısı kaleme alınır.'],
          ['3. Gözden Geçirme', 'İçerik akışı, yazım ve noktalama hataları düzeltilir.'],
          ['4. Paylaşma', 'Yazının son hâli arkadaşlarla veya panoda paylaşılır.']
        ]
      },
      shortcuts: [
        { label: 'Hazine Sandığı (2. Tema)', action: 'vocab', target: 't2' },
        { label: 'Deyim & Kavram Eşleştirme', action: 'game', target: 'match' }
      ]
    },
    12: {
      table: {
        headers: ['Kavram', 'Doğru Örnek ✅', 'Tuzak / Dikkat ❌'],
        rows: [
          ['Zıt (Karşıt) Anlam', 'soğuk–sıcak, aşağı–yukarı, ilk–son', 'gelmek–gelmemek (olumsuz, zıt değil!)'],
          ['Benzetme (Teşbih)', 'Bir ordu gibi çıkar o tek asker Samsun’a', '"gibi" olmadan da benzetme olabilir'],
          ['2. Tema Özeti', 'Kök, Yapım–Çekim Eki, -da/-de, Benzetme', 'Mühür haftası: 3/4 ile Bağımsızlık Mührü!']
        ]
      },
      shortcuts: [
        { label: '2. Tema 15 Soruluk Değerlendirme Testi', action: 'quiz', target: 't2' },
        { label: 'Kök & Ek Çözümleyici', action: 'lab', target: 'root' }
      ]
    },
    13: {
      table: {
        headers: ['Ses Olayı', 'Kural', 'Ders Kitabı Örnekleri (s. 128–129)'],
        rows: [
          ['Kaynaştırma (YaŞaSıN)', 'İki ünlü arasına y, ş, s, n girer.', 'Danimarka’nın, Danimarka’ya, ikişer, arabası'],
          ['Ünlü Düşmesi (Çekim)', '2. hecedeki dar ünlü (ı, i, u, ü) düşer.', 'burun → burnu, alın → alnım, akıl → aklı'],
          ['Ünlü Düşmesi (Türetme)', 'Yapım eki alırken ünlü düşer.', 'sızı + la → sızlamak, oyun + a → oynamak']
        ]
      },
      shortcuts: [
        { label: 'Ses Olayları Dedektörü Atölyesi', action: 'lab', target: 'sound' },
        { label: 'Ses Olayı Avcısı Oyunu', action: 'game', target: 'sound' }
      ]
    },
    14: {
      table: {
        headers: ['Kavram', 'Nasıl Ayırt Ederiz?', 'Örnek (Mısır – İspanya – Norveç)'],
        rows: [
          ['Sayısal Veriler', 'Sayı, uzunluk, ağırlık, tarih, yüzde', 'Keops Piramidi 130 m uzunluk, 5 milyon ton ağırlık'],
          ['Nesnel Yargı', 'Kanıtlanabilir, kişiden kişiye değişmez', 'Norveç’in başkenti Oslo’dur.'],
          ['Öznel Yargı', 'Kişisel beğeni ve yorum içerir', 'Fiyortlar Norveç’e eşsiz bir güzellik katar.']
        ]
      },
      shortcuts: [
        { label: 'Söz Sanatları & Düşünce Analizörü', action: 'lab', target: 'rhetoric' },
        { label: 'Hazine Sandığı (3. Tema)', action: 'vocab', target: 't3' }
      ]
    },
    15: {
      table: {
        headers: ['Konu', 'Kural', 'Örnekler (1. Kitap s. 139–141)'],
        rows: [
          ['Ünlü Daralması', 'a / e + -yor → ı, i, u, ü (ve ye-/de-)', 'selamlıyor, istiyor, parlıyor, yiyelim, diye'],
          ['Ünsüz Yumuşaması', 'p, ç, t, k + ünlü → b, c, d, g/ğ', 'sıcaklığı, kitabı, ağacı, geçidi'],
          ['İki Nokta (:)', 'Örnek, açıklama veya karşılıklı konuşma', 'Ayşe: Merhaba! / Paella: Safranlı pilavdır.']
        ]
      },
      shortcuts: [
        { label: 'Ses Olayları Dedektörü Atölyesi', action: 'lab', target: 'sound' },
        { label: 'Ses Olayı Avcısı Oyunu', action: 'game', target: 'sound' }
      ]
    },
    16: {
      table: {
        headers: ['Kavram', 'İşlevi', 'Örnekler (1. Kitap s. 148–151)'],
        rows: [
          ['Tanık Gösterme', 'Güvenilen birinin sözünü alıntılama', 'Atatürk’ün "En gerçek yol gösterici ilimdir, fendir." sözü'],
          ['Zıtlık İfadeleri', 'Düşüncenin yönünü olumludan olumsuza çevirme', 'ama, fakat, ancak, lakin, hâlbuki, oysa, tam tersine'],
          ['Bilgilendirici Metin', '3 temel bölüm sırası', 'Giriş → Gelişme → Sonuç']
        ]
      },
      shortcuts: [
        { label: 'Söz Sanatları & Düşünce Analizörü', action: 'lab', target: 'rhetoric' },
        { label: 'Hızlı Tekrar Kartları', action: 'quick', target: '' }
      ]
    },
    17: {
      table: {
        headers: ['Ses Olayı / Ek', 'Kural', 'Örnekler (1. Kitap s. 151, 161–163)'],
        rows: [
          ['Ünsüz Benzeşmesi', 'FıSTıKÇı ŞaHaP + c, d, g → ç, t, k', 'ağaçtan, kitapçı, mutfakta, çalışkan'],
          ['Ünsüz Türemesi', 'Son ünsüzün ikizleşmesi', 'hissetmek, affetmek, hakkı'],
          ['Ünlü Türemesi', 'Tek heceli kelime + -cık/-cik', 'daracık, gencecik, azıcık, biricik'],
          ['Yapım Ekleri', '-ca, -cı, -cık, -lık görevleri', 'Türkçe, balıkçı/inatçı, bademcik, iyilik/müdürlük']
        ]
      },
      shortcuts: [
        { label: 'Ses Olayları Dedektörü Atölyesi', action: 'lab', target: 'sound' },
        { label: 'Kök & Ek Çözümleyici', action: 'lab', target: 'root' }
      ]
    },
    18: {
      table: {
        headers: ['1. Dönem Özet Başlığı', 'Temel Kural / Ayrım'],
        rows: [
          ['Öyküleyici Metin', 'Serim (tanıtım) → Düğüm (olay/merak) → Çözüm (sonuç)'],
          ['Çoklu Ortam İşlevleri', 'Tek başına anlam • Anlamı destekleme • Eş anlam oluşturma'],
          ['7 Ses Olayı Tam Liste', 'Kaynaştırma • Ünlü Düşmesi/Daralması/Türemesi • Ünsüz Yumuşaması/Benzeşmesi/Türemesi']
        ]
      },
      shortcuts: [
        { label: '3. Tema 15 Soruluk Değerlendirme Testi', action: 'quiz', target: 't3' },
        { label: 'Ses Olayı Avcısı Oyunu', action: 'game', target: 'sound' }
      ]
    },
    19: {
      table: {
        headers: ['Kavram', 'Tanımı', 'Yeni Mahalleye Alışma Kılavuzu Örneği'],
        rows: [
          ['Abartma (Mübalağa)', 'Olduğundan çok büyük veya küçük gösterme', 'Koltukların yerini "bir milyonuncu kez" değiştirirken'],
          ['Çıkarım Yapma', 'İpuçlarından metinde açıkça yazmayanı bulma', 'Maddelerin üstünü çizmesi → mahalleye alıştığı çıkarılır'],
          ['Kalıp İfadeler', 'Nezaket ve samimiyet sözleri', 'Hoş bulduk, kolay gelsin, ellerine sağlık']
        ]
      },
      shortcuts: [
        { label: 'Söz Sanatları Analizörü', action: 'lab', target: 'rhetoric' },
        { label: 'Hazine Sandığı (4. Tema)', action: 'vocab', target: 't4' }
      ]
    },
    20: {
      table: {
        headers: ['Yanlış Yazım ❌', 'Doğru Yazım ✅', 'İlgili Ses Olayı'],
        rows: [
          ['başlıyacaktım', 'başlayacaktım', 'Gereksiz daralma yapılmaz'],
          ['sevinçimi', 'sevincimi', 'Ünsüz yumuşaması (ç → c)'],
          ['kitapdaki / çaldıkdan', 'kitaptaki / çaldıktan', 'Ünsüz benzeşmesi (p/k + d → t)'],
          ['hisediyordum / bircik / dinleyordu', 'hissediyordum / biricik / dinliyordu', 'Ünsüz türemesi / Ünlü türemesi / Daralma']
        ]
      },
      shortcuts: [
        { label: 'Ses Olayları Canlı Düzeltme Atölyesi', action: 'lab', target: 'sound' },
        { label: 'Hızlı Yazım & BOM Avı Oyunu', action: 'game', target: 'bom' }
      ]
    },
    21: {
      table: {
        headers: ['Metin Yapısı', 'İpucu Sözcükler', 'Ne Zaman Kullanılır?'],
        rows: [
          ['Sıralı / Kronolojik', 'ilk olarak, önce, sonra, ardından, o esnada, en son', 'Olay veya işlem adımlarını zaman sırasıyla verirken'],
          ['Karşılaştırma–Zıtlık', 'oysa, fakat, ancak, benzer olarak, öte yandan', 'İki şeyin benzer ve farklı yönlerini kıyaslarken'],
          ['Beden Dili', 'Göz teması, gülümseme, mimik, duruş', 'Sözlü iletişimi güçlendiren evrensel iletişim dili']
        ]
      },
      shortcuts: [
        { label: 'Hızlı Tekrar: 3 Metin Yapısı', action: 'quick', target: '' },
        { label: 'Hazine Sandığı (4. Tema)', action: 'vocab', target: 't4' }
      ]
    },
    22: {
      table: {
        headers: ['Geçiş İfadesi Grubu', 'Sözcükler', 'Cümledeki Görevi'],
        rows: [
          ['Açıklama / Örnekleme', 'yani, mesela, örneğin, özellikle', 'Düşünceyi somutlaştırır ve açar'],
          ['Yön Değiştirme', 'ama, fakat, bununla birlikte, öte yandan', 'Farklı veya zıt bir bakış açısına geçer'],
          ['Özetleme / Sonuç', 'sonuç olarak, kısacası, böylece, demek ki', 'Anlatılanları toparlayıp sonuca bağlar']
        ]
      },
      shortcuts: [
        { label: 'Deyim & Kavram Eşleştirme Oyunu', action: 'game', target: 'match' },
        { label: 'Hazine Sandığı (4. Tema)', action: 'vocab', target: 't4' }
      ]
    },
    23: {
      table: {
        headers: ['Sen Dili (Suçlayıcı) ❌', 'Ben Dili (Yapıcı) ✅', 'İletişime Katkısı'],
        rows: [
          ['"Çok kabasın!"', '"Kaba davranman beni üzüyor."', 'Kişiyi değil davranışı eleştirir'],
          ['"Çok gürültü yapıyorsun!"', '"Gürültü olduğunda odaklanamıyorum."', 'Empati kurmayı ve çözümü kolaylaştırır'],
          ['"Hep geç kalıyorsun!"', '"Geç kalınca seni merak ediyorum."', 'Savunma yerine anlayış oluşturur']
        ]
      },
      shortcuts: [
        { label: 'Söz Sanatları & Düşünce Analizörü', action: 'lab', target: 'rhetoric' },
        { label: 'Hızlı Tekrar: Ben Dili', action: 'quick', target: '' }
      ]
    },
    24: {
      table: {
        headers: ['İletişim Tarihi / Dinleme', 'Temel Bilgiler (2. Kitap s. 50–61)'],
        rows: [
          ['Kronolojik Sıra', 'Hiyeroglif → Taş semboller → Duman → Güvercin → Mors → 1-0 İkili kod'],
          ['İyi Dinleyici', 'Dikkatini verir, söz kesmez, görgü kurallarına uyar, önemli yerleri not alır'],
          ['Sokrates’in Sözü', 'Gerçek (sahici) dostun az ama çok kıymetli olduğunu vurgular']
        ]
      },
      shortcuts: [
        { label: '4. Tema 15 Soruluk Değerlendirme Testi', action: 'quiz', target: 't4' },
        { label: 'Deyim & Kavram Eşleştirme', action: 'game', target: 'match' }
      ]
    },
    25: {
      table: {
        headers: ['Konu', 'Kural / Tanım', 'Dünya ve Zaman Örneği (s. 66–75)'],
        rows: [
          ['Terim Anlam', 'Bilim, sanat veya spor dalına özel sözcük', 'elips, yörünge, eksen, gezegen'],
          ['Kişileştirme (Teşhis)', 'İnsan dışı varlığa insan özelliği verme', 'afacan aydede, yusyuvarlak gülümserken'],
          ['Eğik Çizgi (/)', 'Yan yana yazılan şiir dizelerini ayırma', 'Üstümüzde gök çadır / Yeryüzü uykudadır']
        ]
      },
      shortcuts: [
        { label: 'Söz Sanatları Analizörü', action: 'lab', target: 'rhetoric' },
        { label: 'Hazine Sandığı (5. Tema Terimleri)', action: 'vocab', target: 't5' }
      ]
    },
    26: {
      table: {
        headers: ['Kısaltma Türü', 'Ek Getirme Kuralı', 'Doğru Örnekler (2. Kitap s. 83) ✅'],
        rows: [
          ['Küçük harfli', 'Kelimenin AÇILIMI okunur', 'cm’yi (santimetreyi) • kg’dan (kilogramdan) • mm’den'],
          ['Büyük harfli (tek tek)', 'SON HARF okunur ("K" = "ke"!)', 'TDK’den • TRT’de • TTK’nin • THY’de'],
          ['Kelime gibi okunan', 'Kısaltmanın OKUNUŞU esas alınır', 'ASELSAN’ın • NATO’dan • UNESCO’ya']
        ]
      },
      shortcuts: [
        { label: 'Kısaltma Ek Makinesi Atölyesi', action: 'lab', target: 'abbr' },
        { label: 'Hızlı Yazım & BOM Avı Oyunu', action: 'game', target: 'bom' }
      ]
    },
    27: {
      table: {
        headers: ['Doğa İlhamı (Biyomimetik)', 'Teknolojik Tasarım', '6 Düşünceyi Geliştirme Yolu'],
        rows: [
          ['Nilüfer çiçeği (Lotus)', 'Su ve toz tutmayan kumaşlar', 'Tanımlama (T) • Örneklendirme (Ö)'],
          ['Yarasa (ses dalgaları)', 'Gelişmiş radar sistemleri', 'Karşılaştırma (K) • Benzetme (B)'],
          ['Yalıçapkını gagası', 'Hızlı tren burun tasarımı', 'Sayısal Veriler (SV) • Tanık Gösterme (TG)']
        ]
      },
      shortcuts: [
        { label: 'Söz Sanatları & Düşünce Analizörü', action: 'lab', target: 'rhetoric' },
        { label: 'Hazine Sandığı (5. Tema)', action: 'vocab', target: 't5' }
      ]
    },
    28: {
      table: {
        headers: ['Strateji / Yazım Kuralı', 'Açıklama ve Doğru Örnek (s. 94–97)'],
        rows: [
          ['Ön Bilgileri Harekete Geçirme', 'Okumadan önce bildiklerini not et → Okuyunca yenilerle karşılaştır'],
          ['Gün / Ay Yazımı', 'Tarih yoksa küçük: "geçen hafta cumartesi" ✅ • Tarih varsa büyük: "26 Ağustos Cumartesi" ✅'],
          ['Düzeltme İşaretli Sözler', 'hâle, âdeta, rengârenk (2. Kitap s. 95 Doğrusunu Bilelim)']
        ]
      },
      shortcuts: [
        { label: 'Hızlı Yazım & BOM Avı Oyunu', action: 'game', target: 'bom' },
        { label: 'Hazine Sandığı (5. Tema)', action: 'vocab', target: 't5' }
      ]
    },
    29: {
      table: {
        headers: ['Dil Bilgisi / Söz Sanatı', 'Kural & Örnek (2. Kitap s. 101–104)'],
        rows: [
          ['Özne–Yüklem Uyumu', 'Annem, babam ve ben gittik ✅ (gittim ❌) • Keşke biz de uçabilseydik ✅'],
          ['Şart İfadeleri', '-sa/-se, eğer, şayet, ise, -dıkça, -ınca, şu şartla'],
          ['4 Söz Sanatı', 'Benzetme (paten pisti gibi) • Kişileştirme (Satürn göz kırptı) • Konuşturma (Plüton söyledi) • Abartma (binlerce kez)']
        ]
      },
      shortcuts: [
        { label: 'Söz Sanatları Analizörü', action: 'lab', target: 'rhetoric' },
        { label: 'Hızlı Tekrar Kartları', action: 'quick', target: '' }
      ]
    },
    30: {
      table: {
        headers: ['İşaret / Konu', 'Görevi', 'Örnek (2. Kitap s. 110–111)'],
        rows: [
          ['Kısa Çizgi (-)', 'Fiil kökü ve heceleme', '"bul-" kökü • bi-yo-mi-mik-ri'],
          ['Eğik Çizgi (/)', 'Yan yana yazılan şiir dizeleri', 'Bir küçük çocukla / Bir küçücük kuş'],
          ['Pasif Soğutma', 'Termit yuvalarından (30,5 °C) esinlenen bina', 'Eastgate Complex (31.000 m²)']
        ]
      },
      shortcuts: [
        { label: '5. Tema 15 Soruluk Değerlendirme Testi', action: 'quiz', target: 't5' },
        { label: 'Kısaltma Ek Makinesi', action: 'lab', target: 'abbr' }
      ]
    },
    31: {
      table: {
        headers: ['Tür / Kavram', 'Ayırt Edici Özellik', '6. Temadaki Örnek'],
        rows: [
          ['Otobiyografi', 'Kişi KENDİ yaşamını 1. kişi ("Ben...") ile anlatır', 'Sümeyye Boyacı ("Ben, 2003 yılında Eskişehir’de doğdum...")'],
          ['Biyografi', 'Başkasının yaşamı 3. kişi ("O...") ile anlatılır', 'Piri Reis, Jale İnan, Eflatun Cem Güney'],
          ['Yapıcı Metin Eleştirisi', 'Ölçütlere göre güçlü ve geliştirilebilir yönleri gerekçelendirme', 'İlham vericilik, cümle anlaşılırlığı, görsel uyumu']
        ]
      },
      shortcuts: [
        { label: 'Hazine Sandığı (6. Tema)', action: 'vocab', target: 't6' },
        { label: 'Deyim & Kavram Eşleştirme', action: 'game', target: 'match' }
      ]
    },
    32: {
      table: {
        headers: ['Noktalama İşareti', 'Deniz Feneri Görevi (s. 121)', 'Örnek'],
        rows: [
          ['Virgül (,)', 'Ret, kabul, teşvik sözleri sonrası', 'Evet, İdil Biret ünlü piyanistimizdir.'],
          ['İki Nokta (:)', 'Açıklama, örnekleme veya liste öncesi', 'Şu sözü not aldı: "Düşünmek kolay..."'],
          ['Kısa Çizgi (-)', 'Kök, gövde ve ek ayrımı', '"Bilim" kelimesi "bil-im" şeklinde ayrılır.'],
          ['Eğik Çizgi (/)', 'Yan yana yazılan şiir dizelerini ayırma', 'Kırmızı gülün alı var / Kolay kolay gelir miydi...']
        ]
      },
      shortcuts: [
        { label: 'Hızlı Tekrar: Noktalama İşaretleri', action: 'quick', target: '' },
        { label: 'Kök & Ek Çözümleyici', action: 'lab', target: 'root' }
      ]
    },
    33: {
      table: {
        headers: ['Anlam Katmanı', 'Açıklama', 'Bağlam Örneği'],
        rows: [
          ['Gerçek (Temel) Anlam', 'Akla gelen ilk, sözlük anlamı', 'Odanın ışığı yandı. / Çay çok sıcaktı.'],
          ['Mecaz Anlam', 'Gerçek anlamdan uzaklaşan yeni anlam', 'Yunus Emre çağlara ışık tuttu. / Çok sıcak davrandı.'],
          ['Bağlamda Çok Anlamlılık', 'Yunus Emrem şiiri (s. 125)', 'er → olgun/yetenekli kimse • post → makam']
        ]
      },
      shortcuts: [
        { label: 'Hazine Sandığı (6. Tema)', action: 'vocab', target: 't6' },
        { label: 'Deyim & Kavram Eşleştirme', action: 'game', target: 'match' }
      ]
    },
    34: {
      table: {
        headers: ['5N1K / Problem Çözme', 'Soru / Basamak', 'Uygulama Örneği (Jale İnan)'],
        rows: [
          ['5N1K Soruları', 'Ne? Nerede? Ne zaman? Nasıl? Neden? Kim?', 'Şanlıurfa’da 5 bin yıllık oyuncak at arabası bulundu.'],
          ['1–2. Adım', 'Problemi tanımla ve neden–sonuçlarını incele', 'Yorgun Herkül heykelinin yurt dışına kaçırılması'],
          ['3–4. Adım', 'Birden fazla çözüm üret, en uygununu seç', 'Bilimsel kanıt ve kararlı hukuki mücadeleyle iade']
        ]
      },
      shortcuts: [
        { label: 'Hazine Sandığı (6. Tema)', action: 'vocab', target: 't6' },
        { label: 'Hızlı Tekrar Kartları', action: 'quick', target: '' }
      ]
    },
    35: {
      table: {
        headers: ['Benzerlik İfadesi', 'İbni Sina Metninden Örnek (2. Kitap s. 146)'],
        rows: [
          ['sanki', '200’ü aşkın kitabıyla SANKİ bir yazı makinesidir.'],
          ['âdeta', 'İbni Sina ÂDETA rakipsiz bir otorite kabul edilir.'],
          ['gibi', 'Bir astronom GİBİ gökyüzünü incelemiştir.'],
          ['benzer şekilde', 'BENZER ŞEKİLDE bir jeologmuş gibi kayaçları yazmıştır.']
        ]
      },
      shortcuts: [
        { label: 'Söz Sanatları & Düşünce Analizörü', action: 'lab', target: 'rhetoric' },
        { label: 'Hazine Sandığı (6. Tema)', action: 'vocab', target: 't6' }
      ]
    },
    36: {
      table: {
        headers: ['Yıl Sonu Bilim Terimi / Kural', 'Tanımı / Altın Kontrol'],
        rows: [
          ['Işık yılı / Jeolog / Fay', 'Işığın 1 yılda aldığı yol / Yer bilimci / Kayaç kırığı'],
          ['Yazım & Kısaltma', 'TDK’den ✅ • kg’dan ✅ • ASELSAN’ın ✅ • oysaki ✅ • kitaptaki ✅'],
          ['6. Sınıf Final Kontrolü', '7 Ses Olayı • 4 Söz Sanatı • 6 Düşünce Yolu • 4 Noktalama İşareti']
        ]
      },
      shortcuts: [
        { label: '6. Tema 15 Soruluk Değerlendirme Testi', action: 'quiz', target: 't6' },
        { label: 'Karma 18 Soruluk Yıl Sonu Denemesi', action: 'quiz', target: 'mixed' }
      ]
    }
  };

  if (Array.isArray(global.ASIES_TR_WEEKS)) {
    global.ASIES_TR_WEEKS.forEach(function (w) {
      const extra = WEEK_EXTRAS[w.week];
      if (extra) {
        w.table = extra.table;
        w.shortcuts = extra.shortcuts;
      }
    });
  }
})(window);
