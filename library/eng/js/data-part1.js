/**
 * ASIES İngilizce — 6. Sınıf Müfredat Veri Bankası (Bölüm 1: Tema 1 - Tema 4)
 * Kaynaklar:
 *  - 2026-2027 6. Sınıf MEB İngilizce Ders Kitabı (Türkiye Yüzyılı Maarif Modeli)
 *  - MultiEnglish Year 6 Workbook (ÇKÇKL)
 *  - 6. Sınıf Unit 3: Downtown Çalışma Fasikülü (karşılaştırma soruları entegreli)
 */
(function (global) {
  'use strict';

  global.ENG_THEMES = global.ENG_THEMES || [];

  const THEMES_PART_1 = [
    /* =====================================================================
       THEME 1: SCHOOL LIFE & EDUCATION
       ===================================================================== */
    {
      id: 'theme-1',
      number: 1,
      code: 'THEME 1',
      title: 'School Life & Education',
      trTitle: 'Okul Hayatı ve Eğitim',
      icon: '🏫',
      badge: 'MEB + ÇKÇKL',
      shortDesc: 'Okulda roller ve sorumluluklar, okul rutinleri, millî bayramlar ve kutlamalar.',
      subThemes: [
        'Roles and responsibilities at school',
        'School routines & rules',
        'National days and celebrations'
      ],
      sideFigures: ['book', 'quill', 'bell', 'star'],
      lesson: {
        intro:
          'Bu temada okuldaki görevlerimizi, günlük okul rutinlerimizi, okul kurallarını ve 29 Ekim Cumhuriyet Bayramı, 23 Nisan Ulusal Egemenlik ve Çocuk Bayramı gibi millî bayramlarımızı İngilizce anlatmayı öğreneceğiz.',
        sections: [
          {
            id: 't1-present-simple',
            title: '1. Simple Present Tense & Adverbs of Frequency (Geniş Zaman ve Sıklık Zarfları)',
            body:
              'Her gün yaptığımız okul rutinlerini, alışkanlıklarımızı ve genel gerçekleri anlatmak için <strong>Simple Present Tense</strong> kullanırız. <em>He / She / It</em> öznelerinde fiile <strong>-s / -es / -ies</strong> eki gelir.',
            formula: 'I / You / We / They + V1   |   He / She / It + V1-s/es   |   Do / Does + Özne + V1?',
            examples: [
              { en: 'We always attend the morning assembly on Mondays.', tr: 'Pazartesi günleri her zaman sabah törenine katılırız.' },
              { en: 'Defne usually tidies the canteen table before leaving.', tr: 'Defne ayrılmadan önce genellikle kantin masasını toplar.' },
              { en: 'Our teacher supports us every day.', tr: 'Öğretmenimiz bizi her gün destekler.' },
              { en: 'He never breaks the school rules.', tr: 'O asla okul kurallarını çiğnemez.' }
            ],
            tip: 'Sıklık zarfları (always, usually, often, sometimes, rarely, never) ana fiilden ÖNCE, "am/is/are" fiilinden SONRA gelir: "She is always helpful." / "She always helps."'
          },
          {
            id: 't1-articles-imperatives',
            title: '2. Articles (a / an / the) & Imperatives (Emir Cümleleri)',
            body:
              'Belirsiz tekil isimlerden önce <strong>a</strong> (ünsüz sesle) veya <strong>an</strong> (ünlü sesle) gelir. Belirli, herkesin bildiği veya daha önce bahsedilen nesneler için <strong>the</strong> kullanırız. Kuralları ve yönergeleri verirken fiilin yalın hâliyle <strong>Imperatives</strong> kurarız.',
            formula: 'a flag / an assembly / the headmaster   |   Follow the rules! / Don\'t run in the corridor!',
            examples: [
              { en: 'There is a school ceremony in the garden today.', tr: 'Bugün bahçede bir okul töreni var.' },
              { en: 'Carry the flag carefully during the parade!', tr: 'Geçit töreninde bayrağı dikkatlice taşı!' },
              { en: 'Do not make noise in the library!', tr: 'Kütüphanede gürültü yapma!' }
            ],
            tip: '"There is" tekil isimler için (There is a lab), "There are" çoğul isimler için (There are twenty classrooms) kullanılır.'
          },
          {
            id: 't1-pronouns-wh',
            title: '3. Subject / Object Pronouns & Wh- Questions',
            body:
              'Cümlede işi yapan kişi için özne zamiri (<em>I, you, he, she, it, we, they</em>), işten etkilenen kişi için nesne zamiri (<em>me, you, him, her, it, us, them</em>) kullanırız. Soru sorarken <strong>Who</strong> (kim), <strong>What</strong> (ne), <strong>Where</strong> (nerede), <strong>When</strong> (ne zaman) kelimelerinden yararlanırız.',
            formula: 'Subject → Object: I→me, he→him, she→her, we→us, they→them',
            examples: [
              { en: 'Who is responsible for reading a poem? — Mehmet is.', tr: 'Şiir okumaktan kim sorumlu? — Mehmet.' },
              { en: 'Please help us decorate the classroom.', tr: 'Lütfen sınıfı süslememize yardım et.' },
              { en: 'When do we celebrate Republic Day? — On 29 October.', tr: 'Cumhuriyet Bayramı\'nı ne zaman kutlarız? — 29 Ekim\'de.' }
            ],
            tip: 'Millî bayramlarımız: 29 October Republic Day, 23 April National Sovereignty and Children\'s Day, 19 May Commemoration of Atatürk Youth and Sports Day, 30 August Victory Day, 15 July Democracy and National Unity Day.'
          }
        ]
      },
      summaries: [
        {
          id: 'sum-t1-routines',
          topic: 'Geniş Zaman & Sıklık Zarfları',
          points: [
            'Rutinler ve alışkanlıklar için Simple Present Tense kullanılır.',
            'He/She/It öznelerinde fiile -s/-es gelir (follow → follows, carry → carries).',
            'Olumsuzda don\'t / doesn\'t, soruda Do / Does kullanılır (fiil yalın kalır!).',
            'Sıklık sıralaması: always (%100) → usually (%85) → often (%70) → sometimes (%50) → rarely (%20) → never (%0).'
          ]
        },
        {
          id: 'sum-t1-rules',
          topic: 'Kurallar, Imperatives & a/an/the',
          points: [
            'Emir cümlesi öznesiz, yalın fiille başlar: "Listen carefully!", "Tidy your desk!"',
            'Olumsuz emir: "Don\'t + V1" → "Don\'t run in the hallways!"',
            'a + ünsüz ses (a parade, a uniform); an + ünlü ses (an assembly, an interview).',
            'the → belirli bir şey (the national anthem, the headmaster).'
          ]
        },
        {
          id: 'sum-t1-national',
          topic: 'Millî Bayramlar & Okul Sorumlulukları',
          points: [
            '29 October: Republic Day (Cumhuriyet Bayramı)',
            '23 April: National Sovereignty and Children\'s Day (Ulusal Egemenlik ve Çocuk Bayramı)',
            '19 May: Commemoration of Atatürk, Youth and Sports Day',
            '30 August: Victory Day (Zafer Bayramı) • 15 July: Democracy and National Unity Day',
            '"be responsible for + V-ing": Mehmet is responsible for carrying the flag.'
          ]
        },
        {
          id: 'sum-t1-pronouns',
          topic: 'Zamirler & There is / There are',
          points: [
            'Nesne zamirleri fiilden veya edattan sonra gelir: "Listen to her!", "Support them!"',
            'There is + tekil isim (There is a conference hall at our school.)',
            'There are + çoğul isim (There are many volunteers in the drama club.)'
          ]
        }
      ],
      keywords: [
        { word: 'responsibility', tr: 'sorumluluk', pos: 'noun', pron: '/rɪˌspɒn.səˈbɪl.ə.ti/', ex: 'Keeping our school clean is our responsibility.' },
        { word: 'assembly', tr: 'okul töreni / toplanma', pos: 'noun', pron: '/əˈsem.bli/', ex: 'We attend the morning assembly every Monday.' },
        { word: 'ceremony', tr: 'tören', pos: 'noun', pron: '/ˈser.ə.mə.ni/', ex: 'There is a school ceremony for 29 October.' },
        { word: 'celebrate', tr: 'kutlamak', pos: 'verb', pron: '/ˈsel.ə.breɪt/', ex: 'We celebrate national days with joy.' },
        { word: 'parade', tr: 'geçit töreni', pos: 'noun', pron: '/pəˈreɪd/', ex: 'Mehmet carries the flag in the parade.' },
        { word: 'national anthem', tr: 'millî marş / İstiklal Marşı', pos: 'noun', pron: '/ˈnæʃ.nəl ˈæn.θəm/', ex: 'Students sing the national anthem proudly.' },
        { word: 'volunteer', tr: 'gönüllü (olmak)', pos: 'noun / verb', pron: '/ˌvɒl.ənˈtɪə/', ex: 'I volunteer to decorate the classroom.' },
        { word: 'headmaster', tr: 'okul müdürü', pos: 'noun', pron: '/ˌhedˈmɑː.stə/', ex: 'The headmaster gives an inspiring speech.' },
        { word: 'instruction', tr: 'yönerge / talimat', pos: 'noun', pron: '/ɪnˈstrʌk.ʃən/', ex: 'Always follow your teacher\'s instructions.' },
        { word: 'permission', tr: 'izin', pos: 'noun', pron: '/pəˈmɪʃ.ən/', ex: 'Ask for permission before leaving the class.' },
        { word: 'rehearsal', tr: 'prova', pos: 'noun', pron: '/rɪˈhɜː.səl/', ex: 'We have a drama rehearsal after lunch.' },
        { word: 'tournament', tr: 'turnuva', pos: 'noun', pron: '/ˈtʊə.nə.mənt/', ex: 'She registers for the school chess tournament.' },
        { word: 'greet', tr: 'selamlamak', pos: 'verb', pron: '/ɡriːt/', ex: 'Students politely greet their teachers.' },
        { word: 'support', tr: 'desteklemek', pos: 'verb', pron: '/səˈpɔːt/', ex: 'Good friends always support each other.' }
      ],
      paragraph: {
        title: 'A Special Day at Our School',
        subtitle: 'Paragraftaki renkli kelimelere tıklayarak Türkçe anlamını ve örnek cümlesini görebilirsin.',
        text:
          'At our school, every student has an important {responsibility}. We always {greet} our teachers politely and {follow} the school {rules} carefully. Every Monday morning, we attend the {assembly} in the garden and sing the {national anthem} together. Today is very special because we {celebrate} 29 October Republic Day! There is a big {ceremony} in the conference hall. Our {headmaster} gives a wonderful {speech}, and the choir sings songs. Mehmet is responsible for carrying the {flag} in the {parade}, and Defne is a {volunteer} who helps decorate the stage. Before the show, we have a short {rehearsal} and our friends always {support} us with a smile.',
        dictionary: {
          responsibility: { tr: 'sorumluluk', pos: 'isim', ex: 'It is our responsibility to tidy the table.' },
          greet: { tr: 'selamlamak', pos: 'fiil', ex: 'We greet our guide every morning.' },
          follow: { tr: 'takip etmek, uymak', pos: 'fiil', ex: 'Follow the instructions carefully.' },
          rules: { tr: 'kurallar', pos: 'isim (çoğul)', ex: 'Everyone obeys the school rules.' },
          assembly: { tr: 'sabah töreni / toplanma', pos: 'isim', ex: 'The morning assembly starts at 8:30.' },
          'national anthem': { tr: 'millî marş', pos: 'isim', ex: 'We stand still for the national anthem.' },
          celebrate: { tr: 'kutlamak', pos: 'fiil', ex: 'We celebrate Victory Day on 30 August.' },
          ceremony: { tr: 'tören', pos: 'isim', ex: 'The school ceremony is in the garden.' },
          headmaster: { tr: 'okul müdürü', pos: 'isim', ex: 'The headmaster manages the school well.' },
          speech: { tr: 'konuşma', pos: 'isim', ex: 'She prepares a speech for the ceremony.' },
          flag: { tr: 'bayrak', pos: 'isim', ex: 'Carry the Turkish flag with pride.' },
          parade: { tr: 'geçit töreni', pos: 'isim', ex: 'Students walk together in the parade.' },
          volunteer: { tr: 'gönüllü', pos: 'isim', ex: 'Volunteers help organize the festival.' },
          rehearsal: { tr: 'prova', pos: 'isim', ex: 'Our choir has a rehearsal before the show.' },
          support: { tr: 'desteklemek', pos: 'fiil', ex: 'Teachers support their students every day.' }
        }
      },
      interactiveParagraph: {
        title: 'Kendi Okul Hikâyeni Oluştur! (Interactive Paragraph)',
        instruction: 'Giriş cümlesini oku, ardından her boşlukta sana uygun cümle alternatifini seçerek kendi paragrafını oluştur.',
        intro: 'Hello! I am a 6th-grade student, and I really love my school life.',
        slots: [
          {
            label: '1. Sabah Rutinin',
            options: [
              'Every morning, I always arrive on time and {greet} my classmates with a warm smile.',
              'Every morning, I attend the {assembly} in the school garden and listen to the {headmaster}.',
              'Every morning, I check the school board and {follow} my teacher\'s {instruction} carefully.'
            ]
          },
          {
            label: '2. Okuldaki Sorumluluğun',
            options: [
              'In our classroom, I am responsible for keeping the desks tidy because it is our {responsibility}.',
              'During breaks, I {volunteer} at the school library and help younger students find books.',
              'After lunch, I join the chess {tournament} committee and organize the tables for the players.'
            ]
          },
          {
            label: '3. Millî Bayram Kutlaması',
            options: [
              'On 29 October Republic Day, we {celebrate} together and I read a poem at the {ceremony}.',
              'On 23 April Children\'s Day, we decorate the classroom with balloons and walk in the {parade}.',
              'Before every national day, we have a fun {rehearsal} and our teachers always {support} us.'
            ]
          }
        ],
        outro: 'Thanks to our teamwork and respect, our school is always a happy and inspiring place!'
      },
      quickCheck: [
        {
          q: 'Defne ______ her desk before she leaves the classroom every afternoon.',
          options: ['tidy', 'tidies', 'tidying', 'are tidying'],
          answer: 1,
          explanation: 'Özne "Defne" (She) olduğu için Simple Present Tense\'te fiil -ies takısı alır: tidy → tidies.'
        },
        {
          q: 'Teacher: "______ run in the corridors! Walk slowly, please."',
          options: ['Not', 'Doesn\'t', 'Don\'t', 'Aren\'t'],
          answer: 2,
          explanation: 'Olumsuz emir cümleleri (Negative Imperatives) her zaman "Don\'t + V1" ile kurulur: "Don\'t run!"'
        },
        {
          q: 'We celebrate National Sovereignty and Children\'s Day on ______.',
          options: ['29 October', '30 August', '19 May', '23 April'],
          answer: 3,
          explanation: '23 Nisan = National Sovereignty and Children\'s Day (Ulusal Egemenlik ve Çocuk Bayramı).'
        },
        {
          q: 'Our headmaster ______ greets students at the school gate every morning.',
          options: ['always', 'is always', 'never does', 'are usually'],
          answer: 0,
          explanation: 'Sıklık zarfı (always) normal fiilden ("greets") hemen ÖNCE gelir.'
        },
        {
          q: '______ your classmates volunteer for the school library club?',
          options: ['Does', 'Is', 'Do', 'Are'],
          answer: 2,
          explanation: '"Your classmates" çoğul (they) olduğu için Simple Present soru cümlesi "Do" ile başlar.'
        },
        {
          q: 'Please raise your hand and ask for ______ before you speak.',
          options: ['parade', 'permission', 'tournament', 'anthem'],
          answer: 1,
          explanation: '"Ask for permission" = izin istemek.'
        },
        {
          q: 'We have ______ English club meeting in ______ school auditorium today.',
          options: ['a / a', 'an / the', 'the / an', 'an / a'],
          answer: 1,
          explanation: '"English" ünlü sesle başladığı için "an", belirli okul salonu olduğu için "the" kullanılır.'
        },
        {
          q: 'Mrs. Demir is our music teacher. We really like ______.',
          options: ['she', 'her', 'hers', 'him'],
          answer: 1,
          explanation: 'Fiilden sonra ("like") nesne zamiri (Object Pronoun) kullanılır: she → her.'
        },
        {
          q: 'A: "______ do we have the morning assembly?" — B: "On Mondays at 8:30."',
          options: ['Who', 'Where', 'When', 'Whose'],
          answer: 2,
          explanation: 'Zaman/gün sorarken "When" (Ne zaman) soru kelimesi kullanılır.'
        },
        {
          q: 'The choir students are very excited because they have a ______ before Republic Day.',
          options: ['rehearsal', 'headmaster', 'permission', 'desk'],
          answer: 0,
          explanation: 'Tören veya konser öncesi yapılan hazırlık çalışması "rehearsal" (prova) demektir.'
        }
      ],
      activities: {
        fillBlank: {
          title: 'Etkinlik 1: Boşluk Doldurma',
          instruction: 'Cümlelerdeki boşlukları uygun kelimelerle veya fiil çekimleriyle doldur.',
          items: [
            { before: 'There is', after: 'important school ceremony in the garden today. (a / an)', answers: ['an'], explanation: '"important" ünlü bir sesle başladığı için "an" artikeli kullanılır.' },
            { before: 'Mehmet always', after: '(carry) the flag during the national parade.', answers: ['carries'], explanation: 'He/She/It öznesinde ünsüz + y ile biten fiillerde y düşer, -ies gelir: carries.' },
            { before: 'Please listen to the teacher and follow her', after: '. (instruction / permission)', answers: ['instruction', 'instructions'], explanation: 'Yönergeleri takip etmek = follow instructions.' },
            { before: 'Our friends are preparing a play. Let\'s help', after: '! (they / them)', answers: ['them'], explanation: 'Fiilden sonra nesne zamiri kullanılır: they → them.' }
          ]
        },
        dragDrop: {
          title: 'Etkinlik 2: Kelime Sürükleme (Cümle Kur)',
          instruction: 'Karışık kelimeleri doğru sıraya sürükle (veya tıklayarak yerleştir) ve anlamlı okul cümleleri oluştur.',
          puzzles: [
            {
              prompt: 'Anlam: Biz her zaman okul kurallarına uyarız.',
              words: ['always', 'school', 'We', 'follow', 'the', 'rules.'],
              correct: ['We', 'always', 'follow', 'the', 'rules.'],
              explanation: 'Sıklık zarfı "always" ana fiilden (follow) hemen önce gelir: We always follow the rules.'
            },
            {
              prompt: 'Anlam: Sınıfı süslemekten kim sorumlu?',
              words: ['for', 'Who', 'responsible', 'is', 'decorating', 'the classroom?'],
              correct: ['Who', 'is', 'responsible', 'for', 'decorating', 'the classroom?'],
              explanation: '"be responsible for + V-ing" kalıbı soru hâlinde "Who is responsible for decorating...?" olur.'
            },
            {
              prompt: 'Anlam: Kütüphanede yüksek sesle konuşma!',
              words: ['loudly', 'Don\'t', 'in', 'talk', 'the library!'],
              correct: ['Don\'t', 'talk', 'loudly', 'in', 'the library!'],
              explanation: 'Olumsuz emir cümlesi "Don\'t + yalın fiil" ile başlar.'
            }
          ]
        },
        multipleChoice: {
          title: 'Etkinlik 3: Seçenekli Diyalog & Gramer',
          instruction: 'Her soruda diyalog veya cümleyi en doğru tamamlayan seçeneği işaretle.',
          items: [
            {
              q: 'Sude: "______ do we have the chess tournament?" — Mert: "In the conference hall."',
              options: ['Who', 'Where', 'When', 'Why'],
              answer: 1,
              explanation: 'Cevap bir yer belirttiği için ("In the conference hall") soru kelimesi "Where" (Nerede) olmalıdır.'
            },
            {
              q: 'There ______ twenty-five desks and a smart board in our classroom.',
              options: ['is', 'are', 'am', 'be'],
              answer: 1,
              explanation: '"twenty-five desks" çoğul olduğu için "There are" kullanılır.'
            },
            {
              q: 'Ali: "Could you help me with the decorations?" — Ece: "Sure! I always ______ my friends."',
              options: ['supports', 'supporting', 'support', 'am support'],
              answer: 2,
              explanation: '"I" öznesiyle geniş zamanda fiil yalın hâlde kullanılır: "I always support".'
            },
            {
              q: 'Which date matches "30 August" in Türkiye?',
              options: ['Republic Day', 'Victory Day', 'Children\'s Day', 'Youth and Sports Day'],
              answer: 1,
              explanation: '30 Ağustos = Victory Day (Zafer Bayramı).'
            }
          ]
        },
        openEnded: {
          title: 'Etkinlik 4: Açık Uçlu Yazma Atölyesi',
          instruction: 'Verilen ipuçlarını kullanarak kendi İngilizce cümlelerini yaz. Sistemin anahtar yapıları kontrol edecektir.',
          items: [
            {
              prompt: '1) Bir sıklık zarfı (always / usually / often / never) kullanarak bir okul rutinini yaz.',
              hint: 'Örnek yapı: I always arrive at school on time.',
              mustIncludeAny: ['always', 'usually', 'often', 'sometimes', 'rarely', 'never'],
              minWords: 4,
              modelAnswer: 'I always attend the morning assembly and listen to my teachers.',
              explanation: 'Cümlende sıklık zarfı ana fiilden önce yer almalı ve özne + fiil uyumlu olmalıdır.'
            },
            {
              prompt: '2) Bir okul kuralı için emir cümlesi (Imperative — olumlu veya "Don\'t..." ile olumsuz) yaz.',
              hint: 'Örnek yapı: Keep your classroom clean! / Don\'t run in the corridor!',
              mustIncludeAny: ['don\'t', 'do not', 'keep', 'follow', 'listen', 'raise', 'be', 'tidy', 'wear', 'clean', 'respect', 'walk'],
              minWords: 3,
              modelAnswer: 'Keep the classroom clean and don\'t throw rubbish on the floor!',
              explanation: 'Emir cümleleri özne kullanmadan doğrudan yalın fiil veya "Don\'t + fiil" ile kurulur.'
            },
            {
              prompt: '3) Türkiye\'deki bir millî bayramda okulda ne yaptığınızı anlatan bir cümle yaz (celebrate / parade / flag / poem / ceremony).',
              hint: 'Örnek yapı: We celebrate 29 October Republic Day with a ceremony.',
              mustIncludeAny: ['celebrate', 'parade', 'flag', 'poem', 'ceremony', 'republic', 'april', 'october', 'may', 'august', 'anthem'],
              minWords: 5,
              modelAnswer: 'We celebrate 23 April Children\'s Day with a parade and sing the national anthem.',
              explanation: 'Millî bayram adları büyük harfle başlar ve tarihlerden önce "on" edatı gelir (on 29 October).'
            }
          ]
        }
      },
      timedTest: [
        { q: 'Students ______ the national anthem together every Monday morning.', options: ['sings', 'sing', 'singing', 'is singing'], answer: 1, explanation: '"Students" çoğul özne (they) olduğu için Simple Present Tense\'te fiil yalın kullanılır: sing.' },
        { q: 'My sister is very helpful. She ______ forgets her responsibilities.', options: ['always', 'usually', 'never', 'often'], answer: 2, explanation: 'Çok yardımsever olduğu için sorumluluklarını "asla" (never) unutmaz.' },
        { q: 'There is ______ rehearsal for the drama festival after school.', options: ['a', 'an', 'the', 'are'], answer: 0, explanation: '"rehearsal" ünsüz sesle başladığı için belirsiz artikel "a" kullanılır.' },
        { q: '______ your hand before you speak in the classroom!', options: ['Raises', 'Raising', 'Raise', 'To raise'], answer: 2, explanation: 'Olumlu emir cümlesi (Imperative) fiilin yalın hâliyle başlar: Raise!' },
        { q: 'Mrs. Pearl is our school counsellor. We really respect ______.', options: ['she', 'her', 'hers', 'him'], answer: 1, explanation: 'Fiilden ("respect") sonra nesne zamiri gelir: she → her.' },
        { q: '______ is responsible for decorating the conference hall? — Selin and Kerem.', options: ['What', 'Where', 'When', 'Who'], answer: 3, explanation: 'Cevap kişi isimleri olduğu için soru kelimesi "Who" (Kim) olmalıdır.' },
        { q: 'Which celebration is on 19 May in Türkiye?', options: ['Victory Day', 'Republic Day', 'Commemoration of Atatürk, Youth and Sports Day', 'Democracy and National Unity Day'], answer: 2, explanation: '19 Mayıs Atatürk\'ü Anma, Gençlik ve Spor Bayramı = Commemoration of Atatürk, Youth and Sports Day.' },
        { q: 'A: "Does your brother ______ in the chess club?" — B: "Yes, he does."', options: ['volunteers', 'volunteer', 'volunteering', 'is volunteer'], answer: 1, explanation: '"Does" yardımcı fiilinden sonra ana fiil her zaman yalın hâlde (V1) gelir: volunteer.' },
        { q: 'Before leaving the canteen, we must ______ our table.', options: ['tidy', 'fail', 'cancel', 'break'], answer: 0, explanation: 'Kantinden ayrılmadan önce masayı toplamak = tidy the table.' },
        { q: 'Ask your teacher for ______ before you leave the classroom.', options: ['parade', 'permission', 'tournament', 'spectator'], answer: 1, explanation: 'Sınıftan çıkmadan önce "izin" istemek = ask for permission.' }
      ]
    },

    /* =====================================================================
       THEME 2: CLASSROOM LIFE & LEARNING
       ===================================================================== */
    {
      id: 'theme-2',
      number: 2,
      code: 'THEME 2',
      title: 'Classroom Life & Learning',
      trTitle: 'Sınıf Hayatı ve Öğrenme',
      icon: '📚',
      badge: 'MEB + ÇKÇKL',
      shortDesc: 'Çalışma rutinleri, sınıf içi öğrenme etkinlikleri, 100–500 sayılar ve 1.–50. sıra sayıları.',
      subThemes: [
        'Daily and study routines',
        'Learning activities & technologies',
        'Cardinal numbers (100–500) & Ordinal numbers (1st–50th)'
      ],
      sideFigures: ['book', 'compass', 'bulb', 'quill'],
      lesson: {
        intro:
          'Bu temada şu an sınıfta yaptığımız eylemler ile günlük çalışma alışkanlıklarımız arasındaki farkı, soru eklerini (Question Tags), iyelik sıfatlarını, "How often?" sorularını ve 100-500 arası sayılar ile 1.-50. sıra sayılarını öğreneceğiz.',
        sections: [
          {
            id: 't2-pres-cont-vs-simple',
            title: '1. Present Continuous vs. Simple Present Tense',
            body:
              'Şu anda (<em>now, right now, at the moment</em>) devam eden sınıf etkinliklerini <strong>Present Continuous (am/is/are + V-ing)</strong> ile; her gün tekrarlanan çalışma alışkanlıklarını (<em>every day, regularly, usually</em>) <strong>Simple Present</strong> ile anlatırız.',
            formula: 'Now: She is revising new words now.   |   Habit: She revises new words every evening.',
            examples: [
              { en: 'Violet is reading silently in the classroom right now.', tr: 'Violet şu anda sınıfta sessizce okuyor.' },
              { en: 'I write a diary in English every day before bed.', tr: 'Her gün yatmadan önce İngilizce günlük yazarım.' },
              { en: 'We are brainstorming ideas for our project at the moment.', tr: 'Şu anda projemiz için beyin fırtınası yapıyoruz.' }
            ],
            tip: 'Zaman ifadelerine dikkat et! "right now / at the moment / Look!" → V-ing; "every day / always / twice a week" → Simple Present.'
          },
          {
            id: 't2-question-tags',
            title: '2. Question Tags (Onaylama Soruları) & How Often?',
            body:
              'Bir bilgiyi doğrulamak için cümlenin sonuna <strong>Question Tag</strong> ekleriz: Cümle <strong>olumluysa ek olumsuz</strong>, cümle <strong>olumsuzsa ek olumlu</strong> olur. Bir eylemi ne sıklıkla yaptığımızı <strong>How often...?</strong> ile sorarız.',
            formula: 'You study daily, don\'t you?  |  He is taking notes, isn\'t he?  |  They aren\'t resting, are they?',
            examples: [
              { en: 'Ahmet practises English with games, doesn\'t he?', tr: 'Ahmet oyunlarla İngilizce pratik yapıyor, değil mi?' },
              { en: 'You are reviewing your notes, aren\'t you?', tr: 'Notlarını gözden geçiriyorsun, değil mi?' },
              { en: 'How often do you revise vocabulary? — Three times a week.', tr: 'Ne sıklıkla kelime tekrarı yaparsın? — Haftada üç kez.' }
            ],
            tip: 'Sıklık cevapları: once a day (günde bir kez), twice a week (haftada iki kez), three times a month (ayda üç kez).'
          },
          {
            id: 't2-numbers-possessives',
            title: '3. Cardinal Numbers (100–500), Ordinal Numbers (1st–50th) & Adverbs',
            body:
              'Sınıf etkinliklerinde büyük sayıları (<strong>100–500</strong>) ve sıra sayılarını (<strong>1st–50th</strong>) kullanırız. Fiilleri nasıl yaptığımızı anlatmak için durum zarflarını (<em>silently, carefully, regularly, effectively</em>) fiilden sonra getiririz.',
            formula: '100: one hundred • 245: two hundred and forty-five  |  1st: first • 2nd: second • 3rd: third • 21st: twenty-first • 50th: fiftieth',
            examples: [
              { en: 'There are three hundred and twenty (320) books in our class library.', tr: 'Sınıf kütüphanemizde 320 kitap var.' },
              { en: 'Today is the twenty-fourth (24th) of November.', tr: 'Bugün 24 Kasım.' },
              { en: 'Larry watches videos and reviews his notes regularly.', tr: 'Larry videolar izler ve notlarını düzenli olarak gözden geçirir.' }
            ],
            tip: 'İyelik sıfatları (my, your, his, her, its, our, their) her zaman bir isimden önce gelir: "my diary", "her method", "their feedback".'
          }
        ]
      },
      summaries: [
        {
          id: 'sum-t2-tenses',
          topic: 'Şimdiki Zaman vs. Geniş Zaman',
          points: [
            'Present Continuous (am/is/are + V-ing): Şu an olan eylemler (now, right now, at the moment).',
            'Simple Present (V1 / V1-s): Alışkanlıklar ve rutinler (every day, regularly, usually).',
            'Karşılaştırma: "I usually read books, but I am watching an English video right now."'
          ]
        },
        {
          id: 'sum-t2-tags',
          topic: 'Question Tags & How Often?',
          points: [
            'Olumlu cümle → olumsuz tag: "She studies hard, doesn\'t she?"',
            'Olumsuz cümle → olumlu tag: "He isn\'t sleeping, is he?"',
            'am/is/are varsa tag\'de aynı yardımcı fiil; geniş zamanda do/does kullanılır.',
            'How often do you...? → once / twice / three times a week.'
          ]
        },
        {
          id: 'sum-t2-numbers',
          topic: 'Sayılar (100–500) & Sıra Sayıları (1st–50th)',
          points: [
            '100 = one hundred, 250 = two hundred and fifty, 489 = four hundred and eighty-nine, 500 = five hundred.',
            '1st = first, 2nd = second, 3rd = third, 4th = fourth, 5th = fifth, 12th = twelfth.',
            '20th = twentieth, 21st = twenty-first, 32nd = thirty-second, 43rd = forty-third, 50th = fiftieth.'
          ]
        },
        {
          id: 'sum-t2-methods',
          topic: 'Öğrenme Yöntemleri & İyelik Sıfatları',
          points: [
            'Visual learner (görsel), Auditory learner (işitsel), Verbal learner (sözel), Kinesthetic learner (bedensel).',
            'İyi çalışma alışkanlıkları: take notes, revise vocabulary, keep a diary, do research, brainstorm.',
            'İyelik sıfatları: my, your, his, her, its, our, their (+ isim).'
          ]
        }
      ],
      keywords: [
        { word: 'revise', tr: 'tekrar etmek / gözden geçirmek', pos: 'verb', pron: '/rɪˈvaɪz/', ex: 'Violet is revising the new words right now.' },
        { word: 'habit', tr: 'alışkanlık', pos: 'noun', pron: '/ˈhæb.ɪt/', ex: 'Reading before bed is a great study habit.' },
        { word: 'research', tr: 'araştırma (yapmak)', pos: 'noun / verb', pron: '/rɪˈsɜːtʃ/', ex: 'We do research for our science homework.' },
        { word: 'diary', tr: 'günlük', pos: 'noun', pron: '/ˈdaɪə.ri/', ex: 'She writes a diary in English every night.' },
        { word: 'method', tr: 'yöntem / metot', pos: 'noun', pron: '/ˈmeθ.əd/', ex: 'Taking colourful notes is an effective method.' },
        { word: 'silently', tr: 'sessizce', pos: 'adverb', pron: '/ˈsaɪ.lənt.li/', ex: 'The students are reading silently.' },
        { word: 'regularly', tr: 'düzenli olarak', pos: 'adverb', pron: '/ˈreɡ.jə.lə.li/', ex: 'Review your vocabulary regularly.' },
        { word: 'brainstorming', tr: 'beyin fırtınası', pos: 'noun', pron: '/ˈbreɪn.stɔː.mɪŋ/', ex: 'Visual learners enjoy brainstorming activities.' },
        { word: 'feedback', tr: 'geri bildirim', pos: 'noun', pron: '/ˈfiːd.bæk/', ex: 'Our teacher gives us positive feedback.' },
        { word: 'review', tr: 'gözden geçirmek', pos: 'verb', pron: '/rɪˈvjuː/', ex: 'I review my lessons twice a week.' },
        { word: 'rest', tr: 'dinlenmek', pos: 'verb', pron: '/rest/', ex: 'Take a short break and rest your eyes.' },
        { word: 'level', tr: 'seviye', pos: 'noun', pron: '/ˈlev.əl/', ex: 'Our English level is improving every term.' },
        { word: 'touchscreen', tr: 'dokunmatik ekran', pos: 'noun', pron: '/ˈtʌtʃ.skriːn/', ex: 'We solve interactive exercises on the touchscreen.' },
        { word: 'effective', tr: 'etkili', pos: 'adjective', pron: '/ɪˈfek.tɪv/', ex: 'Studying in pairs is very effective.' }
      ],
      paragraph: {
        title: 'How We Learn Best in 6-A',
        subtitle: 'Kelimelerin üzerine tıklayarak Türkçe anlamlarını keşfet!',
        text:
          'Every student in our classroom has a different learning {method}. Violet has a great study {habit}: she writes a short {diary} in English every evening and checks her spelling {regularly}. Right now, she is reading {silently} at her desk and {revising} the new words for our exam. Meanwhile, Ahmet and Larry are doing {research} on the {touchscreen} board. They are doing a {brainstorming} activity about 350 useful English words! Our teacher is walking around the classroom and giving helpful {feedback}. Studying together is really {effective}, isn\'t it? After fifty minutes of studying, we always {rest} for ten minutes so our minds stay fresh.',
        dictionary: {
          method: { tr: 'yöntem, metot', pos: 'isim', ex: 'Everyone has their own learning method.' },
          habit: { tr: 'alışkanlık', pos: 'isim', ex: 'Daily reading is a good habit.' },
          diary: { tr: 'günlük', pos: 'isim', ex: 'I write three sentences in my diary.' },
          regularly: { tr: 'düzenli olarak', pos: 'zarf', ex: 'Practise English regularly to improve.' },
          silently: { tr: 'sessizce', pos: 'zarf', ex: 'Please read the paragraph silently.' },
          revising: { tr: 'tekrar etme / gözden geçirme', pos: 'fiil (-ing)', ex: 'He is revising for tomorrow\'s quiz.' },
          research: { tr: 'araştırma', pos: 'isim', ex: 'Let\'s do some research in the library.' },
          touchscreen: { tr: 'dokunmatik ekran', pos: 'isim', ex: 'Tap the touchscreen to open the folder.' },
          brainstorming: { tr: 'beyin fırtınası', pos: 'isim', ex: 'Brainstorming helps us find creative ideas.' },
          feedback: { tr: 'geri bildirim', pos: 'isim', ex: 'Positive feedback motivates students.' },
          effective: { tr: 'etkili', pos: 'sıfat', ex: 'Flashcards are an effective study tool.' },
          rest: { tr: 'dinlenmek', pos: 'fiil', ex: 'I rest for fifteen minutes after school.' }
        }
      },
      interactiveParagraph: {
        title: 'Kendi Çalışma Rutinini Yaz! (Interactive Paragraph)',
        instruction: 'Sana en uygun öğrenme tarzını ve çalışma alışkanlığını seçerek kendi paragrafını oluştur.',
        intro: 'Learning English is fun when you find the right study routine!',
        slots: [
          {
            label: '1. Günlük Alışkanlığın (Simple Present)',
            options: [
              'Every evening, I write five sentences in my English {diary} and {review} them {regularly}.',
              'Three times a week, I practise English with educational games and do {research} online.',
              'Every day after school, I use colourful flashcards because I am a visual learner.'
            ]
          },
          {
            label: '2. Şu An Ne Yapıyorsun? (Present Continuous)',
            options: [
              'Right now, I am reading {silently} and {revising} the new vocabulary from Theme 2.',
              'At the moment, my classmates and I are doing a {brainstorming} activity on the {touchscreen}.',
              'Right now, I am taking careful notes in my notebook and listening to my teacher\'s {feedback}.'
            ]
          },
          {
            label: '3. Sayılar & Onaylama Cümlesi (Question Tag)',
            options: [
              'This term, our goal is to learn three hundred (300) new words, and this is our twenty-first (21st) lesson!',
              'We have a really {effective} study plan in our class, don\'t we?',
              'After finishing our forty-fifth (45th) exercise, we always {rest} and celebrate our progress!'
            ]
          }
        ],
        outro: 'Step by step, our English level gets stronger every single day!'
      },
      quickCheck: [
        {
          q: 'Look! Violet ______ the new vocabulary in her notebook right now.',
          options: ['revise', 'revises', 'is revising', 'revised'],
          answer: 2,
          explanation: '"Look!" ve "right now" şu an gerçekleşen bir eylemi gösterir → Present Continuous: is revising.'
        },
        {
          q: 'You practise English every day, ______?',
          options: ['do you', 'don\'t you', 'aren\'t you', 'doesn\'t you'],
          answer: 1,
          explanation: 'Cümle geniş zamanda olumlu ("You practise...") olduğu için soru eki olumsuz olur: "don\'t you?"'
        },
        {
          q: 'Which ordinal number is "23rd"?',
          options: ['twenty-three', 'twenty-threeth', 'twenty-third', 'twentieth-third'],
          answer: 2,
          explanation: '23. sıra sayısı "twenty-third" (23rd) şeklinde yazılır.'
        },
        {
          q: 'Shh! Be quiet! The sixth graders ______ an English listening exam at the moment.',
          options: ['take', 'takes', 'are taking', 'took'],
          answer: 2,
          explanation: '"At the moment" şu anı gösterir → Present Continuous: are taking.'
        },
        {
          q: 'Kerem ______ a study diary to organize his homework every week.',
          options: ['keep', 'keeps', 'is keeping', 'keeping'],
          answer: 1,
          explanation: '"Every week" düzenli alışkanlıktır; "Kerem" (he) ile fiil -s alır: keeps.'
        },
        {
          q: 'She isn\'t using the touchscreen right now, ______?',
          options: ['is she', 'isn\'t she', 'does she', 'doesn\'t she'],
          answer: 0,
          explanation: 'Olumsuz "isn\'t" cümlesinin onaylama sorusu (Question Tag) olumlu olur: is she?'
        },
        {
          q: 'A: "______ do you revise your vocabulary flashcards?" — B: "Three times a week."',
          options: ['How many', 'How often', 'What time', 'Who'],
          answer: 1,
          explanation: 'Bir işin ne sıklıkla yapıldığını sormak için "How often?" kullanılır.'
        },
        {
          q: 'Which number is "four hundred and seventy-eight"?',
          options: ['487', '478', '378', '418'],
          answer: 1,
          explanation: 'Four hundred (400) + seventy-eight (78) = 478.'
        },
        {
          q: 'Students should read ______ in the library so they don\'t disturb others.',
          options: ['silent', 'silently', 'noisy', 'regular'],
          answer: 1,
          explanation: 'Eylemin nasıl yapıldığını anlatmak için durum zarfı (-ly) kullanılır: read silently.'
        },
        {
          q: 'Our teacher gives us helpful ______ after every presentation so we can improve.',
          options: ['feedback', 'parade', 'blanket', 'lorry'],
          answer: 0,
          explanation: 'Sunum veya ödev sonrası gelişim için verilen değerlendirme "feedback" (geri bildirim) demektir.'
        }
      ],
      activities: {
        fillBlank: {
          title: 'Etkinlik 1: Boşluk Doldurma',
          instruction: 'Zaman ifadelerine, soru eklerine ve sayılara dikkat ederek boşlukları doldur.',
          items: [
            { before: 'At the moment, Ahmet', after: '(do) research for his English project.', answers: ['is doing'], explanation: '"At the moment" şimdiki zaman göstergesidir: Ahmet (he) → is doing.' },
            { before: 'She is taking careful notes,', after: 'she? (Question tag)', answers: ['isn\'t', 'isnt'], explanation: '"She is..." olumlu olduğu için soru eki olumsuz "isn\'t" olur.' },
            { before: 'Write 340 in words: three hundred and', after: '.', answers: ['forty'], explanation: '340 = three hundred and forty (dikkat: "fourty" değil, "forty"!).' },
            { before: 'Larry reviews', after: '(he → iyelik sıfatı) notes every evening.', answers: ['his'], explanation: 'Erkek özne ("Larry") için iyelik sıfatı "his" kullanılır.' }
          ]
        },
        dragDrop: {
          title: 'Etkinlik 2: Kelime Sürükleme (Sözcük Dizilimi)',
          instruction: 'Kelimeleri doğru sıraya sürükleyerek düzgün İngilizce cümleler oluştur.',
          puzzles: [
            {
              prompt: 'Anlam: Ne sıklıkla İngilizce pratik yaparsın?',
              words: ['you', 'How', 'practise', 'often', 'do', 'English?'],
              correct: ['How', 'often', 'do', 'you', 'practise', 'English?'],
              explanation: 'Sıklık sorusu kalıbı: How often + do/does + özne + fiil?'
            },
            {
              prompt: 'Anlam: Öğrenciler şu anda sessizce okuyorlar.',
              words: ['reading', 'The students', 'silently', 'are', 'right now.'],
              correct: ['The students', 'are', 'reading', 'silently', 'right now.'],
              explanation: 'Durum zarfı ("silently") fiilden sonra, zaman ifadesi ("right now") sonda yer alır.'
            },
            {
              prompt: 'Anlam: O her akşam günlük yazar, değil mi?',
              words: ['writes', 'She', 'a diary', 'every evening,', 'doesn\'t she?'],
              correct: ['She', 'writes', 'a diary', 'every evening,', 'doesn\'t she?'],
              explanation: 'Geniş zamanda olumlu "She writes..." cümlesinin soru eki "doesn\'t she?" olur.'
            }
          ]
        },
        multipleChoice: {
          title: 'Etkinlik 3: Seçenekli Alıştırma',
          instruction: 'En uygun seçeneği bul ve işaretle.',
          items: [
            {
              q: 'I usually ______ to school by bus, but today I ______ on foot.',
              options: ['go / am walking', 'am going / walk', 'goes / walking', 'going / walk'],
              answer: 0,
              explanation: '"usually" alışkanlık (Simple Present: go), "today" geçici/şu anki durum (Present Continuous: am walking).'
            },
            {
              q: 'A: "______ do you review your vocabulary?" — B: "Twice a week."',
              options: ['How many', 'How much', 'How often', 'How old'],
              answer: 2,
              explanation: '"Twice a week" (haftada iki kez) sıklık bildirir; sorusu "How often" ile sorulur.'
            },
            {
              q: 'They aren\'t playing games during the lesson, ______?',
              options: ['aren\'t they', 'are they', 'do they', 'don\'t they'],
              answer: 1,
              explanation: 'Cümle olumsuz ("aren\'t playing") olduğu için soru eki olumlu "are they?" olur.'
            },
            {
              q: 'Which number is "four hundred and seventy-eight"?',
              options: ['487', '478', '378', '468'],
              answer: 1,
              explanation: 'four hundred (400) + seventy-eight (78) = 478.'
            }
          ]
        },
        openEnded: {
          title: 'Etkinlik 4: Açık Uçlu Yazma',
          instruction: 'İpuçlarına uyarak kendi cümlelerini yaz.',
          items: [
            {
              prompt: '1) Şu anda yaptığın bir çalışma eylemini Present Continuous (am + V-ing) ile yaz.',
              hint: 'Örnek: I am studying English right now.',
              mustIncludeAny: ['am ', 'i\'m ', 'is ', 'are '],
              minWords: 4,
              modelAnswer: 'I am revising my English notes and practising new words right now.',
              explanation: 'Şimdiki zaman yapısı: Özne + am/is/are + V-ing.'
            },
            {
              prompt: '2) İngilizce öğrenirken kullandığın bir alışkanlığını "every day / twice a week / regularly" ile yaz.',
              hint: 'Örnek: I review my notes regularly.',
              mustIncludeAny: ['every', 'twice', 'once', 'regularly', 'always', 'usually', 'diary', 'notes', 'videos', 'games'],
              minWords: 4,
              modelAnswer: 'I watch English videos and take notes in my diary twice a week.',
              explanation: 'Alışkanlıklar Simple Present Tense ve sıklık ifadeleriyle anlatılır.'
            },
            {
              prompt: '3) Sonunda soru eki (Question Tag: isn\'t it? / don\'t you? / aren\'t they?) olan bir cümle yaz.',
              hint: 'Örnek: Learning English is fun, isn\'t it?',
              mustIncludeAny: ['isn\'t', 'aren\'t', 'don\'t', 'doesn\'t', 'is it', 'are you', 'do you'],
              minWords: 5,
              modelAnswer: 'Working in pairs is very effective, isn\'t it?',
              explanation: 'Olumlu cümleye olumsuz, olumsuz cümleye olumlu soru eki getirilir ve cümle soru işaretiyle biter.'
            }
          ]
        }
      },
      timedTest: [
        { q: 'Be quiet, please! The students ______ an exam at the moment.', options: ['take', 'takes', 'are taking', 'is taking'], answer: 2, explanation: '"at the moment" şimdiki zaman ister; "The students" çoğul olduğu için "are taking".' },
        { q: 'My brother always brushes ______ teeth before going to bed.', options: ['her', 'his', 'its', 'their'], answer: 1, explanation: '"My brother" (he) için iyelik sıfatı "his" kullanılır.' },
        { q: 'You aren\'t tired after the lesson, ______?', options: ['are you', 'aren\'t you', 'do you', 'don\'t you'], answer: 0, explanation: 'Cümle olumsuz ("aren\'t") olduğu için soru eki olumlu: "are you?"' },
        { q: 'A: "______ do you write in your English diary?" — B: "Every evening."', options: ['What time', 'Where', 'How often', 'Whose'], answer: 2, explanation: '"Every evening" sıklık bildirir; sorusu "How often" ile sorulur.' },
        { q: 'What is the ordinal form of 50?', options: ['fiftyth', 'fiftieth', 'fifteenth', 'fifty-first'], answer: 1, explanation: '50. sıra sayısı: fifty → fiftieth (50th).' },
        { q: 'Visual learners love ______ because they connect ideas with colours and pictures.', options: ['brainstorming', 'sleeping', 'forgetting', 'cancelling'], answer: 0, explanation: 'ÇKÇKL materyaline göre görsel öğrenenler renk ve şekillerle "brainstorming" (beyin fırtınası) yapmayı sever.' },
        { q: 'She speaks English very ______. Everyone understands her easily.', options: ['clear', 'clearly', 'clearing', 'clears'], answer: 1, explanation: 'Fiili ("speaks") niteleyen kelime zarf (adverb) olmalıdır: clear → clearly.' },
        { q: 'There are ______ (215) pages in this workbook.', options: ['two hundred and fifty', 'two hundred and five', 'two hundred and fifteen', 'two hundred and fifty-one'], answer: 2, explanation: '215 = two hundred and fifteen.' },
        { q: 'Ahmet practises vocabulary with flashcards, ______?', options: ['don\'t he', 'doesn\'t he', 'isn\'t he', 'does he'], answer: 1, explanation: '"Ahmet practises" olumlu geniş zamandır; soru eki "doesn\'t he?" olur.' },
        { q: 'Today is my ______ (12th) birthday!', options: ['twelveth', 'twelve', 'twelfth', 'twentieth'], answer: 2, explanation: '12. sıra sayısı düzensiz yazılır: twelve → twelfth (12th).' }
      ]
    },

    /* =====================================================================
       THEME 3: PERSONAL LIFE & WELL-BEING (Downtown Comparisons Integrated!)
       ===================================================================== */
    {
      id: 'theme-3',
      number: 3,
      code: 'THEME 3',
      title: 'Personal Life & Well-being',
      trTitle: 'Kişisel Yaşam ve İyi Oluş',
      icon: '✨',
      badge: 'MEB + ÇKÇKL + Downtown',
      shortDesc: 'Vücut bölümleri, dış görünüş, kıyafetler, kişilik özellikleri ve karşılaştırma (Comparatives & Superlatives).',
      subThemes: [
        'Body parts, physical appearance & clothes',
        'Personality and character',
        'Comparatives & Superlatives (Karşılaştırma)'
      ],
      sideFigures: ['star', 'owl', 'heart', 'quill'],
      lesson: {
        intro:
          'Bu temada insanların dış görünüşünü, kıyafetlerini ve kişilik özelliklerini tarif etmeyi; sahiplik bildirmeyi (<em>have/has got, Whose</em>) ve iki ya da daha fazla kişiyi/nesneyi karşılaştırmayı (<strong>Comparatives & Superlatives</strong>) öğreneceğiz.',
        sections: [
          {
            id: 't3-have-got-whose',
            title: '1. Have got / Has got & Whose...? (Sahiplik Bildirme)',
            body:
              'Fiziksel özellikleri ve sahip olduğumuz kıyafet/aksesuarları anlatmak için <strong>have got / has got</strong> kullanırız. Bir eşyanın kime ait olduğunu <strong>Whose...?</strong> sorusuyla sorarız.',
            formula: 'I/You/We/They + have got  |  He/She/It + has got  |  Whose bracelet is this? — It is hers / Ayşe\'s.',
            examples: [
              { en: 'Aysel has got wavy brown hair and a colourful bracelet.', tr: 'Aysel\'in dalgalı kahverengi saçları ve renkli bir bilekliği var.' },
              { en: 'Whose trainers are these? — They are mine.', tr: 'Bu spor ayakkabılar kimin? — Benimkiler.' },
              { en: 'He has got a clever mind and a patient personality.', tr: 'Onun zeki bir aklı ve sabırlı bir kişiliği var.' }
            ],
            tip: 'İyelik zamirleri tek başına kullanılır (isim almaz): mine, yours, his, hers, ours, theirs. ("This wallet is mine.")'
          },
          {
            id: 't3-comparatives',
            title: '2. Comparative Adjectives (İki Şeyi Karşılaştırma)',
            body:
              'İki kişiyi, eşyayı veya yeri (örneğin bir köy ile şehri) karşılaştırırken kısa sıfatlara <strong>-er + than</strong>, uzun sıfatların başına <strong>more + sıfat + than</strong> getiririz.',
            formula: 'Kısa: tall → taller than  |  Uzun: organized → more organized than  |  Düzensiz: good → better, bad → worse, far → farther',
            examples: [
              { en: 'Kerem (1.85 m) is taller than Murat (1.60 m).', tr: 'Kerem (1.85 m) Murat\'tan (1.60 m) daha uzundur.' },
              { en: 'Aysel is more patient than her little brother.', tr: 'Aysel küçük erkek kardeşinden daha sabırlıdır.' },
              { en: 'A farmhouse with 10 rooms is larger than a cottage with 3 rooms.', tr: '10 odalı bir çiftlik evi 3 odalı bir kulübeden daha geniştir.' }
            ],
            tip: 'Sonu -y ile biten sıfatlarda y düşer -ier gelir: lazy → lazier, tidy → tidier, friendly → friendlier!'
          },
          {
            id: 't3-superlatives',
            title: '3. Superlative Adjectives (En Üstünlük Derecesi)',
            body:
              'Üç veya daha fazla kişi/nesne arasında "en ..." olanı belirtmek için kısa sıfatlara <strong>the + sıfat-est</strong>, uzun sıfatlara <strong>the most + sıfat</strong> getiririz.',
            formula: 'Kısa: the tallest / the smartest  |  Uzun: the most imaginative  |  Düzensiz: the best / the worst / the furthest',
            examples: [
              { en: 'Ece is the most clever and helpful student in our class.', tr: 'Ece sınıfımızdaki en zeki ve yardımsever öğrencidir.' },
              { en: 'This is the best film genre for me!', tr: 'Bu benim için en iyi film türü!' },
              { en: 'Don\'t be lazy; keep your cool and stay organized!', tr: 'Tembel olma; sakinliğini koru ve düzenli kal!' }
            ],
            tip: 'Sosyal ifadeler (MEB): "Keep your cool!" (Sakin ol!), "You\'re full of beans!" (Bugün çok enerjiksin!), "Stop showing off!" (Hava atmayı bırak!).'
          }
        ]
      },
      summaries: [
        {
          id: 'sum-t3-appearance',
          topic: 'Dış Görünüş, Kıyafetler & Sahiplik',
          points: [
            'Saç/Göz: curly, wavy, straight, hazel eyes, tall, slim, medium height.',
            'Kıyafet & Aksesuar: trainers (spor ayakkabı), bracelet (bileklik), necklace (kolye), pocket (cep), wallet (cüzdan), tights (tayt), swimwear (mayo).',
            'have got (I/you/we/they) — has got (he/she/it).',
            'Whose + isim? → "Whose necklace is this?" — "It is hers."'
          ]
        },
        {
          id: 'sum-t3-personality',
          topic: 'Kişilik ve Karakter Sıfatları',
          points: [
            'Olumlu: clever (zeki), brilliant (harika/parlak), polite (kibar), patient (sabırlı), helpful (yardımsever), imaginative (hayal gücü geniş), independent (bağımsız), organized (düzenli), tidy (temiz/derli toplu).',
            'Olumsuz / Nötr: lazy (tembel), rude (kaba), serious (ciddi), stubborn (inatçı).'
          ]
        },
        {
          id: 'sum-t3-comp-sup',
          topic: 'Comparatives & Superlatives Tablosu',
          points: [
            'Kısa sıfat (1 hece): tall → taller than → the tallest | fast → faster than → the fastest.',
            'Sonu -y: tidy → tidier than → the tidiest | lazy → lazier than → the laziest.',
            'Uzun sıfat (2+ hece): polite/organized/attractive → more ... than → the most ...',
            'Düzensizler: good → better → the best | bad → worse → the worst | far → farther → the furthest.'
          ]
        },
        {
          id: 'sum-t3-wellbeing',
          topic: 'Dijital Denge & İyi Oluş (ÇKÇKL)',
          points: [
            'Set screen time limits (ekran süresi sınırı koymak) ve phone-free family time (telefonsuz aile vakti).',
            'Excessive screen time can cause eye strain and headaches.',
            'Balance technology with real-life hobbies like painting, sports, and reading!'
          ]
        }
      ],
      keywords: [
        { word: 'clever', tr: 'zeki', pos: 'adjective', pron: '/ˈklev.ə/', ex: 'Aysel is very clever; she solves hard problems easily.' },
        { word: 'patient', tr: 'sabırlı', pos: 'adjective', pron: '/ˈpeɪ.ʃənt/', ex: 'A good teacher is always calm and patient.' },
        { word: 'polite', tr: 'kibar', pos: 'adjective', pron: '/pəˈlaɪt/', ex: 'Polite people always say "please" and "thank you".' },
        { word: 'rude', tr: 'kaba', pos: 'adjective', pron: '/ruːd/', ex: 'Interrupting your friends is rude.' },
        { word: 'organized', tr: 'düzenli / planlı', pos: 'adjective', pron: '/ˈɔː.ɡən.aɪzd/', ex: 'She is the most organized student in 6-B.' },
        { word: 'lazy', tr: 'tembel', pos: 'adjective', pron: '/ˈleɪ.zi/', ex: 'Don\'t be lazy about your science project!' },
        { word: 'imaginative', tr: 'hayal gücü geniş', pos: 'adjective', pron: '/ɪˈmædʒ.ɪ.nə.tɪv/', ex: 'Ali is imaginative and loves drawing colourful pictures.' },
        { word: 'independent', tr: 'bağımsız / kendi ayakları üstünde', pos: 'adjective', pron: '/ˌɪn.dɪˈpen.dənt/', ex: 'He does his homework alone; he is very independent.' },
        { word: 'brilliant', tr: 'parlak / mükemmel', pos: 'adjective', pron: '/ˈbrɪl.jənt/', ex: 'That is a brilliant idea for our poster!' },
        { word: 'trainers', tr: 'spor ayakkabı', pos: 'noun (pl.)', pron: '/ˈtreɪ.nəz/', ex: 'He wears comfortable trainers for running.' },
        { word: 'bracelet', tr: 'bileklik', pos: 'noun', pron: '/ˈbreɪs.lət/', ex: 'Whose silver bracelet is on the desk?' },
        { word: 'necklace', tr: 'kolye', pos: 'noun', pron: '/ˈnek.ləs/', ex: 'My mum has got a lovely pearl necklace.' },
        { word: 'tidy', tr: 'derli toplu / düzenli', pos: 'adjective', pron: '/ˈtaɪ.di/', ex: 'My sister\'s room is tidier than mine.' },
        { word: 'wallet', tr: 'cüzdan', pos: 'noun', pron: '/ˈwɒl.ɪt/', ex: 'He keeps his pocket money in his wallet.' }
      ],
      paragraph: {
        title: 'My Best Friend and Digital Balance',
        subtitle: 'Renkli kelimelerin üstüne tıklayarak anlamlarına hemen ulaşabilirsin.',
        text:
          'My best friend Aysel has got a wonderful {personality}. She is taller than me and she has got long brown hair. Today, she is wearing comfortable white {trainers} and a handmade {bracelet}. Everyone likes her because she is very {polite}, {patient}, and {helpful}. In fact, she is the most {organized} and {clever} student in our group! Unlike me, she is never {lazy} about homework. She is also very {imaginative}: she paints colourful pictures instead of spending hours on her mobile phone. She says having phone-free evenings is much {better} for our well-being than looking at a screen all night. I am lucky to have such a {brilliant} friend!',
        dictionary: {
          personality: { tr: 'kişilik', pos: 'isim', ex: 'She has a warm and friendly personality.' },
          trainers: { tr: 'spor ayakkabı', pos: 'isim (çoğul)', ex: 'These trainers are lighter than boots.' },
          bracelet: { tr: 'bileklik', pos: 'isim', ex: 'She made a colourful bracelet.' },
          polite: { tr: 'kibar', pos: 'sıfat', ex: 'Always be polite to everyone.' },
          patient: { tr: 'sabırlı', pos: 'sıfat', ex: 'My grandmother is the most patient person I know.' },
          helpful: { tr: 'yardımsever', pos: 'sıfat', ex: 'He is very helpful to new students.' },
          organized: { tr: 'düzenli, planlı', pos: 'sıfat', ex: 'An organized desk helps you study faster.' },
          clever: { tr: 'zeki', pos: 'sıfat', ex: 'Clever students ask curious questions.' },
          lazy: { tr: 'tembel', pos: 'sıfat', ex: 'Our cat is lazier than our dog!' },
          imaginative: { tr: 'hayal gücü geniş', pos: 'sıfat', ex: 'Writers are usually very imaginative.' },
          better: { tr: 'daha iyi (good → better)', pos: 'karşılaştırma sıfatı', ex: 'Reading is better than staring at a phone.' },
          brilliant: { tr: 'harika, parlak', pos: 'sıfat', ex: 'What a brilliant drawing!' }
        }
      },
      interactiveParagraph: {
        title: 'Kendi Karakter Kartını Oluştur! (Interactive Paragraph)',
        instruction: 'Seçeneklerden kendinle veya arkadaşınla en uyumlu cümleleri seçip kendi tanıtım paragrafını oluştur.',
        intro: 'Hi! Let me introduce my favourite classmate and compare our habits.',
        slots: [
          {
            label: '1. Dış Görünüş & Kıyafet (have/has got)',
            options: [
              'My friend has got short dark hair, bright eyes, and always wears cool {trainers}.',
              'My friend has got curly hair and a lovely silver {bracelet} from her grandmother.',
              'My friend is taller than me and has got a neat, {tidy} school uniform every day.'
            ]
          },
          {
            label: '2. Kişilik Özellikleri (Comparative)',
            options: [
              'She is more {patient} and more {organized} than me, so she always finishes projects early.',
              'He is more {imaginative} than anyone else, and he draws {brilliant} comic books!',
              'She is very {polite} and {helpful}; she is never {rude} or {lazy} in group work.'
            ]
          },
          {
            label: '3. En Üstün Özelliği & İyi Oluş (Superlative)',
            options: [
              'I think he is the {clever}est and the best team player in 6th grade!',
              'For our well-being, we agree that playing sports outdoors is the best way to stay healthy.',
              'She has the most positive energy—everyone says she is always full of beans!'
            ]
          }
        ],
        outro: 'Good friends inspire us to become better and happier every day.'
      },
      quickCheck: [
        {
          q: 'Kerem is 1.85 m tall and Murat is 1.60 m tall. So Kerem is ______ Murat.',
          options: ['tall than', 'taller than', 'the tallest', 'more tall than'],
          answer: 1,
          explanation: 'İki kişiyi karşılaştırırken tek heceli "tall" sıfatı "-er than" alır: taller than.'
        },
        {
          q: 'A: "______ wallet is this?" — B: "It\'s Mehmet\'s wallet."',
          options: ['Who', 'What', 'Whose', 'Which'],
          answer: 2,
          explanation: 'Bir eşyanın kime ait olduğunu sorarken "Whose" (Kimin) kullanılır.'
        },
        {
          q: 'Aysel is ______ student in our school; she always plans everything.',
          options: ['more organized', 'organizedest', 'the most organized', 'most organized than'],
          answer: 2,
          explanation: 'Tüm okul içindeki "en düzenli" kişi (Superlative) + uzun sıfat → the most organized.'
        },
        {
          q: '______ your twin brother got wavy dark hair and green eyes?',
          options: ['Have', 'Has', 'Does', 'Is'],
          answer: 1,
          explanation: '"Your twin brother" (he) ile sahiplik sorusu "Has ... got" şeklinde kurulur.'
        },
        {
          q: 'A: "What is your best friend like?" — B: "______"',
          options: ['She is tall and slim.', 'She is wearing red trainers.', 'She is very patient and clever.', 'She has got a silver bracelet.'],
          answer: 2,
          explanation: '"What is ... like?" kişilik ve karakter özelliklerini sorar.'
        },
        {
          q: 'My new trainers are ______ than my old boots.',
          options: ['comfortable', 'comfortabler', 'more comfortable', 'the most comfortable'],
          answer: 2,
          explanation: '"Comfortable" uzun sıfattır; iki şeyi karşılaştırırken "more comfortable than" kullanılır.'
        },
        {
          q: 'Today\'s weather is ______ than yesterday, so we can play in the garden!',
          options: ['gooder', 'more good', 'better', 'best'],
          answer: 2,
          explanation: '"Good" düzensiz bir sıfattır; karşılaştırma (Comparative) biçimi "better"dır.'
        },
        {
          q: 'Which word is the OPPOSITE of "polite"?',
          options: ['clever', 'tidy', 'rude', 'brilliant'],
          answer: 2,
          explanation: 'Polite (kibar) kelimesinin zıttı "rude" (kaba) sözcüğüdür.'
        },
        {
          q: 'Ege writes original comics and invents fun games. He is very ______.',
          options: ['lazy', 'imaginative', 'rude', 'messy'],
          answer: 1,
          explanation: 'Hayal gücü geniş ve yaratıcı kişiler için "imaginative" sıfatı kullanılır.'
        },
        {
          q: 'Mount Ağrı is ______ mountain in Türkiye.',
          options: ['higher', 'the highest', 'most high', 'high than'],
          answer: 1,
          explanation: 'Bir grup/ülke içinde en üstünlük (Superlative) tek heceli sıfatta "the + -est" alır: the highest.'
        }
      ],
      activities: {
        fillBlank: {
          title: 'Etkinlik 1: Boşluk Doldurma',
          instruction: 'Karşılaştırma (Comparative / Superlative) ve sahiplik yapılarını doğru tamamla.',
          items: [
            { before: 'My sister\'s room is', after: '(tidy) than my room.', answers: ['tidier'], explanation: 'Sonu -y ile biten "tidy" karşılaştırmada "tidier" olur.' },
            { before: 'Reading a real book is', after: '(good) than looking at a phone screen all night.', answers: ['better'], explanation: '"good" düzensiz sıfattır: good → better → the best.' },
            { before: 'Ali is the', after: '(imaginative) painter in our art club.', answers: ['most imaginative'], explanation: 'Uzun sıfatların superlative biçimi "the most + sıfat" ile yapılır.' },
            { before: 'Selin', after: '(have got) a colourful necklace and white trainers.', answers: ['has got'], explanation: 'He/She/It özneleriyle "has got" kullanılır.' }
          ]
        },
        dragDrop: {
          title: 'Etkinlik 2: Kelime Sürükleme (Karşılaştırma Cümleleri)',
          instruction: 'Kelimeleri sürükleyerek doğru karşılaştırma ve sahiplik cümleleri kur.',
          puzzles: [
            {
              prompt: 'Anlam: Bir bisiklet bir arabadan daha yavaştır.',
              words: ['slower', 'A bike', 'than', 'is', 'a car.'],
              correct: ['A bike', 'is', 'slower', 'than', 'a car.'],
              explanation: 'Karşılaştırma dizilimi: Özne + is + sıfat-er + than + diğer nesne.'
            },
            {
              prompt: 'Anlam: O sınıfımızdaki en kibar öğrencidir.',
              words: ['most', 'is', 'the', 'She', 'polite', 'student.'],
              correct: ['She', 'is', 'the', 'most', 'polite', 'student.'],
              explanation: 'Superlative dizilimi: She is the most polite student.'
            },
            {
              prompt: 'Anlam: Bu spor ayakkabılar kimin?',
              words: ['trainers', 'Whose', 'these?', 'are'],
              correct: ['Whose', 'trainers', 'are', 'these?'],
              explanation: 'Whose + çoğul isim + are these?'
            }
          ]
        },
        multipleChoice: {
          title: 'Etkinlik 3: Seçenekli Alıştırma (MEB + Downtown Tarzı)',
          instruction: 'Verilen bilgilere göre en doğru seçeneği işaretle.',
          items: [
            {
              q: 'A turtle walks at 3 km/h and a rabbit runs at 7 km/h. Which is CORRECT?',
              options: ['The turtle is faster than the rabbit.', 'The rabbit is faster than the turtle.', 'The rabbit is slower than the turtle.', 'The turtle is the fastest animal.'],
              answer: 1,
              explanation: '7 km/h > 3 km/h olduğu için tavşan kaplumbağadan daha hızlıdır (faster than).'
            },
            {
              q: 'Cem never says "thank you" and interrupts everyone. He is quite ______.',
              options: ['polite', 'patient', 'rude', 'helpful'],
              answer: 2,
              explanation: 'Teşekkür etmeyen ve söz kesen biri "rude" (kaba) olarak tanımlanır.'
            },
            {
              q: 'This test is ______ than yesterday\'s test; I got a lower mark.',
              options: ['bad', 'badder', 'worse', 'the worst'],
              answer: 2,
              explanation: '"bad" düzensiz bir sıfattır; comparative hâli "worse" olur.'
            },
            {
              q: 'This silver bracelet belongs to Zeynep. It is ______.',
              options: ['she', 'her', 'hers', 'mine'],
              answer: 2,
              explanation: 'İsim kullanmadan "onunki" derken iyelik zamiri "hers" kullanılır.'
            }
          ]
        },
        openEnded: {
          title: 'Etkinlik 4: Açık Uçlu Karşılaştırma & Tanıtım',
          instruction: 'İpuçlarına göre kendi cümlelerini İngilizce yaz.',
          items: [
            {
              prompt: '1) Bir arkadaşının dış görünüşünü veya kıyafetini "has got" kullanarak anlat.',
              hint: 'Örnek: My best friend has got brown eyes and cool trainers.',
              mustIncludeAny: ['has got', 'have got'],
              minWords: 5,
              modelAnswer: 'My best friend has got curly black hair and a blue bracelet.',
              explanation: 'Tekil 3. şahıs için "has got", ben/sen/biz/onlar için "have got" kullanılır.'
            },
            {
              prompt: '2) İki kişiyi veya iki şeyi "...er than" ya da "more ... than" ile karşılaştır.',
              hint: 'Örnek: My sister is taller than me. / A cat is lazier than a dog.',
              mustIncludeAny: ['than'],
              minWords: 5,
              modelAnswer: 'My brother is taller than me, but I am more organized than him.',
              explanation: 'İki şeyi karşılaştırırken mutlaka "than" bağlacı kullanılır.'
            },
            {
              prompt: '3) Sınıfındaki veya ailendeki "en ..." kişiyi Superlative ("the ...est" veya "the most ...") ile anlat.',
              hint: 'Örnek: My mum is the most patient person in my family.',
              mustIncludeAny: ['the most', 'the best', 'the tallest', 'the smartest', 'the funniest', 'the kindest', 'the fastest', 'the cleverest', 'the tidiest', 'est '],
              minWords: 5,
              modelAnswer: 'My grandmother is the most patient and helpful person in our family.',
              explanation: 'Superlative yapılarda sıfatın önünde her zaman "the" bulunur.'
            }
          ]
        }
      },
      timedTest: [
        { q: 'House A has 10 rooms and House B has 3 rooms. House A is ______ House B.', options: ['smaller than', 'larger than', 'the largest', 'more small than'], answer: 1, explanation: '10 oda > 3 oda olduğu için House A daha geniştir: larger than.' },
        { q: 'Aysel understands difficult topics easily and gets high marks. She is very ______.', options: ['lazy', 'rude', 'clever', 'boring'], answer: 2, explanation: 'Zor konuları kolayca anlayan ve yüksek not alan kişi "clever" (zeki) olur.' },
        { q: '______ necklace is this? — It\'s my mother\'s.', options: ['Who', 'Whose', 'Where', 'When'], answer: 1, explanation: 'Sahiplik sorusu "Whose" ile sorulur.' },
        { q: 'Which sentence uses an IRREGULAR comparative correctly?', options: ['My drawing is gooder than yours.', 'Today\'s weather is badder than yesterday.', 'This book is better than that film.', 'She is more better at maths.'], answer: 2, explanation: 'good → better (düzensiz). "gooder", "badder" ve "more better" yanlıştır.' },
        { q: 'Ali is ______ painter in our class; everyone loves his colourful art.', options: ['talented', 'more talented', 'the most talented', 'the talentedest'], answer: 2, explanation: 'Sınıf içindeki "en yetenekli" (uzun sıfat + superlative) = the most talented.' },
        { q: 'My brother ______ got straight hair and green eyes.', options: ['have', 'has', 'is', 'are'], answer: 1, explanation: '"My brother" (he) ile "has got" kullanılır.' },
        { q: 'My bedroom is ______ than my brother\'s because I put everything in its place.', options: ['tidier', 'tidy', 'more tidy', 'tidiest'], answer: 0, explanation: 'Sonu -y ile biten "tidy" karşılaştırmada "tidier" olur.' },
        { q: 'Dr. Fatih advises teens to set screen time limits to avoid ______.', options: ['homework', 'eye strain', 'kindness', 'friendship'], answer: 1, explanation: 'ÇKÇKL metnine göre fazla ekran süresi "eye strain" (göz yorgunluğu) yapar.' },
        { q: 'When someone says "Keep your cool!", what do they mean?', options: ['Wear a jacket', 'Stay calm', 'Run faster', 'Buy ice cream'], answer: 1, explanation: '"Keep your cool!" bir deyimdir ve "Sakinliğini koru!" (Stay calm) anlamına gelir.' },
        { q: 'That blue jacket isn\'t yours; it\'s ______.', options: ['my', 'me', 'mine', 'I'], answer: 2, explanation: 'İsimsiz sahiplik zamiri: mine (benimki).' }
      ]
    },

    /* =====================================================================
       THEME 4: FAMILY LIFE & HOME
       ===================================================================== */
    {
      id: 'theme-4',
      number: 4,
      code: 'THEME 4',
      title: 'Family Life & Home',
      trTitle: 'Aile Hayatı ve Ev',
      icon: '🏡',
      badge: 'MEB + ÇKÇKL',
      shortDesc: 'Aile bireylerinin meslekleri, çalışma yerleri, ev türleri, gelecek planları ve dönüşlü zamirler.',
      subThemes: [
        'Family member jobs, working places & routines',
        'Different types of family homes & rooms',
        'Future arrangements, scheduled events & Reflexive pronouns'
      ],
      sideFigures: ['house', 'tea', 'book', 'star'],
      lesson: {
        intro:
          'Bu temada aile bireylerimizin mesleklerini ve çalışma yerlerini, farklı ev türlerini (<em>apartment, detached house, eco-house, farmhouse</em>), kesinleşmiş gelecek planlarını, tarifeli programları ve <strong>Reflexive Pronouns (myself, yourself...)</strong> yapısını öğreneceğiz.',
        sections: [
          {
            id: 't4-jobs-homes',
            title: '1. Family Jobs, Workplaces & Types of Homes',
            body:
              'Aile bireylerinin nerede çalıştığını anlatırken <strong>work as a/an + meslek</strong> ve <strong>work in/at + yer</strong> kalıplarını kullanırız.',
            formula: 'My mum works as an officer in a government office.  |  My dad works as a professor at a university.',
            examples: [
              { en: 'My aunt is a dentist and she works at a modern clinic.', tr: 'Teyzem diş hekimidir ve modern bir klinikte çalışır.' },
              { en: 'My grandparents live in a cosy detached house with a garden.', tr: 'Büyükanne ve büyükbabam bahçeli şirin bir müstakil evde yaşar.' },
              { en: 'There is a carpet, a mirror, and a youth room set upstairs.', tr: 'Üst katta bir halı, bir ayna ve bir genç odası takımı var.' }
            ],
            tip: 'Ev türleri: apartment (daire), detached house (müstakil ev), semi-detached house (ikiz ev), farmhouse (çiftlik evi), eco-house (doğa dostu ev), tiny house (küçük ev).'
          },
          {
            id: 't4-future-arrangements',
            title: '2. Present Continuous for Future Arrangements vs. Simple Present for Schedules',
            body:
              'Kişisel olarak önceden ayarlanmış, kesinleşmiş gelecek planları için <strong>Present Continuous</strong>; tren, uçak, ders, konser gibi sabit tarifeli gelecek olayları için <strong>Simple Present</strong> kullanırız.',
            formula: 'Arrangement: We are moving to a new apartment next Sunday.  |  Schedule: The train leaves at 8:30 tomorrow.',
            examples: [
              { en: 'I am helping my uncle at his shop next weekend.', tr: 'Gelecek hafta sonu amcama dükkânında yardım ediyorum (planlandı).' },
              { en: 'The museum near our home opens at 9:00 am tomorrow.', tr: 'Evimizin yanındaki müze yarın saat 09:00\'da açılıyor (tarife).' },
              { en: 'Sarah booked a hotel; she is travelling to Rome next Friday.', tr: 'Sarah otel ayırttı; gelecek cuma Roma\'ya seyahat ediyor.' }
            ],
            tip: 'Bilet alındıysa, tarih kararlaştırıldıysa → Present Continuous (is travelling). Sabit saat/tarife ise → Simple Present (leaves, opens, starts).'
          },
          {
            id: 't4-reflexive-time',
            title: '3. Reflexive Pronouns (Dönüşlü Zamirler) & Time Conjunctions',
            body:
              'Bir işi birinin <strong>kendi kendine</strong> yaptığını vurgulamak için <strong>Reflexive Pronouns</strong> kullanırız. Olayların sırasını anlatmak için <strong>before, after, when, while</strong> bağlaçlarından yararlanırız.',
            formula: 'I→myself | you→yourself/yourselves | he→himself | she→herself | it→itself | we→ourselves | they→themselves',
            examples: [
              { en: 'I tidy my youth room by myself every Saturday.', tr: 'Her cumartesi genç odamı kendi başıma toplarım.' },
              { en: 'My father cooked delicious pasta by himself!', tr: 'Babam lezzetli makarnayı tek başına pişirdi!' },
              { en: 'Before we move to our new house, we pack all the boxes together.', tr: 'Yeni evimize taşınmadan önce tüm kutuları birlikte paketleriz.' }
            ],
            tip: '"by myself / by herself" = "kendi başına, yardım almadan" demektir!'
          }
        ]
      },
      summaries: [
        {
          id: 'sum-t4-jobs',
          topic: 'Meslekler ve Çalışma Yerleri',
          points: [
            'author (yazar), professor (profesör), officer (memur), dentist (diş hekimi), lawyer (avukat), journalist (gazeteci), reporter (muhabir), pilot (pilot), detective (dedektif), businessman (iş insanı), cook (aşçı), boss (patron), employee (çalışan).',
            'Kalıp: "My dad works as a/an [meslek] at/in [yer]."'
          ]
        },
        {
          id: 'sum-t4-homes',
          topic: 'Ev Türleri & Ev Eşyaları',
          points: [
            'Evler: apartment (daire), detached house (müstakil ev), semi-detached house (ikiz ev), eco-house, tiny house, attic (çatı katı).',
            'Katlar: downstairs (alt kat), upstairs (üst kat), entrance (giriş).',
            'Eşyalar: blanket (battaniye), carpet (halı), curtain (perde), mirror (ayna), pillow (yastık), refrigerator (buzdolabı), shelf (raf), sink (lavabo), towel (havlu), cooker (ocak).'
          ]
        },
        {
          id: 'sum-t4-future',
          topic: 'Gelecek Planları vs. Sabit Tarifeler',
          points: [
            'Kişisel kesin planlar (önceden ayarlanmış) → Present Continuous: "We are visiting our grandparents tomorrow."',
            'Tarifeli saatler (otobüs, uçak, okul, müze, film) → Simple Present: "The bus departs at 7:45 am."'
          ]
        },
        {
          id: 'sum-t4-reflexive',
          topic: 'Reflexive Pronouns (Dönüşlü Zamirler)',
          points: [
            'Tekiller (-self): myself, yourself, himself, herself, itself.',
            'Çoğullar (-selves): ourselves, yourselves, themselves.',
            'Örnek: "We painted our living room ourselves!"'
          ]
        }
      ],
      keywords: [
        { word: 'apartment', tr: 'apartman dairesi', pos: 'noun', pron: '/əˈpɑːt.mənt/', ex: 'We live in a sunny apartment on the third floor.' },
        { word: 'detached house', tr: 'müstakil ev', pos: 'noun', pron: '/dɪˈtætʃt haʊs/', ex: 'My grandparents have a detached house with a big garden.' },
        { word: 'professor', tr: 'profesör', pos: 'noun', pron: '/prəˈfes.ə/', ex: 'Tom\'s dad works as a professor at a university.' },
        { word: 'officer', tr: 'memur / görevli', pos: 'noun', pron: '/ˈɒf.ɪ.sə/', ex: 'His mum is an officer in a government office.' },
        { word: 'journalist', tr: 'gazeteci', pos: 'noun', pron: '/ˈdʒɜː.nə.lɪst/', ex: 'A journalist writes news stories and interviews people.' },
        { word: 'lawyer', tr: 'avukat', pos: 'noun', pron: '/ˈlɔː.jə/', ex: 'My uncle is a lawyer and defends people in court.' },
        { word: 'dentist', tr: 'diş hekimi', pos: 'noun', pron: '/ˈden.tɪst/', ex: 'Visit the dentist twice a year for healthy teeth.' },
        { word: 'furniture', tr: 'mobilya', pos: 'noun', pron: '/ˈfɜː.nɪ.tʃə/', ex: 'We are buying new furniture for the living room.' },
        { word: 'upstairs', tr: 'üst katta', pos: 'adverb', pron: '/ˌʌpˈsteəz/', ex: 'My bedroom is upstairs next to the balcony.' },
        { word: 'downstairs', tr: 'alt katta', pos: 'adverb', pron: '/ˌdaʊnˈsteəz/', ex: 'The kitchen and living room are downstairs.' },
        { word: 'curtain', tr: 'perde', pos: 'noun', pron: '/ˈkɜː.tən/', ex: 'Open the curtains to let the morning light in.' },
        { word: 'blanket', tr: 'battaniye', pos: 'noun', pron: '/ˈblæŋ.kɪt/', ex: 'I fold my warm blanket every morning.' },
        { word: 'refrigerator', tr: 'buzdolabı', pos: 'noun', pron: '/rɪˈfrɪdʒ.ə.reɪ.tə/', ex: 'Keep fresh milk in the refrigerator.' },
        { word: 'businessman', tr: 'iş insanı', pos: 'noun', pron: '/ˈbɪz.nəs.mæn/', ex: 'Tom\'s dream is to be a successful businessman.' }
      ],
      paragraph: {
        title: 'Moving Day in Our Family',
        subtitle: 'Paragraftaki renkli kelimelere tıkla ve anlamlarını hemen öğren!',
        text:
          'Hello, I am Tom! My family is very busy this week because we are moving from our small {apartment} to a lovely {detached house} next Saturday. My mum works as an {officer} in a government office, and my dad works as a {professor} at a university. My older sister is a {journalist}, and she always writes her articles by {herself}. In our new home, the kitchen and the bright living room are {downstairs}, and my bedroom is {upstairs}. Tomorrow, the moving lorry {arrives} at 9:00 am sharp! Before the lorry comes, we are packing our books, {curtains}, and warm {blankets} by {ourselves}. My uncle is helping us carry the heavy {furniture} and the {refrigerator}. We are so excited!',
        dictionary: {
          apartment: { tr: 'apartman dairesi', pos: 'isim', ex: 'Our apartment is near the school.' },
          'detached house': { tr: 'müstakil ev', pos: 'isim', ex: 'A detached house has no shared walls.' },
          officer: { tr: 'memur', pos: 'isim', ex: 'She works as an officer from 9 to 5.' },
          professor: { tr: 'profesör', pos: 'isim', ex: 'The professor teaches science at university.' },
          journalist: { tr: 'gazeteci', pos: 'isim', ex: 'The journalist interviewed the headmaster.' },
          herself: { tr: 'kendisi / kendi başına (kadın)', pos: 'dönüşlü zamir', ex: 'She designed her room by herself.' },
          downstairs: { tr: 'alt katta', pos: 'zarf', ex: 'Dinner is ready downstairs!' },
          upstairs: { tr: 'üst katta', pos: 'zarf', ex: 'There are two bedrooms upstairs.' },
          arrives: { tr: 'varır / gelir (tarifeli gelecek)', pos: 'fiil', ex: 'The school bus arrives at 8:00 am.' },
          curtains: { tr: 'perdeler', pos: 'isim (çoğul)', ex: 'The green curtains look peaceful.' },
          blankets: { tr: 'battaniyeler', pos: 'isim (çoğul)', ex: 'Put the blankets in the big box.' },
          ourselves: { tr: 'kendimiz / kendi başımıza', pos: 'dönüşlü zamir', ex: 'We cleaned the garden ourselves.' },
          furniture: { tr: 'mobilya', pos: 'isim', ex: 'Wooden furniture makes the room warm.' },
          refrigerator: { tr: 'buzdolabı', pos: 'isim', ex: 'Put the fruit into the refrigerator.' },
          myself: { tr: 'kendim / kendi başıma', pos: 'dönüşlü zamir', ex: 'I tidy my desk by myself.' }
        }
      },
      interactiveParagraph: {
        title: 'Aileni ve Hafta Sonu Planını Anlat! (Interactive Paragraph)',
        instruction: 'Cümle seçeneklerini seçerek aileni ve evini tanıtan kendi paragrafını kur.',
        intro: 'I love spending quality time with my family at home.',
        slots: [
          {
            label: '1. Ev Türün & Odalar',
            options: [
              'We live in a cosy {apartment} with sunny windows and green {curtains}.',
              'We live in a peaceful {detached house} where my room is {upstairs} and the kitchen is {downstairs}.',
              'My grandparents live in an eco-house with wooden {furniture} and a flower garden.'
            ]
          },
          {
            label: '2. Aile Meslekleri',
            options: [
              'My mum works as a {dentist} and my dad works as a {professor} at a university.',
              'My dad is a {journalist} and my aunt is a {lawyer} who helps people every day.',
              'My mum is an {officer} and my uncle is a {businessman} who travels to different cities.'
            ]
          },
          {
            label: '3. Hafta Sonu Planı & Dönüşlü Zamir',
            options: [
              'Next Sunday, we are visiting my grandparents, and our train leaves at 10:00 am!',
              'This weekend, I am decorating my desk by {myself} while my parents cook dinner.',
              'Before we watch a family film tonight, we are tidying the whole living room by {ourselves}!'
            ]
          }
        ],
        outro: 'Helping each other makes our home the warmest place in the world!'
      },
      quickCheck: [
        {
          q: 'We booked the tickets! We ______ to İzmir next Saturday.',
          options: ['fly', 'are flying', 'flew', 'flies'],
          answer: 1,
          explanation: 'Önceden ayarlanmış kesin kişisel planlar için Present Continuous for Future kullanılır: are flying.'
        },
        {
          q: 'My little brother tied his shoes by ______! He is so proud.',
          options: ['myself', 'herself', 'himself', 'themselves'],
          answer: 2,
          explanation: '"My little brother" (he) öznesinin dönüşlü zamiri "himself"tir.'
        },
        {
          q: 'Hurry up! The train to Ankara ______ at 8:15 am tomorrow.',
          options: ['leaves', 'leaving', 'are leaving', 'leave'],
          answer: 0,
          explanation: 'Tren, uçak gibi sabit tarifeli gelecek olayları Simple Present Tense ile ifade edilir: leaves.'
        },
        {
          q: 'My uncle works in a courtroom and defends people\'s rights. He is a ______.',
          options: ['dentist', 'lawyer', 'journalist', 'professor'],
          answer: 1,
          explanation: 'Mahkemede insanları savunan meslek "lawyer" (avukat) demektir.'
        },
        {
          q: 'We live on the fourth floor of a modern ______ in the city.',
          options: ['apartment', 'detached house', 'curtain', 'blanket'],
          answer: 0,
          explanation: 'Çok katlı binadaki daire "apartment" (apartman dairesi) olarak adlandırılır.'
        },
        {
          q: 'Put the cheese and milk back in the ______ so they stay fresh.',
          options: ['blanket', 'curtain', 'refrigerator', 'upstairs'],
          answer: 2,
          explanation: 'Yiyecekleri soğuk tutan ev eşyası "refrigerator" (buzdolabı) demektir.'
        },
        {
          q: 'Did you and your sister bake this chocolate cake all by ______?',
          options: ['yourself', 'yourselves', 'themselves', 'ourselves'],
          answer: 1,
          explanation: '"You and your sister" (siz — çoğul you) için dönüşlü zamir "yourselves" kullanılır.'
        },
        {
          q: 'My grandparents are ______ with us for the holiday this weekend.',
          options: ['stay', 'stays', 'staying', 'stayed'],
          answer: 2,
          explanation: 'Yakın gelecekteki kesinleşmiş aile planı → Present Continuous: are staying.'
        },
        {
          q: 'A ______ interviews people and writes news reports.',
          options: ['journalist', 'dentist', 'furniture', 'officer'],
          answer: 0,
          explanation: 'Haber yazan ve röportaj yapan meslek "journalist" (gazeteci) demektir.'
        },
        {
          q: 'I always wash my hands ______ I eat dinner with my family.',
          options: ['before', 'because', 'whose', 'during'],
          answer: 0,
          explanation: 'Yemekten "önce" anlamında zaman bağlacı "before" kullanılır.'
        }
      ],
      activities: {
        fillBlank: {
          title: 'Etkinlik 1: Boşluk Doldurma',
          instruction: 'Dönüşlü zamirler, meslekler ve gelecek yapılarıyla boşlukları tamamla.',
          items: [
            { before: 'I always tidy my bedroom by', after: '. (I → reflexive)', answers: ['myself'], explanation: 'I → myself.' },
            { before: 'They painted the kitchen walls by', after: '. (they → reflexive)', answers: ['themselves'], explanation: 'They → themselves.' },
            { before: 'The museum near our house', after: '(open) at 9:00 am tomorrow morning.', answers: ['opens'], explanation: 'Müze açılış saati sabit bir tarife olduğu için Simple Present kullanılır: opens.' },
            { before: 'A', after: 'checks and treats people\'s teeth. (dentist / pilot)', answers: ['dentist'], explanation: 'Dişlere bakan meslek: dentist.' }
          ]
        },
        dragDrop: {
          title: 'Etkinlik 2: Kelime Sürükleme',
          instruction: 'Kelimeleri doğru sıraya sürükleyerek aile ve ev cümleleri oluştur.',
          puzzles: [
            {
              prompt: 'Anlam: Gelecek ay yeni bir daireye taşınıyoruz.',
              words: ['moving', 'We', 'to', 'are', 'a new apartment', 'next month.'],
              correct: ['We', 'are', 'moving', 'to', 'a new apartment', 'next month.'],
              explanation: 'Kesinleşmiş taşınma planı: We are moving to a new apartment next month.'
            },
            {
              prompt: 'Anlam: O ödevini kendi başına yaptı.',
              words: ['did', 'her homework', 'She', 'by', 'herself.'],
              correct: ['She', 'did', 'her homework', 'by', 'herself.'],
              explanation: '"by herself" cümlenin sonunda "kendi başına" anlamı katar.'
            },
            {
              prompt: 'Anlam: Okul otobüsü her sabah 8\'de kalkar.',
              words: ['leaves', 'The school bus', 'every morning.', 'at 8:00'],
              correct: ['The school bus', 'leaves', 'at 8:00', 'every morning.'],
              explanation: 'Sabit saatli ulaşım araçları Simple Present alır: leaves at 8:00.'
            }
          ]
        },
        multipleChoice: {
          title: 'Etkinlik 3: Seçenekli Alıştırma',
          instruction: 'Doğru seçeneği işaretle.',
          items: [
            {
              q: 'A person who writes books and stories is an ______.',
              options: ['architect', 'author', 'officer', 'pilot'],
              answer: 1,
              explanation: 'Kitap ve hikâye yazan kişi: author (yazar).'
            },
            {
              q: 'We enjoyed ______ at the family picnic last weekend.',
              options: ['myself', 'yourself', 'ourselves', 'themselves'],
              answer: 2,
              explanation: 'Özne "We" olduğu için dönüşlü zamir "ourselves" olur.'
            },
            {
              q: '______ room is bigger: the living room or the kitchen?',
              options: ['Who', 'Which', 'When', 'Why'],
              answer: 1,
              explanation: 'İki seçenek arasında seçim yaparken "Which" (Hangisi) sorusu kullanılır.'
            },
            {
              q: 'Please wash your hands ______ you sit at the dinner table.',
              options: ['before', 'upstairs', 'myself', 'because'],
              answer: 0,
              explanation: 'Yemek masasına oturmadan ÖNCE ellerini yıka → before.'
            }
          ]
        },
        openEnded: {
          title: 'Etkinlik 4: Açık Uçlu Yazma',
          instruction: 'Ailen, evin ve planların hakkında kendi İngilizce cümlelerini yaz.',
          items: [
            {
              prompt: '1) Bir aile bireyinin mesleğini ve nerede çalıştığını yaz.',
              hint: 'Örnek: My mum is a teacher and she works at a school.',
              mustIncludeAny: ['is a', 'is an', 'works', 'teacher', 'doctor', 'engineer', 'dentist', 'officer', 'professor', 'lawyer', 'pilot', 'cook', 'nurse', 'journalist'],
              minWords: 5,
              modelAnswer: 'My dad works as a professor at a university and loves teaching students.',
              explanation: 'Meslek tanıtımı için "is a/an ..." veya "works as a/an ..." kalıbını kullan.'
            },
            {
              prompt: '2) Kendi başına yaptığın bir işi "myself" kullanarak yaz.',
              hint: 'Örnek: I make my bed by myself every morning.',
              mustIncludeAny: ['myself'],
              minWords: 4,
              modelAnswer: 'I tidy my room and prepare my school bag by myself.',
              explanation: '"I" öznesiyle dönüşlü zamir her zaman "myself"tir.'
            },
            {
              prompt: '3) Gelecek hafta sonu için planladığın bir etkinliği Present Continuous (am/are + V-ing) ile yaz.',
              hint: 'Örnek: We are visiting my grandparents next Sunday.',
              mustIncludeAny: ['am ', 'are ', 'is ', 'i\'m ', 'we\'re '],
              minWords: 5,
              modelAnswer: 'We are having dinner with my cousins next Saturday evening.',
              explanation: 'Önceden planlanmış gelecek eylemler Present Continuous + gelecek zaman ifadesiyle kurulur.'
            }
          ]
        }
      },
      timedTest: [
        { q: 'Tom\'s dad works as a ______ at a university and teaches students.', options: ['detective', 'professor', 'pilot', 'dentist'], answer: 1, explanation: 'Üniversitede ders veren akademisyen: professor.' },
        { q: 'My sister prepared the whole breakfast by ______!', options: ['himself', 'myself', 'herself', 'itself'], answer: 2, explanation: '"My sister" (she) → herself.' },
        { q: 'Our flight to London ______ at 10:30 am tomorrow morning.', options: ['takes off', 'taking off', 'are taking off', 'take off'], answer: 0, explanation: 'Uçak kalkış saati sabit tarife olduğu için Simple Present kullanılır: takes off.' },
        { q: 'Sarah reserved a room in Antalya. She ______ there next Friday.', options: ['travel', 'is travelling', 'travels', 'travelled'], answer: 1, explanation: 'Otel rezervasyonu yapılmış kişisel gelecek planı → Present Continuous: is travelling.' },
        { q: 'Put the cold juice into the ______ so it stays fresh.', options: ['pillow', 'carpet', 'refrigerator', 'curtain'], answer: 2, explanation: 'Yiyecek ve içecekleri soğuk tutan eşya: refrigerator (buzdolabı).' },
        { q: 'A house that does not share walls with any other house is a ______.', options: ['apartment', 'detached house', 'shelf', 'balcony'], answer: 1, explanation: 'Komşu duvarı olmayan tek başına ev = detached house (müstakil ev).' },
        { q: 'The cat cleaned ______ after drinking milk.', options: ['himself', 'herself', 'itself', 'ourselves'], answer: 2, explanation: 'Hayvan/cansız tekil özne ("The cat" → it) için dönüşlü zamir: itself.' },
        { q: 'My bedroom is ______, so I climb the stairs every night.', options: ['downstairs', 'upstairs', 'outside', 'under'], answer: 1, explanation: 'Merdiven çıkarak ulaşılan kat: upstairs (üst kat).' },
        { q: 'I always brush my teeth ______ I go to bed.', options: ['before', 'who', 'which', 'myself'], answer: 0, explanation: 'Yatmadan önce = before I go to bed.' },
        { q: '______ of these two curtains do you like better: the green one or the yellow one?', options: ['Who', 'Where', 'Which', 'When'], answer: 2, explanation: 'Sınırlı seçenekler arasından sorarken "Which" kullanılır.' }
      ]
    }
  ];

  global.ENG_THEMES = global.ENG_THEMES.concat(THEMES_PART_1);
})(window);
